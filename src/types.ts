/**
 * Reloka Platform Data Models & Interface Definitions
 */

export type TargetCountry = 'CAN' | 'DEU' | 'GBR' | 'LUX' | 'USA' | 'PRT' | 'AUS' | 'NLD' | 'IRL' | 'ARE';

export type VisaStreamType = 
  | 'WORK_PERMIT'
  | 'PERMANENT_RESIDENCY'
  | 'STUDY_PERMIT'
  | 'DIGITAL_NOMAD'
  | 'INVESTOR_BUSINESS'
  | 'OPPORTUNITY_CARD'
  | 'BLUE_CARD';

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
  nationality: string; // e.g. "NGN", "IND", "BRL", "PHL", "USA"
  currentCountry: string;
  age: number;
  highestEducation: 'BACHELORS' | 'MASTERS' | 'PHD' | 'DIPLOMA' | 'HIGH_SCHOOL';
  fieldOfStudy: string;
  yearsExperience: number;
  currentOccupation: string;
  nocIscoCode: string; // e.g. "NOC 21231 - Software Engineers"
  languageProficiency: LanguageScores;
  proofOfFundsLocal: number;
  localCurrency: string; // "NGN", "INR", "BRL", "PHP", "EUR", "USD"
  proofOfFundsUSD: number;
  targetCountries: TargetCountry[];
  preferredStream: VisaStreamType;
  familyMembersCount: number;
  hasJobOffer: boolean;
  updatedAt: string;
}

export interface VisaPathway {
  id: string;
  countryCode: TargetCountry;
  countryName: string;
  flagEmoji: string;
  pathwayName: string;
  streamType: VisaStreamType;
  feasibilityScore: number; // 0-100%
  processingTimeMonths: string;
  estimatedCostUSD: number;
  minFundsRequiredUSD: number;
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
    totalScore: number;
    maxPossible: number;
  };
}

export interface EligibilityEvaluationResponse {
  profileId: string;
  overallFeasibilityScore: number;
  topRecommendedPathway: VisaPathway;
  allPathways: VisaPathway[];
  aiAnalysisSummary: string;
  pathOfLeastResistanceReasoning: string;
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
  status: 'PENDING' | 'VERIFIED' | 'NEEDS_REVISION' | 'EXPIRED';
  verificationScore: number; // 0-100%
  ocrExtractedData?: Record<string, string>;
  validationNotes?: string[];
  credentialBody?: 'WES' | 'IQAS' | 'ZAB' | 'ECE' | 'ICAS';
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

export interface UniversityInstitution {
  id: string;
  name: string;
  country: TargetCountry;
  countryName: string;
  city: string;
  logoUrl?: string;
  rankWorld: number;
  tuitionFeeRangeUSD: string;
  acceptanceRate: string;
  postStudyWorkPermitYears: number;
  topPrograms: string[];
  intakeMonths: string[];
  accreditedStatus: boolean;
}

export interface SponsoringEmployer {
  id: string;
  companyName: string;
  country: TargetCountry;
  industry: string;
  logoUrl?: string;
  activeVisaRoles: number;
  sponsorshipTypes: string[]; // e.g. "Skilled Worker", "LMIA Pre-Approved", "EU Blue Card"
  featuredJobTitle: string;
  location: string;
  salaryRangeUSD: string;
  eorPartner: string;
}

export interface ImmigrationExpert {
  id: string;
  name: string;
  title: string; // e.g. "Regulated Canadian Immigration Consultant (RCIC)", "OISC L3 Advisor"
  licenseNumber: string;
  accreditationBody: string; // e.g. "CICC", "OISC UK", "Law Society of Ontario"
  countryFocus: TargetCountry[];
  rating: number;
  reviewsCount: number;
  hourlyRateUSD: number;
  consultationFeeUSD: number;
  avatarUrl?: string;
  specialties: string[];
  escrowServicesOffered: string[];
}

export interface EscrowMilestone {
  id: string;
  title: string;
  description: string;
  amountUSD: number;
  status: 'PENDING' | 'FUNDED' | 'DELIVERED' | 'APPROVED' | 'DISPUTED';
  dueDate: string;
  deliverableFileUrl?: string;
}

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
  accreditationBody: string; // e.g. "UKVI Student Sponsor (HTS)", "Designated Learning Institution (DLI Canada)", "Anabin / ZAB (Germany)", "Ministry of Higher Education (Luxembourg)", "SEVP / US Dept of Ed", "TEQSA (Australia)"
  licenseOrDliNumber: string; // e.g. "DLI O193958992", "UKVI-HTS-92810", "Anabin H+ Certified"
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
  registrationNumber: string; // e.g. "Companies House #09128392", "Handelsregister HRB 91823", "Canada Corp #892812", "RCS Luxembourg B18293"
  sponsorLicenseNumber: string; // e.g. "UKVI Worker Sponsor A-Rating", "LMIA Pre-Approval Letter", "BA Bundesagentur für Arbeit Pre-Check"
  sponsorshipTypes: string[]; // e.g. "Skilled Worker Visa (CoS)", "LMIA Relocation", "EU Blue Card", "Opportunity Card Conversion"
  activeVisaRolesCount: number;
  featuredJobTitle: string;
  featuredJobSalaryUSD: string;
  featuredJobRequirements: string[];
  eorPartner: string; // e.g. "Direct Sponsor", "Deel EOR", "Remote.com", "OysterHR", "Papaya Global"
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
  barAssociation: string; // e.g. "SRA ID (UK)", "RAK Berlin / DAV (Germany)", "Law Society of Ontario (LSO)", "OMARA MARN (Australia)", "State Bar (USA)", "Ordem dos Advogados (Portugal)", "Barreau de Luxembourg"
  licenseNumber: string;
  yearsInPractice: number;
  insuranceProvider: string; // e.g. "LawPRO", "Travelers", "Hiscox", "HDI Global", "Aon"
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

export interface AiSummaryResult {
  title: string;
  executiveSummary: string;
  keyTakeaways: string[];
  actionableInsights: string[];
  riskAlerts?: string[];
  affectedCategoriesOrVisas?: string[];
  sourceCitations?: Array<{ title: string; uri?: string }>;
  synthesizedAt: string;
  modelUsed?: string;
}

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

