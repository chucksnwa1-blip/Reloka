import React, { useState, useMemo } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  Calendar, 
  AlertCircle, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  FileCheck, 
  ExternalLink, 
  ChevronRight, 
  Compass, 
  Flag, 
  Info,
  Timer,
  Check,
  Zap,
  Globe2,
  Lock,
  Hourglass,
  CalendarCheck2,
  CalendarClock
} from 'lucide-react';
import { RelocationProfile, DocumentRecord, TargetCountry } from '../types';
import { getOriginCountry } from '../data/originCountries';

export interface VisaTimelineStep {
  id: string;
  stepNumber: number;
  title: string;
  shortDescription: string;
  estimatedWeeksFromStart: number;
  durationWeeks: number;
  requiredDocumentCategories: ('PASSPORT' | 'TRANSCRIPT' | 'BANK_STATEMENT' | 'EMPLOYMENT_LETTER' | 'CREDENTIAL_EVALUATION')[];
  governingAuthority: string;
  keyAction: string;
  embassyMilestone: string;
  criticalTips: string;
  officialPortalUrl?: string;
  isConsularGate?: boolean;
}

export interface PathwayTimelineConfig {
  pathwayId: string;
  pathwayName: string;
  targetCountry: TargetCountry;
  countryName: string;
  flagEmoji: string;
  streamType: string;
  standardProcessingMonths: string;
  fastTrackAvailable: boolean;
  fastTrackProcessingWeeks?: string;
  typicalSuccessRate: string;
  steps: VisaTimelineStep[];
}

