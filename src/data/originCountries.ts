/**
 * Reloka Origin Countries, Local Document Guides & Approximate Currency Matrix
 * Exchange rate reference date: 2026-12-07
 */

import { TargetCountry } from '../types';

export const FX_RATE_AS_OF_DATE = '2026-12-07';

export type OriginCountryCode =
  | 'NGA'
  | 'GHA'
  | 'KEN'
  | 'IND'
  | 'IDN'
  | 'PAK'
  | 'PHL'
  | 'EGY'
  | 'VNM'
  | 'ZAF'
  | 'BGD'
  | 'BRA'
  | 'USA'
  | 'GBR'
  | 'CAN'
  | 'EUR'
  | 'OTHER';

export const PRIMARY_ORIGIN_CODES: OriginCountryCode[] = [
  'NGA',
  'GHA',
  'KEN',
  'IND',
  'IDN',
  'OTHER'
];

export interface OriginLocalDocumentsGuide {
  policeCertificate: string;
  birthCertificate: string;
  bankStatements: string;
  certificateChecks: string;
}

export interface OriginCountry {
  code: OriginCountryCode;
  iso2: string;
  name: string;
  demonym: string;
  flagEmoji: string;
  region:
    | 'South Asia'
    | 'West Africa'
    | 'East Africa'
    | 'Southeast Asia'
    | 'North Africa'
    | 'Southern Africa'
    | 'Latin America'
    | 'North America'
    | 'Europe'
    | 'Global';
  currency: string;
  currencySymbol: string;
  currencyName: string;
  rateToUSD: number;
  rateFromUSD: number;
  defaultCandidateName: string;
  defaultPoFLocal: number;
  defaultPoFUSD: number;
  topMobilityDestinations: TargetCountry[];
  topDomesticBanks: string[];
  recognizedEcaBodies: string[];
  regionalNotes: string;
  localDocuments: OriginLocalDocumentsGuide;
  localTestCenters: string[];
  nationalityRulesNote: string;
  supportedLanguage?: string;
}

const DEFAULT_LOCAL_DOCS: OriginLocalDocumentsGuide = {
  policeCertificate:
    'Request an official national police clearance certificate from your home country police authority (and any country you lived in for 6+ months).',
  birthCertificate:
    'Obtain a long-form government-issued birth certificate showing both parents’ names. If not in English or the destination language, use a certified translation.',
  bankStatements:
    'Print 3 to 6 months of official stamped bank statements showing steady personal savings with no sudden unexplained cash deposits.',
  certificateChecks:
    'Ask your university or college registrar to send sealed academic transcripts directly to an approved evaluator (such as WES, Ecctis, ZAB, or VETASSESS).'
};

