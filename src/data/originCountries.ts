/**
 * Reloka Origin Countries & Approximate Currency Matrix
 * Exchange rate reference date: 2026-12-07
 */

import { TargetCountry } from '../types';

export const FX_RATE_AS_OF_DATE = '2026-12-07';

export type OriginCountryCode =
  | 'IND'
  | 'PAK'
  | 'NGA'
  | 'IDN'
  | 'PHL'
  | 'KEN'
  | 'GHA'
  | 'EGY'
  | 'VNM'
  | 'ZAF'
  | 'BGD'
  | 'BRA'
  | 'USA'
  | 'GBR'
  | 'CAN'
  | 'EUR';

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
    | 'Europe';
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
    defaultPoFLocal: 1850000,
    defaultPoFUSD: 22200,
    topMobilityDestinations: ['CAN', 'GBR', 'DEU', 'USA', 'AUS', 'LUX'],
    topDomesticBanks: ['State Bank of India (SBI)', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra'],
    recognizedEcaBodies: ['WES (World Education Services)', 'ZAB / Anabin (Germany)', 'Ecctis (UK)', 'IQAS', 'ICAS'],
    regionalNotes: 'Popular routes include Canada Express Entry, Germany Opportunity Card, and UK or EU work permits.'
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
    regionalNotes: 'Popular routes include UK Skilled Worker, Germany Opportunity Card, and Canada Express Entry.'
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
    rateFromUSD: 1493.0,
    defaultCandidateName: 'Amina Abubakar',
    defaultPoFLocal: 35000000,
    defaultPoFUSD: 23443,
    topMobilityDestinations: ['CAN', 'DEU', 'GBR', 'LUX', 'NLD', 'IRL'],
    topDomesticBanks: ['Zenith Bank', 'Access Bank', 'GTBank', 'First Bank of Nigeria', 'UBA'],
    recognizedEcaBodies: ['WES', 'ICAS', 'IQAS', 'Ecctis (UK)', 'ZAB / Anabin (Germany)'],
    regionalNotes: 'Many applicants target Canada Express Entry, Germany Opportunity Card, or UK and EU work permits.'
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
    topMobilityDestinations: ['AUS', 'DEU', 'CAN', 'GBR', 'PRT'],
    topDomesticBanks: ['Bank Central Asia (BCA)', 'Bank Mandiri', 'Bank Rakyat Indonesia (BRI)', 'BNI'],
    recognizedEcaBodies: ['VETASSESS (Australia)', 'ZAB / Anabin (Germany)', 'WES'],
    regionalNotes: 'Common routes include Australia Skilled Independent (189), Germany Opportunity Card, and Portugal D8.'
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
    regionalNotes: 'Strong interest in Canada, US, UK, and Australia skilled work and residency visas.'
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
    topMobilityDestinations: ['GBR', 'CAN', 'DEU', 'USA', 'AUS'],
    topDomesticBanks: ['KCB Bank Kenya', 'Equity Bank', 'Co-operative Bank of Kenya', 'Standard Chartered Kenya'],
    recognizedEcaBodies: ['CUE', 'WES', 'Ecctis (UK)'],
    regionalNotes: 'Popular destinations include UK, Canada, Germany, and the US.'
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
    topMobilityDestinations: ['GBR', 'CAN', 'DEU', 'USA', 'LUX'],
    topDomesticBanks: ['Ecobank Ghana', 'GCB Bank', 'Absa Bank Ghana', 'Stanbic Bank Ghana', 'Zenith Bank Ghana'],
    recognizedEcaBodies: ['GTEC', 'WES', 'Ecctis (UK)', 'ZAB / Anabin (Germany)'],
    regionalNotes: 'Common paths include UK Skilled Worker, Canada Express Entry, and EU Blue Card routes.'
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
    regionalNotes: 'Strong interest in Germany Opportunity Card, UAE visas, and Canada Express Entry.'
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
    regionalNotes: 'Common routes include Australia Subclass 189, Canada Express Entry, and Germany.'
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
    regionalNotes: 'Common options include UK Skilled Worker, Australia Subclass 189, and Portugal D8.'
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
    regionalNotes: 'Strong interest in Canada Express Entry, Germany Opportunity Card, and Australia.'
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
    regionalNotes: 'Popular destinations include Portugal D8, Ireland, Germany, and Canada.'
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
    recognizedEcaBodies: ['NACES Members', 'WES'],
    regionalNotes: 'Used as a baseline currency for international applicants.'
  }
];

export const ORIGIN_MAP: Record<string, OriginCountry> = ORIGIN_COUNTRIES.reduce((acc, country) => {
  acc[country.code] = country;
  acc[country.iso2] = country;
  acc[country.currency] = country;
  acc[country.name.toLowerCase()] = country;
  return acc;
}, {} as Record<string, OriginCountry>);

export function getOriginCountry(identifier?: string): OriginCountry {
  if (!identifier) return ORIGIN_MAP['NGA'] || ORIGIN_COUNTRIES[0];
  const cleaned = identifier.trim();
  const direct = ORIGIN_MAP[cleaned] || ORIGIN_MAP[cleaned.toUpperCase()] || ORIGIN_MAP[cleaned.toLowerCase()];
  if (direct) return direct;

  const found = ORIGIN_COUNTRIES.find(
    (c) =>
      c.code.toLowerCase() === cleaned.toLowerCase() ||
      c.iso2.toLowerCase() === cleaned.toLowerCase() ||
      c.currency.toLowerCase() === cleaned.toLowerCase() ||
      c.name.toLowerCase().includes(cleaned.toLowerCase())
  );

  return found || ORIGIN_MAP['NGA'] || ORIGIN_COUNTRIES[0];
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
 * Helper to format an approximate Nigerian Naira amount alongside official currency.
 */
export function formatApproxNGNFromUSD(usdAmount: number): string {
  const ngn = Math.round(usdAmount * 1493);
  return `approximate ₦${ngn.toLocaleString()} NGN (1 USD ≈ ₦1,493 as of ${FX_RATE_AS_OF_DATE})`;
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
