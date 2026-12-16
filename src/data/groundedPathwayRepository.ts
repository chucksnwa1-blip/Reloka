/**
 * Official Country Rules & Thresholds Repository
 *
 * All fees, points, income minimums, waiting times, and links below come only from
 * each country's official government website.
 * Last checked date: 2026-12-07
 */

import { TargetCountry } from '../types';

export type VerificationStatus = 'VERIFIED' | 'UNVERIFIED' | 'OUTDATED';

export interface GroundedIncomeThreshold {
  amount: number;
  currency: string;
  period: 'ANNUAL' | 'MONTHLY';
  displayString: string;
  notes?: string;
  isConfirmedByOfficialSource: boolean;
}

export interface GroundedPointsThreshold {
  passMark: number;
  maxPossible: number;
  displayString: string;
  notes?: string;
  isConfirmedByOfficialSource: boolean;
}

export interface GroundedFees {
  applicationFee: string;
  currency: string;
  healthSurcharge?: string;
  biometricsFee?: string;
  notes?: string;
}

export interface GroundedPathwayData {
  country: TargetCountry;
  countryName: string;
  pathwayId: string;
  pathwayName: string;
  streamType: string;
  authority: string;
  pointsThreshold: GroundedPointsThreshold | null;
  incomeThreshold: GroundedIncomeThreshold | null;
  settlementFundsThreshold: {
    amount: number;
    currency: string;
    displayString: string;
    requirementRule: string;
  };
  fees: GroundedFees;
  processingTime: string;
  fastTrackAvailable: boolean;
  fastTrackTimeline?: string;
  keyRequirements: string[];
  sourceUrl: string;
  officialDomain: string;
  secondarySources: Array<{ title: string; uri: string }>;
  lastVerified: string;
  isVerified: boolean;
  verificationStatus: VerificationStatus;
  auditNotes: string;
  drawCutoffs?: {
    latestDrawNumber?: string;
    latestDate?: string;
    stemCutoff?: number;
    frenchCutoff?: number;
    healthcareCutoff?: number;
    allProgramsCutoff?: number;
  };
}

export interface CountryGroundedPayload {
  countryCode: TargetCountry;
  countryName: string;
  authorityName: string;
  headline: string;
  lastUpdated: string;
  lastVerifiedDate: string;
  isVerified: boolean;
  verificationStatus: VerificationStatus;
  primaryOfficialDomain: string;
  officialPortalUrl: string;
  pathways: GroundedPathwayData[];
  sources: Array<{ title: string; uri: string }>;
  searchGroundingSummary?: string;
  daysSinceVerified: number;
  isStale: boolean;
}

export function calculateStaleness(lastVerifiedIso: string): {
  daysOld: number;
  isStale: boolean;
  status: VerificationStatus;
} {
  try {
    const verifiedTime = new Date(lastVerifiedIso).getTime();
    if (isNaN(verifiedTime)) {
      return { daysOld: 999, isStale: true, status: 'UNVERIFIED' };
    }
    const diffMs = Date.now() - verifiedTime;
    const daysOld = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
    if (daysOld > 30) {
      return { daysOld, isStale: true, status: 'OUTDATED' };
    }
    return { daysOld, isStale: false, status: 'VERIFIED' };
  } catch {
    return { daysOld: 999, isStale: true, status: 'UNVERIFIED' };
  }
}

export const LAST_CHECKED_DATE = '2026-12-07';

/**
 * Baseline official data for the 10 Reloka countries (13 routes total).
 */
