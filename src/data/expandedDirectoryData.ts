import { UniversityInstitution, SponsoringEmployer, ImmigrationExpert, VisaPathway } from '../types';

export const EXPANDED_VISA_PATHWAYS: VisaPathway[] = [
  {
    id: 'pw_can_express_entry',
    countryCode: 'CAN',
    countryName: 'Canada',
    flagEmoji: '🇨🇦',
    pathwayName: 'Express Entry (Federal Skilled Worker Program)',
    streamType: 'PERMANENT_RESIDENCY',
    feasibilityScore: 88,
    processingTimeMonths: '5 - 7 months',
    estimatedCostUSD: 1850,
    minFundsRequiredUSD: 10200, // $13,757 CAD
    requiresJobOffer: false,
    minEducation: 'Bachelors Degree + ECA (WES)',
    minExperienceYears: 1,
    keyRequirements: [
      'CLB 7+ in English (IELTS General)',
      'Educational Credential Assessment (ECA) by WES',
      'Proof of funds ($13,757 CAD for single applicant)',
      'Pass medical exam & security check'
    ],
    pros: ['Direct Permanent Residency upon arrival', 'No job offer required if CRS is high', 'Covers dependents & spouse'],
    cons: ['CRS cutoff draws are competitive (490-530 range)', 'Requires credential evaluation turnaround'],
    pathOfLeastResistance: true,
    scoreBreakdown: {
      agePoints: 28,
      educationPoints: 23,
      experiencePoints: 15,
      languagePoints: 22,
      fundsPoints: 0,
      jobOfferPoints: 0,
      totalScore: 88,
      maxPossible: 100
    }
  },
  {
    id: 'pw_deu_opportunity_card',
    countryCode: 'DEU',
    countryName: 'Germany',
    flagEmoji: '🇩🇪',
    pathwayName: 'Chancenkarte (Opportunity Card)',
    streamType: 'OPPORTUNITY_CARD',
    feasibilityScore: 92,
    processingTimeMonths: '2 - 3 months',
    estimatedCostUSD: 950,
    minFundsRequiredUSD: 12900, // €11,904 in Blocked Account
    requiresJobOffer: false,
    minEducation: 'Vocational training or University Degree recognized by ZAB',
    minExperienceYears: 2,
    keyRequirements: [
      'Minimum 6 points in German Opportunity Card points criteria',
      'Proof of funds via €11,904/year Blocked Account (Sperrkonto)',
      'German A2 OR English C1 level proficiency',
      'ZAB degree recognition or statement of comparability'
    ],
    pros: ['Fast 90-day processing time', 'Allows 20 hours/week trial work', 'No initial job offer required'],
    cons: ['Must convert to EU Blue Card within 1 year', 'Requires blocked account lockup'],
    pathOfLeastResistance: true,
    scoreBreakdown: {
      agePoints: 30,
      educationPoints: 25,
      experiencePoints: 17,
      languagePoints: 20,
      fundsPoints: 0,
      jobOfferPoints: 0,
      totalScore: 92,
      maxPossible: 100
    }
  },
  {
    id: 'pw_gbr_skilled_worker',
    countryCode: 'GBR',
    countryName: 'United Kingdom',
    flagEmoji: '🇬🇧',
    pathwayName: 'Skilled Worker Visa (Sponsorship Route)',
    streamType: 'WORK_PERMIT',
    feasibilityScore: 78,
    processingTimeMonths: '3 - 8 weeks',
    estimatedCostUSD: 3100,
    minFundsRequiredUSD: 1600, // £1,270
    requiresJobOffer: true,
    minEducation: 'A-level or equivalent / Recognized degree',
    minExperienceYears: 2,
    keyRequirements: [
      'Job offer from UK licensed sponsor with Certificate of Sponsorship (CoS)',
      'Job eligible under SOC code list with min salary (£38,700/yr)',
      'B1 English level (IELTS UKVI)',
      'NHS Health Surcharge (£1,035/year)'
    ],
    pros: ['Fast visa processing', 'Leads to Indefinite Leave to Remain (ILR) after 5 years', 'Accessible minimum funds'],
    cons: ['Strict salary threshold increase to £38,700', 'Requires employer sponsorship'],
    pathOfLeastResistance: false,
    scoreBreakdown: {
      agePoints: 25,
      educationPoints: 20,
      experiencePoints: 18,
      languagePoints: 15,
      fundsPoints: 0,
      jobOfferPoints: 0,
      totalScore: 78,
      maxPossible: 100
    }
  },
  {
    id: 'pw_lux_eu_blue_card',
    countryCode: 'LUX',
    countryName: 'Luxembourg',
    flagEmoji: '🇱🇺',
    pathwayName: 'Luxembourg EU Blue Card (High Skilled Tech)',
    streamType: 'BLUE_CARD',
    feasibilityScore: 84,
    processingTimeMonths: '1 - 3 months',
    estimatedCostUSD: 1200,
    minFundsRequiredUSD: 3000,
    requiresJobOffer: true,
    minEducation: 'Higher Education Diploma (3+ years)',
    minExperienceYears: 3,
    keyRequirements: [
      'Work contract for highly qualified employment (1+ year)',
      'Salary €61,428/yr (Shortage/ICT) or €76,785/yr (Standard)',
      'Degree recognition by Ministry of Higher Education'
    ],
    pros: ['EU mobility across Schengen after 12 months', 'Luxembourg high quality of life & tax benefits', 'Fast path to citizenship (5 years)'],
    cons: ['Limited employer market compared to DE/FR', 'High local cost of living'],
    pathOfLeastResistance: false,
    scoreBreakdown: {
      agePoints: 26,
      educationPoints: 22,
      experiencePoints: 18,
      languagePoints: 18,
      fundsPoints: 0,
      jobOfferPoints: 0,
      totalScore: 84,
      maxPossible: 100
    }
  },
  {
    id: 'pw_prt_digital_nomad',
    countryCode: 'PRT',
    countryName: 'Portugal',
    flagEmoji: '🇵🇹',
    pathwayName: 'D8 Digital Nomad Residence Visa',
    streamType: 'DIGITAL_NOMAD',
    feasibilityScore: 75,
    processingTimeMonths: '2 - 4 months',
    estimatedCostUSD: 800,
    minFundsRequiredUSD: 15000,
    requiresJobOffer: false,
    minEducation: 'High School Diploma or higher',
    minExperienceYears: 1,
    keyRequirements: [
      'Proof of remote employment contract or freelance income',
      'Monthly income at least 4x Portuguese minimum wage (€3,280/month)',
      'NIF tax number and Portuguese bank account',
      '1-year accommodation lease'
    ],
    pros: ['Access to Schengen Area', 'Path to PR/Citizenship after 5 years', 'Warm climate and high English proficiency'],
    cons: ['Requires stable $3,280/mo remote income stream', 'Long embassy appointment queues in some regions'],
    pathOfLeastResistance: false,
    scoreBreakdown: {
      agePoints: 20,
      educationPoints: 15,
      experiencePoints: 15,
      languagePoints: 15,
      fundsPoints: 10,
      jobOfferPoints: 0,
      totalScore: 75,
      maxPossible: 100
    }
  },
  {
    id: 'pw_usa_eb2_niw',
    countryCode: 'USA',
    countryName: 'United States',
    flagEmoji: '🇺🇸',
    pathwayName: 'EB-2 National Interest Waiver (NIW) Green Card',
    streamType: 'PERMANENT_RESIDENCY',
    feasibilityScore: 72,
    processingTimeMonths: '6 - 14 months (Premium Processing)',
    estimatedCostUSD: 4800,
    minFundsRequiredUSD: 12000,
    requiresJobOffer: false,
    minEducation: 'Advanced Degree (Master’s or PhD) or Exceptional Ability',
    minExperienceYears: 5,
    keyRequirements: [
      'Advanced degree (Master’s or PhD) or Bachelor’s + 5 years progressive experience',
      'Proposed endeavor of substantial merit and national importance (Dhanasar criteria)',
      'Well-positioned to advance endeavor with documented citations, patents, or industry impact',
      'Waives PERM labor certification and direct employer sponsorship requirement'
    ],
    pros: ['Direct Green Card (Permanent Residency) for applicant & family', 'No employer sponsorship or labor certification (PERM) needed', 'Self-petition allows job flexibility'],
    cons: ['Requires extensive petition documentation and letters of recommendation', 'USCIS filing fees and visa bulletin priority date backlog for certain countries'],
    pathOfLeastResistance: false,
    scoreBreakdown: {
      agePoints: 22,
      educationPoints: 25,
      experiencePoints: 20,
      languagePoints: 18,
      fundsPoints: 0,
      jobOfferPoints: 0,
      totalScore: 72,
      maxPossible: 100
    }
  },
  {
    id: 'pw_aus_subclass_189',
    countryCode: 'AUS',
    countryName: 'Australia',
    flagEmoji: '🇦🇺',
    pathwayName: 'Skilled Independent Visa (Subclass 189)',
    streamType: 'PERMANENT_RESIDENCY',
    feasibilityScore: 81,
    processingTimeMonths: '4 - 9 months',
    estimatedCostUSD: 3600,
    minFundsRequiredUSD: 9500, // ~$14,500 AUD
    requiresJobOffer: false,
    minEducation: 'Bachelors Degree + Skills Assessment (ACS / Engineers Australia)',
    minExperienceYears: 3,
    keyRequirements: [
      'Occupation on Medium and Long-term Strategic Skills List (MLTSSL)',
      'Positive skills assessment from authorized assessing body (ACS/Engineers Australia/VETASSESS)',
      'Minimum 65 points in Points Test (Age, English, Education, Experience)',
      'Competent English (IELTS 6.0+ minimum; 8.0+ for Superior 20 points)'
    ],
    pros: ['Direct Australian Permanent Residency with Medicare coverage', 'No employer or state nomination required', 'Freedom to live and work anywhere in Australia'],
    cons: ['Invitation rounds are highly competitive (85+ points typically needed for ICT)', 'Skills assessment fees and verification lead times'],
    pathOfLeastResistance: false,
    scoreBreakdown: {
      agePoints: 30,
      educationPoints: 20,
      experiencePoints: 15,
      languagePoints: 20,
      fundsPoints: 0,
      jobOfferPoints: 0,
      totalScore: 81,
      maxPossible: 100
    }
  },
  // -------------------------------------------------------------
  // 8. NETHERLANDS (NLD) - Kennismigrant & Zoekjaar Pathways
  // -------------------------------------------------------------
  {
    id: 'pw_nld_kennismigrant',
    countryCode: 'NLD',
    countryName: 'Netherlands',
    flagEmoji: '🇳🇱',
    pathwayName: 'Highly Skilled Migrant Scheme (Kennismigrant)',
    streamType: 'WORK_PERMIT',
    feasibilityScore: 89,
    processingTimeMonths: '2 - 4 weeks (Fast-Track IND)',
    estimatedCostUSD: 1100,
    minFundsRequiredUSD: 3500,
    requiresJobOffer: true,
    minEducation: 'Bachelors Degree or Higher',
    minExperienceYears: 2,
    keyRequirements: [
      'Employment contract with an IND-recognized sponsor employer',
      'Salary threshold: €3,923/month (under 30) or €5,331/month (age 30+)',
      'Valid passport and degree diploma evaluation by Nuffic',
      'Eligible for the Dutch 30% Tax Ruling expat reimbursement'
    ],
    pros: [
      'Ultra-fast 2-4 week visa adjudication via IND recognized sponsors',
      'Attractive 30% tax facility reducing effective taxable income',
      'High English fluency across Amsterdam, Eindhoven, and Rotterdam tech hubs',
      'Path to Dutch Permanent Residence or EU citizenship after 5 years'
    ],
    cons: [
      'Requires verified job offer from an IND-certified Dutch employer',
      'High demand and competitive rental housing market in Randstad area'
    ],
    pathOfLeastResistance: false,
    scoreBreakdown: {
      agePoints: 28,
      educationPoints: 22,
      experiencePoints: 18,
      languagePoints: 21,
      fundsPoints: 0,
      jobOfferPoints: 0,
      totalScore: 89,
      maxPossible: 100
    }
  },
  {
    id: 'pw_nld_zoekjaar',
    countryCode: 'NLD',
    countryName: 'Netherlands',
    flagEmoji: '🇳🇱',
    pathwayName: 'Orientation Year for Highly Educated Persons (Zoekjaar)',
    streamType: 'WORK_PERMIT',
    feasibilityScore: 91,
    processingTimeMonths: '4 - 8 weeks',
    estimatedCostUSD: 240,
    minFundsRequiredUSD: 14500, // ~€13,500 proof of living funds
    requiresJobOffer: false,
    minEducation: 'Master / PhD from Top 200 Global University or Dutch Institution',
    minExperienceYears: 0,
    keyRequirements: [
      'Graduated within the past 3 years from a top 200 global university (QS/THE/ARWU)',
      'Nuffic evaluation of foreign degree or Dutch university graduation',
      'Proof of living funds for the 1-year duration',
      'No Dutch language requirement'
    ],
    pros: [
      '1-year open work permit with complete labor market freedom without sponsorship',
      'Reduced salary threshold (€2,801/month) when transitioning to Kennismigrant permit',
      'Permits trial freelancing, startups, and full-time employment'
    ],
    cons: [
      'Strict 3-year post-graduation window from an eligible top 200 institution',
      'Must secure long-term sponsorship within the 1-year window'
    ],
    pathOfLeastResistance: true,
    scoreBreakdown: {
      agePoints: 30,
      educationPoints: 25,
      experiencePoints: 16,
      languagePoints: 20,
      fundsPoints: 0,
      jobOfferPoints: 0,
      totalScore: 91,
      maxPossible: 100
    }
  },
  // -------------------------------------------------------------
  // 9. IRELAND (IRL) - Critical Skills Employment Permit (CSEP)
  // -------------------------------------------------------------
  {
    id: 'pw_irl_csep',
    countryCode: 'IRL',
    countryName: 'Ireland',
    flagEmoji: '🇮🇪',
    pathwayName: 'Critical Skills Employment Permit (CSEP) & Stamp 4 PR',
    streamType: 'WORK_PERMIT',
    feasibilityScore: 86,
    processingTimeMonths: '4 - 8 weeks',
    estimatedCostUSD: 1250,
    minFundsRequiredUSD: 3000,
    requiresJobOffer: true,
    minEducation: 'Recognized Bachelor Degree or higher',
    minExperienceYears: 2,
    keyRequirements: [
      'Job offer in occupation on the Critical Skills Occupations List (ICT, Engineering, BioTech, Finance)',
      'Minimum salary €38,000/yr (with degree) or €64,000/yr (all occupations)',
      'Zero Labor Market Needs Test required for Critical Skills roles',
      'Employment contract for at least 2 years'
    ],
    pros: [
      'Fastest path to Irish Permanent Residency: Eligible for Stamp 4 PR after only 21 months',
      'Immediate family reunification rights with spousal work rights on Stamp 1G',
      'Major global tech hub (Silicon Docks - Google, Meta, Apple, Stripe EU HQs)',
      'English-speaking EU member state with direct access to EU single market'
    ],
    cons: [
      'Dublin housing market vacancy is tight',
      'Requires employment offer with qualifying critical skills job description'
    ],
    pathOfLeastResistance: false,
    scoreBreakdown: {
      agePoints: 27,
      educationPoints: 22,
      experiencePoints: 18,
      languagePoints: 19,
      fundsPoints: 0,
      jobOfferPoints: 0,
      totalScore: 86,
      maxPossible: 100
    }
  },
  {
    id: 'pw_irl_stamp1g',
    countryCode: 'IRL',
    countryName: 'Ireland',
    flagEmoji: '🇮🇪',
    pathwayName: 'Third Level Graduate Scheme (Stamp 1G)',
    streamType: 'STUDY_PERMIT',
    feasibilityScore: 88,
    processingTimeMonths: '2 - 4 weeks',
    estimatedCostUSD: 330,
    minFundsRequiredUSD: 12000,
    requiresJobOffer: false,
    minEducation: 'NFQ Level 8 (Honours Bachelor) or Level 9 (Masters) in Ireland',
    minExperienceYears: 0,
    keyRequirements: [
      'Graduation award from a recognized Irish higher education institution',
      'Valid Irish Residence Permit (IRP) card and passport',
      'Clean police record and proof of medical insurance'
    ],
    pros: [
      'Up to 24 months full-time working permission in Ireland for Masters/PhD graduates',
      'Seamless transition into Critical Skills Employment Permit (CSEP) with employer',
      'Full legal right to work up to 40 hours per week in tech and corporate sectors'
    ],
    cons: [
      'Requires completed on-campus degree from an Irish accredited university',
      'Non-renewable beyond the 24-month duration'
    ],
    pathOfLeastResistance: false,
    scoreBreakdown: {
      agePoints: 29,
      educationPoints: 24,
      experiencePoints: 15,
      languagePoints: 20,
      fundsPoints: 0,
      jobOfferPoints: 0,
      totalScore: 88,
      maxPossible: 100
    }
  },
  // -------------------------------------------------------------
  // 10. UNITED ARAB EMIRATES (ARE) - Golden Visa & Green Visa
  // -------------------------------------------------------------
  {
    id: 'pw_are_golden_visa',
    countryCode: 'ARE',
    countryName: 'United Arab Emirates',
    flagEmoji: '🇦🇪',
    pathwayName: 'Dubai 10-Year Golden Visa (Specialist Talent & AI Executives)',
    streamType: 'PERMANENT_RESIDENCY',
    feasibilityScore: 85,
    processingTimeMonths: '1 - 3 weeks',
    estimatedCostUSD: 1600,
    minFundsRequiredUSD: 8500,
    requiresJobOffer: false,
    minEducation: 'Bachelors Degree or Recognized Professional Accreditation',
    minExperienceYears: 3,
    keyRequirements: [
      'Qualifying category: Executive (AED 30,000+ salary), AI/Tech Talent, PhD, or Specialist',
      'Ministry of Human Resources & Emiratisation (MOHRE) work permit or professional nomination',
      'Comprehensive medical fitness test in UAE and valid health insurance',
      'Equated degree certificate by Ministry of Higher Education'
    ],
    pros: [
      '10-year self-sponsored renewable long-term residency without local sponsor',
      '0% personal income tax and 100% foreign business ownership',
      'Allows staying outside UAE for more than 6 months without losing residency status',
      'Sponsors spouse, children of any age, and domestic helpers with ease'
    ],
    cons: [
      'AED 30,000/mo ($8,170 USD) salary threshold for executive employment category',
      'Fast-paced living costs in prime Dubai and Abu Dhabi areas'
    ],
    pathOfLeastResistance: true,
    scoreBreakdown: {
      agePoints: 28,
      educationPoints: 23,
      experiencePoints: 18,
      languagePoints: 16,
      fundsPoints: 0,
      jobOfferPoints: 0,
      totalScore: 85,
      maxPossible: 100
    }
  },
  {
    id: 'pw_are_green_visa',
    countryCode: 'ARE',
    countryName: 'United Arab Emirates',
    flagEmoji: '🇦🇪',
    pathwayName: 'UAE 5-Year Green Visa (Skilled Freelancer & Self-Employed)',
    streamType: 'DIGITAL_NOMAD',
    feasibilityScore: 83,
    processingTimeMonths: '1 - 2 weeks',
    estimatedCostUSD: 950,
    minFundsRequiredUSD: 6000,
    requiresJobOffer: false,
    minEducation: 'Bachelor’s Degree or Specialized Diploma',
    minExperienceYears: 2,
    keyRequirements: [
      'Freelance / self-employment permit issued by MOHRE or Free Zone authority',
      'Proof of annual income from self-employment of at least AED 360,000 ($98,000 USD) for 2 years OR proof of financial solvency',
      'Valid bachelor degree or specialized diploma',
      'Health insurance policy coverage in UAE'
    ],
    pros: [
      '5-year self-sponsored residency without an employer or national sponsor',
      '6-month flexible grace period post-residence cancellation or expiry to find new status',
      'Easy sponsorship of first-degree relatives and family members for 5 full years'
    ],
    cons: [
      'Annual freelance license renewal fees in selected free zones',
      'Must maintain valid health insurance coverage'
    ],
    pathOfLeastResistance: false,
    scoreBreakdown: {
      agePoints: 26,
      educationPoints: 21,
      experiencePoints: 17,
      languagePoints: 19,
      fundsPoints: 0,
      jobOfferPoints: 0,
      totalScore: 83,
      maxPossible: 100
    }
  }
];

