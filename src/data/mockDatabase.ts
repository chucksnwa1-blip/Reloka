import { 
  RelocationProfile, 
  VisaPathway, 
  UniversityInstitution, 
  SponsoringEmployer, 
  ImmigrationExpert, 
  EscrowContract, 
  SettlementGuideItem,
  DocumentRecord
} from '../types';
import { 
  EXPANDED_VISA_PATHWAYS, 
  EXPANDED_UNIVERSITIES, 
  EXPANDED_SPONSORING_EMPLOYERS, 
  EXPANDED_IMMIGRATION_EXPERTS 
} from './expandedDirectoryData';

export const DEFAULT_USER_PROFILE: RelocationProfile = {
  id: 'usr_88291029',
  fullName: 'Amina Abubakar',
  email: 'amina.a@example.com',
  nationality: 'NGN', // Nigeria
  currentCountry: 'NGN',
  age: 29,
  highestEducation: 'MASTERS',
  fieldOfStudy: 'Computer Science & Software Engineering',
  yearsExperience: 5,
  currentOccupation: 'Senior Software Engineer',
  nocIscoCode: 'NOC 21231 - Software Engineers and Designers',
  languageProficiency: {
    testType: 'IELTS',
    listening: 8.5,
    reading: 8.0,
    writing: 7.5,
    speaking: 8.0,
    overall: 8.0,
    clbLevel: 10
  },
  proofOfFundsLocal: 35000000, // 35,000,000 NGN
  localCurrency: 'NGN',
  proofOfFundsUSD: 23500, // ~$23,500 USD
  targetCountries: ['CAN', 'DEU', 'GBR', 'LUX', 'USA', 'AUS', 'PRT', 'NLD', 'IRL', 'ARE'],
  preferredStream: 'WORK_PERMIT',
  familyMembersCount: 1,
  hasJobOffer: false,
  updatedAt: new Date().toISOString()
};

export const INITIAL_VISA_PATHWAYS: VisaPathway[] = EXPANDED_VISA_PATHWAYS;

export const INITIAL_UNIVERSITIES: UniversityInstitution[] = EXPANDED_UNIVERSITIES;

export const INITIAL_SPONSORING_EMPLOYERS: SponsoringEmployer[] = EXPANDED_SPONSORING_EMPLOYERS;

export const INITIAL_IMMIGRATION_EXPERTS: ImmigrationExpert[] = EXPANDED_IMMIGRATION_EXPERTS;

export const INITIAL_ESCROW_CONTRACTS: EscrowContract[] = [
  {
    id: 'esc_9021',
    expertId: 'exp_rcic_sarah',
    expertName: 'Sarah Jenkins, RCIC',
    expertTitle: 'Regulated Canadian Immigration Consultant (R709212)',
    clientName: 'Amina Abubakar',
    serviceTitle: 'Express Entry Profile Audit & Document Verification',
    totalAmountUSD: 650,
    fundedAmountUSD: 650,
    releasedAmountUSD: 250,
    status: 'IN_PROGRESS',
    createdAt: '2026-08-01',
    milestones: [
      {
        id: 'ms_1',
        title: 'Milestone 1: Credential & ECA Audit',
        description: 'Review WES transcript evaluation and verify IELTS score report validity.',
        amountUSD: 250,
        status: 'APPROVED',
        dueDate: '2026-08-05'
      },
      {
        id: 'ms_2',
        title: 'Milestone 2: Employment Reference Letter Compliance',
        description: 'Format employer reference letters against NOC 21231 duty descriptions.',
        amountUSD: 200,
        status: 'FUNDED',
        dueDate: '2026-08-15'
      },
      {
        id: 'ms_3',
        title: 'Milestone 3: Final Submission Check & Profile Lock',
        description: 'Final check before submission to IRCC pool.',
        amountUSD: 200,
        status: 'PENDING',
        dueDate: '2026-08-25'
      }
    ]
  }
];