export const INITIAL_GROUNDED_COUNTRY_MAP: Record<TargetCountry, CountryGroundedPayload> = {
  CAN: {
    countryCode: 'CAN',
    countryName: 'Canada',
    authorityName: 'Immigration, Refugees and Citizenship Canada (canada.ca)',
    headline: 'Express Entry: 67/100 Selection Grid & $15,263 CAD Savings Rule',
    lastUpdated: 'December 2026',
    lastVerifiedDate: LAST_CHECKED_DATE,
    isVerified: true,
    verificationStatus: 'VERIFIED',
    primaryOfficialDomain: 'canada.ca',
    officialPortalUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/federal-skilled-workers/six-selection-factors-federal-skilled-workers.html',
    daysSinceVerified: 0,
    isStale: false,
    sources: [
      {
        title: 'IRCC (canada.ca) - Federal Skilled Worker 6 Selection Factors',
        uri: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/federal-skilled-workers/six-selection-factors-federal-skilled-workers.html'
      },
      {
        title: 'IRCC (canada.ca) - Proof of Funds',
        uri: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/proof-funds.html'
      },
      {
        title: 'IRCC (canada.ca) - Express Entry Job Offers (3 Nov 2026 LMIA update)',
        uri: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/job-offer.html'
      },
      {
        title: 'IRCC (canada.ca) - Express Entry Changes',
        uri: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/changes.html'
      }
    ],
    searchGroundingSummary:
      'From canada.ca: Federal Skilled Worker requires at least 67 out of 100 points and 1 year of skilled work (TEER 0, 1, 2, or 3) to enter Express Entry, plus $15,263 CAD savings for 1 person. Effective 3 November 2026, a Canadian job offer no longer needs an LMIA (Labour Market Impact Assessment) to count.',
    pathways: [
      {
        country: 'CAN',
        countryName: 'Canada',
        pathwayId: 'can_fswp',
        pathwayName: 'Express Entry (Federal Skilled Worker)',
        streamType: 'Permanent Residency',
        authority: 'IRCC (canada.ca)',
        pointsThreshold: {
          passMark: 67,
          maxPossible: 100,
          displayString: '67 / 100 Points (FSW Grid)',
          notes: 'Separate from your CRS ranking score (out of 1,270 under 3 November 2026 Labour Market Integration rules) used in invitation rounds.',
          isConfirmedByOfficialSource: true
        },
        incomeThreshold: null,
        settlementFundsThreshold: {
          amount: 15263,
          currency: 'CAD',
          displayString: '$15,263 CAD (approximate ₦16,860,000 NGN as of 2026-12-07)',
          requirementRule: 'Minimum savings for 1 person (more needed for family members).'
        },
        fees: {
          applicationFee: '$1,525 CAD ($950 processing + $575 Right of PR; + $85 biometrics)',
          currency: 'CAD',
          biometricsFee: '$85 CAD'
        },
        processingTime: '5 - 7 months',
        fastTrackAvailable: false,
        keyRequirements: [
          'Score at least 67 out of 100 points on the Federal Skilled Worker grid',
          'At least 1 year of paid full-time skilled work (or equal part-time) in TEER 0, 1, 2, or 3',
          'Language test meeting at least CLB 7 in all 4 skills',
          'Education report (ECA) from an approved Canadian group (WES, ICAS, IQAS, CES, or ICES)',
          'Effective 3 November 2026: no LMIA needed (LMIA gives 0 extra points or priority); Labour Market Integration awards 50, 70, or 100 CRS points for qualifying high-wage job offers (1.3x, 1.5x, or 2x median wage)'
        ],
        sourceUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/federal-skilled-workers/six-selection-factors-federal-skilled-workers.html',
        officialDomain: 'canada.ca',
        secondarySources: [
          {
            title: 'IRCC Proof of Funds (canada.ca)',
            uri: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/proof-funds.html'
          },
          {
            title: 'IRCC Valid Job Offer Rules (canada.ca)',
            uri: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/job-offer.html'
          }
        ],
        lastVerified: '2026-12-09',
        isVerified: true,
        verificationStatus: 'VERIFIED',
        auditNotes: 'Checked against IRCC (canada.ca) on 2026-12-09 including 3 November 2026 LMIA removal rule.'
      }
    ]
  },
  DEU: {
    countryCode: 'DEU',
    countryName: 'Germany',
    authorityName: 'Make it in Germany (make-it-in-germany.com) / BAMF',
    headline: 'Chancenkarte (Opportunity Card): 6/14 Points & €13,092 EUR Blocked Account',
    lastUpdated: 'December 2026',
    lastVerifiedDate: LAST_CHECKED_DATE,
    isVerified: true,
    verificationStatus: 'VERIFIED',
    primaryOfficialDomain: 'make-it-in-germany.com',
    officialPortalUrl: 'https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card',
    daysSinceVerified: 0,
    isStale: false,
    sources: [
      {
        title: 'Make it in Germany - Opportunity Card (Chancenkarte)',
        uri: 'https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card'
      },
      {
        title: 'BAMF Official Portal (bamf.de)',
        uri: 'https://www.bamf.de'
      }
    ],
    searchGroundingSummary:
      'From make-it-in-germany.com: The Opportunity Card (Chancenkarte) lets skilled workers enter Germany for up to 1 year to look for a job. You need 6 out of 14 points (or full degree recognition) and €1,091 EUR per month (€13,092 EUR total) in a blocked account.',
    pathways: [
      {
        country: 'DEU',
        countryName: 'Germany',
        pathwayId: 'deu_chancenkarte',
        pathwayName: 'Chancenkarte (Opportunity Card)',
        streamType: 'Job Seeker Route',
        authority: 'Make it in Germany (make-it-in-germany.com)',
        pointsThreshold: {
          passMark: 6,
          maxPossible: 14,
          displayString: '6 / 14 Points',
          notes: 'Or automatic pass if your degree/training is fully recognized in Germany.',
          isConfirmedByOfficialSource: true
        },
        incomeThreshold: null,
        settlementFundsThreshold: {
          amount: 13092,
          currency: 'EUR',
          displayString: '€13,092 EUR (€1,091/mo blocked account)',
          requirementRule: 'Blocked bank account (Sperrkonto) showing €1,091 EUR per month for 12 months.'
        },
        fees: {
          applicationFee: '€75 EUR',
          currency: 'EUR'
        },
        processingTime: '1 - 3 months',
        fastTrackAvailable: false,
        keyRequirements: [
          'University degree or at least 2 years of vocational training',
          'German A1 or English B2 language test',
          'At least 6 points out of 14 (or full German degree recognition)',
          '€13,092 EUR in a blocked bank account (Sperrkonto)'
        ],
        sourceUrl: 'https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card',
        officialDomain: 'make-it-in-germany.com',
        secondarySources: [{ title: 'BAMF (bamf.de)', uri: 'https://www.bamf.de' }],
        lastVerified: LAST_CHECKED_DATE,
        isVerified: true,
        verificationStatus: 'VERIFIED',
        auditNotes: 'Checked against make-it-in-germany.com.'
      }
    ]
  },
  GBR: {
    countryCode: 'GBR',
    countryName: 'United Kingdom',
    authorityName: 'UK Visas and Immigration (gov.uk)',
    headline: 'Skilled Worker Visa: £41,700 GBP Salary Minimum & Approved Job Offer Required',
    lastUpdated: 'December 2026',
    lastVerifiedDate: LAST_CHECKED_DATE,
    isVerified: true,
    verificationStatus: 'VERIFIED',
    primaryOfficialDomain: 'gov.uk',
    officialPortalUrl: 'https://www.gov.uk/skilled-worker-visa',
    daysSinceVerified: 0,
    isStale: false,
    sources: [
      {
        title: 'UK Government (gov.uk) - Skilled Worker Visa',
        uri: 'https://www.gov.uk/skilled-worker-visa'
      },
      {
        title: 'UK Government (gov.uk) - Visa Fees & Health Surcharge',
        uri: 'https://www.gov.uk/skilled-worker-visa/how-much-it-costs'
      }
    ],
    searchGroundingSummary:
      'From gov.uk: You must have a job offer from an approved UK employer before you can apply. The standard minimum salary is £41,700 GBP per year (or the job going rate, whichever is higher), plus 70 points and £1,270 GBP in savings unless your employer covers it.',
    pathways: [
      {
        country: 'GBR',
        countryName: 'United Kingdom',
        pathwayId: 'gbr_skilled_worker',
        pathwayName: 'Skilled Worker Visa',
        streamType: 'Work Visa (Needs Job Offer)',
        authority: 'UK Home Office (gov.uk)',
        pointsThreshold: {
          passMark: 70,
          maxPossible: 70,
          displayString: '70 / 70 Points',
          notes: 'Includes mandatory job offer (20), skill level (20), English B1 (10), and salary (20).',
          isConfirmedByOfficialSource: true
        },
        incomeThreshold: {
          amount: 41700,
          currency: 'GBP',
          period: 'ANNUAL',
          displayString: '£41,700 GBP / year (or higher going rate)',
          notes: 'Lower rates can apply only for specific shortage roles or people under 26.',
          isConfirmedByOfficialSource: true
        },
        settlementFundsThreshold: {
          amount: 1270,
          currency: 'GBP',
          displayString: '£1,270 GBP',
          requirementRule: 'Must sit in your bank account for at least 28 days in a row (unless your sponsor pays).'
        },
        fees: {
          applicationFee: '£819 (up to 3 years) / £1,618 (over 3 years)',
          currency: 'GBP',
          healthSurcharge: '£1,035 GBP per year (Immigration Health Surcharge)'
        },
        processingTime: '3 - 8 weeks',
        fastTrackAvailable: true,
        fastTrackTimeline: '5 working days (Priority) / next working day (Super Priority)',
        keyRequirements: [
          'Confirmed job offer from an approved UK sponsor employer',
          'Salary of at least £41,700 GBP per year (or the role going rate)',
          'Approved English test (at least B1 level)',
          '£1,270 GBP savings held for 28 days (if sponsor does not cover maintenance)'
        ],
        sourceUrl: 'https://www.gov.uk/skilled-worker-visa',
        officialDomain: 'gov.uk',
        secondarySources: [
          { title: 'UK Visa Costs (gov.uk)', uri: 'https://www.gov.uk/skilled-worker-visa/how-much-it-costs' }
        ],
        lastVerified: LAST_CHECKED_DATE,
        isVerified: true,
        verificationStatus: 'VERIFIED',
        auditNotes: 'Checked against gov.uk.'
      }
    ]
  },
  LUX: {
    countryCode: 'LUX',
    countryName: 'Luxembourg',
    authorityName: 'Guichet.lu (Luxembourg Government)',
    headline: 'EU Blue Card: €65,652 EUR Salary Minimum & Work Contract Required',
    lastUpdated: 'December 2026',
    lastVerifiedDate: LAST_CHECKED_DATE,
    isVerified: true,
    verificationStatus: 'VERIFIED',
    primaryOfficialDomain: 'guichet.public.lu',
    officialPortalUrl: 'https://guichet.public.lu/en/citoyens/immigration/plus-3-mois/ressortissant-tiers/salarie-hautement-qualifie/carte-bleue-europeenne.html',
    daysSinceVerified: 0,
    isStale: false,
    sources: [
      {
        title: 'Guichet.lu - EU Blue Card in Luxembourg',
        uri: 'https://guichet.public.lu/en/citoyens/immigration/plus-3-mois/ressortissant-tiers/salarie-hautement-qualifie/carte-bleue-europeenne.html'
      }
    ],
    searchGroundingSummary:
      'From guichet.public.lu: The Luxembourg EU Blue Card requires a signed work contract of at least 6 months paying at least €65,652 EUR per year (effective March 3, 2026), plus a recognized university degree or qualifying high-level experience.',
    pathways: [
      {
        country: 'LUX',
        countryName: 'Luxembourg',
        pathwayId: 'lux_blue_card',
        pathwayName: 'EU Blue Card (Luxembourg)',
        streamType: 'Work Visa (Needs Job Offer)',
        authority: 'Guichet.lu (guichet.public.lu)',
        pointsThreshold: null,
        incomeThreshold: {
          amount: 65652,
          currency: 'EUR',
          period: 'ANNUAL',
          displayString: '€65,652 EUR / year minimum salary',
          notes: 'Updated threshold from March 3, 2026.',
          isConfirmedByOfficialSource: true
        },
        settlementFundsThreshold: {
          amount: 0,
          currency: 'EUR',
          displayString: 'No fixed bank savings rule (€80 visa fee; job salary covers living)',
          requirementRule: 'Your signed Luxembourg employment contract proves ongoing income.'
        },
        fees: {
          applicationFee: '€80 EUR',
          currency: 'EUR'
        },
        processingTime: '1 - 3 months',
        fastTrackAvailable: false,
        keyRequirements: [
          'Signed work contract of 6 months or longer with a Luxembourg employer',
          'Annual gross salary of at least €65,652 EUR',
          'Recognized university degree (3+ years) or 5 years high-level IT experience'
        ],
        sourceUrl: 'https://guichet.public.lu/en/citoyens/immigration/plus-3-mois/ressortissant-tiers/salarie-hautement-qualifie/carte-bleue-europeenne.html',
        officialDomain: 'guichet.public.lu',
        secondarySources: [],
        lastVerified: LAST_CHECKED_DATE,
        isVerified: true,
        verificationStatus: 'VERIFIED',
        auditNotes: 'Checked against guichet.public.lu.'
      }
    ]
  },
  NLD: {
    countryCode: 'NLD',
    countryName: 'Netherlands',
    authorityName: 'Immigration and Naturalisation Service (ind.nl)',
    headline: 'Highly Skilled Migrant (€5,942/mo age 30+) & Orientation Year (Zoekjaar)',
    lastUpdated: 'December 2026',
    lastVerifiedDate: LAST_CHECKED_DATE,
    isVerified: true,
    verificationStatus: 'VERIFIED',
    primaryOfficialDomain: 'ind.nl',
    officialPortalUrl: 'https://ind.nl/en/residence-permits/work/highly-skilled-migrant',
    daysSinceVerified: 0,
    isStale: false,
    sources: [
      {
        title: 'IND (ind.nl) - Highly Skilled Migrant',
        uri: 'https://ind.nl/en/residence-permits/work/highly-skilled-migrant'
      },
      {
        title: 'IND (ind.nl) - Orientation Year (Zoekjaar)',
        uri: 'https://ind.nl/en/residence-permits/work/orientation-year-highly-educated-persons'
      }
    ],
    searchGroundingSummary:
      'From ind.nl: Highly Skilled Migrant requires a job offer from an IND-recognized sponsor paying €5,942 EUR/month (age 30+) or €4,357 EUR/month (under 30), excl. 8% holiday pay. Orientation Year allows top-200 or Dutch university graduates to work in the Netherlands for 1 year without a sponsor.',
    pathways: [
      {
        country: 'NLD',
        countryName: 'Netherlands',
        pathwayId: 'nld_kennismigrant',
        pathwayName: 'Highly Skilled Migrant (Kennismigrant)',
        streamType: 'Work Visa (Needs Job Offer)',
        authority: 'IND (ind.nl)',
        pointsThreshold: null,
        incomeThreshold: {
          amount: 5942,
          currency: 'EUR',
          period: 'MONTHLY',
          displayString: '€5,942 EUR/mo (age 30+) or €4,357 EUR/mo (under 30)',
          notes: 'Excludes 8% holiday allowance. Reduced to €3,122/mo after Orientation Year.',
          isConfirmedByOfficialSource: true
        },
        settlementFundsThreshold: {
          amount: 0,
          currency: 'EUR',
          displayString: 'No fixed bank savings rule (€423 visa fee; job salary covers living)',
          requirementRule: 'Requires an employment contract with an IND-recognized sponsor.'
        },
        fees: {
          applicationFee: '€423 EUR',
          currency: 'EUR'
        },
        processingTime: '2 - 4 weeks',
        fastTrackAvailable: true,
        fastTrackTimeline: 'Usually 2 weeks through IND-recognized sponsors',
        keyRequirements: [
          'Job offer from an IND-recognized sponsor employer',
          'Gross monthly salary of €5,942 EUR (30+) or €4,357 EUR (under 30)',
          'Clean background declaration'
        ],
        sourceUrl: 'https://ind.nl/en/residence-permits/work/highly-skilled-migrant',
        officialDomain: 'ind.nl',
        secondarySources: [],
        lastVerified: LAST_CHECKED_DATE,
        isVerified: true,
        verificationStatus: 'VERIFIED',
        auditNotes: 'Checked against ind.nl.'
      },
      {
        country: 'NLD',
        countryName: 'Netherlands',
        pathwayId: 'nld_zoekjaar',
        pathwayName: 'Orientation Year (Zoekjaar)',
        streamType: 'Graduate Work Permit',
        authority: 'IND (ind.nl)',
        pointsThreshold: null,
        incomeThreshold: null,
        settlementFundsThreshold: {
          amount: 0,
          currency: 'EUR',
          displayString: 'No fixed bank savings rule (€254 visa fee)',
          requirementRule: 'Fee only; no job offer or fixed savings limit listed on IND page.'
        },
        fees: {
          applicationFee: '€254 EUR',
          currency: 'EUR'
        },
        processingTime: '4 - 8 weeks',
        fastTrackAvailable: false,
        keyRequirements: [
          'Master’s or PhD finished within the last 3 years from a Dutch or top-200 global university',
          'Degree check (Nuffic) if you graduated outside the Netherlands',
          'English or Dutch test if required for non-Dutch degrees'
        ],
        sourceUrl: 'https://ind.nl/en/residence-permits/work/orientation-year-highly-educated-persons',
        officialDomain: 'ind.nl',
        secondarySources: [],
        lastVerified: LAST_CHECKED_DATE,
        isVerified: true,
        verificationStatus: 'VERIFIED',
        auditNotes: 'Checked against ind.nl.'
      }
    ]
  },
  IRL: {
    countryCode: 'IRL',
    countryName: 'Ireland',
    authorityName: 'DETE (enterprise.gov.ie) & Irish Immigration (irishimmigration.ie)',
    headline: 'Critical Skills Employment Permit (€40,904+ Salary) & Stamp 1G Graduate Scheme',
    lastUpdated: 'December 2026',
    lastVerifiedDate: LAST_CHECKED_DATE,
    isVerified: true,
    verificationStatus: 'VERIFIED',
    primaryOfficialDomain: 'enterprise.gov.ie',
    officialPortalUrl: 'https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/critical-skills-employment-permit/',
    daysSinceVerified: 0,
    isStale: false,
    sources: [
      {
        title: 'DETE (enterprise.gov.ie) - Critical Skills Employment Permit',
        uri: 'https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/critical-skills-employment-permit/'
      },
      {
        title: 'Irish Immigration (irishimmigration.ie) - Third Level Graduate Programme',
        uri: 'https://www.irishimmigration.ie/my-situation-has-changed-since-i-arrived-in-ireland/third-level-graduate-programme/'
      }
    ],
    searchGroundingSummary:
      'From enterprise.gov.ie & irishimmigration.ie: Critical Skills Employment Permit requires a 2-year job offer paying €40,904+ EUR/yr (with relevant degree on the Critical Skills list) or €68,911+ EUR/yr (without a degree). Stamp 1G is for recent graduates of Irish colleges.',
    pathways: [
      {
        country: 'IRL',
        countryName: 'Ireland',
        pathwayId: 'irl_csep',
        pathwayName: 'Critical Skills Employment Permit',
        streamType: 'Work Visa (Needs Job Offer)',
        authority: 'DETE (enterprise.gov.ie)',
        pointsThreshold: null,
        incomeThreshold: {
          amount: 40904,
          currency: 'EUR',
          period: 'ANNUAL',
          displayString: '€40,904 EUR/year (or €68,911 EUR/year without matching degree)',
          notes: 'Updated minimum pay from DETE.',
          isConfirmedByOfficialSource: true
        },
        settlementFundsThreshold: {
          amount: 0,
          currency: 'EUR',
          displayString: 'No fixed bank savings rule (€1,000 permit fee + €300 residence card)',
          requirementRule: '2-year job contract proves income.'
        },
        fees: {
          applicationFee: '€1,000 EUR (+ €300 IRP residence card)',
          currency: 'EUR'
        },
        processingTime: '4 - 8 weeks',
        fastTrackAvailable: true,
        fastTrackTimeline: 'Trusted Partner employers often faster (~2-3 weeks)',
        keyRequirements: [
          '2-year job offer on Ireland’s Critical Skills list',
          'Annual pay of €40,904+ EUR (with relevant degree) or €68,911+ EUR',
          'Job offer from an employer registered in Ireland'
        ],
        sourceUrl: 'https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/critical-skills-employment-permit/',
        officialDomain: 'enterprise.gov.ie',
        secondarySources: [],
        lastVerified: LAST_CHECKED_DATE,
        isVerified: true,
        verificationStatus: 'VERIFIED',
        auditNotes: 'Checked against enterprise.gov.ie.'
      },
      {
        country: 'IRL',
        countryName: 'Ireland',
        pathwayId: 'irl_stamp1g',
        pathwayName: 'Third Level Graduate Scheme (Stamp 1G)',
        streamType: 'Graduate Work Permit',
        authority: 'Irish Immigration (irishimmigration.ie)',
        pointsThreshold: null,
        incomeThreshold: null,
        settlementFundsThreshold: {
          amount: 0,
          currency: 'EUR',
          displayString: 'No fixed bank savings rule (€300 residence card fee)',
          requirementRule: 'Only for graduates of eligible Irish colleges.'
        },
        fees: {
          applicationFee: '€300 EUR (IRP card)',
          currency: 'EUR'
        },
        processingTime: '2 - 4 weeks',
        fastTrackAvailable: false,
        keyRequirements: [
          'Completed an eligible Bachelor’s, Master’s, or PhD in Ireland',
          'Valid passport and health insurance',
          'Apply within 6 months of receiving your final results'
        ],
        sourceUrl: 'https://www.irishimmigration.ie/my-situation-has-changed-since-i-arrived-in-ireland/third-level-graduate-programme/',
        officialDomain: 'irishimmigration.ie',
        secondarySources: [],
        lastVerified: LAST_CHECKED_DATE,
        isVerified: true,
        verificationStatus: 'VERIFIED',
        auditNotes: 'Checked against irishimmigration.ie.'
      }
    ]
  },
  PRT: {
    countryCode: 'PRT',
    countryName: 'Portugal',
    authorityName: 'Portuguese Visa Portal (vistos.mne.gov.pt) & AIMA (aima.gov.pt)',
    headline: 'D8 Digital Nomad Visa: €3,680 EUR/month Remote Income & €11,040 EUR Savings',
    lastUpdated: 'December 2026',
    lastVerifiedDate: LAST_CHECKED_DATE,
    isVerified: true,
    verificationStatus: 'VERIFIED',
    primaryOfficialDomain: 'vistos.mne.gov.pt',
    officialPortalUrl: 'https://vistos.mne.gov.pt/en/national-visas/general-information/type-of-visa',
    daysSinceVerified: 0,
    isStale: false,
    sources: [
      {
        title: 'Portuguese Ministry of Foreign Affairs (vistos.mne.gov.pt) - National Visas',
        uri: 'https://vistos.mne.gov.pt/en/national-visas/general-information/type-of-visa'
      },
      {
        title: 'AIMA (aima.gov.pt)',
        uri: 'https://aima.gov.pt'
      }
    ],
    searchGroundingSummary:
      'From vistos.mne.gov.pt: The D8 Digital Nomad Visa requires remote income of at least 4 times Portugal’s minimum wage (€3,680 EUR/month based on €920 min wage) plus savings of at least 12 times minimum wage (€11,040 EUR).',
    pathways: [
      {
        country: 'PRT',
        countryName: 'Portugal',
        pathwayId: 'prt_d8',
        pathwayName: 'D8 Digital Nomad Visa',
        streamType: 'Remote Work Visa',
        authority: 'Portuguese Foreign Ministry / AIMA (vistos.mne.gov.pt)',
        pointsThreshold: null,
        incomeThreshold: {
          amount: 3680,
          currency: 'EUR',
          period: 'MONTHLY',
          displayString: '€3,680 EUR / month remote income (4x €920 min wage)',
          notes: 'Must show 3 months of bank statements and remote work contract or freelance proof.',
          isConfirmedByOfficialSource: true
        },
        settlementFundsThreshold: {
          amount: 11040,
          currency: 'EUR',
          displayString: '€11,040 EUR savings (12x €920 min wage)',
          requirementRule: 'Bank savings held in your account.'
        },
        fees: {
          applicationFee: '€110 EUR',
          currency: 'EUR'
        },
        processingTime: '2 - 4 months',
        fastTrackAvailable: false,
        keyRequirements: [
          'Remote work contract or freelance clients outside Portugal',
          'At least €3,680 EUR/month in remote earnings (past 3 months)',
          'At least €11,040 EUR in savings',
          'Housing booking/lease and police clearance'
        ],
        sourceUrl: 'https://vistos.mne.gov.pt/en/national-visas/general-information/type-of-visa',
        officialDomain: 'vistos.mne.gov.pt',
        secondarySources: [{ title: 'AIMA (aima.gov.pt)', uri: 'https://aima.gov.pt' }],
        lastVerified: LAST_CHECKED_DATE,
        isVerified: true,
        verificationStatus: 'VERIFIED',
        auditNotes: 'Checked against vistos.mne.gov.pt.'
      }
    ]
  },
  AUS: {
    countryCode: 'AUS',
    countryName: 'Australia',
    authorityName: 'Department of Home Affairs (immi.homeaffairs.gov.au)',
    headline: 'Skilled Independent Visa (Subclass 189): 65-Point Pass Mark & AUD $6,135 Fee',
    lastUpdated: 'December 2026',
    lastVerifiedDate: LAST_CHECKED_DATE,
    isVerified: true,
    verificationStatus: 'VERIFIED',
    primaryOfficialDomain: 'immi.homeaffairs.gov.au',
    officialPortalUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested',
    daysSinceVerified: 0,
    isStale: false,
    sources: [
      {
        title: 'Department of Home Affairs (immi.homeaffairs.gov.au) - Subclass 189',
        uri: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested'
      }
    ],
    searchGroundingSummary:
      'From immi.homeaffairs.gov.au: Subclass 189 grants direct permanent residency without a job offer. You must score at least 65 points, be under age 45, hold a positive skills assessment, and wait for an invitation.',
    pathways: [
      {
        country: 'AUS',
        countryName: 'Australia',
        pathwayId: 'aus_subclass_189',
        pathwayName: 'Skilled Independent Visa (Subclass 189)',
        streamType: 'Permanent Residency',
        authority: 'Department of Home Affairs (immi.homeaffairs.gov.au)',
        pointsThreshold: {
          passMark: 65,
          maxPossible: 100,
          displayString: '65 Points Minimum (invitation rounds often need 80+)',
          notes: 'Points awarded for age (under 45), English, work experience, and degree.',
          isConfirmedByOfficialSource: true
        },
        incomeThreshold: null,
        settlementFundsThreshold: {
          amount: 0,
          currency: 'AUD',
          displayString: 'No fixed bank savings rule listed on 189 page (visa fee from $6,135 AUD)',
          requirementRule: 'Subclass 189 does not publish a fixed proof-of-funds amount, though visa fee is from $6,135 AUD.'
        },
        fees: {
          applicationFee: 'From $6,135 AUD',
          currency: 'AUD'
        },
        processingTime: '3 - 10 months',
        fastTrackAvailable: false,
        keyRequirements: [
          'Age under 45 at invitation',
          'Occupation on Australia skilled list + positive skills assessment',
          'Score 65+ points on the Home Affairs points test',
          'Competent English or higher (IELTS 6.0+ each band; 8.0+ gives more points)'
        ],
        sourceUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested',
        officialDomain: 'immi.homeaffairs.gov.au',
        secondarySources: [],
        lastVerified: LAST_CHECKED_DATE,
        isVerified: true,
        verificationStatus: 'VERIFIED',
        auditNotes: 'Checked against immi.homeaffairs.gov.au.'
      }
    ]
  },
  USA: {
    countryCode: 'USA',
    countryName: 'United States',
    authorityName: 'U.S. Citizenship and Immigration Services (uscis.gov)',
    headline: 'EB-2 National Interest Waiver (NIW): Self-Petition Green Card Route',
    lastUpdated: 'December 2026',
    lastVerifiedDate: LAST_CHECKED_DATE,
    isVerified: true,
    verificationStatus: 'VERIFIED',
    primaryOfficialDomain: 'uscis.gov',
    officialPortalUrl: 'https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-second-preference-eb-2',
    daysSinceVerified: 0,
    isStale: false,
    sources: [
      {
        title: 'USCIS (uscis.gov) - Employment-Based Second Preference EB-2',
        uri: 'https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-second-preference-eb-2'
      },
      {
        title: 'USCIS (uscis.gov) - Filing Fees',
        uri: 'https://www.uscis.gov/forms/filing-fees'
      }
    ],
    searchGroundingSummary:
      'From uscis.gov: EB-2 NIW lets you apply without a job offer if you have a Master’s/PhD (or Bachelor’s + 5 years progressive experience) and prove your work has national importance for the US. Form I-140 is $715 USD plus a $300 USD Asylum Program Fee.',
    pathways: [
      {
        country: 'USA',
        countryName: 'United States',
        pathwayId: 'usa_eb2_niw',
        pathwayName: 'EB-2 National Interest Waiver (NIW)',
        streamType: 'Permanent Residency',
        authority: 'USCIS (uscis.gov)',
        pointsThreshold: null,
        incomeThreshold: null,
        settlementFundsThreshold: {
          amount: 0,
          currency: 'USD',
          displayString: 'No fixed bank savings rule (USCIS fees from $1,015 USD)',
          requirementRule: 'Self-petition; no fixed bank balance rule, though filing fees and legal costs apply.'
        },
        fees: {
          applicationFee: '$715 USD Form I-140 + $300 Asylum Program Fee (Optional Premium: $2,965 USD)',
          currency: 'USD'
        },
        processingTime: '6 - 12 months',
        fastTrackAvailable: true,
        fastTrackTimeline: '45 business days with Optional Form I-907 Premium ($2,965 USD)',
        keyRequirements: [
          'Master’s/PhD degree OR Bachelor’s degree with 5+ years of progressive experience',
          'Work plan that brings strong value and national benefit to the US',
          'Proof of past results, impact, awards, publications, or expert letters'
        ],
        sourceUrl: 'https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-second-preference-eb-2',
        officialDomain: 'uscis.gov',
        secondarySources: [{ title: 'USCIS Fees (uscis.gov)', uri: 'https://www.uscis.gov/forms/filing-fees' }],
        lastVerified: LAST_CHECKED_DATE,
        isVerified: true,
        verificationStatus: 'VERIFIED',
        auditNotes: 'Checked against uscis.gov.'
      }
    ]
  },
  ARE: {
    countryCode: 'ARE',
    countryName: 'United Arab Emirates',
    authorityName: 'UAE ICP (icp.gov.ae) & GDRFA Dubai (gdrfad.gov.ae)',
    headline: '10-Year Golden Visa (AED 30,000/mo Job Contract) & 5-Year Green Visa (Freelancers)',
    lastUpdated: 'December 2026',
    lastVerifiedDate: LAST_CHECKED_DATE,
    isVerified: true,
    verificationStatus: 'VERIFIED',
    primaryOfficialDomain: 'icp.gov.ae',
    officialPortalUrl: 'https://icp.gov.ae/en/services/golden-residency/',
    daysSinceVerified: 0,
    isStale: false,
    sources: [
      {
        title: 'UAE ICP (icp.gov.ae) - Golden Residency',
        uri: 'https://icp.gov.ae/en/services/golden-residency/'
      },
      {
        title: 'UAE ICP (icp.gov.ae) - Green Residence for Freelancing',
        uri: 'https://icp.gov.ae/en/services/green-residence-visa-for-freelancing-and-self-employment/'
      }
    ],
    searchGroundingSummary:
      'From icp.gov.ae: The 10-Year Golden Visa for skilled professionals requires a valid UAE work contract with at least AED 30,000/month salary and a Bachelor’s degree. The 5-Year Green Visa for freelancers does not require an employer but requires AED 360,000 in 2-year self-employed earnings (or proof of solvency).',
    pathways: [
      {
        country: 'ARE',
        countryName: 'United Arab Emirates',
        pathwayId: 'are_golden_visa',
        pathwayName: '10-Year Golden Visa (Executives & Specialists)',
        streamType: 'Long-Term Residency (Needs Job Contract)',
        authority: 'UAE ICP (icp.gov.ae)',
        pointsThreshold: null,
        incomeThreshold: {
          amount: 30000,
          currency: 'AED',
          period: 'MONTHLY',
          displayString: 'AED 30,000 / month UAE job contract',
          notes: 'Requires a valid UAE job contract and attested Bachelor’s degree or higher.',
          isConfirmedByOfficialSource: true
        },
        settlementFundsThreshold: {
          amount: 0,
          currency: 'AED',
          displayString: 'AED 30,000/mo job contract required (visa fees AED 2,800 - 4,000)',
          requirementRule: 'Requires UAE employment contract paying AED 30,000/month.'
        },
        fees: {
          applicationFee: 'AED 2,800 - 4,000',
          currency: 'AED'
        },
        processingTime: '1 - 3 weeks',
        fastTrackAvailable: false,
        keyRequirements: [
          'Valid UAE work contract paying at least AED 30,000/month',
          'Attested Bachelor’s degree or higher',
          'Skilled level 1 or 2 job classification in the UAE'
        ],
        sourceUrl: 'https://icp.gov.ae/en/services/golden-residency/',
        officialDomain: 'icp.gov.ae',
        secondarySources: [{ title: 'GDRFA Dubai', uri: 'https://www.gdrfad.gov.ae/en' }],
        lastVerified: LAST_CHECKED_DATE,
        isVerified: true,
        verificationStatus: 'VERIFIED',
        auditNotes: 'Checked against icp.gov.ae.'
      },
      {
        country: 'ARE',
        countryName: 'United Arab Emirates',
        pathwayId: 'are_green_visa',
        pathwayName: '5-Year Green Visa (Freelancers)',
        streamType: 'Freelancer Residency',
        authority: 'UAE ICP (icp.gov.ae)',
        pointsThreshold: null,
        incomeThreshold: {
          amount: 180000,
          currency: 'AED',
          period: 'ANNUAL',
          displayString: 'AED 360,000 over past 2 years (or proof of solvency)',
          notes: 'Plus freelance permit from UAE Ministry of Human Resources.',
          isConfirmedByOfficialSource: true
        },
        settlementFundsThreshold: {
          amount: 360000,
          currency: 'AED',
          displayString: 'AED 360,000 2-year self-employed income or solvency proof',
          requirementRule: 'No local employer needed if freelance earnings/solvency criteria are met.'
        },
        fees: {
          applicationFee: 'AED 2,280 - 3,500',
          currency: 'AED'
        },
        processingTime: '1 - 2 weeks',
        fastTrackAvailable: false,
        keyRequirements: [
          'UAE freelance/self-employment permit',
          'Bachelor’s degree or specialized diploma',
          'AED 360,000 self-employed income over last 2 years (or financial solvency)'
        ],
        sourceUrl: 'https://icp.gov.ae/en/services/green-residence-visa-for-freelancing-and-self-employment/',
        officialDomain: 'icp.gov.ae',
        secondarySources: [],
        lastVerified: LAST_CHECKED_DATE,
        isVerified: true,
        verificationStatus: 'VERIFIED',
        auditNotes: 'Checked against icp.gov.ae.'
      }
    ]
  }
};