const TIMELINE_PATHWAYS_MAP: Record<TargetCountry, PathwayTimelineConfig[]> = {
  CAN: [
    {
      pathwayId: 'can_express_entry_fswp',
      pathwayName: 'Express Entry - Federal Skilled Worker (FSWP)',
      targetCountry: 'CAN',
      countryName: 'Canada',
      flagEmoji: '🇨🇦',
      streamType: 'Permanent Residency (PR)',
      standardProcessingMonths: '5 - 6 Months',
      fastTrackAvailable: true,
      fastTrackProcessingWeeks: '16 Weeks (Category-Based Draws)',
      typicalSuccessRate: '94% with CRS 490+',
      steps: [
        {
          id: 'can_step_1',
          stepNumber: 1,
          title: 'ECA & Language Test Certification',
          shortDescription: 'Obtain WES/ICAS educational equivalency report and IELTS/CELPIP score certificate (CLB 7+ minimum).',
          estimatedWeeksFromStart: 3,
          durationWeeks: 3,
          requiredDocumentCategories: ['TRANSCRIPT', 'CREDENTIAL_EVALUATION'],
          governingAuthority: 'WES Canada / British Council',
          keyAction: 'Verify university transcript in Document Vault',
          embassyMilestone: 'Prerequisite Eligibility Baseline',
          criticalTips: 'Order WES electronic delivery to IRCC for instantaneous matching.'
        },
        {
          id: 'can_step_2',
          stepNumber: 2,
          title: 'Express Entry Pool Profile & Job Bank Registration',
          shortDescription: 'Submit online Express Entry profile, calculate CRS score, and enter the active candidate pool.',
          estimatedWeeksFromStart: 6,
          durationWeeks: 3,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'Immigration, Refugees and Citizenship Canada (IRCC)',
          keyAction: 'Lock in CRS candidate profile registration',
          embassyMilestone: 'Active Pool Candidate',
          criticalTips: 'Check bi-weekly IRCC draw minimum cutoffs in the Reloka Newsroom.'
        },
        {
          id: 'can_step_3',
          stepNumber: 3,
          title: 'Invitation to Apply (ITA) & PoF Bank Letter Lock',
          shortDescription: 'Receive official ITA invitation draw and secure 6-month bank statement meeting $13,757+ CAD threshold.',
          estimatedWeeksFromStart: 10,
          durationWeeks: 4,
          requiredDocumentCategories: ['BANK_STATEMENT', 'EMPLOYMENT_LETTER'],
          governingAuthority: 'IRCC Portal',
          keyAction: 'Run Proof-of-Funds OCR living cost audit',
          embassyMilestone: 'Invitation to Apply (ITA)',
          criticalTips: 'Funds must remain completely unencumbered and fluid until PR landing.'
        },
        {
          id: 'can_step_4',
          stepNumber: 4,
          title: 'e-APR Lodgement & Biometrics Appointment',
          shortDescription: 'Submit full electronic Application for Permanent Residence (e-APR), pay landing fees ($1,525 CAD), and attend VFS biometrics.',
          estimatedWeeksFromStart: 14,
          durationWeeks: 4,
          requiredDocumentCategories: ['PASSPORT', 'CREDENTIAL_EVALUATION'],
          governingAuthority: 'VFS Global / IRCC VAC',
          keyAction: 'Upload digital dossier & biometrics slip',
          embassyMilestone: 'Biometrics & Background Clearance',
          criticalTips: 'Book upfront medical exam with an IRCC panel physician to avoid delays.',
          isConsularGate: true
        },
        {
          id: 'can_step_5',
          stepNumber: 5,
          title: 'Confirmation of Permanent Residence (COPR) & Landing',
          shortDescription: 'Receive final Passport Request (PPR), single-entry immigrant visa, and COPR document ready for flight to Canada.',
          estimatedWeeksFromStart: 22,
          durationWeeks: 8,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'IRCC Case Processing Centre',
          keyAction: 'Activate Post-Arrival Settlement Concierge',
          embassyMilestone: 'COPR Issued - Final Relocation Grant',
          criticalTips: 'Land before medical validity expires (12 months from exam date).'
        }
      ]
    },
    {
      pathwayId: 'can_pnp_express_entry',
      pathwayName: 'Provincial Nominee Program (OINP / BC PNP / AINP)',
      targetCountry: 'CAN',
      countryName: 'Canada',
      flagEmoji: '🇨🇦',
      streamType: 'Provincial Nomination (+600 CRS Points)',
      standardProcessingMonths: '6 - 9 Months',
      fastTrackAvailable: false,
      typicalSuccessRate: '98% Once Nominated',
      steps: [
        {
          id: 'can_pnp_1',
          stepNumber: 1,
          title: 'Target Province EOI & Expression of Interest',
          shortDescription: 'Submit Expression of Interest to province matching your tech/health NOC occupation stream.',
          estimatedWeeksFromStart: 4,
          durationWeeks: 4,
          requiredDocumentCategories: ['EMPLOYMENT_LETTER', 'TRANSCRIPT'],
          governingAuthority: 'Provincial Ministry of Immigration',
          keyAction: 'Align NOC 21231 job description',
          embassyMilestone: 'Provincial EOI Active',
          criticalTips: 'Ontario Tech Draws target software and AI engineers frequently.'
        },
        {
          id: 'can_pnp_2',
          stepNumber: 2,
          title: 'Provincial Nomination Approval (+600 CRS)',
          shortDescription: 'Province approves nomination dossier; 600 bonus points automatically credited to Express Entry.',
          estimatedWeeksFromStart: 12,
          durationWeeks: 8,
          requiredDocumentCategories: ['CREDENTIAL_EVALUATION'],
          governingAuthority: 'OINP / BC PNP Office',
          keyAction: 'Accept nomination certificate in IRCC account',
          embassyMilestone: 'Nomination Certificate Granted',
          criticalTips: 'Guarantees an ITA on the very next all-program draw.'
        },
        {
          id: 'can_pnp_3',
          stepNumber: 3,
          title: 'IRCC Federal PR Lodgement & COPR Grant',
          shortDescription: 'Submit federal permanent residence paperwork with provincial endorsement certificate.',
          estimatedWeeksFromStart: 26,
          durationWeeks: 14,
          requiredDocumentCategories: ['PASSPORT', 'BANK_STATEMENT'],
          governingAuthority: 'IRCC Central Intake',
          keyAction: 'Generate signed digital consular dossier',
          embassyMilestone: 'Permanent Residency Grant',
          criticalTips: 'Ensure settlement funds reflect provincial minimum requirements.'
        }
      ]
    }
  ],
  DEU: [
    {
      pathwayId: 'deu_chancenkarte',
      pathwayName: 'Chancenkarte (Opportunity Card Points Route)',
      targetCountry: 'DEU',
      countryName: 'Germany',
      flagEmoji: '🇩🇪',
      streamType: 'Job Search & Trial Work Residence (§ 20a AufenthG)',
      standardProcessingMonths: '6 - 10 Weeks',
      fastTrackAvailable: true,
      fastTrackProcessingWeeks: '4 - 6 Weeks (Online Consular Portal)',
      typicalSuccessRate: '96% with 6+ Statutory Points',
      steps: [
        {
          id: 'deu_step_1',
          stepNumber: 1,
          title: 'ZAB / Anabin Degree Comparability Check',
          shortDescription: 'Verify university degree carries H+ institution status on Anabin database or order ZAB digital statement.',
          estimatedWeeksFromStart: 2,
          durationWeeks: 2,
          requiredDocumentCategories: ['TRANSCRIPT', 'CREDENTIAL_EVALUATION'],
          governingAuthority: 'Zentralstelle für ausländisches Bildungswesen (ZAB)',
          keyAction: 'Check Anabin database status in vault',
          embassyMilestone: 'Anabin Recognition Verified',
          criticalTips: 'If university is H+ and degree is equivalent, ZAB statement is waived.'
        },
        {
          id: 'deu_step_2',
          stepNumber: 2,
          title: '€11,904 Blocked Account (Sperrkonto) Opening',
          shortDescription: 'Fund statutory German blocked account (Coracle, Fintiba, or Expatrio) with €11,904 living allowance.',
          estimatedWeeksFromStart: 4,
          durationWeeks: 2,
          requiredDocumentCategories: ['BANK_STATEMENT'],
          governingAuthority: 'BaFin-regulated Blocked Account Provider',
          keyAction: 'Upload Sperrkonto confirmation letter',
          embassyMilestone: 'Sperrkonto Funded (€11,904)',
          criticalTips: 'Includes mandatory incoming travel health insurance (Incoming-Versicherung).'
        },
        {
          id: 'deu_step_3',
          stepNumber: 3,
          title: 'German Embassy / Consular Interview & Biometrics',
          shortDescription: 'Attend in-person visa appointment at German mission or submit via Auslandsportal online route.',
          estimatedWeeksFromStart: 7,
          durationWeeks: 3,
          requiredDocumentCategories: ['PASSPORT', 'CREDENTIAL_EVALUATION', 'BANK_STATEMENT'],
          governingAuthority: 'German Embassy / Consulate General',
          keyAction: 'Submit certified physical dossier',
          embassyMilestone: 'Consular Processing & National D-Visa',
          criticalTips: 'Prepare motivation statement detailing planned German city and targeted tech employers.',
          isConsularGate: true
        },
        {
          id: 'deu_step_4',
          stepNumber: 4,
          title: 'Arrival in Germany, Anmeldung & Residence Card',
          shortDescription: 'Register address at Bürgeramt (Anmeldung), activate German bank account, and receive Chancenkarte plastic card.',
          estimatedWeeksFromStart: 11,
          durationWeeks: 4,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'Ausländerbehörde (Foreigners Authority)',
          keyAction: 'Initiate Settlement Concierge: Tax ID & Bank',
          embassyMilestone: 'Chancenkarte Granted - Legal Trial Employment',
          criticalTips: 'Permits 20 hours/week part-time work or 2-week full-time trial employments.'
        }
      ]
    },
    {
      pathwayId: 'deu_blue_card',
      pathwayName: 'EU Blue Card Germany (Blaue Karte EU)',
      targetCountry: 'DEU',
      countryName: 'Germany',
      flagEmoji: '🇩🇪',
      streamType: 'Direct Highly Skilled Employment (§ 18g AufenthG)',
      standardProcessingMonths: '4 - 8 Weeks',
      fastTrackAvailable: true,
      fastTrackProcessingWeeks: '3 Weeks (Fast-track § 81a via Employer)',
      typicalSuccessRate: '99% with Binding Job Contract',
      steps: [
        {
          id: 'deu_bc_1',
          stepNumber: 1,
          title: 'Signed German Employment Contract & Salary Audit',
          shortDescription: 'Contract meeting minimum threshold of €41,041 (STEM bottleneck) or €45,300 (general).',
          estimatedWeeksFromStart: 2,
          durationWeeks: 2,
          requiredDocumentCategories: ['EMPLOYMENT_LETTER'],
          governingAuthority: 'Federal Employment Agency (BA)',
          keyAction: 'Upload signed German Arbeitsvertrag',
          embassyMilestone: 'Salary Threshold Validated',
          criticalTips: 'No labor market priority check (Vorrangprüfung) required for bottleneck occupations.'
        },
        {
          id: 'deu_bc_2',
          stepNumber: 2,
          title: 'Consular Blue Card D-Visa Fast-Track',
          shortDescription: 'Employer submits § 81a accelerated procedure or direct embassy appointment.',
          estimatedWeeksFromStart: 5,
          durationWeeks: 3,
          requiredDocumentCategories: ['PASSPORT', 'TRANSCRIPT'],
          governingAuthority: 'German Embassy / Auslandsportal',
          keyAction: 'Attend visa interview',
          embassyMilestone: 'National D-Visa Stamped',
          criticalTips: 'Fast-track approval letter speeds up consular processing to 10-15 business days.'
        },
        {
          id: 'deu_bc_3',
          stepNumber: 3,
          title: 'Ausländerbehörde Blue Card Residence Permit Issuance',
          shortDescription: 'Collect 4-year EU Blue Card granting fast-track Permanent Residency in 21-27 months.',
          estimatedWeeksFromStart: 9,
          durationWeeks: 4,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'Local Foreigners Authority (e.g., LEA Berlin)',
          keyAction: 'Receive eAT electronic residence card',
          embassyMilestone: 'EU Blue Card Active',
          criticalTips: 'German B1 level reduces PR eligibility down to just 21 months.'
        }
      ]
    }
  ],
  GBR: [
    {
      pathwayId: 'gbr_skilled_worker',
      pathwayName: 'Skilled Worker Visa (Sponsorship Route)',
      targetCountry: 'GBR',
      countryName: 'United Kingdom',
      flagEmoji: '🇬🇧',
      streamType: 'Tier 2 Points-Based Sponsorship',
      standardProcessingMonths: '3 - 6 Weeks',
      fastTrackAvailable: true,
      fastTrackProcessingWeeks: '5 Business Days (UKVI Priority Service)',
      typicalSuccessRate: '97% with Valid CoS',
      steps: [
        {
          id: 'gbr_step_1',
          stepNumber: 1,
          title: 'Certificate of Sponsorship (CoS) Allocation',
          shortDescription: 'Licensed UK sponsor assigns Defined CoS meeting £38,700/year salary requirement (or ISL discount).',
          estimatedWeeksFromStart: 2,
          durationWeeks: 2,
          requiredDocumentCategories: ['EMPLOYMENT_LETTER'],
          governingAuthority: 'UK Visas and Immigration (UKVI) Sponsor Management System',
          keyAction: 'Link CoS reference number',
          embassyMilestone: 'Defined CoS Assigned',
          criticalTips: 'New entrants under 26 get a 30% discount on going salary rates.'
        },
        {
          id: 'gbr_step_2',
          stepNumber: 2,
          title: 'IELTS UKVI & TB Medical Screening',
          shortDescription: 'Pass IELTS for UKVI (B1 minimum) or verify degree via ECCTIS English proficiency statement; complete IOM chest X-ray.',
          estimatedWeeksFromStart: 4,
          durationWeeks: 2,
          requiredDocumentCategories: ['CREDENTIAL_EVALUATION', 'TRANSCRIPT'],
          governingAuthority: 'UKVI Approved Clinic / ECCTIS',
          keyAction: 'Upload TB clearance certificate',
          embassyMilestone: 'Health & Language Compliance',
          criticalTips: 'TB certificates are valid for 6 months from test date.'
        },
        {
          id: 'gbr_step_3',
          stepNumber: 3,
          title: 'Online UKVI Application & IHS Healthcare Surcharge',
          shortDescription: 'Pay visa fee (£719-£1,420) and Immigration Health Surcharge (£1,035/year) via official gov.uk portal.',
          estimatedWeeksFromStart: 6,
          durationWeeks: 2,
          requiredDocumentCategories: ['PASSPORT', 'BANK_STATEMENT'],
          governingAuthority: 'UKVI Online Portal',
          keyAction: 'Submit IHS payment & download application summary',
          embassyMilestone: 'Application Lodged & Fees Paid',
          criticalTips: 'Opt for Priority Visa processing (£500) for a 5-day consular turnaround.',
          isConsularGate: true
        },
        {
          id: 'gbr_step_4',
          stepNumber: 4,
          title: 'VFS/TLS Biometrics & UK eVisa / BRP Collection',
          shortDescription: 'Attend biometrics appointment with passport, receive entry vignette/eVisa, and collect Biometric Residence Permit.',
          estimatedWeeksFromStart: 9,
          durationWeeks: 3,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'VFS Global / TLScontact UK VAC',
          keyAction: 'Collect UK eVisa share code',
          embassyMilestone: 'Skilled Worker Visa Granted - 5-Year Path to ILR',
          criticalTips: 'Qualifies for Indefinite Leave to Remain (ILR) settlement after 5 continuous years.'
        }
      ]
    }
  ],
  LUX: [
    {
      pathwayId: 'lux_eu_blue_card',
      pathwayName: 'Luxembourg EU Blue Card & Salarié Hautement Qualifié',
      targetCountry: 'LUX',
      countryName: 'Luxembourg',
      flagEmoji: '🇱🇺',
      streamType: 'Direct High-Earning Residency (€58,968+ Salary)',
      standardProcessingMonths: '6 - 10 Weeks',
      fastTrackAvailable: true,
      fastTrackProcessingWeeks: '4 Weeks',
      typicalSuccessRate: '98%',
      steps: [
        {
          id: 'lux_step_1',
          stepNumber: 1,
          title: 'ADEM Certificate Exemption & Employment Contract',
          shortDescription: 'Secure signed contract of at least 1-year duration with minimum €58,968 salary (1.5x average gross salary) or €47,174 for tech shortage roles.',
          estimatedWeeksFromStart: 3,
          durationWeeks: 3,
          requiredDocumentCategories: ['EMPLOYMENT_LETTER', 'TRANSCRIPT'],
          governingAuthority: 'ADEM & Ministry of Foreign and European Affairs (MAEE)',
          keyAction: 'Upload Luxembourg contract & qualification proof',
          embassyMilestone: 'ADEM Certificate Validated',
          criticalTips: 'No ADEM labor market testing required if salary exceeds the high-qualification statutory threshold.'
        },
        {
          id: 'lux_step_2',
          stepNumber: 2,
          title: 'Temporary Authorization to Stay (Autorisation de Séjour)',
          shortDescription: 'Submit comprehensive dossier to the Immigration Directorate in Luxembourg-Kirchberg.',
          estimatedWeeksFromStart: 7,
          durationWeeks: 4,
          requiredDocumentCategories: ['PASSPORT', 'CREDENTIAL_EVALUATION', 'BANK_STATEMENT'],
          governingAuthority: 'Direction de l\'immigration (MAEE Luxembourg)',
          keyAction: 'Receive official ministerial approval letter',
          embassyMilestone: 'Autorisation de Séjour Granted',
          criticalTips: 'All non-EU public documents must carry an Apostille or double consular legalization.',
          isConsularGate: true
        },
        {
          id: 'lux_step_3',
          stepNumber: 3,
          title: 'Type D Visa Affixation & Consular Travel Clearance',
          shortDescription: 'Submit passport to representing Belgian/Luxembourg embassy in origin country for multi-entry D-Visa sticker.',
          estimatedWeeksFromStart: 10,
          durationWeeks: 3,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'Embassy of Luxembourg / Belgium Visa Section',
          keyAction: 'Collect stamped passport',
          embassyMilestone: 'Consular D-Visa Stamped',
          criticalTips: 'Valid for 90 days to enter Luxembourg and complete local administrative registration.'
        },
        {
          id: 'lux_step_4',
          stepNumber: 4,
          title: 'Déclaration d\'arrivée & Title of Residence Card',
          shortDescription: 'Declare arrival at local Commune within 3 days, pass medical screening at Direction de la Santé, and receive 4-year Blue Card.',
          estimatedWeeksFromStart: 13,
          durationWeeks: 3,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'Local Commune Administration & Direction de la Santé',
          keyAction: 'Enroll in CNS Healthcare & Collect Titre de Séjour',
          embassyMilestone: 'Luxembourg EU Blue Card Issued',
          criticalTips: 'Spouses receive unrestricted full-time work authorization immediately upon arrival.'
        }
      ]
    }
  ],
  PRT: [
    {
      pathwayId: 'prt_d8_digital_nomad',
      pathwayName: 'Portugal D8 Digital Nomad Visa (Remote Work)',
      targetCountry: 'PRT',
      countryName: 'Portugal',
      flagEmoji: '🇵🇹',
      streamType: 'Remote Work Residency (€3,280/mo Minimum)',
      standardProcessingMonths: '8 - 12 Weeks',
      fastTrackAvailable: false,
      typicalSuccessRate: '92%',
      steps: [
        {
          id: 'prt_step_1',
          stepNumber: 1,
          title: 'Portuguese NIF & Bank Account Setup',
          shortDescription: 'Obtain Número de Identificação Fiscal (NIF) via fiscal representative and fund Portuguese bank account with €15,000+.',
          estimatedWeeksFromStart: 3,
          durationWeeks: 3,
          requiredDocumentCategories: ['PASSPORT', 'BANK_STATEMENT'],
          governingAuthority: 'Autoridade Tributária e Aduaneira (AT)',
          keyAction: 'Register NIF document & account details',
          embassyMilestone: 'NIF & Bank Account Established',
          criticalTips: 'NIF can be acquired remotely via verified legal representatives in Lisbon/Porto.'
        },
        {
          id: 'prt_step_2',
          stepNumber: 2,
          title: 'Remote Employment Proof & 3-Month Earnings Audit',
          shortDescription: 'Document proof of employment / freelance contracts showing consistent monthly revenue of €3,280+ (4x national minimum wage).',
          estimatedWeeksFromStart: 6,
          durationWeeks: 3,
          requiredDocumentCategories: ['EMPLOYMENT_LETTER', 'BANK_STATEMENT'],
          governingAuthority: 'VFS Portugal / Consular Section',
          keyAction: 'Run PoF salary threshold check',
          embassyMilestone: 'Remote Income Verified (€3,280+/mo)',
          criticalTips: 'Include 3 months of bank statements and employer letter authorizing 100% remote overseas work.'
        },
        {
          id: 'prt_step_3',
          stepNumber: 3,
          title: 'VFS Visa Lodgement & Double-Entry D8 Stamp',
          shortDescription: 'Submit application with 1-year accommodation proof; receive 120-day double entry visa with pre-scheduled AIMA appointment.',
          estimatedWeeksFromStart: 10,
          durationWeeks: 4,
          requiredDocumentCategories: ['PASSPORT', 'CREDENTIAL_EVALUATION'],
          governingAuthority: 'VFS Global / Ministério dos Negócios Estrangeiros',
          keyAction: 'Collect 120-day travel visa',
          embassyMilestone: 'D8 Visa Stamped & AIMA Date Assigned',
          criticalTips: 'The visa comes with a pre-booked SEF/AIMA interview slot date printed on the sticker.',
          isConsularGate: true
        },
        {
          id: 'prt_step_4',
          stepNumber: 4,
          title: 'AIMA In-Person Biometrics & 2-Year Residence Card',
          shortDescription: 'Attend AIMA (formerly SEF) interview in Portugal, submit criminal records, and receive 2-year renewable residence permit.',
          estimatedWeeksFromStart: 16,
          durationWeeks: 6,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'AIMA (Agência para a Integração, Migrações e Asilo)',
          keyAction: 'Receive Título de Residência card',
          embassyMilestone: '2-Year Portuguese Residence Card Active',
          criticalTips: '5 years of legal residency qualifies for Portuguese EU citizenship.'
        }
      ]
    }
  ],
  USA: [
    {
      pathwayId: 'usa_o1a_h1b',
      pathwayName: 'USA Specialty Occupation & Extraordinary Ability (H-1B / O-1A)',
      targetCountry: 'USA',
      countryName: 'United States',
      flagEmoji: '🇺🇸',
      streamType: 'Non-Immigrant Work Visa (I-129)',
      standardProcessingMonths: '2 - 4 Months',
      fastTrackAvailable: true,
      fastTrackProcessingWeeks: '15 Calendar Days (USCIS Premium Processing)',
      typicalSuccessRate: '91% with Approved I-129',
      steps: [
        {
          id: 'usa_step_1',
          stepNumber: 1,
          title: 'Labor Condition Application (LCA) & Wage Audit',
          shortDescription: 'Employer files LCA Form ETA-9035 with US Department of Labor to certify prevailing wage levels.',
          estimatedWeeksFromStart: 2,
          durationWeeks: 2,
          requiredDocumentCategories: ['EMPLOYMENT_LETTER', 'TRANSCRIPT'],
          governingAuthority: 'US Department of Labor (DOL)',
          keyAction: 'Verify LCA prevailing wage rating',
          embassyMilestone: 'LCA Certified',
          criticalTips: 'Mandatory 7-day electronic posting period before USCIS submission.'
        },
        {
          id: 'usa_step_2',
          stepNumber: 2,
          title: 'USCIS Form I-129 Petition Filing & I-797 Approval',
          shortDescription: 'Employer submits Form I-129 with supporting exhibits, degree evaluations, and Form I-907 Premium Processing.',
          estimatedWeeksFromStart: 5,
          durationWeeks: 3,
          requiredDocumentCategories: ['CREDENTIAL_EVALUATION', 'EMPLOYMENT_LETTER'],
          governingAuthority: 'USCIS Service Center',
          keyAction: 'Obtain Form I-797 Notice of Action',
          embassyMilestone: 'I-797 Petition Approved',
          criticalTips: 'USCIS Premium Processing guarantees an adjudicative response within 15 calendar days.'
        },
        {
          id: 'usa_step_3',
          stepNumber: 3,
          title: 'DS-160 Form, MRV Fee & Consular Interview',
          shortDescription: 'Complete Form DS-160, schedule consular appointment at US Embassy/Consulate, and attend visa interview with I-797 original.',
          estimatedWeeksFromStart: 9,
          durationWeeks: 4,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'US Department of State / CGI Federal Portal',
          keyAction: 'Attend consular interview',
          embassyMilestone: 'Visa Stamp Approved',
          criticalTips: 'Review mock consular interview questions in the AI Migration Coach.',
          isConsularGate: true
        },
        {
          id: 'usa_step_4',
          stepNumber: 4,
          title: 'US Entry Inspection & Form I-94 Admission Record',
          shortDescription: 'Arrive at US port of entry, pass CBP secondary/primary inspection, and download electronic I-94 arrival record.',
          estimatedWeeksFromStart: 12,
          durationWeeks: 3,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'US Customs and Border Protection (CBP)',
          keyAction: 'Retrieve official I-94 arrival record',
          embassyMilestone: 'Legal US Employment Commenced',
          criticalTips: 'I-94 governs your legal duration of stay in the United States.'
        }
      ]
    }
  ],
  AUS: [
    {
      pathwayId: 'aus_subclass_189_190',
      pathwayName: 'Australia Skilled Independent & Nominated (Subclass 189/190)',
      targetCountry: 'AUS',
      countryName: 'Australia',
      flagEmoji: '🇦🇺',
      streamType: 'Direct Permanent Residency (PR)',
      standardProcessingMonths: '6 - 9 Months',
      fastTrackAvailable: false,
      typicalSuccessRate: '95% with 85+ SkillSelect Points',
      steps: [
        {
          id: 'aus_step_1',
          stepNumber: 1,
          title: 'Migration Skills Assessment (ACS / Engineers Australia)',
          shortDescription: 'Submit qualification and reference letters for statutory assessment by Australian assessing body.',
          estimatedWeeksFromStart: 6,
          durationWeeks: 6,
          requiredDocumentCategories: ['TRANSCRIPT', 'EMPLOYMENT_LETTER', 'CREDENTIAL_EVALUATION'],
          governingAuthority: 'Australian Computer Society (ACS) / VETASSESS',
          keyAction: 'Upload ACS Skills Assessment Letter',
          embassyMilestone: 'Positive Skills Assessment',
          criticalTips: 'Deductions of 2-4 years experience occur for non-ICT degrees.'
        },
        {
          id: 'aus_step_2',
          stepNumber: 2,
          title: 'SkillSelect Expression of Interest (EOI) & Points Test',
          shortDescription: 'Lodge EOI via SkillSelect claiming points for age, superior English (PTE 79+ / IELTS 8+), and experience.',
          estimatedWeeksFromStart: 10,
          durationWeeks: 4,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'Department of Home Affairs',
          keyAction: 'Lock in 85+ SkillSelect points ranking',
          embassyMilestone: 'EOI Lodged & Ranked',
          criticalTips: 'PTE Academic is widely preferred for maximizing the 20-point Superior English tier.'
        },
        {
          id: 'aus_step_3',
          stepNumber: 3,
          title: 'Invitation to Apply (ITA) & Visa Lodgement',
          shortDescription: 'Receive official SkillSelect invitation round and lodge online Subclass 189/190 application within 60 days.',
          estimatedWeeksFromStart: 18,
          durationWeeks: 8,
          requiredDocumentCategories: ['BANK_STATEMENT', 'TRANSCRIPT'],
          governingAuthority: 'ImmiAccount / Home Affairs',
          keyAction: 'Pay Departmental visa charge ($4,640 AUD)',
          embassyMilestone: 'Visa Application Lodged',
          criticalTips: 'Upload all police certificates and Bupa health clearance reports upfront.',
          isConsularGate: true
        },
        {
          id: 'aus_step_4',
          stepNumber: 4,
          title: 'Subclass 189/190 Permanent Visa Grant Notice',
          shortDescription: 'Receive unconditional Permanent Residence grant notice; initial entry date assigned for arrival in Australia.',
          estimatedWeeksFromStart: 28,
          durationWeeks: 10,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'Department of Home Affairs',
          keyAction: 'Activate Medicare & Superannuation in Settlement Hub',
          embassyMilestone: 'Australian PR Granted',
          criticalTips: 'Unrestricted work, study, and Medicare health insurance rights from day one.'
        }
      ]
    }
  ],
  NLD: [
    {
      pathwayId: 'nld_kennismigrant',
      pathwayName: 'Netherlands Highly Skilled Migrant (Kennismigrant) & 30% Ruling',
      targetCountry: 'NLD',
      countryName: 'Netherlands',
      flagEmoji: '🇳🇱',
      streamType: 'Fast-Track Work Residence Permit',
      standardProcessingMonths: '2 - 4 Weeks',
      fastTrackAvailable: true,
      fastTrackProcessingWeeks: '2 Weeks (IND Recognized Sponsor)',
      typicalSuccessRate: '98% with IND Sponsor Contract',
      steps: [
        {
          id: 'nld_step_1',
          stepNumber: 1,
          title: 'Employment Offer & Salary Benchmark Verification',
          shortDescription: 'Secure offer with IND-recognized sponsor meeting gross monthly threshold (€3,923 under 30 / €5,331 age 30+).',
          estimatedWeeksFromStart: 2,
          durationWeeks: 2,
          requiredDocumentCategories: ['EMPLOYMENT_LETTER', 'TRANSCRIPT'],
          governingAuthority: 'IND (Immigratie- en Naturalisatiedienst)',
          keyAction: 'Confirm IND sponsor registration in directory',
          embassyMilestone: 'IND Sponsor Contract Verified',
          criticalTips: 'Apply for the 30% tax facility concurrently with the Dutch Tax Authority (Belastingdienst).'
        },
        {
          id: 'nld_step_2',
          stepNumber: 2,
          title: 'IND Fast-Track Application & MVV Entry Visa Clearance',
          shortDescription: 'Sponsoring employer lodges online TEV application with IND; collect MVV entry sticker at Dutch embassy if applicable.',
          estimatedWeeksFromStart: 4,
          durationWeeks: 2,
          requiredDocumentCategories: ['PASSPORT', 'CREDENTIAL_EVALUATION'],
          governingAuthority: 'IND Netherlands / Dutch Embassy (VFS)',
          keyAction: 'Receive IND Positive Decision Letter',
          embassyMilestone: 'MVV Entry Visa Cleared',
          criticalTips: 'IND recognized sponsor applications are prioritized within a 14-day statutory SLA.',
          isConsularGate: true
        },
        {
          id: 'nld_step_3',
          stepNumber: 3,
          title: 'BSN Registration & Biometrics at IND Expat Center',
          shortDescription: 'Land in Netherlands, visit IN Amsterdam / The Hague Expat Center for biometrics, and register municipal BSN number.',
          estimatedWeeksFromStart: 7,
          durationWeeks: 3,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'Gemeente (City Hall) / IND Expat Center',
          keyAction: 'Obtain Citizen Service Number (BSN)',
          embassyMilestone: 'BSN Issued & Biometrics Captured',
          criticalTips: 'A BSN is essential for opening a Dutch bank account (ABN AMRO / ING) and health insurance.'
        },
        {
          id: 'nld_step_4',
          stepNumber: 4,
          title: 'Residence Permit Card Pickup & 30% Tax Ruling Grant',
          shortDescription: 'Collect 5-year Dutch residence card from IND and receive formal 30% ruling certificate for tax savings.',
          estimatedWeeksFromStart: 10,
          durationWeeks: 3,
          requiredDocumentCategories: ['PASSPORT', 'EMPLOYMENT_LETTER'],
          governingAuthority: 'IND / Belastingdienst',
          keyAction: 'Pick up verblijfsdocument card',
          embassyMilestone: '5-Year Kennismigrant Permit Active',
          criticalTips: 'Unrestricted travel throughout the Schengen Zone; qualifies for Dutch citizenship after 5 years.'
        }
      ]
    }
  ],
  IRL: [
    {
      pathwayId: 'irl_csep_stamp4',
      pathwayName: 'Ireland Critical Skills Employment Permit (CSEP) & Stamp 4 PR',
      targetCountry: 'IRL',
      countryName: 'Ireland',
      flagEmoji: '🇮🇪',
      streamType: 'Critical Skills Employment Permit',
      standardProcessingMonths: '6 - 8 Weeks',
      fastTrackAvailable: true,
      fastTrackProcessingWeeks: '3 Weeks (DETE Trusted Partner)',
      typicalSuccessRate: '95% with Qualifying Critical Skills Offer',
      steps: [
        {
          id: 'irl_step_1',
          stepNumber: 1,
          title: 'Critical Skills Offer & EPOS Permit Lodgement',
          shortDescription: 'Secure role on Critical Skills Occupations List (€38,000+ salary) and lodge online application via DETE EPOS system.',
          estimatedWeeksFromStart: 3,
          durationWeeks: 3,
          requiredDocumentCategories: ['EMPLOYMENT_LETTER', 'TRANSCRIPT'],
          governingAuthority: 'Department of Enterprise, Trade and Employment (DETE)',
          keyAction: 'Submit EPOS Employment Permit application',
          embassyMilestone: 'EPOS Permit Submitted',
          criticalTips: 'No Labor Market Needs Test required for roles on the Critical Skills Occupations list.'
        },
        {
          id: 'irl_step_2',
          stepNumber: 2,
          title: 'DETE Permit Grant & Long Stay (D-Visa) Application',
          shortDescription: 'Receive official CSEP permit grant; apply for Irish Employment D-Visa via AVATS portal and submit passport to VFS.',
          estimatedWeeksFromStart: 7,
          durationWeeks: 4,
          requiredDocumentCategories: ['PASSPORT', 'BANK_STATEMENT'],
          governingAuthority: 'Immigration Service Delivery (ISD) / Irish Embassy',
          keyAction: 'Collect stamped Irish Entry D-Visa',
          embassyMilestone: 'D-Visa Stamped & Cleared',
          criticalTips: 'Visa-required nationals must carry the original DETE work permit letter when passing Dublin airport immigration.',
          isConsularGate: true
        },
        {
          id: 'irl_step_3',
          stepNumber: 3,
          title: 'IRP Registration (Stamp 1) & PPSN Activation',
          shortDescription: 'Register with ISD at Burgh Quay (Dublin) or local Garda station for Irish Residence Permit (IRP) card and PPS number.',
          estimatedWeeksFromStart: 11,
          durationWeeks: 4,
          requiredDocumentCategories: ['PASSPORT', 'EMPLOYMENT_LETTER'],
          governingAuthority: 'ISD / Department of Social Protection',
          keyAction: 'Collect Stamp 1 IRP Card & PPSN',
          embassyMilestone: 'Stamp 1 IRP Active',
          criticalTips: 'Immediate family members can join and obtain Stamp 1G spousal work permits.'
        },
        {
          id: 'irl_step_4',
          stepNumber: 4,
          title: '21-Month Fast-Track Transition to Stamp 4 (Permanent Rights)',
          shortDescription: 'After 21 months of continuous CSEP employment, transition directly to Stamp 4 without requiring work permit renewals.',
          estimatedWeeksFromStart: 84,
          durationWeeks: 6,
          requiredDocumentCategories: ['EMPLOYMENT_LETTER'],
          governingAuthority: 'Immigration Service Delivery (ISD)',
          keyAction: 'Upgrade to Stamp 4 Residence Permission',
          embassyMilestone: 'Stamp 4 Permanent Work Rights Granted',
          criticalTips: 'Stamp 4 permits working in any job or starting a business without employer ties.'
        }
      ]
    }
  ],
  ARE: [
    {
      pathwayId: 'are_golden_visa_10yr',
      pathwayName: 'Dubai 10-Year Golden Visa (Specialist Talent & Executives)',
      targetCountry: 'ARE',
      countryName: 'United Arab Emirates',
      flagEmoji: '🇦🇪',
      streamType: '10-Year Self-Sponsored Residency',
      standardProcessingMonths: '2 - 4 Weeks',
      fastTrackAvailable: true,
      fastTrackProcessingWeeks: '7 Business Days (VIP Fast-Track Clearance)',
      typicalSuccessRate: '96% with Certified Salary / Degree',
      steps: [
        {
          id: 'are_step_1',
          stepNumber: 1,
          title: 'Eligibility Nomination & Degree Equivalence',
          shortDescription: 'Submit application via ICP / GDRFA Dubai portal under Executive (AED 30k+ salary) or Specialist Talent category.',
          estimatedWeeksFromStart: 1,
          durationWeeks: 1,
          requiredDocumentCategories: ['TRANSCRIPT', 'EMPLOYMENT_LETTER'],
          governingAuthority: 'Federal Authority for Identity and Citizenship (ICP) / GDRFA',
          keyAction: 'Obtain Golden Visa Initial Approval',
          embassyMilestone: 'Golden Visa Nomination Approved',
          criticalTips: 'Ministry of Education degree equivalency or recognized MOHRE employment contract required.'
        },
        {
          id: 'are_step_2',
          stepNumber: 2,
          title: '6-Month Entry Permit & UAE Arrival',
          shortDescription: 'Issue 6-month multiple-entry visa to finalize residence procedures inside the United Arab Emirates.',
          estimatedWeeksFromStart: 2,
          durationWeeks: 1,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'GDRFA Dubai / ICP Smart Services',
          keyAction: 'Download digital entry permit',
          embassyMilestone: '6-Month Multiple Entry Permit Active',
          criticalTips: 'Allows seamless entry into Dubai/Abu Dhabi to complete medical and Emirates ID.'
        },
        {
          id: 'are_step_3',
          stepNumber: 3,
          title: 'VIP Medical Fitness Test & Emirates ID Biometrics',
          shortDescription: 'Attend Smart Salem / Dubai Health Authority VIP center for blood test, lung X-ray, and ICP biometrics capture.',
          estimatedWeeksFromStart: 3,
          durationWeeks: 1,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'Dubai Health Authority (DHA) / ICP',
          keyAction: 'Receive Fit Medical Certificate',
          embassyMilestone: 'Medical Cleared & Biometrics Completed',
          criticalTips: 'VIP smart centers return certified medical results within 30 minutes.',
          isConsularGate: true
        },
        {
          id: 'are_step_4',
          stepNumber: 4,
          title: '10-Year Golden Residency Issuance & Digital ID',
          shortDescription: 'Receive 10-year residency visa and physical 10-year Emirates ID card with complete family sponsorship rights.',
          estimatedWeeksFromStart: 4,
          durationWeeks: 1,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'ICP UAE / GDRFA Dubai',
          keyAction: 'Download digital Golden Residency in ICP App',
          embassyMilestone: '10-Year Golden Visa & Emirates ID Active',
          criticalTips: '0% personal income tax, 100% company ownership, and no limits on time spent outside the UAE.'
        }
      ]
    }
  ]
};

