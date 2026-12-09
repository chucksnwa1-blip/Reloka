/**
 * Whole-Site Mix-Up & Source Consistency Audit
 *
 * Enforces Reloka's core content integrity rules across:
 * 1. All 13 destination routes and all 12 steps per route
 * 2. All (destinationCountry, originCountry) home-country notes
 * 3. All route directory cards
 * 4. Generated Personal Roadmap outputs (including PDF content)
 * 5. Country-specific guides & FAQs
 *
 * Flags:
 * - UNTAGGED_HIDDEN: missing destinationCountry tag (hidden from users, Needs review)
 * - CROSS_COUNTRY_MIXUP: rule/term/domain from a different country appearing in a route
 * - ROUTE_MIXUP: wrong sub-route rule (e.g. Student Direct Stream inside Express Entry)
 * - MISSING_SOURCE: missing official government source URL (Needs review)
 */

import { TargetCountry, RelocationProfile } from '../types';
import { PAIR_ORIGIN_NOTES } from '../data/pairOriginNotes';
import { EXPANDED_VISA_PATHWAYS } from '../data/expandedDirectoryData';
import { buildAll13JourneyRoutes } from '../data/journeyTemplates';
import { BLOG_POSTS } from '../data/blogData';
import { buildPersonalRoadmap } from './roadmapBuilder';
import { evaluateAllRoutesForProfile } from './immigrationRulesEngine';

export type ContentIssueType =
  | 'UNTAGGED_HIDDEN'
  | 'CROSS_COUNTRY_MIXUP'
  | 'ROUTE_MIXUP'
  | 'MISSING_SOURCE';

export interface ContentAuditIssue {
  id: string;
  issueType: ContentIssueType;
  area: 'PAIR_NOTES' | 'JOURNEY_STEPS' | 'ROUTE_CARDS' | 'ROADMAP_OUTPUT' | 'GUIDES_BLOG';
  location: string;
  destinationTag: string;
  matchedTerm?: string;
  reason: string;
  statusLabel: 'Needs review';
}

export interface HiddenUntaggedItem {
  id: string;
  area: string;
  title: string;
  reason: string;
  statusLabel: 'Needs review';
}

export interface WholeSiteAuditResult {
  status: 'CLEAN' | 'NEEDS_REVIEW';
  checkedAt: string;
  totalItemsScanned: number;
  mixUpCount: number;
  untaggedHiddenCount: number;
  missingSourceCount: number;
  needsReviewCount: number;
  issues: ContentAuditIssue[];
  hiddenUntaggedItems: HiddenUntaggedItem[];
}

interface CountrySignatureRule {
  ownerCountry: TargetCountry;
  ownerLabel: string;
  patterns: RegExp[];
}

