/**
 * Reloka Platform Data Models & Interface Definitions
 */

export type TargetCountry = 'CAN' | 'DEU' | 'GBR' | 'LUX' | 'NLD' | 'IRL' | 'PRT' | 'AUS' | 'USA' | 'ARE';

export type VisaStreamType =
  | 'WORK_PERMIT'
  | 'PERMANENT_RESIDENCY'
  | 'STUDY_PERMIT'
  | 'DIGITAL_NOMAD'
  | 'INVESTOR_BUSINESS'
  | 'OPPORTUNITY_CARD'
  | 'BLUE_CARD';

export type MatchLevel = 'STRONG' | 'POSSIBLE' | 'HARD' | 'NEEDS_JOB_OFFER';

export type MatchLabel =
  | 'Strong Match'
  | 'Possible Match'
  | 'Hard to Qualify'
  | 'Needs a job offer first';

export interface LanguageScores {
  testType: 'IELTS' | 'TOEFL' | 'TEF' | 'PTE' | 'DUOLINGO';
  listening: number;
  reading: number;
  writing: number;
  speaking: number;
  overall: number;
  clbLevel?: number; // Canadian Language Benchmark equivalent
}

export interface RelocationProfile {
  id: string;
  fullName: string;
  email: string;
  nationality: string; // e.g. "NGA", "IND", "BRA", "PHL", "USA"
  currentCountry: string;
  age?: number;
  highestEducation?: 'BACHELORS' | 'MASTERS' | 'PHD' | 'DIPLOMA' | 'HIGH_SCHOOL';
  fieldOfStudy: string;
  yearsExperience?: number;
  currentOccupation: string;
  nocIscoCode: string;
  languageProficiency?: LanguageScores;
  proofOfFundsLocal?: number;
  localCurrency: string;
  proofOfFundsUSD?: number;
  targetCountries: TargetCountry[];
  preferredStream: VisaStreamType;
  familyMembersCount: number;
  hasJobOffer?: boolean;
  jobOfferWageTier?: 'UNCONFIRMED' | 'BELOW_1_3X' | 'TIER_1_3X' | 'TIER_1_5X' | 'TIER_2X';
  canadianWorkExperienceYears?: number;
  hasHighWageCanadianWorkBonus?: boolean;
  updatedAt: string;
}

export interface VisaPathway {
  id: string;
  countryCode: TargetCountry;
  countryName: string;
  flagEmoji: string;
  pathwayName: string;
  streamType: VisaStreamType;
  matchLevel?: MatchLevel;
  matchLabel?: MatchLabel;
  plainReason?: string;
  processingTimeMonths: string;
  estimatedCostUSD: number;
  minFundsRequiredUSD: number;
  moneyNeededOfficial?: string;
  moneyNeededApproxNGN?: string;
  salaryOrPointsSummary?: string;
  officialSourceUrl?: string;
  officialSourceName?: string;
  lastChecked?: string;
  requiresJobOffer: boolean;
  minEducation: string;
  minExperienceYears: number;
  keyRequirements: string[];
  pros: string[];
  cons: string[];
  pathOfLeastResistance: boolean;
  scoreBreakdown: {
    agePoints: number;
    educationPoints: number;
    experiencePoints: number;
    languagePoints: number;
    fundsPoints: number;
    jobOfferPoints: number;
    adaptabilityPoints?: number;
    arrangedEmploymentPoints?: number;
    totalScore: number;
    maxPossible: number;
  };
  deterministicEligibility?: {
    fswScore?: {
      totalScore: number;
      passMark: number;
      isEligible: boolean;
      languagePoints: number; // max 28
      educationPoints: number; // max 25
      experiencePoints: number; // max 15
      agePoints: number; // max 12
      arrangedEmploymentPoints: number; // max 10
      adaptabilityPoints: number; // max 10
      minimumCLB7Met: boolean;
      rejectionReasons: string[];
    };
    crsScore?: {
      totalCRS: number; // max 1270 under 3 Nov 2026 IRCC rules
      coreHumanCapital: number;
      labourMarketIntegration?: number;
      spouseFactors: number;
      skillTransferability: number;
      additionalPoints: number;
      summaryRecommendation: string;
    };
    chancenkarteScore?: {
      totalPoints: number;
      passMark: number;
      isEligible: boolean;
      explanation: string;
    };
    ukSkilledWorkerScore?: {
      totalPoints: number;
      passMark: number;
      isEligible: boolean;
      mandatoryPoints: number;
      tradeablePoints: number;
      explanation: string;
    };
    australiaPointsScore?: {
      totalPoints: number;
      passMark: number;
      isEligible: boolean;
    };
  };
}

