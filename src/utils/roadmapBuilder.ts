import {
  DocumentRecord,
  JourneyRouteConfig,
  MatchLabel,
  RelocationProfile,
  TargetCountry,
  VisaPathway
} from '../types';
import {
  INITIAL_GROUNDED_COUNTRY_MAP,
  LAST_CHECKED_DATE
} from '../data/groundedPathwayRepository';
import { buildAll13JourneyRoutes } from '../data/journeyTemplates';
import {
  FX_RATE_AS_OF_DATE,
  ORIGIN_COUNTRIES,
  formatApproxHomeCurrencyFromUSD,
  getOriginCountry
} from '../data/originCountries';
import { OFFICIAL_REGISTERS_BY_COUNTRY } from '../data/officialRegisters';
import { getPairOriginNotes, NO_SPECIAL_PAIR_RULES_MESSAGE } from '../data/pairOriginNotes';
import {
  ProfileCompletenessResult,
  getCountryPoFThreshold,
  getEducationLabel,
  validateProfileCompleteness
} from './immigrationRulesEngine';

export const ROADMAP_PDF_DISCLAIMER =
  'This roadmap is guidance, not legal advice. Only the government decides your visa. Confirm everything on the official website before you pay or apply.';

export interface RoadmapRouteSummary {
  pathwayId: string;
  countryCode: TargetCountry;
  countryName: string;
  pathwayName: string;
  matchLabel: MatchLabel;
  simpleReason: string;
  whatStopsStrongerMatch: string;
  guideStatus: 'FULL_GUIDE' | 'COMING_SOON';
  guideStatusLabel: string;
  processingTimeMonths: string;
  officialSourceUrl: string;
  officialSourceName: string;
  lastChecked: string | null;
}

export interface RoadmapMoneyLineItem {
  label: string;
  categoryTag: 'Fees only' | 'Savings to show' | 'Monthly income to prove';
  officialAmount: string;
  approxHomeAmount: string;
  note: string;
  isConfirmed: boolean;
}

export interface RoadmapMoneyPlan {
  items: RoadmapMoneyLineItem[];
  totalFeesOnlyOfficial: string;
  totalFeesOnlyHomeApprox: string;
  totalSavingsToShowOfficial: string;
  totalSavingsToShowHomeApprox: string;
  monthlyIncomeToProveOfficial: string;
  monthlyIncomeToProveHomeApprox: string;
  rateDate: string;
}

export interface RoadmapChecklistItem {
  id: string;
  title: string;
  whereToGetLocally: string;
  isChecked: boolean;
  statusLabel: string;
}

export interface RoadmapTimelineStage {
  stageLabel: string;
  title: string;
  waitEstimate: string;
  summary: string;
}

export interface RoadmapSourceItem {
  title: string;
  url: string;
  checkedOn: string;
}

export interface PersonalRoadmapData {
  completeness: ProfileCompletenessResult;
  generatedDate: string;
  firstName: string;
  fullName: string;
  originName: string;
  originCode: string;
  originCurrency: string;
  startingPoint: {
    homeCountry: string;
    age: string;
    education: string;
    workExperience: string;
    savings: string;
    language: string;
    jobOffer: string;
  };
  primaryRoute: RoadmapRouteSummary;
  topRoutes: RoadmapRouteSummary[];
  isShorterPreviewForComingSoon: boolean;
  steps: Array<{
    stepNumber: number;
    title: string;
    whatToDo: string[];
    howLongItTakes: string;
    officialCost: string;
    approxHomeCost: string;
    officialUrl: string;
    lastChecked: string | null;
  }>;
  documentChecklist: RoadmapChecklistItem[];
  moneyPlan: RoadmapMoneyPlan;
  timelineStages: RoadmapTimelineStage[];
  mistakesAndScams: string[];
  next3ActionsThisWeek: string[];
  sources: RoadmapSourceItem[];
  disclaimer: string;
}

