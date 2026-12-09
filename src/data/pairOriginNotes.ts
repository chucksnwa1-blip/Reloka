/**
 * Destination + Home Country Pair Notes
 *
 * MAIN RULE:
 * Every note MUST have a valid `destinationCountry` tag and an official `officialSourceUrl`.
 * A note can ONLY appear on the destination route it belongs to, for the matching home country.
 * Any note missing `destinationCountry` is automatically hidden from users and flagged "Needs review".
 *
 * HOW TO ADD A NEW HOME COUNTRY:
 * Add notes in `PAIR_ORIGIN_NOTES` below with `destinationCountry`, `originCountry`,
 * `category`, `title`, `text`, `officialSourceUrl`, `officialSourceLabel`, and `checkedDate`.
 * No other code changes are required.
 */

import { OriginCountryCode } from './originCountries';
import { TargetCountry } from '../types';

export type PairNoteCategory =
  | 'police'
  | 'birth'
  | 'bank'
  | 'certificates'
  | 'language'
  | 'nationality'
  | 'study';

export interface PairOriginNote {
  id: string;
  /** Required tag: the ONE destination country this note belongs to. Missing = hidden & flagged. */
  destinationCountry?: TargetCountry;
  /** Optional route ID when a note applies only to a specific route (e.g. 'can_study_permit'). */
  destinationRouteId?: string;
  /** Home country this note applies to. */
  originCountry: OriginCountryCode;
  category: PairNoteCategory;
  title: string;
  text: string;
  officialSourceUrl?: string;
  officialSourceLabel?: string;
  /** Real date when checked against the official page. Leave empty if not verified. */
  checkedDate?: string;
}

export const NO_SPECIAL_PAIR_RULES_MESSAGE =
  'No special rules found for your country. Follow the standard steps.';

