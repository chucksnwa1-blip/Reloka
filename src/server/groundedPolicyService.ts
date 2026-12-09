/**
 * Server-Side Official Rules Lookup, Single Fact Registry & Safe Auto-Publisher
 *
 * - Restricts Google Search Grounding strictly to each country's allowed government domains.
 * - Tracks all 13 routes across all 10 Reloka countries in one persistent Fact Registry.
 * - Safe auto-publishing:
 *   1. Unchanged figure -> updates "Checked on" date only.
 *   2. Small change (< 5%) OR confirmed on 2+ official government URLs -> auto-publishes,
 *      logs to Undoable Change Log, and posts plain-words item to Rule Changes.
 *   3. Big change (>= 5% on 1 source), removed requirement, or closed route -> HELD in
 *      Admin "Needs review" while users continue to see the old confirmed value & date.
 *   4. Website unreachable or ambiguous -> records "Could not check" and preserves old data.
 */

import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { TargetCountry } from '../types';
import {
  OFFICIAL_COUNTRY_SOURCES,
  CountryOfficialSourcesConfig,
  OfficialPathwaySourceConfig,
  isOfficialGovernmentUrl
} from '../data/officialSourceDomains';
import {
  CountryGroundedPayload,
  GroundedPathwayData,
  INITIAL_GROUNDED_COUNTRY_MAP,
  LAST_CHECKED_DATE,
  calculateStaleness
} from '../data/groundedPathwayRepository';
import { runWholeSiteMixUpAudit } from '../utils/contentConsistencyAudit';

const CACHE_FILE_PATH = path.resolve(process.cwd(), 'data', 'grounded_policy_cache.json');
const AUDIT_STATE_FILE_PATH = path.resolve(process.cwd(), 'data', 'official_rules_audit.json');
const REPORTS_FILE_PATH = path.resolve(process.cwd(), 'data', 'outdated_reports.json');

export const PATHWAY_TO_ROUTE_KEY: Record<string, string> = {
  can_fswp: 'pw_can_express_entry',
  deu_chancenkarte: 'pw_deu_opportunity_card',
  gbr_skilled_worker: 'pw_gbr_skilled_worker',
  lux_blue_card: 'pw_lux_eu_blue_card',
  nld_kennismigrant: 'pw_nld_kennismigrant',
  nld_zoekjaar: 'pw_nld_zoekjaar',
  irl_csep: 'pw_irl_csep',
  irl_stamp1g: 'pw_irl_stamp1g',
  prt_d8: 'pw_prt_digital_nomad',
  aus_subclass_189: 'pw_aus_subclass_189',
  usa_eb2_niw: 'pw_usa_eb2_niw',
  are_golden_visa: 'pw_are_golden_visa',
  are_green_visa: 'pw_are_green_visa'
};

export interface OutdatedInfoReport {
  id: string;
  countryCode: TargetCountry;
  pathwayId?: string;
  fieldReported: string;
  statedValue?: string;
  reportedDiscrepancy: string;
  officialSourceUrl?: string;
  reportedByEmail?: string;
  timestamp: string;
  status: 'PENDING_AUDIT' | 'RESOLVED';
}

export type FactCheckStatus = 'Confirmed' | 'Needs review' | 'Could not check' | 'Not confirmed';

export interface RouteFactRecord {
  routeKey: string; // pw_*
  pathwayId: string; // e.g. can_fswp
  countryCode: TargetCountry;
  countryName: string;
  routeTitle: string;
  authority: string;
  currency: string;
  pointsPassMark: number | null;
  pointsMaxPossible: number | null;
  annualSalaryMin: number | null;
  monthlySalaryMin: number | null;
  livingFundsMin: number | null;
  applicationFee: string;
  processingTime: string;
  routeStatus: 'OPEN' | 'CLOSED';
  keyRequirements: string[];
  sourceUrl: string;
  secondarySourceUrls: string[];
  lastConfirmedDate: string | null;
  lastAttemptAt: string;
  lastAttemptOutcome: 'Confirmed' | 'Needs review' | 'Could not check';
  lastAttemptNote?: string;
  factStatus: FactCheckStatus;
  drawCutoffs?: GroundedPathwayData['drawCutoffs'];
}

export interface PendingFactReview {
  id: string;
  routeKey: string;
  pathwayId: string;
  countryCode: TargetCountry;
  countryName: string;
  routeTitle: string;
  field: 'pointsPassMark' | 'annualSalaryMin' | 'monthlySalaryMin' | 'livingFundsMin' | 'applicationFee' | 'processingTime' | 'routeStatus' | 'keyRequirements';
  fieldLabel: string;
  oldValue: string | number | null;
  newValue: string | number | null;
  oldConfirmedDate: string | null;
  percentChange: number | null;
  officialUrls: string[];
  primaryOfficialUrl: string;
  holdReason: string;
  detectedAt: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  resolvedAt?: string;
}

export interface RuleChangeLogEntry {
  id: string;
  routeKey: string;
  pathwayId: string;
  countryCode: TargetCountry;
  countryName: string;
  routeTitle: string;
  field: PendingFactReview['field'];
  fieldLabel: string;
  oldValue: string | number | null;
  newValue: string | number | null;
  oldConfirmedDate: string | null;
  newConfirmedDate: string;
  officialUrl: string;
  officialUrls: string[];
  mode: 'AUTO_PUBLISHED' | 'ADMIN_APPROVED';
  reasonSummary: string;
  changedAt: string;
  undone: boolean;
  undoneAt?: string;
}

export interface PublishedRuleChangeArticle {
  id: string;
  changeLogId: string;
  title: string;
  summary: string;
  countryCode: TargetCountry;
  countryName: string;
  authority: string;
  date: string;
  category: 'POLICY_ALERT' | 'SALARY_THRESHOLD';
  impactLevel: 'HIGH' | 'MEDIUM' | 'INFO';
  keyTakeaways: string[];
  affectedVisas: string[];
  officialUrl: string;
  active: boolean;
}

export interface DailyRefreshSummary {
  lastRunAt: string | null;
  lastRunDate: string | null;
  trigger: 'INITIAL_SEED' | 'SCHEDULED' | 'CRON' | 'ADMIN' | 'PUBLIC';
  routesChecked: number;
  unchangedConfirmed: number;
  autoUpdated: number;
  heldForReview: number;
  couldNotCheck: number;
}

interface PersistedAuditState {
  factsByRoute: Record<string, RouteFactRecord>;
  pendingReviews: PendingFactReview[];
  changeLog: RuleChangeLogEntry[];
  publishedRuleChanges: PublishedRuleChangeArticle[];
  dailySummary: DailyRefreshSummary;
}