export interface EligibilityEvaluationResponse {
  profileId: string;
  overallMatchLabel: MatchLabel;
  topRecommendedPathway: VisaPathway;
  allPathways: VisaPathway[];
  summaryText: string;
  bestRouteReasoning: string;
  criticalGaps: string[];
  actionableStepList: string[];
  disclaimer: string;
}

export interface DocumentRecord {
  id: string;
  title: string;
  category: 'PASSPORT' | 'TRANSCRIPT' | 'BANK_STATEMENT' | 'EMPLOYMENT_LETTER' | 'CREDENTIAL_EVALUATION';
  fileUrl?: string;
  fileName: string;
  fileSize: string;
  uploadDate: string;
  status: 'UPLOADED' | 'CHECKED_BY_YOU' | 'NEEDS_INFO';
  userChecked?: boolean;
  extractedInfo?: Record<string, string>;
  validationNotes?: string[];
  credentialBody?:
    | 'WES_CANADA'
    | 'WES'
    | 'ICAS'
    | 'IQAS'
    | 'CES'
    | 'ICES'
    | 'MCC'
    | 'PEBC'
    | 'ZAB'
    | 'ECCTIS'
    | 'ECE'
    | 'ACS'
    | 'ENGINEERS_AUSTRALIA'
    | 'VETASSESS'
    | 'WES_USA'
    | 'JOSEF_SILNY';
  bankStatementAudit?: {
    sixMonthAverageBalance: number;
    closingBalance: number;
    currency: string;
    volatilityRatio: number;
    lumpSumsDetected: Array<{
      date: string;
      amount: number;
      percentageOfBalance: number;
      isOver20PercentThreshold: boolean;
      description: string;
    }>;
    giftDeedChecklistRequired: boolean;
    giftDeedChecklist: string[];
    complianceVerdict: 'PASSED_CLEAN' | 'NEEDS_SOURCE_OF_FUNDS_DOCUMENTATION' | 'HIGH_RISK_AIR_DEPOSIT';
  };
  ecaValidation?: {
    targetCountry: string;
    bodyName: string;
    isDesignated: boolean;
    statusLabel: 'OFFICIAL_BODY' | 'NOT_ACCEPTED_BODY' | 'WRONG_COUNTRY_BODY';
    message: string;
  };
}

export interface PoFAnalysis {
  localAmount: number;
  localCurrency: string;
  convertedUSD: number;
  convertedTargetCurrency: number;
  targetCurrency: string;
  targetCountry: TargetCountry;
  embassyRequiredThreshold: number;
  isSufficient: boolean;
  surplusDeficitUSD: number;
  recommendedProofDocuments: string[];
  exchangeRateUsed: number;
}

export interface ListingVerificationInfo {
  isVerified: boolean;
  verifiedDate?: string;
  verificationSourceName?: string;
  verificationSourceUrl?: string;
  officialRegisterName?: string;
  officialRegisterUrl?: string;
  registerIdOrNumber?: string;
}

export interface UniversityInstitution {
  id: string;
  name: string;
  country: TargetCountry;
  countryName: string;
  city: string;
  logoUrl?: string;
  rankWorld?: number;
  tuitionFeeRangeUSD: string;
  acceptanceRate?: string;
  postStudyWorkPermitYears: number;
  topPrograms: string[];
  intakeMonths: string[];
  accreditedStatus: boolean;
  officialWebsiteUrl?: string;
  isSampleExample?: boolean;
  verification?: ListingVerificationInfo;
}

export interface SponsoringEmployer {
  id: string;
  companyName: string;
  country: TargetCountry;
  industry: string;
  logoUrl?: string;
  activeVisaRoles?: number;
  sponsorshipTypes: string[];
  featuredJobTitle: string;
  location: string;
  salaryRangeUSD: string;
  eorPartner?: string;
  officialCareersUrl?: string;
  isSampleExample?: boolean;
  verification?: ListingVerificationInfo;
}

export interface ImmigrationExpert {
  id: string;
  name: string;
  title: string;
  licenseNumber: string;
  accreditationBody: string;
  countryFocus: TargetCountry[];
  rating?: number;
  reviewsCount?: number;
  hourlyRateUSD?: number;
  consultationFeeUSD?: number;
  avatarUrl?: string;
  specialties: string[];
  escrowServicesOffered?: string[]; // Coming later
  officialRegisterUrl?: string;
  isSampleExample?: boolean;
  verification?: ListingVerificationInfo;
}

