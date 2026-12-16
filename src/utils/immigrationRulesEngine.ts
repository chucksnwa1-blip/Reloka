/**
 * Reloka Visa Rules & Eligibility Calculator
 *
 * Uses official government rules for all 10 countries and 13 routes.
 * Calculations depend ONLY on the details entered by the user.
 */

import { MatchLabel, MatchLevel, RelocationProfile, TargetCountry, VisaPathway } from '../types';
import { convertLocalToUSD, formatApproxNGNFromUSD, formatLocalCurrency, getOriginCountry } from '../data/originCountries';
import { LAST_CHECKED_DATE } from '../data/groundedPathwayRepository';

export const STANDARD_DISCLAIMER =
  'Reloka is an information guide, not a law firm or immigration agent. Results are estimates based on what you tell us and on official government websites. Only the government decides your visa. Always confirm on the official website before you pay or apply.';

export interface ProfileCompletenessResult {
  isComplete: boolean;
  missingFields: Array<{ key: string; label: string }>;
}

/**
 * Checks whether the user filled in all required fields before showing any result.
 */
export function validateProfileCompleteness(profile?: Partial<RelocationProfile> | null): ProfileCompletenessResult {
  const missingFields: Array<{ key: string; label: string }> = [];
  if (!profile) {
    return {
      isComplete: false,
      missingFields: [
        { key: 'nationality', label: 'Nationality / Home Country' },
        { key: 'age', label: 'Age' },
        { key: 'highestEducation', label: 'Highest Education' },
        { key: 'yearsExperience', label: 'Years of Work Experience' },
        { key: 'language', label: 'Language Test Score' },
        { key: 'funds', label: 'Money Available' },
        { key: 'hasJobOffer', label: 'Job Offer (Yes/No)' }
      ]
    };
  }

  if (!profile.nationality || !profile.nationality.trim()) {
    missingFields.push({ key: 'nationality', label: 'Nationality / Home Country' });
  }
  if (
    profile.age === undefined ||
    profile.age === null ||
    Number.isNaN(profile.age) ||
    profile.age < 16 ||
    profile.age > 85
  ) {
    missingFields.push({ key: 'age', label: 'Age (16 - 85)' });
  }
  if (!profile.highestEducation) {
    missingFields.push({ key: 'highestEducation', label: 'Highest Education' });
  }
  if (
    profile.yearsExperience === undefined ||
    profile.yearsExperience === null ||
    Number.isNaN(profile.yearsExperience) ||
    profile.yearsExperience < 0
  ) {
    missingFields.push({ key: 'yearsExperience', label: 'Years of Work Experience' });
  }
  if (
    !profile.languageProficiency ||
    profile.languageProficiency.overall === undefined ||
    profile.languageProficiency.overall === null ||
    Number.isNaN(profile.languageProficiency.overall) ||
    profile.languageProficiency.overall <= 0
  ) {
    missingFields.push({ key: 'language', label: 'Language Test Score' });
  }
  if (
    profile.proofOfFundsLocal === undefined ||
    profile.proofOfFundsLocal === null ||
    Number.isNaN(profile.proofOfFundsLocal) ||
    profile.proofOfFundsLocal < 0
  ) {
    missingFields.push({ key: 'funds', label: 'Money Available' });
  }
  if (typeof profile.hasJobOffer !== 'boolean') {
    missingFields.push({ key: 'hasJobOffer', label: 'Job Offer (Yes/No)' });
  }

  return {
    isComplete: missingFields.length === 0,
    missingFields
  };
}

export function getEducationLabel(edu?: RelocationProfile['highestEducation']): string {
  switch (edu) {
    case 'PHD':
      return 'Doctoral degree (PhD)';
    case 'MASTERS':
      return 'Master’s degree';
    case 'BACHELORS':
      return 'Bachelor’s degree';
    case 'DIPLOMA':
      return 'College diploma';
    case 'HIGH_SCHOOL':
      return 'High school certificate';
    default:
      return 'your entered education';
  }
}

export function estimateCLBFromOverallScore(overallScore: number, testType?: string): number {
  if (!overallScore || Number.isNaN(overallScore)) return 0;
  if (testType === 'TOEFL') {
    if (overallScore >= 100) return 10;
    if (overallScore >= 90) return 9;
    if (overallScore >= 80) return 8;
    if (overallScore >= 70) return 7;
    return 5;
  }
  if (overallScore >= 8.0) return 10;
  if (overallScore >= 7.5) return 9;
  if (overallScore >= 7.0) return 8;
  if (overallScore >= 6.0) return 7;
  if (overallScore >= 5.5) return 6;
  if (overallScore >= 5.0) return 5;
  return 4;
}

export interface FSWLanguageInput {
  firstLangCLB: {
    listening: number;
    reading: number;
    writing: number;
    speaking: number;
  };
  secondLangCLB?: {
    listening: number;
    reading: number;
    writing: number;
    speaking: number;
  };
}

export interface FSWInput {
  age: number;
  highestEducation:
    | 'PHD'
    | 'MASTERS'
    | 'TWO_OR_MORE'
    | 'BACHELORS'
    | 'TWO_YEAR_DIPLOMA'
    | 'ONE_YEAR_DIPLOMA'
    | 'SECONDARY'
    | 'LESS_THAN_SECONDARY';
  yearsExperience: number;
  language: FSWLanguageInput;
  hasArrangedEmployment: boolean;
  adaptability: {
    spouseLanguageCLB4Plus?: boolean;
    principalPastCanadianStudy?: boolean;
    spousePastCanadianStudy?: boolean;
    principalPastCanadianWork?: boolean;
    spousePastCanadianWork?: boolean;
    arrangedEmploymentInCanada?: boolean;
    relativeInCanada?: boolean;
  };
}

export interface FSWResult {
  totalScore: number;
  passMark: number;
  isEligible: boolean;
  factorBreakdown: {
    language: {
      score: number;
      maxPossible: 28;
      firstLanguage: number;
      secondLanguage: number;
      minimumCLB7Met: boolean;
    };
    education: {
      score: number;
      maxPossible: 25;
      credentialLabel: string;
    };
    experience: {
      score: number;
      maxPossible: 15;
      yearsCounted: number;
    };
    age: {
      score: number;
      maxPossible: 12;
      applicantAge: number;
    };
    arrangedEmployment: {
      score: number;
      maxPossible: 10;
      hasOffer: boolean;
    };
    adaptability: {
      score: number;
      maxPossible: 10;
      rawPoints: number;
      itemsMet: string[];
    };
  };
  rejectionReasons: string[];
  sourceCitation?: {
    officialDomain: string;
    sourceUrl: string;
    lastVerified: string;
    isVerified: boolean;
    verificationStatus: 'VERIFIED' | 'UNVERIFIED' | 'OUTDATED';
  };
}

/**
 * 1. Canada IRCC Federal Skilled Worker (FSW) 100-Point Selection Grid (Pass mark: 67)
 */
export function calculateFSWScore(
  input: FSWInput,
  customThresholds?: {
    passMark?: number;
    sourceUrl?: string;
    lastVerified?: string;
    isVerified?: boolean;
    verificationStatus?: 'VERIFIED' | 'UNVERIFIED' | 'OUTDATED';
  }
): FSWResult {
  const rejectionReasons: string[] = [];

  const l = input.language.firstLangCLB;
  const getAbilityPointsFirst = (clb: number): number => {
    if (clb >= 9) return 6;
    if (clb === 8) return 5;
    if (clb === 7) return 4;
    return 0;
  };

  const firstLangScores = {
    listening: getAbilityPointsFirst(l.listening),
    reading: getAbilityPointsFirst(l.reading),
    writing: getAbilityPointsFirst(l.writing),
    speaking: getAbilityPointsFirst(l.speaking)
  };

  const minimumCLB7Met = l.listening >= 7 && l.reading >= 7 && l.writing >= 7 && l.speaking >= 7;
  if (!minimumCLB7Met) {
    rejectionReasons.push('Canada FSW needs at least CLB 7 in reading, writing, listening, and speaking.');
  }

  const firstLangTotal =
    firstLangScores.listening + firstLangScores.reading + firstLangScores.writing + firstLangScores.speaking;

  let secondLangTotal = 0;
  if (input.language.secondLangCLB) {
    const s = input.language.secondLangCLB;
    if (s.listening >= 5 && s.reading >= 5 && s.writing >= 5 && s.speaking >= 5) {
      secondLangTotal = 4;
    }
  }
  const languageScore = Math.min(28, firstLangTotal + secondLangTotal);

  let educationScore = 0;
  let credentialLabel = 'High School';
  switch (input.highestEducation) {
    case 'PHD':
      educationScore = 25;
      credentialLabel = 'Doctoral Degree (PhD)';
      break;
    case 'MASTERS':
      educationScore = 23;
      credentialLabel = "Master's Degree";
      break;
    case 'TWO_OR_MORE':
      educationScore = 22;
      credentialLabel = 'Two or More Degrees/Diplomas';
      break;
    case 'BACHELORS':
      educationScore = 21;
      credentialLabel = "Bachelor's Degree (3+ years)";
      break;
    case 'TWO_YEAR_DIPLOMA':
      educationScore = 19;
      credentialLabel = 'Two-Year College Diploma';
      break;
    case 'ONE_YEAR_DIPLOMA':
      educationScore = 15;
      credentialLabel = 'One-Year College Diploma';
      break;
    case 'SECONDARY':
      educationScore = 5;
      credentialLabel = 'High School';
      break;
    default:
      educationScore = 0;
      credentialLabel = 'Less than High School';
      rejectionReasons.push('You need at least completed high school with an official education report.');
  }

  let experienceScore = 0;
  const expYears = Math.max(0, input.yearsExperience);
  if (expYears >= 6) experienceScore = 15;
  else if (expYears >= 4) experienceScore = 13;
  else if (expYears >= 2) experienceScore = 11;
  else if (expYears >= 1) experienceScore = 9;
  else {
    experienceScore = 0;
    rejectionReasons.push('You need at least 1 full year of skilled paid work experience.');
  }

  let ageScore = 0;
  const age = input.age;
  if (age >= 18 && age <= 35) ageScore = 12;
  else if (age >= 36 && age <= 46) ageScore = 12 - (age - 35);
  else ageScore = 0;

  const arrangedEmploymentScore = input.hasArrangedEmployment ? 10 : 0;

  let rawAdaptability = 0;
  const adaptabilityItems: string[] = [];
  if (input.adaptability.spouseLanguageCLB4Plus) {
    rawAdaptability += 5;
    adaptabilityItems.push('Spouse Language CLB 4+ (+5 pts)');
  }
  if (input.adaptability.principalPastCanadianStudy) {
    rawAdaptability += 5;
    adaptabilityItems.push('Past Canadian Study (+5 pts)');
  }
  if (input.adaptability.spousePastCanadianStudy) {
    rawAdaptability += 5;
    adaptabilityItems.push('Spouse Past Canadian Study (+5 pts)');
  }
  if (input.adaptability.principalPastCanadianWork) {
    rawAdaptability += 10;
    adaptabilityItems.push('Past Canadian Work (+10 pts)');
  }
  if (input.adaptability.spousePastCanadianWork) {
    rawAdaptability += 5;
    adaptabilityItems.push('Spouse Past Canadian Work (+5 pts)');
  }
  if (input.adaptability.arrangedEmploymentInCanada || input.hasArrangedEmployment) {
    rawAdaptability += 5;
    adaptabilityItems.push('Arranged Job in Canada (+5 pts)');
  }
  if (input.adaptability.relativeInCanada) {
    rawAdaptability += 5;
    adaptabilityItems.push('Adult Relative in Canada (+5 pts)');
  }

  const adaptabilityScore = Math.min(10, rawAdaptability);
  const totalScore = languageScore + educationScore + experienceScore + ageScore + arrangedEmploymentScore + adaptabilityScore;
  const passMark = customThresholds?.passMark ?? 67;
  const isEligible = totalScore >= passMark && minimumCLB7Met && expYears >= 1;

  if (totalScore < passMark) {
    rejectionReasons.push(`Your FSW score (${totalScore}/100) is below the 67-point pass mark.`);
  }

  return {
    totalScore,
    passMark,
    isEligible,
    sourceCitation: {
      officialDomain: 'canada.ca',
      sourceUrl:
        customThresholds?.sourceUrl ||
        'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/federal-skilled-workers/six-selection-factors-federal-skilled-workers.html',
      lastVerified: customThresholds?.lastVerified || LAST_CHECKED_DATE,
      isVerified: customThresholds?.isVerified ?? true,
      verificationStatus: customThresholds?.verificationStatus ?? 'VERIFIED'
    },
    factorBreakdown: {
      language: {
        score: languageScore,
        maxPossible: 28,
        firstLanguage: firstLangTotal,
        secondLanguage: secondLangTotal,
        minimumCLB7Met
      },
      education: {
        score: educationScore,
        maxPossible: 25,
        credentialLabel
      },
      experience: {
        score: experienceScore,
        maxPossible: 15,
        yearsCounted: expYears
      },
      age: {
        score: ageScore,
        maxPossible: 12,
        applicantAge: age
      },
      arrangedEmployment: {
        score: arrangedEmploymentScore,
        maxPossible: 10,
        hasOffer: input.hasArrangedEmployment
      },
      adaptability: {
        score: adaptabilityScore,
        maxPossible: 10,
        rawPoints: rawAdaptability,
        itemsMet: adaptabilityItems
      }
    },
    rejectionReasons
  };
}

