/**
 * Central Settings for "My Reloka Roadmap"
 *
 * Edit prices, bank transfer details, and future online payment adapters in this one file.
 */

import { ORIGIN_COUNTRIES, OriginCountryCode, FX_RATE_AS_OF_DATE } from '../data/originCountries';

export interface LocalRoadmapPrice {
  countryCode: OriginCountryCode;
  countryName: string;
  currency: string;
  amount: number;
  formatted: string;
}

export const ROADMAP_BASE_USD_PRICE = 5;
export const ROADMAP_PRICE_NOTE = 'Price may change.';
export const ROADMAP_HONEST_SOURCE_LINE =
  'Made from your own details and official government websites.';

/**
 * Editable local prices for "My Reloka Roadmap" (~$5 USD baseline).
 * Change any number or formatted label here without touching any page component.
 */
export const ROADMAP_LOCAL_PRICES: Record<string, LocalRoadmapPrice> = {
  NGA: {
    countryCode: 'NGA',
    countryName: 'Nigeria',
    currency: 'NGN',
    amount: 7500,
    formatted: '₦7,500'
  },
  GHA: {
    countryCode: 'GHA',
    countryName: 'Ghana',
    currency: 'GHS',
    amount: 78,
    formatted: 'GH₵78'
  },
  KEN: {
    countryCode: 'KEN',
    countryName: 'Kenya',
    currency: 'KES',
    amount: 650,
    formatted: 'KSh 650'
  },
  IND: {
    countryCode: 'IND',
    countryName: 'India',
    currency: 'INR',
    amount: 425,
    formatted: '₹425'
  },
  IDN: {
    countryCode: 'IDN',
    countryName: 'Indonesia',
    currency: 'IDR',
    amount: 80000,
    formatted: 'Rp 80,000'
  },
  OTHER: {
    countryCode: 'OTHER',
    countryName: 'Other country',
    currency: 'USD',
    amount: 5,
    formatted: '$5 USD'
  }
};

export function getRoadmapPriceForOrigin(originCode?: string): {
  usdFormatted: string;
  localFormatted: string;
  localAmount: number;
  localCurrency: string;
  rateDate: string;
  priceNote: string;
} {
  const code = (originCode || 'NGA').toUpperCase();
  const direct = ROADMAP_LOCAL_PRICES[code];
  if (direct) {
    return {
      usdFormatted: `$${ROADMAP_BASE_USD_PRICE} USD`,
      localFormatted: direct.formatted,
      localAmount: direct.amount,
      localCurrency: direct.currency,
      rateDate: FX_RATE_AS_OF_DATE,
      priceNote: ROADMAP_PRICE_NOTE
    };
  }

  const origin = ORIGIN_COUNTRIES.find((c) => c.code === code);
  if (origin && origin.rateFromUSD > 0) {
    const raw = Math.round(ROADMAP_BASE_USD_PRICE * origin.rateFromUSD);
    return {
      usdFormatted: `$${ROADMAP_BASE_USD_PRICE} USD`,
      localFormatted: `${origin.currencySymbol}${raw.toLocaleString()} ${origin.currency}`,
      localAmount: raw,
      localCurrency: origin.currency,
      rateDate: FX_RATE_AS_OF_DATE,
      priceNote: ROADMAP_PRICE_NOTE
    };
  }

  return {
    usdFormatted: `$${ROADMAP_BASE_USD_PRICE} USD`,
    localFormatted: `$${ROADMAP_BASE_USD_PRICE} USD`,
    localAmount: ROADMAP_BASE_USD_PRICE,
    localCurrency: 'USD',
    rateDate: FX_RATE_AS_OF_DATE,
    priceNote: ROADMAP_PRICE_NOTE
  };
}

/**
 * Bank Transfer Settings (Editable in one place).
 * Replace the placeholder account fields below before accepting live transfers.
 */
export interface BankTransferDetails {
  accountName: string;
  bankName: string;
  accountNumber: string;
  currencyAccepted: string;
  internationalNote: string;
  instructions: string;
  supportEmail: string;
  isConfiguredForLivePayments: boolean;
}

export const BANK_TRANSFER_SETTINGS: BankTransferDetails = {
  accountName: 'Reloka Guide (Update Account Name in roadmapSettings.ts)',
  bankName: 'Your Bank Name (Update in src/config/roadmapSettings.ts)',
  accountNumber: 'SET-ACCOUNT-IN-SETTINGS',
  currencyAccepted: 'NGN / GHS / KES / INR / IDR / USD',
  internationalNote:
    'If sending from outside Nigeria, confirm international transfer details by emailing chucksnwa1@gmail.com first.',
  instructions:
    'Transfer the exact roadmap price shown for your country, write your first name as the transfer note, then enter your payment reference below.',
  supportEmail: 'chucksnwa1@gmail.com',
  isConfiguredForLivePayments: false
};

/**
 * Future Online Payment Provider Slots
 * Ready to connect Paystack, Flutterwave, or Razorpay later without redesigning the page.
 */
export interface OnlinePaymentProviderSlot {
  id: 'paystack' | 'flutterwave' | 'razorpay';
  label: string;
  supportedCountries: string[];
  enabled: boolean;
  comingSoonMessage: string;
}

export const ONLINE_PAYMENT_PROVIDERS: OnlinePaymentProviderSlot[] = [
  {
    id: 'paystack',
    label: 'Paystack',
    supportedCountries: ['NGA', 'GHA', 'KEN', 'ZAF'],
    enabled: false,
    comingSoonMessage: 'Card and instant transfer via Paystack will connect here later.'
  },
  {
    id: 'flutterwave',
    label: 'Flutterwave',
    supportedCountries: ['NGA', 'GHA', 'KEN', 'OTHER'],
    enabled: false,
    comingSoonMessage: 'Multi-currency payment via Flutterwave will connect here later.'
  },
  {
    id: 'razorpay',
    label: 'Razorpay',
    supportedCountries: ['IND'],
    enabled: false,
    comingSoonMessage: 'UPI and card payment via Razorpay will connect here later.'
  }
];

/**
 * Central Operator & Legal Contact Settings
 * Update email or operator name here so Privacy Policy, Terms, and support links stay in sync.
 */
export const LEGAL_CONTACT_SETTINGS = {
  operatorName: 'Reloka',
  contactEmail: 'chucksnwa1@gmail.com',
  draftBannerText: 'DRAFT — needs review by a qualified lawyer before launch',
  lastUpdated: '2026-12-15'
};