export type GuideCompletenessStatus = 'FULL_GUIDE' | 'COMING_SOON';

export type JourneyDocumentCategory =
  | 'PASSPORT'
  | 'TRANSCRIPT'
  | 'BANK_STATEMENT'
  | 'EMPLOYMENT_LETTER'
  | 'CREDENTIAL_EVALUATION';

export interface JourneyStepCitation {
  label: string;
  url: string;
  sourceName: string;
  checkedDate?: string;
}

export interface JourneyStepContent {
  stepNumber: number; // 1..12
  stepKey: string;
  destinationCountry?: TargetCountry;
  title: string;
  whatItIs: string;
  whyItMatters: string;
  whatToDo: string[];
  whatYouNeed: string[];
  requiredDocCategories: JourneyDocumentCategory[];
  howLongItTakes: string;
  howMuchItCostsOfficial: string;
  approxCostUSD?: number;
  officialLinkLabel: string;
  officialUrl: string;
  checkedDate?: string;
  checkedSourceName?: string;
  sourceCitations?: JourneyStepCitation[];
  isUnconfirmed?: boolean;
  originNoteCategory?: 'police' | 'birth' | 'bank' | 'certificates' | 'language' | 'nationality';
  connectSchools?: boolean;
  connectJobOffers?: boolean;
  connectLawyers?: boolean;
  showScamBox?: boolean;
}

export interface JourneyRouteConfig {
  pathwayId: string;
  countryCode: TargetCountry;
  countryName: string;
  flagEmoji: string;
  routeTitle: string;
  shortTagline: string;
  guideStatus: GuideCompletenessStatus;
  guideStatusLabel: string;
  requiresJobOffer: boolean;
  isStudyLinked?: boolean;
  officialSourceName: string;
  officialUrl: string;
  lastChecked: string;
  steps: JourneyStepContent[];
}

// Coming later: milestone payments / escrow workflow hidden from active UI
export interface EscrowMilestone {
  id: string;
  title: string;
  description: string;
  amountUSD: number;
  status: 'PENDING' | 'FUNDED' | 'DELIVERED' | 'APPROVED' | 'DISPUTED';
  dueDate: string;
  deliverableFileUrl?: string;
}

// Coming later
export interface EscrowContract {
  id: string;
  expertId: string;
  expertName: string;
  expertTitle: string;
  clientName: string;
  serviceTitle: string;
  totalAmountUSD: number;
  fundedAmountUSD: number;
  releasedAmountUSD: number;
  status: 'DRAFT' | 'ESCROW_FUNDED' | 'IN_PROGRESS' | 'COMPLETED' | 'DISPUTED';
  createdAt: string;
  milestones: EscrowMilestone[];
}

export interface SettlementGuideItem {
  id: string;
  category: 'HOUSING' | 'BANKING' | 'TAX_LEGAL' | 'HEALTHCARE' | 'COMMUNITY';
  title: string;
  providerOrStep: string;
  estimatedTime: string;
  costUSD: number;
  description: string;
  checklist: string[];
  partnerLinks: { name: string; url: string }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  suggestedActions?: string[];
}

export interface VisaPolicyNotification {
  id: string;
  countryCode: TargetCountry;
  countryName: string;
  headline: string;
  summary: string;
  changeType: 'CRITICAL_POLICY_UPDATE' | 'PROCESSING_TIME_SHIFT' | 'QUOTA_REVISION' | 'FUNDS_THRESHOLD_CHANGE';
  timestamp: string;
  read: boolean;
  sources?: { title: string; uri: string }[];
}

export type BlogTabKey =
  | 'upskill'
  | 'blue-card'
  | 'housing'
  | 'banking'
  | 'family-school'
  | 'reloka-guide';

export interface BlogPracticalStep {
  stepNumber: number;
  title: string;
  description: string;
  tips?: string;
  actionTag?: string;
}

export interface BlogOfficialLink {
  label: string;
  url: string;
  authority: string;
  description: string;
  isGovernment?: boolean;
}

export interface BlogContentSection {
  heading: string;
  paragraphs: string[];
  callout?: {
    type: 'info' | 'warning' | 'tip' | 'success';
    title: string;
    text: string;
  };
  highlightStats?: { label: string; value: string; subtext: string }[];
}

export interface BlogFaq {
  question: string;
  answer: string;
}