function getEvaluatorLabelForCountry(countryCode: TargetCountry): string {
  switch (countryCode) {
    case 'CAN':
      return 'WES, ICAS, IQAS, CES, or ICES';
    case 'DEU':
      return 'Anabin or ZAB';
    case 'GBR':
      return 'Ecctis';
    case 'AUS':
      return 'your Australian occupation assessing body (ACS, Engineers Australia, or VETASSESS)';
    case 'NLD':
      return 'Nuffic / IDW';
    case 'USA':
      return 'a NACES evaluator (such as WES USA or ECE)';
    default:
      return `the official evaluator accepted by ${countryCode}`;
  }
}

function extractFirstName(fullName?: string): string {
  const cleaned = (fullName || '').trim();
  if (!cleaned) return 'Applicant';
  const first = cleaned.split(/\s+/)[0];
  return first || 'Applicant';
}

function formatAsciiApproxHomeFromUSD(usdAmount: number, originCode: string): string {
  if (!usdAmount || usdAmount <= 0) return 'Free / $0';
  const origin = getOriginCountry(originCode);
  if (origin.currency === 'USD') {
    return `approx. USD ${Math.round(usdAmount).toLocaleString()}`;
  }
  const approxLocal = Math.round(usdAmount * origin.rateFromUSD);
  return `approx. ${origin.currency} ${approxLocal.toLocaleString()} (rate ${FX_RATE_AS_OF_DATE})`;
}

function formatSavingsDisplayForPdf(profile: RelocationProfile, originCode: string): string {
  const origin = getOriginCountry(originCode);
  const localAmt = Number(profile.proofOfFundsLocal || 0);
  const usdAmt = Number(profile.proofOfFundsUSD || 0);
  return `${origin.currency} ${localAmt.toLocaleString()} (approx. USD ${Math.round(usdAmt).toLocaleString()}, rate ${FX_RATE_AS_OF_DATE})`;
}

function getWhatStopsStrongerMatch(
  route: VisaPathway,
  profile: RelocationProfile
): string {
  const reasons: string[] = [];
  const exp = profile.yearsExperience ?? 0;
  const age = profile.age ?? 0;
  const ielts = profile.languageProficiency?.overall ?? 0;
  const fundsUSD = profile.proofOfFundsUSD ?? 0;
  const hasJobOffer = Boolean(profile.hasJobOffer);
  const edu = profile.highestEducation;

  if (route.requiresJobOffer && !hasJobOffer) {
    reasons.push('You do not have a qualifying job offer from a licensed employer in this country yet.');
  }

  if (route.minFundsRequiredUSD > 0 && fundsUSD < route.minFundsRequiredUSD) {
    const shortUSD = Math.round(route.minFundsRequiredUSD - fundsUSD);
    reasons.push(
      `Your entered savings are about USD ${shortUSD.toLocaleString()} below the ${route.moneyNeededOfficial || `USD ${route.minFundsRequiredUSD.toLocaleString()}`} rule.`
    );
  }

  if (route.id === 'pw_can_express_entry') {
    const fsw = route.deterministicEligibility?.fswScore;
    const crs = route.deterministicEligibility?.crsScore;
    if (fsw && !fsw.isEligible) {
      reasons.push(`Your Federal Skilled Worker score is ${fsw.totalScore}/100 (below the 67 pass mark).`);
    } else if (crs && crs.totalCRS < 500) {
      reasons.push(`Your estimated CRS ranking score is ${crs.totalCRS}/1,200, while general draws often sit higher unless you qualify for a targeted category or Provincial Nomination.`);
    }
  }

  if (route.id === 'pw_deu_opportunity_card') {
    const ck = route.deterministicEligibility?.chancenkarteScore;
    if (ck && !ck.isEligible) {
      reasons.push(`Your estimated points (${ck.totalPoints}/14) are below the 6-point pass mark, or your degree check needs confirmation.`);
    }
  }

  if (route.id === 'pw_aus_subclass_189') {
    const aus = route.deterministicEligibility?.australiaPointsScore;
    if (age >= 45) {
      reasons.push('Subclass 189 requires applicants to be under 45 years old when invited.');
    } else if (aus && aus.totalPoints < 80) {
      reasons.push(`Your estimated score is ${aus.totalPoints} points (65 is minimum, but many invitations require 80+ points).`);
    }
  }

  if (route.id === 'pw_usa_eb2_niw' && edu !== 'PHD' && edu !== 'MASTERS' && !(edu === 'BACHELORS' && exp >= 5)) {
    reasons.push('EB-2 NIW normally requires a Master’s/PhD, or a Bachelor’s degree plus 5 years of progressive work experience.');
  }

  if (ielts > 0 && ielts < 7.0 && !route.requiresJobOffer) {
    reasons.push(`Raising your language test score from ${ielts} toward 7.0+ (or adding French) would increase points.`);
  }

  if (exp < route.minExperienceYears) {
    reasons.push(`This route normally asks for at least ${route.minExperienceYears} years of skilled experience (you entered ${exp} years).`);
  }

  if (reasons.length === 0) {
    return 'You meet the main profile checks based on what you entered. Next factors are your official degree/skills evaluation, police clearance, and live invitation cutoffs.';
  }
  return reasons.join(' ');
}