interface VisaProgressTimelineProps {
  userProfile: RelocationProfile;
  documents: DocumentRecord[];
  selectedTargetCountry: TargetCountry;
  onCountryChange?: (country: TargetCountry) => void;
  onOpenUploadModal?: () => void;
  onOpenCameraScan?: () => void;
  onOpenDossierExport?: () => void;
}

export const VisaProgressTimeline: React.FC<VisaProgressTimelineProps> = ({
  userProfile,
  documents,
  selectedTargetCountry,
  onCountryChange,
  onOpenUploadModal,
  onOpenCameraScan,
  onOpenDossierExport
}) => {
  // Available pathways for selected country
  const availablePathways = TIMELINE_PATHWAYS_MAP[selectedTargetCountry] || TIMELINE_PATHWAYS_MAP.CAN;
  const [selectedPathwayId, setSelectedPathwayId] = useState<string>(availablePathways[0]?.pathwayId || '');
  const [isFastTrack, setIsFastTrack] = useState<boolean>(false);
  const [completedStepIds, setCompletedStepIds] = useState<Set<string>>(() => {
    // Check localStorage for persisted user check-offs
    try {
      const saved = localStorage.getItem(`reloka_timeline_completed_${selectedTargetCountry}`);
      if (saved) return new Set(JSON.parse(saved));
    } catch (e) {}
    return new Set(['can_step_1']); // Default step 1 marked as baseline
  });

  // Current active pathway configuration
  const activePathway = useMemo(() => {
    return availablePathways.find(p => p.pathwayId === selectedPathwayId) || availablePathways[0];
  }, [availablePathways, selectedPathwayId]);

  // Keep pathway selected in sync if country changes
  React.useEffect(() => {
    if (availablePathways.length > 0) {
      setSelectedPathwayId(availablePathways[0].pathwayId);
    }
  }, [selectedTargetCountry]);

  // Check verified documents against required categories
  const verifiedDocCategories = useMemo(() => {
    const set = new Set<string>();
    documents.forEach(doc => {
      if (doc.status === 'VERIFIED') {
        set.add(doc.category);
      }
    });
    return set;
  }, [documents]);

  // Helper to toggle step completion
  const toggleStepCompletion = (stepId: string) => {
    setCompletedStepIds(prev => {
      const next = new Set(prev);
      if (next.has(stepId)) {
        next.delete(stepId);
      } else {
        next.add(stepId);
      }
      try {
        localStorage.setItem(`reloka_timeline_completed_${selectedTargetCountry}`, JSON.stringify(Array.from(next)));
      } catch (e) {}
      return next;
    });
  };

  // Calculate dynamic milestone dates based on current timestamp
  const calculateMilestoneDate = (weeksFromNow: number) => {
    const speedMultiplier = isFastTrack ? 0.65 : 1.0;
    const effectiveWeeks = Math.max(1, Math.round(weeksFromNow * speedMultiplier));
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + effectiveWeeks * 7);
    return {
      formatted: targetDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      daysAway: effectiveWeeks * 7,
      weeksAway: effectiveWeeks
    };
  };

  // Determine progress percentage
  const totalSteps = activePathway.steps.length;
  const completedCount = activePathway.steps.filter(s => completedStepIds.has(s.id)).length;
  const progressPercent = Math.min(100, Math.round((completedCount / totalSteps) * 100));

  // Find next upcoming milestone
  const nextPendingStep = activePathway.steps.find(s => !completedStepIds.has(s.id)) || activePathway.steps[activePathway.steps.length - 1];
  const nextStepDate = calculateMilestoneDate(nextPendingStep?.estimatedWeeksFromStart || 4);

  // Final expected approval date
  const finalStep = activePathway.steps[activePathway.steps.length - 1];
  const finalApprovalDate = calculateMilestoneDate(finalStep?.estimatedWeeksFromStart || 24);

  const activeOrigin = getOriginCountry(userProfile.nationality || userProfile.localCurrency || 'IND');

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xs space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 flex items-center space-x-1">
              <CalendarClock className="w-3 h-3" />
              <span>Dynamic Consular Progress Timeline</span>
            </span>
            <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">
              Live Forecast
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center space-x-2">
            <span>{activePathway.flagEmoji} {activePathway.countryName} Visa & PR Roadmap</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Dynamic milestone tracker projecting remaining embassy steps, biometric windows, and estimated approval dates for candidate <span className="font-bold text-slate-900 dark:text-white">{userProfile.fullName}</span> ({activeOrigin.flagEmoji} {activeOrigin.name}).
          </p>
        </div>

        {/* Pathway Switcher & Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {availablePathways.length > 1 && (
            <div className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-800 p-2 rounded-2xl border border-slate-200 dark:border-slate-700">
              <Compass className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <select
                value={selectedPathwayId}
                onChange={(e) => setSelectedPathwayId(e.target.value)}
                className="bg-transparent text-slate-900 dark:text-white text-xs font-bold focus:outline-none cursor-pointer max-w-[220px] truncate"
              >
                {availablePathways.map(p => (
                  <option key={p.pathwayId} value={p.pathwayId} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                    {p.pathwayName}
                  </option>
                ))}
              </select>
            </div>
          )}

          {activePathway.fastTrackAvailable && (
            <button
              onClick={() => setIsFastTrack(!isFastTrack)}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center space-x-1.5 transition-all cursor-pointer border ${
                isFastTrack
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Zap className={`w-3.5 h-3.5 ${isFastTrack ? 'text-slate-950 fill-slate-950' : 'text-amber-500'}`} />
              <span>{isFastTrack ? '⚡ Priority Track (Active)' : 'Simulate Priority / Premium Queue'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Summary KPI Matrix Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Progress % */}
        <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/80 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-400">Roadmap Progress</span>
            <span className="text-xs font-black text-blue-600 dark:text-blue-400 font-mono">{progressPercent}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
            {completedCount} of {totalSteps} statutory milestones fulfilled
          </p>
        </div>

        {/* Estimated Final Approval Window */}
        <div className="bg-blue-50/70 dark:bg-blue-950/40 p-4 rounded-2xl border border-blue-200 dark:border-blue-800/80 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300">Estimated Visa Grant</span>
            <CalendarCheck2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <p className="text-lg font-black text-slate-900 dark:text-white font-mono">
            {finalApprovalDate.formatted}
          </p>
          <p className="text-[11px] text-blue-700 dark:text-blue-300 font-semibold font-mono">
            ~{finalApprovalDate.weeksAway} weeks ({isFastTrack ? 'Accelerated Queue' : activePathway.standardProcessingMonths})
          </p>
        </div>

        {/* Next Action Gate */}
        <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/80 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-400">Immediate Action Item</span>
            <Hourglass className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
            Step {nextPendingStep.stepNumber}: {nextPendingStep.title}
          </p>
          <p className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold font-mono">
            Target Due: {nextStepDate.formatted} (~{nextStepDate.daysAway} days)
          </p>
        </div>

        {/* Pathway Success Baseline */}
        <div className="bg-emerald-50/70 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800/80 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Stream Viability</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="text-lg font-black text-emerald-900 dark:text-emerald-200">
            {activePathway.typicalSuccessRate}
          </p>
          <p className="text-[11px] text-emerald-700 dark:text-emerald-300 font-medium truncate">
            {activePathway.streamType}
          </p>
        </div>
      </div>

      {/* Interactive Timeline Stream */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-2">
            <Timer className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Step-by-Step Consular Sequence</span>
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Click any milestone to mark progress or audit document readiness
          </span>
        </div>

        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 sm:ml-6 space-y-6 sm:space-y-8 pl-6 sm:pl-8 py-2">
          {activePathway.steps.map((step) => {
            const isCompleted = completedStepIds.has(step.id);
            const stepDate = calculateMilestoneDate(step.estimatedWeeksFromStart);

            // Document readiness check
            const allDocsPresent = step.requiredDocumentCategories.every(cat => verifiedDocCategories.has(cat));
            const someDocsPresent = step.requiredDocumentCategories.some(cat => verifiedDocCategories.has(cat));

            return (
              <div key={step.id} className="relative group">
                {/* Node Bullet Indicator */}
                <button
                  onClick={() => toggleStepCompletion(step.id)}
                  className={`absolute -left-[35px] sm:-left-[43px] top-1 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer shadow-xs ${
                    isCompleted
                      ? 'bg-emerald-600 border-emerald-500 text-white dark:bg-emerald-600'
                      : step.isConsularGate
                      ? 'bg-blue-600 border-blue-400 text-white ring-4 ring-blue-100 dark:ring-blue-900/40'
                      : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-blue-500'
                  }`}
                  title={isCompleted ? 'Mark step as pending' : 'Mark step as completed'}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4 stroke-[3]" />
                  ) : (
                    <span className="text-xs font-bold font-mono">{step.stepNumber}</span>
                  )}
                </button>

                {/* Milestone Content Card */}
                <div className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                  isCompleted
                    ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/60'
                    : step.isConsularGate
                    ? 'bg-blue-50/50 dark:bg-slate-800/90 border-blue-300 dark:border-blue-700/70 shadow-xs'
                    : 'bg-slate-50/80 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/70 hover:border-slate-300'
                }`}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-200/70 dark:border-slate-700/60 pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider font-mono ${
                        isCompleted
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
                      }`}>
                        Stage 0{step.stepNumber}
                      </span>
                      <h4 className={`text-base font-bold ${
                        isCompleted ? 'text-emerald-950 dark:text-emerald-200 line-through opacity-80' : 'text-slate-900 dark:text-white'
                      }`}>
                        {step.title}
                      </h4>
                      {step.isConsularGate && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300 flex items-center space-x-1">
                          <Lock className="w-2.5 h-2.5" />
                          <span>Consular Gate</span>
                        </span>
                      )}
                    </div>

                    {/* Timeline Date Tag */}
                    <div className="flex items-center space-x-2 text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span className="font-semibold">{stepDate.formatted}</span>
                      <span className="text-[11px] text-slate-400 dark:text-slate-400">
                        (~{step.durationWeeks}w duration)
                      </span>
                    </div>
                  </div>

                  {/* Body Details */}
                  <div className="mt-3 space-y-3">
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                      {step.shortDescription}
                    </p>

                    {/* Governing Authority & Actionable Tip */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 flex items-start space-x-2">
                        <Globe2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                        <div>
                          <strong className="text-[11px] uppercase tracking-wider text-slate-400 block font-semibold">
                            Governing Authority
                          </strong>
                          <span className="font-medium text-slate-900 dark:text-slate-100">{step.governingAuthority}</span>
                        </div>
                      </div>

                      <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 flex items-start space-x-2">
                        <Info className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" />
                        <div>
                          <strong className="text-[11px] uppercase tracking-wider text-slate-400 block font-semibold">
                            Strategic Directive
                          </strong>
                          <span className="font-medium text-slate-900 dark:text-slate-100">{step.criticalTips}</span>
                        </div>
                      </div>
                    </div>

                    {/* Document Vault Alignment Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
                          Prerequisite Vault Records:
                        </span>
                        {step.requiredDocumentCategories.map(cat => {
                          const isCatVerified = verifiedDocCategories.has(cat);
                          return (
                            <span
                              key={cat}
                              className={`px-2 py-0.5 rounded-md font-mono font-medium flex items-center space-x-1 ${
                                isCatVerified
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                                  : 'bg-slate-200/80 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {isCatVerified ? <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" /> : <AlertCircle className="w-3 h-3 text-slate-400" />}
                              <span>{cat}</span>
                            </span>
                          );
                        })}
                      </div>

                      {/* Quick Shortcut Buttons */}
                      <div className="flex items-center space-x-2">
                        {onOpenUploadModal && (
                          <button
                            onClick={onOpenUploadModal}
                            className="px-3 py-1.5 rounded-lg text-[11px] font-bold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all cursor-pointer"
                          >
                            Upload Docs
                          </button>
                        )}
                        <button
                          onClick={() => toggleStepCompletion(step.id)}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer flex items-center space-x-1 ${
                            isCompleted
                              ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                              : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                          <span>{isCompleted ? 'Mark Pending' : 'Mark Milestone Done'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Export & Concierge Next Step Banner */}
      <div className="p-4 bg-slate-900 dark:bg-slate-950 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-slate-200">Consular Verification & Legal Ready</span>
          </div>
          <p className="text-xs text-slate-300">
            Generate an official signed consular report with verified timestamps and OCR audit records for embassy lodgement.
          </p>
        </div>

        {onOpenDossierExport && (
          <button
            onClick={onOpenDossierExport}
            className="px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-all flex items-center space-x-2 shrink-0 active:scale-95 cursor-pointer shadow-sm"
          >
            <span>Export Signed Dossier Report</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