const COUNTRY_SIGNATURES: CountrySignatureRule[] = [
  {
    ownerCountry: 'GBR',
    ownerLabel: 'United Kingdom',
    patterns: [
      /\bEcctis\b/i,
      /\bIOM\b/i,
      /\bUKVI\b/i,
      /gov\.uk/i,
      /\bCertificate of Sponsorship\b/i,
      /\bImmigration Health Surcharge\b/i,
      /\bTB certificate\b/i,
      /\bTB screening\b/i
    ]
  },
  {
    ownerCountry: 'DEU',
    ownerLabel: 'Germany',
    patterns: [
      /\bAnabin\b/i,
      /\bZAB\b/i,
      /\bSperrkonto\b/i,
      /\bChancenkarte\b/i,
      /make-it-in-germany\.com/i
    ]
  },
  {
    ownerCountry: 'CAN',
    ownerLabel: 'Canada',
    patterns: [
      /\bExpress Entry\b/i,
      /canada\.ca/i,
      /\bTEER\s+[0-3]\b/i,
      /\bCLB\s*[0-9]/i,
      /\bLMIA\b/i,
      /\bWES Canada\b/i,
      /\bStudent Direct Stream\b/i,
      /\bNigeria Student Express\b/i,
      /\bIRCC\b/i,
      /\bPGWP\b/i
    ]
  },
  {
    ownerCountry: 'AUS',
    ownerLabel: 'Australia',
    patterns: [
      /\bVETASSESS\b/i,
      /immi\.homeaffairs\.gov\.au/i,
      /\bSubclass 189\b/i,
      /\bSkillSelect\b/i
    ]
  },
  {
    ownerCountry: 'NLD',
    ownerLabel: 'Netherlands',
    patterns: [/\bNuffic\b/i, /\bind\.nl\b/i, /\bKennismigrant\b/i, /\bZoekjaar\b/i]
  },
  {
    ownerCountry: 'IRL',
    ownerLabel: 'Ireland',
    patterns: [/enterprise\.gov\.ie/i, /irishimmigration\.ie/i, /\bStamp 1G\b/i]
  },
  {
    ownerCountry: 'LUX',
    ownerLabel: 'Luxembourg',
    patterns: [/guichet\.public\.lu/i, /\bguichet\.lu\b/i]
  },
  {
    ownerCountry: 'PRT',
    ownerLabel: 'Portugal',
    patterns: [/aima\.gov\.pt/i, /vistos\.mne\.gov\.pt/i, /\bD8 Digital Nomad\b/i]
  },
  {
    ownerCountry: 'USA',
    ownerLabel: 'United States',
    patterns: [/uscis\.gov/i, /travel\.state\.gov/i, /\bEB-2 NIW\b/i, /\bForm I-140\b/i]
  },
  {
    ownerCountry: 'ARE',
    ownerLabel: 'United Arab Emirates',
    patterns: [/icp\.gov\.ae/i, /gdrfad\.gov\.ae/i]
  }
];

function findForeignSignature(
  text: string,
  expectedCountry: TargetCountry
): { ownerLabel: string; matchedTerm: string } | null {
  if (!text) return null;
  for (const sig of COUNTRY_SIGNATURES) {
    if (sig.ownerCountry === expectedCountry) continue;
    for (const pattern of sig.patterns) {
      const m = text.match(pattern);
      if (m) {
        return { ownerLabel: sig.ownerLabel, matchedTerm: m[0] };
      }
    }
  }
  return null;
}