function buildMoneyPlanForRoute(
  route: VisaPathway,
  originCode: string,
  cachedThresholds?: Record<string, any>
): RoadmapMoneyPlan {
  const groundedCountry = INITIAL_GROUNDED_COUNTRY_MAP[route.countryCode];
  const cachedCountry = cachedThresholds?.byRoute?.[route.id] || cachedThresholds?.[route.countryCode];
  const groundedPathway =
    groundedCountry?.pathways?.find(
      (p) =>
        p.pathwayName.toLowerCase().includes(route.pathwayName.split('(')[0].trim().toLowerCase()) ||
        p.country === route.countryCode
    ) || groundedCountry?.pathways?.[0];

  const items: RoadmapMoneyLineItem[] = [];
  let totalFeesUSD = 0;

  // 1. Visa application fee
  const feeText = cachedCountry?.applicationFee || groundedPathway?.fees?.applicationFee;
  if (feeText) {
    const approxCost = route.estimatedCostUSD > 0 ? route.estimatedCostUSD : 0;
    totalFeesUSD += approxCost;
    items.push({
      label: `${route.countryName} visa application fee`,
      categoryTag: 'Fees only',
      officialAmount: feeText,
      approxHomeAmount:
        approxCost > 0
          ? formatAsciiApproxHomeFromUSD(approxCost, originCode)
          : 'Check official fee calculator',
      note: 'Paid only on the official government portal when you submit your application.',
      isConfirmed: true
    });
  } else {
    items.push({
      label: `${route.countryName} visa application fee`,
      categoryTag: 'Fees only',
      officialAmount: 'Not confirmed yet. Please check the official website',
      approxHomeAmount: 'Not confirmed yet',
      note: `Confirm the current fee on ${route.officialSourceName || 'the official website'}.`,
      isConfirmed: false
    });
  }

  // 2. Health surcharge / biometrics if listed
  if (groundedPathway?.fees?.healthSurcharge) {
    const ukSurchargeUSD = route.countryCode === 'GBR' ? 1310 : 0;
    totalFeesUSD += ukSurchargeUSD;
    items.push({
      label: 'Government health surcharge',
      categoryTag: 'Fees only',
      officialAmount: groundedPathway.fees.healthSurcharge,
      approxHomeAmount:
        ukSurchargeUSD > 0 ? formatAsciiApproxHomeFromUSD(ukSurchargeUSD, originCode) : 'Check official portal',
      note: 'Paid per year of your visa at application time.',
      isConfirmed: true
    });
  }

  if (groundedPathway?.fees?.biometricsFee) {
    items.push({
      label: 'Biometrics / fingerprints & photo fee',
      categoryTag: 'Fees only',
      officialAmount: groundedPathway.fees.biometricsFee,
      approxHomeAmount: 'Approx. local visa center fee',
      note: 'Paid when booking your biometrics appointment.',
      isConfirmed: true
    });
  }

  // 3. Language test + certificate check estimate
  const testPlusCertUSD = 480;
  totalFeesUSD += testPlusCertUSD;
  items.push({
    label: 'Language test & certificate evaluation (estimate)',
    categoryTag: 'Fees only',
    officialAmount: 'Approx. USD 250 test + USD 230 evaluation',
    approxHomeAmount: formatAsciiApproxHomeFromUSD(testPlusCertUSD, originCode),
    note: `Paid directly to the official test center (such as IELTS/PTE) and approved evaluator (${getEvaluatorLabelForCountry(route.countryCode)}).`,
    isConfirmed: true
  });

  // 4. Savings to show
  const pofInfo = getCountryPoFThreshold(route.countryCode, 1);
  const savingsAmountText =
    cachedCountry?.livingFundsMin && cachedCountry?.currency
      ? `${cachedCountry.currency} ${Number(cachedCountry.livingFundsMin).toLocaleString()} (1 person)`
      : groundedPathway?.settlementFundsThreshold?.displayString || pofInfo.nativeDisplayString;
  const savingsUSD = route.minFundsRequiredUSD > 0 ? route.minFundsRequiredUSD : pofInfo.approxUSDThreshold;

  items.push({
    label: 'Personal savings / settlement money',
    categoryTag: 'Savings to show',
    officialAmount: savingsAmountText,
    approxHomeAmount:
      savingsUSD > 0
        ? formatAsciiApproxHomeFromUSD(savingsUSD, originCode)
        : 'No fixed bank balance threshold (check official visa fee)',
    note:
      savingsUSD > 0
        ? 'You keep this money in your own bank account (or blocked account for Germany). Do not pay it to any agent.'
        : 'No fixed bank savings rule published for this route, though you should still budget for travel and first month housing.',
    isConfirmed: true
  });

  // 5. Monthly income / job salary to prove
  const incomeThresh = groundedPathway?.incomeThreshold;
  const monthlyIncomeOfficial = incomeThresh?.displayString
    ? incomeThresh.displayString
    : 'None required for this route';
  const monthlyIncomeUSD =
    incomeThresh?.period === 'MONTHLY'
      ? incomeThresh.amount * 1.09
      : incomeThresh?.period === 'ANNUAL'
      ? (incomeThresh.amount * 1.09) / 12
      : 0;

  items.push({
    label: incomeThresh ? 'Required salary or remote income' : 'Monthly income requirement',
    categoryTag: 'Monthly income to prove',
    officialAmount: monthlyIncomeOfficial,
    approxHomeAmount:
      incomeThresh && monthlyIncomeUSD > 0
        ? `${formatAsciiApproxHomeFromUSD(monthlyIncomeUSD, originCode)} per month`
        : 'Not required for this route',
    note: incomeThresh
      ? incomeThresh.notes || 'Must be shown on a valid signed job contract or bank/tax income records.'
      : 'This route uses points and savings instead of a fixed monthly salary floor.',
    isConfirmed: true
  });

  return {
    items,
    totalFeesOnlyOfficial: totalFeesUSD > 0 ? `Approx. USD ${Math.round(totalFeesUSD).toLocaleString()} total fees` : 'Check official portal',
    totalFeesOnlyHomeApprox:
      totalFeesUSD > 0 ? formatAsciiApproxHomeFromUSD(totalFeesUSD, originCode) : 'Check official portal',
    totalSavingsToShowOfficial: savingsAmountText,
    totalSavingsToShowHomeApprox:
      savingsUSD > 0 ? formatAsciiApproxHomeFromUSD(savingsUSD, originCode) : 'None fixed',
    monthlyIncomeToProveOfficial: monthlyIncomeOfficial,
    monthlyIncomeToProveHomeApprox:
      incomeThresh && monthlyIncomeUSD > 0
        ? `${formatAsciiApproxHomeFromUSD(monthlyIncomeUSD, originCode)} / mo`
        : 'None required',
    rateDate: FX_RATE_AS_OF_DATE
  };
}

