/**
 * Reloka Global Mobility - Origin Countries & Currency Matrix
 * Defines high-mobility talent origin hubs across Africa, Asia, Latin America, and Global.
 */

import { TargetCountry } from '../types';

export type OriginCountryCode = 
  | 'IND' // India
  | 'PAK' // Pakistan
  | 'NGA' // Nigeria
  | 'IDN' // Indonesia
  | 'PHL' // Philippines
  | 'KEN' // Kenya
  | 'GHA' // Ghana
  | 'EGY' // Egypt
  | 'VNM' // Vietnam
  | 'ZAF' // South Africa
  | 'BGD' // Bangladesh
  | 'BRA' // Brazil
  | 'USA' // United States / Global
  | 'GBR' // United Kingdom
  | 'CAN' // Canada
  | 'EUR'; // European Union

export interface OriginCountry {
  code: OriginCountryCode;
  iso2: string;
  name: string;
  demonym: string;
  flagEmoji: string;
  region: 'South Asia' | 'West Africa' | 'East Africa' | 'Southeast Asia' | 'North Africa' | 'Southern Africa' | 'Latin America' | 'North America' | 'Europe';
  currency: string;
  currencySymbol: string;
  currencyName: string;
  rateToUSD: number; // 1 local currency = X USD
  rateFromUSD: number; // 1 USD = X local currency
  defaultCandidateName: string;
  defaultPoFLocal: number;
  defaultPoFUSD: number;
  topMobilityDestinations: TargetCountry[];
  topDomesticBanks: string[];
  recognizedEcaBodies: string[];
  regionalNotes: string;
}