export const EXPANDED_UNIVERSITIES: UniversityInstitution[] = [
  // -------------------------------------------------------------
  // 1. CANADA (CAN) - Post-Study Work Permit (PGWP up to 3 Years)
  // -------------------------------------------------------------
  {
    id: 'uni_toronto',
    name: 'University of Toronto',
    country: 'CAN',
    countryName: 'Canada',
    city: 'Toronto, Ontario',
    rankWorld: 21,
    tuitionFeeRangeUSD: '$38,000 - $48,000 / year',
    acceptanceRate: '43%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['Master of Science in Applied Computing (MScAC)', 'Master of Engineering (Software)', 'Full-Time MBA (Rotman)'],
    intakeMonths: ['September (Fall)', 'January (Winter)'],
    accreditedStatus: true
  },
  {
    id: 'uni_mcgill',
    name: 'McGill University',
    country: 'CAN',
    countryName: 'Canada',
    city: 'Montreal, Quebec',
    rankWorld: 30,
    tuitionFeeRangeUSD: '$26,000 - $36,000 / year',
    acceptanceRate: '46%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['M.Sc. Computer Science (Mila AI Institute)', 'M.Eng. Electrical & Computer Engineering', 'Master of Management in Analytics'],
    intakeMonths: ['September', 'January'],
    accreditedStatus: true
  },
  {
    id: 'uni_ubc',
    name: 'University of British Columbia (UBC)',
    country: 'CAN',
    countryName: 'Canada',
    city: 'Vancouver, BC',
    rankWorld: 34,
    tuitionFeeRangeUSD: '$32,000 - $42,000 / year',
    acceptanceRate: '52%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['Master of Data Science (MDS)', 'M.Sc. Computer Science', 'Master of Engineering Leadership (MEL)'],
    intakeMonths: ['September', 'May'],
    accreditedStatus: true
  },
  {
    id: 'uni_waterloo',
    name: 'University of Waterloo',
    country: 'CAN',
    countryName: 'Canada',
    city: 'Waterloo, Ontario',
    rankWorld: 112,
    tuitionFeeRangeUSD: '$24,000 - $34,000 / year',
    acceptanceRate: '53%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['Master of Mathematics in Computer Science', 'Master of Engineering Co-op (ECE)', 'Master of Data Science & Artificial Intelligence'],
    intakeMonths: ['September', 'January', 'May'],
    accreditedStatus: true
  },
  {
    id: 'uni_alberta',
    name: 'University of Alberta',
    country: 'CAN',
    countryName: 'Canada',
    city: 'Edmonton, Alberta',
    rankWorld: 111,
    tuitionFeeRangeUSD: '$18,000 - $26,000 / year',
    acceptanceRate: '58%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['M.Sc. Computing Science (Amii Reinforcement Learning)', 'M.Eng. Petroleum & Renewable Energy', 'Master of Science in Internetworking'],
    intakeMonths: ['September', 'January'],
    accreditedStatus: true
  },
  {
    id: 'uni_mcmaster',
    name: 'McMaster University',
    country: 'CAN',
    countryName: 'Canada',
    city: 'Hamilton, Ontario',
    rankWorld: 189,
    tuitionFeeRangeUSD: '$22,000 - $30,000 / year',
    acceptanceRate: '59%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['Master of Engineering in Computing & Software', 'Master of Biomedical Discovery', 'Master of Technology Entrepreneurship'],
    intakeMonths: ['September', 'January'],
    accreditedStatus: true
  },

  // -------------------------------------------------------------
  // 2. GERMANY (DEU) - Post-Study Job Seeker Visa (18 Months / 1.5 Years)
  // -------------------------------------------------------------
  {
    id: 'uni_tum',
    name: 'Technical University of Munich (TUM)',
    country: 'DEU',
    countryName: 'Germany',
    city: 'Munich, Bavaria',
    rankWorld: 28,
    tuitionFeeRangeUSD: '$4,000 - $6,000 / year',
    acceptanceRate: '18%',
    postStudyWorkPermitYears: 1.5,
    topPrograms: ['M.Sc. Informatics / Computer Science (English)', 'M.Sc. Data Engineering and Analytics', 'M.Sc. Management and Technology (TUM-BWL)'],
    intakeMonths: ['October (Winter)', 'April (Summer)'],
    accreditedStatus: true
  },
  {
    id: 'uni_lmu_munich',
    name: 'Ludwig Maximilian University of Munich (LMU)',
    country: 'DEU',
    countryName: 'Germany',
    city: 'Munich, Bavaria',
    rankWorld: 54,
    tuitionFeeRangeUSD: '$350 - $1,500 / year (State Subsidized)',
    acceptanceRate: '22%',
    postStudyWorkPermitYears: 1.5,
    topPrograms: ['M.Sc. Data Science (Elite Graduate Program)', 'M.Sc. Economics (English Track)', 'M.Sc. Software Engineering'],
    intakeMonths: ['October (Winter)'],
    accreditedStatus: true
  },
  {
    id: 'uni_heidelberg',
    name: 'Heidelberg University',
    country: 'DEU',
    countryName: 'Germany',
    city: 'Heidelberg, Baden-Württemberg',
    rankWorld: 87,
    tuitionFeeRangeUSD: '$3,200 - $4,000 / year',
    acceptanceRate: '25%',
    postStudyWorkPermitYears: 1.5,
    topPrograms: ['M.Sc. Scientific Computing', 'M.Sc. Translational Medical Research', 'M.Sc. Physics (English)'],
    intakeMonths: ['October (Winter)', 'April (Summer)'],
    accreditedStatus: true
  },
  {
    id: 'uni_rwth_aachen',
    name: 'RWTH Aachen University',
    country: 'DEU',
    countryName: 'Germany',
    city: 'Aachen, North Rhine-Westphalia',
    rankWorld: 106,
    tuitionFeeRangeUSD: '$700 - $1,800 / year (Semester Fee)',
    acceptanceRate: '28%',
    postStudyWorkPermitYears: 1.5,
    topPrograms: ['M.Sc. Computer Science', 'M.Sc. Automotive Engineering', 'M.Sc. Robotic Systems Engineering'],
    intakeMonths: ['October (Winter)', 'April (Summer)'],
    accreditedStatus: true
  },
  {
    id: 'uni_kit',
    name: 'Karlsruhe Institute of Technology (KIT)',
    country: 'DEU',
    countryName: 'Germany',
    city: 'Karlsruhe, Baden-Württemberg',
    rankWorld: 119,
    tuitionFeeRangeUSD: '$3,200 - $4,200 / year',
    acceptanceRate: '30%',
    postStudyWorkPermitYears: 1.5,
    topPrograms: ['M.Sc. Electrical Engineering and Information Tech', 'M.Sc. Energy Technologies (ENTECH)', 'M.Sc. Computer Science'],
    intakeMonths: ['October (Winter)', 'April (Summer)'],
    accreditedStatus: true
  },
  {
    id: 'uni_tu_berlin',
    name: 'Technical University of Berlin (TU Berlin)',
    country: 'DEU',
    countryName: 'Germany',
    city: 'Berlin',
    rankWorld: 154,
    tuitionFeeRangeUSD: '$750 / year (Administrative contribution)',
    acceptanceRate: '35%',
    postStudyWorkPermitYears: 1.5,
    topPrograms: ['M.Sc. Computer Science (Informatik)', 'M.Sc. Global Production Engineering', 'M.Sc. Information Systems Management'],
    intakeMonths: ['October (Winter)', 'April (Summer)'],
    accreditedStatus: true
  },

  // -------------------------------------------------------------
  // 3. UNITED KINGDOM (GBR) - Graduate Route Visa (2 Years / 3 for PhD)
  // -------------------------------------------------------------
  {
    id: 'uni_oxford',
    name: 'University of Oxford',
    country: 'GBR',
    countryName: 'United Kingdom',
    city: 'Oxford, England',
    rankWorld: 3,
    tuitionFeeRangeUSD: '$36,000 - $52,000 / year',
    acceptanceRate: '14%',
    postStudyWorkPermitYears: 2,
    topPrograms: ['M.Sc. Advanced Computer Science', 'M.Sc. Statistical Science', 'M.Sc. Financial Economics (Saïd)'],
    intakeMonths: ['October (Michaelmas)'],
    accreditedStatus: true
  },
  {
    id: 'uni_cambridge',
    name: 'University of Cambridge',
    country: 'GBR',
    countryName: 'United Kingdom',
    city: 'Cambridge, England',
    rankWorld: 2,
    tuitionFeeRangeUSD: '$38,000 - $54,000 / year',
    acceptanceRate: '16%',
    postStudyWorkPermitYears: 2,
    topPrograms: ['M.Phil in Advanced Computer Science', 'M.Phil in Machine Learning and Machine Intelligence', 'Master of Finance'],
    intakeMonths: ['October'],
    accreditedStatus: true
  },
  {
    id: 'uni_imperial',
    name: 'Imperial College London',
    country: 'GBR',
    countryName: 'United Kingdom',
    city: 'London, England',
    rankWorld: 6,
    tuitionFeeRangeUSD: '$42,000 - $56,000 / year',
    acceptanceRate: '15%',
    postStudyWorkPermitYears: 2,
    topPrograms: ['M.Sc. Computing (Artificial Intelligence and ML)', 'M.Sc. Health Data Analytics and Machine Learning', 'M.Sc. Sustainable Energy Futures'],
    intakeMonths: ['October'],
    accreditedStatus: true
  },
  {
    id: 'uni_ucl',
    name: 'University College London (UCL)',
    country: 'GBR',
    countryName: 'United Kingdom',
    city: 'London, England',
    rankWorld: 9,
    tuitionFeeRangeUSD: '$34,000 - $46,000 / year',
    acceptanceRate: '30%',
    postStudyWorkPermitYears: 2,
    topPrograms: ['M.Sc. Software Systems Engineering', 'M.Sc. Financial Risk Management', 'M.Sc. Data Science and Public Policy'],
    intakeMonths: ['September'],
    accreditedStatus: true
  },
  {
    id: 'uni_edinburgh',
    name: 'University of Edinburgh',
    country: 'GBR',
    countryName: 'United Kingdom',
    city: 'Edinburgh, Scotland',
    rankWorld: 27,
    tuitionFeeRangeUSD: '$28,000 - $38,000 / year',
    acceptanceRate: '40%',
    postStudyWorkPermitYears: 2,
    topPrograms: ['M.Sc. Artificial Intelligence', 'M.Sc. High Performance Computing with Data Science', 'M.Sc. Cognitive Science'],
    intakeMonths: ['September'],
    accreditedStatus: true
  },
  {
    id: 'uni_manchester',
    name: 'University of Manchester',
    country: 'GBR',
    countryName: 'United Kingdom',
    city: 'Manchester, England',
    rankWorld: 32,
    tuitionFeeRangeUSD: '$30,000 - $40,000 / year',
    acceptanceRate: '56%',
    postStudyWorkPermitYears: 2,
    topPrograms: ['M.Sc. Advanced Computer Science (Cyber Security)', 'M.Sc. Renewable Energy and Clean Technology', 'M.Sc. International Business and Management'],
    intakeMonths: ['September'],
    accreditedStatus: true
  },

  // -------------------------------------------------------------
  // 4. LUXEMBOURG (LUX) - Post-Grad Job Search Permit (Up to 2 Years)
  // -------------------------------------------------------------
  {
    id: 'uni_luxembourg',
    name: 'University of Luxembourg (Uni.lu)',
    country: 'LUX',
    countryName: 'Luxembourg',
    city: 'Esch-sur-Alzette (Belval)',
    rankWorld: 193,
    tuitionFeeRangeUSD: '$800 - $1,800 / year',
    acceptanceRate: '32%',
    postStudyWorkPermitYears: 2,
    topPrograms: ['Master in High-Performance Computing (HPC-AI)', 'Master in Information and Computer Sciences (MICS)', 'Master of Science in Quantitative Finance and Risk Management', 'Master in Technopreneurship'],
    intakeMonths: ['September (Winter)', 'February (Summer)'],
    accreditedStatus: true
  },
  {
    id: 'uni_lux_sb',
    name: 'Luxembourg School of Business (LSB)',
    country: 'LUX',
    countryName: 'Luxembourg',
    city: 'Luxembourg City',
    rankWorld: 420,
    tuitionFeeRangeUSD: '$16,000 - $22,000 / program',
    acceptanceRate: '45%',
    postStudyWorkPermitYears: 2,
    topPrograms: ['Master in Management (MiM) with Financial Center Internship', 'Weekend Executive MBA (AACSB Accredited)', 'Master in Digital Transformation'],
    intakeMonths: ['September', 'March'],
    accreditedStatus: true
  },
  {
    id: 'uni_lux_lunex',
    name: 'LUNEX International University of Health & Sports',
    country: 'LUX',
    countryName: 'Luxembourg',
    city: 'Differdange',
    rankWorld: 550,
    tuitionFeeRangeUSD: '$9,000 - $12,500 / year',
    acceptanceRate: '55%',
    postStudyWorkPermitYears: 2,
    topPrograms: ['M.Sc. Digital Health & Sports Analytics', 'M.Sc. Physiotherapy & Clinical Rehab', 'M.Sc. Sports Management and Digitalization'],
    intakeMonths: ['October', 'April'],
    accreditedStatus: true
  },

  // -------------------------------------------------------------
  // 5. PORTUGAL (PRT) - Job Search / Post-Study Visa (1 Year + Renewable)
  // -------------------------------------------------------------
  {
    id: 'uni_porto',
    name: 'University of Porto (Universidade do Porto)',
    country: 'PRT',
    countryName: 'Portugal',
    city: 'Porto',
    rankWorld: 274,
    tuitionFeeRangeUSD: '$3,500 - $5,500 / year (International)',
    acceptanceRate: '42%',
    postStudyWorkPermitYears: 1.5,
    topPrograms: ['Master in Informatics and Computing Engineering (FEUP)', 'Master in Data Science and Advanced Analytics', 'Master in Bioengineering'],
    intakeMonths: ['September (1st Phase)', 'January (2nd Phase)'],
    accreditedStatus: true
  },
  {
    id: 'uni_lisboa',
    name: 'University of Lisbon (Instituto Superior Técnico - IST)',
    country: 'PRT',
    countryName: 'Portugal',
    city: 'Lisbon',
    rankWorld: 335,
    tuitionFeeRangeUSD: '$4,000 - $6,500 / year',
    acceptanceRate: '38%',
    postStudyWorkPermitYears: 1.5,
    topPrograms: ['M.Sc. Computer Science and Engineering (IST)', 'M.Sc. Telecommunications and Informatics', 'Master in Energy Engineering and Management'],
    intakeMonths: ['September', 'February'],
    accreditedStatus: true
  },
  {
    id: 'uni_nova_lisboa',
    name: 'NOVA University of Lisbon (NOVA SBE & NOVA IMS)',
    country: 'PRT',
    countryName: 'Portugal',
    city: 'Lisbon / Carcavelos',
    rankWorld: 388,
    tuitionFeeRangeUSD: '$6,000 - $14,000 / year',
    acceptanceRate: '35%',
    postStudyWorkPermitYears: 1.5,
    topPrograms: ['M.Sc. Business Analytics & Data Science (NOVA IMS)', 'Master in Finance (Triple Crown NOVA SBE)', 'M.Sc. Software Engineering and Digital Systems'],
    intakeMonths: ['September', 'January'],
    accreditedStatus: true
  },
  {
    id: 'uni_coimbra',
    name: 'University of Coimbra',
    country: 'PRT',
    countryName: 'Portugal',
    city: 'Coimbra',
    rankWorld: 439,
    tuitionFeeRangeUSD: '$3,200 - $4,800 / year',
    acceptanceRate: '50%',
    postStudyWorkPermitYears: 1.5,
    topPrograms: ['Master in Informatics Engineering (FCTUC)', 'Master in Biomedical Engineering', 'Master in International Law and European Studies'],
    intakeMonths: ['September', 'February'],
    accreditedStatus: true
  },

  // -------------------------------------------------------------
  // 6. UNITED STATES (USA) - OPT / STEM OPT (1 to 3 Years)
  // -------------------------------------------------------------
  {
    id: 'uni_mit',
    name: 'Massachusetts Institute of Technology (MIT)',
    country: 'USA',
    countryName: 'United States',
    city: 'Cambridge, Massachusetts',
    rankWorld: 1,
    tuitionFeeRangeUSD: '$58,000 - $62,000 / year',
    acceptanceRate: '4%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['M.Eng. Electrical Engineering and Computer Science (EECS)', 'Master of Business Analytics (MBAn - STEM)', 'M.Sc. Computation for Design and Optimization'],
    intakeMonths: ['September (Fall)'],
    accreditedStatus: true
  },
  {
    id: 'uni_stanford',
    name: 'Stanford University',
    country: 'USA',
    countryName: 'United States',
    city: 'Stanford, California (Silicon Valley)',
    rankWorld: 5,
    tuitionFeeRangeUSD: '$56,000 - $64,000 / year',
    acceptanceRate: '4%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['M.Sc. Computer Science (AI / Systems)', 'M.Sc. Management Science and Engineering (MS&E - STEM)', 'Master of Science in Statistics (Data Science)'],
    intakeMonths: ['September'],
    accreditedStatus: true
  },
  {
    id: 'uni_cmu',
    name: 'Carnegie Mellon University (CMU)',
    country: 'USA',
    countryName: 'United States',
    city: 'Pittsburgh, Pennsylvania',
    rankWorld: 52,
    tuitionFeeRangeUSD: '$52,000 - $59,000 / year',
    acceptanceRate: '11%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['Master of Science in Computer Science (SCS)', 'Master of Information Technology Strategy (MITS)', 'Master of Science in Computational Data Science (MCDS)'],
    intakeMonths: ['August (Fall)', 'January (Spring)'],
    accreditedStatus: true
  },
  {
    id: 'uni_uc_berkeley',
    name: 'University of California, Berkeley (UC Berkeley)',
    country: 'USA',
    countryName: 'United States',
    city: 'Berkeley, California',
    rankWorld: 10,
    tuitionFeeRangeUSD: '$34,000 - $48,000 / year',
    acceptanceRate: '12%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['Master of Engineering (EECS - STEM)', 'Master of Information and Data Science (MIDS)', 'Master of Financial Engineering (Haas)'],
    intakeMonths: ['August (Fall)'],
    accreditedStatus: true
  },
  {
    id: 'uni_gatech',
    name: 'Georgia Institute of Technology (Georgia Tech)',
    country: 'USA',
    countryName: 'United States',
    city: 'Atlanta, Georgia',
    rankWorld: 97,
    tuitionFeeRangeUSD: '$29,000 - $35,000 / year',
    acceptanceRate: '16%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['M.Sc. Computer Science (Machine Learning / Systems)', 'M.Sc. Analytics (Interdisciplinary STEM)', 'M.Sc. Cybersecurity'],
    intakeMonths: ['August (Fall)', 'January (Spring)'],
    accreditedStatus: true
  },
  {
    id: 'uni_purdue',
    name: 'Purdue University',
    country: 'USA',
    countryName: 'United States',
    city: 'West Lafayette, Indiana',
    rankWorld: 99,
    tuitionFeeRangeUSD: '$28,000 - $33,000 / year',
    acceptanceRate: '53%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['M.Sc. Computer and Information Technology', 'M.Sc. Industrial Engineering & Operations Research', 'Master of Science in Aviation & Aerospace Management'],
    intakeMonths: ['August', 'January'],
    accreditedStatus: true
  },

  // -------------------------------------------------------------
  // 7. AUSTRALIA (AUS) - Temporary Graduate Visa (Subclass 485 - 2 to 4 Years)
  // -------------------------------------------------------------
  {
    id: 'uni_melbourne',
    name: 'The University of Melbourne',
    country: 'AUS',
    countryName: 'Australia',
    city: 'Melbourne, Victoria',
    rankWorld: 14,
    tuitionFeeRangeUSD: '$32,000 - $44,000 / year',
    acceptanceRate: '60%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['Master of Information Technology (Computing)', 'Master of Data Science', 'Master of Engineering (Software / Biomedical)'],
    intakeMonths: ['February (Semester 1)', 'July (Semester 2)'],
    accreditedStatus: true
  },
  {
    id: 'uni_unsw',
    name: 'UNSW Sydney (University of New South Wales)',
    country: 'AUS',
    countryName: 'Australia',
    city: 'Sydney, New South Wales',
    rankWorld: 19,
    tuitionFeeRangeUSD: '$33,000 - $45,000 / year',
    acceptanceRate: '58%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['Master of Information Technology (Cybersecurity / AI)', 'Master of Engineering Science (Electrical)', 'Master of Financial Technology'],
    intakeMonths: ['February (Term 1)', 'June (Term 2)', 'September (Term 3)'],
    accreditedStatus: true
  },
  {
    id: 'uni_sydney',
    name: 'The University of Sydney',
    country: 'AUS',
    countryName: 'Australia',
    city: 'Sydney, New South Wales',
    rankWorld: 18,
    tuitionFeeRangeUSD: '$34,000 - $46,000 / year',
    acceptanceRate: '30%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['Master of Computer Science (Software Innovations)', 'Master of Complex Systems', 'Master of Professional Engineering (Renewable Energy)'],
    intakeMonths: ['February', 'August'],
    accreditedStatus: true
  },
  {
    id: 'uni_anu',
    name: 'Australian National University (ANU)',
    country: 'AUS',
    countryName: 'Australia',
    city: 'Canberra, ACT',
    rankWorld: 34,
    tuitionFeeRangeUSD: '$31,000 - $42,000 / year',
    acceptanceRate: '35%',
    postStudyWorkPermitYears: 4, // Extended regional/territory bonus
    topPrograms: ['Master of Computing (Artificial Intelligence & Machine Learning)', 'Master of Applied Cybernetics', 'Master of Financial Management'],
    intakeMonths: ['February', 'July'],
    accreditedStatus: true
  },
  {
    id: 'uni_monash',
    name: 'Monash University',
    country: 'AUS',
    countryName: 'Australia',
    city: 'Melbourne, Victoria',
    rankWorld: 42,
    tuitionFeeRangeUSD: '$30,000 - $41,000 / year',
    acceptanceRate: '40%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['Master of Artificial Intelligence', 'Master of Business Information Systems', 'Master of Cybersecurity and Cloud Computing'],
    intakeMonths: ['February', 'July'],
    accreditedStatus: true
  },
  {
    id: 'uni_uq',
    name: 'The University of Queensland (UQ)',
    country: 'AUS',
    countryName: 'Australia',
    city: 'Brisbane, Queensland',
    rankWorld: 43,
    tuitionFeeRangeUSD: '$29,000 - $39,000 / year',
    acceptanceRate: '45%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['Master of Computer Science (Management)', 'Master of Biotechnology (STEM)', 'Master of Sustainable Energy'],
    intakeMonths: ['February', 'July'],
    accreditedStatus: true
  },

  // -------------------------------------------------------------
  // 8. NETHERLANDS (NLD) - Orientation Year (Zoekjaar) 1-Year Open Work Permit
  // -------------------------------------------------------------
  {
    id: 'uni_delft_nld',
    name: 'Delft University of Technology (TU Delft)',
    country: 'NLD',
    countryName: 'Netherlands',
    city: 'Delft, South Holland',
    rankWorld: 47,
    tuitionFeeRangeUSD: '$17,000 - $22,000 / year (Non-EU)',
    acceptanceRate: '38%',
    postStudyWorkPermitYears: 1,
    topPrograms: ['M.Sc. Computer Science (Data Science & Technology)', 'M.Sc. Robotics & Autonomous Systems', 'M.Sc. Sustainable Energy Technology'],
    intakeMonths: ['September'],
    accreditedStatus: true
  },
  {
    id: 'uni_amsterdam_nld',
    name: 'University of Amsterdam (UvA)',
    country: 'NLD',
    countryName: 'Netherlands',
    city: 'Amsterdam, North Holland',
    rankWorld: 53,
    tuitionFeeRangeUSD: '$16,000 - $21,000 / year',
    acceptanceRate: '35%',
    postStudyWorkPermitYears: 1,
    topPrograms: ['M.Sc. Artificial Intelligence', 'M.Sc. Software Engineering', 'M.Sc. Quantitative Economics & Finance'],
    intakeMonths: ['September', 'February'],
    accreditedStatus: true
  },
  {
    id: 'uni_eindhoven_nld',
    name: 'Eindhoven University of Technology (TU/e - Brainport)',
    country: 'NLD',
    countryName: 'Netherlands',
    city: 'Eindhoven (Brainport High-Tech Hub)',
    rankWorld: 124,
    tuitionFeeRangeUSD: '$18,000 - $23,000 / year',
    acceptanceRate: '42%',
    postStudyWorkPermitYears: 1,
    topPrograms: ['M.Sc. Embedded Systems & Semiconductor Tech', 'M.Sc. Data Science and Artificial Intelligence', 'M.Sc. Applied Physics'],
    intakeMonths: ['September'],
    accreditedStatus: true
  },

  // -------------------------------------------------------------
  // 9. IRELAND (IRL) - Third Level Graduate Scheme (Stamp 1G - up to 2 Years)
  // -------------------------------------------------------------
  {
    id: 'uni_trinity_irl',
    name: 'Trinity College Dublin (TCD)',
    country: 'IRL',
    countryName: 'Ireland',
    city: 'Dublin, Leinster',
    rankWorld: 81,
    tuitionFeeRangeUSD: '$20,000 - $28,000 / year',
    acceptanceRate: '33%',
    postStudyWorkPermitYears: 2,
    topPrograms: ['M.Sc. Computer Science (Intelligent Systems / Augmented Reality)', 'M.Sc. Business Analytics', 'M.Sc. Financial Risk Management'],
    intakeMonths: ['September'],
    accreditedStatus: true
  },
  {
    id: 'uni_ucd_irl',
    name: 'University College Dublin (UCD Smurfit)',
    country: 'IRL',
    countryName: 'Ireland',
    city: 'Dublin, Leinster',
    rankWorld: 126,
    tuitionFeeRangeUSD: '$19,000 - $26,000 / year',
    acceptanceRate: '40%',
    postStudyWorkPermitYears: 2,
    topPrograms: ['M.Sc. Computer Science (Negotiated Learning)', 'M.Sc. Data & Computational Science', 'M.Sc. Quantitative Finance (Smurfit Triple Crown)'],
    intakeMonths: ['September', 'January'],
    accreditedStatus: true
  },
  {
    id: 'uni_galway_irl',
    name: 'University of Galway (MedTech & AI)',
    country: 'IRL',
    countryName: 'Ireland',
    city: 'Galway, Connacht',
    rankWorld: 289,
    tuitionFeeRangeUSD: '$17,000 - $23,000 / year',
    acceptanceRate: '48%',
    postStudyWorkPermitYears: 2,
    topPrograms: ['M.Sc. Artificial Intelligence', 'M.Sc. Biomedical Engineering', 'M.Sc. Software Engineering and Database Technologies'],
    intakeMonths: ['September'],
    accreditedStatus: true
  },

  // -------------------------------------------------------------
  // 10. UNITED ARAB EMIRATES (ARE) - Post-Grad Golden Visa & High Achiever Tracks
  // -------------------------------------------------------------
  {
    id: 'uni_khalifa_are',
    name: 'Khalifa University of Science and Technology',
    country: 'ARE',
    countryName: 'United Arab Emirates',
    city: 'Abu Dhabi, UAE',
    rankWorld: 202,
    tuitionFeeRangeUSD: '$15,000 - $22,000 / year (Full Scholarships Available)',
    acceptanceRate: '28%',
    postStudyWorkPermitYears: 5, // Direct 10-year Golden Visa for high GPA graduates
    topPrograms: ['M.Sc. Artificial Intelligence & Robotics', 'M.Sc. Cybersecurity & Cloud Computing', 'M.Sc. Petroleum Geosciences & Sustainable Energy'],
    intakeMonths: ['August (Fall)', 'January (Spring)'],
    accreditedStatus: true
  },
  {
    id: 'uni_aus_are',
    name: 'American University of Sharjah (AUS)',
    country: 'ARE',
    countryName: 'United Arab Emirates',
    city: 'Sharjah (University City), UAE',
    rankWorld: 332,
    tuitionFeeRangeUSD: '$18,000 - $25,000 / year',
    acceptanceRate: '45%',
    postStudyWorkPermitYears: 2,
    topPrograms: ['M.Sc. Computer Engineering (AI / IoT)', 'M.Sc. Engineering Systems Management', 'Master of Business Administration (MBA)'],
    intakeMonths: ['September', 'February'],
    accreditedStatus: true
  },
  {
    id: 'uni_uaeu_are',
    name: 'United Arab Emirates University (UAEU)',
    country: 'ARE',
    countryName: 'United Arab Emirates',
    city: 'Al Ain, Abu Dhabi, UAE',
    rankWorld: 290,
    tuitionFeeRangeUSD: '$14,000 - $20,000 / year',
    acceptanceRate: '38%',
    postStudyWorkPermitYears: 3,
    topPrograms: ['M.Sc. Information Technology Management', 'M.Sc. Software Engineering', 'M.Sc. Space Science & Remote Sensing'],
    intakeMonths: ['August', 'January'],
    accreditedStatus: true
  }
];