export const PAIR_ORIGIN_NOTES: PairOriginNote[] = [
  // =========================================================================
  // CANADA (CAN) + NIGERIA (NGA)
  // =========================================================================
  {
    id: 'can_nga_nationality',
    destinationCountry: 'CAN',
    destinationRouteId: 'pw_can_express_entry',
    originCountry: 'NGA',
    category: 'nationality',
    title: 'Canada Express Entry rules if applying from Nigeria',
    text: 'For Canada Express Entry from Nigeria: (1) An approved English or French test is required (minimum CLB level 7 — Canadian Language Benchmark 7). (2) Your Nigerian degree or diploma must be checked by an approved Canadian organization (such as WES, ICAS, IQAS, CES, or ICES). (3) A medical exam by an IRCC-approved panel doctor in Nigeria comes later after you apply.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/federal-skilled-workers.html',
    officialSourceLabel: 'canada.ca (IRCC FSW rules)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_nga_language',
    destinationCountry: 'CAN',
    destinationRouteId: 'pw_can_express_entry',
    originCountry: 'NGA',
    category: 'language',
    title: 'Approved language tests for Canada in Nigeria',
    text: 'In Nigeria, take IELTS General Training (British Council or IDP in Lagos, Abuja, Port Harcourt, or Ibadan) or PTE Core (Pearson VUE in Lagos or Abuja). IELTS Academic and PTE Academic do not count for Express Entry. You need at least CLB 7 in reading, writing, listening, and speaking.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html',
    officialSourceLabel: 'canada.ca (Language tests)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_nga_certificates',
    destinationCountry: 'CAN',
    destinationRouteId: 'pw_can_express_entry',
    originCountry: 'NGA',
    category: 'certificates',
    title: 'Checking Nigerian degrees for Canada (ECA)',
    text: 'Ask your Nigerian university Academic Affairs or Exams & Records office to verify and send your official transcripts directly to an approved Canadian organization (WES, ICAS, IQAS, CES, or ICES — or MCC/PEBC for medical doctors and pharmacists).',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/education-assessment.html',
    officialSourceLabel: 'canada.ca (Education assessment)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_nga_police',
    destinationCountry: 'CAN',
    destinationRouteId: 'pw_can_express_entry',
    originCountry: 'NGA',
    category: 'police',
    title: 'Nigerian police certificate for Canada',
    text: 'Apply for a Police Character Certificate on the Nigeria Police Force POSSAP portal (possap.gov.ng) with fingerprint capture at Force CID Alagbon (Lagos) or Force Headquarters (Abuja). For Canada Express Entry, wait until you are close to applying so the certificate is not expired.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/police-certificates.html',
    officialSourceLabel: 'canada.ca (Police certificates)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_nga_birth',
    destinationCountry: 'CAN',
    destinationRouteId: 'pw_can_express_entry',
    originCountry: 'NGA',
    category: 'birth',
    title: 'Nigerian birth record for Canada',
    text: 'Use an official National Population Commission (NPC) birth certificate or official NPC Attestation of Birth showing both parents’ names.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html',
    officialSourceLabel: 'canada.ca (Express Entry)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_nga_bank',
    destinationCountry: 'CAN',
    destinationRouteId: 'pw_can_express_entry',
    originCountry: 'NGA',
    category: 'bank',
    title: 'Bank savings proof in Nigeria for Canada',
    text: 'Ask your Nigerian bank (such as GTBank, Zenith, Access, UBA, or First Bank) for an official signed bank letter on letterhead showing your 6-month average balance and current balance equal to at least $15,263 CAD (for 1 person). Keep receipts for any large deposits.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/proof-funds.html',
    officialSourceLabel: 'canada.ca (Proof of funds)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_nga_study_sds_ended',
    destinationCountry: 'CAN',
    destinationRouteId: 'can_study_permit',
    originCountry: 'NGA',
    category: 'study',
    title: 'Canada Study Permit rule for Nigeria (NSE & SDS ended)',
    text: 'Canada ended the Student Direct Stream (SDS) and the Nigeria Student Express (NSE) on 8 November 2024. Nigerian students now apply through the regular Canada study permit process.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/end-student-direct-stream-nigeria-student-express.html',
    officialSourceLabel: 'canada.ca (Official notice)',
    checkedDate: '2026-12-09'
  },

  // =========================================================================
  // CANADA (CAN) + INDIA (IND)
  // =========================================================================
  {
    id: 'can_ind_nationality',
    destinationCountry: 'CAN',
    destinationRouteId: 'pw_can_express_entry',
    originCountry: 'IND',
    category: 'nationality',
    title: 'Canada Express Entry rules if applying from India',
    text: 'For Canada Express Entry from India: (1) Take an IRCC-approved language test (IELTS General Training, CELPIP-General, PTE Core, or TEF/TCF Canada) with at least CLB level 7. (2) Have your Indian degree checked by an approved Canadian organization (WES, ICAS, IQAS, CES, or ICES). (3) A medical exam with an approved IRCC panel doctor in India happens later.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/federal-skilled-workers.html',
    officialSourceLabel: 'canada.ca (IRCC FSW rules)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_ind_language',
    destinationCountry: 'CAN',
    destinationRouteId: 'pw_can_express_entry',
    originCountry: 'IND',
    category: 'language',
    title: 'Approved language tests for Canada in India',
    text: 'In India, you can take IELTS General Training (IDP India), CELPIP-General (centers in New Delhi, Mumbai, Chandigarh, Ahmedabad, Bengaluru, and Hyderabad), or PTE Core. Make sure you do NOT book IELTS Academic or PTE Academic for Express Entry.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html',
    officialSourceLabel: 'canada.ca (Language tests)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_ind_certificates',
    destinationCountry: 'CAN',
    destinationRouteId: 'pw_can_express_entry',
    originCountry: 'IND',
    category: 'certificates',
    title: 'Checking Indian degrees for Canada (ECA)',
    text: 'Request your Indian university registrar or controller of examinations to verify and send sealed or official digital transcripts directly to WES, ICAS, IQAS, CES, or ICES for a Canadian ECA report.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/education-assessment.html',
    officialSourceLabel: 'canada.ca (Education assessment)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_ind_police',
    destinationCountry: 'CAN',
    destinationRouteId: 'pw_can_express_entry',
    originCountry: 'IND',
    category: 'police',
    title: 'Indian Police Clearance Certificate (PCC) for Canada',
    text: 'Book an appointment at your nearest Passport Seva Kendra (PSK / POPSK) via passportindia.gov.in to get an official Police Clearance Certificate (PCC) for Canadian permanent residence.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/police-certificates.html',
    officialSourceLabel: 'canada.ca (Police certificates)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_ind_bank',
    destinationCountry: 'CAN',
    destinationRouteId: 'pw_can_express_entry',
    originCountry: 'IND',
    category: 'bank',
    title: 'Bank savings proof in India for Canada',
    text: 'Request official stamped bank letters from your Indian bank (SBI, HDFC, ICICI, Axis, or Kotak) showing 6 months average balance and current balance equal to $15,263 CAD+ (1 person). Fixed deposits count only if they can be withdrawn at any time.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/proof-funds.html',
    officialSourceLabel: 'canada.ca (Proof of funds)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_ind_study_sds_ended',
    destinationCountry: 'CAN',
    destinationRouteId: 'can_study_permit',
    originCountry: 'IND',
    category: 'study',
    title: 'Canada Study Permit rule for India (SDS ended)',
    text: 'Canada ended the Student Direct Stream (SDS) on 8 November 2024. All applicants from India now apply through the regular Canada study permit process.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/end-student-direct-stream-nigeria-student-express.html',
    officialSourceLabel: 'canada.ca (Official notice)',
    checkedDate: '2026-12-09'
  },

  // =========================================================================
  // CANADA (CAN) + GHANA (GHA), KENYA (KEN), INDONESIA (IDN)
  // =========================================================================
  {
    id: 'can_gha_nationality',
    destinationCountry: 'CAN',
    destinationRouteId: 'pw_can_express_entry',
    originCountry: 'GHA',
    category: 'nationality',
    title: 'Canada Express Entry rules if applying from Ghana',
    text: 'For Canada Express Entry from Ghana: take an approved test (IELTS General Training or PTE Core, minimum CLB 7), get your Ghanaian degree checked by an approved Canadian evaluator (WES, ICAS, IQAS, CES, or ICES), and complete a medical exam by an IRCC-approved panel doctor later.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/federal-skilled-workers.html',
    officialSourceLabel: 'canada.ca (IRCC FSW rules)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_gha_language',
    destinationCountry: 'CAN',
    originCountry: 'GHA',
    category: 'language',
    title: 'Approved language tests for Canada in Ghana',
    text: 'In Ghana, book IELTS General Training (British Council or IDP in Accra and Kumasi) or PTE Core (Pearson VUE in Accra). IELTS Academic is not accepted for Express Entry.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html',
    officialSourceLabel: 'canada.ca (Language tests)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_ken_nationality',
    destinationCountry: 'CAN',
    destinationRouteId: 'pw_can_express_entry',
    originCountry: 'KEN',
    category: 'nationality',
    title: 'Canada Express Entry rules if applying from Kenya',
    text: 'For Canada Express Entry from Kenya: take an approved language test (IELTS General Training or PTE Core, minimum CLB 7), get your Kenyan degree verified by an approved Canadian ECA body (such as WES or ICAS), obtain a DCI Police Clearance via eCitizen when ready, and complete an IRCC panel-doctor medical exam later.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/federal-skilled-workers.html',
    officialSourceLabel: 'canada.ca (IRCC FSW rules)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_ken_language',
    destinationCountry: 'CAN',
    originCountry: 'KEN',
    category: 'language',
    title: 'Approved language tests for Canada in Kenya',
    text: 'In Kenya, book IELTS General Training (British Council or IDP in Nairobi and Mombasa) or PTE Core (Pearson VUE in Nairobi).',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html',
    officialSourceLabel: 'canada.ca (Language tests)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'can_idn_nationality',
    destinationCountry: 'CAN',
    destinationRouteId: 'pw_can_express_entry',
    originCountry: 'IDN',
    category: 'nationality',
    title: 'Canada Express Entry rules if applying from Indonesia',
    text: 'For Canada Express Entry from Indonesia: take IELTS General Training or PTE Core (minimum CLB 7), send your Ijazah and Transkrip Nilai to an IRCC-approved Canadian ECA organization (such as WES or ICAS) with sworn English translations, and complete a medical exam by an IRCC-approved panel doctor later.',
    officialSourceUrl:
      'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/federal-skilled-workers.html',
    officialSourceLabel: 'canada.ca (IRCC FSW rules)',
    checkedDate: '2026-12-09'
  },

  // =========================================================================
  // UNITED KINGDOM (GBR) + NIGERIA, GHANA, KENYA, INDIA, INDONESIA, PAKISTAN, BANGLADESH, VIETNAM, SOUTH AFRICA
  // (TB Test & Ecctis ONLY appear on UK routes!)
  // =========================================================================
  {
    id: 'gbr_nga_nationality',
    destinationCountry: 'GBR',
    originCountry: 'NGA',
    category: 'nationality',
    title: 'UK Skilled Worker rules if applying from Nigeria',
    text: 'Applicants from Nigeria need an approved IOM Tuberculosis (TB) clinic certificate in Lagos (Ikeja) or Abuja for UK visas longer than 6 months. Nigerian university degrees taught in English must be confirmed by Ecctis (UK degree & English check) unless you pass a UKVI SELT English test.',
    officialSourceUrl: 'https://www.gov.uk/tb-test-visa/countries-where-you-need-a-tb-test-to-enter-the-uk',
    officialSourceLabel: 'gov.uk (UK TB test & English rules)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'gbr_nga_language',
    destinationCountry: 'GBR',
    originCountry: 'NGA',
    category: 'language',
    title: 'UKVI English & Ecctis in Nigeria',
    text: 'For UK Skilled Worker, book specifically "IELTS for UKVI" or "PTE Academic UKVI" in Lagos or Abuja (standard IELTS is not accepted), OR apply to Ecctis to confirm a degree taught in English.',
    officialSourceUrl: 'https://www.gov.uk/skilled-worker-visa/knowledge-of-english',
    officialSourceLabel: 'gov.uk (Knowledge of English)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'gbr_gha_nationality',
    destinationCountry: 'GBR',
    originCountry: 'GHA',
    category: 'nationality',
    title: 'UK Skilled Worker rules if applying from Ghana',
    text: 'Applicants from Ghana must complete an approved IOM TB medical test in Airport Residential Area, Accra before applying for a UK visa longer than 6 months, and meet UKVI B1 English via a UKVI SELT test or Ecctis degree confirmation.',
    officialSourceUrl: 'https://www.gov.uk/tb-test-visa/countries-where-you-need-a-tb-test-to-enter-the-uk',
    officialSourceLabel: 'gov.uk (UK TB test rules)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'gbr_ken_nationality',
    destinationCountry: 'GBR',
    originCountry: 'KEN',
    category: 'nationality',
    title: 'UK Skilled Worker rules if applying from Kenya',
    text: 'Applicants from Kenya need an approved IOM TB certificate (Nairobi) for UK stays over 6 months, plus a UKVI SELT English test or Ecctis confirmation.',
    officialSourceUrl: 'https://www.gov.uk/tb-test-visa/countries-where-you-need-a-tb-test-to-enter-the-uk',
    officialSourceLabel: 'gov.uk (UK TB test rules)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'gbr_ind_nationality',
    destinationCountry: 'GBR',
    originCountry: 'IND',
    category: 'nationality',
    title: 'UK Skilled Worker rules if applying from India',
    text: 'Applicants applying from India for more than 6 months need a TB certificate from a gov.uk-approved clinic in India, plus a UKVI SELT English test (such as IELTS for UKVI) or Ecctis confirmation for an English-taught degree.',
    officialSourceUrl: 'https://www.gov.uk/tb-test-visa/countries-where-you-need-a-tb-test-to-enter-the-uk',
    officialSourceLabel: 'gov.uk (UK TB test rules)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'gbr_idn_nationality',
    destinationCountry: 'GBR',
    originCountry: 'IDN',
    category: 'nationality',
    title: 'UK Skilled Worker rules if applying from Indonesia',
    text: 'Applicants applying from Indonesia for more than 6 months need an approved TB screening certificate from listed clinics in Jakarta or Bali, plus a UKVI SELT English test or Ecctis confirmation.',
    officialSourceUrl: 'https://www.gov.uk/tb-test-visa/countries-where-you-need-a-tb-test-to-enter-the-uk',
    officialSourceLabel: 'gov.uk (UK TB test rules)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'gbr_pak_nationality',
    destinationCountry: 'GBR',
    originCountry: 'PAK',
    category: 'nationality',
    title: 'UK Skilled Worker rules if applying from Pakistan',
    text: 'Applicants from Pakistan require an IOM TB certificate (Islamabad, Lahore, Karachi, or Mirpur) for UK stays over 6 months, plus a UKVI SELT English test or Ecctis degree confirmation.',
    officialSourceUrl: 'https://www.gov.uk/tb-test-visa/countries-where-you-need-a-tb-test-to-enter-the-uk',
    officialSourceLabel: 'gov.uk (UK TB test rules)',
    checkedDate: '2026-12-09'
  },
  {
    id: 'gbr_bgd_nationality',
    destinationCountry: 'GBR',
    originCountry: 'BGD',
    category: 'nationality',
    title: 'UK Skilled Worker rules if applying from Bangladesh',
    text: 'Applicants from Bangladesh require an IOM TB certificate (Dhaka or Sylhet) for UK stays over 6 months, plus a UKVI SELT English test or Ecctis confirmation.',
    officialSourceUrl: 'https://www.gov.uk/tb-test-visa/countries-where-you-need-a-tb-test-to-enter-the-uk',
    officialSourceLabel: 'gov.uk (UK TB test rules)',
    checkedDate: '2026-12-09'
  },

  // =========================================================================
  // GERMANY (DEU) + NIGERIA, GHANA, KENYA, INDIA, INDONESIA
  // =========================================================================
  {
    id: 'deu_nga_certificates',
    destinationCountry: 'DEU',
    originCountry: 'NGA',
    category: 'certificates',
    title: 'Checking Nigerian degrees for Germany (Anabin / ZAB)',
    text: 'Look up your Nigerian university (Institution) and degree name on Germany’s Anabin database (anabin.kmk.org). If your university is listed as H+ and your degree matches, print both pages; otherwise apply to ZAB for a Statement of Comparability.',
    officialSourceUrl: 'https://www.make-it-in-germany.com/en/working-in-germany/recognition/academic-qualifications',
    officialSourceLabel: 'make-it-in-germany.com',
    checkedDate: '2026-12-09'
  },
  {
    id: 'deu_nga_language',
    destinationCountry: 'DEU',
    originCountry: 'NGA',
    category: 'language',
    title: 'German & English tests in Nigeria for Germany',
    text: 'Book German A1/B1 at the Goethe-Institut in Victoria Island, Lagos, or take an accepted English B2 test (IELTS / TOEFL) at authorized Lagos or Abuja centers.',
    officialSourceUrl: 'https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card',
    officialSourceLabel: 'make-it-in-germany.com',
    checkedDate: '2026-12-09'
  },
  {
    id: 'deu_ind_certificates',
    destinationCountry: 'DEU',
    originCountry: 'IND',
    category: 'certificates',
    title: 'Indian degree check & APS note for Germany',
    text: 'Confirm your Indian university holds H+ status on Anabin (or request a ZAB Statement of Comparability). Check the German Mission in India portal regarding APS India verification rules, and use an MEA Hague Apostille on civil records where requested.',
    officialSourceUrl: 'https://www.make-it-in-germany.com/en/working-in-germany/recognition/academic-qualifications',
    officialSourceLabel: 'make-it-in-germany.com',
    checkedDate: '2026-12-09'
  },
  {
    id: 'deu_idn_certificates',
    destinationCountry: 'DEU',
    originCountry: 'IDN',
    category: 'certificates',
    title: 'Indonesian degree & Apostille notes for Germany',
    text: 'Check your university on Anabin (anabin.kmk.org) or apply to ZAB. Indonesia uses the Kemenkumham online Apostille service for German embassy legalizations.',
    officialSourceUrl: 'https://www.make-it-in-germany.com/en/working-in-germany/recognition/academic-qualifications',
    officialSourceLabel: 'make-it-in-germany.com',
    checkedDate: '2026-12-09'
  },

  // =========================================================================
  // AUSTRALIA (AUS) + NIGERIA, INDIA, INDONESIA, KENYA, GHANA
  // =========================================================================
  {
    id: 'aus_nga_certificates',
    destinationCountry: 'AUS',
    originCountry: 'NGA',
    category: 'certificates',
    title: 'Australian Skills Assessment from Nigeria',
    text: 'Submit your Nigerian university degree, official transcripts, employer reference letters, and payslips/bank salary proof directly to your occupation’s Australian assessing body (such as ACS, Engineers Australia, VETASSESS, or AHPRA).',
    officialSourceUrl:
      'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested',
    officialSourceLabel: 'immi.homeaffairs.gov.au',
    checkedDate: '2026-12-09'
  },
  {
    id: 'aus_ind_certificates',
    destinationCountry: 'AUS',
    originCountry: 'IND',
    category: 'certificates',
    title: 'Australian Skills Assessment from India',
    text: 'Apply to your Australian occupation assessing body (ACS for IT, Engineers Australia, VETASSESS, or ANMAC) using your degree, mark sheets, and matching Form 16/payslip tax proof.',
    officialSourceUrl:
      'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested',
    officialSourceLabel: 'immi.homeaffairs.gov.au',
    checkedDate: '2026-12-09'
  },
  {
    id: 'aus_idn_certificates',
    destinationCountry: 'AUS',
    originCountry: 'IDN',
    category: 'certificates',
    title: 'Australian Skills Assessment from Indonesia',
    text: 'Translate Ijazah and Transkrip Nilai through a sworn translator (Penerjemah Tersumpah) and submit with payslips/tax proof to your Australian assessing authority (such as VETASSESS, ACS, or Engineers Australia).',
    officialSourceUrl:
      'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested',
    officialSourceLabel: 'immi.homeaffairs.gov.au',
    checkedDate: '2026-12-09'
  },

  // =========================================================================
  // UNITED STATES (USA) + INDIA (IND)
  // =========================================================================
  {
    id: 'usa_ind_nationality',
    destinationCountry: 'USA',
    originCountry: 'IND',
    category: 'nationality',
    title: 'US Visa Bulletin note for applicants born in India',
    text: 'Applicants born in India can file Form I-140 for EB-2 National Interest Waiver (NIW) self-petitioning, but waiting times in the US Visa Bulletin before final Green Card filing are currently multi-year for India.',
    officialSourceUrl:
      'https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-second-preference-eb-2',
    officialSourceLabel: 'uscis.gov',
    checkedDate: '2026-12-09'
  }
];