export class RateLimitError extends Error {
  public retryAfterSeconds: number;
  constructor(message: string, retryAfterSeconds: number) {
    super(message);
    this.name = 'RateLimitError';
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

export function extractPrimaryNumber(val: string | number | null | undefined): number | null {
  if (typeof val === 'number' && !Number.isNaN(val)) return val;
  if (typeof val !== 'string') return null;
  const cleaned = val.replace(/,/g, '');
  const match = cleaned.match(/\d+(\.\d+)?/);
  if (!match) return null;
  const num = Number(match[0]);
  return Number.isNaN(num) ? null : num;
}

export interface ChangeSafetyEvaluation {
  decision: 'UNCHANGED' | 'AUTO_PUBLISH' | 'HOLD';
  percentChange: number | null;
  reason: string;
}

/**
 * Pure safety gate shared by runtime lookup & unit tests.
 * Rules:
 * - Unchanged -> UNCHANGED
 * - Route closed or requirements wiped -> HOLD
 * - Unverified/ambiguous new value -> HOLD
 * - Change < 5% (numeric) OR corroborated on >= 2 distinct official URLs -> AUTO_PUBLISH
 * - Otherwise -> HOLD
 */
export function evaluateFactChangeSafety(params: {
  field: PendingFactReview['field'];
  oldValue: string | number | null;
  newValue: string | number | null;
  officialUrlCount: number;
  routeClosed?: boolean;
  requirementsRemoved?: boolean;
}): ChangeSafetyEvaluation {
  const { field, oldValue, newValue, officialUrlCount, routeClosed, requirementsRemoved } = params;

  if (routeClosed || field === 'routeStatus') {
    if (String(newValue).toUpperCase() === 'CLOSED') {
      return {
        decision: 'HOLD',
        percentChange: null,
        reason: 'Official page may show this route closed or paused. Held for admin check.'
      };
    }
  }

  if (requirementsRemoved || field === 'keyRequirements') {
    return {
      decision: 'HOLD',
      percentChange: null,
      reason: 'A key requirement changed or disappeared. Held for admin review.'
    };
  }

  if (newValue === null || newValue === undefined || String(newValue).trim() === '' || /unverified/i.test(String(newValue))) {
    return {
      decision: 'HOLD',
      percentChange: null,
      reason: 'New figure could not be clearly confirmed on the official page.'
    };
  }

  if (String(oldValue ?? '').trim() === String(newValue ?? '').trim()) {
    return { decision: 'UNCHANGED', percentChange: 0, reason: 'Matches confirmed official figure.' };
  }

  const oldNum = extractPrimaryNumber(oldValue);
  const newNum = extractPrimaryNumber(newValue);

  if (oldNum !== null && newNum !== null && oldNum > 0) {
    if (oldNum === newNum && field !== 'applicationFee' && field !== 'processingTime') {
      return { decision: 'UNCHANGED', percentChange: 0, reason: 'Matches confirmed official figure.' };
    }
    const pct = Math.abs(newNum - oldNum) / oldNum;
    const pctRounded = Math.round(pct * 1000) / 10;

    if (pct < 0.05) {
      return {
        decision: 'AUTO_PUBLISH',
        percentChange: pctRounded,
        reason: `Small official adjustment (${pctRounded}% < 5% limit). Auto-published and logged.`
      };
    }

    if (officialUrlCount >= 2) {
      return {
        decision: 'AUTO_PUBLISH',
        percentChange: pctRounded,
        reason: `Confirmed on ${officialUrlCount} official government URLs (${pctRounded}% update). Auto-published and logged.`
      };
    }

    return {
      decision: 'HOLD',
      percentChange: pctRounded,
      reason: `Change of ${pctRounded}% (>= 5%) only seen on ${officialUrlCount} official page. Held for 1-tap approval.`
    };
  }

  // Non-numeric strings (e.g., processing time range changed cleanly)
  if (officialUrlCount >= 2) {
    return {
      decision: 'AUTO_PUBLISH',
      percentChange: null,
      reason: `Confirmed on ${officialUrlCount} official government URLs. Auto-published and logged.`
    };
  }

  return {
    decision: 'HOLD',
    percentChange: null,
    reason: 'Text change exceeds single-source confidence threshold. Held for admin approval.'
  };
}

function getFieldHumanLabel(field: PendingFactReview['field']): string {
  switch (field) {
    case 'pointsPassMark':
      return 'Points pass mark';
    case 'annualSalaryMin':
      return 'Minimum yearly salary';
    case 'monthlySalaryMin':
      return 'Minimum monthly salary';
    case 'livingFundsMin':
      return 'Minimum savings to show';
    case 'applicationFee':
      return 'Government application fee';
    case 'processingTime':
      return 'Estimated waiting time';
    case 'routeStatus':
      return 'Route open/closed status';
    case 'keyRequirements':
      return 'Main requirements';
    default:
      return 'Official rule';
  }
}

class GroundedPolicyService {
  private cache: Record<TargetCountry, CountryGroundedPayload>;
  private auditState: PersistedAuditState;
  private aiClient: GoogleGenAI | null = null;
  private refreshTimer: NodeJS.Timeout | null = null;

  // In-memory rate limits
  private publicCountryCooldowns = new Map<TargetCountry, number>();
  private publicIpWindow = new Map<string, number[]>();
  private lastFullRefreshAt = 0;

  constructor() {
    this.cache = this.cloneInitialCountryMap();
    this.auditState = this.buildInitialAuditState();
    this.ensureDataDirectory();
    this.loadFromDisk();
    this.syncCountryCacheFromFactRegistry();
    this.scheduleBackgroundRefresh();
  }

  private cloneInitialCountryMap(): Record<TargetCountry, CountryGroundedPayload> {
    return JSON.parse(JSON.stringify(INITIAL_GROUNDED_COUNTRY_MAP));
  }

  private buildInitialAuditState(): PersistedAuditState {
    const factsByRoute: Record<string, RouteFactRecord> = {};
    const nowIso = new Date().toISOString();

    for (const countryConfig of Object.values(OFFICIAL_COUNTRY_SOURCES)) {
      const countryBaseline = INITIAL_GROUNDED_COUNTRY_MAP[countryConfig.countryCode];
      for (const pConfig of countryConfig.pathways) {
        const routeKey = PATHWAY_TO_ROUTE_KEY[pConfig.pathwayId] || `pw_${pConfig.pathwayId}`;
        const existingPathway = countryBaseline?.pathways.find((gp) => gp.pathwayId === pConfig.pathwayId);
        const base = pConfig.currentStatutoryBaseline;

        factsByRoute[routeKey] = {
          routeKey,
          pathwayId: pConfig.pathwayId,
          countryCode: countryConfig.countryCode,
          countryName: countryConfig.countryName,
          routeTitle: existingPathway?.pathwayName || pConfig.pathwayName,
          authority: existingPathway?.authority || pConfig.authorityName,
          currency: base.currency,
          pointsPassMark: base.pointsPassMark ?? null,
          pointsMaxPossible: base.pointsTotalPossible ?? null,
          annualSalaryMin: base.annualSalaryMin ?? null,
          monthlySalaryMin: base.monthlySalaryMin ?? null,
          livingFundsMin: base.livingFundsMin ?? existingPathway?.settlementFundsThreshold?.amount ?? null,
          applicationFee: existingPathway?.fees?.applicationFee || base.standardFee || 'Check official website',
          processingTime: existingPathway?.processingTime || base.processingStandardWeeks || 'Check official website',
          routeStatus: 'OPEN',
          keyRequirements: existingPathway?.keyRequirements || [],
          sourceUrl: pConfig.primarySourceUrl,
          secondarySourceUrls: pConfig.supportingUrls || [],
          lastConfirmedDate: existingPathway?.lastVerified || LAST_CHECKED_DATE,
          lastAttemptAt: nowIso,
          lastAttemptOutcome: 'Confirmed',
          lastAttemptNote: 'Initial confirmed official baseline.',
          factStatus: 'Confirmed'
        };
      }
    }

    return {
      factsByRoute,
      pendingReviews: [],
      changeLog: [],
      publishedRuleChanges: [],
      dailySummary: {
        lastRunAt: null,
        lastRunDate: LAST_CHECKED_DATE,
        trigger: 'INITIAL_SEED',
        routesChecked: 13,
        unchangedConfirmed: 13,
        autoUpdated: 0,
        heldForReview: 0,
        couldNotCheck: 0
      }
    };
  }

  private ensureDataDirectory() {
    try {
      const dataDir = path.resolve(process.cwd(), 'data');
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
    } catch (err) {
      console.warn('[OfficialRulesService] Failed to create data dir:', err);
    }
  }

  private loadFromDisk() {
    try {
      if (fs.existsSync(CACHE_FILE_PATH)) {
        const raw = fs.readFileSync(CACHE_FILE_PATH, 'utf-8');
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          for (const code of Object.keys(INITIAL_GROUNDED_COUNTRY_MAP) as TargetCountry[]) {
            if (parsed[code]) {
              const staleness = calculateStaleness(
                parsed[code].lastVerifiedDate || parsed[code].pathways?.[0]?.lastVerified
              );
              this.cache[code] = {
                ...parsed[code],
                daysSinceVerified: staleness.daysOld,
                isStale: staleness.isStale,
                verificationStatus: staleness.status
              };
            }
          }
        }
      }
    } catch (err) {
      console.warn('[OfficialRulesService] Error reading country cache:', err);
    }

    try {
      if (fs.existsSync(AUDIT_STATE_FILE_PATH)) {
        const rawAudit = fs.readFileSync(AUDIT_STATE_FILE_PATH, 'utf-8');
        const parsedAudit = JSON.parse(rawAudit);
        if (parsedAudit && parsedAudit.factsByRoute) {
          this.auditState = {
            factsByRoute: { ...this.auditState.factsByRoute, ...parsedAudit.factsByRoute },
            pendingReviews: Array.isArray(parsedAudit.pendingReviews) ? parsedAudit.pendingReviews : [],
            changeLog: Array.isArray(parsedAudit.changeLog) ? parsedAudit.changeLog : [],
            publishedRuleChanges: Array.isArray(parsedAudit.publishedRuleChanges)
              ? parsedAudit.publishedRuleChanges
              : [],
            dailySummary: parsedAudit.dailySummary || this.auditState.dailySummary
          };
        }
      } else {
        this.saveToDisk();
      }
    } catch (err) {
      console.warn('[OfficialRulesService] Error reading audit registry:', err);
    }
  }

  private saveToDisk() {
    try {
      this.ensureDataDirectory();
      fs.writeFileSync(CACHE_FILE_PATH, JSON.stringify(this.cache, null, 2), 'utf-8');
      fs.writeFileSync(AUDIT_STATE_FILE_PATH, JSON.stringify(this.auditState, null, 2), 'utf-8');
    } catch (err) {
      console.warn('[OfficialRulesService] Error saving official rules cache to disk:', err);
    }
  }

  /**
   * Ensures `this.cache[countryCode].pathways` always reflects the authoritative confirmed Fact Registry
   * (so approvals or undos immediately propagate everywhere).
   */
  private syncCountryCacheFromFactRegistry() {
    for (const countryConfig of Object.values(OFFICIAL_COUNTRY_SOURCES)) {
      const code = countryConfig.countryCode;
      const currentCountry = this.cache[code] || this.cloneInitialCountryMap()[code];
      const updatedPathways: GroundedPathwayData[] = [];

      for (const pConfig of countryConfig.pathways) {
        const routeKey = PATHWAY_TO_ROUTE_KEY[pConfig.pathwayId] || `pw_${pConfig.pathwayId}`;
        const fact = this.auditState.factsByRoute[routeKey];
        const existingPathway =
          currentCountry.pathways.find((gp) => gp.pathwayId === pConfig.pathwayId) ||
          INITIAL_GROUNDED_COUNTRY_MAP[code].pathways.find((gp) => gp.pathwayId === pConfig.pathwayId) ||
          INITIAL_GROUNDED_COUNTRY_MAP[code].pathways[0];

        if (!fact) {
          updatedPathways.push(existingPathway);
          continue;
        }

        const sym =
          fact.currency === 'GBP' ? '£' : fact.currency === 'EUR' ? '€' : fact.currency === 'AED' ? 'AED ' : '$';
        const verifiedDate = fact.lastConfirmedDate || LAST_CHECKED_DATE;
        const staleness = calculateStaleness(verifiedDate);

        updatedPathways.push({
          ...existingPathway,
          pathwayId: fact.pathwayId,
          pathwayName: fact.routeTitle,
          authority: fact.authority,
          pointsThreshold:
            fact.pointsPassMark !== null
              ? {
                  passMark: fact.pointsPassMark,
                  maxPossible: fact.pointsMaxPossible || existingPathway.pointsThreshold?.maxPossible || 100,
                  displayString: `${fact.pointsPassMark} / ${
                    fact.pointsMaxPossible || existingPathway.pointsThreshold?.maxPossible || 100
                  } Points`,
                  notes: existingPathway.pointsThreshold?.notes || 'Confirmed on official government website.',
                  isConfirmedByOfficialSource: fact.factStatus === 'Confirmed'
                }
              : null,
          incomeThreshold:
            fact.monthlySalaryMin !== null || fact.annualSalaryMin !== null
              ? {
                  amount: fact.monthlySalaryMin ?? fact.annualSalaryMin ?? 0,
                  currency: fact.currency,
                  period: fact.monthlySalaryMin !== null ? 'MONTHLY' : 'ANNUAL',
                  displayString:
                    fact.monthlySalaryMin !== null
                      ? `${sym}${Number(fact.monthlySalaryMin).toLocaleString()} ${fact.currency} / month`
                      : `${sym}${Number(fact.annualSalaryMin).toLocaleString()} ${fact.currency} / year`,
                  notes: existingPathway.incomeThreshold?.notes || 'Confirmed on official government website.',
                  isConfirmedByOfficialSource: fact.factStatus === 'Confirmed'
                }
              : null,
          settlementFundsThreshold:
            fact.livingFundsMin !== null && fact.livingFundsMin > 0
              ? {
                  amount: fact.livingFundsMin,
                  currency: fact.currency,
                  displayString: `${sym}${Number(fact.livingFundsMin).toLocaleString()} ${fact.currency}`,
                  requirementRule:
                    existingPathway.settlementFundsThreshold?.requirementRule ||
                    'Minimum savings stated on official government website.'
                }
              : {
                  amount: 0,
                  currency: fact.currency,
                  displayString: existingPathway.settlementFundsThreshold?.displayString || 'No fixed savings limit listed',
                  requirementRule:
                    existingPathway.settlementFundsThreshold?.requirementRule || 'Check official website for details.'
                },
          fees: {
            ...existingPathway.fees,
            applicationFee: fact.applicationFee,
            currency: fact.currency
          },
          processingTime: fact.processingTime,
          keyRequirements: fact.keyRequirements.length > 0 ? fact.keyRequirements : existingPathway.keyRequirements,
          sourceUrl: fact.sourceUrl,
          lastVerified: verifiedDate,
          isVerified: fact.factStatus === 'Confirmed' && !staleness.isStale,
          verificationStatus: staleness.status,
          drawCutoffs: fact.drawCutoffs || existingPathway.drawCutoffs
        });
      }

      const primaryFactDate = updatedPathways[0]?.lastVerified || currentCountry.lastVerifiedDate || LAST_CHECKED_DATE;
      const countryStaleness = calculateStaleness(primaryFactDate);

      this.cache[code] = {
        ...currentCountry,
        lastVerifiedDate: primaryFactDate,
        daysSinceVerified: countryStaleness.daysOld,
        isStale: countryStaleness.isStale,
        verificationStatus: countryStaleness.status,
        pathways: updatedPathways
      };
    }
  }

  private getClient(): GoogleGenAI {
    if (!this.aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('Official search service is not configured on the server.');
      }
      this.aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    }
    return this.aiClient;
  }