export function runWholeSiteMixUpAudit(): WholeSiteAuditResult {
  const issues: ContentAuditIssue[] = [];
  const hiddenUntaggedItems: HiddenUntaggedItem[] = [];
  let totalItemsScanned = 0;

  // 1. Scan all (destinationCountry, originCountry) pair notes
  for (const note of PAIR_ORIGIN_NOTES) {
    totalItemsScanned += 1;
    if (!note.destinationCountry) {
      hiddenUntaggedItems.push({
        id: note.id,
        area: 'Home-Country Notes',
        title: note.title,
        reason: 'Missing destination country tag — hidden from users.',
        statusLabel: 'Needs review'
      });
      issues.push({
        id: `untagged_note_${note.id}`,
        issueType: 'UNTAGGED_HIDDEN',
        area: 'PAIR_NOTES',
        location: `Pair Note: ${note.id} (${note.title})`,
        destinationTag: 'MISSING',
        reason: 'Note has no destination country tag, so it is hidden from users.',
        statusLabel: 'Needs review'
      });
      continue;
    }

    if (!note.officialSourceUrl || !note.officialSourceUrl.startsWith('http')) {
      issues.push({
        id: `missing_source_note_${note.id}`,
        issueType: 'MISSING_SOURCE',
        area: 'PAIR_NOTES',
        location: `Pair Note: ${note.destinationCountry} + ${note.originCountry} (${note.title})`,
        destinationTag: note.destinationCountry,
        reason: 'Missing official government source link.',
        statusLabel: 'Needs review'
      });
    }

    const combinedText = `${note.title} ${note.text} ${note.officialSourceUrl || ''}`;
    const leak = findForeignSignature(combinedText, note.destinationCountry);
    if (leak) {
      issues.push({
        id: `mixup_note_${note.id}`,
        issueType: 'CROSS_COUNTRY_MIXUP',
        area: 'PAIR_NOTES',
        location: `Pair Note: ${note.destinationCountry} + ${note.originCountry} (${note.title})`,
        destinationTag: note.destinationCountry,
        matchedTerm: leak.matchedTerm,
        reason: `Contains "${leak.matchedTerm}" (belongs to ${leak.ownerLabel}) inside a ${note.destinationCountry} note.`,
        statusLabel: 'Needs review'
      });
    }

    if (
      note.destinationRouteId === 'pw_can_express_entry' &&
      /\b(Student Direct Stream|Nigeria Student Express)\b/i.test(combinedText)
    ) {
      issues.push({
        id: `routemix_note_${note.id}`,
        issueType: 'ROUTE_MIXUP',
        area: 'PAIR_NOTES',
        location: `Pair Note: ${note.id}`,
        destinationTag: 'CAN (Express Entry)',
        matchedTerm: 'Student Direct Stream / NSE',
        reason: 'Study Permit rule appeared inside an Express Entry note.',
        statusLabel: 'Needs review'
      });
    }
  }

  // 2. Scan all 13 routes and all 12 steps per route
  const routes = buildAll13JourneyRoutes(EXPANDED_VISA_PATHWAYS);
  for (const route of routes) {
    for (const step of route.steps) {
      totalItemsScanned += 1;

      if (!step.destinationCountry) {
        hiddenUntaggedItems.push({
          id: `${route.pathwayId}_step_${step.stepNumber}`,
          area: `Step-by-Step Guide (${route.countryName})`,
          title: `Step ${step.stepNumber}: ${step.title}`,
          reason: 'Step missing destination tag — hidden from users.',
          statusLabel: 'Needs review'
        });
        issues.push({
          id: `untagged_step_${route.pathwayId}_${step.stepNumber}`,
          issueType: 'UNTAGGED_HIDDEN',
          area: 'JOURNEY_STEPS',
          location: `${route.countryName} — ${route.routeTitle} — Step ${step.stepNumber}`,
          destinationTag: 'MISSING',
          reason: 'Step has no destination country tag.',
          statusLabel: 'Needs review'
        });
        continue;
      }

      if (step.destinationCountry !== route.countryCode) {
        issues.push({
          id: `mismatch_step_${route.pathwayId}_${step.stepNumber}`,
          issueType: 'CROSS_COUNTRY_MIXUP',
          area: 'JOURNEY_STEPS',
          location: `${route.countryName} — ${route.routeTitle} — Step ${step.stepNumber}`,
          destinationTag: route.countryCode,
          matchedTerm: step.destinationCountry,
          reason: `Step belongs to ${step.destinationCountry} but was placed in ${route.countryCode}.`,
          statusLabel: 'Needs review'
        });
      }

      if (!step.officialUrl || !step.officialUrl.startsWith('http')) {
        issues.push({
          id: `missing_source_step_${route.pathwayId}_${step.stepNumber}`,
          issueType: 'MISSING_SOURCE',
          area: 'JOURNEY_STEPS',
          location: `${route.countryName} — ${route.routeTitle} — Step ${step.stepNumber}`,
          destinationTag: route.countryCode,
          reason: 'Step is missing an official government source URL.',
          statusLabel: 'Needs review'
        });
      }

      const stepCorpus = [
        step.title,
        step.whatItIs,
        step.whyItMatters,
        ...step.whatToDo,
        ...step.whatYouNeed,
        step.howMuchItCostsOfficial,
        step.officialUrl,
        ...(step.sourceCitations || []).map((c) => `${c.label} ${c.url}`)
      ].join(' ');

      const leak = findForeignSignature(stepCorpus, route.countryCode);
      if (leak) {
        issues.push({
          id: `mixup_step_${route.pathwayId}_${step.stepNumber}`,
          issueType: 'CROSS_COUNTRY_MIXUP',
          area: 'JOURNEY_STEPS',
          location: `${route.countryName} — ${route.routeTitle} — Step ${step.stepNumber} (${step.title})`,
          destinationTag: route.countryCode,
          matchedTerm: leak.matchedTerm,
          reason: `Contains "${leak.matchedTerm}" (belongs to ${leak.ownerLabel}) inside a ${route.countryName} guide step.`,
          statusLabel: 'Needs review'
        });
      }

      if (
        route.pathwayId === 'pw_can_express_entry' &&
        /\b(Student Direct Stream|Nigeria Student Express)\b/i.test(stepCorpus)
      ) {
        issues.push({
          id: `routemix_step_${route.pathwayId}_${step.stepNumber}`,
          issueType: 'ROUTE_MIXUP',
          area: 'JOURNEY_STEPS',
          location: `Canada Express Entry — Step ${step.stepNumber} (${step.title})`,
          destinationTag: 'CAN',
          matchedTerm: 'Student Direct Stream / NSE',
          reason: 'Study Permit rule (SDS/NSE) must not appear inside Canada Express Entry steps.',
          statusLabel: 'Needs review'
        });
      }
    }
  }

  // 3. Scan all 13 route directory cards
  for (const card of EXPANDED_VISA_PATHWAYS) {
    totalItemsScanned += 1;
    if (!card.officialSourceUrl || !card.officialSourceUrl.startsWith('http')) {
      issues.push({
        id: `missing_source_card_${card.id}`,
        issueType: 'MISSING_SOURCE',
        area: 'ROUTE_CARDS',
        location: `Route Card: ${card.countryName} — ${card.pathwayName}`,
        destinationTag: card.countryCode,
        reason: 'Route card is missing an official government URL.',
        statusLabel: 'Needs review'
      });
    }

    const cardText = [
      card.pathwayName,
      card.officialSourceName || '',
      card.plainReason || '',
      ...card.keyRequirements,
      ...card.pros,
      ...card.cons,
      card.officialSourceUrl
    ].join(' ');

    const leak = findForeignSignature(cardText, card.countryCode);
    if (leak) {
      issues.push({
        id: `mixup_card_${card.id}`,
        issueType: 'CROSS_COUNTRY_MIXUP',
        area: 'ROUTE_CARDS',
        location: `Route Card: ${card.countryName} — ${card.pathwayName}`,
        destinationTag: card.countryCode,
        matchedTerm: leak.matchedTerm,
        reason: `Contains "${leak.matchedTerm}" (belongs to ${leak.ownerLabel}) inside a ${card.countryName} route card.`,
        statusLabel: 'Needs review'
      });
    }
  }

  // 4. Scan representative Personal Roadmap outputs across destination + origin pairs
  const sampleChecks: Array<{ pathwayId: string; origin: string; currency: string }> = [
    { pathwayId: 'pw_can_express_entry', origin: 'NGA', currency: 'NGN' },
    { pathwayId: 'pw_can_express_entry', origin: 'IND', currency: 'INR' },
    { pathwayId: 'pw_gbr_skilled_worker', origin: 'NGA', currency: 'NGN' },
    { pathwayId: 'pw_deu_opportunity_card', origin: 'IND', currency: 'INR' },
    { pathwayId: 'pw_aus_subclass_189', origin: 'NGA', currency: 'NGN' },
    { pathwayId: 'pw_usa_eb2_niw', origin: 'IND', currency: 'INR' },
    { pathwayId: 'pw_lux_blue_card', origin: 'NGA', currency: 'NGN' }
  ];

  for (const sc of sampleChecks) {
    totalItemsScanned += 1;
    const sampleProfile: RelocationProfile = {
      id: 'audit_sample_profile',
      fullName: 'Audit Check User',
      email: 'audit@reloka.local',
      nationality: sc.origin,
      currentCountry: sc.origin,
      localCurrency: sc.currency,
      age: 30,
      highestEducation: 'BACHELORS',
      fieldOfStudy: 'Software Engineering',
      yearsExperience: 4,
      currentOccupation: 'Software Developer',
      nocIscoCode: '21232',
      languageProficiency: {
        testType: 'IELTS',
        overall: 7.5,
        listening: 7.5,
        reading: 7.5,
        writing: 7.5,
        speaking: 7.5
      },
      proofOfFundsLocal: 25000000,
      proofOfFundsUSD: 16000,
      targetCountries: ['CAN', 'DEU', 'GBR'],
      preferredStream: 'PERMANENT_RESIDENCY',
      hasJobOffer: false,
      familyMembersCount: 1,
      updatedAt: '2026-12-09'
    };

    const evaluated = evaluateAllRoutesForProfile(sampleProfile, EXPANDED_VISA_PATHWAYS);
    const roadmap = buildPersonalRoadmap({
      userProfile: sampleProfile,
      evaluatedPathways: evaluated,
      documents: [],
      selectedPathwayId: sc.pathwayId
    });

    const roadmapBodyText = [
      roadmap.primaryRoute.simpleReason,
      roadmap.primaryRoute.whatStopsStrongerMatch,
      ...roadmap.steps.flatMap((s) => [s.title, ...s.whatToDo, s.officialCost, s.officialUrl]),
      ...roadmap.documentChecklist.map((c) => `${c.title} ${c.whereToGetLocally}`),
      ...roadmap.moneyPlan.items.map((m) => `${m.label} ${m.officialAmount} ${m.note}`),
      ...roadmap.mistakesAndScams,
      ...roadmap.next3ActionsThisWeek
    ].join(' ');

    const destCode = roadmap.primaryRoute.countryCode;
    const leak = findForeignSignature(roadmapBodyText, destCode);
    if (leak) {
      issues.push({
        id: `mixup_roadmap_${sc.pathwayId}_${sc.origin}`,
        issueType: 'CROSS_COUNTRY_MIXUP',
        area: 'ROADMAP_OUTPUT',
        location: `Roadmap (${destCode} + ${sc.origin})`,
        destinationTag: destCode,
        matchedTerm: leak.matchedTerm,
        reason: `Generated roadmap for ${destCode} + ${sc.origin} contains "${leak.matchedTerm}" (${leak.ownerLabel}).`,
        statusLabel: 'Needs review'
      });
    }

    if (
      sc.pathwayId === 'pw_can_express_entry' &&
      /\b(Student Direct Stream|Nigeria Student Express)\b/i.test(roadmapBodyText)
    ) {
      issues.push({
        id: `routemix_roadmap_${sc.pathwayId}_${sc.origin}`,
        issueType: 'ROUTE_MIXUP',
        area: 'ROADMAP_OUTPUT',
        location: `Roadmap (${sc.pathwayId} + ${sc.origin})`,
        destinationTag: 'CAN',
        matchedTerm: 'Student Direct Stream / NSE',
        reason: 'Canada Express Entry roadmap must not include Study Permit SDS/NSE rules.',
        statusLabel: 'Needs review'
      });
    }
  }

  // 5. Scan country-tagged guides/FAQs
  for (const post of BLOG_POSTS) {
    if (post.country === 'GLOBAL') continue;
    totalItemsScanned += 1;
    const postText = [
      post.title,
      post.subtitle,
      post.summary,
      ...post.keyTakeaways,
      ...post.practicalSteps.map((s) => `${s.title} ${s.description} ${s.tips || ''}`),
      ...post.faqs.map((f) => `${f.question} ${f.answer}`)
    ].join(' ');

    const leak = findForeignSignature(postText, post.country as TargetCountry);
    if (leak) {
      issues.push({
        id: `mixup_blog_${post.id}`,
        issueType: 'CROSS_COUNTRY_MIXUP',
        area: 'GUIDES_BLOG',
        location: `Guide: ${post.title}`,
        destinationTag: post.country,
        matchedTerm: leak.matchedTerm,
        reason: `Contains "${leak.matchedTerm}" (${leak.ownerLabel}) inside a ${post.country} guide.`,
        statusLabel: 'Needs review'
      });
    }
  }

  const mixUpCount = issues.filter(
    (i) => i.issueType === 'CROSS_COUNTRY_MIXUP' || i.issueType === 'ROUTE_MIXUP'
  ).length;
  const untaggedHiddenCount = issues.filter((i) => i.issueType === 'UNTAGGED_HIDDEN').length;
  const missingSourceCount = issues.filter((i) => i.issueType === 'MISSING_SOURCE').length;

  return {
    status: issues.length === 0 ? 'CLEAN' : 'NEEDS_REVIEW',
    checkedAt: new Date().toISOString(),
    totalItemsScanned,
    mixUpCount,
    untaggedHiddenCount,
    missingSourceCount,
    needsReviewCount: issues.length,
    issues,
    hiddenUntaggedItems
  };
}