export function buildPersonalRoadmap(params: {
  userProfile: RelocationProfile;
  evaluatedPathways: VisaPathway[];
  documents: DocumentRecord[];
  selectedPathwayId?: string;
  cachedThresholds?: Record<string, any>;
}): PersonalRoadmapData {
  const { userProfile, evaluatedPathways, documents, selectedPathwayId, cachedThresholds } = params;
  const completeness = validateProfileCompleteness(userProfile);
  const origin = getOriginCountry(userProfile.nationality || userProfile.localCurrency || 'NGA');
  const allJourneyRoutes: JourneyRouteConfig[] = buildAll13JourneyRoutes(evaluatedPathways);

  const chosenPathway =
    evaluatedPathways.find((p) => p.id === selectedPathwayId) || evaluatedPathways[0];

  const top3Pathways = evaluatedPathways.slice(0, 3);
  const orderedTop = chosenPathway && !top3Pathways.some((p) => p.id === chosenPathway.id)
    ? [chosenPathway, ...top3Pathways.slice(0, 2)]
    : top3Pathways;

  const toRouteSummary = (p: VisaPathway): RoadmapRouteSummary => {
    const journey = allJourneyRoutes.find((j) => j.pathwayId === p.id);
    const guideStatus = journey?.guideStatus || 'COMING_SOON';
    const cachedCountry = cachedThresholds?.byRoute?.[p.id] || cachedThresholds?.[p.countryCode];
    const verifiedDate =
      guideStatus === 'COMING_SOON'
        ? null
        : cachedCountry?.lastVerified || p.lastChecked || LAST_CHECKED_DATE;

    return {
      pathwayId: p.id,
      countryCode: p.countryCode,
      countryName: p.countryName,
      pathwayName: p.pathwayName,
      matchLabel: p.matchLabel || 'Hard to Qualify',
      simpleReason: p.plainReason || 'Checked against official rules using the details you entered.',
      whatStopsStrongerMatch: getWhatStopsStrongerMatch(p, userProfile),
      guideStatus,
      guideStatusLabel:
        guideStatus === 'FULL_GUIDE'
          ? 'Full guide'
          : 'Basic information. Full guide coming soon',
      processingTimeMonths: p.processingTimeMonths,
      officialSourceUrl:
        cachedCountry?.sourceUrl || p.officialSourceUrl || OFFICIAL_REGISTERS_BY_COUNTRY[p.countryCode]?.schoolRegisterUrl || 'https://www.canada.ca',
      officialSourceName: p.officialSourceName || `${p.countryName} official immigration portal`,
      lastChecked: verifiedDate
    };
  };

  const primarySummary = toRouteSummary(chosenPathway);
  const primaryJourney = allJourneyRoutes.find((j) => j.pathwayId === chosenPathway.id);
  const isComingSoon = primarySummary.guideStatus === 'COMING_SOON';

  const rawSteps = (primaryJourney?.steps || []).filter(
    (s) => s.destinationCountry === chosenPathway.countryCode
  );
  const stepsToInclude = isComingSoon ? rawSteps.slice(0, 7) : rawSteps;

  const steps = stepsToInclude.map((st) => {
    const approxCost =
      st.approxCostUSD && st.approxCostUSD > 0
        ? formatAsciiApproxHomeFromUSD(st.approxCostUSD, origin.code)
        : st.howMuchItCostsOfficial.toLowerCase().includes('free')
        ? 'Free'
        : 'Confirm on official website';

    return {
      stepNumber: st.stepNumber,
      title: st.title,
      whatToDo: st.whatToDo,
      howLongItTakes: st.howLongItTakes || 'Not confirmed yet. Please check the official website',
      officialCost:
        st.howMuchItCostsOfficial || 'Not confirmed yet. Please check the official website',
      approxHomeCost: approxCost,
      officialUrl: st.officialUrl || primarySummary.officialSourceUrl,
      lastChecked: isComingSoon ? null : st.checkedDate || LAST_CHECKED_DATE
    };
  });

  // Document checklist combining user's uploaded/checked items + origin local instructions
  const hasChecked = (category: DocumentRecord['category']) =>
    documents.some((d) => d.category === category && d.userChecked);
  const getDocStatusText = (category: DocumentRecord['category']) => {
    const match = documents.find((d) => d.category === category);
    if (!match) return 'Not added yet';
    if (match.status === 'CHECKED_BY_YOU') return 'Checked off by you';
    if (match.status === 'UPLOADED') return 'Uploaded by you';
    return 'Needs info';
  };

  const pairCertNotes = getPairOriginNotes({
    destinationCountry: chosenPathway.countryCode,
    originCountry: origin.code,
    destinationRouteId: chosenPathway.id,
    category: 'certificates'
  });
  const pairPoliceNotes = getPairOriginNotes({
    destinationCountry: chosenPathway.countryCode,
    originCountry: origin.code,
    destinationRouteId: chosenPathway.id,
    category: 'police'
  });
  const pairBankNotes = getPairOriginNotes({
    destinationCountry: chosenPathway.countryCode,
    originCountry: origin.code,
    destinationRouteId: chosenPathway.id,
    category: 'bank'
  });
  const pairLanguageNotes = getPairOriginNotes({
    destinationCountry: chosenPathway.countryCode,
    originCountry: origin.code,
    destinationRouteId: chosenPathway.id,
    category: 'language'
  });

  const documentChecklist: RoadmapChecklistItem[] = [
    {
      id: 'chk_passport',
      title: 'Valid international passport (6+ months validity recommended)',
      whereToGetLocally: `Check expiry in ${origin.name}. Renew early through your national immigration passport office if less than 12 months remain.`,
      isChecked: hasChecked('PASSPORT'),
      statusLabel: getDocStatusText('PASSPORT')
    },
    {
      id: 'chk_certificates',
      title: `Degree certificate, transcripts & ${chosenPathway.countryName} check (${getEvaluatorLabelForCountry(chosenPathway.countryCode)})`,
      whereToGetLocally:
        pairCertNotes.length > 0
          ? `${pairCertNotes[0].text} (${pairCertNotes[0].officialSourceLabel})`
          : `${origin.localDocuments.certificateChecks} Submit through ${getEvaluatorLabelForCountry(chosenPathway.countryCode)}.`,
      isChecked: hasChecked('CREDENTIAL_EVALUATION') || hasChecked('TRANSCRIPT'),
      statusLabel: getDocStatusText('CREDENTIAL_EVALUATION')
    },
    {
      id: 'chk_language',
      title: `Approved language test result (you entered: ${userProfile.languageProficiency?.testType || 'IELTS'} ${userProfile.languageProficiency?.overall || '-'})`,
      whereToGetLocally:
        pairLanguageNotes.length > 0
          ? `${pairLanguageNotes[0].text} Local test centers: ${origin.localTestCenters.join('; ')}.`
          : `Book only through official test centers in ${origin.name}: ${origin.localTestCenters.join('; ')}.`,
      isChecked: Boolean(userProfile.languageProficiency?.overall && userProfile.languageProficiency.overall > 0),
      statusLabel: userProfile.languageProficiency?.overall ? 'Entered in your profile' : 'Needs test score'
    },
    {
      id: 'chk_bank',
      title: 'Official stamped bank statements (3 to 6 months history)',
      whereToGetLocally:
        pairBankNotes.length > 0
          ? `${pairBankNotes[0].text} (${pairBankNotes[0].officialSourceLabel})`
          : origin.localDocuments.bankStatements,
      isChecked: hasChecked('BANK_STATEMENT'),
      statusLabel: getDocStatusText('BANK_STATEMENT')
    },
    {
      id: 'chk_work',
      title: 'Work reference letters & payslips / tax proof',
      whereToGetLocally: `Request signed letters on company letterhead showing exact start/end dates, hours per week, salary, and duties.`,
      isChecked: hasChecked('EMPLOYMENT_LETTER'),
      statusLabel: getDocStatusText('EMPLOYMENT_LETTER')
    },
    {
      id: 'chk_police',
      title: 'Police clearance certificate (and long-form birth certificate)',
      whereToGetLocally:
        pairPoliceNotes.length > 0
          ? `${pairPoliceNotes[0].text} Birth record: ${origin.localDocuments.birthCertificate}`
          : `${origin.localDocuments.policeCertificate} Birth record: ${origin.localDocuments.birthCertificate} ${NO_SPECIAL_PAIR_RULES_MESSAGE}`,
      isChecked: false,
      statusLabel: 'Required before visa application'
    }
  ];

  const moneyPlan = buildMoneyPlanForRoute(chosenPathway, origin.code, cachedThresholds);

  const timelineStages: RoadmapTimelineStage[] = [
    {
      stageLabel: 'Phase 1',
      title: 'Prep & Language Test',
      waitEstimate: '2 - 6 weeks',
      summary: 'Confirm your route, gather passport & work letters, and complete or upgrade your language score.'
    },
    {
      stageLabel: 'Phase 2',
      title: chosenPathway.requiresJobOffer ? 'Licensed Job Offer & Checks' : 'Certificate Evaluation',
      waitEstimate: chosenPathway.requiresJobOffer ? '4 - 16 weeks' : '4 - 12 weeks',
      summary: chosenPathway.requiresJobOffer
        ? 'Apply directly to employers listed on official government sponsor registers.'
        : 'Send sealed transcripts to the official degree/skills body for your target country.'
    },
    {
      stageLabel: 'Phase 3',
      title: 'Apply & Biometrics',
      waitEstimate: '1 - 4 weeks',
      summary: 'Submit forms on the official government portal, pay government fees directly, and give fingerprints/photos.'
    },
    {
      stageLabel: 'Phase 4',
      title: 'Government Processing',
      waitEstimate: chosenPathway.processingTimeMonths || 'Check official website',
      summary: 'Wait for embassy/government review and reply promptly to any official portal messages.'
    },
    {
      stageLabel: 'Phase 5',
      title: 'Decision, Flights & Arrival',
      waitEstimate: '2 - 4 weeks after approval',
      summary: 'Verify visa dates, book travel, carry original papers, and complete local tax/bank registration.'
    }
  ];

  const mistakesAndScams = [
    'Never pay anyone who promises a "guaranteed visa" or says they know an officer inside an embassy. Only the government decides visas.',
    'Never buy a job offer or sponsorship approval. Real employers do not charge candidates for work sponsorship.',
    'Never use borrowed lump-sum deposits or "arranged" bank statements. Embassies verify source of funds and ban fraudulent files for 5 to 10 years.',
    `Always verify schools, employers, and lawyers directly on official ${chosenPathway.countryName} registers before paying tuition or fees.`,
    `Only pay official visa fees inside official ${chosenPathway.countryName} government websites (${primarySummary.officialSourceName} — ${primarySummary.officialSourceUrl}) or official visa application centers.`
  ];

  const next3ActionsThisWeek: string[] = [];
  if (chosenPathway.requiresJobOffer && !userProfile.hasJobOffer) {
    next3ActionsThisWeek.push(
      `1. Open the official ${chosenPathway.countryName} sponsor register (${OFFICIAL_REGISTERS_BY_COUNTRY[chosenPathway.countryCode]?.employerRegisterName || 'official sponsor list'}) and shortlist genuine employers hiring in your field.`
    );
  } else if ((userProfile.languageProficiency?.overall || 0) < 7.0) {
    next3ActionsThisWeek.push(
      `1. Check official test centers in ${origin.name} (${origin.localTestCenters[0]}) and plan to raise your language score toward 7.0+ for stronger points.`
    );
  } else {
    next3ActionsThisWeek.push(
      `1. Open ${primarySummary.officialSourceName} (${primarySummary.officialSourceUrl}) and read the official eligibility page word for word.`
    );
  }

  if ((userProfile.proofOfFundsUSD || 0) < chosenPathway.minFundsRequiredUSD) {
    next3ActionsThisWeek.push(
      `2. Review your Money Plan table in Section 6 and plan steady savings deposits in your personal bank account (avoid sudden unverified lump sums).`
    );
  } else {
    next3ActionsThisWeek.push(
      `2. Contact your university/college registrar to start your ${chosenPathway.countryName} certificate check via ${getEvaluatorLabelForCountry(chosenPathway.countryCode)}.`
    );
  }

  next3ActionsThisWeek.push(
    `3. Open "My Documents" in Reloka and gather your passport, work reference letters, and bank statements so they match Step 3 of your 12-Step Guide.`
  );

  // Deduplicated sources with real checked dates
  const seenUrls = new Set<string>();
  const sources: RoadmapSourceItem[] = [];
  const pushSource = (title: string, url?: string, checkedOn?: string | null) => {
    if (!url || seenUrls.has(url)) return;
    seenUrls.add(url);
    sources.push({
      title,
      url,
      checkedOn: checkedOn || 'Not confirmed yet. Please check the official website'
    });
  };

  orderedTop.forEach((p) => {
    const s = toRouteSummary(p);
    pushSource(`${p.countryName} - ${p.pathwayName}`, s.officialSourceUrl, s.lastChecked);
  });

  const reg = OFFICIAL_REGISTERS_BY_COUNTRY[chosenPathway.countryCode];
  if (reg) {
    pushSource(`${chosenPathway.countryName} Official School List (${reg.schoolRegisterName})`, reg.schoolRegisterUrl, LAST_CHECKED_DATE);
    pushSource(`${chosenPathway.countryName} Official Employer List (${reg.employerRegisterName})`, reg.employerRegisterUrl, LAST_CHECKED_DATE);
    pushSource(`${chosenPathway.countryName} Official Lawyer Register (${reg.lawyerRegisterName})`, reg.lawyerRegisterUrl, LAST_CHECKED_DATE);
  }

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return {
    completeness,
    generatedDate: todayFormatted,
    firstName: extractFirstName(userProfile.fullName),
    fullName: (userProfile.fullName || '').trim() || 'Applicant',
    originName: origin.name,
    originCode: origin.code,
    originCurrency: origin.currency,
    startingPoint: {
      homeCountry: origin.name,
      age: `${userProfile.age} years old`,
      education: getEducationLabel(userProfile.highestEducation),
      workExperience: `${userProfile.yearsExperience} years`,
      savings: formatSavingsDisplayForPdf(userProfile, origin.code),
      language: `${userProfile.languageProficiency?.testType || 'IELTS'} overall ${userProfile.languageProficiency?.overall}`,
      jobOffer: userProfile.hasJobOffer ? 'Yes' : 'No'
    },
    primaryRoute: primarySummary,
    topRoutes: orderedTop.map(toRouteSummary),
    isShorterPreviewForComingSoon: isComingSoon,
    steps,
    documentChecklist,
    moneyPlan,
    timelineStages,
    mistakesAndScams,
    next3ActionsThisWeek,
    sources,
    disclaimer: ROADMAP_PDF_DISCLAIMER
  };
}