  public checkPublicRateLimit(countryCode: TargetCountry, clientIp: string) {
    const now = Date.now();
    const TEN_MINUTES_MS = 10 * 60 * 1000;
    const ONE_HOUR_MS = 60 * 60 * 1000;

    const lastCountryCheck = this.publicCountryCooldowns.get(countryCode) || 0;
    if (now - lastCountryCheck < TEN_MINUTES_MS) {
      const waitSec = Math.ceil((TEN_MINUTES_MS - (now - lastCountryCheck)) / 1000);
      throw new RateLimitError(
        `Official rules for this country were checked recently. Please wait ${Math.ceil(waitSec / 60)} minute(s) before checking again.`,
        waitSec
      );
    }

    const ipTimestamps = (this.publicIpWindow.get(clientIp) || []).filter((ts) => now - ts < ONE_HOUR_MS);
    if (ipTimestamps.length >= 12) {
      throw new RateLimitError(
        'Too many checks in a short time. Please wait a little while before refreshing again.',
        600
      );
    }
    ipTimestamps.push(now);
    this.publicIpWindow.set(clientIp, ipTimestamps);
    this.publicCountryCooldowns.set(countryCode, now);
  }

  public async getCountryData(
    countryCode: TargetCountry,
    forceRefresh = false,
    clientIp?: string
  ): Promise<{ data: CountryGroundedPayload; isLiveGrounded: boolean; message?: string }> {
    const existing = this.cache[countryCode] || INITIAL_GROUNDED_COUNTRY_MAP[countryCode];
    const staleness = calculateStaleness(existing.lastVerifiedDate);

    if (!forceRefresh && existing && !staleness.isStale) {
      return {
        data: {
          ...existing,
          daysSinceVerified: staleness.daysOld,
          isStale: staleness.isStale,
          verificationStatus: staleness.status
        },
        isLiveGrounded: false
      };
    }

    if (forceRefresh && clientIp) {
      this.checkPublicRateLimit(countryCode, clientIp);
    }

    try {
      const { payload, summaryCounts } = await this.checkAndProcessCountry(countryCode, 'PUBLIC');
      const statusMsg =
        summaryCounts.heldForReview > 0
          ? `Checked ${payload.primaryOfficialDomain}. ${summaryCounts.heldForReview} big change(s) held for admin review while keeping confirmed numbers live.`
          : summaryCounts.autoUpdated > 0
          ? `Checked ${payload.primaryOfficialDomain}. ${summaryCounts.autoUpdated} small or double-confirmed update(s) published automatically.`
          : `Confirmed on ${payload.primaryOfficialDomain} — rules match our saved numbers (checked today).`;

      return {
        data: payload,
        isLiveGrounded: true,
        message: statusMsg
      };
    } catch (err: any) {
      if (err instanceof RateLimitError) throw err;
      console.warn(`[OfficialRulesService] Live check failed for ${countryCode}:`, err?.message);
      this.markCountryCouldNotCheck(countryCode, err?.message || 'Official page could not be reached');
      return {
        data: {
          ...existing,
          daysSinceVerified: staleness.daysOld,
          isStale: staleness.isStale,
          verificationStatus: staleness.isStale ? 'OUTDATED' : existing.verificationStatus
        },
        isLiveGrounded: false,
        message: `Could not reach ${existing.primaryOfficialDomain} right now. Showing confirmed details from ${
          existing.lastVerifiedDate || LAST_CHECKED_DATE
        }.`
      };
    }
  }