export interface CRSInput {
  hasSpouse: boolean;
  age: number;
  highestEducation:
    | 'PHD'
    | 'MASTERS'
    | 'TWO_OR_MORE'
    | 'BACHELORS'
    | 'TWO_YEAR_DIPLOMA'
    | 'ONE_YEAR_DIPLOMA'
    | 'SECONDARY'
    | 'LESS_THAN_SECONDARY';
  firstLangCLB: {
    listening: number;
    reading: number;
    writing: number;
    speaking: number;
  };
  secondLangCLB?: {
    listening: number;
    reading: number;
    writing: number;
    speaking: number;
  };
  canadianWorkExperienceYears: number;
  hasHighWageCanadianWorkBonus?: boolean;
  foreignWorkExperienceYears: number;
  hasCertificateOfQualificationTrade?: boolean;
  jobOfferWageTier?: 'UNCONFIRMED' | 'BELOW_1_3X' | 'TIER_1_3X' | 'TIER_1_5X' | 'TIER_2X';
  spouseFactors?: {
    highestEducation:
      | 'PHD'
      | 'MASTERS'
      | 'TWO_OR_MORE'
      | 'BACHELORS'
      | 'TWO_YEAR_DIPLOMA'
      | 'ONE_YEAR_DIPLOMA'
      | 'SECONDARY'
      | 'LESS_THAN_SECONDARY';
    firstLangCLB: {
      listening: number;
      reading: number;
      writing: number;
      speaking: number;
    };
    canadianWorkExperienceYears: number;
  };
  additionalPoints: {
    hasProvincialNominationPNP?: boolean;
    canadianStudyCredentials?: 'ONE_OR_TWO_YEAR' | 'THREE_YEAR_OR_MORE_OR_MASTERS_PHD' | 'NONE';
    siblingInCanadaCitizenOrPR?: boolean;
    frenchProficiencyNCLC7Plus?: boolean;
  };
}

export interface CRSResult {
  totalCRS: number;
  maxPossibleCRS: 1270;
  sectionA_CoreHumanCapital: {
    total: number;
    maxPossible: number;
    agePoints: number;
    educationPoints: number;
    firstLanguagePoints: number;
    secondLanguagePoints: number;
    canadianWorkPoints: number;
    labourMarketIntegration: {
      total: number;
      maxPossible: number;
      optionA_CanadianWork: number;
      optionB_JobOfferWithoutLMIA: number;
      usedOption: 'CANADIAN_WORK' | 'JOB_OFFER' | 'NONE';
      wageTierUnconfirmed: boolean;
    };
  };
  sectionB_SpouseFactors: {
    total: number;
    maxPossible: number;
    educationPoints: number;
    languagePoints: number;
    canadianWorkPoints: number;
  };
  sectionC_SkillTransferability: {
    total: number;
    maxPossible: number;
    educationWithLanguagePoints: number;
    educationWithCanadianWorkPoints: number;
    foreignWorkWithLanguagePoints: number;
    foreignWorkWithCanadianWorkPoints: number;
    tradesWithLanguagePoints: number;
  };
  sectionD_AdditionalPoints: {
    total: number;
    maxPossible: number;
    provincialNomination: number;
    canadianStudy: number;
    frenchAbility: number;
    siblingInCanada: number;
  };
  summaryRecommendation: string;
}

/**
 * 2. Canada Comprehensive Ranking System (CRS) 1,270-Point Score (Effective 3 November 2026)
 *    LMIA gives 0 extra points; Section D arrangedEmployment removed; replaced by Section A Labour Market Integration (max 150 single / 140 spouse).
 */
export function calculateCRSScore(input: CRSInput): CRSResult {
  const withSpouse = input.hasSpouse;

  const agePointsTableWithoutSpouse: Record<number, number> = {
    17: 0, 18: 99, 19: 105, 20: 110, 21: 110, 22: 110, 23: 110, 24: 110, 25: 110,
    26: 110, 27: 110, 28: 110, 29: 110, 30: 105, 31: 99, 32: 94, 33: 88, 34: 83,
    35: 77, 36: 72, 37: 66, 38: 61, 39: 55, 40: 50, 41: 39, 42: 28, 43: 17, 44: 6
  };
  const agePointsTableWithSpouse: Record<number, number> = {
    17: 0, 18: 90, 19: 95, 20: 100, 21: 100, 22: 100, 23: 100, 24: 100, 25: 100,
    26: 100, 27: 100, 28: 100, 29: 100, 30: 95, 31: 90, 32: 85, 33: 80, 34: 75,
    35: 70, 36: 65, 37: 60, 38: 55, 39: 50, 40: 45, 41: 35, 42: 25, 43: 15, 44: 5
  };
  const age = Math.min(60, Math.max(16, input.age));
  const agePoints = withSpouse ? agePointsTableWithSpouse[age] || 0 : agePointsTableWithoutSpouse[age] || 0;

  let educationPoints = 0;
  if (!withSpouse) {
    switch (input.highestEducation) {
      case 'PHD': educationPoints = 150; break;
      case 'MASTERS': educationPoints = 135; break;
      case 'TWO_OR_MORE': educationPoints = 128; break;
      case 'BACHELORS': educationPoints = 120; break;
      case 'TWO_YEAR_DIPLOMA': educationPoints = 98; break;
      case 'ONE_YEAR_DIPLOMA': educationPoints = 90; break;
      case 'SECONDARY': educationPoints = 30; break;
      default: educationPoints = 0;
    }
  } else {
    switch (input.highestEducation) {
      case 'PHD': educationPoints = 140; break;
      case 'MASTERS': educationPoints = 126; break;
      case 'TWO_OR_MORE': educationPoints = 119; break;
      case 'BACHELORS': educationPoints = 112; break;
      case 'TWO_YEAR_DIPLOMA': educationPoints = 91; break;
      case 'ONE_YEAR_DIPLOMA': educationPoints = 84; break;
      case 'SECONDARY': educationPoints = 28; break;
      default: educationPoints = 0;
    }
  }

  const getCLBPerAbilityPointsFirstLang = (clb: number, hasSpouse: boolean): number => {
    if (!hasSpouse) {
      if (clb >= 10) return 34;
      if (clb === 9) return 31;
      if (clb === 8) return 23;
      if (clb === 7) return 17;
      if (clb === 6) return 9;
      if (clb === 5 || clb === 4) return 6;
      return 0;
    } else {
      if (clb >= 10) return 32;
      if (clb === 9) return 29;
      if (clb === 8) return 22;
      if (clb === 7) return 16;
      if (clb === 6) return 8;
      if (clb === 5 || clb === 4) return 6;
      return 0;
    }
  };

  const fl = input.firstLangCLB;
  const firstLanguagePoints =
    getCLBPerAbilityPointsFirstLang(fl.listening, withSpouse) +
    getCLBPerAbilityPointsFirstLang(fl.reading, withSpouse) +
    getCLBPerAbilityPointsFirstLang(fl.writing, withSpouse) +
    getCLBPerAbilityPointsFirstLang(fl.speaking, withSpouse);

  let secondLanguagePoints = 0;
  if (input.secondLangCLB) {
    const sl = input.secondLangCLB;
    const getSecondAbility = (clb: number): number => {
      if (clb >= 9) return 6;
      if (clb >= 7) return 3;
      if (clb >= 5) return 1;
      return 0;
    };
    secondLanguagePoints = Math.min(
      withSpouse ? 22 : 24,
      getSecondAbility(sl.listening) + getSecondAbility(sl.reading) + getSecondAbility(sl.writing) + getSecondAbility(sl.speaking)
    );
  }

  let canadianWorkPoints = 0;
  const canExp = Math.max(0, input.canadianWorkExperienceYears);
  if (!withSpouse) {
    if (canExp >= 5) canadianWorkPoints = 80;
    else if (canExp >= 4) canadianWorkPoints = 72;
    else if (canExp >= 3) canadianWorkPoints = 64;
    else if (canExp >= 2) canadianWorkPoints = 53;
    else if (canExp >= 1) canadianWorkPoints = 40;
  } else {
    if (canExp >= 5) canadianWorkPoints = 70;
    else if (canExp >= 4) canadianWorkPoints = 63;
    else if (canExp >= 3) canadianWorkPoints = 56;
    else if (canExp >= 2) canadianWorkPoints = 46;
    else if (canExp >= 1) canadianWorkPoints = 35;
  }

  // Section A: Labour Market Integration (LMI) — effective 3 Nov 2026 (max 150 single / 140 spouse)
  const maxLMI = withSpouse ? 140 : 150;
  const highWageCanWorkBonus =
    input.hasHighWageCanadianWorkBonus && canExp >= 1 ? 70 : 0;
  const optionA_CanadianWork = Math.min(maxLMI, canadianWorkPoints + highWageCanWorkBonus);

  let optionB_JobOfferWithoutLMIA = 0;
  switch (input.jobOfferWageTier) {
    case 'TIER_2X':
      optionB_JobOfferWithoutLMIA = 100;
      break;
    case 'TIER_1_5X':
      optionB_JobOfferWithoutLMIA = 70;
      break;
    case 'TIER_1_3X':
      optionB_JobOfferWithoutLMIA = 50;
      break;
    case 'BELOW_1_3X':
    case 'UNCONFIRMED':
    default:
      optionB_JobOfferWithoutLMIA = 0;
      break;
  }
  optionB_JobOfferWithoutLMIA = Math.min(100, optionB_JobOfferWithoutLMIA);

  // Option A and Option B are mutually exclusive — take the higher one, never add both
  const lmiTotal = Math.min(maxLMI, Math.max(optionA_CanadianWork, optionB_JobOfferWithoutLMIA));
  const usedOption: 'CANADIAN_WORK' | 'JOB_OFFER' | 'NONE' =
    lmiTotal === 0
      ? 'NONE'
      : optionB_JobOfferWithoutLMIA > optionA_CanadianWork
      ? 'JOB_OFFER'
      : 'CANADIAN_WORK';
  const wageTierUnconfirmed =
    !input.jobOfferWageTier || input.jobOfferWageTier === 'UNCONFIRMED';

  const maxSectionA = withSpouse ? 530 : 570;
  const sectionA_Total = Math.min(
    maxSectionA,
    agePoints + educationPoints + firstLanguagePoints + secondLanguagePoints + lmiTotal
  );

  let spouseEducationPoints = 0;
  let spouseLanguagePoints = 0;
  let spouseCanadianWorkPoints = 0;

  if (withSpouse && input.spouseFactors) {
    const s = input.spouseFactors;
    switch (s.highestEducation) {
      case 'PHD':
      case 'MASTERS': spouseEducationPoints = 10; break;
      case 'TWO_OR_MORE': spouseEducationPoints = 9; break;
      case 'BACHELORS': spouseEducationPoints = 8; break;
      case 'TWO_YEAR_DIPLOMA': spouseEducationPoints = 7; break;
      case 'ONE_YEAR_DIPLOMA': spouseEducationPoints = 6; break;
      case 'SECONDARY': spouseEducationPoints = 2; break;
      default: spouseEducationPoints = 0;
    }

    const getSpouseLangAbility = (clb: number): number => {
      if (clb >= 9) return 5;
      if (clb >= 7) return 3;
      if (clb >= 5) return 1;
      return 0;
    };
    spouseLanguagePoints = Math.min(
      20,
      getSpouseLangAbility(s.firstLangCLB.listening) +
        getSpouseLangAbility(s.firstLangCLB.reading) +
        getSpouseLangAbility(s.firstLangCLB.writing) +
        getSpouseLangAbility(s.firstLangCLB.speaking)
    );

    const spCanExp = s.canadianWorkExperienceYears || 0;
    if (spCanExp >= 5) spouseCanadianWorkPoints = 10;
    else if (spCanExp >= 3) spouseCanadianWorkPoints = 8;
    else if (spCanExp >= 2) spouseCanadianWorkPoints = 7;
    else if (spCanExp >= 1) spouseCanadianWorkPoints = 5;
  }

  const sectionB_Total = Math.min(40, spouseEducationPoints + spouseLanguagePoints + spouseCanadianWorkPoints);

  const allFirstLangCLB7Plus = fl.listening >= 7 && fl.reading >= 7 && fl.writing >= 7 && fl.speaking >= 7;
  const allFirstLangCLB9Plus = fl.listening >= 9 && fl.reading >= 9 && fl.writing >= 9 && fl.speaking >= 9;
  const isPostSecondary = ['PHD', 'MASTERS', 'TWO_OR_MORE', 'BACHELORS', 'TWO_YEAR_DIPLOMA', 'ONE_YEAR_DIPLOMA'].includes(input.highestEducation);
  const isDegreeOrHigher = ['PHD', 'MASTERS', 'TWO_OR_MORE', 'BACHELORS'].includes(input.highestEducation);

  let educationWithLanguagePoints = 0;
  if (isDegreeOrHigher) {
    if (allFirstLangCLB9Plus) educationWithLanguagePoints = 50;
    else if (allFirstLangCLB7Plus) educationWithLanguagePoints = 25;
  } else if (isPostSecondary) {
    if (allFirstLangCLB9Plus) educationWithLanguagePoints = 25;
    else if (allFirstLangCLB7Plus) educationWithLanguagePoints = 13;
  }

  let educationWithCanadianWorkPoints = 0;
  if (isDegreeOrHigher) {
    if (canExp >= 2) educationWithCanadianWorkPoints = 50;
    else if (canExp >= 1) educationWithCanadianWorkPoints = 25;
  } else if (isPostSecondary) {
    if (canExp >= 2) educationWithCanadianWorkPoints = 25;
    else if (canExp >= 1) educationWithCanadianWorkPoints = 13;
  }

  let foreignWorkWithLanguagePoints = 0;
  const foreignExp = Math.max(0, input.foreignWorkExperienceYears);
  if (foreignExp >= 3) {
    if (allFirstLangCLB9Plus) foreignWorkWithLanguagePoints = 50;
    else if (allFirstLangCLB7Plus) foreignWorkWithLanguagePoints = 25;
  } else if (foreignExp >= 1) {
    if (allFirstLangCLB9Plus) foreignWorkWithLanguagePoints = 25;
    else if (allFirstLangCLB7Plus) foreignWorkWithLanguagePoints = 13;
  }

  let foreignWorkWithCanadianWorkPoints = 0;
  if (foreignExp >= 3) {
    if (canExp >= 2) foreignWorkWithCanadianWorkPoints = 50;
    else if (canExp >= 1) foreignWorkWithCanadianWorkPoints = 25;
  } else if (foreignExp >= 1) {
    if (canExp >= 2) foreignWorkWithCanadianWorkPoints = 25;
    else if (canExp >= 1) foreignWorkWithCanadianWorkPoints = 13;
  }

  let tradesWithLanguagePoints = 0;
  if (input.hasCertificateOfQualificationTrade) {
    if (allFirstLangCLB7Plus) tradesWithLanguagePoints = 50;
    else if (fl.listening >= 5 && fl.reading >= 5 && fl.writing >= 5 && fl.speaking >= 5) tradesWithLanguagePoints = 25;
  }

  const educationSubtotal = Math.min(50, educationWithLanguagePoints + educationWithCanadianWorkPoints);
  const foreignWorkSubtotal = Math.min(50, foreignWorkWithLanguagePoints + foreignWorkWithCanadianWorkPoints);
  const sectionC_Total = Math.min(100, educationSubtotal + foreignWorkSubtotal + tradesWithLanguagePoints);

  let provincialNomination = 0;
  let canadianStudy = 0;
  let frenchAbility = 0;
  let siblingInCanada = 0;

  const add = input.additionalPoints;
  if (add.hasProvincialNominationPNP) provincialNomination = 600;
  if (add.canadianStudyCredentials === 'THREE_YEAR_OR_MORE_OR_MASTERS_PHD') canadianStudy = 30;
  else if (add.canadianStudyCredentials === 'ONE_OR_TWO_YEAR') canadianStudy = 15;
  if (add.frenchProficiencyNCLC7Plus) {
    const englishCLB5Plus = fl.listening >= 5 && fl.reading >= 5 && fl.writing >= 5 && fl.speaking >= 5;
    frenchAbility = englishCLB5Plus ? 50 : 25;
  }
  if (add.siblingInCanadaCitizenOrPR) siblingInCanada = 15;

  const sectionD_Total = Math.min(600, provincialNomination + canadianStudy + frenchAbility + siblingInCanada);
  const totalCRS = Math.min(1270, sectionA_Total + sectionB_Total + sectionC_Total + sectionD_Total);

  let summaryRecommendation = '';
  if (totalCRS >= 505) {
    summaryRecommendation = 'Strong ranking score for Express Entry invitation rounds.';
  } else if (totalCRS >= 460) {
    summaryRecommendation = 'Competitive score, especially for job-category rounds (STEM, healthcare, trades) or French rounds.';
  } else if (totalCRS >= 400) {
    summaryRecommendation = 'You meet basic entry rules if FSW is 67+, but invitation cutoffs are often higher unless you add French, a provincial nomination, or higher language scores.';
  } else {
    summaryRecommendation = 'Your CRS score is low for recent draws. Improving language scores, learning French, or a Provincial Nominee Program can raise it.';
  }

  return {
    totalCRS,
    maxPossibleCRS: 1270,
    sectionA_CoreHumanCapital: {
      total: sectionA_Total,
      maxPossible: maxSectionA,
      agePoints,
      educationPoints,
      firstLanguagePoints,
      secondLanguagePoints,
      canadianWorkPoints,
      labourMarketIntegration: {
        total: lmiTotal,
        maxPossible: maxLMI,
        optionA_CanadianWork,
        optionB_JobOfferWithoutLMIA,
        usedOption,
        wageTierUnconfirmed
      }
    },
    sectionB_SpouseFactors: {
      total: sectionB_Total,
      maxPossible: 40,
      educationPoints: spouseEducationPoints,
      languagePoints: spouseLanguagePoints,
      canadianWorkPoints: spouseCanadianWorkPoints
    },
    sectionC_SkillTransferability: {
      total: sectionC_Total,
      maxPossible: 100,
      educationWithLanguagePoints,
      educationWithCanadianWorkPoints,
      foreignWorkWithLanguagePoints,
      foreignWorkWithCanadianWorkPoints,
      tradesWithLanguagePoints
    },
    sectionD_AdditionalPoints: {
      total: sectionD_Total,
      maxPossible: 600,
      provincialNomination,
      canadianStudy,
      frenchAbility,
      siblingInCanada
    },
    summaryRecommendation
  };
}