export const ORIGIN_COUNTRIES: OriginCountry[] = [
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
    defaultPoFLocal: 1850000, // ₹1,850,000 INR (~$22,200 USD)
    defaultPoFUSD: 22200,
    topMobilityDestinations: ['CAN', 'GBR', 'DEU', 'USA', 'AUS', 'LUX'],
    topDomesticBanks: ['State Bank of India (SBI)', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra'],
    recognizedEcaBodies: ['WES (World Education Services)', 'Anabin (H+ Database)', 'ECCTIS / UK ENIC', 'IQAS', 'ICAS'],
    regionalNotes: 'High demand for STEM / Software (NOC 21231), UK Skilled Worker, Germany Chancenkarte & Blue Card, and Canada Express Entry.'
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
    defaultPoFLocal: 5800000, // ₨5,800,000 PKR (~$20,880 USD)
    defaultPoFUSD: 20880,
    topMobilityDestinations: ['GBR', 'DEU', 'CAN', 'AUS', 'LUX'],
    topDomesticBanks: ['Habib Bank Limited (HBL)', 'Meezan Bank', 'United Bank Limited (UBL)', 'MCB Bank', 'Bank Alfalah'],
    recognizedEcaBodies: ['Higher Education Commission (HEC Attestation)', 'WES', 'ZAB (Germany KMK)', 'ECCTIS (UK)'],
    regionalNotes: 'Popular streams include UK Tier 2 Skilled Worker, Germany Chancenkarte Job Seeker, and Canada FSWP.'
  },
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
    rateFromUSD: 1492.5,
    defaultCandidateName: 'Amina Abubakar',
    defaultPoFLocal: 35000000, // ₦35,000,000 NGN (~$23,450 USD)
    defaultPoFUSD: 23450,
    topMobilityDestinations: ['CAN', 'GBR', 'LUX', 'DEU', 'PRT', 'USA'],
    topDomesticBanks: ['Zenith Bank', 'Access Bank', 'GTBank (Guaranty Trust)', 'First Bank of Nigeria', 'UBA'],
    recognizedEcaBodies: ['WES (Direct Transcripts)', 'ICAS', 'IQAS', 'ECCTIS UK', 'Anabin Germany'],
    regionalNotes: 'Central Bank of Nigeria (CBN) Form A / FX documentation verification support and IELTS CLB 9+ target profiles.'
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
    defaultPoFLocal: 340000000, // Rp 340,000,000 IDR (~$21,760 USD)
    defaultPoFUSD: 21760,
    topMobilityDestinations: ['AUS', 'DEU', 'CAN', 'GBR', 'PRT'],
    topDomesticBanks: ['Bank Central Asia (BCA)', 'Bank Mandiri', 'Bank Rakyat Indonesia (BRI)', 'BNI'],
    recognizedEcaBodies: ['Kemendikbudristek Degree Validation', 'VETASSESS (Australia)', 'Anabin', 'WES'],
    regionalNotes: 'Strong migration pathways to Australia (Subclass 189/190/482), German Chancenkarte, and EU remote digital nomad permits.'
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
    defaultPoFLocal: 1200000, // ₱1,200,000 PHP (~$21,600 USD)
    defaultPoFUSD: 21600,
    topMobilityDestinations: ['CAN', 'USA', 'GBR', 'AUS', 'DEU'],
    topDomesticBanks: ['BDO Unibank', 'Bank of the Philippine Islands (BPI)', 'Metrobank', 'Land Bank of the Philippines'],
    recognizedEcaBodies: ['CHED (Commission on Higher Education)', 'PRC License Verification', 'WES', 'CGFNS (Healthcare)'],
    regionalNotes: 'Direct pathways for IT professionals, engineering, healthcare specialists to Canada, USA, and UK NHS/Home Office.'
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
    defaultPoFLocal: 2850000, // KSh 2,850,000 KES (~$21,945 USD)
    defaultPoFUSD: 21945,
    topMobilityDestinations: ['GBR', 'CAN', 'DEU', 'USA', 'AUS'],
    topDomesticBanks: ['KCB Bank Kenya', 'Equity Bank', 'Co-operative Bank of Kenya', 'Standard Chartered Kenya'],
    recognizedEcaBodies: ['Commission for University Education (CUE)', 'KNQA', 'WES', 'ECCTIS UK'],
    regionalNotes: 'Silicon Savannah tech talent migration to UK Skilled Worker, Germany Opportunity Card, and Canada Express Entry.'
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
    defaultPoFLocal: 330000, // GH₵ 330,000 GHS (~$21,780 USD)
    defaultPoFUSD: 21780,
    topMobilityDestinations: ['GBR', 'CAN', 'DEU', 'USA', 'LUX'],
    topDomesticBanks: ['Ecobank Ghana', 'GCB Bank', 'Absa Bank Ghana', 'Stanbic Bank Ghana', 'Zenith Bank Ghana'],
    recognizedEcaBodies: ['Ghana Tertiary Education Commission (GTEC)', 'WES', 'ECCTIS UK', 'Anabin'],
    regionalNotes: 'Strong transition rates into Canadian study permits (SDS/Direct), UK graduate visas, and EU Blue Card routes.'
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
    defaultPoFLocal: 1050000, // E£ 1,050,000 EGP (~$22,050 USD)
    defaultPoFUSD: 22050,
    topMobilityDestinations: ['DEU', 'CAN', 'GBR', 'PRT', 'AUS'],
    topDomesticBanks: ['National Bank of Egypt (NBE)', 'Banque Misr', 'Commercial International Bank (CIB)', 'QNB Alahli'],
    recognizedEcaBodies: ['Supreme Council of Universities (SCU)', 'ZAB Germany', 'WES', 'Anabin'],
    regionalNotes: 'High mobility in engineering & medicine towards Germany EU Blue Card, Chancenkarte, and Gulf/European corridors.'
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
    defaultPoFLocal: 530000000, // ₫530,000,000 VND (~$21,730 USD)
    defaultPoFUSD: 21730,
    topMobilityDestinations: ['AUS', 'CAN', 'DEU', 'USA', 'GBR'],
    topDomesticBanks: ['Vietcombank', 'Techcombank', 'BIDV', 'VietinBank', 'MB Bank'],
    recognizedEcaBodies: ['Ministry of Education and Training (MOET / VN-NARIC)', 'VETASSESS', 'WES', 'Anabin'],
    regionalNotes: 'Rapidly growing STEM migration to Australia Skilled Independent, Canada PNP, and European tech hubs.'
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
    defaultPoFLocal: 390000, // R 390,000 ZAR (~$21,450 USD)
    defaultPoFUSD: 21450,
    topMobilityDestinations: ['GBR', 'AUS', 'CAN', 'PRT', 'USA'],
    topDomesticBanks: ['Standard Bank', 'First National Bank (FNB)', 'ABSA Bank', 'Nedbank', 'Capitec'],
    recognizedEcaBodies: ['SAQA (South African Qualifications Authority)', 'ECCTIS UK', 'WES', 'Engineers Australia'],
    regionalNotes: 'High eligibility for UK Ancestry visa, UK Skilled Worker, Australia PR, and Portugal Golden/Nomad routes.'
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
    defaultPoFLocal: 2550000, // ৳2,550,000 BDT (~$21,675 USD)
    defaultPoFUSD: 21675,
    topMobilityDestinations: ['CAN', 'GBR', 'DEU', 'AUS', 'USA'],
    topDomesticBanks: ['BRAC Bank', 'Dutch-Bangla Bank', 'Islami Bank Bangladesh', 'City Bank', 'Eastern Bank Limited'],
    recognizedEcaBodies: ['University Grants Commission (UGC Bangladesh)', 'WES', 'ECCTIS UK', 'Anabin'],
    regionalNotes: 'Strong focus on higher education PSWP streams, Canada Express Entry (SDS), and Germany Student/Job Seeker.'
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
    defaultPoFLocal: 120000, // R$ 120,000 BRL (~$21,600 USD)
    defaultPoFUSD: 21600,
    topMobilityDestinations: ['PRT', 'DEU', 'CAN', 'USA', 'LUX'],
    topDomesticBanks: ['Itaú Unibanco', 'Banco do Brasil', 'Bradesco', 'Santander Brasil', 'Nubank'],
    recognizedEcaBodies: ['MEC (Ministério da Educação)', 'DGES (Portugal Equivalence)', 'WES', 'Anabin'],
    regionalNotes: 'Fast-track CPLP and D8 Nomad residency for Portugal, EU Blue Card in Germany, and Canada Express Entry.'
  },
  {
    code: 'USA',
    iso2: 'US',
    name: 'United States / Global',
    demonym: 'International',
    flagEmoji: '🌐',
    region: 'North America',
    currency: 'USD',
    currencySymbol: '$',
    currencyName: 'US Dollar',
    rateToUSD: 1.0,
    rateFromUSD: 1.0,
    defaultCandidateName: 'Alex Mercer',
    defaultPoFLocal: 22000,
    defaultPoFUSD: 22000,
    topMobilityDestinations: ['CAN', 'GBR', 'DEU', 'LUX', 'PRT', 'AUS'],
    topDomesticBanks: ['JPMorgan Chase', 'Bank of America', 'Wells Fargo', 'Citibank'],
    recognizedEcaBodies: ['NACES (National Association of Credential Evaluation Services)', 'WES'],
    regionalNotes: 'Direct liquidity benchmarks in USD for cross-border digital nomads and corporate assignees.'
  }
];