  private markCountryCouldNotCheck(countryCode: TargetCountry, note: string) {
    const nowIso = new Date().toISOString();
    for (const fact of Object.values(this.auditState.factsByRoute)) {
      if (fact.countryCode === countryCode) {
        fact.lastAttemptAt = nowIso;
        fact.lastAttemptOutcome = 'Could not check';
        fact.lastAttemptNote = note;
      }
    }
    this.saveToDisk();
  }

  private async lookupSinglePathwayFromOfficialSite(
    config: CountryOfficialSourcesConfig,
    pathwayCfg: OfficialPathwaySourceConfig
  ): Promise<{
    parsedJson: any;
    officialUrls: string[];
  }> {
    const client = this.getClient();
    const allowedDomainsStr = config.allowedDomains.join(', ');
    const siteFilter = config.allowedDomains.map((d) => `site:${d}`).join(' OR ');
    const base = pathwayCfg.currentStatutoryBaseline;

    const prompt = `Search ONLY official government websites (${siteFilter}) for current immigration rules for ${config.countryName} — ${pathwayCfg.pathwayName}.
Allowed domains ONLY: ${allowedDomainsStr}.
Primary official URL: ${pathwayCfg.primarySourceUrl}.

Strict rules:
1. Rely ONLY on pages hosted on ${allowedDomainsStr}. Never use blogs, forums, or agents.
2. If an official number or rule cannot be confirmed from these official domains, return null or "Unverified" and set "isConfirmedByOfficialSource": false. Never guess.
3. Also report whether this route is currently OPEN or CLOSED on the official portal.
4. For Canada Express Entry, include latest confirmed CRS draw cutoffs from canada.ca if visible, else null.

Respond strictly with valid JSON (no markdown fences):
{
  "headline": "Short plain summary",
  "routeStatus": "OPEN" or "CLOSED",
  "pointsPassMark": number or null,
  "pointsTotal": number or null,
  "annualSalary": number or null,
  "monthlySalary": number or null,
  "currency": "${base.currency}",
  "settlementFunds": number or null,
  "applicationFee": "official fee string or 'Unverified'",
  "processingTime": "official wait time string or 'Unverified'",
  "keyRequirements": ["req 1", "req 2", "req 3"],
  "primarySourceUrl": "${pathwayCfg.primarySourceUrl}",
  "isConfirmedByOfficialSource": true or false,
  "drawCutoffs": {
    "latestDate": "YYYY-MM-DD or null",
    "stemCutoff": number or null,
    "frenchCutoff": number or null,
    "healthcareCutoff": number or null,
    "allProgramsCutoff": number or null
  },
  "summaryNotes": "2 plain-English sentences"
}`;

    const response = await client.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const responseText = response.text || '';
    const officialUrls: string[] = [];

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks && Array.isArray(chunks)) {
      chunks.forEach((chunk: any) => {
        const uri = chunk.web?.uri;
        if (uri && isOfficialGovernmentUrl(uri, config.countryCode)) {
          if (!officialUrls.includes(uri)) {
            officialUrls.push(uri);
          }
        }
      });
    }