/**
 * 3. Germany Chancenkarte (Opportunity Card) - 6/14 points + €13,092 EUR blocked account
 */
export interface GermanyChancenkarteInput {
  hasRecognizedDegreeInGermany: boolean;
  partialRecognitionForeignDegree: boolean;
  isInShortageOccupation: boolean;
  professionalExperienceYears: number;
  germanLanguageLevel: 'C2' | 'C1' | 'B2' | 'B1' | 'A2' | 'A1' | 'NONE';
  englishLanguageLevel: 'C1' | 'B2' | 'B1' | 'NONE';
  age: number;
  previousStayInGermanyMonths: number;
  spouseMeetsChancenkarte: boolean;
  hasBlockedAccountProof: boolean;
}

export function calculateGermanyChancenkarteScore(input: GermanyChancenkarteInput) {
  if (input.hasRecognizedDegreeInGermany) {
    return {
      totalPoints: 14,
      passMark: 6,
      isEligible: input.hasBlockedAccountProof,
      status: 'AUTOMATIC_QUALIFICATION',
      explanation: input.hasBlockedAccountProof
        ? 'Your degree meets Germany’s qualification level and your savings meet the €13,092 EUR blocked account rule.'
        : 'Your degree meets Germany’s qualification level, but you still need €13,092 EUR (€1,091/month) in a blocked account.',
      pointsBreakdown: {
        recognition: 4,
        experience: 3,
        shortage: input.isInShortageOccupation ? 1 : 0,
        language: 3,
        age: 2,
        priorStay: 0,
        spouse: 0
      }
    };
  }

  let recognition = 0;
  if (input.partialRecognitionForeignDegree) recognition = 4;

  const shortage = input.isInShortageOccupation ? 1 : 0;

  let experience = 0;
  if (input.professionalExperienceYears >= 5) experience = 3;
  else if (input.professionalExperienceYears >= 2) experience = 2;

  let language = 0;
  if (['C2', 'C1', 'B2'].includes(input.germanLanguageLevel)) language += 3;
  else if (input.germanLanguageLevel === 'B1') language += 2;
  else if (input.germanLanguageLevel === 'A2') language += 1;

  if (input.englishLanguageLevel === 'C1' && language < 3) {
    language = Math.min(3, language + 1);
  }

  let agePoints = 0;
  if (input.age < 35) agePoints = 2;
  else if (input.age <= 40) agePoints = 1;

  const priorStay = input.previousStayInGermanyMonths >= 6 ? 1 : 0;
  const spouse = input.spouseMeetsChancenkarte ? 1 : 0;

  const totalPoints = recognition + shortage + experience + language + agePoints + priorStay + spouse;
  const isEligible = totalPoints >= 6 && input.hasBlockedAccountProof;

  return {
    totalPoints,
    passMark: 6,
    isEligible,
    status: isEligible ? 'ELIGIBLE_POINTS_ROUTE' : 'INSUFFICIENT_POINTS',
    explanation: isEligible
      ? `You score ${totalPoints}/14 points (pass mark is 6) and have enough funds for the €13,092 EUR blocked account.`
      : `You scored ${totalPoints}/14 points. You need at least 6 points and €13,092 EUR in a blocked account.`,
    pointsBreakdown: {
      recognition,
      experience,
      shortage,
      language,
      age: agePoints,
      priorStay,
      spouse
    }
  };
}

/**
 * 4. UK Skilled Worker Visa - 70 Points + £41,700 GBP Standard Threshold
 */
export interface UKSkilledWorkerInput {
  hasLicensedSponsorOffer: boolean;
  jobAtAppropriateSkillLevel: boolean;
  englishB1Level: boolean;
  salaryMeetsGeneralThreshold: boolean;
  hasStemPhD: boolean;
  isOnImmigrationSalaryList: boolean;
  isNewEntrantUnder26: boolean;
}

export function calculateUKSkilledWorkerScore(
  input: UKSkilledWorkerInput,
  customThresholds?: {
    salaryMin?: number;
    passMark?: number;
    sourceUrl?: string;
    lastVerified?: string;
    isVerified?: boolean;
    verificationStatus?: 'VERIFIED' | 'UNVERIFIED' | 'OUTDATED';
  }
) {
  const mandatoryJobOffer = input.hasLicensedSponsorOffer ? 20 : 0;
  const mandatorySkillLevel = input.jobAtAppropriateSkillLevel ? 20 : 0;
  const mandatoryEnglish = input.englishB1Level ? 10 : 0;
  const mandatoryTotal = mandatoryJobOffer + mandatorySkillLevel + mandatoryEnglish;

  const salaryThreshold = customThresholds?.salaryMin ?? 41700;
  const passMark = customThresholds?.passMark ?? 70;

  let tradeablePoints = 0;
  let tradeableReason = `Standard salary minimum (£${salaryThreshold.toLocaleString()} GBP/year)`;
  if (input.salaryMeetsGeneralThreshold) {
    tradeablePoints = 20;
    tradeableReason = `Salary meets the £${salaryThreshold.toLocaleString()} GBP/year minimum.`;
  } else if (input.isOnImmigrationSalaryList) {
    tradeablePoints = 20;
    tradeableReason = 'Role is on the UK Immigration Salary List.';
  } else if (input.hasStemPhD) {
    tradeablePoints = 20;
    tradeableReason = 'Relevant PhD qualification applies.';
  } else if (input.isNewEntrantUnder26) {
    tradeablePoints = 20;
    tradeableReason = 'New worker under age 26 discount may apply.';
  }

  const totalPoints = mandatoryTotal + tradeablePoints;
  const isEligible = mandatoryTotal === 50 && tradeablePoints >= 20;

  return {
    totalPoints,
    passMark,
    salaryThresholdAmount: salaryThreshold,
    isEligible,
    mandatoryPoints: mandatoryTotal,
    tradeablePoints,
    tradeableReason,
    explanation: isEligible
      ? `Meets the UK ${passMark}-point rule with a licensed job offer paying at least £${salaryThreshold.toLocaleString()} GBP/year.`
      : `Needs a licensed UK job offer first (scored ${totalPoints}/${passMark} points).`,
    sourceCitation: {
      officialDomain: 'gov.uk',
      sourceUrl: customThresholds?.sourceUrl || 'https://www.gov.uk/skilled-worker-visa/your-job',
      lastVerified: customThresholds?.lastVerified || LAST_CHECKED_DATE,
      isVerified: customThresholds?.isVerified ?? true,
      verificationStatus: customThresholds?.verificationStatus ?? 'VERIFIED'
    }
  };
}

/**
 * 5. Australia Subclass 189 - 65 Points Pass Mark
 */
export interface AustraliaPointsInput {
  age: number;
  englishLevel: 'SUPERIOR' | 'PROFICIENT' | 'COMPETENT' | 'NONE';
  overseasExperienceYears: number;
  australianExperienceYears: number;
  highestQualification: 'PHD' | 'BACHELORS_OR_MASTERS' | 'TRADE_OR_DIPLOMA' | 'NONE';
  australianStudyRequirement: boolean;
  specialistSTEMQualification: boolean;
  communityLanguageNAATI: boolean;
  regionalStudy: boolean;
  partnerSkills: 'SKILLED_PARTNER' | 'COMPETENT_ENGLISH_ONLY' | 'SINGLE_APPLICANT' | 'NONE';
  nomination: 'STATE_190' | 'REGIONAL_491' | 'INDEPENDENT_189';
}

export function calculateAustraliaPoints(input: AustraliaPointsInput) {
  let agePoints = 0;
  if (input.age >= 25 && input.age <= 32) agePoints = 30;
  else if (input.age >= 18 && input.age <= 24) agePoints = 25;
  else if (input.age >= 33 && input.age <= 39) agePoints = 25;
  else if (input.age >= 40 && input.age <= 44) agePoints = 15;

  let englishPoints = 0;
  if (input.englishLevel === 'SUPERIOR') englishPoints = 20;
  else if (input.englishLevel === 'PROFICIENT') englishPoints = 10;

  let overseasExp = 0;
  if (input.overseasExperienceYears >= 8) overseasExp = 15;
  else if (input.overseasExperienceYears >= 5) overseasExp = 10;
  else if (input.overseasExperienceYears >= 3) overseasExp = 5;

  let ausExp = 0;
  if (input.australianExperienceYears >= 8) ausExp = 20;
  else if (input.australianExperienceYears >= 5) ausExp = 15;
  else if (input.australianExperienceYears >= 3) ausExp = 10;
  else if (input.australianExperienceYears >= 1) ausExp = 5;

  let qualPoints = 0;
  if (input.highestQualification === 'PHD') qualPoints = 20;
  else if (input.highestQualification === 'BACHELORS_OR_MASTERS') qualPoints = 15;
  else if (input.highestQualification === 'TRADE_OR_DIPLOMA') qualPoints = 10;

  const ausStudy = input.australianStudyRequirement ? 5 : 0;
  const stem = input.specialistSTEMQualification ? 10 : 0;
  const naati = input.communityLanguageNAATI ? 5 : 0;
  const regional = input.regionalStudy ? 5 : 0;

  let partner = 0;
  if (input.partnerSkills === 'SKILLED_PARTNER' || input.partnerSkills === 'SINGLE_APPLICANT') partner = 10;
  else if (input.partnerSkills === 'COMPETENT_ENGLISH_ONLY') partner = 5;

  let nom = 0;
  if (input.nomination === 'REGIONAL_491') nom = 15;
  else if (input.nomination === 'STATE_190') nom = 5;

  const totalPoints =
    agePoints + englishPoints + overseasExp + ausExp + qualPoints + ausStudy + stem + naati + regional + partner + nom;
  const isEligible = totalPoints >= 65 && input.age < 45 && input.englishLevel !== 'NONE';

  return {
    totalPoints,
    passMark: 65,
    isEligible,
    breakdown: {
      age: agePoints,
      english: englishPoints,
      overseasExperience: overseasExp,
      australianExperience: ausExp,
      qualifications: qualPoints,
      australianStudy: ausStudy,
      stemResearch: stem,
      communityLanguage: naati,
      regionalStudy: regional,
      partnerOrSingle: partner,
      nomination: nom
    }
  };
}