export const EXPANDED_SPONSORING_EMPLOYERS: SponsoringEmployer[] = [
  // -------------------------------------------------------------
  // 1. CANADA (CAN) - LMIA-Exempt GTS & Direct Sponsoring Tech & Energy
  // -------------------------------------------------------------
  {
    id: 'emp_shopify_can',
    companyName: 'Shopify Canada',
    country: 'CAN',
    industry: 'E-Commerce Platforms & Infrastructure',
    activeVisaRoles: 36,
    sponsorshipTypes: ['Global Skills Strategy (GTS 2-Week Visa)', 'LMIA-Exempt Intra-Company', 'Express Entry PR Support'],
    featuredJobTitle: 'Staff Backend Distributed Systems Engineer (Go / Ruby)',
    location: 'Ottawa / Toronto / Remote Canada',
    salaryRangeUSD: '$120,000 - $165,000 / year',
    eorPartner: 'Direct Corporate Canadian Sponsor'
  },
  {
    id: 'emp_open_text_can',
    companyName: 'OpenText Corporation',
    country: 'CAN',
    industry: 'Enterprise Information Management & Cloud',
    activeVisaRoles: 22,
    sponsorshipTypes: ['Global Talent Stream (GTS)', 'Ontario Immigrant Nominee Program (OINP Tech)', 'Direct LMIA Sponsoring'],
    featuredJobTitle: 'Senior Cloud Security Architect & DevOps Lead',
    location: 'Waterloo / Toronto, Ontario',
    salaryRangeUSD: '$105,000 - $145,000 / year',
    eorPartner: 'Licensed Canadian Corporate Sponsor'
  },
  {
    id: 'emp_rbc_tech_can',
    companyName: 'Royal Bank of Canada (RBC Borealis AI)',
    country: 'CAN',
    industry: 'Banking, Fintech & AI Research',
    activeVisaRoles: 44,
    sponsorshipTypes: ['Global Talent Stream Category A', 'Express Entry Job Offer (50 CRS Points)', 'LMIA Pre-Approved'],
    featuredJobTitle: 'Lead Machine Learning Research Scientist',
    location: 'Toronto / Vancouver / Montreal',
    salaryRangeUSD: '$135,000 - $180,000 / year',
    eorPartner: 'Tier 1 Canadian Financial Sponsor'
  },
  {
    id: 'emp_cgi_can',
    companyName: 'CGI Group Inc.',
    country: 'CAN',
    industry: 'IT Consulting, Cloud & Systems Integration',
    activeVisaRoles: 31,
    sponsorshipTypes: ['Quebec Skilled Worker / PEQ Sponsor', 'Federal GTS Visa', 'PNP Tech Draw Partner'],
    featuredJobTitle: 'Solutions Architect - Government & Cloud Systems',
    location: 'Montreal / Ottawa / Calgary',
    salaryRangeUSD: '$95,000 - $135,000 / year',
    eorPartner: 'Direct Canadian Enterprise Sponsor'
  },

  // -------------------------------------------------------------
  // 2. GERMANY (DEU) - EU Blue Card & Fast-Track Opportunity Card Sponsors
  // -------------------------------------------------------------
  {
    id: 'emp_sap_de',
    companyName: 'SAP SE',
    country: 'DEU',
    industry: 'Enterprise Cloud ERP & AI Software',
    activeVisaRoles: 58,
    sponsorshipTypes: ['EU Blue Card Direct Track', 'Fast-Track Skilled Worker (§81a AufenthG)', 'Relocation Bonus & Reloka Onboarding'],
    featuredJobTitle: 'Principal Cloud Platform Architect (Kubernetes / Go)',
    location: 'Walldorf / Berlin / Munich, Germany',
    salaryRangeUSD: '$95,000 - $135,000 / year (€90k - €125k)',
    eorPartner: 'SAP AG Direct Sponsoring Entity'
  },
  {
    id: 'emp_siemens_de',
    companyName: 'Siemens AG & Siemens Healthineers',
    country: 'DEU',
    industry: 'Industrial Automation, Digital Tech & Medical Systems',
    activeVisaRoles: 47,
    sponsorshipTypes: ['EU Blue Card Fast Track', 'Opportunity Card Conversion (§20a)', 'Shortage Occupation Stream (§18b)'],
    featuredJobTitle: 'Embedded Systems & Industrial IoT Software Engineer',
    location: 'Munich / Erlangen / Nuremberg, Germany',
    salaryRangeUSD: '$88,000 - $122,000 / year',
    eorPartner: 'Siemens AG Global Mobility Service'
  },
  {
    id: 'emp_zalando_de',
    companyName: 'Zalando SE',
    country: 'DEU',
    industry: 'E-Commerce & High-Scale Cloud Platform',
    activeVisaRoles: 34,
    sponsorshipTypes: ['EU Blue Card (Shortage ICT)', 'Fast-Track Visa Assistance', 'Relocation Package & Temporary Housing'],
    featuredJobTitle: 'Senior Data Platform Engineer (Spark / Kafka)',
    location: 'Berlin / Dortmund, Germany',
    salaryRangeUSD: '$90,000 - $120,000 / year',
    eorPartner: 'Zalando People Relocation Operations'
  },
  {
    id: 'emp_bmw_tech_de',
    companyName: 'BMW Group (TechOffice & Autonomous Driving)',
    country: 'DEU',
    industry: 'Automotive Software & Autonomous Systems',
    activeVisaRoles: 29,
    sponsorshipTypes: ['EU Blue Card Direct Sponsorship', 'Accelerated Procedure for Skilled Workers', 'Relocation Stipend'],
    featuredJobTitle: 'Computer Vision & Autonomous Driving Engineer (C++ / ROS)',
    location: 'Munich / Unterschleißheim, Germany',
    salaryRangeUSD: '$92,000 - $130,000 / year',
    eorPartner: 'BMW AG HR International Mobility'
  },

  // -------------------------------------------------------------
  // 3. UNITED KINGDOM (GBR) - Home Office Licensed A-Rated Sponsors
  // -------------------------------------------------------------
  {
    id: 'emp_revolut_uk',
    companyName: 'Revolut Technologies Ltd.',
    country: 'GBR',
    industry: 'Global Fintech & Core Banking Infrastructure',
    activeVisaRoles: 42,
    sponsorshipTypes: ['UK Skilled Worker License (A-Rated)', 'Certificate of Sponsorship (Defined/Undefined CoS)', 'Global Talent Visa Endorsement Supporter'],
    featuredJobTitle: 'Lead Core Banking Infrastructure Engineer (Java / AWS)',
    location: 'London (Canary Wharf) / Hybrid UK',
    salaryRangeUSD: '$110,000 - $155,000 / year (£85k - £120k)',
    eorPartner: 'Home Office Licensed A-Rated Sponsor'
  },
  {
    id: 'emp_arm_uk',
    companyName: 'Arm Limited',
    country: 'GBR',
    industry: 'Semiconductor Architecture & Silicon Design',
    activeVisaRoles: 38,
    sponsorshipTypes: ['UK Skilled Worker Visa (CoS)', 'High Potential Individual (HPI) Sponsorship', 'Relocation & Visa Fee Coverage'],
    featuredJobTitle: 'Principal CPU Microarchitecture & Verification Engineer',
    location: 'Cambridge / Manchester, United Kingdom',
    salaryRangeUSD: '$105,000 - $150,000 / year',
    eorPartner: 'Arm Global Mobility Team'
  },
  {
    id: 'emp_deepmind_uk',
    companyName: 'Google DeepMind (UK Operations)',
    country: 'GBR',
    industry: 'Artificial General Intelligence & Research',
    activeVisaRoles: 26,
    sponsorshipTypes: ['Global Talent Visa (Royal Society)', 'Skilled Worker A-Rated Sponsor', 'Full Relocation & Dependent Support'],
    featuredJobTitle: 'Research Scientist - Frontier Multimodal Models',
    location: 'London (King’s Cross), United Kingdom',
    salaryRangeUSD: '$150,000 - $220,000 / year',
    eorPartner: 'Google UK Mobility & Immigration'
  },
  {
    id: 'emp_barclays_uk',
    companyName: 'Barclays International Banking',
    country: 'GBR',
    industry: 'Investment Banking, Quantitative Tech & Risk',
    activeVisaRoles: 35,
    sponsorshipTypes: ['UK Skilled Worker Visa (Tier 2 Equivalent)', 'Certificate of Sponsorship Fast-Track', 'NHS Surcharge Reimbursement'],
    featuredJobTitle: 'Quantitative Analytics Developer (Python / C++)',
    location: 'London / Glasgow / Northampton',
    salaryRangeUSD: '$95,000 - $138,000 / year',
    eorPartner: 'Barclays Corporate Sponsorship Desk'
  },

  // -------------------------------------------------------------
  // 4. LUXEMBOURG (LUX) - EU Blue Card & Financial Center Sponsors
  // -------------------------------------------------------------
  {
    id: 'emp_amazon_lux',
    companyName: 'Amazon Europe Core SARL',
    country: 'LUX',
    industry: 'E-Commerce Infrastructure, AWS & Operations HQ',
    activeVisaRoles: 52,
    sponsorshipTypes: ['Luxembourg EU Blue Card', 'Direct Ministry of Foreign Affairs (MAEE) Fast-Track', 'Relocation Package with Temporary Belval Housing'],
    featuredJobTitle: 'Software Development Manager - European Payment Systems',
    location: 'Luxembourg City (Cloche d’Or / Kirchberg)',
    salaryRangeUSD: '$125,000 - $175,000 / year (€115k - €160k)',
    eorPartner: 'Amazon EU Corporate Entity'
  },
  {
    id: 'emp_spuerkeess_lux',
    companyName: 'Spuerkeess (Banque et Caisse d’Épargne de l’État)',
    country: 'LUX',
    industry: 'State Banking, Capital Markets & Digital Wealth',
    activeVisaRoles: 18,
    sponsorshipTypes: ['EU Blue Card High-Skilled Tech', 'ADEM Labor Exemption for Shortage ICT', 'Language Training (French/Luxembourgish) Support'],
    featuredJobTitle: 'Lead Cybersecurity & Core Banking Modernization Engineer',
    location: 'Luxembourg City (19, Avenue de la Liberté)',
    salaryRangeUSD: '$98,000 - $140,000 / year',
    eorPartner: 'Spuerkeess HR & MAEE Accredited'
  },
  {
    id: 'emp_pwc_lux',
    companyName: 'PwC Luxembourg',
    country: 'LUX',
    industry: 'Financial Advisory, Tax Tech & European Auditing',
    activeVisaRoles: 41,
    sponsorshipTypes: ['Luxembourg EU Blue Card', 'Impatriate Relocation Tax Scheme Partner (50% Tax Relief)', 'Work Permit for Highly Qualified Workers'],
    featuredJobTitle: 'Senior Manager - Financial Data Analytics & AI Assurance',
    location: 'Luxembourg City (Crystal Park, Gasperich)',
    salaryRangeUSD: '$90,000 - $130,000 / year',
    eorPartner: 'PwC Luxembourg Global Mobility'
  },
  {
    id: 'emp_ses_lux',
    companyName: 'SES Satellites (Société Européenne des Satellites)',
    country: 'LUX',
    industry: 'Space Telecommunications, O3b Satellites & Defense',
    activeVisaRoles: 15,
    sponsorshipTypes: ['Luxembourg EU Blue Card', 'High-Skilled Aerospace Permit', 'Complete Relocation & Family Schooling Concierge'],
    featuredJobTitle: 'Satellite Network Architect & Ground Software Systems Lead',
    location: 'Betzdorf Castle / Luxembourg City',
    salaryRangeUSD: '$105,000 - $148,000 / year',
    eorPartner: 'SES Global Space Mobility'
  },

  // -------------------------------------------------------------
  // 5. PORTUGAL (PRT) - Tech Visa (IAPMEI) & Sponsoring Unicorns
  // -------------------------------------------------------------
  {
    id: 'emp_outsystems_prt',
    companyName: 'OutSystems Portugal',
    country: 'PRT',
    industry: 'Low-Code Enterprise Cloud Platforms',
    activeVisaRoles: 25,
    sponsorshipTypes: ['IAPMEI Tech Visa Certified (Fast-Track SEF/AIMA)', 'D3 Highly Qualified Activity Visa', 'Relocation & NIF Tax Support'],
    featuredJobTitle: 'Senior Platform Core Runtime Engineer (C# / Distributed Systems)',
    location: 'Lisbon / Braga / Remote Portugal',
    salaryRangeUSD: '$65,000 - $95,000 / year (€60k - €88k)',
    eorPartner: 'Certified Portuguese Tech Visa Sponsor (IAPMEI)'
  },
  {
    id: 'emp_farfetch_prt',
    companyName: 'Farfetch Portugal',
    country: 'PRT',
    industry: 'Luxury Fashion Tech & Global Marketplaces',
    activeVisaRoles: 19,
    sponsorshipTypes: ['Tech Visa IAPMEI Fast-Track', 'D3 Highly Qualified Residence Permit', 'Remote-First Flexible Sponsorship'],
    featuredJobTitle: 'Lead Search & Recommendation Algorithms Engineer (Python)',
    location: 'Porto / Lisbon / Guimarães',
    salaryRangeUSD: '$60,000 - $90,000 / year',
    eorPartner: 'IAPMEI Tech Visa Accredited Entity'
  },
  {
    id: 'emp_feedzai_prt',
    companyName: 'Feedzai (Financial Crime Prevention)',
    country: 'PRT',
    industry: 'Fintech AI, Anti-Fraud & Real-Time Machine Learning',
    activeVisaRoles: 22,
    sponsorshipTypes: ['Tech Visa Certified by IAPMEI', 'D3 Visa Fast-Track AIMA Appointment', 'Schengen Residency Sponsorship'],
    featuredJobTitle: 'Senior Machine Learning Anti-Fraud Systems Architect',
    location: 'Lisbon / Coimbra / Porto',
    salaryRangeUSD: '$70,000 - $102,000 / year',
    eorPartner: 'Certified Portuguese Tech Visa Sponsor'
  },
  {
    id: 'emp_talkdesk_prt',
    companyName: 'Talkdesk Portugal',
    country: 'PRT',
    industry: 'Cloud Contact Center & Generative AI Solutions',
    activeVisaRoles: 16,
    sponsorshipTypes: ['Tech Visa Framework Accredited', 'D3 Highly Skilled Worker', 'Relocation Stipend & Portuguese Health Registration'],
    featuredJobTitle: 'Staff VoIP & Real-Time Communication Systems Engineer',
    location: 'Lisbon / Porto / Coimbra',
    salaryRangeUSD: '$62,000 - $92,000 / year',
    eorPartner: 'Talkdesk Mobility & Immigration'
  },

  // -------------------------------------------------------------
  // 6. UNITED STATES (USA) - Cap-Exempt H-1B, O-1, & EB-2 / EB-3 Sponsoring Employers
  // -------------------------------------------------------------
  {
    id: 'emp_google_usa',
    companyName: 'Google LLC (Alphabet)',
    country: 'USA',
    industry: 'Search, Cloud Infrastructure, AI & Distributed Platforms',
    activeVisaRoles: 85,
    sponsorshipTypes: ['H-1B Specialty Occupation', 'O-1 Extraordinary Ability', 'EB-2 / EB-3 PERM Green Card Sponsorship', 'L-1 Intra-Company Transfer'],
    featuredJobTitle: 'Staff Distributed Storage Infrastructure Engineer (C++ / Go)',
    location: 'Mountain View, CA / New York, NY / Seattle, WA',
    salaryRangeUSD: '$175,000 - $265,000 / year',
    eorPartner: 'Google In-House Immigration Legal Team (Fragomen)'
  },
  {
    id: 'emp_microsoft_usa',
    companyName: 'Microsoft Corporation',
    country: 'USA',
    industry: 'Azure Cloud Computing, Enterprise Software & AI',
    activeVisaRoles: 78,
    sponsorshipTypes: ['H-1B Cap & Cap-Exempt Transfers', 'EB-2 NIW / PERM Green Card Fast Track', 'J-1 Scholar Transition to O-1'],
    featuredJobTitle: 'Principal Cloud Systems & Security Architect (Azure Core)',
    location: 'Redmond, WA / Silicon Valley, CA / Atlanta, GA',
    salaryRangeUSD: '$165,000 - $250,000 / year',
    eorPartner: 'Microsoft Corporate Immigration Group'
  },
  {
    id: 'emp_mayo_clinic_usa',
    companyName: 'Mayo Clinic & Research Institute',
    country: 'USA',
    industry: 'Healthcare, Biomedical Informatics & Cap-Exempt Research',
    activeVisaRoles: 40,
    sponsorshipTypes: ['Cap-Exempt H-1B (No Lottery Needed)', 'J-1 Research Alien with O-1 / EB-2 NIW Support', 'Direct Permanent Residency Support'],
    featuredJobTitle: 'Senior Clinical Bioinformatics & Genomics Scientist',
    location: 'Rochester, MN / Jacksonville, FL / Phoenix, AZ',
    salaryRangeUSD: '$130,000 - $185,000 / year',
    eorPartner: 'Cap-Exempt Non-Profit Research Institution'
  },
  {
    id: 'emp_nvidia_usa',
    companyName: 'NVIDIA Corporation',
    country: 'USA',
    industry: 'Accelerated Computing, GPU Architecture & AI Chips',
    activeVisaRoles: 62,
    sponsorshipTypes: ['H-1B Visa Sponsorship', 'O-1A Extraordinary Ability in Science', 'EB-2 PERM Expedited Green Card Sponsorship'],
    featuredJobTitle: 'Senior CUDA Compiler & Deep Learning Hardware Architect',
    location: 'Santa Clara, CA / Austin, TX / Redmond, WA',
    salaryRangeUSD: '$170,000 - $260,000 / year',
    eorPartner: 'NVIDIA Immigration & Mobility Team'
  },

  // -------------------------------------------------------------
  // 7. AUSTRALIA (AUS) - Subclass 482 TSS & Employer Nomination 186/494
  // -------------------------------------------------------------
  {
    id: 'emp_atlassian_aus',
    companyName: 'Atlassian Australia',
    country: 'AUS',
    industry: 'Collaboration Software & Enterprise Cloud (Jira / Confluence)',
    activeVisaRoles: 38,
    sponsorshipTypes: ['Temporary Skill Shortage (TSS Subclass 482 - Medium Term)', 'Employer Nomination Scheme (Subclass 186 Direct PR)', 'Global Talent Employer Sponsored (GTES)'],
    featuredJobTitle: 'Staff Site Reliability & Cloud Infrastructure Engineer (AWS / Kubernetes)',
    location: 'Sydney, NSW / Work Anywhere Australia',
    salaryRangeUSD: '$130,000 - $185,000 / year ($195k - $275k AUD)',
    eorPartner: 'Approved Standard Business Sponsor (Department of Home Affairs)'
  },
  {
    id: 'emp_canva_aus',
    companyName: 'Canva Australia',
    country: 'AUS',
    industry: 'Visual Communication, AI Design & High-Scale Media',
    activeVisaRoles: 32,
    sponsorshipTypes: ['TSS 482 Visa Accredited Sponsor', 'Subclass 186 Transition to Permanent Residency', 'Full Relocation to Sydney / Reloka Assistance'],
    featuredJobTitle: 'Lead Machine Learning Engineer - Generative Media & Visual Models',
    location: 'Sydney (Surry Hills), NSW, Australia',
    salaryRangeUSD: '$125,000 - $178,000 / year',
    eorPartner: 'Accredited Australian Business Sponsor'
  },
  {
    id: 'emp_csiro_aus',
    companyName: 'CSIRO (Commonwealth Scientific and Industrial Research Organisation)',
    country: 'AUS',
    industry: 'National Scientific Research, Data61 & Renewable Tech',
    activeVisaRoles: 24,
    sponsorshipTypes: ['Global Talent Independent (GTI) Pathway Supporter', 'Subclass 482 Government Business Sponsor', 'Direct PR Subclass 186 Fast-Track'],
    featuredJobTitle: 'Senior Research Scientist - Quantum Computing & Cyber Resilience (Data61)',
    location: 'Canberra (ACT) / Melbourne (VIC) / Brisbane (QLD)',
    salaryRangeUSD: '$105,000 - $152,000 / year',
    eorPartner: 'Australian Commonwealth Government Agency'
  },
  {
    id: 'emp_macquarie_aus',
    companyName: 'Macquarie Group',
    country: 'AUS',
    industry: 'Global Investment Banking, Green Infrastructure & FinTech',
    activeVisaRoles: 30,
    sponsorshipTypes: ['Subclass 482 TSS Visa (Shortage List)', 'Subclass 186 PR Sponsorship', 'Relocation & Accommodation Support'],
    featuredJobTitle: 'Senior Quantitative Systems Engineer - Global Energy Commodities',
    location: 'Sydney (50 Martin Place) / Melbourne, Australia',
    salaryRangeUSD: '$120,000 - $175,000 / year',
    eorPartner: 'Tier 1 Standard Business Sponsor (Home Affairs)'
  },

  // -------------------------------------------------------------
  // 8. NETHERLANDS (NLD) - IND Recognized Sponsor Employers (Referent)
  // -------------------------------------------------------------
  {
    id: 'emp_asml_nld',
    companyName: 'ASML Netherlands B.V.',
    country: 'NLD',
    industry: 'Semiconductor Lithography & Deep Tech Engineering',
    activeVisaRoles: 85,
    sponsorshipTypes: ['IND Recognized Sponsor (Fast-Track 2-Week Kennismigrant)', '30% Tax Facility Processing', 'Full Relocation & Temporary Housing Package'],
    featuredJobTitle: 'Senior Embedded Software Architect - EUV Lithography Control',
    location: 'Veldhoven / Eindhoven (Brainport), Netherlands',
    salaryRangeUSD: '$105,000 - $155,000 / year (€95k - €140k)',
    eorPartner: 'IND Official Recognized Sponsor (Public Register)'
  },
  {
    id: 'emp_booking_nld',
    companyName: 'Booking.com B.V.',
    country: 'NLD',
    industry: 'Global Travel Tech, Cloud Architecture & AI Search',
    activeVisaRoles: 62,
    sponsorshipTypes: ['Kennismigrant (Highly Skilled Migrant)', 'Orientation Year (Zoekjaar) Transition', 'Direct International Flight & Housing Allowance'],
    featuredJobTitle: 'Principal Distributed Systems Engineer - Search & Recommendation AI',
    location: 'Amsterdam (Oosterdokseiland HQ), Netherlands',
    salaryRangeUSD: '$115,000 - $165,000 / year',
    eorPartner: 'IND Recognized Sponsor'
  },
  {
    id: 'emp_adyen_nld',
    companyName: 'Adyen N.V.',
    country: 'NLD',
    industry: 'Global FinTech & Omnichannel Payments Platform',
    activeVisaRoles: 38,
    sponsorshipTypes: ['Kennismigrant Visa Sponsorship', '30% Ruling Tax Assistance', 'EU Blue Card Support'],
    featuredJobTitle: 'Staff Backend Software Engineer (Java / High-Throughput Core Banking)',
    location: 'Amsterdam (Rokin Campus), Netherlands',
    salaryRangeUSD: '$110,000 - $160,000 / year',
    eorPartner: 'IND Recognized Sponsor'
  },

  // -------------------------------------------------------------
  // 9. IRELAND (IRL) - DETE Trusted Partners (Critical Skills Sponsoring)
  // -------------------------------------------------------------
  {
    id: 'emp_stripe_irl',
    companyName: 'Stripe Ireland Ltd.',
    country: 'IRL',
    industry: 'Global Payments Infrastructure & Financial Software',
    activeVisaRoles: 44,
    sponsorshipTypes: ['Critical Skills Employment Permit (CSEP Fast-Track)', 'Stamp 4 PR Transition Support (21-Month)', 'Relocation Stipend & Health Insurance'],
    featuredJobTitle: 'Staff Infrastructure Engineer - Global Payments Routing',
    location: 'Dublin (Silicon Docks / Grand Canal Dock), Ireland',
    salaryRangeUSD: '$130,000 - $190,000 / year (€120k - €175k)',
    eorPartner: 'DETE Trusted Partner Employer'
  },
  {
    id: 'emp_google_irl',
    companyName: 'Google Ireland (EMEA Headquarters)',
    country: 'IRL',
    industry: 'Cloud Computing, AI Solutions & EMEA Enterprise Tech',
    activeVisaRoles: 56,
    sponsorshipTypes: ['Critical Skills Employment Permit', 'Intra-Company Transfer', 'Comprehensive Relocation & Spousal Support'],
    featuredJobTitle: 'Site Reliability Engineering Manager - Google Cloud Platform',
    location: 'Dublin (Barrow Street), Ireland',
    salaryRangeUSD: '$125,000 - $185,000 / year',
    eorPartner: 'DETE Trusted Partner'
  },
  {
    id: 'emp_pfizer_irl',
    companyName: 'Pfizer Global Supply Ireland',
    country: 'IRL',
    industry: 'Biopharmaceuticals, BioTech & Sterile Injectables',
    activeVisaRoles: 31,
    sponsorshipTypes: ['Critical Skills Employment Permit (STEM Shortage)', 'Stamp 1G Graduate Intake Program', 'Full Pension & Health Plan'],
    featuredJobTitle: 'Senior Process Automation & Automation Data Scientist',
    location: 'Dublin (Grange Castle) / Cork (Ringaskiddy), Ireland',
    salaryRangeUSD: '$95,000 - $140,000 / year',
    eorPartner: 'DETE Registered Sponsoring Employer'
  },

  // -------------------------------------------------------------
  // 10. UNITED ARAB EMIRATES (ARE) - UAE Free Zone & Tier 1 Tech Sponsoring
  // -------------------------------------------------------------
  {
    id: 'emp_g42_are',
    companyName: 'G42 (Group 42 AI & Cloud Holding)',
    country: 'ARE',
    industry: 'Artificial Intelligence, Sovereign Cloud & Foundation Models',
    activeVisaRoles: 50,
    sponsorshipTypes: ['Dubai/Abu Dhabi 10-Year Golden Visa Nomination', '0% Tax Relocation Package', 'Comprehensive Luxury Health & Family Visa Sponsorship'],
    featuredJobTitle: 'Lead AI Research Scientist - Large Language Models & Multimodal Systems',
    location: 'Abu Dhabi (Al Maryah Island) / Dubai (DIFC), UAE',
    salaryRangeUSD: '$140,000 - $220,000 / year (Tax-Free AED)',
    eorPartner: 'UAE Federal Tech Strategic Entity'
  },
  {
    id: 'emp_emirates_are',
    companyName: 'The Emirates Group (Aviation & IT Tech)',
    country: 'ARE',
    industry: 'Global Aviation, Flight Systems & Enterprise Digitalization',
    activeVisaRoles: 68,
    sponsorshipTypes: ['MOHRE Employment Residence Visa (3-Year Renewable)', 'Furnished Accommodation & Transport Allowance', 'Annual Flight Tickets for Family'],
    featuredJobTitle: 'Principal Cloud Platform Architect - Global Flight Scheduling Systems',
    location: 'Dubai (Emirates Group HQ, Garhoud), UAE',
    salaryRangeUSD: '$110,000 - $165,000 / year (Tax-Free AED)',
    eorPartner: 'Tier 1 UAE National Enterprise Sponsor'
  },
  {
    id: 'emp_careem_are',
    companyName: 'Careem (An Uber Company)',
    country: 'ARE',
    industry: 'Super App Platform, Mobility & FinTech Services',
    activeVisaRoles: 35,
    sponsorshipTypes: ['Green Visa & Tech Specialist Golden Visa Support', 'Remote-First Flexibility in UAE', 'Complete Dubai Visa Processing'],
    featuredJobTitle: 'Staff iOS & Distributed Backend Engineer - Careem Pay',
    location: 'Dubai (Dubai Media City), UAE',
    salaryRangeUSD: '$105,000 - $155,000 / year (Tax-Free AED)',
    eorPartner: 'Dubai Internet City Licensed Tech Sponsor'
  }
];