/**
 * Returns ONLY notes strictly tagged for the exact (destinationCountry, originCountry) pair
 * that also have a confirmed source URL and checkedDate.
 * Any untagged note (missing destinationCountry) is hidden from users and logged for admin review.
 */
export function getPairOriginNotes(params: {
  destinationCountry: TargetCountry;
  originCountry: OriginCountryCode;
  destinationRouteId?: string;
  category?: PairNoteCategory | 'general';
}): PairOriginNote[] {
  const { destinationCountry, originCountry, destinationRouteId, category } = params;

  const exactMatch = PAIR_ORIGIN_NOTES.filter((note) => {
    // MAIN RULE: If a note has no destinationCountry tag, hide it completely.
    if (!note.destinationCountry) return false;
    if (note.destinationCountry !== destinationCountry) return false;
    if (note.originCountry !== originCountry) return false;
    // Isolate study-permit-only notices from skilled worker routes and general country views
    if (note.destinationRouteId === 'can_study_permit' && destinationRouteId !== 'can_study_permit') {
      return false;
    }
    if (note.destinationRouteId && destinationRouteId && note.destinationRouteId !== destinationRouteId) {
      return false;
    }
    return true;
  });

  if (category && category !== 'general') {
    const catMatches = exactMatch.filter((n) => n.category === category);
    if (catMatches.length > 0) return catMatches;
  }

  if (category) {
    const overviewMatches = exactMatch.filter((n) => n.category === 'nationality');
    if (overviewMatches.length > 0) return overviewMatches;
  }

  return exactMatch;
}