/**
 * 6. USA EB-2 National Interest Waiver (NIW)
 */
export interface USAEB2NIWInput {
  hasAdvancedDegree: boolean;
  exceptionalAbilityCriteriaMetCount: number;
  proposedEndeavorSubstantialMerit: boolean;
  proposedEndeavorNationalImportance: boolean;
  wellPositionedToAdvanceEndeavor: boolean;
  onBalanceBeneficialToWaivePERM: boolean;
  yearsProfessionalExperience: number;
}

export function calculateUSAEB2NIWScore(input: USAEB2NIWInput) {
  const prong1 = input.proposedEndeavorSubstantialMerit && input.proposedEndeavorNationalImportance ? 30 : 0;
  const prong2 = input.wellPositionedToAdvanceEndeavor ? 35 : 0;
  const prong3 = input.onBalanceBeneficialToWaivePERM ? 20 : 0;
  const degreeOrAbility = input.hasAdvancedDegree ? 15 : Math.min(15, input.exceptionalAbilityCriteriaMetCount * 5);

  const totalScore = prong1 + prong2 + prong3 + degreeOrAbility;
  const passMark = 75;
  const isEligible =
    (input.hasAdvancedDegree || input.exceptionalAbilityCriteriaMetCount >= 3) &&
    input.proposedEndeavorSubstantialMerit &&
    input.proposedEndeavorNationalImportance &&
    input.wellPositionedToAdvanceEndeavor &&
    input.onBalanceBeneficialToWaivePERM;

  return {
    totalScore,
    passMark,
    isEligible,
    breakdown: {
      dhanasarProng1_SubstantialMerit: prong1,
      dhanasarProng2_WellPositioned: prong2,
      dhanasarProng3_WaiveLaborCert: prong3,
      thresholdDegreeOrAbility: degreeOrAbility
    },
    statutorySummary: isEligible
      ? 'Meets basic degree/experience rules for EB-2 NIW, though USCIS still checks your work impact.'
      : 'You usually need a Master’s/PhD (or a Bachelor’s plus 5 years of experience) and strong proof of impact.'
  };
}

/**
 * 7. Luxembourg EU Blue Card (€65,652 EUR minimum from March 2026)
 */
export interface LuxembourgBlueCardInput {
  hasHigherEducationDiploma: boolean;
  hasQualifyingWorkContract1Year: boolean;
  offeredAnnualSalaryEUR: number;
  isShortageICTOccupation: boolean;
}

export function calculateLuxembourgBlueCardScore(input: LuxembourgBlueCardInput) {
  const THRESHOLD_EUR = 65652;
  const meetsSalary = input.offeredAnnualSalaryEUR >= THRESHOLD_EUR;

  let score = 0;
  if (input.hasHigherEducationDiploma) score += 35;
  if (input.hasQualifyingWorkContract1Year) score += 25;
  if (meetsSalary) score += 40;
  else if (input.offeredAnnualSalaryEUR > 0) {
    score += Math.min(30, Math.round((input.offeredAnnualSalaryEUR / THRESHOLD_EUR) * 40));
  }

  const isEligible = input.hasHigherEducationDiploma && input.hasQualifyingWorkContract1Year && meetsSalary;

  return {
    totalScore: score,
    passMark: 70,
    isEligible,
    salaryThresholdEUR: THRESHOLD_EUR,
    meetsSalary,
    statutorySummary: isEligible
      ? `Meets Luxembourg EU Blue Card salary rule (€${input.offeredAnnualSalaryEUR.toLocaleString()} >= €${THRESHOLD_EUR.toLocaleString()} EUR/year).`
      : `Needs a Luxembourg job contract (6+ months) paying at least €${THRESHOLD_EUR.toLocaleString()} EUR/year.`
  };
}

/**
 * 8. Portugal D8 Digital Nomad Visa (€3,680 EUR/month + €11,040 EUR savings)
 */
export interface PortugalD8Input {
  monthlyRemoteIncomeEUR: number;
  hasRemoteContractOrFreelanceProof: boolean;
  bankSavingsEUR: number;
  hasAccommodationLease1Year: boolean;
}

export function calculatePortugalD8Score(input: PortugalD8Input) {
  const MIN_MONTHLY_INCOME = 3680;
  const MIN_SAVINGS = 11040;
  const incomeMet = input.monthlyRemoteIncomeEUR >= MIN_MONTHLY_INCOME;
  const savingsMet = input.bankSavingsEUR >= MIN_SAVINGS;

  let score = 0;
  if (input.hasRemoteContractOrFreelanceProof) score += 30;
  if (incomeMet) score += 35;
  else if (input.monthlyRemoteIncomeEUR > 0) score += Math.min(25, Math.round((input.monthlyRemoteIncomeEUR / MIN_MONTHLY_INCOME) * 35));
  if (savingsMet) score += 25;
  else if (input.bankSavingsEUR > 0) score += Math.min(15, Math.round((input.bankSavingsEUR / MIN_SAVINGS) * 25));
  if (input.hasAccommodationLease1Year) score += 10;

  const isEligible = input.hasRemoteContractOrFreelanceProof && incomeMet && savingsMet;

  return {
    totalScore: score,
    passMark: 75,
    isEligible,
    incomeThresholdEUR: MIN_MONTHLY_INCOME,
    savingsThresholdEUR: MIN_SAVINGS,
    statutorySummary: isEligible
      ? `Meets remote income (€${MIN_MONTHLY_INCOME}/mo) and savings (€${MIN_SAVINGS.toLocaleString()}) rules.`
      : `Needs €${MIN_MONTHLY_INCOME.toLocaleString()} EUR/month in remote work income plus €${MIN_SAVINGS.toLocaleString()} EUR in savings.`
  };
}

/**
 * 9. Netherlands Kennismigrant (€5,942/mo 30+, €4,357/mo under 30)
 */
export interface NetherlandsKennismigrantInput {
  age: number;
  offeredMonthlySalaryEUR: number;
  hasINDSponsorContract: boolean;
  graduatedTop200UniversityPast3Years?: boolean;
}

export function calculateNetherlandsKennismigrantScore(input: NetherlandsKennismigrantInput) {
  const isUnder30 = input.age < 30;
  const threshold = isUnder30 ? 4357 : 5942;
  const meetsSalary = input.offeredMonthlySalaryEUR >= threshold;

  let score = 0;
  if (input.hasINDSponsorContract) score += 35;
  if (meetsSalary) score += 45;
  else if (input.offeredMonthlySalaryEUR > 0) score += Math.min(35, Math.round((input.offeredMonthlySalaryEUR / threshold) * 45));
  if (input.graduatedTop200UniversityPast3Years) score += 20;

  const isEligible = input.hasINDSponsorContract && meetsSalary;

  return {
    totalScore: score,
    passMark: 70,
    isEligible,
    monthlyThresholdEUR: threshold,
    eligibleFor30PercentRuling: meetsSalary,
    statutorySummary: isEligible
      ? `Meets IND Kennismigrant salary rule (€${threshold.toLocaleString()} EUR/month for age ${input.age}).`
      : `Needs a job offer from an IND-recognized sponsor paying at least €${threshold.toLocaleString()} EUR/month.`
  };
}

/**
 * 10. Ireland Critical Skills Employment Permit (€40,904+ with degree / €68,911+ all roles)
 */
export interface IrelandCSEPInput {
  hasJobOffer2Years: boolean;
  annualSalaryEUR: number;
  isCriticalSkillsOccupation: boolean;
  hasDegree: boolean;
}

export function calculateIrelandCSEPScore(input: IrelandCSEPInput) {
  const threshold = input.hasDegree && input.isCriticalSkillsOccupation ? 40904 : 68911;
  const meetsSalary = input.annualSalaryEUR >= threshold;

  let score = 0;
  if (input.hasJobOffer2Years) score += 30;
  if (input.isCriticalSkillsOccupation) score += 25;
  if (input.hasDegree) score += 15;
  if (meetsSalary) score += 30;
  else if (input.annualSalaryEUR > 0) score += Math.min(20, Math.round((input.annualSalaryEUR / threshold) * 30));

  const isEligible =
    input.hasJobOffer2Years && meetsSalary && (input.isCriticalSkillsOccupation || input.annualSalaryEUR >= 68911);

  return {
    totalScore: score,
    passMark: 70,
    isEligible,
    salaryThresholdEUR: threshold,
    leadsToStamp4PRIn21Months: isEligible,
    statutorySummary: isEligible
      ? `Meets Ireland Critical Skills rules (€${threshold.toLocaleString()}+ EUR/year).`
      : `Needs a 2-year job offer in Ireland paying at least €${threshold.toLocaleString()} EUR/year.`
  };
}

/**
 * 11. UAE 10-Year Golden Visa & 5-Year Green Visa
 */
export interface UAEGoldenVisaInput {
  monthlySalaryAED: number;
  hasBachelorDegreeOrHigher: boolean;
  category: 'EXECUTIVE' | 'SPECIALIST_TALENT_AI' | 'PHD_SCIENTIST' | 'FREELANCER_GREEN_VISA';
  annualFreelanceIncomeAED?: number;
}

export function calculateUAEGoldenVisaScore(input: UAEGoldenVisaInput) {
  let isEligible = false;
  let score = 0;

  if (input.category === 'FREELANCER_GREEN_VISA') {
    const freelanceMet = (input.annualFreelanceIncomeAED || 0) >= 360000 && input.hasBachelorDegreeOrHigher;
    score =
      (freelanceMet ? 60 : Math.min(45, Math.round(((input.annualFreelanceIncomeAED || 0) / 360000) * 60))) +
      (input.hasBachelorDegreeOrHigher ? 40 : 10);
    isEligible = freelanceMet;
  } else {
    const meetsExecutiveSalary = input.monthlySalaryAED >= 30000 && input.hasBachelorDegreeOrHigher;
    score =
      (meetsExecutiveSalary ? 60 : Math.min(45, Math.round((input.monthlySalaryAED / 30000) * 60))) +
      (input.hasBachelorDegreeOrHigher ? 40 : 10);
    isEligible = meetsExecutiveSalary;
  }

  return {
    totalScore: score,
    passMark: 75,
    isEligible,
    visaType: input.category === 'FREELANCER_GREEN_VISA' ? '5-Year Green Visa' : '10-Year Golden Visa',
    statutorySummary: isEligible
      ? `Meets requirements for ${input.category === 'FREELANCER_GREEN_VISA' ? '5-Year Green Visa' : '10-Year Golden Visa'}.`
      : 'Golden Visa executive track needs a AED 30,000/month UAE job contract + Bachelor’s degree; Green Visa needs AED 360,000 2-year freelance earnings.'
  };
}

/**
 * 12. Money You Need to Show Matrix (Official Rules Only)
 */
export const IRCC_POF_TABLE_CAD: Record<number, number> = {
  1: 15263,
  2: 19003,
  3: 23361,
  4: 28367,
  5: 32174,
  6: 36289,
  7: 40404
};
export const IRCC_POF_ADDITIONAL_PER_MEMBER_CAD = 4115;

export function getIRCCRequiredFundsCAD(familySize: number): number {
  const size = Math.max(1, Math.floor(familySize));
  if (size <= 7) return IRCC_POF_TABLE_CAD[size];
  return IRCC_POF_TABLE_CAD[7] + (size - 7) * IRCC_POF_ADDITIONAL_PER_MEMBER_CAD;
}

export interface GlobalPoFThreshold {
  countryCode: TargetCountry;
  countryName: string;
  targetCurrency: string;
  nativeRequiredAmount: number;
  nativeDisplayString: string;
  approxUSDThreshold: number;
  holdingPeriodDays: number;
  statutoryRuleSummary: string;
  officialUrl: string;
}