export const EXPANDED_IMMIGRATION_EXPERTS: ImmigrationExpert[] = [
  // -------------------------------------------------------------
  // 1. CANADA (CAN) - Law Society of Ontario, Barreau du Québec, CICC
  // -------------------------------------------------------------
  {
    id: 'exp_singer_can',
    name: 'Colin R. Singer, Esq.',
    title: 'Managing Partner, Singer & Associates / Immigration.ca',
    licenseNumber: 'Barreau du Québec / CBA Member',
    accreditationBody: 'Barreau du Québec & Canadian Bar Association (CBA)',
    countryFocus: ['CAN'],
    rating: 4.96,
    reviewsCount: 310,
    hourlyRateUSD: 220,
    consultationFeeUSD: 125,
    specialties: ['Express Entry (FSWP & CEC)', 'Quebec Arrima & PEQ', 'Global Talent Stream LMIA', 'Provincial Nominee Programs (PNP)'],
    escrowServicesOffered: [
      'Express Entry CRS Profile & ECA Audit ($300)',
      'Full Permanent Residence Dossier Preparation ($1,500)',
      'Provincial Nominee Program (PNP) Package ($750)'
    ]
  },
  {
    id: 'exp_bellissimo_can',
    name: 'Mario D. Bellissimo, C.S.',
    title: 'Certified Specialist in Citizenship & Immigration Law (LSO)',
    licenseNumber: 'LSO #36291B',
    accreditationBody: 'Law Society of Ontario (Certified Specialist)',
    countryFocus: ['CAN'],
    rating: 4.98,
    reviewsCount: 284,
    hourlyRateUSD: 260,
    consultationFeeUSD: 150,
    specialties: ['Complex Express Entry Appeals', 'Federal Court Judicial Review', 'Medical/Financial Inadmissibility', 'Corporate LMIA Compliance'],
    escrowServicesOffered: [
      'Inadmissibility & Legal Risk Assessment ($450)',
      'Corporate LMIA Compliance Filing ($1,200)',
      'Full Federal Court Application / Judicial Review ($2,800)'
    ]
  },
  {
    id: 'exp_green_can',
    name: 'Stephen W. Green, Esq.',
    title: 'Senior Partner, Green and Spiegel LLP',
    licenseNumber: 'LSO #24918C',
    accreditationBody: 'Law Society of Ontario & Past Chair CBA Immigration Section',
    countryFocus: ['CAN', 'USA'],
    rating: 4.95,
    reviewsCount: 245,
    hourlyRateUSD: 240,
    consultationFeeUSD: 140,
    specialties: ['Start-Up Visa (SUV) Program', 'Intra-Company Transfers (ICT / C12)', 'Global Skills Strategy (2-week)', 'Cross-Border US-Canada Relocation'],
    escrowServicesOffered: [
      'Start-Up Visa Business Plan & Designated Body Audit ($2,200)',
      'ICT Work Permit Application Package ($1,400)',
      'LMIA Exemption & Compliance Verification ($500)'
    ]
  },
  {
    id: 'exp_cohen_can',
    name: 'David Cohen, Senior Counsel',
    title: 'Senior Attorney, Campbell Cohen Canadian Immigration Law',
    licenseNumber: 'Barreau de Montréal / LSO',
    accreditationBody: 'Barreau de Montréal (Quebec Bar) & LSO',
    countryFocus: ['CAN'],
    rating: 4.93,
    reviewsCount: 420,
    hourlyRateUSD: 195,
    consultationFeeUSD: 110,
    specialties: ['Federal Skilled Worker (FSW)', 'Canadian Experience Class (CEC)', 'Spousal Sponsorship', 'Study-to-PR Transition Roadmap'],
    escrowServicesOffered: [
      'Study-to-PR Strategic Legal Roadmap ($350)',
      'Express Entry File Preparation & Verification ($950)',
      'Spousal & Family Sponsorship Package ($1,100)'
    ]
  },
  {
    id: 'exp_rcic_sarah',
    name: 'Sarah Jenkins, RCIC',
    title: 'Regulated Canadian Immigration Consultant (R709212)',
    licenseNumber: 'CICC R709212',
    accreditationBody: 'College of Immigration and Citizenship Consultants (CICC)',
    countryFocus: ['CAN'],
    rating: 4.92,
    reviewsCount: 142,
    hourlyRateUSD: 150,
    consultationFeeUSD: 85,
    specialties: ['Express Entry (FSW/CEC)', 'PNP Category STEM Draws', 'Global Talent Stream LMIA', 'Post-Grad Work Permit (PGWP)'],
    escrowServicesOffered: [
      'Comprehensive CRS Profile & ECA Audit ($250)',
      'Full Express Entry Application Management ($1,200)',
      'Provincial Nominee Program (PNP) Package ($600)'
    ]
  },

  // -------------------------------------------------------------
  // 2. GERMANY (DEU) - Rechtsanwaltskammer, DAV Arbeitsgemeinschaft Migrationsrecht
  // -------------------------------------------------------------
  {
    id: 'exp_schirp_deu',
    name: 'Rechtsanwalt Dr. Thomas Schirp',
    title: 'Managing Partner, Schirp & Partner Rechtsanwälte mbB',
    licenseNumber: 'RAK-BLN-104928',
    accreditationBody: 'Rechtsanwaltskammer Berlin (Berlin Bar) & DAV',
    countryFocus: ['DEU', 'LUX'],
    rating: 4.97,
    reviewsCount: 220,
    hourlyRateUSD: 210,
    consultationFeeUSD: 115,
    specialties: ['Opportunity Card (Chancenkarte §20a AufenthG)', 'EU Blue Card (§18g AufenthG)', 'ZAB Statement of Comparability', 'IT Specialist Fast-Track'],
    escrowServicesOffered: [
      'Chancenkarte 6-Point Qualification Audit ($220)',
      'EU Blue Card Fast-Track Employment Review ($420)',
      'Full Representation with Ausländerbehörde ($1,600)'
    ]
  },
  {
    id: 'exp_hasse_deu',
    name: 'Rechtsanwalt Sven Hasse',
    title: 'Specialist in German Migration Law, Hasse & Partner',
    licenseNumber: 'RAK-BLN-774912',
    accreditationBody: 'Deutscher Anwaltverein (DAV) - AG Migrationsrecht',
    countryFocus: ['DEU'],
    rating: 4.94,
    reviewsCount: 185,
    hourlyRateUSD: 190,
    consultationFeeUSD: 100,
    specialties: ['Skilled Immigration Act (Fachkräfteeinwanderungsgesetz)', 'Accelerated Skilled Worker Procedure (§81a)', 'Foreign Degree Recognition (IHK/ZAB)'],
    escrowServicesOffered: [
      '§81a Accelerated Procedure Application Dossier ($650)',
      'Foreign Professional Qualifications Recognition ($380)',
      'Full German Work Residence Permit ($1,200)'
    ]
  },
  {
    id: 'exp_schuppert_deu',
    name: 'Rechtsanwältin Dr. Ursula Schuppert',
    title: 'Fachanwältin für Migrationsrecht (Frankfurt Bar)',
    licenseNumber: 'RAK-FFM-882104',
    accreditationBody: 'Rechtsanwaltskammer Frankfurt am Main',
    countryFocus: ['DEU'],
    rating: 4.96,
    reviewsCount: 165,
    hourlyRateUSD: 225,
    consultationFeeUSD: 120,
    specialties: ['Freelance & Self-Employment Visas (§21)', 'Niederlassungserlaubnis (Permanent Settlement)', 'Corporate Relocation Packages', 'Family Reunification'],
    escrowServicesOffered: [
      'Freelance & Self-Employment Business Plan Audit ($480)',
      'Permanent Settlement (§18c/§9) Dossier Review ($350)',
      'Full Residence Title Legal Accompaniment ($1,450)'
    ]
  },
  {
    id: 'exp_law_hans',
    name: 'RA Hans Müller',
    title: 'Certified Specialist Lawyer for German & EU Migration Law',
    licenseNumber: 'RA-BLN-998231',
    accreditationBody: 'Rechtsanwaltskammer Berlin (Berlin Bar)',
    countryFocus: ['DEU', 'LUX'],
    rating: 4.96,
    reviewsCount: 198,
    hourlyRateUSD: 180,
    consultationFeeUSD: 95,
    specialties: ['Opportunity Card (Chancenkarte §20a)', 'EU Blue Card (§18g)', 'Luxembourg High-Skilled Tech Visa', 'ZAB Credential Statement Disputes'],
    escrowServicesOffered: [
      'Chancenkarte 6-Point Eligibility Audit ($200)',
      'EU Blue Card Employer Contract Verification ($400)',
      'Full Legal Representation with Immigration Office ($1,500)'
    ]
  },

  // -------------------------------------------------------------
  // 3. UNITED KINGDOM (GBR) - Law Society of England & Wales, ILPA, OISC
  // -------------------------------------------------------------
  {
    id: 'exp_devine_gbr',
    name: 'Laura Devine, Solicitor',
    title: 'Managing Partner, Laura Devine Immigration (London & NY)',
    licenseNumber: 'SRA ID 154820',
    accreditationBody: 'Law Society of England & Wales / Solicitor of Senior Courts',
    countryFocus: ['GBR', 'USA'],
    rating: 4.98,
    reviewsCount: 290,
    hourlyRateUSD: 280,
    consultationFeeUSD: 160,
    specialties: ['Global Talent Visa (Tech Nation & Royal Society)', 'UK Skilled Worker Visa (Sponsor Compliance)', 'Innovator Founder Visa', 'High Potential Individual (HPI)'],
    escrowServicesOffered: [
      'Global Talent Visa Endorsement Dossier Review ($850)',
      'Full Global Talent Visa Application Management ($2,400)',
      'Skilled Worker CoS & Salary Threshold Verification ($400)'
    ]
  },
  {
    id: 'exp_trott_gbr',
    name: 'Philip Trott, Senior Counsel',
    title: 'Senior Counsel, Bates Wells Immigration Practice',
    licenseNumber: 'SRA ID 112940',
    accreditationBody: 'Law Society of England & Wales & ILPA (Legal 500 Hall of Fame)',
    countryFocus: ['GBR'],
    rating: 4.97,
    reviewsCount: 230,
    hourlyRateUSD: 270,
    consultationFeeUSD: 155,
    specialties: ['Complex Skilled Worker Sponsorship', 'Indefinite Leave to Remain (ILR)', 'Scale-up Visa Framework', 'Home Office Administrative Review & Appeals'],
    escrowServicesOffered: [
      'Sponsor Licence & CoS Compliance Audit ($600)',
      'ILR 5-Year Continuous Residence Audit ($450)',
      'Full Administrative Review Legal Representation ($1,750)'
    ]
  },
  {
    id: 'exp_carter_gbr',
    name: 'Nichola Carter, Solicitor',
    title: 'Managing Partner, Carter Thomas Solicitors',
    licenseNumber: 'SRA ID 432190',
    accreditationBody: 'Law Society of England & Wales & ILPA',
    countryFocus: ['GBR'],
    rating: 4.95,
    reviewsCount: 175,
    hourlyRateUSD: 230,
    consultationFeeUSD: 130,
    specialties: ['Sponsor Licences for Tech Employers', 'Skilled Worker Minimum Salary Compliance (£38,700)', 'Student-to-Work Conversions', 'British Citizenship'],
    escrowServicesOffered: [
      'Sponsor Licence Application for Startups ($1,500)',
      'Skilled Worker Visa Application Review ($350)',
      'Graduate Route to Skilled Worker Conversion ($600)'
    ]
  },
  {
    id: 'exp_oisc_david',
    name: 'David O’Connor, OISC L3',
    title: 'Senior Immigration Solicitor & OISC Level 3 Practitioner',
    licenseNumber: 'OISC F201800042',
    accreditationBody: 'Office of the Immigration Services Commissioner (OISC UK)',
    countryFocus: ['GBR'],
    rating: 4.89,
    reviewsCount: 112,
    hourlyRateUSD: 165,
    consultationFeeUSD: 90,
    specialties: ['UK Skilled Worker Visa (CoS Compliance)', 'Innovator Founder Visa', 'Global Talent Route Endorsements', 'Administrative Review Appeals'],
    escrowServicesOffered: [
      'Skilled Worker CoS Compliance & Salary Threshold Check ($300)',
      'Global Talent Visa Endorsement Packet ($1,800)',
      'Graduate Route Transition to Skilled Worker ($650)'
    ]
  },

  // -------------------------------------------------------------
  // 4. LUXEMBOURG (LUX) - Ordre des Avocats du Barreau de Luxembourg
  // -------------------------------------------------------------
  {
    id: 'exp_prum_lux',
    name: 'Me. François Prum',
    title: 'Avocat à la Cour, Former Bâtonnier of the Luxembourg Bar',
    licenseNumber: 'BARREAU-LUX-1988',
    accreditationBody: 'Ordre des Avocats du Barreau de Luxembourg',
    countryFocus: ['LUX'],
    rating: 4.99,
    reviewsCount: 154,
    hourlyRateUSD: 290,
    consultationFeeUSD: 165,
    specialties: ['High-Skilled Tech Worker Authorisation de Séjour', 'EU Blue Card Luxembourg (€70,762 IT threshold)', 'MAEE Fast-Track Approvals', 'Impatriate Relocation Tax Scheme'],
    escrowServicesOffered: [
      'MAEE High Qualified Authorisation Dossier ($650)',
      'Blue Card Employment Contract & Tax Optimization Audit ($450)',
      'Full Corporate Mobility Representation ($1,800)'
    ]
  },
  {
    id: 'exp_att_elena_lux',
    name: 'Me. Claire Schmit-Laurent',
    title: 'Avocat à la Cour (Luxembourg Bar Association)',
    licenseNumber: 'BARREAU-LUX-4819',
    accreditationBody: 'Ordre des Avocats du Barreau de Luxembourg',
    countryFocus: ['LUX'],
    rating: 4.95,
    reviewsCount: 88,
    hourlyRateUSD: 195,
    consultationFeeUSD: 110,
    specialties: ['Luxembourg EU Blue Card', 'Minister of Foreign Affairs (MAEE) Authorisation de Séjour', 'Impatriate Relocation Tax Optimization', 'Formation Continue Co-Financing'],
    escrowServicesOffered: [
      'MAEE Authorisation de Séjour Dossier Filing ($550)',
      'Luxembourg High-Skilled Employment Contract Review ($380)',
      'Full Relocation Legal Management ($1,600)'
    ]
  },
  {
    id: 'exp_defay_lux',
    name: 'Me. Céline Defay',
    title: 'Avocat à la Cour, Elvinger Hoss Prussen Employment & Immigration',
    licenseNumber: 'BARREAU-LUX-5632',
    accreditationBody: 'Ordre des Avocats du Barreau de Luxembourg',
    countryFocus: ['LUX'],
    rating: 4.94,
    reviewsCount: 92,
    hourlyRateUSD: 240,
    consultationFeeUSD: 135,
    specialties: ['Cross-Border Commuter & Secondment Structures', 'Financial Sector Visas (CSSF/MAEE)', 'High-Skilled Residence Permits', 'Luxembourg Citizenship after 5 Years'],
    escrowServicesOffered: [
      'Cross-Border & Financial Sector Visa Package ($750)',
      'MAEE Residence Application Review ($400)',
      'Full Relocation Compliance ($1,700)'
    ]
  },

  // -------------------------------------------------------------
  // 5. PORTUGAL (PRT) - Ordem dos Advogados Portugueses
  // -------------------------------------------------------------
  {
    id: 'exp_silva_prt',
    name: 'Dr. Tiago Camarinha Silva',
    title: 'Senior Partner, Edge International Lawyers (Lisbon)',
    licenseNumber: 'OA-45812',
    accreditationBody: 'Ordem dos Advogados Portugueses (Lisbon Bar)',
    countryFocus: ['PRT'],
    rating: 4.97,
    reviewsCount: 215,
    hourlyRateUSD: 190,
    consultationFeeUSD: 105,
    specialties: ['D8 Digital Nomad Visa (Subordinate & Remote)', 'D3 Highly Qualified Tech Activity', 'Tech Visa (IAPMEI) Framework', 'Non-Habitual Resident (NHR 2.0 / IFICI)'],
    escrowServicesOffered: [
      'D8 Remote Income & Lease Legal Dossier ($280)',
      'D3 High-Skilled Tech Activity Package ($550)',
      'Full AIMA Residence Title Legal Representation ($1,350)'
    ]
  },
  {
    id: 'exp_lima_prt',
    name: 'Dr. Vanessa Lima',
    title: 'Managing Immigration Attorney, Prime Legal Lisbon',
    licenseNumber: 'OA-58210',
    accreditationBody: 'Ordem dos Advogados Portugueses',
    countryFocus: ['PRT'],
    rating: 4.94,
    reviewsCount: 168,
    hourlyRateUSD: 165,
    consultationFeeUSD: 90,
    specialties: ['D8 Digital Nomad Visa', 'D7 Passive Income Route', 'NIF & Portuguese Bank Opening', 'AIMA Appointment Representation'],
    escrowServicesOffered: [
      'D8 Application & Portuguese Bank/NIF Setup ($350)',
      'NIF & Fiscal Representation Package ($180)',
      'Full Consular & AIMA Process Management ($1,200)'
    ]
  },
  {
    id: 'exp_adv_miguel_prt',
    name: 'Dr. Miguel Vasconcelos',
    title: 'Advogado Especialista em Imigração e Nacionalidade',
    licenseNumber: 'OA-PRT-52109',
    accreditationBody: 'Ordem dos Advogados Portugueses (Lisbon Bar)',
    countryFocus: ['PRT'],
    rating: 4.91,
    reviewsCount: 124,
    hourlyRateUSD: 140,
    consultationFeeUSD: 75,
    specialties: ['D8 Digital Nomad Visa', 'D3 Highly Qualified Tech Visa', 'Tech Visa (IAPMEI) Framework', 'NIF & Portuguese Bank Opening'],
    escrowServicesOffered: [
      'D8 Remote Income & Lease Agreement Compliance Audit ($220)',
      'IAPMEI Tech Visa Fast-Track Package ($500)',
      'AIMA Residence Card Legal Accompaniment ($1,100)'
    ]
  },
  {
    id: 'exp_pinheiro_prt',
    name: 'Dr. Pedro Catão Pinheiro',
    title: 'Senior Immigration Counsel, GPA Advogados',
    licenseNumber: 'OA-39201',
    accreditationBody: 'Ordem dos Advogados Portugueses',
    countryFocus: ['PRT'],
    rating: 4.93,
    reviewsCount: 110,
    hourlyRateUSD: 175,
    consultationFeeUSD: 95,
    specialties: ['Tech Visa (IAPMEI) Company Certification', 'Startup Visa Portugal', 'D2 Entrepreneur Visa', 'EU Family Reunification'],
    escrowServicesOffered: [
      'Tech Visa Company Certification Dossier ($800)',
      'Startup Visa Incubator Match & Filing ($1,100)',
      'D3 Fast-Track Package ($450)'
    ]
  },

  // -------------------------------------------------------------
  // 6. UNITED STATES (USA) - American Immigration Lawyers Association (AILA), State Bars
  // -------------------------------------------------------------
  {
    id: 'exp_mehta_usa',
    name: 'Cyrus D. Mehta, Esq.',
    title: 'Managing Partner, Cyrus D. Mehta & Partners PLLC (New York)',
    licenseNumber: 'NY-BAR-189421',
    accreditationBody: 'New York State Bar & Past Chair AILA National Ethics Committee',
    countryFocus: ['USA'],
    rating: 4.99,
    reviewsCount: 380,
    hourlyRateUSD: 310,
    consultationFeeUSD: 175,
    specialties: ['EB-2 National Interest Waiver (NIW - Dhanasar)', 'O-1A Extraordinary Ability in Tech & Science', 'EB-1A / EB-1B Priority Workers', 'H-1B Specialty Occupation & Cap-Exempt'],
    escrowServicesOffered: [
      'EB-2 NIW Dhanasar 3-Prong Strategy Assessment ($450)',
      'Full EB-2 NIW Petition & Brief Drafting ($2,800)',
      'O-1A Extraordinary Ability Evidence Dossier ($2,500)'
    ]
  },
  {
    id: 'exp_kuck_usa',
    name: 'Charles H. Kuck, Esq.',
    title: 'Managing Partner, Kuck Baxter LLC (Past President of AILA)',
    licenseNumber: 'GA-BAR-429980',
    accreditationBody: 'State Bar of Georgia & Past President of AILA',
    countryFocus: ['USA'],
    rating: 4.98,
    reviewsCount: 340,
    hourlyRateUSD: 300,
    consultationFeeUSD: 170,
    specialties: ['H-1B Specialty Occupation & RFEs', 'L-1A/L-1B Intra-Company Transfers', 'Federal Court APA Mandamus Actions', 'EB-1 Outstanding Researcher'],
    escrowServicesOffered: [
      'Federal Mandamus Delay Lawsuit Assessment ($600)',
      'H-1B Specialty Occupation & SOC Compliance Audit ($400)',
      'Full L-1A Executive Petition Drafting ($2,600)'
    ]
  },
  {
    id: 'exp_murthy_usa',
    name: 'Sheela Murthy, Esq.',
    title: 'President & Founder, Murthy Law Firm',
    licenseNumber: 'MD-BAR-910482 / NY-BAR',
    accreditationBody: 'Maryland State Bar & New York Bar / AILA Member',
    countryFocus: ['USA'],
    rating: 4.96,
    reviewsCount: 520,
    hourlyRateUSD: 275,
    consultationFeeUSD: 150,
    specialties: ['H-1B Cap Transfers & Cap-Exempt Research', 'STEM OPT 24-Month Extensions & Transitions', 'EB-2 / EB-3 PERM Labor Certification', 'AC21 Job Portability'],
    escrowServicesOffered: [
      'STEM OPT to Green Card Strategy Consultation ($350)',
      'H-1B RFE (Request for Evidence) Response Drafting ($850)',
      'Full PERM & I-140 Case Management ($2,400)'
    ]
  },
  {
    id: 'exp_kurzban_usa',
    name: 'Ira J. Kurzban, Esq.',
    title: 'Senior Partner, Kurzban Kurzban Tetzeli & Pratt P.A.',
    licenseNumber: 'FL-BAR-219480',
    accreditationBody: 'Florida Bar & Author of Kurzban\'s Immigration Law Sourcebook',
    countryFocus: ['USA'],
    rating: 4.99,
    reviewsCount: 295,
    hourlyRateUSD: 350,
    consultationFeeUSD: 200,
    specialties: ['Complex Federal Immigration Litigation', 'EB-1A Extraordinary Ability Petitions', 'EB-5 Immigrant Investor Program', 'BIA & Circuit Court Appeals'],
    escrowServicesOffered: [
      'Complex Ineligibility / High-Level Case Audit ($750)',
      'EB-1A Extraordinary Ability Petition Review ($1,200)',
      'Full Federal Court Representation ($3,500)'
    ]
  },
  {
    id: 'exp_att_michael_usa',
    name: 'Michael Stern, Esq.',
    title: 'US Immigration Attorney & Member of AILA',
    licenseNumber: 'NY-BAR-491028',
    accreditationBody: 'American Immigration Lawyers Association (AILA) / NY Bar',
    countryFocus: ['USA'],
    rating: 4.94,
    reviewsCount: 165,
    hourlyRateUSD: 210,
    consultationFeeUSD: 120,
    specialties: ['EB-2 National Interest Waiver (NIW)', 'O-1A Extraordinary Ability (Tech & Science)', 'H-1B Cap-Exempt & Specialty Visas', 'STEM OPT to Green Card Transitions'],
    escrowServicesOffered: [
      'EB-2 NIW Dhanasar 3-Prong Feasibility Review ($350)',
      'Full EB-2 NIW Petition Drafting & Filing Packet ($2,500)',
      'O-1A Extraordinary Ability Evidence Portfolio ($2,200)'
    ]
  },

  // -------------------------------------------------------------
  // 7. AUSTRALIA (AUS) - OMARA Registered Migration Agents, Law Societies
  // -------------------------------------------------------------
  {
    id: 'exp_loch_aus',
    name: 'Michael Loch, Solicitor',
    title: 'Principal Solicitor & Registered Migration Agent (MARN 1172810)',
    licenseNumber: 'MARN 1172810 / Law Society NSW',
    accreditationBody: 'Law Society of New South Wales & OMARA Australia',
    countryFocus: ['AUS'],
    rating: 4.97,
    reviewsCount: 210,
    hourlyRateUSD: 210,
    consultationFeeUSD: 120,
    specialties: ['TSS Subclass 482 Visa (Medium-Term Shortage)', 'Employer Nomination Scheme (Subclass 186 Direct PR)', 'Global Talent Visa (Subclass 858)', 'AAT Migration Appeals'],
    escrowServicesOffered: [
      'Subclass 186 Direct Entry Employer Nomination Audit ($550)',
      'Global Talent (Subclass 858) Endorsement Package ($1,900)',
      'TSS 482 Visa Lodgement & Compliance ($1,200)'
    ]
  },
  {
    id: 'exp_webster_aus',
    name: 'Mark Webster, MARN',
    title: 'Principal Registered Migration Agent, Acacia Immigration',
    licenseNumber: 'MARN 0004085',
    accreditationBody: 'Office of the Migration Agents Registration Authority (OMARA) & MIA',
    countryFocus: ['AUS'],
    rating: 4.96,
    reviewsCount: 310,
    hourlyRateUSD: 195,
    consultationFeeUSD: 110,
    specialties: ['General Skilled Migration (Subclass 189 & 190)', 'ACS & Engineers Australia Skills Assessments', 'Subclass 491 Regional Nominated', 'Expression of Interest (EOI) Optimization'],
    escrowServicesOffered: [
      'ACS / Engineers Australia Skills Assessment Strategy ($350)',
      'Full Subclass 189/190 Points Test & EOI Lodgement ($1,500)',
      'Subclass 491 Regional Roadmap ($800)'
    ]
  },
  {
    id: 'exp_hunter_aus',
    name: 'Susan Hunter, MARN',
    title: 'Principal Migration Consultant, Visa Solutions Australia',
    licenseNumber: 'MARN 0852975',
    accreditationBody: 'OMARA Australia & Migration Institute of Australia',
    countryFocus: ['AUS'],
    rating: 4.94,
    reviewsCount: 185,
    hourlyRateUSD: 180,
    consultationFeeUSD: 100,
    specialties: ['Subclass 482 TSS Employer Sponsorship', 'Subclass 485 Temporary Graduate Visa Strategy', 'DAMA Designated Area Agreements', 'TSS to Permanent Residency (186 TRT)'],
    escrowServicesOffered: [
      'Subclass 485 to 482/186 Strategy Plan ($300)',
      'TSS Sponsorship Compliance Review ($450)',
      'Full Subclass 482 Visa Case Management ($1,350)'
    ]
  },
  {
    id: 'exp_rayner_aus',
    name: 'Glenn Rayner, FMIA',
    title: 'Managing Director, MyMigration Australia (Fellow MIA)',
    licenseNumber: 'MARN 0317540',
    accreditationBody: 'Fellow of Migration Institute of Australia (FMIA) & OMARA',
    countryFocus: ['AUS'],
    rating: 4.95,
    reviewsCount: 160,
    hourlyRateUSD: 190,
    consultationFeeUSD: 105,
    specialties: ['State Nomination Pathways (NSW, VIC, SA Subclass 190)', 'Regional Skilled (Subclass 491)', 'Skills Assessment Review Appeals', 'Targeted Tech Sector Nominations'],
    escrowServicesOffered: [
      'State Nomination ROI & Points Optimization ($320)',
      'Skills Assessment Dossier Audit ($380)',
      'Full Subclass 190 State Nomination Package ($1,400)'
    ]
  },
  {
    id: 'exp_mara_liam_aus',
    name: 'Liam Harrington, MARN',
    title: 'Registered Migration Agent (MARN 1794021)',
    licenseNumber: 'MARA 1794021',
    accreditationBody: 'Migration Agents Registration Authority (OMARA Australia)',
    countryFocus: ['AUS'],
    rating: 4.93,
    reviewsCount: 139,
    hourlyRateUSD: 170,
    consultationFeeUSD: 95,
    specialties: ['Subclass 189/190 General Skilled Migration', 'ACS / Engineers Australia Skills Assessments', 'Subclass 482 TSS Employer Sponsorship', 'Subclass 485 Graduate Visa Strategy'],
    escrowServicesOffered: [
      'ACS / Engineers Australia Skills Assessment Dossier Audit ($300)',
      'Full Subclass 189/190 Points Test & EOI Management ($1,400)',
      'TSS 482 Employer Sponsorship Compliance Check ($450)'
    ]
  },

  // -------------------------------------------------------------
  // 8. NETHERLANDS (NLD) - Dutch Bar Association (NOvA) & SVMA
  // -------------------------------------------------------------
  {
    id: 'exp_vandijk_nld',
    name: 'Advocaat Sander van Dijk',
    title: 'Managing Partner, Kroes Advocaten Immigration Lawyers',
    licenseNumber: 'NOvA #A29410',
    accreditationBody: 'Nederlandse Orde van Advocaten (NOvA) & SVMA',
    countryFocus: ['NLD', 'DEU'],
    rating: 4.97,
    reviewsCount: 194,
    hourlyRateUSD: 215,
    consultationFeeUSD: 120,
    specialties: ['Highly Skilled Migrant (Kennismigrant)', 'Orientation Year (Zoekjaar) Applications', 'IND Sponsor Compliance Audits', 'Dutch 30% Tax Ruling Filings'],
    escrowServicesOffered: [
      'Kennismigrant IND Application Dossier Preparation ($420)',
      'Zoekjaar Orientation Year Filing & Nuffic Degree Verification ($280)',
      'Full Representation & IND Objection Filing ($1,350)'
    ]
  },
  {
    id: 'exp_deboer_nld',
    name: 'Advocaat Anouk de Boer',
    title: 'Senior Immigration Attorney, Everaert Advocaten',
    licenseNumber: 'NOvA #B19834',
    accreditationBody: 'Dutch Bar Association (NOvA) - Immigration Law Specialist',
    countryFocus: ['NLD'],
    rating: 4.95,
    reviewsCount: 168,
    hourlyRateUSD: 200,
    consultationFeeUSD: 110,
    specialties: ['DAFT (Dutch-American Friendship Treaty)', 'EU Blue Card Netherlands', 'Permanent Residency & Naturalization', 'Spousal / Unmarried Partner Visas'],
    escrowServicesOffered: [
      'DAFT Treaty Business Setup & Capital Verification ($650)',
      'EU Blue Card Fast-Track Contract Review ($320)',
      'Dutch Permanent Residency (Onbepaalde Tijd) Dossier ($950)'
    ]
  },

  // -------------------------------------------------------------
  // 9. IRELAND (IRL) - Law Society of Ireland & Bar of Ireland
  // -------------------------------------------------------------
  {
    id: 'exp_ocallaghan_irl',
    name: 'Conor O\'Callaghan, Solicitor',
    title: 'Principal, Gibson & Associates LLP (Corporate Immigration)',
    licenseNumber: 'Law Society of Ireland #S18492',
    accreditationBody: 'Law Society of Ireland & Dublin Solicitors Bar Association',
    countryFocus: ['IRL', 'GBR'],
    rating: 4.96,
    reviewsCount: 212,
    hourlyRateUSD: 230,
    consultationFeeUSD: 125,
    specialties: ['Critical Skills Employment Permits (CSEP)', 'Stamp 4 Fast-Track PR Applications', 'DETE Trusted Partner Sponsorship', 'Third Level Graduate (Stamp 1G) Transition'],
    escrowServicesOffered: [
      'CSEP Critical Skills Application Audit ($400)',
      'Stamp 4 Fast-Track PR Transition File ($850)',
      'Full DETE Appeal & Review Submission ($1,200)'
    ]
  },
  {
    id: 'exp_murphy_irl',
    name: 'Siobhan Murphy, Barrister-at-Law',
    title: 'Senior Counsel, Irish Immigration & Human Rights Law',
    licenseNumber: 'The Bar of Ireland #BL55219',
    accreditationBody: 'The Bar of Ireland (King\'s Inns)',
    countryFocus: ['IRL'],
    rating: 4.94,
    reviewsCount: 154,
    hourlyRateUSD: 220,
    consultationFeeUSD: 115,
    specialties: ['General Employment Permits', 'Spouse of Critical Skills Holder (Stamp 1G)', 'Irish Citizenship through Naturalisation', 'High Court Judicial Reviews'],
    escrowServicesOffered: [
      'Employment Permit Eligibility & Contract Structuring ($350)',
      'Irish Naturalisation Application Package ($750)',
      'Complex Visa Refusal Legal Opinion & Representation ($1,400)'
    ]
  },

  // -------------------------------------------------------------
  // 10. UNITED ARAB EMIRATES (ARE) - UAE Ministry of Justice & Dubai Legal Affairs
  // -------------------------------------------------------------
  {
    id: 'exp_almarri_are',
    name: 'Advocate Tariq Al-Marri, LL.M.',
    title: 'Senior Partner, Al Tamimi & Company (Private Client & Mobility)',
    licenseNumber: 'Dubai Legal Affairs Dept #DLAD-44021',
    accreditationBody: 'UAE Ministry of Justice & Dubai Legal Affairs Department',
    countryFocus: ['ARE'],
    rating: 4.98,
    reviewsCount: 280,
    hourlyRateUSD: 250,
    consultationFeeUSD: 135,
    specialties: ['Dubai 10-Year Golden Visa (Tech & Executive)', 'UAE Green Visa (5-Year Freelance)', 'DIFC / ADGM Corporate Structuring', 'Equivalency & Degree Attestation'],
    escrowServicesOffered: [
      'Dubai 10-Year Golden Visa VIP Nominations & Clearance ($550)',
      'Green Visa Freelance Package & Licensing ($450)',
      'Full Family Sponsorship VIP Legal Dossier ($800)'
    ]
  },
  {
    id: 'exp_sharma_are',
    name: 'Rajesh Sharma, Legal Consultant',
    title: 'Head of Global Mobility, BSA Ahmad Bin Hezeem & Associates LLP',
    licenseNumber: 'MOHRE Certified Legal Consultant #LC-88120',
    accreditationBody: 'Dubai Economy & Tourism (DET) & UAE Ministry of Justice',
    countryFocus: ['ARE', 'GBR'],
    rating: 4.95,
    reviewsCount: 225,
    hourlyRateUSD: 210,
    consultationFeeUSD: 110,
    specialties: ['Dubai Remote Work Visa (Virtual Working)', 'Executive Golden Visa Salary Attestation', 'Free Zone Tech Relocation Packages', 'UAE Tax Residency Certificates'],
    escrowServicesOffered: [
      'Dubai Virtual Working Visa Dossier ($280)',
      'Golden Visa Executive Category Fast-Track ($480)',
      'UAE Tax Residency & Ministry of Finance Certificate ($500)'
    ]
  }
];