    let parsedJson: any = null;
    try {
      const cleanJson = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      parsedJson = JSON.parse(cleanJson);
    } catch {
      const match = responseText.match(/\{[\s\S]*\}/);
      if (match) {
        try {
          parsedJson = JSON.parse(match[0]);
        } catch {
          parsedJson = null;
        }
      }
    }

    if (parsedJson?.primarySourceUrl && isOfficialGovernmentUrl(parsedJson.primarySourceUrl, config.countryCode)) {
      if (!officialUrls.includes(parsedJson.primarySourceUrl)) {
        officialUrls.unshift(parsedJson.primarySourceUrl);
      }
    }

    if (officialUrls.length === 0) {
      officialUrls.push(pathwayCfg.primarySourceUrl);
    }

    return { parsedJson, officialUrls };
  }

  private async checkAndProcessCountry(
    countryCode: TargetCountry,
    trigger: DailyRefreshSummary['trigger']
  ): Promise<{
    payload: CountryGroundedPayload;
    summaryCounts: { routesChecked: number; unchangedConfirmed: number; autoUpdated: number; heldForReview: number; couldNotCheck: number };
  }> {
    const config = OFFICIAL_COUNTRY_SOURCES[countryCode];
    if (!config) {
      throw new Error(`Unsupported country code: ${countryCode}`);
    }

    const todayIso = new Date().toISOString().split('T')[0];
    const nowIso = new Date().toISOString();
    const counts = {
      routesChecked: 0,
      unchangedConfirmed: 0,
      autoUpdated: 0,
      heldForReview: 0,
      couldNotCheck: 0
    };

    for (const pConfig of config.pathways) {
      counts.routesChecked += 1;
      const routeKey = PATHWAY_TO_ROUTE_KEY[pConfig.pathwayId] || `pw_${pConfig.pathwayId}`;
      const existingFact = this.auditState.factsByRoute[routeKey];

      try {
        const { parsedJson, officialUrls } = await this.lookupSinglePathwayFromOfficialSite(config, pConfig);

        if (!parsedJson || parsedJson.isConfirmedByOfficialSource === false) {
          counts.couldNotCheck += 1;
          if (existingFact) {
            existingFact.lastAttemptAt = nowIso;
            existingFact.lastAttemptOutcome = 'Could not check';
            existingFact.lastAttemptNote = 'Could not confirm clear official numbers on the government page.';
          }
          continue;
        }

        const primaryUrl = officialUrls[0] || pConfig.primarySourceUrl;
        const routeClosed = String(parsedJson.routeStatus || 'OPEN').toUpperCase() === 'CLOSED';
        const newReqs = Array.isArray(parsedJson.keyRequirements) ? parsedJson.keyRequirements.filter(Boolean) : [];
        const requirementsRemoved =
          (existingFact?.keyRequirements?.length || 0) >= 2 && newReqs.length === 0;

        let routeHadHold = false;
        let routeHadAutoUpdate = false;

        const fieldCandidates: Array<{
          field: PendingFactReview['field'];
          oldVal: string | number | null;
          newVal: string | number | null;
        }> = [
          {
            field: 'routeStatus',
            oldVal: existingFact.routeStatus,
            newVal: routeClosed ? 'CLOSED' : 'OPEN'
          },
          {
            field: 'pointsPassMark',
            oldVal: existingFact.pointsPassMark,
            newVal: parsedJson.pointsPassMark ?? existingFact.pointsPassMark
          },
          {
            field: 'annualSalaryMin',
            oldVal: existingFact.annualSalaryMin,
            newVal: parsedJson.annualSalary ?? existingFact.annualSalaryMin
          },
          {
            field: 'monthlySalaryMin',
            oldVal: existingFact.monthlySalaryMin,
            newVal: parsedJson.monthlySalary ?? existingFact.monthlySalaryMin
          },
          {
            field: 'livingFundsMin',
            oldVal: existingFact.livingFundsMin,
            newVal: parsedJson.settlementFunds ?? existingFact.livingFundsMin
          },
          {
            field: 'applicationFee',
            oldVal: existingFact.applicationFee,
            newVal:
              parsedJson.applicationFee && parsedJson.applicationFee !== 'Unverified'
                ? String(parsedJson.applicationFee)
                : existingFact.applicationFee
          },
          {
            field: 'processingTime',
            oldVal: existingFact.processingTime,
            newVal:
              parsedJson.processingTime && parsedJson.processingTime !== 'Unverified'
                ? String(parsedJson.processingTime)
                : existingFact.processingTime
          }
        ];

        for (const item of fieldCandidates) {
          if (item.oldVal === null && item.newVal === null) continue;
          const safety = evaluateFactChangeSafety({
            field: item.field,
            oldValue: item.oldVal,
            newValue: item.newVal,
            officialUrlCount: officialUrls.length,
            routeClosed: routeClosed && item.field === 'routeStatus',
            requirementsRemoved: false
          });

          if (safety.decision === 'UNCHANGED') continue;

          if (safety.decision === 'AUTO_PUBLISH') {
            this.applyConfirmedFieldUpdate({
              fact: existingFact,
              field: item.field,
              oldValue: item.oldVal,
              newValue: item.newVal,
              newDate: todayIso,
              officialUrls,
              primaryUrl,
              mode: 'AUTO_PUBLISHED',
              reasonSummary: safety.reason
            });
            routeHadAutoUpdate = true;
            counts.autoUpdated += 1;
          } else {
            this.enqueuePendingReview({
              fact: existingFact,
              field: item.field,
              oldValue: item.oldVal,
              newValue: item.newVal,
              percentChange: safety.percentChange,
              officialUrls,
              primaryOfficialUrl: primaryUrl,
              holdReason: safety.reason
            });
            routeHadHold = true;
            counts.heldForReview += 1;
          }
        }

        if (requirementsRemoved) {
          this.enqueuePendingReview({
            fact: existingFact,
            field: 'keyRequirements',
            oldValue: existingFact.keyRequirements.join('; '),
            newValue: 'Requirements missing from official check',
            percentChange: null,
            officialUrls,
            primaryOfficialUrl: primaryUrl,
            holdReason: 'Key requirements disappeared on lookup. Held for admin verification.'
          });
          routeHadHold = true;
          counts.heldForReview += 1;
        }

        if (countryCode === 'CAN' && parsedJson.drawCutoffs?.latestDate) {
          existingFact.drawCutoffs = parsedJson.drawCutoffs;
        }

        existingFact.lastAttemptAt = nowIso;
        if (routeHadHold) {
          existingFact.lastAttemptOutcome = 'Needs review';
          existingFact.lastAttemptNote = 'Held change(s) waiting for admin approval. Previous confirmed numbers remain live.';
        } else {
          existingFact.lastConfirmedDate = todayIso;
          existingFact.factStatus = 'Confirmed';
          existingFact.lastAttemptOutcome = 'Confirmed';
          existingFact.lastAttemptNote = routeHadAutoUpdate
            ? 'Safe update auto-published and logged.'
            : 'Confirmed unchanged on official website.';
          if (!routeHadAutoUpdate) counts.unchangedConfirmed += 1;
        }
      } catch (err: any) {
        counts.couldNotCheck += 1;
        if (existingFact) {
          existingFact.lastAttemptAt = nowIso;
          existingFact.lastAttemptOutcome = 'Could not check';
          existingFact.lastAttemptNote = err?.message || 'Could not reach official site right now.';
        }
      }
    }

    this.syncCountryCacheFromFactRegistry();

    if (trigger !== 'INITIAL_SEED') {
      this.auditState.dailySummary = {
        lastRunAt: nowIso,
        lastRunDate: todayIso,
        trigger,
        routesChecked: counts.routesChecked,
        unchangedConfirmed: counts.unchangedConfirmed,
        autoUpdated: counts.autoUpdated,
        heldForReview: counts.heldForReview,
        couldNotCheck: counts.couldNotCheck
      };
    }

    this.saveToDisk();
    return {
      payload: this.cache[countryCode],
      summaryCounts: counts
    };
  }

  private applyConfirmedFieldUpdate(params: {
    fact: RouteFactRecord;
    field: PendingFactReview['field'];
    oldValue: string | number | null;
    newValue: string | number | null;
    newDate: string;
    officialUrls: string[];
    primaryUrl: string;
    mode: 'AUTO_PUBLISHED' | 'ADMIN_APPROVED';
    reasonSummary: string;
  }) {
    const { fact, field, oldValue, newValue, newDate, officialUrls, primaryUrl, mode, reasonSummary } = params;
    const oldConfirmedDate = fact.lastConfirmedDate;

    switch (field) {
      case 'pointsPassMark':
        fact.pointsPassMark = Number(newValue);
        break;
      case 'annualSalaryMin':
        fact.annualSalaryMin = Number(newValue);
        break;
      case 'monthlySalaryMin':
        fact.monthlySalaryMin = Number(newValue);
        break;
      case 'livingFundsMin':
        fact.livingFundsMin = Number(newValue);
        break;
      case 'applicationFee':
        fact.applicationFee = String(newValue);
        break;
      case 'processingTime':
        fact.processingTime = String(newValue);
        break;
      case 'routeStatus':
        fact.routeStatus = String(newValue).toUpperCase() === 'CLOSED' ? 'CLOSED' : 'OPEN';
        break;
      case 'keyRequirements':
        fact.keyRequirements = String(newValue)
          .split(';')
          .map((s) => s.trim())
          .filter(Boolean);
        break;
    }

    fact.sourceUrl = primaryUrl || fact.sourceUrl;
    fact.lastConfirmedDate = newDate;
    fact.factStatus = 'Confirmed';

    const logId = `chg_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    const fieldLabel = getFieldHumanLabel(field);

    const logEntry: RuleChangeLogEntry = {
      id: logId,
      routeKey: fact.routeKey,
      pathwayId: fact.pathwayId,
      countryCode: fact.countryCode,
      countryName: fact.countryName,
      routeTitle: fact.routeTitle,
      field,
      fieldLabel,
      oldValue,
      newValue,
      oldConfirmedDate,
      newConfirmedDate: newDate,
      officialUrl: primaryUrl,
      officialUrls,
      mode,
      reasonSummary,
      changedAt: new Date().toISOString(),
      undone: false
    };
    this.auditState.changeLog.unshift(logEntry);
    this.auditState.changeLog = this.auditState.changeLog.slice(0, 120);

    const isMoneyField =
      field === 'annualSalaryMin' ||
      field === 'monthlySalaryMin' ||
      field === 'livingFundsMin' ||
      field === 'applicationFee';

    const article: PublishedRuleChangeArticle = {
      id: `rc_${logId}`,
      changeLogId: logId,
      title: `${fact.countryName}: ${fact.routeTitle} — ${fieldLabel} Updated`,
      summary: `${fieldLabel} updated from ${oldValue ?? 'previous value'} to ${newValue} after checking the official government website.`,
      countryCode: fact.countryCode,
      countryName: fact.countryName,
      authority: fact.authority,
      date: newDate,
      category: isMoneyField ? 'SALARY_THRESHOLD' : 'POLICY_ALERT',
      impactLevel: mode === 'ADMIN_APPROVED' ? 'HIGH' : 'MEDIUM',
      keyTakeaways: [
        `Old confirmed figure: ${oldValue ?? 'N/A'}`,
        `New confirmed figure: ${newValue}`,
        reasonSummary
      ],
      affectedVisas: [fact.routeTitle],
      officialUrl: primaryUrl,
      active: true
    };
    this.auditState.publishedRuleChanges.unshift(article);
    this.auditState.publishedRuleChanges = this.auditState.publishedRuleChanges.slice(0, 80);
  }

  private enqueuePendingReview(params: {
    fact: RouteFactRecord;
    field: PendingFactReview['field'];
    oldValue: string | number | null;
    newValue: string | number | null;
    percentChange: number | null;
    officialUrls: string[];
    primaryOfficialUrl: string;
    holdReason: string;
  }) {
    const existingDuplicate = this.auditState.pendingReviews.find(
      (r) =>
        r.status === 'PENDING' &&
        r.routeKey === params.fact.routeKey &&
        r.field === params.field &&
        String(r.newValue) === String(params.newValue)
    );
    if (existingDuplicate) return;

    const rev: PendingFactReview = {
      id: `rev_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
      routeKey: params.fact.routeKey,
      pathwayId: params.fact.pathwayId,
      countryCode: params.fact.countryCode,
      countryName: params.fact.countryName,
      routeTitle: params.fact.routeTitle,
      field: params.field,
      fieldLabel: getFieldHumanLabel(params.field),
      oldValue: params.oldValue,
      newValue: params.newValue,
      oldConfirmedDate: params.fact.lastConfirmedDate,
      percentChange: params.percentChange,
      officialUrls: params.officialUrls,
      primaryOfficialUrl: params.primaryOfficialUrl,
      holdReason: params.holdReason,
      detectedAt: new Date().toISOString(),
      status: 'PENDING'
    };
    this.auditState.pendingReviews.unshift(rev);
  }

  public async refreshAllCountries(trigger: DailyRefreshSummary['trigger'] = 'ADMIN'): Promise<{
    successful: TargetCountry[];
    failed: TargetCountry[];
    summary: DailyRefreshSummary;
  }> {
    const now = Date.now();
    if (trigger === 'ADMIN' && now - this.lastFullRefreshAt < 30 * 1000) {
      throw new RateLimitError('A full check just ran a moment ago. Please wait 30 seconds before trying again.', 30);
    }
    this.lastFullRefreshAt = now;

    const countries = Object.keys(OFFICIAL_COUNTRY_SOURCES) as TargetCountry[];
    const successful: TargetCountry[] = [];
    const failed: TargetCountry[] = [];

    const totals = {
      routesChecked: 0,
      unchangedConfirmed: 0,
      autoUpdated: 0,
      heldForReview: 0,
      couldNotCheck: 0
    };

    for (const code of countries) {
      try {
        const res = await this.checkAndProcessCountry(code, trigger);
        successful.push(code);
        totals.routesChecked += res.summaryCounts.routesChecked;
        totals.unchangedConfirmed += res.summaryCounts.unchangedConfirmed;
        totals.autoUpdated += res.summaryCounts.autoUpdated;
        totals.heldForReview += res.summaryCounts.heldForReview;
        totals.couldNotCheck += res.summaryCounts.couldNotCheck;
      } catch (err) {
        console.warn(`[OfficialRulesService] Refresh failed for ${code}:`, err);
        failed.push(code);
        const routeCount = OFFICIAL_COUNTRY_SOURCES[code].pathways.length;
        totals.routesChecked += routeCount;
        totals.couldNotCheck += routeCount;
      }
    }

    const nowIso = new Date().toISOString();
    this.auditState.dailySummary = {
      lastRunAt: nowIso,
      lastRunDate: nowIso.split('T')[0],
      trigger,
      ...totals
    };
    this.saveToDisk();

    return { successful, failed, summary: this.auditState.dailySummary };
  }

  public approvePendingChange(reviewId: string): { review: PendingFactReview; logEntry?: RuleChangeLogEntry } | null {
    const rev = this.auditState.pendingReviews.find((r) => r.id === reviewId && r.status === 'PENDING');
    if (!rev) return null;

    const fact = this.auditState.factsByRoute[rev.routeKey];
    if (!fact) return null;

    const todayIso = new Date().toISOString().split('T')[0];
    this.applyConfirmedFieldUpdate({
      fact,
      field: rev.field,
      oldValue: rev.oldValue,
      newValue: rev.newValue,
      newDate: todayIso,
      officialUrls: rev.officialUrls,
      primaryUrl: rev.primaryOfficialUrl,
      mode: 'ADMIN_APPROVED',
      reasonSummary: `Approved by admin (${rev.holdReason})`
    });
    fact.lastAttemptOutcome = 'Confirmed';
    fact.lastAttemptNote = 'Update approved by admin.';

    rev.status = 'APPROVED';
    rev.resolvedAt = new Date().toISOString();

    this.syncCountryCacheFromFactRegistry();
    this.saveToDisk();

    return {
      review: rev,
      logEntry: this.auditState.changeLog[0]
    };
  }

  public rejectPendingChange(reviewId: string): PendingFactReview | null {
    const rev = this.auditState.pendingReviews.find((r) => r.id === reviewId && r.status === 'PENDING');
    if (!rev) return null;

    rev.status = 'REJECTED';
    rev.resolvedAt = new Date().toISOString();

    const fact = this.auditState.factsByRoute[rev.routeKey];
    if (fact) {
      fact.lastAttemptNote = `Admin rejected change to ${rev.newValue}; kept confirmed figure.`;
      const stillPending = this.auditState.pendingReviews.some(
        (r) => r.status === 'PENDING' && r.routeKey === rev.routeKey
      );
      if (!stillPending) {
        fact.lastAttemptOutcome = 'Confirmed';
      }
    }

    this.saveToDisk();
    return rev;
  }

  public undoChangeLogEntry(logId: string): RuleChangeLogEntry | null {
    const entry = this.auditState.changeLog.find((c) => c.id === logId && !c.undone);
    if (!entry) return null;

    const fact = this.auditState.factsByRoute[entry.routeKey];
    if (!fact) return null;

    switch (entry.field) {
      case 'pointsPassMark':
        fact.pointsPassMark = entry.oldValue !== null ? Number(entry.oldValue) : null;
        break;
      case 'annualSalaryMin':
        fact.annualSalaryMin = entry.oldValue !== null ? Number(entry.oldValue) : null;
        break;
      case 'monthlySalaryMin':
        fact.monthlySalaryMin = entry.oldValue !== null ? Number(entry.oldValue) : null;
        break;
      case 'livingFundsMin':
        fact.livingFundsMin = entry.oldValue !== null ? Number(entry.oldValue) : null;
        break;
      case 'applicationFee':
        fact.applicationFee = String(entry.oldValue ?? '');
        break;
      case 'processingTime':
        fact.processingTime = String(entry.oldValue ?? '');
        break;
      case 'routeStatus':
        fact.routeStatus = String(entry.oldValue).toUpperCase() === 'CLOSED' ? 'CLOSED' : 'OPEN';
        break;
      case 'keyRequirements':
        fact.keyRequirements = String(entry.oldValue ?? '')
          .split(';')
          .map((s) => s.trim())
          .filter(Boolean);
        break;
    }

    fact.lastConfirmedDate = entry.oldConfirmedDate;
    fact.lastAttemptOutcome = 'Confirmed';
    fact.lastAttemptNote = `Restored previous confirmed figure via 1-tap Undo.`;

    entry.undone = true;
    entry.undoneAt = new Date().toISOString();

    for (const art of this.auditState.publishedRuleChanges) {
      if (art.changeLogId === entry.id) {
        art.active = false;
      }
    }

    this.syncCountryCacheFromFactRegistry();
    this.saveToDisk();
    return entry;
  }

  /**
   * Returns confirmed thresholds keyed by country code AND by route key (byRoute),
   * so Eligibility Engine, Route Cards, Details, News, and PDF Roadmap stay 100% synced.
   */
  public getStoredThresholds(): Record<string, any> {
    const result: Record<string, any> = {
      byRoute: {},
      publishedRuleChanges: this.getActiveRuleChanges()
    };

    for (const [code, payload] of Object.entries(this.cache) as [TargetCountry, CountryGroundedPayload][]) {
      const pathway = payload.pathways?.[0];
      const staleness = calculateStaleness(payload.lastVerifiedDate);
      result[code] = {
        pointsPassMark: pathway?.pointsThreshold?.passMark,
        annualSalaryMin: pathway?.incomeThreshold?.period === 'ANNUAL' ? pathway.incomeThreshold.amount : undefined,
        monthlySalaryMin: pathway?.incomeThreshold?.period === 'MONTHLY' ? pathway.incomeThreshold.amount : undefined,
        livingFundsMin: pathway?.settlementFundsThreshold?.amount,
        applicationFee: pathway?.fees?.applicationFee,
        processingTime: pathway?.processingTime,
        currency: pathway?.incomeThreshold?.currency || pathway?.settlementFundsThreshold?.currency || 'USD',
        sourceUrl: pathway?.sourceUrl || payload.officialPortalUrl,
        lastVerified: payload.lastVerifiedDate,
        isVerified: payload.isVerified && !staleness.isStale,
        verificationStatus: staleness.status,
        drawCutoffs: pathway?.drawCutoffs
      };
    }

    for (const fact of Object.values(this.auditState.factsByRoute)) {
      const staleness = calculateStaleness(fact.lastConfirmedDate || '');
      result.byRoute[fact.routeKey] = {
        routeKey: fact.routeKey,
        pathwayId: fact.pathwayId,
        countryCode: fact.countryCode,
        pointsPassMark: fact.pointsPassMark,
        annualSalaryMin: fact.annualSalaryMin,
        monthlySalaryMin: fact.monthlySalaryMin,
        livingFundsMin: fact.livingFundsMin,
        applicationFee: fact.applicationFee,
        processingTime: fact.processingTime,
        routeStatus: fact.routeStatus,
        currency: fact.currency,
        sourceUrl: fact.sourceUrl,
        lastVerified: fact.lastConfirmedDate,
        factStatus: fact.factStatus,
        isVerified: fact.factStatus === 'Confirmed' && !staleness.isStale
      };
    }

    return result;
  }

  public getActiveRuleChanges(): PublishedRuleChangeArticle[] {
    return this.auditState.publishedRuleChanges.filter((a) => a.active);
  }

  public getAdminAuditState() {
    const allRoutes = Object.values(this.auditState.factsByRoute);
    const pendingReviews = this.auditState.pendingReviews.filter((r) => r.status === 'PENDING');
    const couldNotCheckRoutes = allRoutes.filter((r) => r.lastAttemptOutcome === 'Could not check');
    const contentAudit = runWholeSiteMixUpAudit();

    return {
      dailySummary: this.auditState.dailySummary,
      routes: allRoutes,
      pendingReviews,
      couldNotCheckRoutes,
      changeLog: this.auditState.changeLog,
      activeRuleChangesCount: this.getActiveRuleChanges().length,
      contentAudit
    };
  }

  /**
   * Test / verification helper (not exposed in public UI) to inspect or simulate
   * safe auto-publish vs hold vs undo behavior deterministically.
   */
  public simulateSafetyDecisionForRoute(params: {
    routeKey: string;
    field: PendingFactReview['field'];
    newValue: string | number | null;
    officialUrls: string[];
    routeClosed?: boolean;
  }) {
    const fact = this.auditState.factsByRoute[params.routeKey];
    if (!fact) return null;
    const oldVal =
      params.field === 'pointsPassMark'
        ? fact.pointsPassMark
        : params.field === 'annualSalaryMin'
        ? fact.annualSalaryMin
        : params.field === 'monthlySalaryMin'
        ? fact.monthlySalaryMin
        : params.field === 'livingFundsMin'
        ? fact.livingFundsMin
        : params.field === 'applicationFee'
        ? fact.applicationFee
        : params.field === 'processingTime'
        ? fact.processingTime
        : fact.routeStatus;

    return evaluateFactChangeSafety({
      field: params.field,
      oldValue: oldVal,
      newValue: params.newValue,
      officialUrlCount: params.officialUrls.length,
      routeClosed: params.routeClosed
    });
  }

  public logOutdatedReport(reportData: Omit<OutdatedInfoReport, 'id' | 'timestamp' | 'status'>): OutdatedInfoReport {
    this.ensureDataDirectory();
    let existingReports: OutdatedInfoReport[] = [];
    try {
      if (fs.existsSync(REPORTS_FILE_PATH)) {
        existingReports = JSON.parse(fs.readFileSync(REPORTS_FILE_PATH, 'utf-8'));
      }
    } catch {
      existingReports = [];
    }

    const newReport: OutdatedInfoReport = {
      id: `rep_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      status: 'PENDING_AUDIT',
      ...reportData
    };

    existingReports.unshift(newReport);
    try {
      fs.writeFileSync(REPORTS_FILE_PATH, JSON.stringify(existingReports, null, 2), 'utf-8');
    } catch (err) {
      console.warn('[OfficialRulesService] Failed to save report:', err);
    }

    return newReport;
  }

  private scheduleBackgroundRefresh() {
    const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;
    this.refreshTimer = setInterval(async () => {
      try {
        await this.refreshAllCountries('SCHEDULED');
      } catch (err) {
        console.warn('[OfficialRulesService] Scheduled daily refresh error:', err);
      }
    }, TWENTY_FOUR_HOURS_MS);

    if (this.refreshTimer && typeof this.refreshTimer.unref === 'function') {
      this.refreshTimer.unref();
    }
  }
}

export const groundedPolicyService = new GroundedPolicyService();