export function getCountryPoFThreshold(countryCode: string, familySize = 1): GlobalPoFThreshold {
  switch (countryCode) {
    case 'CAN': {
      const requiredCAD = getIRCCRequiredFundsCAD(familySize);
      return {
        countryCode: 'CAN',
        countryName: 'Canada (Express Entry FSW)',
        targetCurrency: 'CAD',
        nativeRequiredAmount: requiredCAD,
        nativeDisplayString: `$${requiredCAD.toLocaleString()} CAD`,
        approxUSDThreshold: Math.round(requiredCAD * 0.74),
        holdingPeriodDays: 180,
        statutoryRuleSummary: `IRCC requires $${requiredCAD.toLocaleString()} CAD in unencumbered savings for ${familySize} person(s), held over 6 months.`,
        officialUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/proof-funds.html'
      };
    }
    case 'DEU':
      return {
        countryCode: 'DEU',
        countryName: 'Germany (Opportunity Card)',
        targetCurrency: 'EUR',
        nativeRequiredAmount: 13092,
        nativeDisplayString: '€13,092 EUR (€1,091/month)',
        approxUSDThreshold: Math.round(13092 * 1.087),
        holdingPeriodDays: 30,
        statutoryRuleSummary: 'Requires €13,092 EUR (€1,091/month) placed in an approved German blocked bank account (Sperrkonto).',
        officialUrl: 'https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card'
      };
    case 'GBR': {
      const gbp = 1270 + (familySize > 1 ? 285 + (familySize > 2 ? 315 + (familySize - 3) * 200 : 0) : 0);
      return {
        countryCode: 'GBR',
        countryName: 'United Kingdom (Skilled Worker)',
        targetCurrency: 'GBP',
        nativeRequiredAmount: gbp,
        nativeDisplayString: `£${gbp.toLocaleString()} GBP`,
        approxUSDThreshold: Math.round(gbp * 1.282),
        holdingPeriodDays: 28,
        statutoryRuleSummary: `Requires £${gbp.toLocaleString()} GBP held for 28 days in a row (unless your UK sponsor employer covers it).`,
        officialUrl: 'https://www.gov.uk/skilled-worker-visa/money-you-need'
      };
    }
    case 'PRT':
      return {
        countryCode: 'PRT',
        countryName: 'Portugal (D8 Digital Nomad)',
        targetCurrency: 'EUR',
        nativeRequiredAmount: 11040,
        nativeDisplayString: '€11,040 EUR savings + €3,680/mo income',
        approxUSDThreshold: Math.round(11040 * 1.087),
        holdingPeriodDays: 90,
        statutoryRuleSummary: 'Requires €11,040 EUR in savings (12x minimum wage) plus €3,680 EUR/month in remote earnings.',
        officialUrl: 'https://vistos.mne.gov.pt/en/national-visas/general-information/type-of-visa'
      };
    case 'LUX':
      return {
        countryCode: 'LUX',
        countryName: 'Luxembourg (EU Blue Card)',
        targetCurrency: 'EUR',
        nativeRequiredAmount: 80,
        nativeDisplayString: '€80 EUR visa fee (no fixed savings rule)',
        approxUSDThreshold: 87,
        holdingPeriodDays: 0,
        statutoryRuleSummary: 'Your €65,652+/year Luxembourg job contract proves your living income. Visa fee is €80 EUR.',
        officialUrl: 'https://guichet.public.lu/en/citoyens/immigration/plus-3-mois/ressortissant-tiers/salarie-hautement-qualifie/carte-bleue-europeenne.html'
      };
    case 'NLD':
      return {
        countryCode: 'NLD',
        countryName: 'Netherlands (Kennismigrant / Zoekjaar)',
        targetCurrency: 'EUR',
        nativeRequiredAmount: 423,
        nativeDisplayString: '€423 EUR fee (€254 for Zoekjaar)',
        approxUSDThreshold: 460,
        holdingPeriodDays: 0,
        statutoryRuleSummary: 'No fixed bank savings amount listed; Kennismigrant requires a sponsor salary of €5,942/mo (30+) or €4,357/mo (<30).',
        officialUrl: 'https://ind.nl/en/residence-permits/work/highly-skilled-migrant'
      };
    case 'IRL':
      return {
        countryCode: 'IRL',
        countryName: 'Ireland (Critical Skills / Stamp 1G)',
        targetCurrency: 'EUR',
        nativeRequiredAmount: 1000,
        nativeDisplayString: '€1,000 EUR permit fee (+ €300 IRP card)',
        approxUSDThreshold: 1413,
        holdingPeriodDays: 0,
        statutoryRuleSummary: 'No fixed bank savings amount listed for CSEP; requires a 2-year job offer paying €40,904+ EUR/year.',
        officialUrl: 'https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/critical-skills-employment-permit/'
      };
    case 'AUS':
      return {
        countryCode: 'AUS',
        countryName: 'Australia (Subclass 189)',
        targetCurrency: 'AUD',
        nativeRequiredAmount: 6135,
        nativeDisplayString: 'AUD $6,135 visa fee (no fixed savings rule)',
        approxUSDThreshold: Math.round(6135 * 0.665),
        holdingPeriodDays: 0,
        statutoryRuleSummary: 'Subclass 189 does not list a fixed savings amount, though the visa application fee starts at AUD $6,135.',
        officialUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested'
      };
    case 'USA':
      return {
        countryCode: 'USA',
        countryName: 'United States (EB-2 NIW)',
        targetCurrency: 'USD',
        nativeRequiredAmount: 1015,
        nativeDisplayString: '$1,015 USD in USCIS fees (no fixed savings rule)',
        approxUSDThreshold: 1015,
        holdingPeriodDays: 0,
        statutoryRuleSummary: 'No fixed bank savings rule. Filing fees are $715 (I-140) + $300 Asylum Program Fee ($2,965 extra if Premium Processing).',
        officialUrl: 'https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-second-preference-eb-2'
      };
    case 'ARE':
      return {
        countryCode: 'ARE',
        countryName: 'United Arab Emirates (Golden / Green Visa)',
        targetCurrency: 'AED',
        nativeRequiredAmount: 3500,
        nativeDisplayString: 'AED 2,800 - 4,000 fees (or AED 360k 2-yr income for Green Visa)',
        approxUSDThreshold: Math.round(3500 * 0.2723),
        holdingPeriodDays: 0,
        statutoryRuleSummary: 'Golden Visa needs an AED 30,000/month UAE job contract; Green Visa needs AED 360,000 2-year freelance income or solvency.',
        officialUrl: 'https://icp.gov.ae/en/services/golden-residency/'
      };
    default:
      return getCountryPoFThreshold('CAN', familySize);
  }
}

/**
 * 13. Simple Bank Statement Check (6-month average and large sudden deposits)
 */
export interface BankTransaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'CREDIT' | 'DEBIT';
  runningBalance: number;
}

export interface BankStatementAnalysisInput {
  accountHolderName: string;
  currency: string;
  closingBalance: number;
  statementStartDate: string;
  statementEndDate: string;
  monthlyBalances: number[];
  transactions: BankTransaction[];
}

export interface BankStatementSimpleReport {
  accountHolderName: string;
  closingBalance: number;
  currency: string;
  sixMonthAverageBalance: number;
  balanceVolatilityRatio: number;
  lumpSumsDetected: Array<{
    transactionId: string;
    date: string;
    description: string;
    amount: number;
    percentageOfBalance: number;
    isOver20PercentThreshold: boolean;
  }>;
  hasExceeded20PercentThreshold: boolean;
  giftDeedChecklistRequired: boolean;
  giftDeedChecklistItems: string[];
  complianceVerdict: 'PASSED_CLEAN' | 'NEEDS_SOURCE_OF_FUNDS_DOCUMENTATION' | 'HIGH_RISK_AIR_DEPOSIT';
  notes: string[];
}

export function analyzeBankStatementBalance(input: BankStatementAnalysisInput): BankStatementSimpleReport {
  const notes: string[] = [];
  const sumBalances = input.monthlyBalances.reduce((acc, val) => acc + val, 0);
  const sixMonthAverageBalance =
    input.monthlyBalances.length > 0 ? Math.round(sumBalances / input.monthlyBalances.length) : input.closingBalance;

  const balanceVolatilityRatio =
    sixMonthAverageBalance > 0 ? Number((input.closingBalance / sixMonthAverageBalance).toFixed(2)) : 1;

  if (balanceVolatilityRatio >= 1.5) {
    notes.push(
      `Your closing balance (${input.closingBalance.toLocaleString()} ${input.currency}) is ${balanceVolatilityRatio}x your 6-month average (${sixMonthAverageBalance.toLocaleString()} ${input.currency}). Visa officers may ask where the new money came from.`
    );
  }

  const lumpSumsDetected: BankStatementSimpleReport['lumpSumsDetected'] = [];
  let hasExceeded20PercentThreshold = false;

  input.transactions.forEach((tx) => {
    if (tx.type === 'CREDIT' && tx.amount > 0 && input.closingBalance > 0) {
      const percentage = (tx.amount / input.closingBalance) * 100;
      if (percentage >= 15) {
        const isOver20 = percentage >= 20;
        if (isOver20) hasExceeded20PercentThreshold = true;
        lumpSumsDetected.push({
          transactionId: tx.id,
          date: tx.date,
          description: tx.description,
          amount: tx.amount,
          percentageOfBalance: Number(percentage.toFixed(1)),
          isOver20PercentThreshold: isOver20
        });
      }
    }
  });

  const giftDeedChecklistRequired = hasExceeded20PercentThreshold;
  const giftDeedChecklistItems: string[] = [];

  if (giftDeedChecklistRequired) {
    notes.push(
      'Large sudden deposit found (over 20% of your balance). Prepare proof showing where this money came from.'
    );
    giftDeedChecklistItems.push('Signed gift letter or deed if the money came from family.');
    giftDeedChecklistItems.push('Sender’s bank statement showing the transfer.');
    giftDeedChecklistItems.push('Proof of relationship (such as a birth or marriage certificate).');
    giftDeedChecklistItems.push('Sale receipt or pay slip if the money came from selling property or work.');
  }

  let complianceVerdict: BankStatementSimpleReport['complianceVerdict'] = 'PASSED_CLEAN';
  if (hasExceeded20PercentThreshold) {
    complianceVerdict = 'NEEDS_SOURCE_OF_FUNDS_DOCUMENTATION';
  } else if (balanceVolatilityRatio >= 2.0 && lumpSumsDetected.length > 0) {
    complianceVerdict = 'HIGH_RISK_AIR_DEPOSIT';
  }

  return {
    accountHolderName: input.accountHolderName,
    closingBalance: input.closingBalance,
    currency: input.currency,
    sixMonthAverageBalance,
    balanceVolatilityRatio,
    lumpSumsDetected,
    hasExceeded20PercentThreshold,
    giftDeedChecklistRequired,
    giftDeedChecklistItems,
    complianceVerdict,
    notes
  };
}

/**
 * 14. Country-Specific Education Evaluation Bodies (All 10 Countries)
 */
export type ECABody =
  | 'WES_CANADA'
  | 'ICAS'
  | 'IQAS'
  | 'CES'
  | 'ICES'
  | 'MCC'
  | 'PEBC'
  | 'ZAB'
  | 'ECCTIS'
  | 'ACS'
  | 'ENGINEERS_AUSTRALIA'
  | 'VETASSESS'
  | 'WES_USA'
  | 'ECE'
  | 'JOSEF_SILNY';

export interface ECAValidationResult {
  targetCountry: string;
  selectedBody: string;
  isDesignatedAndValid: boolean;
  officialBodyName: string;
  statusLabel: 'OFFICIAL_BODY' | 'NOT_ACCEPTED_BODY' | 'WRONG_COUNTRY_BODY';
  validationMessage: string;
  approvedBodiesForTarget: Array<{ id: string; name: string; notes: string }>;
}

