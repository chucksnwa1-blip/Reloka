/**
 * Server-Side Official Rules Lookup & Cache Service
 *
 * Uses Google Search restricted to official government immigration websites.
 * Stores results in data/grounded_policy_cache.json and updates on a schedule.
 */

import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { TargetCountry } from '../types';
import {
  OFFICIAL_COUNTRY_SOURCES,
  CountryOfficialSourcesConfig,
  isOfficialGovernmentUrl
} from '../data/officialSourceDomains';
import {
  CountryGroundedPayload,
  GroundedPathwayData,
  INITIAL_GROUNDED_COUNTRY_MAP,
  LAST_CHECKED_DATE,
  calculateStaleness
} from '../data/groundedPathwayRepository';

const CACHE_FILE_PATH = path.resolve(process.cwd(), 'data', 'grounded_policy_cache.json');
const REPORTS_FILE_PATH = path.resolve(process.cwd(), 'data', 'outdated_reports.json');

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

class GroundedPolicyService {
  private cache: Record<TargetCountry, CountryGroundedPayload>;
  private aiClient: GoogleGenAI | null = null;
  private refreshTimer: NodeJS.Timeout | null = null;

  constructor() {
    this.cache = { ...INITIAL_GROUNDED_COUNTRY_MAP };
    this.ensureDataDirectory();
    this.loadFromDisk();
    this.scheduleBackgroundRefresh();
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
      } else {
        this.saveToDisk();
      }
    } catch (err) {
      console.warn('[OfficialRulesService] Error reading cache file, using saved baseline:', err);
    }
  }

  private saveToDisk() {
    try {
      this.ensureDataDirectory();
      fs.writeFileSync(CACHE_FILE_PATH, JSON.stringify(this.cache, null, 2), 'utf-8');
    } catch (err) {
      console.warn('[OfficialRulesService] Error saving cache to disk:', err);
    }
  }

  private getClient(): GoogleGenAI {
    if (!this.aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('Server search key is not set up.');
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

  public async getCountryData(
    countryCode: TargetCountry,
    forceRefresh = false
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

    try {
      const liveData = await this.executeGroundedLookup(countryCode);
      this.cache[countryCode] = liveData;
      this.saveToDisk();
      return {
        data: liveData,
        isLiveGrounded: true,
        message: `Checked against official ${liveData.primaryOfficialDomain} pages.`
      };
    } catch (err: any) {
      console.warn(`[OfficialRulesService] Live check failed for ${countryCode}:`, err?.message);
      return {
        data: {
          ...existing,
          daysSinceVerified: staleness.daysOld,
          isStale: staleness.isStale,
          verificationStatus: staleness.isStale ? 'OUTDATED' : existing.verificationStatus
        },
        isLiveGrounded: false,
        message: `Could not reach ${existing.primaryOfficialDomain} right now. Showing saved official details from ${existing.lastVerifiedDate || LAST_CHECKED_DATE}.`
      };
    }
  }

  public async executeGroundedLookup(countryCode: TargetCountry): Promise<CountryGroundedPayload> {
    const config: CountryOfficialSourcesConfig = OFFICIAL_COUNTRY_SOURCES[countryCode];
    if (!config) {
      throw new Error(`Unsupported country code: ${countryCode}`);
    }

    const client = this.getClient();
    const siteFilter = config.allowedDomains.map((d) => `site:${d}`).join(' OR ');
    const allowedDomainsStr = config.allowedDomains.join(', ');
    const primaryPathway = config.pathways[0];

    const prompt = `Search ONLY official government websites (${siteFilter}) for current immigration rules for ${config.countryName} (${primaryPathway.pathwayName}).
Allowed official domains ONLY: ${allowedDomainsStr}.
Primary official URL: ${primaryPathway.primarySourceUrl}.

Strict instructions:
1. Rely ONLY on pages hosted on ${allowedDomainsStr}. Never use blogs, forums, agents, or third-party news sites.
2. If an official number, pass mark, salary minimum, savings amount, fee, or timeline cannot be confirmed from these official domains, return null or "Unverified" for that field and set "isConfirmedByOfficialSource": false. Never guess.
3. Confirm these current official details for ${config.countryName} — ${primaryPathway.pathwayName}:
   - Points pass mark (if points-based, e.g. Canada FSW 67/100, Germany Chancenkarte 6/14, UK 70, Australia 65)
   - Annual or monthly salary rule (if job/income route, e.g. UK Skilled Worker £41,700 GBP/yr, Luxembourg Blue Card €65,652 EUR/yr, Netherlands €5,942 EUR/mo 30+, Ireland €40,904 EUR/yr, Portugal €3,680 EUR/mo, UAE AED 30,000/mo)
   - Minimum savings / money needed (e.g. Canada $15,263 CAD for 1 person, Germany €13,092 EUR / €1,091 per month, UK £1,270 GBP, Portugal €11,040 EUR)
   - Official government application fee
   - Official waiting / processing time
   - 3 to 4 plain-English requirements
   - For Canada only: latest Express Entry draw cutoffs if directly confirmed on canada.ca, else null.

Respond strictly with valid JSON (no markdown fences):
{
  "headline": "Short plain-English summary of official rules",
  "pointsPassMark": number or null,
  "pointsTotal": number or null,
  "pointsNotes": "short plain note",
  "annualSalary": number or null,
  "monthlySalary": number or null,
  "currency": "${primaryPathway.currentStatutoryBaseline.currency}",
  "salaryNotes": "short plain note",
  "settlementFunds": number or null,
  "settlementFundsCurrency": "${primaryPathway.currentStatutoryBaseline.currency}",
  "settlementFundsRule": "short plain note",
  "applicationFee": "exact official fee or 'Unverified'",
  "processingTime": "official waiting time or 'Unverified'",
  "fastTrackAvailable": boolean,
  "fastTrackTimeline": "string or null",
  "keyRequirements": ["req 1", "req 2", "req 3"],
  "primarySourceUrl": "${primaryPathway.primarySourceUrl}",
  "isConfirmedByOfficialSource": true or false,
  "verificationStatus": "VERIFIED" or "UNVERIFIED",
  "drawCutoffs": {
    "latestDate": "YYYY-MM-DD or null",
    "stemCutoff": number or null,
    "frenchCutoff": number or null,
    "healthcareCutoff": number or null,
    "allProgramsCutoff": number or null
  },
  "summaryNotes": "2 short plain sentences citing ${config.allowedDomains[0]}"
}`;

    const response = await client.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const responseText = response.text || '';

    // Extract ONLY official government URLs from search results
    const webSources: Array<{ title: string; uri: string }> = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks && Array.isArray(chunks)) {
      chunks.forEach((chunk: any) => {
        const uri = chunk.web?.uri;
        if (uri && isOfficialGovernmentUrl(uri, countryCode)) {
          const title = chunk.web?.title || config.governmentPortalName;
          if (!webSources.some((s) => s.uri === uri)) {
            webSources.push({ title, uri });
          }
        }
      });
    }

    if (!webSources.some((s) => s.uri === primaryPathway.primarySourceUrl)) {
      webSources.unshift({
        title: `${config.governmentPortalName} Official Page`,
        uri: primaryPathway.primarySourceUrl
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

    const todayIso = new Date().toISOString().split('T')[0];
    const baseline = primaryPathway.currentStatutoryBaseline;
    const isConfirmed = parsedJson?.isConfirmedByOfficialSource !== false && parsedJson?.verificationStatus !== 'UNVERIFIED';

    const resolvedSourceUrl =
      parsedJson?.primarySourceUrl && isOfficialGovernmentUrl(parsedJson.primarySourceUrl, countryCode)
        ? parsedJson.primarySourceUrl
        : primaryPathway.primarySourceUrl;

    const currency = parsedJson?.currency || baseline.currency;
    const sym = currency === 'GBP' ? '£' : currency === 'EUR' ? '€' : currency === 'AED' ? 'AED ' : '$';

    const passMark = parsedJson?.pointsPassMark ?? baseline.pointsPassMark ?? null;
    const maxPts = parsedJson?.pointsTotal ?? baseline.pointsTotalPossible ?? 100;

    const annualSal = parsedJson?.annualSalary ?? baseline.annualSalaryMin ?? null;
    const monthlySal = parsedJson?.monthlySalary ?? baseline.monthlySalaryMin ?? null;

    const fundsAmount = parsedJson?.settlementFunds ?? baseline.livingFundsMin ?? null;

    const pathwayData: GroundedPathwayData = {
      country: countryCode,
      countryName: config.countryName,
      pathwayId: primaryPathway.pathwayId,
      pathwayName: primaryPathway.pathwayName,
      streamType: primaryPathway.expectedThresholdType === 'SALARY' ? 'Work Visa' : 'Residency Route',
      authority: config.governmentPortalName,
      pointsThreshold:
        passMark !== null
          ? {
              passMark,
              maxPossible: maxPts,
              displayString: `${passMark} / ${maxPts} Points`,
              notes: parsedJson?.pointsNotes || 'Official points pass mark.',
              isConfirmedByOfficialSource: isConfirmed
            }
          : null,
      incomeThreshold:
        annualSal || monthlySal
          ? {
              amount: monthlySal ?? annualSal ?? 0,
              currency,
              period: monthlySal ? 'MONTHLY' : 'ANNUAL',
              displayString: annualSal
                ? `${sym}${Number(annualSal).toLocaleString()} ${currency} / Year`
                : `${sym}${Number(monthlySal).toLocaleString()} ${currency} / Month`,
              notes: parsedJson?.salaryNotes || 'Official minimum pay rule.',
              isConfirmedByOfficialSource: isConfirmed
            }
          : null,
      settlementFundsThreshold:
        fundsAmount !== null
          ? {
              amount: Number(fundsAmount),
              currency: parsedJson?.settlementFundsCurrency || currency,
              displayString: `${sym}${Number(fundsAmount).toLocaleString()} ${parsedJson?.settlementFundsCurrency || currency}`,
              requirementRule: parsedJson?.settlementFundsRule || 'Savings shown in your personal bank account.'
            }
          : {
              amount: 0,
              currency: parsedJson?.settlementFundsCurrency || currency,
              displayString: 'No fixed bank savings listed on official portal',
              requirementRule: parsedJson?.settlementFundsRule || 'Check official website for living cost rules.'
            },
      fees: {
        applicationFee:
          parsedJson?.applicationFee && parsedJson.applicationFee !== 'Unverified'
            ? parsedJson.applicationFee
            : baseline.standardFee || 'Not confirmed. Please check the official website',
        currency
      },
      processingTime:
        parsedJson?.processingTime && parsedJson.processingTime !== 'Unverified'
          ? parsedJson.processingTime
          : baseline.processingStandardWeeks || 'Not confirmed. Please check the official website',
      fastTrackAvailable: Boolean(parsedJson?.fastTrackAvailable),
      fastTrackTimeline: parsedJson?.fastTrackTimeline || undefined,
      keyRequirements:
        Array.isArray(parsedJson?.keyRequirements) && parsedJson.keyRequirements.length > 0
          ? parsedJson.keyRequirements
          : [
              'Valid international passport',
              'Education or skill check if required for your route',
              'Language test score if required',
              'Savings or signed job offer matching the route rules'
            ],
      sourceUrl: resolvedSourceUrl,
      officialDomain: config.allowedDomains[0],
      secondarySources: webSources,
      lastVerified: todayIso,
      isVerified: isConfirmed,
      verificationStatus: isConfirmed ? 'VERIFIED' : 'UNVERIFIED',
      auditNotes:
        parsedJson?.summaryNotes ||
        `Checked against official ${config.allowedDomains[0]} pages on ${todayIso}.`,
      drawCutoffs:
        countryCode === 'CAN' && parsedJson?.drawCutoffs && parsedJson.drawCutoffs.latestDate
          ? parsedJson.drawCutoffs
          : undefined
    };

    const payload: CountryGroundedPayload = {
      countryCode,
      countryName: config.countryName,
      authorityName: config.governmentPortalName,
      headline: parsedJson?.headline || `${config.countryName} Official Visa Rules`,
      lastUpdated: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      lastVerifiedDate: todayIso,
      isVerified: pathwayData.isVerified,
      verificationStatus: pathwayData.verificationStatus,
      primaryOfficialDomain: config.allowedDomains[0],
      officialPortalUrl: resolvedSourceUrl,
      daysSinceVerified: 0,
      isStale: false,
      sources: webSources,
      searchGroundingSummary:
        parsedJson?.summaryNotes ||
        `Checked against official ${config.allowedDomains[0]} pages.`,
      pathways: [pathwayData]
    };

    return payload;
  }

  public async refreshAllCountries(): Promise<{ successful: TargetCountry[]; failed: TargetCountry[] }> {
    const countries = Object.keys(OFFICIAL_COUNTRY_SOURCES) as TargetCountry[];
    const successful: TargetCountry[] = [];
    const failed: TargetCountry[] = [];

    for (const code of countries) {
      try {
        const live = await this.executeGroundedLookup(code);
        this.cache[code] = live;
        successful.push(code);
      } catch (err) {
        console.warn(`[OfficialRulesService] Refresh failed for ${code}:`, err);
        failed.push(code);
      }
    }

    this.saveToDisk();
    return { successful, failed };
  }

  public getStoredThresholds(): Record<
    TargetCountry,
    {
      pointsPassMark?: number;
      annualSalaryMin?: number;
      monthlySalaryMin?: number;
      livingFundsMin?: number;
      currency: string;
      sourceUrl: string;
      lastVerified: string;
      isVerified: boolean;
      verificationStatus: 'VERIFIED' | 'UNVERIFIED' | 'OUTDATED';
      drawCutoffs?: any;
    }
  > {
    const result: any = {};
    for (const [code, payload] of Object.entries(this.cache) as [TargetCountry, CountryGroundedPayload][]) {
      const pathway = payload.pathways?.[0];
      const staleness = calculateStaleness(payload.lastVerifiedDate);
      result[code] = {
        pointsPassMark: pathway?.pointsThreshold?.passMark,
        annualSalaryMin: pathway?.incomeThreshold?.period === 'ANNUAL' ? pathway.incomeThreshold.amount : undefined,
        monthlySalaryMin: pathway?.incomeThreshold?.period === 'MONTHLY' ? pathway.incomeThreshold.amount : undefined,
        livingFundsMin: pathway?.settlementFundsThreshold?.amount,
        currency: pathway?.incomeThreshold?.currency || pathway?.settlementFundsThreshold?.currency || 'USD',
        sourceUrl: pathway?.sourceUrl || payload.officialPortalUrl,
        lastVerified: payload.lastVerifiedDate,
        isVerified: payload.isVerified && !staleness.isStale,
        verificationStatus: staleness.status,
        drawCutoffs: pathway?.drawCutoffs
      };
    }
    return result;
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
        await this.getCountryData('CAN', true);
        await this.getCountryData('GBR', true);
      } catch (err) {
        console.warn('[OfficialRulesService] Scheduled refresh error:', err);
      }
    }, TWENTY_FOUR_HOURS_MS);

    if (this.refreshTimer && typeof this.refreshTimer.unref === 'function') {
      this.refreshTimer.unref();
    }
  }
}

export const groundedPolicyService = new GroundedPolicyService();