export const ORIGIN_COUNTRIES: OriginCountry[] = [
  {
    code: 'NGA',
    iso2: 'NG',
    name: 'Nigeria',
    demonym: 'Nigerian',
    flagEmoji: '🇳🇬',
    region: 'West Africa',
    currency: 'NGN',
    currencySymbol: '₦',
    currencyName: 'Nigerian Naira',
    rateToUSD: 0.00067,
    rateFromUSD: 1493.0,
    defaultCandidateName: 'Amina Abubakar',
    defaultPoFLocal: 35000000,
    defaultPoFUSD: 23443,
    topMobilityDestinations: ['CAN', 'DEU', 'GBR', 'AUS', 'LUX', 'NLD'],
    topDomesticBanks: ['Zenith Bank', 'Access Bank', 'GTBank', 'First Bank of Nigeria', 'UBA'],
    recognizedEcaBodies: ['WES', 'ICAS', 'IQAS', 'Ecctis (UK)', 'ZAB / Anabin (Germany)', 'VETASSESS'],
    regionalNotes: 'Common paths include Canada Express Entry, UK Skilled Worker, Germany Opportunity Card, and Australia Skilled Independent.',
    localDocuments: {
      policeCertificate:
        'Apply for a Police Character Certificate through the Nigeria Police Force POSSAP portal (possap.gov.ng) with fingerprint capture at Force CID Alagbon (Lagos) or Force Headquarters (Abuja).',
      birthCertificate:
        'Use a National Population Commission (NPC) birth certificate or official NPC Attestation of Birth, plus Federal Ministry of Foreign Affairs authentication if required by the embassy.',
      bankStatements:
        'Request 6 months of stamped bank statements on official bank letterhead (GTBank, Zenith, Access, UBA, First Bank). Keep clear receipts for any large inflows or gifts.',
      certificateChecks:
        'Request your university Academic Affairs / Exams & Records office to verify and dispatch transcripts directly to WES, ICAS, or Ecctis. Germany Opportunity Card applicants should also check their school and degree on Anabin first.'
    },
    localTestCenters: [
      'IELTS: British Council & MOD Education / IDP centers in Lagos (Victoria Island, Ikeja), Abuja, Port Harcourt, and Ibadan',
      'PTE Academic: Pearson VUE centers in Lagos and Abuja',
      'Goethe-Institut (German A1/B1): Victoria Island, Lagos',
      'UK TB Test: IOM Migration Health Assessment Centers in Lagos (Isaac John St, Ikeja) and Abuja'
    ],
    nationalityRulesNote:
      'Nigerian applicants need an approved IOM TB certificate for UK stays over 6 months, and Nigerian degrees are not automatically exempt from UK/Canada/Australia English tests unless confirmed by Ecctis or official rules.',
    supportedLanguage: 'en'
  },
  {
    code: 'GHA',
    iso2: 'GH',
    name: 'Ghana',
    demonym: 'Ghanaian',
    flagEmoji: '🇬🇭',
    region: 'West Africa',
    currency: 'GHS',
    currencySymbol: 'GH₵',
    currencyName: 'Ghanaian Cedi',
    rateToUSD: 0.066,
    rateFromUSD: 15.15,
    defaultCandidateName: 'Kwame Mensah',
    defaultPoFLocal: 330000,
    defaultPoFUSD: 21780,
    topMobilityDestinations: ['GBR', 'CAN', 'DEU', 'AUS', 'LUX'],
    topDomesticBanks: ['Ecobank Ghana', 'GCB Bank', 'Absa Bank Ghana', 'Stanbic Bank Ghana', 'Zenith Bank Ghana'],
    recognizedEcaBodies: ['GTEC', 'WES', 'Ecctis (UK)', 'ZAB / Anabin (Germany)'],
    regionalNotes: 'Common routes include UK Skilled Worker, Canada Express Entry, and Germany Opportunity Card.',
    localDocuments: {
      policeCertificate:
        'Apply in person at the Ghana Police Service CID Headquarters in Accra (Criminal Records Office) or approved regional CID offices.',
      birthCertificate:
        'Obtain a certified long-form birth certificate from the Ghana Births and Deaths Registry, and authenticate through the Ministry of Foreign Affairs if an embassy requests legalization.',
      bankStatements:
        'Use 6-month official stamped bank statements from major Ghanaian banks (GCB, Ecobank, Stanbic, Absa) with a reference letter from your branch.',
      certificateChecks:
        'Have your Ghanaian university registrar send sealed academic transcripts directly to WES, Ecctis, or GTEC verification channels, and check Anabin for Germany.'
    },
    localTestCenters: [
      'IELTS: British Council Ghana & IDP centers in Accra and Kumasi',
      'PTE Academic: Pearson VUE center in Accra',
      'Goethe-Institut (German): Cantonments, Accra',
      'UK TB Test: IOM Ghana Migration Health Assessment Center in Airport Residential Area, Accra'
    ],
    nationalityRulesNote:
      'Applicants from Ghana must complete an IOM TB medical test before applying for a UK visa longer than 6 months. Check UKVI / IRCC lists for accepted English tests.',
    supportedLanguage: 'en'
  },
  {
    code: 'KEN',
    iso2: 'KE',
    name: 'Kenya',
    demonym: 'Kenyan',
    flagEmoji: '🇰🇪',
    region: 'East Africa',
    currency: 'KES',
    currencySymbol: 'KSh',
    currencyName: 'Kenyan Shilling',
    rateToUSD: 0.0077,
    rateFromUSD: 129.87,
    defaultCandidateName: 'Mwangi Kamau',
    defaultPoFLocal: 2850000,
    defaultPoFUSD: 21945,
    topMobilityDestinations: ['GBR', 'CAN', 'DEU', 'AUS', 'USA'],
    topDomesticBanks: ['KCB Bank Kenya', 'Equity Bank', 'Co-operative Bank of Kenya', 'Standard Chartered Kenya'],
    recognizedEcaBodies: ['CUE', 'WES', 'Ecctis (UK)', 'ZAB / Anabin (Germany)'],
    regionalNotes: 'Popular routes include UK Skilled Worker, Canada Express Entry, Australia Subclass 189, and Germany.',
    localDocuments: {
      policeCertificate:
        'Apply online via eCitizen (Directorate of Criminal Investigations - DCI) for a Police Clearance Certificate and complete fingerprinting at DCI Kiambu Road or Huduma Centre.',
      birthCertificate:
        'Obtain an official Kenyan birth certificate through Civil Registration Services / eCitizen, and get Ministry of Foreign Affairs attestation where embassies request legalization.',
      bankStatements:
        'Print 6 months of certified statements from KCB, Equity, Co-op, or Standard Chartered showing accessible personal funds.',
      certificateChecks:
        'Request your university registrar to verify and transmit transcripts to WES, Ecctis, or the Commission for University Education (CUE) as required.'
    },
    localTestCenters: [
      'IELTS: British Council & IDP centers in Nairobi and Mombasa',
      'PTE Academic: Pearson VUE test center in Nairobi',
      'Goethe-Institut (German): Maendeleo House, Nairobi',
      'UK TB Test: IOM Migration Health Assessment Center in Gigiri / Westlands, Nairobi'
    ],
    nationalityRulesNote:
      'Kenyan applicants need an IOM TB certificate for UK visas over 6 months. Ensure passport validity extends at least 6 months beyond travel.',
    supportedLanguage: 'en'
  },
  {
    code: 'IND',
    iso2: 'IN',
    name: 'India',
    demonym: 'Indian',
    flagEmoji: '🇮🇳',
    region: 'South Asia',
    currency: 'INR',
    currencySymbol: '₹',
    currencyName: 'Indian Rupee',
    rateToUSD: 0.012,
    rateFromUSD: 83.33,
    defaultCandidateName: 'Aarav Sharma',
    defaultPoFLocal: 1850000,
    defaultPoFUSD: 22200,
    topMobilityDestinations: ['CAN', 'DEU', 'GBR', 'AUS', 'USA', 'LUX'],
    topDomesticBanks: ['State Bank of India (SBI)', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra'],
    recognizedEcaBodies: ['WES (World Education Services)', 'ZAB / Anabin (Germany)', 'Ecctis (UK)', 'IQAS', 'VETASSESS'],
    regionalNotes: 'Popular routes include Canada Express Entry, Germany Opportunity Card, UK Skilled Worker, and Australia Subclass 189.',
    localDocuments: {
      policeCertificate:
        'Book an appointment at your nearest Passport Seva Kendra (PSK / POPSK) via passportindia.gov.in for an official Police Clearance Certificate (PCC).',
      birthCertificate:
        'Use a Municipal Corporation / Gram Panchayat birth certificate with both parents’ names. Get an MEA Apostille stamp for Hague member countries such as Germany, Portugal, or Netherlands.',
      bankStatements:
        'Download and get bank-stamped 6-month statements from SBI, HDFC, ICICI, or Axis Bank. Fixed deposit certificates must clearly show they can be withdrawn on demand.',
      certificateChecks:
        'Request sealed university transcripts for WES/ICAS/VETASSESS. For Germany, confirm your university holds H+ status on Anabin and obtain APS India certificate where required (student/some work visas — check german-missions.in).'
    },
    localTestCenters: [
      'IELTS (Academic & General): IDP India centers across Mumbai, Delhi NCR, Bengaluru, Hyderabad, Chennai, Pune, Chandigarh',
      'CELPIP: Authorized centers in Chandigarh, New Delhi, Mumbai, Ahmedabad, Bengaluru, Hyderabad',
      'PTE Academic: Pearson test centers nationwide',
      'Goethe-Institut / Max Mueller Bhavan: Delhi, Mumbai, Bengaluru, Chennai, Pune, Kolkata',
      'UK TB Test: Approved clinics listed on gov.uk across major Indian cities'
    ],
    nationalityRulesNote:
      'India is part of the Hague Apostille Convention (MEA Apostille is accepted in EU countries like Germany, Luxembourg, Netherlands, Ireland, and Portugal). US EB-2 NIW applicants born in India face long Visa Bulletin wait times before final Green Card filing.',
    supportedLanguage: 'en'
  },
  {
    code: 'IDN',
    iso2: 'ID',
    name: 'Indonesia',
    demonym: 'Indonesian',
    flagEmoji: '🇮🇩',
    region: 'Southeast Asia',
    currency: 'IDR',
    currencySymbol: 'Rp',
    currencyName: 'Indonesian Rupiah',
    rateToUSD: 0.000064,
    rateFromUSD: 15625.0,
    defaultCandidateName: 'Budi Santoso',
    defaultPoFLocal: 340000000,
    defaultPoFUSD: 21760,
    topMobilityDestinations: ['AUS', 'DEU', 'CAN', 'GBR', 'NLD'],
    topDomesticBanks: ['Bank Central Asia (BCA)', 'Bank Mandiri', 'Bank Rakyat Indonesia (BRI)', 'BNI'],
    recognizedEcaBodies: ['VETASSESS (Australia)', 'ZAB / Anabin (Germany)', 'WES', 'Nuffic'],
    regionalNotes: 'Common routes include Australia Skilled Independent (189), Germany Opportunity Card, UK Skilled Worker, and Netherlands.',
    localDocuments: {
      policeCertificate:
        'Apply for an SKCK (Surat Keterangan Catatan Kepolisian) issued by Mabes Polri or Polda (for overseas visa use), translated by a sworn translator (Penerjemah Tersumpah) and Apostilled at Kemenkumham if needed.',
      birthCertificate:
        'Obtain a Disdukcapil Akta Kelahiran (and Kartu Keluarga if required), then get sworn English/target-language translation and Kemenkumham Apostille.',
      bankStatements:
        'Print 3 to 6 months of official stamped Rekening Koran statements from BCA, Mandiri, BRI, or BNI showing accessible savings.',
      certificateChecks:
        'Legalize Ijazah & Transkrip Nilai with your university and DIKTI / Kemdikbud before sending to VETASSESS, WES, or ZAB/Anabin.'
    },
    localTestCenters: [
      'IELTS: British Council Indonesia & IDP centers in Jakarta, Surabaya, Bandung, Medan, Bali',
      'PTE Academic: Pearson VUE centers in Jakarta and Surabaya',
      'Goethe-Institut Indonesien: Menteng (Jakarta), Bandung, Surabaya',
      'UK TB Test: IOM / approved clinics in Jakarta and Bali listed on gov.uk'
    ],
    nationalityRulesNote:
      'Indonesia uses the Kemenkumham online Apostille service for member countries (including Germany, Netherlands, Portugal, and Australia). An approved TB screening certificate is needed for UK visas longer than 6 months.',
    supportedLanguage: 'en'
  },
  {
    code: 'PAK',
    iso2: 'PK',
    name: 'Pakistan',
    demonym: 'Pakistani',
    flagEmoji: '🇵🇰',
    region: 'South Asia',
    currency: 'PKR',
    currencySymbol: '₨',
    currencyName: 'Pakistani Rupee',
    rateToUSD: 0.0036,
    rateFromUSD: 278.0,
    defaultCandidateName: 'Zainab Malik',
    defaultPoFLocal: 5800000,
    defaultPoFUSD: 20880,
    topMobilityDestinations: ['GBR', 'DEU', 'CAN', 'AUS', 'LUX'],
    topDomesticBanks: ['Habib Bank Limited (HBL)', 'Meezan Bank', 'United Bank Limited (UBL)', 'MCB Bank', 'Bank Alfalah'],
    recognizedEcaBodies: ['HEC Attestation', 'WES', 'ZAB (Germany)', 'Ecctis (UK)'],
    regionalNotes: 'Popular routes include UK Skilled Worker, Germany Opportunity Card, and Canada Express Entry.',
    localDocuments: {
      policeCertificate: 'Apply through your district Police Khidmat Markaz for a Police Character Certificate.',
      birthCertificate: 'Obtain a NADRA computerized Birth Registration Certificate (CRC / B-Form) attested by MOFA if needed.',
      bankStatements: 'Request 6-month stamped bank statements and an account maintenance letter from your bank.',
      certificateChecks: 'Complete HEC degree attestation before applying to WES, Ecctis, or ZAB.'
    },
    localTestCenters: [
      'IELTS: British Council & AEO Pakistan centers in Lahore, Karachi, Islamabad',
      'UK TB Test: IOM Pakistan clinics in Islamabad, Lahore, Karachi, Mirpur'
    ],
    nationalityRulesNote: 'Applicants from Pakistan require an IOM TB certificate for UK visas over 6 months and HEC/MOFA attestation on degrees.',
    supportedLanguage: 'en'
  },
  {
    code: 'PHL',
    iso2: 'PH',
    name: 'Philippines',
    demonym: 'Filipino',
    flagEmoji: '🇵🇭',
    region: 'Southeast Asia',
    currency: 'PHP',
    currencySymbol: '₱',
    currencyName: 'Philippine Peso',
    rateToUSD: 0.018,
    rateFromUSD: 55.55,
    defaultCandidateName: 'Maria Santos',
    defaultPoFLocal: 1200000,
    defaultPoFUSD: 21600,
    topMobilityDestinations: ['CAN', 'USA', 'GBR', 'AUS', 'DEU'],
    topDomesticBanks: ['BDO Unibank', 'Bank of the Philippine Islands (BPI)', 'Metrobank', 'Land Bank'],
    recognizedEcaBodies: ['CHED Verification', 'WES', 'CGFNS (Healthcare)'],
    regionalNotes: 'Strong interest in Canada, US, UK, and Australia skilled work and residency visas.',
    localDocuments: {
      policeCertificate: 'Apply online via clearance.nbi.gov.ph for an official NBI Clearance.',
      birthCertificate: 'Order a PSA-certified Birth Certificate on security paper (plus DFA Apostille if needed).',
      bankStatements: 'Obtain stamped 6-month bank statements and Bank Certificate from BDO, BPI, or Metrobank.',
      certificateChecks: 'Request CHED CAV / sealed university records for WES or VETASSESS.'
    },
    localTestCenters: [
      'IELTS: British Council & IDP centers in Manila, Cebu, Davao',
      'UK TB Test: IOM Health Assessment Center Manila (Makati)'
    ],
    nationalityRulesNote: 'Ensure your NBI Clearance and PSA Birth Certificate carry DFA Apostille stamps where required for European visas.',
    supportedLanguage: 'en'
  },
  {
    code: 'EGY',
    iso2: 'EG',
    name: 'Egypt',
    demonym: 'Egyptian',
    flagEmoji: '🇪🇬',
    region: 'North Africa',
    currency: 'EGP',
    currencySymbol: 'E£',
    currencyName: 'Egyptian Pound',
    rateToUSD: 0.021,
    rateFromUSD: 47.62,
    defaultCandidateName: 'Youssef Mansour',
    defaultPoFLocal: 1050000,
    defaultPoFUSD: 22050,
    topMobilityDestinations: ['DEU', 'CAN', 'GBR', 'PRT', 'ARE'],
    topDomesticBanks: ['National Bank of Egypt (NBE)', 'Banque Misr', 'CIB', 'QNB Alahli'],
    recognizedEcaBodies: ['Supreme Council of Universities (SCU)', 'ZAB (Germany)', 'WES'],
    regionalNotes: 'Strong interest in Germany Opportunity Card, UAE visas, and Canada Express Entry.',
    localDocuments: {
      policeCertificate: 'Obtain a Criminal Status Record (Fishe we Tashbeeh) legalized by the Egyptian Ministry of Foreign Affairs.',
      birthCertificate: 'Get a multilingual or legalized computerized birth certificate from the Civil Status Authority.',
      bankStatements: 'Request 6 months of English bank statements from NBE, CIB, or Banque Misr.',
      certificateChecks: 'Authenticate degrees with SCU & MOFA before WES or ZAB assessment.'
    },
    localTestCenters: [
      'IELTS: British Council & IDP in Cairo and Alexandria',
      'Goethe-Institut: Cairo and Alexandria'
    ],
    nationalityRulesNote: 'Egypt is not part of the Hague Apostille Convention, so European embassies generally require MOFA + embassy legalization.',
    supportedLanguage: 'en'
  },
  {
    code: 'VNM',
    iso2: 'VN',
    name: 'Vietnam',
    demonym: 'Vietnamese',
    flagEmoji: '🇻🇳',
    region: 'Southeast Asia',
    currency: 'VND',
    currencySymbol: '₫',
    currencyName: 'Vietnamese Dong',
    rateToUSD: 0.000041,
    rateFromUSD: 24390.0,
    defaultCandidateName: 'Nguyen Minh Tu',
    defaultPoFLocal: 530000000,
    defaultPoFUSD: 21730,
    topMobilityDestinations: ['AUS', 'CAN', 'DEU', 'USA', 'GBR'],
    topDomesticBanks: ['Vietcombank', 'Techcombank', 'BIDV', 'VietinBank', 'MB Bank'],
    recognizedEcaBodies: ['MOET / VN-NARIC', 'VETASSESS', 'WES', 'ZAB'],
    regionalNotes: 'Common routes include Australia Subclass 189, Canada Express Entry, and Germany.',
    localDocuments: {
      policeCertificate: 'Apply for Judicial Record Card No. 2 (Phiếu Lý lịch tư pháp số 2) via your provincial Department of Justice.',
      birthCertificate: 'Get a certified copy + notarized translation of Giấy khai sinh.',
      bankStatements: 'Get stamped 6-month balance confirmation and transaction history.',
      certificateChecks: 'Notarize and consularly legalize diplomas before submitting to VETASSESS or ZAB.'
    },
    localTestCenters: [
      'IELTS: British Council & IDP in Hanoi, Ho Chi Minh City, Da Nang',
      'UK TB Test: IOM clinics in Hanoi and Ho Chi Minh City'
    ],
    nationalityRulesNote: 'Check whether your destination country requires Judicial Record No. 1 or No. 2 and certified translations.',
    supportedLanguage: 'en'
  },
  {
    code: 'ZAF',
    iso2: 'ZA',
    name: 'South Africa',
    demonym: 'South African',
    flagEmoji: '🇿🇦',
    region: 'Southern Africa',
    currency: 'ZAR',
    currencySymbol: 'R',
    currencyName: 'South African Rand',
    rateToUSD: 0.055,
    rateFromUSD: 18.18,
    defaultCandidateName: 'Thabo Mokoena',
    defaultPoFLocal: 390000,
    defaultPoFUSD: 21450,
    topMobilityDestinations: ['GBR', 'AUS', 'CAN', 'PRT', 'NLD'],
    topDomesticBanks: ['Standard Bank', 'FNB', 'ABSA Bank', 'Nedbank', 'Capitec'],
    recognizedEcaBodies: ['SAQA', 'Ecctis (UK)', 'WES', 'Engineers Australia'],
    regionalNotes: 'Common options include UK Skilled Worker, Australia Subclass 189, and Portugal D8.',
    localDocuments: {
      policeCertificate: 'Apply for a SAPS Police Clearance Certificate through Criminal Record & Crime Scene Management (Pretoria).',
      birthCertificate: 'Request an Unabridged Birth Certificate from the Department of Home Affairs (DIRCO Apostille for Europe).',
      bankStatements: 'Use 3 to 6 months of bank-stamped statements from FNB, Standard Bank, ABSA, or Nedbank.',
      certificateChecks: 'Verify degrees via SAQA / university registrar before WES, Ecctis, or Australian assessment.'
    },
    localTestCenters: [
      'IELTS: British Council & IDP in Johannesburg, Cape Town, Durban, Pretoria',
      'UK TB Test: Approved clinics listed on gov.uk across South Africa'
    ],
    nationalityRulesNote: 'SAPS Police Clearance and DIRCO Apostille can take several weeks—start them early.',
    supportedLanguage: 'en'
  },
  {
    code: 'BGD',
    iso2: 'BD',
    name: 'Bangladesh',
    demonym: 'Bangladeshi',
    flagEmoji: '🇧🇩',
    region: 'South Asia',
    currency: 'BDT',
    currencySymbol: '৳',
    currencyName: 'Bangladeshi Taka',
    rateToUSD: 0.0085,
    rateFromUSD: 117.65,
    defaultCandidateName: 'Tanvir Hasan',
    defaultPoFLocal: 2550000,
    defaultPoFUSD: 21675,
    topMobilityDestinations: ['CAN', 'GBR', 'DEU', 'AUS', 'USA'],
    topDomesticBanks: ['BRAC Bank', 'Dutch-Bangla Bank', 'Islami Bank Bangladesh', 'City Bank'],
    recognizedEcaBodies: ['UGC Bangladesh', 'WES', 'Ecctis (UK)', 'ZAB'],
    regionalNotes: 'Strong interest in Canada Express Entry, Germany Opportunity Card, and Australia.',
    localDocuments: {
      policeCertificate: 'Apply online via pcc.police.gov.bd for a Bangladesh Police Clearance Certificate.',
      birthCertificate: 'Use an English digital birth certificate verified through MOFA if required.',
      bankStatements: 'Print 6 months of official stamped bank statements and solvency certificate.',
      certificateChecks: 'Request sealed transcripts from your university controller of examinations for WES or ZAB.'
    },
    localTestCenters: [
      'IELTS: British Council & IDP in Dhaka, Chattogram, Sylhet',
      'UK TB Test: IOM Health Assessment Center in Dhaka and Sylhet'
    ],
    nationalityRulesNote: 'IOM TB test is required for UK visas longer than 6 months.',
    supportedLanguage: 'en'
  },
  {
    code: 'BRA',
    iso2: 'BR',
    name: 'Brazil',
    demonym: 'Brazilian',
    flagEmoji: '🇧🇷',
    region: 'Latin America',
    currency: 'BRL',
    currencySymbol: 'R$',
    currencyName: 'Brazilian Real',
    rateToUSD: 0.18,
    rateFromUSD: 5.55,
    defaultCandidateName: 'Lucas Silva',
    defaultPoFLocal: 120000,
    defaultPoFUSD: 21600,
    topMobilityDestinations: ['PRT', 'DEU', 'CAN', 'USA', 'IRL'],
    topDomesticBanks: ['Itaú Unibanco', 'Banco do Brasil', 'Bradesco', 'Santander Brasil', 'Nubank'],
    recognizedEcaBodies: ['MEC', 'DGES (Portugal)', 'WES', 'ZAB'],
    regionalNotes: 'Popular destinations include Portugal D8, Ireland, Germany, and Canada.',
    localDocuments: {
      policeCertificate: 'Download your Federal Police Clearance (Polícia Federal) certificate and add a Hague Apostille at a Cartório.',
      birthCertificate: 'Obtain a recent full-text birth certificate (Certidão de Nascimento em Inteiro Teor) with Hague Apostille.',
      bankStatements: 'Provide 3 to 6 months of official bank statements and Imposto de Renda return if helpful.',
      certificateChecks: 'Apostille diploma and historic transcripts for DGES Portugal, WES, or ZAB.'
    },
    localTestCenters: [
      'IELTS / CELPIP: Official centers in São Paulo, Rio de Janeiro, Brasília, Curitiba',
      'Goethe-Institut: São Paulo, Rio, Porto Alegre, Salvador, Curitiba'
    ],
    nationalityRulesNote: 'Cartórios across Brazil issue Hague Apostilles quickly for European countries like Portugal, Germany, and Ireland.',
    supportedLanguage: 'en'
  },
  {
    code: 'OTHER',
    iso2: 'XX',
    name: 'Other country',
    demonym: 'International',
    flagEmoji: '🌍',
    region: 'Global',
    currency: 'USD',
    currencySymbol: '$',
    currencyName: 'US Dollar',
    rateToUSD: 1.0,
    rateFromUSD: 1.0,
    defaultCandidateName: 'Applicant',
    defaultPoFLocal: 20000,
    defaultPoFUSD: 20000,
    topMobilityDestinations: ['CAN', 'DEU', 'GBR', 'AUS', 'LUX', 'PRT'],
    topDomesticBanks: ['Your local licensed commercial bank'],
    recognizedEcaBodies: ['WES', 'Ecctis (UK)', 'ZAB / Anabin (Germany)', 'VETASSESS'],
    regionalNotes: 'Amounts shown in US Dollars (USD) alongside each country’s official currency. Check local embassy pages for country-specific steps.',
    localDocuments: DEFAULT_LOCAL_DOCS,
    localTestCenters: [
      'IELTS / PTE / CELPIP: Check official test finder websites for a city near you',
      'Language & TB clinics: Check your target country’s embassy page for local approved clinics'
    ],
    nationalityRulesNote:
      'Rules such as TB screening, degree legalization (Apostille vs embassy stamp), and English exemptions depend on your passport and country of residence. Check the official embassy link on your chosen route.',
    supportedLanguage: 'en'
  }
];

export const ORIGIN_MAP: Record<string, OriginCountry> = ORIGIN_COUNTRIES.reduce((acc, country) => {
  acc[country.code] = country;
  acc[country.iso2] = country;
  if (country.code !== 'OTHER') {
    acc[country.currency] = country;
  }
  acc[country.name.toLowerCase()] = country;
  return acc;
}, {} as Record<string, OriginCountry>);

export function getOriginCountry(identifier?: string): OriginCountry {
  if (!identifier) return ORIGIN_MAP['NGA'] || ORIGIN_COUNTRIES[0];
  const cleaned = identifier.trim();
  if (cleaned.toUpperCase() === 'USA' || cleaned.toUpperCase() === 'USD') {
    return ORIGIN_MAP['OTHER'] || ORIGIN_COUNTRIES[ORIGIN_COUNTRIES.length - 1];
  }
  const direct = ORIGIN_MAP[cleaned] || ORIGIN_MAP[cleaned.toUpperCase()] || ORIGIN_MAP[cleaned.toLowerCase()];
  if (direct) return direct;

  const found = ORIGIN_COUNTRIES.find(
    (c) =>
      c.code.toLowerCase() === cleaned.toLowerCase() ||
      c.iso2.toLowerCase() === cleaned.toLowerCase() ||
      c.name.toLowerCase().includes(cleaned.toLowerCase())
  );

  return found || ORIGIN_MAP['OTHER'] || ORIGIN_COUNTRIES[0];
}

export function convertLocalToUSD(amount: number, currencyOrCode: string): number {
  const origin = getOriginCountry(currencyOrCode);
  return Math.round(amount * origin.rateToUSD);
}

export function convertUSDToLocal(usdAmount: number, currencyOrCode: string): number {
  const origin = getOriginCountry(currencyOrCode);
  return Math.round(usdAmount * origin.rateFromUSD);
}

export function formatLocalCurrency(amount: number, currencyOrCode: string): string {
  const origin = getOriginCountry(currencyOrCode);
  return `${origin.currencySymbol}${amount.toLocaleString()} ${origin.currency}`;
}

/**
 * Formats an approximate amount in the user's selected home currency, clearly labeled with the FX date.
 */
export function formatApproxHomeCurrencyFromUSD(usdAmount: number, originCodeOrCurrency?: string): string {
  const origin = getOriginCountry(originCodeOrCurrency || 'NGA');
  if (!usdAmount || usdAmount <= 0) return 'Check official fee page';
  if (origin.currency === 'USD') {
    return `approx. $${usdAmount.toLocaleString()} USD (rate as of ${FX_RATE_AS_OF_DATE})`;
  }
  const localAmount = Math.round(usdAmount * origin.rateFromUSD);
  return `approx. ${origin.currencySymbol}${localAmount.toLocaleString()} ${origin.currency} (1 USD ≈ ${origin.currencySymbol}${origin.rateFromUSD.toLocaleString()} as of ${FX_RATE_AS_OF_DATE})`;
}

/**
 * Helper to format an approximate Nigerian Naira amount alongside official currency.
 */
export function formatApproxNGNFromUSD(usdAmount: number): string {
  return formatApproxHomeCurrencyFromUSD(usdAmount, 'NGA');
}

export function detectOriginFromUrl(): OriginCountry | null {
  if (typeof window === 'undefined') return null;
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const candidate =
      urlParams.get('origin') ||
      urlParams.get('country') ||
      urlParams.get('src') ||
      urlParams.get('nat') ||
      urlParams.get('nationality') ||
      urlParams.get('currency');

    if (candidate) {
      const match = getOriginCountry(candidate);
      if (match) return match;
    }
  } catch {
    // ignore URL parse issues
  }
  return null;
}