export function validateCredentialAssessmentBody(targetCountry: string, bodyCode: string): ECAValidationResult {
  const code = (bodyCode || '').toUpperCase().replace(/[-\s]/g, '_');
  const country = (targetCountry || 'CAN').toUpperCase();

  const CANADA_DESIGNATED: Record<string, string> = {
    WES: 'World Education Services (WES Canada)',
    WES_CANADA: 'World Education Services (WES Canada)',
    ICAS: 'International Credential Assessment Service of Canada (ICAS)',
    IQAS: 'International Qualifications Assessment Service (IQAS - Alberta)',
    CES: 'Comparative Education Service (CES - University of Toronto)',
    ICES: 'International Credential Evaluation Service (ICES - BCIT)',
    MCC: 'Medical Council of Canada (MCC - Physicians)',
    PEBC: 'Pharmacy Examining Board of Canada (PEBC - Pharmacists)'
  };

  const APPROVED_CANADA = [
    { id: 'WES_CANADA', name: 'WES Canada', notes: 'Approved for Express Entry' },
    { id: 'ICAS', name: 'ICAS Canada', notes: 'Approved for Express Entry' },
    { id: 'IQAS', name: 'IQAS (Alberta)', notes: 'Approved for Express Entry' },
    { id: 'CES', name: 'CES (Univ of Toronto)', notes: 'Approved for Express Entry' },
    { id: 'ICES', name: 'ICES (BCIT)', notes: 'Approved for Express Entry' },
    { id: 'MCC', name: 'Medical Council of Canada', notes: 'Required for doctors' },
    { id: 'PEBC', name: 'Pharmacy Examining Board', notes: 'Required for pharmacists' }
  ];

  if (country === 'CAN') {
    const isDesignated = Boolean(CANADA_DESIGNATED[code]);
    return {
      targetCountry: 'CAN',
      selectedBody: code,
      isDesignatedAndValid: isDesignated,
      officialBodyName: isDesignated ? CANADA_DESIGNATED[code] : code,
      statusLabel: isDesignated ? 'OFFICIAL_BODY' : 'NOT_ACCEPTED_BODY',
      validationMessage: isDesignated
        ? `Accepted: ${CANADA_DESIGNATED[code]} is on Canada’s official IRCC list.`
        : `Not accepted for Canada: '${code}' is not on IRCC’s approved list. Use WES Canada, ICAS, IQAS, CES, ICES, MCC, or PEBC.`,
      approvedBodiesForTarget: APPROVED_CANADA
    };
  }

  if (country === 'DEU') {
    const isZAB = code.includes('ZAB') || code.includes('ANABIN') || code.includes('KMK');
    return {
      targetCountry: 'DEU',
      selectedBody: code,
      isDesignatedAndValid: isZAB,
      officialBodyName: isZAB ? 'ZAB / Anabin (Germany)' : code,
      statusLabel: isZAB ? 'OFFICIAL_BODY' : 'NOT_ACCEPTED_BODY',
      validationMessage: isZAB
        ? 'Accepted: ZAB / Anabin matches German degree recognition rules.'
        : `Not accepted for Germany: use ZAB or the Anabin database.`,
      approvedBodiesForTarget: [
        { id: 'ZAB', name: 'ZAB (KMK Germany)', notes: 'Official German degree recognition statement' },
        { id: 'ANABIN', name: 'Anabin Database', notes: 'Official German university lookup' }
      ]
    };
  }

  if (country === 'GBR') {
    const isECCTIS = code.includes('ECCTIS') || code.includes('NARIC');
    return {
      targetCountry: 'GBR',
      selectedBody: code,
      isDesignatedAndValid: isECCTIS,
      officialBodyName: isECCTIS ? 'Ecctis (UK)' : code,
      statusLabel: isECCTIS ? 'OFFICIAL_BODY' : 'NOT_ACCEPTED_BODY',
      validationMessage: isECCTIS
        ? 'Accepted: Ecctis is used by UK Visas and Immigration.'
        : `Not accepted for the UK: use Ecctis for degree and English checks.`,
      approvedBodiesForTarget: [{ id: 'ECCTIS', name: 'Ecctis (UK)', notes: 'Official UK degree check body' }]
    };
  }

  if (country === 'AUS') {
    const isAusAuthority = ['ACS', 'ENGINEERS_AUSTRALIA', 'VETASSESS', 'TRA', 'CPA', 'CAANZ', 'AMC'].some((k) =>
      code.includes(k)
    );
    return {
      targetCountry: 'AUS',
      selectedBody: code,
      isDesignatedAndValid: isAusAuthority,
      officialBodyName: code,
      statusLabel: isAusAuthority ? 'OFFICIAL_BODY' : 'NOT_ACCEPTED_BODY',
      validationMessage: isAusAuthority
        ? 'Accepted: official Australian skills assessment group.'
        : 'Not accepted for Australia: use ACS (IT), Engineers Australia (Engineering), or VETASSESS.',
      approvedBodiesForTarget: [
        { id: 'ACS', name: 'Australian Computer Society', notes: 'For IT jobs' },
        { id: 'ENGINEERS_AUSTRALIA', name: 'Engineers Australia', notes: 'For engineering jobs' },
        { id: 'VETASSESS', name: 'VETASSESS', notes: 'For general professional jobs' }
      ]
    };
  }

  if (country === 'USA') {
    const isNaces = ['WES', 'WES_USA', 'ECE', 'JOSEF_SILNY', 'SPANTRAN', 'IEE'].some((k) => code.includes(k));
    return {
      targetCountry: 'USA',
      selectedBody: code,
      isDesignatedAndValid: isNaces,
      officialBodyName: code,
      statusLabel: isNaces ? 'OFFICIAL_BODY' : 'WRONG_COUNTRY_BODY',
      validationMessage: isNaces
        ? 'Accepted: NACES member evaluation accepted by USCIS.'
        : 'For the US, use a NACES member like WES USA, ECE, or Josef Silny.',
      approvedBodiesForTarget: [
        { id: 'WES_USA', name: 'WES United States', notes: 'NACES member' },
        { id: 'ECE', name: 'ECE', notes: 'NACES member' },
        { id: 'JOSEF_SILNY', name: 'Josef Silny & Associates', notes: 'NACES member' }
      ]
    };
  }

  if (country === 'LUX') {
    const isLux = ['MESR', 'LUXEMBOURG_MINISTRY', 'ENIC_NARIC_LUX'].some((k) => code.includes(k));
    return {
      targetCountry: 'LUX',
      selectedBody: code,
      isDesignatedAndValid: isLux,
      officialBodyName: isLux ? 'MESR Luxembourg' : code,
      statusLabel: isLux ? 'OFFICIAL_BODY' : 'NOT_ACCEPTED_BODY',
      validationMessage: isLux
        ? 'Accepted: Official Luxembourg diploma recognition (MESR).'
        : 'For Luxembourg, diplomas are registered through MESR Luxembourg.',
      approvedBodiesForTarget: [{ id: 'MESR', name: 'MESR Luxembourg', notes: 'Ministry of Higher Education' }]
    };
  }

  if (country === 'PRT') {
    const isPrt = ['DGES', 'PORTUGAL_RECONHECIMENTO', 'ANQEP'].some((k) => code.includes(k));
    return {
      targetCountry: 'PRT',
      selectedBody: code,
      isDesignatedAndValid: isPrt,
      officialBodyName: isPrt ? 'DGES Portugal' : code,
      statusLabel: isPrt ? 'OFFICIAL_BODY' : 'NOT_ACCEPTED_BODY',
      validationMessage: isPrt
        ? 'Accepted: Official Portuguese degree recognition (DGES).'
        : 'For Portugal, use DGES or a Portuguese public university.',
      approvedBodiesForTarget: [{ id: 'DGES', name: 'DGES Portugal', notes: 'Official Portuguese degree recognition' }]
    };
  }

  if (country === 'NLD') {
    const isNld = ['NUFFIC', 'IDW', 'DUO'].some((k) => code.includes(k));
    return {
      targetCountry: 'NLD',
      selectedBody: code,
      isDesignatedAndValid: isNld,
      officialBodyName: isNld ? 'Nuffic / IDW' : code,
      statusLabel: isNld ? 'OFFICIAL_BODY' : 'NOT_ACCEPTED_BODY',
      validationMessage: isNld
        ? 'Accepted: Nuffic / IDW is recognized by IND in the Netherlands.'
        : 'For the Netherlands, use Nuffic / IDW.',
      approvedBodiesForTarget: [{ id: 'NUFFIC', name: 'Nuffic / IDW', notes: 'Official Dutch degree check' }]
    };
  }

  if (country === 'IRL') {
    const isIrl = ['QQI', 'NARIC_IRELAND'].some((k) => code.includes(k));
    return {
      targetCountry: 'IRL',
      selectedBody: code,
      isDesignatedAndValid: isIrl,
      officialBodyName: isIrl ? 'QQI / NARIC Ireland' : code,
      statusLabel: isIrl ? 'OFFICIAL_BODY' : 'NOT_ACCEPTED_BODY',
      validationMessage: isIrl
        ? 'Accepted: QQI / NARIC Ireland compares foreign degrees to Irish levels.'
        : 'For Ireland, use QQI / NARIC Ireland.',
      approvedBodiesForTarget: [{ id: 'QQI', name: 'QQI (NARIC Ireland)', notes: 'Official Irish degree check' }]
    };
  }

  if (country === 'ARE') {
    const isUae = ['MOE', 'MOE_UAE', 'DATAFLOW', 'ICP'].some((k) => code.includes(k));
    return {
      targetCountry: 'ARE',
      selectedBody: code,
      isDesignatedAndValid: isUae,
      officialBodyName: isUae ? 'UAE Ministry of Education' : code,
      statusLabel: isUae ? 'OFFICIAL_BODY' : 'NOT_ACCEPTED_BODY',
      validationMessage: isUae
        ? 'Accepted: UAE Ministry of Education degree attestation / DataFlow.'
        : 'For the UAE, degrees must be attested through UAE Ministry of Education or DataFlow.',
      approvedBodiesForTarget: [
        { id: 'MOE_UAE', name: 'UAE Ministry of Education', notes: 'Official UAE degree attestation' },
        { id: 'DATAFLOW', name: 'DataFlow Group', notes: 'Approved degree check partner' }
      ]
    };
  }

  return {
    targetCountry: country,
    selectedBody: code,
    isDesignatedAndValid: true,
    officialBodyName: code,
    statusLabel: 'OFFICIAL_BODY',
    validationMessage: `Saved '${code}' for ${country}.`,
    approvedBodiesForTarget: []
  };
}

/**
 * 15. SINGLE SOURCE OF TRUTH: Evaluate ALL 13 Routes across ALL 10 Countries
 * strictly from the user's entered profile.
 */
export interface CountryChartSummary {
  countryCode: TargetCountry;
  countryName: string;
  flagEmoji: string;
  bestRouteId: string;
  bestRouteName: string;
  matchLevel: MatchLevel;
  matchLabel: MatchLabel;
  chartRankScore: number; // Used only internally for bar height / ordering; UI shows MatchLabel
  requiresJobOffer: boolean;
  processingTimeMonths: string;
  moneyNeededOfficial: string;
}

const MATCH_RANK_WEIGHT: Record<MatchLevel, number> = {
  STRONG: 300,
  POSSIBLE: 200,
  NEEDS_JOB_OFFER: 100,
  HARD: 0
};

