/**
 * Official Government Domains & Page URLs for all 10 Reloka Countries
 *
 * Every fee, waiting time, money rule, and points pass mark comes strictly
 * from the official government websites listed below.
 */

import { TargetCountry } from '../types';

export interface OfficialPathwaySourceConfig {
  pathwayId: string;
  pathwayName: string;
  authorityName: string;
  officialDomains: string[];
  primarySourceUrl: string;
  supportingUrls?: string[];
  expectedThresholdType: 'POINTS' | 'SALARY' | 'FUNDS' | 'HYBRID';
  currentStatutoryBaseline: {
    pointsPassMark?: number;
    pointsTotalPossible?: number;
    annualSalaryMin?: number;
    monthlySalaryMin?: number;
    currency: string;
    livingFundsMin?: number;
    processingStandardWeeks?: string;
    standardFee?: string;
  };
}

export interface CountryOfficialSourcesConfig {
  countryCode: TargetCountry;
  countryName: string;
  flagEmoji: string;
  governmentPortalName: string;
  allowedDomains: string[];
  pathways: OfficialPathwaySourceConfig[];
}

export const OFFICIAL_COUNTRY_SOURCES: Record<TargetCountry, CountryOfficialSourcesConfig> = {
  CAN: {
    countryCode: 'CAN',
    countryName: 'Canada',
    flagEmoji: '🇨🇦',
    governmentPortalName: 'Immigration, Refugees and Citizenship Canada (IRCC)',
    allowedDomains: ['canada.ca', 'cic.gc.ca'],
    pathways: [
      {
        pathwayId: 'can_fswp',
        pathwayName: 'Express Entry (Federal Skilled Worker Program)',
        authorityName: 'IRCC (canada.ca)',
        officialDomains: ['canada.ca'],
        primarySourceUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/federal-skilled-workers/six-selection-factors-federal-skilled-workers.html',
        supportingUrls: [
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/proof-funds.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/criteria-comprehensive-ranking-system.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/find-national-occupation-code.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/job-offer.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/changes.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/education-assessment.html',
          'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/medical-exams.html'
        ],
        expectedThresholdType: 'POINTS',
        currentStatutoryBaseline: {
          pointsPassMark: 67,
          pointsTotalPossible: 100,
          currency: 'CAD',
          livingFundsMin: 15263,
          processingStandardWeeks: '20 - 28 Weeks (5 - 7 Months)',
          standardFee: '$1,525 CAD ($950 processing + $575 Right of Permanent Residence; + $85 biometrics)'
        }
      }
    ]
  },
  DEU: {
    countryCode: 'DEU',
    countryName: 'Germany',
    flagEmoji: '🇩🇪',
    governmentPortalName: 'Make it in Germany / Federal Office for Migration (BAMF)',
    allowedDomains: ['make-it-in-germany.com', 'bamf.de', 'auswaertiges-amt.de'],
    pathways: [
      {
        pathwayId: 'deu_chancenkarte',
        pathwayName: 'Chancenkarte (Opportunity Card)',
        authorityName: 'Make it in Germany / BAMF',
        officialDomains: ['make-it-in-germany.com', 'bamf.de'],
        primarySourceUrl: 'https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card',
        supportingUrls: ['https://www.bamf.de', 'https://www.auswaertiges-amt.de'],
        expectedThresholdType: 'POINTS',
        currentStatutoryBaseline: {
          pointsPassMark: 6,
          pointsTotalPossible: 14,
          currency: 'EUR',
          livingFundsMin: 13092, // €1,091/month blocked account
          processingStandardWeeks: '4 - 12 Weeks (1 - 3 Months)',
          standardFee: '€75 EUR'
        }
      }
    ]
  },
  GBR: {
    countryCode: 'GBR',
    countryName: 'United Kingdom',
    flagEmoji: '🇬🇧',
    governmentPortalName: 'UK Visas and Immigration (gov.uk)',
    allowedDomains: ['gov.uk'],
    pathways: [
      {
        pathwayId: 'gbr_skilled_worker',
        pathwayName: 'Skilled Worker Visa',
        authorityName: 'UK Home Office (gov.uk)',
        officialDomains: ['gov.uk'],
        primarySourceUrl: 'https://www.gov.uk/skilled-worker-visa',
        supportingUrls: [
          'https://www.gov.uk/skilled-worker-visa/your-job',
          'https://www.gov.uk/skilled-worker-visa/how-much-it-costs'
        ],
        expectedThresholdType: 'SALARY',
        currentStatutoryBaseline: {
          pointsPassMark: 70,
          pointsTotalPossible: 70,
          annualSalaryMin: 41700,
          currency: 'GBP',
          livingFundsMin: 1270,
          processingStandardWeeks: '3 - 8 Weeks',
          standardFee: '£819 (up to 3 yrs) / £1,618 (over 3 yrs) + £1,035/yr health fee'
        }
      }
    ]
  },
  LUX: {
    countryCode: 'LUX',
    countryName: 'Luxembourg',
    flagEmoji: '🇱🇺',
    governmentPortalName: 'Guichet.lu (Luxembourg Government)',
    allowedDomains: ['guichet.lu', 'guichet.public.lu', 'gouvernement.lu'],
    pathways: [
      {
        pathwayId: 'lux_blue_card',
        pathwayName: 'EU Blue Card (Luxembourg)',
        authorityName: 'Guichet.lu / Luxembourg Ministry of Home Affairs',
        officialDomains: ['guichet.public.lu', 'guichet.lu', 'gouvernement.lu'],
        primarySourceUrl: 'https://guichet.public.lu/en/citoyens/immigration/plus-3-mois/ressortissant-tiers/salarie-hautement-qualifie/carte-bleue-europeenne.html',
        expectedThresholdType: 'SALARY',
        currentStatutoryBaseline: {
          annualSalaryMin: 65652,
          currency: 'EUR',
          processingStandardWeeks: 'Up to 3 Months',
          standardFee: '€80 EUR'
        }
      }
    ]
  },
  NLD: {
    countryCode: 'NLD',
    countryName: 'Netherlands',
    flagEmoji: '🇳🇱',
    governmentPortalName: 'Immigration and Naturalisation Service (IND - ind.nl)',
    allowedDomains: ['ind.nl'],
    pathways: [
      {
        pathwayId: 'nld_kennismigrant',
        pathwayName: 'Highly Skilled Migrant (Kennismigrant)',
        authorityName: 'IND Netherlands (ind.nl)',
        officialDomains: ['ind.nl'],
        primarySourceUrl: 'https://ind.nl/en/residence-permits/work/highly-skilled-migrant',
        expectedThresholdType: 'SALARY',
        currentStatutoryBaseline: {
          monthlySalaryMin: 5942,
          currency: 'EUR',
          processingStandardWeeks: '2 - 4 Weeks',
          standardFee: '€423 EUR'
        }
      },
      {
        pathwayId: 'nld_zoekjaar',
        pathwayName: 'Orientation Year (Zoekjaar)',
        authorityName: 'IND Netherlands (ind.nl)',
        officialDomains: ['ind.nl'],
        primarySourceUrl: 'https://ind.nl/en/residence-permits/work/orientation-year-highly-educated-persons',
        expectedThresholdType: 'HYBRID',
        currentStatutoryBaseline: {
          currency: 'EUR',
          processingStandardWeeks: '4 - 8 Weeks',
          standardFee: '€254 EUR'
        }
      }
    ]
  },
  IRL: {
    countryCode: 'IRL',
    countryName: 'Ireland',
    flagEmoji: '🇮🇪',
    governmentPortalName: 'DETE (enterprise.gov.ie) & Irish Immigration (irishimmigration.ie)',
    allowedDomains: ['enterprise.gov.ie', 'irishimmigration.ie'],
    pathways: [
      {
        pathwayId: 'irl_csep',
        pathwayName: 'Critical Skills Employment Permit',
        authorityName: 'Department of Enterprise, Trade and Employment (enterprise.gov.ie)',
        officialDomains: ['enterprise.gov.ie'],
        primarySourceUrl: 'https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/critical-skills-employment-permit/',
        expectedThresholdType: 'SALARY',
        currentStatutoryBaseline: {
          annualSalaryMin: 40904,
          currency: 'EUR',
          processingStandardWeeks: '4 - 8 Weeks',
          standardFee: '€1,000 EUR (+ €300 IRP residence card)'
        }
      },
      {
        pathwayId: 'irl_stamp1g',
        pathwayName: 'Third Level Graduate Scheme (Stamp 1G)',
        authorityName: 'Irish Immigration Service (irishimmigration.ie)',
        officialDomains: ['irishimmigration.ie'],
        primarySourceUrl: 'https://www.irishimmigration.ie/my-situation-has-changed-since-i-arrived-in-ireland/third-level-graduate-programme/',
        expectedThresholdType: 'HYBRID',
        currentStatutoryBaseline: {
          currency: 'EUR',
          processingStandardWeeks: '2 - 4 Weeks',
          standardFee: '€300 EUR (IRP card)'
        }
      }
    ]
  },
  PRT: {
    countryCode: 'PRT',
    countryName: 'Portugal',
    flagEmoji: '🇵🇹',
    governmentPortalName: 'AIMA (aima.gov.pt) & Portuguese Visa Portal (vistos.mne.gov.pt)',
    allowedDomains: ['aima.gov.pt', 'vistos.mne.gov.pt'],
    pathways: [
      {
        pathwayId: 'prt_d8',
        pathwayName: 'D8 Digital Nomad Visa',
        authorityName: 'Portuguese Foreign Ministry / AIMA (vistos.mne.gov.pt)',
        officialDomains: ['vistos.mne.gov.pt', 'aima.gov.pt'],
        primarySourceUrl: 'https://vistos.mne.gov.pt/en/national-visas/general-information/type-of-visa',
        supportingUrls: ['https://aima.gov.pt'],
        expectedThresholdType: 'SALARY',
        currentStatutoryBaseline: {
          monthlySalaryMin: 3680,
          currency: 'EUR',
          livingFundsMin: 11040,
          processingStandardWeeks: '8 - 16 Weeks (2 - 4 Months)',
          standardFee: '€110 EUR'
        }
      }
    ]
  },
  AUS: {
    countryCode: 'AUS',
    countryName: 'Australia',
    flagEmoji: '🇦🇺',
    governmentPortalName: 'Department of Home Affairs (immi.homeaffairs.gov.au)',
    allowedDomains: ['immi.homeaffairs.gov.au'],
    pathways: [
      {
        pathwayId: 'aus_subclass_189',
        pathwayName: 'Skilled Independent Visa (Subclass 189)',
        authorityName: 'Department of Home Affairs (immi.homeaffairs.gov.au)',
        officialDomains: ['immi.homeaffairs.gov.au'],
        primarySourceUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested',
        expectedThresholdType: 'POINTS',
        currentStatutoryBaseline: {
          pointsPassMark: 65,
          pointsTotalPossible: 100,
          currency: 'AUD',
          processingStandardWeeks: '3 - 10 Months',
          standardFee: 'From $6,135 AUD'
        }
      }
    ]
  },
  USA: {
    countryCode: 'USA',
    countryName: 'United States',
    flagEmoji: '🇺🇸',
    governmentPortalName: 'U.S. Citizenship and Immigration Services (uscis.gov)',
    allowedDomains: ['uscis.gov'],
    pathways: [
      {
        pathwayId: 'usa_eb2_niw',
        pathwayName: 'EB-2 National Interest Waiver (NIW)',
        authorityName: 'USCIS (uscis.gov)',
        officialDomains: ['uscis.gov'],
        primarySourceUrl: 'https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-second-preference-eb-2',
        supportingUrls: ['https://www.uscis.gov/forms/filing-fees'],
        expectedThresholdType: 'HYBRID',
        currentStatutoryBaseline: {
          currency: 'USD',
          processingStandardWeeks: '6 - 12 Months (15-45 business days with Premium)',
          standardFee: '$715 USD Form I-140 + $300 Asylum Fee (Optional Premium: $2,965)'
        }
      }
    ]
  },
  ARE: {
    countryCode: 'ARE',
    countryName: 'United Arab Emirates',
    flagEmoji: '🇦🇪',
    governmentPortalName: 'ICP (icp.gov.ae) & GDRFA Dubai (gdrfad.gov.ae)',
    allowedDomains: ['icp.gov.ae', 'gdrfad.gov.ae'],
    pathways: [
      {
        pathwayId: 'are_golden_visa',
        pathwayName: '10-Year Golden Visa (Executives & Specialists)',
        authorityName: 'UAE ICP (icp.gov.ae)',
        officialDomains: ['icp.gov.ae', 'gdrfad.gov.ae'],
        primarySourceUrl: 'https://icp.gov.ae/en/services/golden-residency/',
        supportingUrls: ['https://www.gdrfad.gov.ae/en'],
        expectedThresholdType: 'SALARY',
        currentStatutoryBaseline: {
          monthlySalaryMin: 30000,
          currency: 'AED',
          processingStandardWeeks: '1 - 3 Weeks',
          standardFee: 'AED 2,800 - 4,000'
        }
      },
      {
        pathwayId: 'are_green_visa',
        pathwayName: '5-Year Green Visa (Freelancers)',
        authorityName: 'UAE ICP (icp.gov.ae)',
        officialDomains: ['icp.gov.ae', 'gdrfad.gov.ae'],
        primarySourceUrl: 'https://icp.gov.ae/en/services/green-residence-visa-for-freelancing-and-self-employment/',
        expectedThresholdType: 'SALARY',
        currentStatutoryBaseline: {
          annualSalaryMin: 180000, // 360,000 over 2 years
          currency: 'AED',
          processingStandardWeeks: '1 - 2 Weeks',
          standardFee: 'AED 2,280 - 3,500'
        }
      }
    ]
  }
};

/**
 * Checks whether a URL belongs to one of the allowed official government websites.
 */
export function isOfficialGovernmentUrl(url: string, countryCode?: TargetCountry): boolean {
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.toLowerCase();

    if (countryCode && OFFICIAL_COUNTRY_SOURCES[countryCode]) {
      const allowed = OFFICIAL_COUNTRY_SOURCES[countryCode].allowedDomains;
      return allowed.some((domain) => hostname === domain || hostname.endsWith(`.${domain}`));
    }

    for (const config of Object.values(OFFICIAL_COUNTRY_SOURCES)) {
      if (config.allowedDomains.some((domain) => hostname === domain || hostname.endsWith(`.${domain}`))) {
        return true;
      }
    }
    return false;
  } catch {
    return false;
  }
}