export const INITIAL_DOCUMENTS: DocumentRecord[] = [
  {
    id: 'doc_1',
    title: 'International Passport Data Page',
    category: 'PASSPORT',
    fileName: 'Amina_Abubakar_Passport_2026.pdf',
    fileSize: '1.4 MB',
    uploadDate: '2026-08-02',
    status: 'VERIFIED',
    verificationScore: 98,
    ocrExtractedData: {
      'Passport Number': 'A09128831',
      'Full Name': 'Amina Abubakar',
      'Nationality': 'Nigerian (NGN)',
      'Date of Birth': '1997-04-12',
      'Expiry Date': '2031-09-15',
      'MRZ Verification': 'VALID (3-Line Standard)'
    },
    validationNotes: ['Passport validity > 6 months required by all embassy portals. Valid until 2031.']
  },
  {
    id: 'doc_2',
    title: 'WES Credential Evaluation Report',
    category: 'CREDENTIAL_EVALUATION',
    fileName: 'WES_ECA_Evaluation_Report.pdf',
    fileSize: '820 KB',
    uploadDate: '2026-08-04',
    status: 'VERIFIED',
    verificationScore: 95,
    ocrExtractedData: {
      'Evaluation Body': 'World Education Services (WES Canada)',
      'Canadian Equivalent': 'Master of Science (4-year Degree + Graduate Diploma)',
      'Institutional Accreditation': 'Verified Recognized Institution'
    },
    validationNotes: ['ECA confirms 4-year Bachelor + Master equivalent in Canada. Yields maximum CRS education points (23).']
  },
  {
    id: 'doc_3',
    title: 'Local Bank Statement (First Bank NGN)',
    category: 'BANK_STATEMENT',
    fileName: 'FirstBank_6Month_Statement.pdf',
    fileSize: '3.1 MB',
    uploadDate: '2026-08-10',
    status: 'VERIFIED',
    verificationScore: 91,
    ocrExtractedData: {
      'Bank Name': 'First Bank Nigeria PLC',
      'Closing Balance': '35,000,000 NGN',
      'USD Equivalent': '$23,500.00 USD',
      'Monthly Average Balance': '32,400,000 NGN',
      'Unusual Lump Sums Detected': 'NO'
    },
    validationNotes: [
      'Exceeds Canada Express Entry 1-person threshold ($10,200 USD / $13,757 CAD).',
      'Exceeds Germany Opportunity Card Blocked Account requirement (€11,904 EUR / ~$12,900 USD).'
    ],
    credentialBody: 'WES'
  }
];

export const SETTLEMENT_GUIDES: SettlementGuideItem[] = [
  {
    id: 'sg_1',
    category: 'BANKING',
    title: 'Cross-Border Bank Account Setup (Pre-Arrival)',
    providerOrStep: 'Wise Multi-Currency / Revolut / RBC International',
    estimatedTime: '2 - 3 business days',
    costUSD: 0,
    description: 'Open a target currency account (EUR, CAD, GBP) prior to departure to deposit relocation funds and receive salary seamlessly.',
    checklist: [
      'Generate proof of address document',
      'Provide verified passport copy and visa approval letter',
      'Activate account and order physical debit card to temporary address'
    ],
    partnerLinks: [
      { name: 'Wise Borderless Account', url: 'https://wise.com' },
      { name: 'Revolut Global Banking', url: 'https://revolut.com' }
    ]
  },
  {
    id: 'sg_2',
    category: 'HOUSING',
    title: 'Temporary & Long-Term Housing Finder',
    providerOrStep: 'Spotahome / Wunderflats (Germany) / Rentals.ca (Canada)',
    estimatedTime: '1 - 2 weeks',
    costUSD: 800,
    description: 'Secure verified short-term accommodation for the first 30 days while scheduling physical viewings for long-term lease registration (Anmeldung in Germany).',
    checklist: [
      'Filter apartments by registration eligibility (Anmeldung allowed in Germany)',
      'Verify landlord credentials and avoid wire transfer scams',
      'Obtain formal landlord confirmation (Wohnungsgeberbestätigung)'
    ],
    partnerLinks: [
      { name: 'Wunderflats Furnished Apartments', url: 'https://wunderflats.com' },
      { name: 'Spotahome Verified Rentals', url: 'https://spotahome.com' }
    ]
  },
  {
    id: 'sg_3',
    category: 'TAX_LEGAL',
    title: 'Tax ID Registration (SIN / Steuer-ID / NIN)',
    providerOrStep: 'Service Canada / Finanzamt Deutschland / HMRC UK',
    estimatedTime: '1 - 5 days post-arrival',
    costUSD: 0,
    description: 'Mandatory government tax identification setup required before your first paycheck or opening local municipal accounts.',
    checklist: [
      'Book appointment at municipal service center (Bürgeramt/Service Canada)',
      'Bring work permit / COPR, passport, and lease agreement',
      'Receive official ID letter for employer payroll submission'
    ],
    partnerLinks: [
      { name: 'Service Canada SIN Online Portal', url: 'https://canada.ca/sin' },
      { name: 'Finanzamt Steuer-ID Guide', url: 'https://bzst.de' }
    ]
  },
  {
    id: 'sg_4',
    category: 'COMMUNITY',
    title: 'Reloka Buddy & Expat Mentorship Network',
    providerOrStep: 'Reloka Local Expat Chapter',
    estimatedTime: 'Immediate access',
    costUSD: 0,
    description: 'Connect with verified migrants from your home country who have successfully settled in your target city for peer advice on local transport, grocery markets, and schools.',
    checklist: [
      'Select city chapter (e.g. Toronto, Munich, London, Luxembourg City)',
      'Join verified WhatsApp/Discord expat group',
      'Schedule 1-on-1 coffee chat with a verified Reloka Ambassador'
    ],
    partnerLinks: [
      { name: 'Reloka Global Expat Network', url: 'https://reloka.io/community' }
    ]
  }
];