export function evaluateAllRoutesForProfile(
  profile: RelocationProfile,
  basePathways: VisaPathway[],
  cachedThresholds?: Record<string, any> | null
): VisaPathway[] {
  const origin = getOriginCountry(profile.localCurrency || profile.nationality);
  const age = Number(profile.age || 0);
  const exp = Number(profile.yearsExperience || 0);
  const edu = profile.highestEducation || 'HIGH_SCHOOL';
  const langOverall = Number(profile.languageProficiency?.overall || 0);
  const testType = profile.languageProficiency?.testType || 'IELTS';
  const clb = profile.languageProficiency?.clbLevel || estimateCLBFromOverallScore(langOverall, testType);
  const localFunds = Number(profile.proofOfFundsLocal || 0);
  const fundsUSD = convertLocalToUSD(localFunds, origin.currency);
  const hasJobOffer = Boolean(profile.hasJobOffer);
  const familySize = Math.max(1, Number(profile.familyMembersCount || 1));

  const eduText = getEducationLabel(profile.highestEducation);
  const fundsText = `${formatLocalCurrency(localFunds, origin.currency)} (~$${fundsUSD.toLocaleString()} USD)`;
  const jobOfferText = hasJobOffer ? 'with a job offer' : 'without a job offer';
  const userFactsSuffix = 'Based only on the details you entered.';

  const fswEduMap: Record<string, FSWInput['highestEducation']> = {
    PHD: 'PHD',
    MASTERS: 'MASTERS',
    BACHELORS: 'BACHELORS',
    DIPLOMA: 'TWO_YEAR_DIPLOMA',
    HIGH_SCHOOL: 'SECONDARY'
  };

  // Precompute FSW & CRS strictly from entered profile (never invent a Canadian relative!)
  const fswResult = calculateFSWScore(
    {
      age,
      highestEducation: fswEduMap[edu] || 'SECONDARY',
      yearsExperience: exp,
      language: {
        firstLangCLB: {
          listening: clb,
          reading: clb,
          writing: clb,
          speaking: clb
        }
      },
      hasArrangedEmployment: hasJobOffer,
      adaptability: {
        arrangedEmploymentInCanada: hasJobOffer,
        relativeInCanada: false
      }
    },
    cachedThresholds?.CAN
      ? {
          passMark: cachedThresholds.CAN.pointsPassMark,
          sourceUrl: cachedThresholds.CAN.sourceUrl,
          lastVerified: cachedThresholds.CAN.lastVerified,
          isVerified: cachedThresholds.CAN.isVerified,
          verificationStatus: cachedThresholds.CAN.verificationStatus
        }
      : undefined
  );

  const crsResult = calculateCRSScore({
    hasSpouse: familySize > 1,
    age,
    highestEducation: fswEduMap[edu] || 'SECONDARY',
    firstLangCLB: {
      listening: clb,
      reading: clb,
      writing: clb,
      speaking: clb
    },
    canadianWorkExperienceYears: Number(profile.canadianWorkExperienceYears || 0),
    hasHighWageCanadianWorkBonus: Boolean(profile.hasHighWageCanadianWorkBonus),
    foreignWorkExperienceYears: exp,
    jobOfferWageTier: hasJobOffer ? profile.jobOfferWageTier || 'UNCONFIRMED' : 'UNCONFIRMED',
    additionalPoints: {
      siblingInCanadaCitizenOrPR: false
    }
  });

  const evaluated = basePathways.map((route) => {
    const routeCache = cachedThresholds?.byRoute?.[route.id] || cachedThresholds?.[route.countryCode];
    let matchLevel: MatchLevel = 'HARD';
    let matchLabel: MatchLabel = 'Hard to Qualify';
    let plainReason = '';
    let internalRankScore = 20;
    let updatedScoreBreakdown = { ...route.scoreBreakdown };
    let deterministicEligibility = route.deterministicEligibility ? { ...route.deterministicEligibility } : undefined;
    let dynamicMoneyNeededOfficial = route.moneyNeededOfficial;
    let dynamicMinFundsUSD = route.minFundsRequiredUSD;
    const dynamicProcessingTime = routeCache?.processingTime || route.processingTimeMonths;
    const dynamicSourceUrl = routeCache?.sourceUrl || route.officialSourceUrl;
    const dynamicLastChecked = routeCache?.lastVerified || route.lastChecked;

    switch (route.id) {
      case 'pw_can_express_entry': {
        const requiredCAD = routeCache?.livingFundsMin || getIRCCRequiredFundsCAD(familySize);
        const requiredUSD = Math.round(requiredCAD * 0.74);
        dynamicMinFundsUSD = requiredUSD;
        dynamicMoneyNeededOfficial = `$${Number(requiredCAD).toLocaleString()} CAD savings (1 person)`;
        const hasFunds = fundsUSD >= requiredUSD;

        if (fswResult.isEligible && hasFunds) {
          if (crsResult.totalCRS >= 480) {
            matchLevel = 'STRONG';
            matchLabel = 'Strong Match';
            internalRankScore = 92;
            plainReason = `Your details (${age} yrs, ${eduText}, ${exp} yrs work, CLB ${clb}, ${fundsText}) pass the ${fswResult.passMark}-point grid (${fswResult.totalScore}/100), meet the $${requiredCAD.toLocaleString()} CAD savings rule, and give a competitive CRS score of ${crsResult.totalCRS}/1,270. ${userFactsSuffix}`;
          } else {
            matchLevel = 'POSSIBLE';
            matchLabel = 'Possible Match';
            internalRankScore = 72;
            plainReason = `You pass the ${fswResult.passMark}-point grid (${fswResult.totalScore}/100) and meet the $${requiredCAD.toLocaleString()} CAD savings rule with ${fundsText}. However, your separate CRS ranking score (${crsResult.totalCRS}/1,270) may be below recent general draw cutoffs. ${userFactsSuffix}`;
          }
        } else {
          matchLevel = 'HARD';
          matchLabel = 'Hard to Qualify';
          internalRankScore = Math.max(15, Math.min(55, fswResult.totalScore - (hasFunds ? 0 : 15)));
          const gaps: string[] = [];
          if (!fswResult.isEligible) gaps.push(`FSW score is ${fswResult.totalScore}/100 (pass mark is ${fswResult.passMark}, and CLB 7 + 1 yr work are required)`);
          if (!hasFunds) gaps.push(`your entered savings (${fundsText}) are below $${requiredCAD.toLocaleString()} CAD (~$${requiredUSD.toLocaleString()} USD)`);
          plainReason = `With ${age} yrs, ${eduText}, ${exp} yrs work, and CLB ${clb}: ${gaps.join(' and ')}. Your separate CRS score is ${crsResult.totalCRS}/1,270. ${userFactsSuffix}`;
        }

        updatedScoreBreakdown = {
          agePoints: fswResult.factorBreakdown.age.score,
          educationPoints: fswResult.factorBreakdown.education.score,
          experiencePoints: fswResult.factorBreakdown.experience.score,
          languagePoints: fswResult.factorBreakdown.language.score,
          arrangedEmploymentPoints: fswResult.factorBreakdown.arrangedEmployment.score,
          adaptabilityPoints: fswResult.factorBreakdown.adaptability.score,
          fundsPoints: hasFunds ? 10 : 0,
          jobOfferPoints: fswResult.factorBreakdown.arrangedEmployment.score,
          totalScore: fswResult.totalScore,
          maxPossible: 100
        };
        deterministicEligibility = {
          fswScore: {
            totalScore: fswResult.totalScore,
            passMark: fswResult.passMark,
            isEligible: fswResult.isEligible,
            languagePoints: fswResult.factorBreakdown.language.score,
            educationPoints: fswResult.factorBreakdown.education.score,
            experiencePoints: fswResult.factorBreakdown.experience.score,
            agePoints: fswResult.factorBreakdown.age.score,
            arrangedEmploymentPoints: fswResult.factorBreakdown.arrangedEmployment.score,
            adaptabilityPoints: fswResult.factorBreakdown.adaptability.score,
            minimumCLB7Met: fswResult.factorBreakdown.language.minimumCLB7Met,
            rejectionReasons: fswResult.rejectionReasons
          },
          crsScore: {
            totalCRS: crsResult.totalCRS,
            coreHumanCapital: crsResult.sectionA_CoreHumanCapital.total,
            labourMarketIntegration: crsResult.sectionA_CoreHumanCapital.labourMarketIntegration.total,
            spouseFactors: crsResult.sectionB_SpouseFactors.total,
            skillTransferability: crsResult.sectionC_SkillTransferability.total,
            additionalPoints: crsResult.sectionD_AdditionalPoints.total,
            summaryRecommendation: crsResult.summaryRecommendation
          }
        };
        break;
      }

      case 'pw_deu_opportunity_card': {
        const reqEUR = routeCache?.livingFundsMin || 13092;
        const passMarkDe = routeCache?.pointsPassMark || 6;
        const reqUSD = Math.round(reqEUR * 1.087);
        dynamicMinFundsUSD = reqUSD;
        dynamicMoneyNeededOfficial = `€${Number(reqEUR).toLocaleString()} EUR blocked account (€${Math.round(reqEUR / 12).toLocaleString()}/mo)`;
        const hasFunds = fundsUSD >= reqUSD;
        const hasQualification = edu === 'PHD' || edu === 'MASTERS' || edu === 'BACHELORS' || edu === 'DIPLOMA';
        const deCalc = calculateGermanyChancenkarteScore({
          hasRecognizedDegreeInGermany: edu === 'PHD' || edu === 'MASTERS' || edu === 'BACHELORS',
          partialRecognitionForeignDegree: edu === 'DIPLOMA',
          isInShortageOccupation: (profile.nocIscoCode || '').toLowerCase().includes('engineer') || (profile.nocIscoCode || '').toLowerCase().includes('tech'),
          professionalExperienceYears: exp,
          germanLanguageLevel: 'NONE',
          englishLanguageLevel: clb >= 8 ? 'C1' : clb >= 7 ? 'B2' : 'NONE',
          age,
          previousStayInGermanyMonths: 0,
          spouseMeetsChancenkarte: false,
          hasBlockedAccountProof: hasFunds
        });
        const meetsPass = deCalc.isEligible || deCalc.totalPoints >= passMarkDe;

        if (!hasQualification) {
          matchLevel = 'HARD';
          matchLabel = 'Hard to Qualify';
          internalRankScore = 20;
          plainReason = `You entered ${eduText}. Germany’s Opportunity Card needs a university degree or at least 2 years of vocational training, plus €${reqEUR.toLocaleString()} EUR in a blocked account. ${userFactsSuffix}`;
        } else if (hasFunds && meetsPass && clb >= 7) {
          matchLevel = 'STRONG';
          matchLabel = 'Strong Match';
          internalRankScore = 90;
          plainReason = `Your ${eduText}, ${exp} yrs work, age ${age}, and savings (${fundsText}) meet the Opportunity Card points rule (${passMarkDe}/14) and the €${reqEUR.toLocaleString()} EUR blocked account rule without needing a job offer first. ${userFactsSuffix}`;
        } else if (deCalc.totalPoints >= passMarkDe && fundsUSD >= reqUSD * 0.65) {
          matchLevel = 'POSSIBLE';
          matchLabel = 'Possible Match';
          internalRankScore = 66;
          plainReason = `You have ${deCalc.totalPoints}/14 points with ${eduText} and ${exp} yrs work, but ${
            !hasFunds ? `you need €${reqEUR.toLocaleString()} EUR (~$${reqUSD.toLocaleString()} USD) for the blocked account` : 'you need English B2 or German A1 proof'
          }. ${userFactsSuffix}`;
        } else {
          matchLevel = 'HARD';
          matchLabel = 'Hard to Qualify';
          internalRankScore = 30;
          plainReason = `Your entered savings (${fundsText}) are well below the €${reqEUR.toLocaleString()} EUR (~$${reqUSD.toLocaleString()} USD) blocked account needed, or points are below ${passMarkDe}/14. ${userFactsSuffix}`;
        }

        updatedScoreBreakdown = {
          agePoints: deCalc.pointsBreakdown.age,
          educationPoints: deCalc.pointsBreakdown.recognition,
          experiencePoints: deCalc.pointsBreakdown.experience,
          languagePoints: deCalc.pointsBreakdown.language,
          fundsPoints: hasFunds ? 2 : 0,
          jobOfferPoints: 0,
          totalScore: deCalc.totalPoints,
          maxPossible: 14
        };
        deterministicEligibility = {
          chancenkarteScore: {
            totalPoints: deCalc.totalPoints,
            passMark: passMarkDe,
            isEligible: meetsPass,
            explanation: deCalc.explanation
          }
        };
        break;
      }

      case 'pw_gbr_skilled_worker': {
        const ukSalaryMin = routeCache?.annualSalaryMin || 41700;
        const ukFundsGBP = routeCache?.livingFundsMin || 1270;
        dynamicMinFundsUSD = Math.round(ukFundsGBP * 1.282);
        dynamicMoneyNeededOfficial = `£${Number(ukFundsGBP).toLocaleString()} GBP savings + £${Number(ukSalaryMin).toLocaleString()} GBP/yr job offer`;
        const ukCalc = calculateUKSkilledWorkerScore(
          {
            hasLicensedSponsorOffer: hasJobOffer,
            jobAtAppropriateSkillLevel: edu !== 'HIGH_SCHOOL' || exp >= 3,
            englishB1Level: clb >= 5,
            salaryMeetsGeneralThreshold: hasJobOffer,
            hasStemPhD: edu === 'PHD',
            isOnImmigrationSalaryList: false,
            isNewEntrantUnder26: age > 0 && age < 26
          },
          routeCache
        );
        const hasMaintenance = fundsUSD >= dynamicMinFundsUSD;

        if (!hasJobOffer) {
          matchLevel = 'NEEDS_JOB_OFFER';
          matchLabel = 'Needs a job offer first';
          internalRankScore = 48;
          plainReason = `You entered that you are applying ${jobOfferText}. This UK visa strictly requires a confirmed job offer from a licensed UK employer paying at least £${ukSalaryMin.toLocaleString()} GBP/year. Next step: apply to UK sponsor employers. ${userFactsSuffix}`;
        } else if (ukCalc.isEligible && hasMaintenance) {
          matchLevel = 'STRONG';
          matchLabel = 'Strong Match';
          internalRankScore = 88;
          plainReason = `You entered a job offer, English level (${langOverall}), and ${fundsText} meeting the £${ukFundsGBP.toLocaleString()} GBP savings rule. Make sure your UK offer pays at least £${ukSalaryMin.toLocaleString()} GBP/year. ${userFactsSuffix}`;
        } else if (clb >= 5) {
          matchLevel = 'POSSIBLE';
          matchLabel = 'Possible Match';
          internalRankScore = 64;
          plainReason = `You have a job offer, so make sure your contract pays at least £${ukSalaryMin.toLocaleString()} GBP/year and keep £${ukFundsGBP.toLocaleString()} GBP in your bank for 28 days (or have your employer cover it). ${userFactsSuffix}`;
        } else {
          matchLevel = 'HARD';
          matchLabel = 'Hard to Qualify';
          internalRankScore = 28;
          plainReason = `Your entered English score (${langOverall}) is below the required B1 level for a UK Skilled Worker visa. ${userFactsSuffix}`;
        }

        updatedScoreBreakdown = {
          agePoints: 0,
          educationPoints: edu !== 'HIGH_SCHOOL' ? 20 : 0,
          experiencePoints: 0,
          languagePoints: clb >= 5 ? 10 : 0,
          fundsPoints: hasMaintenance ? 10 : 0,
          jobOfferPoints: hasJobOffer ? 20 : 0,
          totalScore: ukCalc.totalPoints,
          maxPossible: 70
        };
        deterministicEligibility = {
          ukSkilledWorkerScore: {
            totalPoints: ukCalc.totalPoints,
            passMark: ukCalc.passMark,
            isEligible: ukCalc.isEligible,
            mandatoryPoints: ukCalc.mandatoryPoints,
            tradeablePoints: ukCalc.tradeablePoints,
            explanation: ukCalc.explanation
          }
        };
        break;
      }

      case 'pw_lux_eu_blue_card': {
        const luxSalaryMin = routeCache?.annualSalaryMin || 65652;
        const hasDegree = edu === 'BACHELORS' || edu === 'MASTERS' || edu === 'PHD';
        dynamicMoneyNeededOfficial = `Job offer paying €${Number(luxSalaryMin).toLocaleString()} EUR/year + €80 visa fee`;
        if (!hasJobOffer) {
          matchLevel = 'NEEDS_JOB_OFFER';
          matchLabel = 'Needs a job offer first';
          internalRankScore = 46;
          plainReason = `You entered that you are applying ${jobOfferText}. Luxembourg’s EU Blue Card requires a signed work contract (6+ months) paying at least €${luxSalaryMin.toLocaleString()} EUR/year. Next step: apply to employers in Luxembourg. ${userFactsSuffix}`;
        } else if (hasDegree || exp >= 5) {
          matchLevel = 'STRONG';
          matchLabel = 'Strong Match';
          internalRankScore = 86;
          plainReason = `With a job offer and ${eduText} (${exp} yrs work), you fit the main profile once your contract pays €${luxSalaryMin.toLocaleString()}+ EUR/year. ${userFactsSuffix}`;
        } else {
          matchLevel = 'HARD';
          matchLabel = 'Hard to Qualify';
          internalRankScore = 30;
          plainReason = `You entered ${eduText} and ${exp} yrs work. Luxembourg’s EU Blue Card generally needs a 3-year university degree (or 5 years high-level IT experience). ${userFactsSuffix}`;
        }
        break;
      }

      case 'pw_nld_kennismigrant': {
        const base30Plus = routeCache?.monthlySalaryMin || 5942;
        const minMonthly = age < 30 ? Math.min(4357, base30Plus) : base30Plus;
        dynamicMoneyNeededOfficial = `IND sponsor salary: €${Number(minMonthly).toLocaleString()} EUR/month (age ${age < 30 ? '<30' : '30+'})`;
        if (!hasJobOffer) {
          matchLevel = 'NEEDS_JOB_OFFER';
          matchLabel = 'Needs a job offer first';
          internalRankScore = 47;
          plainReason = `You entered that you are applying ${jobOfferText}. This Dutch route strictly requires a job offer from an IND-approved sponsor paying at least €${minMonthly.toLocaleString()} EUR/month for age ${age}. Next step: target IND-recognized Dutch companies. ${userFactsSuffix}`;
        } else {
          matchLevel = 'STRONG';
          matchLabel = 'Strong Match';
          internalRankScore = 87;
          plainReason = `You entered a job offer. If your employer is an IND sponsor paying at least €${minMonthly.toLocaleString()} EUR/month (for age ${age}), processing usually takes ${dynamicProcessingTime}. ${userFactsSuffix}`;
        }
        break;
      }

      case 'pw_nld_zoekjaar': {
        const hasPostGrad = edu === 'MASTERS' || edu === 'PHD';
        if (routeCache?.applicationFee) {
          dynamicMoneyNeededOfficial = `Visa fee ${routeCache.applicationFee} (no fixed savings limit listed)`;
        }
        if (hasPostGrad && age <= 38) {
          matchLevel = 'POSSIBLE';
          matchLabel = 'Possible Match';
          internalRankScore = 62;
          plainReason = `You entered ${eduText} and age ${age} (${jobOfferText}). You may qualify without a job offer ONLY if you graduated within the last 3 years from a Dutch university or a top-200 global university. ${userFactsSuffix}`;
        } else {
          matchLevel = 'HARD';
          matchLabel = 'Hard to Qualify';
          internalRankScore = 22;
          plainReason = `You entered ${eduText}. The Orientation Year (Zoekjaar) is strictly for recent graduates (past 3 years) with a Master’s/PhD from a top-200 global university or a Dutch degree. ${userFactsSuffix}`;
        }
        break;
      }

      case 'pw_irl_csep': {
        const irlSalaryMin = routeCache?.annualSalaryMin || 40904;
        const hasDegree = edu === 'BACHELORS' || edu === 'MASTERS' || edu === 'PHD';
        dynamicMoneyNeededOfficial = `Job offer paying €${Number(irlSalaryMin).toLocaleString()} EUR/yr + €1,000 permit fee`;
        if (!hasJobOffer) {
          matchLevel = 'NEEDS_JOB_OFFER';
          matchLabel = 'Needs a job offer first';
          internalRankScore = 45;
          plainReason = `You entered that you are applying ${jobOfferText}. Ireland’s Critical Skills Permit requires a 2-year job offer paying at least €${irlSalaryMin.toLocaleString()} EUR/year (with a matching degree) or €68,911 EUR/year. Next step: apply to Irish employers. ${userFactsSuffix}`;
        } else if (hasDegree) {
          matchLevel = 'STRONG';
          matchLabel = 'Strong Match';
          internalRankScore = 85;
          plainReason = `You entered a job offer and ${eduText}. If your role is on Ireland’s Critical Skills list paying €${irlSalaryMin.toLocaleString()}+ EUR/year for 2+ years, this is a strong route. ${userFactsSuffix}`;
        } else {
          matchLevel = 'POSSIBLE';
          matchLabel = 'Possible Match';
          internalRankScore = 58;
          plainReason = `You entered ${eduText} with a job offer. Without a matching university degree, the job must pay at least €68,911 EUR/year. ${userFactsSuffix}`;
        }
        break;
      }

      case 'pw_irl_stamp1g': {
        matchLevel = 'HARD';
        matchLabel = 'Hard to Qualify';
        internalRankScore = 18;
        plainReason = `Ireland’s Stamp 1G Graduate Scheme is only for students who recently completed a degree inside Ireland. With ${eduText} from outside Ireland, you would need to study in Ireland first. ${userFactsSuffix}`;
        break;
      }

      case 'pw_prt_digital_nomad': {
        const prtSavingsEUR = routeCache?.livingFundsMin || 11040;
        const prtMonthlyEUR = routeCache?.monthlySalaryMin || 3680;
        const minSavingsUSD = Math.round(prtSavingsEUR * 1.087);
        dynamicMinFundsUSD = minSavingsUSD;
        dynamicMoneyNeededOfficial = `€${Number(prtSavingsEUR).toLocaleString()} EUR savings + €${Number(prtMonthlyEUR).toLocaleString()} EUR/mo remote income`;
        const hasSavings = fundsUSD >= minSavingsUSD;
        if (hasSavings && exp >= 2) {
          matchLevel = 'POSSIBLE';
          matchLabel = 'Possible Match';
          internalRankScore = 68;
          plainReason = `Your entered savings (${fundsText}) cover Portugal’s €${prtSavingsEUR.toLocaleString()} EUR savings rule and you have ${exp} yrs experience. You only qualify if you also earn €${prtMonthlyEUR.toLocaleString()}+ EUR/month remotely from outside Portugal. ${userFactsSuffix}`;
        } else {
          matchLevel = 'HARD';
          matchLabel = 'Hard to Qualify';
          internalRankScore = 26;
          plainReason = `Your entered details (${fundsText}, ${exp} yrs work) fall short of Portugal’s D8 savings rule (€${prtSavingsEUR.toLocaleString()} EUR / ~$${minSavingsUSD.toLocaleString()} USD) or steady remote income rule (€${prtMonthlyEUR.toLocaleString()} EUR/month). ${userFactsSuffix}`;
        }
        break;
      }

      case 'pw_aus_subclass_189': {
        const ausPassMark = routeCache?.pointsPassMark || 65;
        const englishLevel = clb >= 9 ? 'SUPERIOR' : clb >= 8 ? 'PROFICIENT' : clb >= 7 ? 'COMPETENT' : 'NONE';
        const ausQual =
          edu === 'PHD'
            ? 'PHD'
            : edu === 'MASTERS' || edu === 'BACHELORS'
            ? 'BACHELORS_OR_MASTERS'
            : edu === 'DIPLOMA'
            ? 'TRADE_OR_DIPLOMA'
            : 'NONE';
        const ausCalc = calculateAustraliaPoints({
          age,
          englishLevel,
          overseasExperienceYears: exp,
          australianExperienceYears: 0,
          highestQualification: ausQual,
          australianStudyRequirement: false,
          specialistSTEMQualification: false,
          communityLanguageNAATI: false,
          regionalStudy: false,
          partnerSkills: familySize > 1 ? 'COMPETENT_ENGLISH_ONLY' : 'SINGLE_APPLICANT',
          nomination: 'INDEPENDENT_189'
        });
        const ausEligible = age < 45 && ausQual !== 'NONE' && englishLevel !== 'NONE' && ausCalc.totalPoints >= ausPassMark;

        if (!ausEligible) {
          matchLevel = 'HARD';
          matchLabel = 'Hard to Qualify';
          internalRankScore = Math.max(15, Math.min(50, ausCalc.totalPoints - 15));
          plainReason = `Based on ${age} yrs, ${eduText}, ${exp} yrs work, and language score ${langOverall}: you score ${ausCalc.totalPoints}/100 points (minimum ${ausPassMark}, age under 45, Competent English, and post-secondary skills assessment required). ${userFactsSuffix}`;
        } else if (ausCalc.totalPoints >= 80) {
          matchLevel = 'STRONG';
          matchLabel = 'Strong Match';
          internalRankScore = 84;
          plainReason = `Your details (${age} yrs, ${eduText}, ${exp} yrs work, high English) score ${ausCalc.totalPoints} points (pass mark ${ausPassMark}), making you competitive once your skills assessment passes. ${userFactsSuffix}`;
        } else {
          matchLevel = 'POSSIBLE';
          matchLabel = 'Possible Match';
          internalRankScore = 65;
          plainReason = `Your details score ${ausCalc.totalPoints} points (meets the ${ausPassMark}-point minimum), though many invitations go to applicants with 80+ points. ${userFactsSuffix}`;
        }

        updatedScoreBreakdown = {
          agePoints: ausCalc.breakdown.age,
          educationPoints: ausCalc.breakdown.qualifications,
          experiencePoints: ausCalc.breakdown.overseasExperience,
          languagePoints: ausCalc.breakdown.english,
          fundsPoints: 0,
          jobOfferPoints: 0,
          totalScore: ausCalc.totalPoints,
          maxPossible: 100
        };
        deterministicEligibility = {
          australiaPointsScore: {
            totalPoints: ausCalc.totalPoints,
            passMark: ausPassMark,
            isEligible: ausEligible
          }
        };
        break;
      }

      case 'pw_usa_eb2_niw': {
        if (routeCache?.applicationFee) {
          dynamicMoneyNeededOfficial = `Filing fees: ${routeCache.applicationFee} (no fixed savings balance)`;
        }
        const meetsAdvancedDegree = edu === 'PHD' || edu === 'MASTERS' || (edu === 'BACHELORS' && exp >= 5);
        if (meetsAdvancedDegree && exp >= 5) {
          matchLevel = 'POSSIBLE';
          matchLabel = 'Possible Match';
          internalRankScore = 70;
          plainReason = `Your ${eduText} and ${exp} yrs work meet the basic EB-2 education rule without needing a job offer. Approval still depends on proving your work brings clear national value to the US. ${userFactsSuffix}`;
        } else if (meetsAdvancedDegree) {
          matchLevel = 'POSSIBLE';
          matchLabel = 'Possible Match';
          internalRankScore = 58;
          plainReason = `Your ${eduText} meets the EB-2 degree rule, though with ${exp} yrs experience you will need strong proof of major impact in your field. ${userFactsSuffix}`;
        } else {
          matchLevel = 'HARD';
          matchLabel = 'Hard to Qualify';
          internalRankScore = 20;
          plainReason = `You entered ${eduText} and ${exp} yrs experience. EB-2 NIW normally requires a Master’s/PhD or a Bachelor’s degree plus 5 years of progressive work experience. ${userFactsSuffix}`;
        }
        break;
      }

      case 'pw_are_golden_visa': {
        const uaeMonthlyMin = routeCache?.monthlySalaryMin || 30000;
        const hasDegree = edu === 'BACHELORS' || edu === 'MASTERS' || edu === 'PHD';
        dynamicMoneyNeededOfficial = `UAE job contract paying AED ${Number(uaeMonthlyMin).toLocaleString()}/month`;
        if (!hasJobOffer) {
          matchLevel = 'NEEDS_JOB_OFFER';
          matchLabel = 'Needs a job offer first';
          internalRankScore = 44;
          plainReason = `You entered that you are applying ${jobOfferText}. The UAE 10-Year Golden Visa employment track requires a valid UAE job contract paying at least AED ${uaeMonthlyMin.toLocaleString()}/month and an attested Bachelor’s degree. ${userFactsSuffix}`;
        } else if (hasDegree) {
          matchLevel = 'STRONG';
          matchLabel = 'Strong Match';
          internalRankScore = 82;
          plainReason = `You entered a job offer and ${eduText}. If your UAE contract pays at least AED ${uaeMonthlyMin.toLocaleString()}/month, you fit the 10-Year Golden Visa rules. ${userFactsSuffix}`;
        } else {
          matchLevel = 'HARD';
          matchLabel = 'Hard to Qualify';
          internalRankScore = 24;
          plainReason = `You entered ${eduText}. The UAE Golden Visa for professionals requires at least an attested Bachelor’s degree. ${userFactsSuffix}`;
        }
        break;
      }

      case 'pw_are_green_visa': {
        const uaeAnnualMin = routeCache?.annualSalaryMin || 180000;
        const uaeTwoYrTotal = uaeAnnualMin * 2;
        const hasQual = edu === 'BACHELORS' || edu === 'MASTERS' || edu === 'PHD' || edu === 'DIPLOMA';
        if (hasQual && exp >= 2 && fundsUSD >= 25000) {
          matchLevel = 'POSSIBLE';
          matchLabel = 'Possible Match';
          internalRankScore = 64;
          plainReason = `With ${eduText}, ${exp} yrs experience, and ${fundsText}, you may apply without a local employer if you hold a UAE freelance permit and prove AED ${uaeTwoYrTotal.toLocaleString()} (~$98,000 USD) in 2-year self-employed earnings or financial solvency. ${userFactsSuffix}`;
        } else {
          matchLevel = 'HARD';
          matchLabel = 'Hard to Qualify';
          internalRankScore = 24;
          plainReason = `The UAE 5-Year Green Visa for freelancers requires a Bachelor’s/specialized diploma plus AED ${uaeTwoYrTotal.toLocaleString()} in 2-year self-employed income or solvency proof (entered: ${eduText}, ${fundsText}). ${userFactsSuffix}`;
        }
        break;
      }

      default:
        break;
    }

    const totalRankWeight = MATCH_RANK_WEIGHT[matchLevel] + internalRankScore;

    return {
      ...route,
      moneyNeededOfficial: dynamicMoneyNeededOfficial,
      minFundsRequiredUSD: dynamicMinFundsUSD,
      processingTimeMonths: dynamicProcessingTime,
      officialSourceUrl: dynamicSourceUrl,
      lastChecked: dynamicLastChecked,
      matchLevel,
      matchLabel,
      plainReason,
      scoreBreakdown: updatedScoreBreakdown,
      deterministicEligibility,
      pathOfLeastResistance: false,
      _rankWeight: totalRankWeight
    };
  });

  // Sort strictly so index 0 is genuinely the top route for THIS profile
  evaluated.sort((a, b) => (b as any)._rankWeight - (a as any)._rankWeight);

  return evaluated.map((item, idx) => {
    const { _rankWeight, ...clean } = item as any;
    return {
      ...clean,
      pathOfLeastResistance: idx === 0
    } as VisaPathway;
  });
}