export const ORIGIN_MAP: Record<string, OriginCountry> = ORIGIN_COUNTRIES.reduce((acc, country) => {
  acc[country.code] = country;
  acc[country.iso2] = country;
  acc[country.currency] = country;
  acc[country.name.toLowerCase()] = country;
  return acc;
}, {} as Record<string, OriginCountry>);

/**
 * Retrieve origin country metadata safely by code, iso2, or currency
 */
export function getOriginCountry(identifier?: string): OriginCountry {
  if (!identifier) return ORIGIN_MAP['IND'] || ORIGIN_COUNTRIES[0];
  const cleaned = identifier.trim();
  const direct = ORIGIN_MAP[cleaned] || ORIGIN_MAP[cleaned.toUpperCase()] || ORIGIN_MAP[cleaned.toLowerCase()];
  if (direct) return direct;

  // Partial search
  const found = ORIGIN_COUNTRIES.find(c => 
    c.code.toLowerCase() === cleaned.toLowerCase() ||
    c.iso2.toLowerCase() === cleaned.toLowerCase() ||
    c.currency.toLowerCase() === cleaned.toLowerCase() ||
    c.name.toLowerCase().includes(cleaned.toLowerCase())
  );

  return found || ORIGIN_MAP['IND'] || ORIGIN_COUNTRIES[0];
}

/**
 * Converts local currency amount to USD
 */
export function convertLocalToUSD(amount: number, currencyOrCode: string): number {
  const origin = getOriginCountry(currencyOrCode);
  return Math.round(amount * origin.rateToUSD);
}

/**
 * Converts USD amount to local currency
 */
export function convertUSDToLocal(usdAmount: number, currencyOrCode: string): number {
  const origin = getOriginCountry(currencyOrCode);
  return Math.round(usdAmount * origin.rateFromUSD);
}

/**
 * Formats a local amount with its native currency symbol
 */
export function formatLocalCurrency(amount: number, currencyOrCode: string): string {
  const origin = getOriginCountry(currencyOrCode);
  return `${origin.currencySymbol} ${amount.toLocaleString()} ${origin.currency}`;
}

/**
 * Detects origin country from window.location URL query parameters
 * Supports ?origin=IND, ?country=PAK, ?origin=in, ?currency=INR, ?nat=NGN, etc.
 */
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
  } catch (e) {
    console.warn('URL origin param parsing info:', e);
  }
  return null;
}
