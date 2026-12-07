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
  nationality: 'NGA',
  currentCountry: 'NGA',
  age: 29,
  highestEducation: 'MASTERS',
  fieldOfStudy: 'Computer Science & Software Engineering',
  yearsExperience: 5,
  currentOccupation: 'Senior Software Engineer',
  nocIscoCode: 'Software Engineer',
  languageProficiency: {
    testType: 'IELTS',
    listening: 8.5,
    reading: 8.0,
    writing: 7.5,
    speaking: 8.0,
    overall: 8.0,
    clbLevel: 10
  },
  proofOfFundsLocal: 35000000,
  localCurrency: 'NGN',
  proofOfFundsUSD: 23443,
  targetCountries: ['CAN', 'DEU', 'GBR', 'LUX', 'NLD', 'IRL', 'PRT', 'AUS', 'USA', 'ARE'],
  preferredStream: 'WORK_PERMIT',
  familyMembersCount: 1,
  hasJobOffer: false,
  updatedAt: '2026-12-07T00:00:00Z'
};

export const INITIAL_VISA_PATHWAYS: VisaPathway[] = EXPANDED_VISA_PATHWAYS;

export const INITIAL_UNIVERSITIES: UniversityInstitution[] = EXPANDED_UNIVERSITIES;

export const INITIAL_SPONSORING_EMPLOYERS: SponsoringEmployer[] = EXPANDED_SPONSORING_EMPLOYERS;

export const INITIAL_IMMIGRATION_EXPERTS: ImmigrationExpert[] = EXPANDED_IMMIGRATION_EXPERTS;

// Hidden / coming soon: no fake active contracts
export const INITIAL_ESCROW_CONTRACTS: EscrowContract[] = [];

export const INITIAL_DOCUMENTS: DocumentRecord[] = [
  {
    id: 'doc_1',
    title: 'International Passport Data Page (Sample)',
    category: 'PASSPORT',
    fileName: 'Sample_Passport.pdf',
    fileSize: '1.4 MB',
    uploadDate: '2026-12-01',
    status: 'CHECKED_BY_YOU',
    userChecked: true,
    extractedInfo: {
      Note: 'Sample checklist item. Upload your own file to track it here.'
    },
    validationNotes: ['Check that your passport has at least 6 months left before expiry.']
  },
  {
    id: 'doc_2',
    title: 'Education Evaluation Report (WES / ZAB / Ecctis)',
    category: 'CREDENTIAL_EVALUATION',
    fileName: 'Sample_ECA_Report.pdf',
    fileSize: '820 KB',
    uploadDate: '2026-12-02',
    status: 'CHECKED_BY_YOU',
    userChecked: true,
    credentialBody: 'WES',
    extractedInfo: {
      Note: 'Sample checklist item. Only official bodies count for each country.'
    },
    validationNotes: ['Make sure you choose the official evaluation body for the country you apply to.']
  },
  {
    id: 'doc_3',
    title: 'Bank Statement (6 Months)',
    category: 'BANK_STATEMENT',
    fileName: 'Sample_Bank_Statement.pdf',
    fileSize: '3.1 MB',
    uploadDate: '2026-12-03',
    status: 'UPLOADED',
    userChecked: false,
    extractedInfo: {
      Note: 'Keep regular savings over time and avoid sudden unexplained large deposits.'
    },
    validationNotes: ['Compare your savings against the country rule on the right.']
  },
  {
    id: 'doc_4',
    title: 'Work Reference Letter',
    category: 'EMPLOYMENT_LETTER',
    fileName: 'Sample_Work_Letter.pdf',
    fileSize: '1.2 MB',
    uploadDate: '2026-12-04',
    status: 'NEEDS_INFO',
    userChecked: false,
    extractedInfo: {
      Note: 'Should show job title, start and end dates, weekly hours, salary, and duties.'
    },
    validationNotes: ['Ask HR to sign on official company letterhead with contact details.']
  }
];

export const SETTLEMENT_GUIDES: SettlementGuideItem[] = [
  {
    id: 'sg_1',
    category: 'BANKING',
    title: 'Opening a Bank Account',
    providerOrStep: 'Local banks or multi-currency accounts',
    estimatedTime: '2 - 7 business days',
    costUSD: 0,
    description: 'Set up a way to hold local currency and receive paychecks after you arrive.',
    checklist: [
      'Passport and visa/residence permit',
      'Proof of local address',
      'Tax ID once issued'
    ],
    partnerLinks: []
  },
  {
    id: 'sg_2',
    category: 'HOUSING',
    title: 'Finding Short-Term & Long-Term Housing',
    providerOrStep: 'Short-term arrival stay before signing a 1-year lease',
    estimatedTime: '1 - 4 weeks',
    costUSD: 800,
    description: 'Book temporary housing for your first few weeks, then inspect apartments in person before paying a deposit.',
    checklist: [
      'Confirm whether the lease allows city address registration',
      'Never wire money before seeing the home or verifying the landlord',
      'Keep written rental receipts'
    ],
    partnerLinks: []
  },
  {
    id: 'sg_3',
    category: 'TAX_LEGAL',
    title: 'Tax Number & Local Registration',
    providerOrStep: 'Government tax & city registration offices',
    estimatedTime: '1 - 14 days after arrival',
    costUSD: 0,
    description: 'Register your address and get your tax ID so employers can pay your salary legally.',
    checklist: [
      'Book appointment at the local city office or tax portal',
      'Bring passport, visa, and signed lease',
      'Give your tax ID to your employer'
    ],
    partnerLinks: [
      { name: 'Canada SIN (canada.ca)', url: 'https://www.canada.ca/en/employment-social-development/services/sin.html' },
      { name: 'Germany Tax Guide (make-it-in-germany.com)', url: 'https://www.make-it-in-germany.com/en/living-in-germany/money-insurance/taxes' }
    ]
  }
];