/**
 * Generates exact 10-country summaries from evaluated 13 routes so the chart,
 * Top Match banner, Best Route card, and Country Explorer always agree 100%.
 */
export function getCountryChartSummaries(evaluatedRoutes: VisaPathway[]): CountryChartSummary[] {
  const byCountry = new Map<TargetCountry, VisaPathway>();
  evaluatedRoutes.forEach((r) => {
    if (!byCountry.has(r.countryCode)) {
      // Since evaluatedRoutes is sorted best-first, first seen is best route for that country
      byCountry.set(r.countryCode, r);
    }
  });

  const list: CountryChartSummary[] = [];
  byCountry.forEach((bestRoute) => {
    const level: MatchLevel = bestRoute.matchLevel || 'HARD';
    const label: MatchLabel = bestRoute.matchLabel || 'Hard to Qualify';
    const barValue =
      level === 'STRONG' ? 90 : level === 'POSSIBLE' ? 65 : level === 'NEEDS_JOB_OFFER' ? 45 : 25;

    list.push({
      countryCode: bestRoute.countryCode,
      countryName: bestRoute.countryName,
      flagEmoji: bestRoute.flagEmoji,
      bestRouteId: bestRoute.id,
      bestRouteName: bestRoute.pathwayName,
      matchLevel: level,
      matchLabel: label,
      chartRankScore: barValue,
      requiresJobOffer: bestRoute.requiresJobOffer,
      processingTimeMonths: bestRoute.processingTimeMonths,
      moneyNeededOfficial: bestRoute.moneyNeededOfficial || `$${bestRoute.minFundsRequiredUSD.toLocaleString()} USD`
    });
  });

  return list;
}

export function getApproxNairaLabel(usdAmount: number): string {
  return formatApproxNGNFromUSD(usdAmount);
}