// Coming later
export interface EscrowServiceTier {
  id: string;
  name: string;
  priceUSD: number;
  turnaroundDays: number;
  description: string;
  deliverables: string[];
}

export interface BankPayoutDetails {
  accountHolderName: string;
  bankName: string;
  routingOrIban: string;
  payoutCurrency: string;
}

export interface UniversityApplication {
  id: string;
  userId?: string;
  institutionName: string;
  country: TargetCountry;
  countryName: string;
  city: string;
  contactEmail: string;
  contactPhone?: string;
  representativeName: string;
  representativeRole: string;
  accreditationBody: string;
  licenseOrDliNumber: string;
  globalRankEstimated: number;
  postStudyWorkPermitYears: number;
  tuitionFeeRangeUSD: string;
  acceptanceRate: string;
  featuredDegreePrograms: string[];
  intakeMonths: string[];
  scholarshipsAvailable: boolean;
  scholarshipDetails?: string;
  ieltsRequirement: number;
  verificationDocFileName?: string;
  verificationDocVerified: boolean;
  status: 'PENDING_REVIEW' | 'APPROVED_PUBLISHED' | 'REJECTED';
  adminNotes?: string;
  submittedAt: string;
  approvedAt?: string;
}

export interface EmployerApplication {
  id: string;
  userId?: string;
  companyName: string;
  country: TargetCountry;
  industry: string;
  location: string;
  contactEmail: string;
  representativeName: string;
  representativeRole: string;
  registrationNumber: string;
  sponsorLicenseNumber: string;
  sponsorshipTypes: string[];
  activeVisaRolesCount: number;
  featuredJobTitle: string;
  featuredJobSalaryUSD: string;
  featuredJobRequirements: string[];
  eorPartner: string;
  verificationDocFileName?: string;
  verificationDocVerified: boolean;
  status: 'PENDING_REVIEW' | 'APPROVED_PUBLISHED' | 'REJECTED';
  adminNotes?: string;
  submittedAt: string;
  approvedAt?: string;
}

export interface AttorneyApplication {
  id: string;
  userId?: string;
  fullName: string;
  lawFirm: string;
  email: string;
  phone?: string;
  countryFocus: TargetCountry[];
  barAssociation: string;
  licenseNumber: string;
  yearsInPractice: number;
  insuranceProvider: string;
  insurancePolicyNumber: string;
  insuranceCoverageUSD: number;
  insuranceDocFileName?: string;
  insuranceDocVerified: boolean;
  stripeConnectAccountId?: string;
  stripeConnectStatus: 'NOT_CONNECTED' | 'ONBOARDING_PENDING' | 'VERIFIED_ACTIVE';
  bankPayoutDetails: BankPayoutDetails;
  hourlyRateUSD: number;
  consultationFeeUSD: number;
  specialties: string[];
  serviceTiers: EscrowServiceTier[];
  status: 'PENDING_REVIEW' | 'APPROVED_PUBLISHED' | 'REJECTED';
  adminNotes?: string;
  submittedAt: string;
  approvedAt?: string;
}

export interface BlogPost {
  id: string;
  tabKey: BlogTabKey;
  title: string;
  subtitle: string;
  author: string;
  authorRole: string;
  readTime: string;
  publishDate: string;
  category: string;
  country: 'LUX' | 'GLOBAL';
  heroBadge: string;
  summary: string;
  keyTakeaways: string[];
  practicalSteps: BlogPracticalStep[];
  officialLinks: BlogOfficialLink[];
  contentSections: BlogContentSection[];
  faqs: BlogFaq[];
  interactiveToolType?: 'upskill-calculator' | 'blue-card-checker' | 'housing-checklist' | 'tax-estimator' | 'csa-calculator' | 'reloka-tour';
}

export interface SummaryResult {
  title: string;
  executiveSummary: string;
  keyTakeaways: string[];
  actionableInsights: string[];
  riskAlerts?: string[];
  affectedCategoriesOrVisas?: string[];
  sourceCitations?: Array<{ title: string; uri?: string }>;
  synthesizedAt: string;
}

export type AiSummaryResult = SummaryResult;

export interface AiSummaryRequestPayload {
  type: 'NEWS_ARTICLE' | 'NEWS_SEARCH_RESULTS' | 'DIRECTORY_SEARCH_RESULTS' | 'PATHWAY_SEARCH_RESULTS' | 'CUSTOM_SEARCH' | 'ALL_NEWS';
  query?: string;
  countryCode?: string;
  countryName?: string;
  category?: string;
  items?: any[];
  item?: any;
  customContext?: Record<string, any>;
}
