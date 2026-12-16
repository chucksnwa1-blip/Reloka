import { UniversityInstitution, SponsoringEmployer, ImmigrationExpert, VisaPathway } from '../types';

export const EXPANDED_VISA_PATHWAYS: VisaPathway[] = [
  {
    "id": "pw_can_express_entry",
    "countryCode": "CAN",
    "countryName": "Canada",
    "flagEmoji": "🇨🇦",
    "pathwayName": "Express Entry (Federal Skilled Worker)",
    "streamType": "PERMANENT_RESIDENCY",
    "processingTimeMonths": "5 - 7 months",
    "estimatedCostUSD": 1150,
    "minFundsRequiredUSD": 11300,
    "moneyNeededOfficial": "$15,263 CAD (1 person)",
    "moneyNeededApproxNGN": "approx. ₦16,860,000 NGN (rate as of 2026-12-07)",
    "salaryOrPointsSummary": "67/100 points (FSW grid) + separate CRS score (/1,270)",
    "officialSourceUrl": "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/federal-skilled-workers/six-selection-factors-federal-skilled-workers.html",
    "officialSourceName": "canada.ca (IRCC)",
    "lastChecked": "2026-12-15",
    "requiresJobOffer": false,
    "minEducation": "University degree or college diploma + education report (ECA)",
    "minExperienceYears": 1,
    "keyRequirements": [
      "Score at least 67 out of 100 points on Canada’s Federal Skilled Worker grid",
      "English or French test meeting CLB 7 in reading, writing, listening, and speaking",
      "At least 1 continuous year of skilled full-time work experience",
      "At least $15,263 CAD in savings for 1 person (unless exempt with a valid Canadian offer)"
    ],
    "pros": [
      "Leads directly to Permanent Residency",
      "No job offer required if your CRS score is high enough",
      "Allows you to include your spouse and children"
    ],
    "cons": [
      "Invitation rounds need a high separate CRS ranking score",
      "Education report (WES/ICAS) takes extra time"
    ],
    "pathOfLeastResistance": false,
    "scoreBreakdown": {
      "agePoints": 0,
      "educationPoints": 0,
      "experiencePoints": 0,
      "languagePoints": 0,
      "arrangedEmploymentPoints": 0,
      "adaptabilityPoints": 0,
      "fundsPoints": 0,
      "jobOfferPoints": 0,
      "totalScore": 0,
      "maxPossible": 100
    }
  },
  {
    "id": "pw_deu_opportunity_card",
    "countryCode": "DEU",
    "countryName": "Germany",
    "flagEmoji": "🇩🇪",
    "pathwayName": "Chancenkarte (Opportunity Card)",
    "streamType": "OPPORTUNITY_CARD",
    "processingTimeMonths": "1 - 3 months",
    "estimatedCostUSD": 85,
    "minFundsRequiredUSD": 14231,
    "moneyNeededOfficial": "€13,092 EUR (€1,091/mo blocked account)",
    "moneyNeededApproxNGN": "approx. ₦21,235,000 NGN (rate as of 2026-12-07)",
    "salaryOrPointsSummary": "6/14 points (or full German degree recognition)",
    "officialSourceUrl": "https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card",
    "officialSourceName": "make-it-in-germany.com",
    "lastChecked": "2026-12-07",
    "requiresJobOffer": false,
    "minEducation": "University degree or 2-year vocational training",
    "minExperienceYears": 2,
    "keyRequirements": [
      "University degree or at least 2 years of state-recognized vocational training",
      "Score 6 out of 14 points (or full German degree recognition)",
      "English B2 or German A1 language proof",
      "€13,092 EUR (€1,091/month) placed in a German blocked bank account"
    ],
    "pros": [
      "No job offer needed before moving to Germany",
      "Allows part-time work (up to 20 hours/week) while job hunting",
      "Can switch to a full work permit once hired"
    ],
    "cons": [
      "Must lock €13,092 EUR in a blocked account",
      "Valid for 1 year while looking for skilled work"
    ],
    "pathOfLeastResistance": false,
    "scoreBreakdown": {
      "agePoints": 0,
      "educationPoints": 0,
      "experiencePoints": 0,
      "languagePoints": 0,
      "fundsPoints": 0,
      "jobOfferPoints": 0,
      "totalScore": 0,
      "maxPossible": 14
    }
  },
  {
    "id": "pw_gbr_skilled_worker",
    "countryCode": "GBR",
    "countryName": "United Kingdom",
    "flagEmoji": "🇬🇧",
    "pathwayName": "Skilled Worker Visa",
    "streamType": "WORK_PERMIT",
    "processingTimeMonths": "3 - 8 weeks",
    "estimatedCostUSD": 2400,
    "minFundsRequiredUSD": 1628,
    "moneyNeededOfficial": "£1,270 GBP savings (+ £819/£1,618 visa fee & £1,035/yr health fee)",
    "moneyNeededApproxNGN": "approx. ₦2,430,000 NGN (rate as of 2026-12-07)",
    "salaryOrPointsSummary": "Job offer paying £41,700 GBP/year + 70 points",
    "officialSourceUrl": "https://www.gov.uk/skilled-worker-visa",
    "officialSourceName": "gov.uk",
    "lastChecked": "2026-12-07",
    "requiresJobOffer": true,
    "minEducation": "Eligible skilled job offer from UK licensed sponsor",
    "minExperienceYears": 1,
    "keyRequirements": [
      "Confirmed job offer from an approved UK sponsor employer",
      "Annual salary of at least £41,700 GBP (or higher going rate for the job)",
      "Approved English test at B1 level or higher",
      "£1,270 GBP savings held for 28 days (unless employer covers it)"
    ],
    "pros": [
      "Fast decision in 3 to 8 weeks",
      "Low personal savings rule (£1,270 GBP)",
      "Path to settlement (ILR) after 5 years"
    ],
    "cons": [
      "You cannot apply without a confirmed UK job offer first",
      "High upfront Immigration Health Surcharge (£1,035/year)"
    ],
    "pathOfLeastResistance": false,
    "scoreBreakdown": {
      "agePoints": 0,
      "educationPoints": 0,
      "experiencePoints": 0,
      "languagePoints": 0,
      "fundsPoints": 0,
      "jobOfferPoints": 0,
      "totalScore": 0,
      "maxPossible": 70
    }
  },
  {
    "id": "pw_lux_eu_blue_card",
    "countryCode": "LUX",
    "countryName": "Luxembourg",
    "flagEmoji": "🇱🇺",
    "pathwayName": "EU Blue Card (Luxembourg)",
    "streamType": "BLUE_CARD",
    "processingTimeMonths": "1 - 3 months",
    "estimatedCostUSD": 90,
    "minFundsRequiredUSD": 90,
    "moneyNeededOfficial": "€80 EUR visa fee (no fixed bank savings rule)",
    "moneyNeededApproxNGN": "approx. ₦135,000 NGN (rate as of 2026-12-07)",
    "salaryOrPointsSummary": "Signed work contract (6+ mos) paying €65,652+ EUR/year",
    "officialSourceUrl": "https://guichet.public.lu/en/citoyens/immigration/plus-3-mois/ressortissant-tiers/salarie-hautement-qualifie/carte-bleue-europeenne.html",
    "officialSourceName": "guichet.public.lu",
    "lastChecked": "2026-12-07",
    "requiresJobOffer": true,
    "minEducation": "3-year university degree (or 5 years high-level IT experience)",
    "minExperienceYears": 3,
    "keyRequirements": [
      "Signed work contract (6+ months) with a Luxembourg employer",
      "Annual salary of at least €65,652 EUR",
      "Recognized university degree or 5 years high-level IT experience"
    ],
    "pros": [
      "Low €80 EUR application fee",
      "Spouse can work in Luxembourg right away",
      "Free nationwide public trains, trams, and buses"
    ],
    "cons": [
      "Requires a signed Luxembourg job contract first",
      "Smaller job market than Germany or the UK"
    ],
    "pathOfLeastResistance": false,
    "scoreBreakdown": {
      "agePoints": 0,
      "educationPoints": 0,
      "experiencePoints": 0,
      "languagePoints": 0,
      "fundsPoints": 0,
      "jobOfferPoints": 0,
      "totalScore": 0,
      "maxPossible": 100
    }
  },
  {
    "id": "pw_nld_kennismigrant",
    "countryCode": "NLD",
    "countryName": "Netherlands",
    "flagEmoji": "🇳🇱",
    "pathwayName": "Highly Skilled Migrant (Kennismigrant)",
    "streamType": "WORK_PERMIT",
    "processingTimeMonths": "2 - 4 weeks",
    "estimatedCostUSD": 460,
    "minFundsRequiredUSD": 460,
    "moneyNeededOfficial": "€423 EUR fee (no fixed savings rule)",
    "moneyNeededApproxNGN": "approx. ₦686,000 NGN (rate as of 2026-12-07)",
    "salaryOrPointsSummary": "IND sponsor job offer paying €5,942/mo (30+) or €4,357/mo (<30)",
    "officialSourceUrl": "https://ind.nl/en/residence-permits/work/highly-skilled-migrant",
    "officialSourceName": "ind.nl",
    "lastChecked": "2026-12-07",
    "requiresJobOffer": true,
    "minEducation": "Higher education degree matching the skilled role",
    "minExperienceYears": 2,
    "keyRequirements": [
      "Job offer from an IND-recognized sponsor employer in the Netherlands",
      "Gross monthly salary of €5,942 EUR (age 30+) or €4,357 EUR (under 30)",
      "Valid passport and clean background declaration"
    ],
    "pros": [
      "Fast 2 to 4 week approval via IND sponsors",
      "English is widely spoken at work",
      "Spouse gets full permission to work"
    ],
    "cons": [
      "Employer must be on the official IND sponsor list first",
      "Rental housing in major Dutch cities is expensive"
    ],
    "pathOfLeastResistance": false,
    "scoreBreakdown": {
      "agePoints": 0,
      "educationPoints": 0,
      "experiencePoints": 0,
      "languagePoints": 0,
      "fundsPoints": 0,
      "jobOfferPoints": 0,
      "totalScore": 0,
      "maxPossible": 100
    }
  },
  {
    "id": "pw_nld_zoekjaar",
    "countryCode": "NLD",
    "countryName": "Netherlands",
    "flagEmoji": "🇳🇱",
    "pathwayName": "Orientation Year (Zoekjaar)",
    "streamType": "WORK_PERMIT",
    "processingTimeMonths": "4 - 8 weeks",
    "estimatedCostUSD": 280,
    "minFundsRequiredUSD": 280,
    "moneyNeededOfficial": "€254 EUR visa fee (no fixed savings rule)",
    "moneyNeededApproxNGN": "approx. ₦418,000 NGN (rate as of 2026-12-07)",
    "salaryOrPointsSummary": "No job offer needed; Master’s/PhD in past 3 yrs (Dutch or top-200 school)",
    "officialSourceUrl": "https://ind.nl/en/residence-permits/work/orientation-year-highly-educated-persons",
    "officialSourceName": "ind.nl",
    "lastChecked": "2026-12-07",
    "requiresJobOffer": false,
    "minEducation": "Master’s or PhD (past 3 years) from a Dutch or top-200 global university",
    "minExperienceYears": 0,
    "keyRequirements": [
      "Graduated within the past 3 years from a Dutch university or a top-200 world university",
      "Nuffic degree check if your degree was earned outside the Netherlands",
      "English (IELTS 6.0+) or Dutch proof if graduated abroad"
    ],
    "pros": [
      "1-year open work permit without needing an employer sponsor first",
      "Lower reduced salary minimum (€3,122 EUR/mo) when switching to Kennismigrant"
    ],
    "cons": [
      "Only available if your recent Master’s/PhD school is Dutch or ranked top-200 worldwide",
      "Valid for 1 year only"
    ],
    "pathOfLeastResistance": false,
    "scoreBreakdown": {
      "agePoints": 0,
      "educationPoints": 0,
      "experiencePoints": 0,
      "languagePoints": 0,
      "fundsPoints": 0,
      "jobOfferPoints": 0,
      "totalScore": 0,
      "maxPossible": 100
    }
  },
  {
    "id": "pw_irl_csep",
    "countryCode": "IRL",
    "countryName": "Ireland",
    "flagEmoji": "🇮🇪",
    "pathwayName": "Critical Skills Employment Permit",
    "streamType": "WORK_PERMIT",
    "processingTimeMonths": "4 - 8 weeks",
    "estimatedCostUSD": 1413,
    "minFundsRequiredUSD": 1413,
    "moneyNeededOfficial": "€1,000 EUR permit fee (+ €300 IRP card)",
    "moneyNeededApproxNGN": "approx. ₦2,108,000 NGN (rate as of 2026-12-07)",
    "salaryOrPointsSummary": "2-yr job offer paying €40,904+ EUR/yr (with degree) or €68,911+ EUR/yr",
    "officialSourceUrl": "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/critical-skills-employment-permit/",
    "officialSourceName": "enterprise.gov.ie",
    "lastChecked": "2026-12-07",
    "requiresJobOffer": true,
    "minEducation": "University degree in a Critical Skills field (or €68,911+ pay)",
    "minExperienceYears": 2,
    "keyRequirements": [
      "Confirmed 2-year job offer from an employer registered in Ireland",
      "Salary of at least €40,904 EUR/year (with relevant degree) or €68,911 EUR/year",
      "Role listed on Ireland’s Critical Skills Occupations List"
    ],
    "pros": [
      "Path to long-term Stamp 4 residency after 21 months",
      "English-speaking EU country",
      "Spouse can also work in Ireland"
    ],
    "cons": [
      "Cannot apply without a 2-year Irish job offer first",
      "Finding rental housing in Dublin is competitive"
    ],
    "pathOfLeastResistance": false,
    "scoreBreakdown": {
      "agePoints": 0,
      "educationPoints": 0,
      "experiencePoints": 0,
      "languagePoints": 0,
      "fundsPoints": 0,
      "jobOfferPoints": 0,
      "totalScore": 0,
      "maxPossible": 100
    }
  },
  {
    "id": "pw_irl_stamp1g",
    "countryCode": "IRL",
    "countryName": "Ireland",
    "flagEmoji": "🇮🇪",
    "pathwayName": "Third Level Graduate Scheme (Stamp 1G)",
    "streamType": "STUDY_PERMIT",
    "processingTimeMonths": "2 - 4 weeks",
    "estimatedCostUSD": 330,
    "minFundsRequiredUSD": 330,
    "moneyNeededOfficial": "€300 EUR residence card fee (for Irish college graduates)",
    "moneyNeededApproxNGN": "approx. ₦492,000 NGN (rate as of 2026-12-07)",
    "salaryOrPointsSummary": "No job offer needed; must graduate from an eligible Irish college",
    "officialSourceUrl": "https://www.irishimmigration.ie/my-situation-has-changed-since-i-arrived-in-ireland/third-level-graduate-programme/",
    "officialSourceName": "irishimmigration.ie",
    "lastChecked": "2026-12-07",
    "requiresJobOffer": false,
    "minEducation": "Recognized Honours Bachelor’s, Master’s, or PhD earned in Ireland",
    "minExperienceYears": 0,
    "keyRequirements": [
      "Completed an eligible degree inside Ireland (apply within 6 months of final results)",
      "Valid passport and private medical insurance",
      "Good character and legal student permission in Ireland"
    ],
    "pros": [
      "12 to 24 months full-time work permission in Ireland after graduation",
      "Helps you find a Critical Skills job sponsor"
    ],
    "cons": [
      "Only for people who studied at an Irish university or college",
      "Cannot be used directly from outside Ireland"
    ],
    "pathOfLeastResistance": false,
    "scoreBreakdown": {
      "agePoints": 0,
      "educationPoints": 0,
      "experiencePoints": 0,
      "languagePoints": 0,
      "fundsPoints": 0,
      "jobOfferPoints": 0,
      "totalScore": 0,
      "maxPossible": 100
    }
  },
  {
    "id": "pw_prt_digital_nomad",
    "countryCode": "PRT",
    "countryName": "Portugal",
    "flagEmoji": "🇵🇹",
    "pathwayName": "D8 Digital Nomad Visa",
    "streamType": "DIGITAL_NOMAD",
    "processingTimeMonths": "2 - 4 months",
    "estimatedCostUSD": 120,
    "minFundsRequiredUSD": 12000,
    "moneyNeededOfficial": "€11,040 EUR savings + €3,680 EUR/mo remote income (€110 fee)",
    "moneyNeededApproxNGN": "approx. ₦17,900,000 NGN (rate as of 2026-12-07)",
    "salaryOrPointsSummary": "€3,680 EUR/month remote income + €11,040 EUR savings",
    "officialSourceUrl": "https://vistos.mne.gov.pt/en/national-visas/general-information/type-of-visa",
    "officialSourceName": "vistos.mne.gov.pt",
    "lastChecked": "2026-12-07",
    "requiresJobOffer": false,
    "minEducation": "Any education (income-based visa)",
    "minExperienceYears": 1,
    "keyRequirements": [
      "Work remotely for an employer or clients outside Portugal",
      "Monthly remote income of at least €3,680 EUR/month (past 3 months)",
      "At least €11,040 EUR in bank savings",
      "Accommodation proof and clean criminal record"
    ],
    "pros": [
      "No Portuguese job offer required",
      "Access to the Schengen travel area",
      "Can lead to residency after 5 years"
    ],
    "cons": [
      "Requires steady €3,680 EUR/month remote earnings",
      "Consulate appointments can take time"
    ],
    "pathOfLeastResistance": false,
    "scoreBreakdown": {
      "agePoints": 0,
      "educationPoints": 0,
      "experiencePoints": 0,
      "languagePoints": 0,
      "fundsPoints": 0,
      "jobOfferPoints": 0,
      "totalScore": 0,
      "maxPossible": 100
    }
  },
  {
    "id": "pw_aus_subclass_189",
    "countryCode": "AUS",
    "countryName": "Australia",
    "flagEmoji": "🇦🇺",
    "pathwayName": "Skilled Independent Visa (Subclass 189)",
    "streamType": "PERMANENT_RESIDENCY",
    "processingTimeMonths": "3 - 10 months",
    "estimatedCostUSD": 4080,
    "minFundsRequiredUSD": 4080,
    "moneyNeededOfficial": "From AUD $6,135 visa fee (no fixed savings limit listed)",
    "moneyNeededApproxNGN": "approx. ₦6,087,000 NGN (rate as of 2026-12-07)",
    "salaryOrPointsSummary": "65+ points pass mark, age under 45, skills assessment",
    "officialSourceUrl": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested",
    "officialSourceName": "immi.homeaffairs.gov.au",
    "lastChecked": "2026-12-07",
    "requiresJobOffer": false,
    "minEducation": "University degree or trade qualification + Australian skills check",
    "minExperienceYears": 3,
    "keyRequirements": [
      "Under 45 years old when invited",
      "Job on Australia’s skilled list + positive skills assessment",
      "Score at least 65 points (80+ often needed in invitations)",
      "Competent English (IELTS 6.0+ each band; 8.0+ gives extra points)"
    ],
    "pros": [
      "Direct Permanent Residency without a job offer or state sponsor",
      "Live and work anywhere in Australia",
      "Access to Medicare public healthcare"
    ],
    "cons": [
      "High visa fee (from AUD $6,135)",
      "Competition in invitation rounds often requires 80+ points"
    ],
    "pathOfLeastResistance": false,
    "scoreBreakdown": {
      "agePoints": 0,
      "educationPoints": 0,
      "experiencePoints": 0,
      "languagePoints": 0,
      "fundsPoints": 0,
      "jobOfferPoints": 0,
      "totalScore": 0,
      "maxPossible": 100
    }
  },
  {
    "id": "pw_usa_eb2_niw",
    "countryCode": "USA",
    "countryName": "United States",
    "flagEmoji": "🇺🇸",
    "pathwayName": "EB-2 National Interest Waiver (NIW)",
    "streamType": "PERMANENT_RESIDENCY",
    "processingTimeMonths": "6 - 12 months",
    "estimatedCostUSD": 1015,
    "minFundsRequiredUSD": 1015,
    "moneyNeededOfficial": "$715 I-140 fee + $300 Asylum Fee (optional $2,965 priority)",
    "moneyNeededApproxNGN": "approx. ₦1,515,000 NGN (rate as of 2026-12-07)",
    "salaryOrPointsSummary": "Master’s/PhD (or Bachelor’s + 5 yrs work) + proven national value",
    "officialSourceUrl": "https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-second-preference-eb-2",
    "officialSourceName": "uscis.gov",
    "lastChecked": "2026-12-07",
    "requiresJobOffer": false,
    "minEducation": "Master’s/PhD OR Bachelor’s degree + 5 years progressive experience",
    "minExperienceYears": 5,
    "keyRequirements": [
      "Master’s or PhD degree (or Bachelor’s + 5 years progressive experience)",
      "Clear plan for work that brings strong value to the United States",
      "Evidence of past results, awards, leadership, or expert letters"
    ],
    "pros": [
      "No US employer or job offer required (self-petition)",
      "Leads to a US Green Card for you and family"
    ],
    "cons": [
      "Needs strong written evidence and recommendation letters",
      "Visa Bulletin wait times apply before final Green Card stage"
    ],
    "pathOfLeastResistance": false,
    "scoreBreakdown": {
      "agePoints": 0,
      "educationPoints": 0,
      "experiencePoints": 0,
      "languagePoints": 0,
      "fundsPoints": 0,
      "jobOfferPoints": 0,
      "totalScore": 0,
      "maxPossible": 100
    }
  },
  {
    "id": "pw_are_golden_visa",
    "countryCode": "ARE",
    "countryName": "United Arab Emirates",
    "flagEmoji": "🇦🇪",
    "pathwayName": "10-Year Golden Visa (Executives & Specialists)",
    "streamType": "PERMANENT_RESIDENCY",
    "processingTimeMonths": "1 - 3 weeks",
    "estimatedCostUSD": 1050,
    "minFundsRequiredUSD": 1050,
    "moneyNeededOfficial": "AED 2,800 - 4,000 fees (+ AED 30,000/mo UAE job contract)",
    "moneyNeededApproxNGN": "approx. ₦1,567,000 NGN (rate as of 2026-12-07)",
    "salaryOrPointsSummary": "UAE work contract paying AED 30,000/mo + Bachelor’s degree",
    "officialSourceUrl": "https://icp.gov.ae/en/services/golden-residency/",
    "officialSourceName": "icp.gov.ae",
    "lastChecked": "2026-12-07",
    "requiresJobOffer": true,
    "minEducation": "Attested Bachelor’s degree or higher",
    "minExperienceYears": 2,
    "keyRequirements": [
      "Valid UAE work contract paying at least AED 30,000/month",
      "Attested Bachelor’s degree or higher",
      "Skilled level 1 or 2 job role + UAE health insurance"
    ],
    "pros": [
      "10-year renewable residency",
      "0% personal income tax in the UAE",
      "Fast 1 to 3 week processing"
    ],
    "cons": [
      "Requires a valid UAE job contract paying AED 30,000/month or more",
      "Living costs in Dubai/Abu Dhabi can be high"
    ],
    "pathOfLeastResistance": false,
    "scoreBreakdown": {
      "agePoints": 0,
      "educationPoints": 0,
      "experiencePoints": 0,
      "languagePoints": 0,
      "fundsPoints": 0,
      "jobOfferPoints": 0,
      "totalScore": 0,
      "maxPossible": 100
    }
  },
  {
    "id": "pw_are_green_visa",
    "countryCode": "ARE",
    "countryName": "United Arab Emirates",
    "flagEmoji": "🇦🇪",
    "pathwayName": "5-Year Green Visa (Freelancers)",
    "streamType": "DIGITAL_NOMAD",
    "processingTimeMonths": "1 - 2 weeks",
    "estimatedCostUSD": 950,
    "minFundsRequiredUSD": 950,
    "moneyNeededOfficial": "AED 2,280 - 3,500 fees (+ AED 360k 2-yr income or solvency)",
    "moneyNeededApproxNGN": "approx. ₦1,417,000 NGN (rate as of 2026-12-07)",
    "salaryOrPointsSummary": "AED 360,000 over past 2 yrs (or solvency) + freelance permit",
    "officialSourceUrl": "https://icp.gov.ae/en/services/green-residence-visa-for-freelancing-and-self-employment/",
    "officialSourceName": "icp.gov.ae",
    "lastChecked": "2026-12-07",
    "requiresJobOffer": false,
    "minEducation": "Bachelor’s degree or specialized diploma",
    "minExperienceYears": 2,
    "keyRequirements": [
      "UAE freelance / self-employment permit",
      "Bachelor’s degree or specialized diploma",
      "AED 360,000 in self-employed income over the last 2 years (or proof of financial solvency)"
    ],
    "pros": [
      "5-year self-sponsored UAE residency with no local employer needed",
      "Allows family sponsorship",
      "6-month grace period if permit expires"
    ],
    "cons": [
      "Annual UAE freelance permit fees apply",
      "High 2-year freelance earnings or solvency proof required"
    ],
    "pathOfLeastResistance": false,
    "scoreBreakdown": {
      "agePoints": 0,
      "educationPoints": 0,
      "experiencePoints": 0,
      "languagePoints": 0,
      "fundsPoints": 0,
      "jobOfferPoints": 0,
      "totalScore": 0,
      "maxPossible": 100
    }
  }
];

export const EXPANDED_UNIVERSITIES: UniversityInstitution[] = [
  {
    "id": "uni_toronto",
    "name": "University of Toronto",
    "country": "CAN",
    "countryName": "Canada",
    "city": "Toronto, Ontario",
    "tuitionFeeRangeUSD": "$38,000 - $48,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "Master of Science in Applied Computing (MScAC)",
      "Master of Engineering (Software)",
      "Full-Time MBA (Rotman)"
    ],
    "intakeMonths": [
      "September (Fall)",
      "January (Winter)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "IRCC Designated Learning Institutions (DLI) List",
      "officialRegisterUrl": "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html"
    }
  },
  {
    "id": "uni_mcgill",
    "name": "McGill University",
    "country": "CAN",
    "countryName": "Canada",
    "city": "Montreal, Quebec",
    "tuitionFeeRangeUSD": "$26,000 - $36,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "M.Sc. Computer Science (Mila Institute)",
      "M.Eng. Electrical & Computer Engineering",
      "Master of Management in Analytics"
    ],
    "intakeMonths": [
      "September",
      "January"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "IRCC Designated Learning Institutions (DLI) List",
      "officialRegisterUrl": "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html"
    }
  },
  {
    "id": "uni_ubc",
    "name": "University of British Columbia (UBC)",
    "country": "CAN",
    "countryName": "Canada",
    "city": "Vancouver, BC",
    "tuitionFeeRangeUSD": "$32,000 - $42,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "Master of Data Science (MDS)",
      "M.Sc. Computer Science",
      "Master of Engineering Leadership (MEL)"
    ],
    "intakeMonths": [
      "September",
      "May"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "IRCC Designated Learning Institutions (DLI) List",
      "officialRegisterUrl": "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html"
    }
  },
  {
    "id": "uni_waterloo",
    "name": "University of Waterloo",
    "country": "CAN",
    "countryName": "Canada",
    "city": "Waterloo, Ontario",
    "tuitionFeeRangeUSD": "$24,000 - $34,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "Master of Mathematics in Computer Science",
      "Master of Engineering Co-op (ECE)",
      "Master of Data Science"
    ],
    "intakeMonths": [
      "September",
      "January",
      "May"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "IRCC Designated Learning Institutions (DLI) List",
      "officialRegisterUrl": "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html"
    }
  },
  {
    "id": "uni_alberta",
    "name": "University of Alberta",
    "country": "CAN",
    "countryName": "Canada",
    "city": "Edmonton, Alberta",
    "tuitionFeeRangeUSD": "$18,000 - $26,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "M.Sc. Computing Science (Amii Reinforcement Learning)",
      "M.Eng. Petroleum & Renewable Energy",
      "Master of Science in Internetworking"
    ],
    "intakeMonths": [
      "September",
      "January"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "IRCC Designated Learning Institutions (DLI) List",
      "officialRegisterUrl": "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html"
    }
  },
  {
    "id": "uni_mcmaster",
    "name": "McMaster University",
    "country": "CAN",
    "countryName": "Canada",
    "city": "Hamilton, Ontario",
    "tuitionFeeRangeUSD": "$22,000 - $30,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "Master of Engineering in Computing & Software",
      "Master of Biomedical Discovery",
      "Master of Technology Entrepreneurship"
    ],
    "intakeMonths": [
      "September",
      "January"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "IRCC Designated Learning Institutions (DLI) List",
      "officialRegisterUrl": "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html"
    }
  },
  {
    "id": "uni_tum",
    "name": "Technical University of Munich (TUM)",
    "country": "DEU",
    "countryName": "Germany",
    "city": "Munich, Bavaria",
    "tuitionFeeRangeUSD": "$4,000 - $6,000 / year",
    "postStudyWorkPermitYears": 1.5,
    "topPrograms": [
      "M.Sc. Informatics / Computer Science (English)",
      "M.Sc. Data Engineering and Analytics",
      "M.Sc. Management and Technology (TUM-BWL)"
    ],
    "intakeMonths": [
      "October (Winter)",
      "April (Summer)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Hochschulkompass & Anabin Recognized Universities",
      "officialRegisterUrl": "https://anabin.kmk.org/anabin.html"
    }
  },
  {
    "id": "uni_lmu_munich",
    "name": "Ludwig Maximilian University of Munich (LMU)",
    "country": "DEU",
    "countryName": "Germany",
    "city": "Munich, Bavaria",
    "tuitionFeeRangeUSD": "$350 - $1,500 / year (State Subsidized)",
    "postStudyWorkPermitYears": 1.5,
    "topPrograms": [
      "M.Sc. Data Science (Elite Graduate Program)",
      "M.Sc. Economics (English Track)",
      "M.Sc. Software Engineering"
    ],
    "intakeMonths": [
      "October (Winter)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Hochschulkompass & Anabin Recognized Universities",
      "officialRegisterUrl": "https://anabin.kmk.org/anabin.html"
    }
  },
  {
    "id": "uni_heidelberg",
    "name": "Heidelberg University",
    "country": "DEU",
    "countryName": "Germany",
    "city": "Heidelberg, Baden-Württemberg",
    "tuitionFeeRangeUSD": "$3,200 - $4,000 / year",
    "postStudyWorkPermitYears": 1.5,
    "topPrograms": [
      "M.Sc. Scientific Computing",
      "M.Sc. Translational Medical Research",
      "M.Sc. Physics (English)"
    ],
    "intakeMonths": [
      "October (Winter)",
      "April (Summer)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Hochschulkompass & Anabin Recognized Universities",
      "officialRegisterUrl": "https://anabin.kmk.org/anabin.html"
    }
  },
  {
    "id": "uni_rwth_aachen",
    "name": "RWTH Aachen University",
    "country": "DEU",
    "countryName": "Germany",
    "city": "Aachen, North Rhine-Westphalia",
    "tuitionFeeRangeUSD": "$700 - $1,800 / year (Semester Fee)",
    "postStudyWorkPermitYears": 1.5,
    "topPrograms": [
      "M.Sc. Computer Science",
      "M.Sc. Automotive Engineering",
      "M.Sc. Robotic Systems Engineering"
    ],
    "intakeMonths": [
      "October (Winter)",
      "April (Summer)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Hochschulkompass & Anabin Recognized Universities",
      "officialRegisterUrl": "https://anabin.kmk.org/anabin.html"
    }
  },
  {
    "id": "uni_kit",
    "name": "Karlsruhe Institute of Technology (KIT)",
    "country": "DEU",
    "countryName": "Germany",
    "city": "Karlsruhe, Baden-Württemberg",
    "tuitionFeeRangeUSD": "$3,200 - $4,200 / year",
    "postStudyWorkPermitYears": 1.5,
    "topPrograms": [
      "M.Sc. Electrical Engineering and Information Tech",
      "M.Sc. Energy Technologies (ENTECH)",
      "M.Sc. Computer Science"
    ],
    "intakeMonths": [
      "October (Winter)",
      "April (Summer)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Hochschulkompass & Anabin Recognized Universities",
      "officialRegisterUrl": "https://anabin.kmk.org/anabin.html"
    }
  },
  {
    "id": "uni_tu_berlin",
    "name": "Technical University of Berlin (TU Berlin)",
    "country": "DEU",
    "countryName": "Germany",
    "city": "Berlin",
    "tuitionFeeRangeUSD": "$750 / year (Administrative contribution)",
    "postStudyWorkPermitYears": 1.5,
    "topPrograms": [
      "M.Sc. Computer Science (Informatik)",
      "M.Sc. Global Production Engineering",
      "M.Sc. Information Systems Management"
    ],
    "intakeMonths": [
      "October (Winter)",
      "April (Summer)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Hochschulkompass & Anabin Recognized Universities",
      "officialRegisterUrl": "https://anabin.kmk.org/anabin.html"
    }
  },
  {
    "id": "uni_oxford",
    "name": "University of Oxford",
    "country": "GBR",
    "countryName": "United Kingdom",
    "city": "Oxford, England",
    "tuitionFeeRangeUSD": "$36,000 - $52,000 / year",
    "postStudyWorkPermitYears": 2,
    "topPrograms": [
      "M.Sc. Advanced Computer Science",
      "M.Sc. Statistical Science",
      "M.Sc. Financial Economics (Saïd)"
    ],
    "intakeMonths": [
      "October (Michaelmas)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UK Register of Licensed Student Sponsors (gov.uk)",
      "officialRegisterUrl": "https://www.gov.uk/government/publications/register-of-licensed-sponsors-students"
    }
  },
  {
    "id": "uni_cambridge",
    "name": "University of Cambridge",
    "country": "GBR",
    "countryName": "United Kingdom",
    "city": "Cambridge, England",
    "tuitionFeeRangeUSD": "$38,000 - $54,000 / year",
    "postStudyWorkPermitYears": 2,
    "topPrograms": [
      "M.Phil in Advanced Computer Science",
      "M.Phil in Machine Learning and Machine Intelligence",
      "Master of Finance"
    ],
    "intakeMonths": [
      "October"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UK Register of Licensed Student Sponsors (gov.uk)",
      "officialRegisterUrl": "https://www.gov.uk/government/publications/register-of-licensed-sponsors-students"
    }
  },
  {
    "id": "uni_imperial",
    "name": "Imperial College London",
    "country": "GBR",
    "countryName": "United Kingdom",
    "city": "London, England",
    "tuitionFeeRangeUSD": "$42,000 - $56,000 / year",
    "postStudyWorkPermitYears": 2,
    "topPrograms": [
      "M.Sc. Computing (Data & Software Systems)",
      "M.Sc. Health Data Analytics",
      "M.Sc. Sustainable Energy Futures"
    ],
    "intakeMonths": [
      "October"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UK Register of Licensed Student Sponsors (gov.uk)",
      "officialRegisterUrl": "https://www.gov.uk/government/publications/register-of-licensed-sponsors-students"
    }
  },
  {
    "id": "uni_ucl",
    "name": "University College London (UCL)",
    "country": "GBR",
    "countryName": "United Kingdom",
    "city": "London, England",
    "tuitionFeeRangeUSD": "$34,000 - $46,000 / year",
    "postStudyWorkPermitYears": 2,
    "topPrograms": [
      "M.Sc. Software Systems Engineering",
      "M.Sc. Financial Risk Management",
      "M.Sc. Data Science and Public Policy"
    ],
    "intakeMonths": [
      "September"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UK Register of Licensed Student Sponsors (gov.uk)",
      "officialRegisterUrl": "https://www.gov.uk/government/publications/register-of-licensed-sponsors-students"
    }
  },
  {
    "id": "uni_edinburgh",
    "name": "University of Edinburgh",
    "country": "GBR",
    "countryName": "United Kingdom",
    "city": "Edinburgh, Scotland",
    "tuitionFeeRangeUSD": "$28,000 - $38,000 / year",
    "postStudyWorkPermitYears": 2,
    "topPrograms": [
      "M.Sc. Computer Science",
      "M.Sc. High Performance Computing with Data Science",
      "M.Sc. Cognitive Science"
    ],
    "intakeMonths": [
      "September"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UK Register of Licensed Student Sponsors (gov.uk)",
      "officialRegisterUrl": "https://www.gov.uk/government/publications/register-of-licensed-sponsors-students"
    }
  },
  {
    "id": "uni_manchester",
    "name": "University of Manchester",
    "country": "GBR",
    "countryName": "United Kingdom",
    "city": "Manchester, England",
    "tuitionFeeRangeUSD": "$30,000 - $40,000 / year",
    "postStudyWorkPermitYears": 2,
    "topPrograms": [
      "M.Sc. Advanced Computer Science (Cyber Security)",
      "M.Sc. Renewable Energy and Clean Technology",
      "M.Sc. International Business and Management"
    ],
    "intakeMonths": [
      "September"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UK Register of Licensed Student Sponsors (gov.uk)",
      "officialRegisterUrl": "https://www.gov.uk/government/publications/register-of-licensed-sponsors-students"
    }
  },
  {
    "id": "uni_luxembourg",
    "name": "University of Luxembourg (Uni.lu)",
    "country": "LUX",
    "countryName": "Luxembourg",
    "city": "Esch-sur-Alzette (Belval)",
    "tuitionFeeRangeUSD": "$800 - $1,800 / year",
    "postStudyWorkPermitYears": 2,
    "topPrograms": [
      "Master in High-Performance Computing",
      "Master in Information and Computer Sciences (MICS)",
      "Master of Science in Quantitative Finance and Risk Management",
      "Master in Technopreneurship"
    ],
    "intakeMonths": [
      "September (Winter)",
      "February (Summer)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Ministry of Higher Education Accredited Institutions",
      "officialRegisterUrl": "https://guichet.public.lu/en/citoyens/enseignement-formation/etudes-superieures.html"
    }
  },
  {
    "id": "uni_lux_sb",
    "name": "Luxembourg School of Business (LSB)",
    "country": "LUX",
    "countryName": "Luxembourg",
    "city": "Luxembourg City",
    "tuitionFeeRangeUSD": "$16,000 - $22,000 / program",
    "postStudyWorkPermitYears": 2,
    "topPrograms": [
      "Master in Management (MiM) with Financial Center Internship",
      "Weekend Executive MBA (AACSB Accredited)",
      "Master in Digital Transformation"
    ],
    "intakeMonths": [
      "September",
      "March"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Ministry of Higher Education Accredited Institutions",
      "officialRegisterUrl": "https://guichet.public.lu/en/citoyens/enseignement-formation/etudes-superieures.html"
    }
  },
  {
    "id": "uni_lux_lunex",
    "name": "LUNEX International University of Health & Sports",
    "country": "LUX",
    "countryName": "Luxembourg",
    "city": "Differdange",
    "tuitionFeeRangeUSD": "$9,000 - $12,500 / year",
    "postStudyWorkPermitYears": 2,
    "topPrograms": [
      "M.Sc. Digital Health & Sports Analytics",
      "M.Sc. Physiotherapy & Clinical Rehab",
      "M.Sc. Sports Management and Digitalization"
    ],
    "intakeMonths": [
      "October",
      "April"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Ministry of Higher Education Accredited Institutions",
      "officialRegisterUrl": "https://guichet.public.lu/en/citoyens/enseignement-formation/etudes-superieures.html"
    }
  },
  {
    "id": "uni_porto",
    "name": "University of Porto (Universidade do Porto)",
    "country": "PRT",
    "countryName": "Portugal",
    "city": "Porto",
    "tuitionFeeRangeUSD": "$3,500 - $5,500 / year (International)",
    "postStudyWorkPermitYears": 1.5,
    "topPrograms": [
      "Master in Informatics and Computing Engineering (FEUP)",
      "Master in Data Science and Advanced Analytics",
      "Master in Bioengineering"
    ],
    "intakeMonths": [
      "September (1st Phase)",
      "January (2nd Phase)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "DGES Official Portuguese Higher Education Registry",
      "officialRegisterUrl": "https://www.dges.gov.pt/en"
    }
  },
  {
    "id": "uni_lisboa",
    "name": "University of Lisbon (Instituto Superior Técnico - IST)",
    "country": "PRT",
    "countryName": "Portugal",
    "city": "Lisbon",
    "tuitionFeeRangeUSD": "$4,000 - $6,500 / year",
    "postStudyWorkPermitYears": 1.5,
    "topPrograms": [
      "M.Sc. Computer Science and Engineering (IST)",
      "M.Sc. Telecommunications and Informatics",
      "Master in Energy Engineering and Management"
    ],
    "intakeMonths": [
      "September",
      "February"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "DGES Official Portuguese Higher Education Registry",
      "officialRegisterUrl": "https://www.dges.gov.pt/en"
    }
  },
  {
    "id": "uni_nova_lisboa",
    "name": "NOVA University of Lisbon (NOVA SBE & NOVA IMS)",
    "country": "PRT",
    "countryName": "Portugal",
    "city": "Lisbon / Carcavelos",
    "tuitionFeeRangeUSD": "$6,000 - $14,000 / year",
    "postStudyWorkPermitYears": 1.5,
    "topPrograms": [
      "M.Sc. Business Analytics & Data Science (NOVA IMS)",
      "Master in Finance (Triple Crown NOVA SBE)",
      "M.Sc. Software Engineering and Digital Systems"
    ],
    "intakeMonths": [
      "September",
      "January"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "DGES Official Portuguese Higher Education Registry",
      "officialRegisterUrl": "https://www.dges.gov.pt/en"
    }
  },
  {
    "id": "uni_coimbra",
    "name": "University of Coimbra",
    "country": "PRT",
    "countryName": "Portugal",
    "city": "Coimbra",
    "tuitionFeeRangeUSD": "$3,200 - $4,800 / year",
    "postStudyWorkPermitYears": 1.5,
    "topPrograms": [
      "Master in Informatics Engineering (FCTUC)",
      "Master in Biomedical Engineering",
      "Master in International Law and European Studies"
    ],
    "intakeMonths": [
      "September",
      "February"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "DGES Official Portuguese Higher Education Registry",
      "officialRegisterUrl": "https://www.dges.gov.pt/en"
    }
  },
  {
    "id": "uni_mit",
    "name": "Massachusetts Institute of Technology (MIT)",
    "country": "USA",
    "countryName": "United States",
    "city": "Cambridge, Massachusetts",
    "tuitionFeeRangeUSD": "$58,000 - $62,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "M.Eng. Electrical Engineering and Computer Science (EECS)",
      "Master of Business Analytics (MBAn - STEM)",
      "M.Sc. Computation for Design and Optimization"
    ],
    "intakeMonths": [
      "September (Fall)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "DHS Study in the States SEVP-Certified School Search",
      "officialRegisterUrl": "https://studyinthestates.dhs.gov/school-search"
    }
  },
  {
    "id": "uni_stanford",
    "name": "Stanford University",
    "country": "USA",
    "countryName": "United States",
    "city": "Stanford, California (Silicon Valley)",
    "tuitionFeeRangeUSD": "$56,000 - $64,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "M.Sc. Computer Science (Systems & Cloud)",
      "M.Sc. Management Science and Engineering (MS&E - STEM)",
      "Master of Science in Statistics (Data Science)"
    ],
    "intakeMonths": [
      "September"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "DHS Study in the States SEVP-Certified School Search",
      "officialRegisterUrl": "https://studyinthestates.dhs.gov/school-search"
    }
  },
  {
    "id": "uni_cmu",
    "name": "Carnegie Mellon University (CMU)",
    "country": "USA",
    "countryName": "United States",
    "city": "Pittsburgh, Pennsylvania",
    "tuitionFeeRangeUSD": "$52,000 - $59,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "Master of Science in Computer Science (SCS)",
      "Master of Information Technology Strategy (MITS)",
      "Master of Science in Computational Data Science (MCDS)"
    ],
    "intakeMonths": [
      "August (Fall)",
      "January (Spring)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "DHS Study in the States SEVP-Certified School Search",
      "officialRegisterUrl": "https://studyinthestates.dhs.gov/school-search"
    }
  },
  {
    "id": "uni_uc_berkeley",
    "name": "University of California, Berkeley (UC Berkeley)",
    "country": "USA",
    "countryName": "United States",
    "city": "Berkeley, California",
    "tuitionFeeRangeUSD": "$34,000 - $48,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "Master of Engineering (EECS - STEM)",
      "Master of Information and Data Science (MIDS)",
      "Master of Financial Engineering (Haas)"
    ],
    "intakeMonths": [
      "August (Fall)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "DHS Study in the States SEVP-Certified School Search",
      "officialRegisterUrl": "https://studyinthestates.dhs.gov/school-search"
    }
  },
  {
    "id": "uni_gatech",
    "name": "Georgia Institute of Technology (Georgia Tech)",
    "country": "USA",
    "countryName": "United States",
    "city": "Atlanta, Georgia",
    "tuitionFeeRangeUSD": "$29,000 - $35,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "M.Sc. Computer Science (Machine Learning / Systems)",
      "M.Sc. Analytics (Interdisciplinary STEM)",
      "M.Sc. Cybersecurity"
    ],
    "intakeMonths": [
      "August (Fall)",
      "January (Spring)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "DHS Study in the States SEVP-Certified School Search",
      "officialRegisterUrl": "https://studyinthestates.dhs.gov/school-search"
    }
  },
  {
    "id": "uni_purdue",
    "name": "Purdue University",
    "country": "USA",
    "countryName": "United States",
    "city": "West Lafayette, Indiana",
    "tuitionFeeRangeUSD": "$28,000 - $33,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "M.Sc. Computer and Information Technology",
      "M.Sc. Industrial Engineering & Operations Research",
      "Master of Science in Aviation & Aerospace Management"
    ],
    "intakeMonths": [
      "August",
      "January"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "DHS Study in the States SEVP-Certified School Search",
      "officialRegisterUrl": "https://studyinthestates.dhs.gov/school-search"
    }
  },
  {
    "id": "uni_melbourne",
    "name": "The University of Melbourne",
    "country": "AUS",
    "countryName": "Australia",
    "city": "Melbourne, Victoria",
    "tuitionFeeRangeUSD": "$32,000 - $44,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "Master of Information Technology (Computing)",
      "Master of Data Science",
      "Master of Engineering (Software / Biomedical)"
    ],
    "intakeMonths": [
      "February (Semester 1)",
      "July (Semester 2)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "CRICOS Official Register of Australian Courses & Schools",
      "officialRegisterUrl": "https://cricos.education.gov.au/"
    }
  },
  {
    "id": "uni_unsw",
    "name": "UNSW Sydney (University of New South Wales)",
    "country": "AUS",
    "countryName": "Australia",
    "city": "Sydney, New South Wales",
    "tuitionFeeRangeUSD": "$33,000 - $45,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "Master of Information Technology (Cybersecurity & Cloud)",
      "Master of Engineering Science (Electrical)",
      "Master of Financial Technology"
    ],
    "intakeMonths": [
      "February (Term 1)",
      "June (Term 2)",
      "September (Term 3)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "CRICOS Official Register of Australian Courses & Schools",
      "officialRegisterUrl": "https://cricos.education.gov.au/"
    }
  },
  {
    "id": "uni_sydney",
    "name": "The University of Sydney",
    "country": "AUS",
    "countryName": "Australia",
    "city": "Sydney, New South Wales",
    "tuitionFeeRangeUSD": "$34,000 - $46,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "Master of Computer Science (Software Innovations)",
      "Master of Complex Systems",
      "Master of Professional Engineering (Renewable Energy)"
    ],
    "intakeMonths": [
      "February",
      "August"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "CRICOS Official Register of Australian Courses & Schools",
      "officialRegisterUrl": "https://cricos.education.gov.au/"
    }
  },
  {
    "id": "uni_anu",
    "name": "Australian National University (ANU)",
    "country": "AUS",
    "countryName": "Australia",
    "city": "Canberra, ACT",
    "tuitionFeeRangeUSD": "$31,000 - $42,000 / year",
    "postStudyWorkPermitYears": 4,
    "topPrograms": [
      "Master of Computing (Data & Software Engineering)",
      "Master of Applied Cybernetics",
      "Master of Financial Management"
    ],
    "intakeMonths": [
      "February",
      "July"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "CRICOS Official Register of Australian Courses & Schools",
      "officialRegisterUrl": "https://cricos.education.gov.au/"
    }
  },
  {
    "id": "uni_monash",
    "name": "Monash University",
    "country": "AUS",
    "countryName": "Australia",
    "city": "Melbourne, Victoria",
    "tuitionFeeRangeUSD": "$30,000 - $41,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "Master of Information Technology",
      "Master of Business Information Systems",
      "Master of Cybersecurity and Cloud Computing"
    ],
    "intakeMonths": [
      "February",
      "July"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "CRICOS Official Register of Australian Courses & Schools",
      "officialRegisterUrl": "https://cricos.education.gov.au/"
    }
  },
  {
    "id": "uni_uq",
    "name": "The University of Queensland (UQ)",
    "country": "AUS",
    "countryName": "Australia",
    "city": "Brisbane, Queensland",
    "tuitionFeeRangeUSD": "$29,000 - $39,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "Master of Computer Science (Management)",
      "Master of Biotechnology (STEM)",
      "Master of Sustainable Energy"
    ],
    "intakeMonths": [
      "February",
      "July"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "CRICOS Official Register of Australian Courses & Schools",
      "officialRegisterUrl": "https://cricos.education.gov.au/"
    }
  },
  {
    "id": "uni_delft_nld",
    "name": "Delft University of Technology (TU Delft)",
    "country": "NLD",
    "countryName": "Netherlands",
    "city": "Delft, South Holland",
    "tuitionFeeRangeUSD": "$17,000 - $22,000 / year (Non-EU)",
    "postStudyWorkPermitYears": 1,
    "topPrograms": [
      "M.Sc. Computer Science (Data Science & Technology)",
      "M.Sc. Robotics & Autonomous Systems",
      "M.Sc. Sustainable Energy Technology"
    ],
    "intakeMonths": [
      "September"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "IND Recognized Educational Sponsors Register",
      "officialRegisterUrl": "https://ind.nl/en/public-register-recognised-sponsors/public-register-educational-institutions"
    }
  },
  {
    "id": "uni_amsterdam_nld",
    "name": "University of Amsterdam (UvA)",
    "country": "NLD",
    "countryName": "Netherlands",
    "city": "Amsterdam, North Holland",
    "tuitionFeeRangeUSD": "$16,000 - $21,000 / year",
    "postStudyWorkPermitYears": 1,
    "topPrograms": [
      "M.Sc. Computer Science",
      "M.Sc. Software Engineering",
      "M.Sc. Quantitative Economics & Finance"
    ],
    "intakeMonths": [
      "September",
      "February"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "IND Recognized Educational Sponsors Register",
      "officialRegisterUrl": "https://ind.nl/en/public-register-recognised-sponsors/public-register-educational-institutions"
    }
  },
  {
    "id": "uni_eindhoven_nld",
    "name": "Eindhoven University of Technology (TU/e - Brainport)",
    "country": "NLD",
    "countryName": "Netherlands",
    "city": "Eindhoven (Brainport High-Tech Hub)",
    "tuitionFeeRangeUSD": "$18,000 - $23,000 / year",
    "postStudyWorkPermitYears": 1,
    "topPrograms": [
      "M.Sc. Embedded Systems & Semiconductor Tech",
      "M.Sc. Data Science and Engineering",
      "M.Sc. Applied Physics"
    ],
    "intakeMonths": [
      "September"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "IND Recognized Educational Sponsors Register",
      "officialRegisterUrl": "https://ind.nl/en/public-register-recognised-sponsors/public-register-educational-institutions"
    }
  },
  {
    "id": "uni_trinity_irl",
    "name": "Trinity College Dublin (TCD)",
    "country": "IRL",
    "countryName": "Ireland",
    "city": "Dublin, Leinster",
    "tuitionFeeRangeUSD": "$20,000 - $28,000 / year",
    "postStudyWorkPermitYears": 2,
    "topPrograms": [
      "M.Sc. Computer Science (Future Networked Systems)",
      "M.Sc. Business Analytics",
      "M.Sc. Financial Risk Management"
    ],
    "intakeMonths": [
      "September"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Irish Immigration Interim List of Eligible Programmes (ILEP)",
      "officialRegisterUrl": "https://www.irishimmigration.ie/coming-to-study-in-ireland/what-are-my-study-visa-options/how-to-apply-for-long-term-study-visa/interim-list-of-eligible-programmes-ilep/"
    }
  },
  {
    "id": "uni_ucd_irl",
    "name": "University College Dublin (UCD Smurfit)",
    "country": "IRL",
    "countryName": "Ireland",
    "city": "Dublin, Leinster",
    "tuitionFeeRangeUSD": "$19,000 - $26,000 / year",
    "postStudyWorkPermitYears": 2,
    "topPrograms": [
      "M.Sc. Computer Science (Negotiated Learning)",
      "M.Sc. Data & Computational Science",
      "M.Sc. Quantitative Finance (Smurfit Triple Crown)"
    ],
    "intakeMonths": [
      "September",
      "January"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Irish Immigration Interim List of Eligible Programmes (ILEP)",
      "officialRegisterUrl": "https://www.irishimmigration.ie/coming-to-study-in-ireland/what-are-my-study-visa-options/how-to-apply-for-long-term-study-visa/interim-list-of-eligible-programmes-ilep/"
    }
  },
  {
    "id": "uni_galway_irl",
    "name": "University of Galway (MedTech & Computing)",
    "country": "IRL",
    "countryName": "Ireland",
    "city": "Galway, Connacht",
    "tuitionFeeRangeUSD": "$17,000 - $23,000 / year",
    "postStudyWorkPermitYears": 2,
    "topPrograms": [
      "M.Sc. Computer Science (Data Analytics)",
      "M.Sc. Biomedical Engineering",
      "M.Sc. Software Engineering and Database Technologies"
    ],
    "intakeMonths": [
      "September"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Irish Immigration Interim List of Eligible Programmes (ILEP)",
      "officialRegisterUrl": "https://www.irishimmigration.ie/coming-to-study-in-ireland/what-are-my-study-visa-options/how-to-apply-for-long-term-study-visa/interim-list-of-eligible-programmes-ilep/"
    }
  },
  {
    "id": "uni_khalifa_are",
    "name": "Khalifa University of Science and Technology",
    "country": "ARE",
    "countryName": "United Arab Emirates",
    "city": "Abu Dhabi, UAE",
    "tuitionFeeRangeUSD": "$15,000 - $22,000 / year (Full Scholarships Available)",
    "postStudyWorkPermitYears": 5,
    "topPrograms": [
      "M.Sc. Computer Science & Robotics",
      "M.Sc. Cybersecurity & Cloud Computing",
      "M.Sc. Petroleum Geosciences & Sustainable Energy"
    ],
    "intakeMonths": [
      "August (Fall)",
      "January (Spring)"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UAE Ministry of Education Accredited Universities List",
      "officialRegisterUrl": "https://www.moe.gov.ae/En/Pages/Home.aspx"
    }
  },
  {
    "id": "uni_aus_are",
    "name": "American University of Sharjah (AUS)",
    "country": "ARE",
    "countryName": "United Arab Emirates",
    "city": "Sharjah (University City), UAE",
    "tuitionFeeRangeUSD": "$18,000 - $25,000 / year",
    "postStudyWorkPermitYears": 2,
    "topPrograms": [
      "M.Sc. Computer Engineering (Cloud & IoT)",
      "M.Sc. Engineering Systems Management",
      "Master of Business Administration (MBA)"
    ],
    "intakeMonths": [
      "September",
      "February"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UAE Ministry of Education Accredited Universities List",
      "officialRegisterUrl": "https://www.moe.gov.ae/En/Pages/Home.aspx"
    }
  },
  {
    "id": "uni_uaeu_are",
    "name": "United Arab Emirates University (UAEU)",
    "country": "ARE",
    "countryName": "United Arab Emirates",
    "city": "Al Ain, Abu Dhabi, UAE",
    "tuitionFeeRangeUSD": "$14,000 - $20,000 / year",
    "postStudyWorkPermitYears": 3,
    "topPrograms": [
      "M.Sc. Information Technology Management",
      "M.Sc. Software Engineering",
      "M.Sc. Space Science & Remote Sensing"
    ],
    "intakeMonths": [
      "August",
      "January"
    ],
    "accreditedStatus": true,
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UAE Ministry of Education Accredited Universities List",
      "officialRegisterUrl": "https://www.moe.gov.ae/En/Pages/Home.aspx"
    }
  }
];

export const EXPANDED_SPONSORING_EMPLOYERS: SponsoringEmployer[] = [
  {
    "id": "emp_shopify_can",
    "companyName": "Shopify Canada",
    "country": "CAN",
    "industry": "E-Commerce Platforms & Infrastructure",
    "sponsorshipTypes": [
      "Global Skills Strategy (GTS 2-Week Visa)",
      "LMIA-Exempt Intra-Company",
      "Express Entry PR Support"
    ],
    "featuredJobTitle": "Staff Backend Distributed Systems Engineer (Go / Ruby)",
    "location": "Ottawa / Toronto / Remote Canada",
    "salaryRangeUSD": "$120,000 - $165,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Canada Job Bank & IRCC LMIA Compliance Portal",
      "officialRegisterUrl": "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/hire-temporary-foreign.html"
    }
  },
  {
    "id": "emp_open_text_can",
    "companyName": "OpenText Corporation",
    "country": "CAN",
    "industry": "Enterprise Information Management & Cloud",
    "sponsorshipTypes": [
      "Global Talent Stream (GTS)",
      "Ontario Immigrant Nominee Program (OINP Tech)",
      "Direct LMIA Sponsoring"
    ],
    "featuredJobTitle": "Senior Cloud Security Architect & DevOps Lead",
    "location": "Waterloo / Toronto, Ontario",
    "salaryRangeUSD": "$105,000 - $145,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Canada Job Bank & IRCC LMIA Compliance Portal",
      "officialRegisterUrl": "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/hire-temporary-foreign.html"
    }
  },
  {
    "id": "emp_rbc_tech_can",
    "companyName": "Royal Bank of Canada (RBC Tech & Data)",
    "country": "CAN",
    "industry": "Banking, Fintech & Data Engineering",
    "sponsorshipTypes": [
      "Global Talent Stream Category A",
      "Express Entry High-Wage Job Offer"
    ],
    "featuredJobTitle": "Lead Data Science & Analytics Specialist",
    "location": "Toronto / Vancouver / Montreal",
    "salaryRangeUSD": "$135,000 - $180,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Canada Job Bank & IRCC LMIA Compliance Portal",
      "officialRegisterUrl": "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/hire-temporary-foreign.html"
    }
  },
  {
    "id": "emp_cgi_can",
    "companyName": "CGI Group Inc.",
    "country": "CAN",
    "industry": "IT Consulting, Cloud & Systems Integration",
    "sponsorshipTypes": [
      "Quebec Skilled Worker / PEQ Sponsor",
      "Federal GTS Visa",
      "PNP Tech Draw Partner"
    ],
    "featuredJobTitle": "Solutions Architect - Government & Cloud Systems",
    "location": "Montreal / Ottawa / Calgary",
    "salaryRangeUSD": "$95,000 - $135,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Canada Job Bank & IRCC LMIA Compliance Portal",
      "officialRegisterUrl": "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/hire-temporary-foreign.html"
    }
  },
  {
    "id": "emp_sap_de",
    "companyName": "SAP SE",
    "country": "DEU",
    "industry": "Enterprise Cloud ERP & Business Software",
    "sponsorshipTypes": [
      "EU Blue Card Direct Track",
      "Fast-Track Skilled Worker (§81a AufenthG)",
      "Relocation Bonus & Reloka Onboarding"
    ],
    "featuredJobTitle": "Principal Cloud Platform Architect (Kubernetes / Go)",
    "location": "Walldorf / Berlin / Munich, Germany",
    "salaryRangeUSD": "$95,000 - $135,000 / year (€90k - €125k)",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Make it in Germany Official Job & Visa Portal",
      "officialRegisterUrl": "https://www.make-it-in-germany.com/en/working-in-germany/job-listings"
    }
  },
  {
    "id": "emp_siemens_de",
    "companyName": "Siemens AG & Siemens Healthineers",
    "country": "DEU",
    "industry": "Industrial Automation, Digital Tech & Medical Systems",
    "sponsorshipTypes": [
      "EU Blue Card Fast Track",
      "Opportunity Card Conversion (§20a)",
      "Shortage Occupation Stream (§18b)"
    ],
    "featuredJobTitle": "Embedded Systems & Industrial IoT Software Engineer",
    "location": "Munich / Erlangen / Nuremberg, Germany",
    "salaryRangeUSD": "$88,000 - $122,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Make it in Germany Official Job & Visa Portal",
      "officialRegisterUrl": "https://www.make-it-in-germany.com/en/working-in-germany/job-listings"
    }
  },
  {
    "id": "emp_zalando_de",
    "companyName": "Zalando SE",
    "country": "DEU",
    "industry": "E-Commerce & High-Scale Cloud Platform",
    "sponsorshipTypes": [
      "EU Blue Card (Shortage ICT)",
      "Fast-Track Visa Assistance",
      "Relocation Package & Temporary Housing"
    ],
    "featuredJobTitle": "Senior Data Platform Engineer (Spark / Kafka)",
    "location": "Berlin / Dortmund, Germany",
    "salaryRangeUSD": "$90,000 - $120,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Make it in Germany Official Job & Visa Portal",
      "officialRegisterUrl": "https://www.make-it-in-germany.com/en/working-in-germany/job-listings"
    }
  },
  {
    "id": "emp_bmw_tech_de",
    "companyName": "BMW Group (TechOffice & Autonomous Driving)",
    "country": "DEU",
    "industry": "Automotive Software & Autonomous Systems",
    "sponsorshipTypes": [
      "EU Blue Card Direct Sponsorship",
      "Accelerated Procedure for Skilled Workers",
      "Relocation Stipend"
    ],
    "featuredJobTitle": "Computer Vision & Autonomous Driving Engineer (C++ / ROS)",
    "location": "Munich / Unterschleißheim, Germany",
    "salaryRangeUSD": "$92,000 - $130,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Make it in Germany Official Job & Visa Portal",
      "officialRegisterUrl": "https://www.make-it-in-germany.com/en/working-in-germany/job-listings"
    }
  },
  {
    "id": "emp_revolut_uk",
    "companyName": "Revolut Technologies Ltd.",
    "country": "GBR",
    "industry": "Global Fintech & Core Banking Infrastructure",
    "sponsorshipTypes": [
      "UK Skilled Worker License (A-Rated)",
      "Certificate of Sponsorship (Defined/Undefined CoS)",
      "Global Talent Visa Endorsement Supporter"
    ],
    "featuredJobTitle": "Lead Core Banking Infrastructure Engineer (Java / AWS)",
    "location": "London (Canary Wharf) / Hybrid UK",
    "salaryRangeUSD": "$110,000 - $155,000 / year (£85k - £120k)",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UK Register of Licensed Worker Sponsors (gov.uk)",
      "officialRegisterUrl": "https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers"
    }
  },
  {
    "id": "emp_arm_uk",
    "companyName": "Arm Limited",
    "country": "GBR",
    "industry": "Semiconductor Architecture & Silicon Design",
    "sponsorshipTypes": [
      "UK Skilled Worker Visa (CoS)",
      "High Potential Individual (HPI) Sponsorship",
      "Relocation & Visa Fee Coverage"
    ],
    "featuredJobTitle": "Principal CPU Microarchitecture & Verification Engineer",
    "location": "Cambridge / Manchester, United Kingdom",
    "salaryRangeUSD": "$105,000 - $150,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UK Register of Licensed Worker Sponsors (gov.uk)",
      "officialRegisterUrl": "https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers"
    }
  },
  {
    "id": "emp_deepmind_uk",
    "companyName": "Google DeepMind (UK Operations)",
    "country": "GBR",
    "industry": "Advanced Computing & Scientific Research",
    "sponsorshipTypes": [
      "Global Talent Visa (Royal Society)",
      "Skilled Worker A-Rated Sponsor",
      "Full Relocation & Dependent Support"
    ],
    "featuredJobTitle": "Research Scientist - Applied Computing Systems",
    "location": "London (King’s Cross), United Kingdom",
    "salaryRangeUSD": "$150,000 - $220,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UK Register of Licensed Worker Sponsors (gov.uk)",
      "officialRegisterUrl": "https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers"
    }
  },
  {
    "id": "emp_barclays_uk",
    "companyName": "Barclays International Banking",
    "country": "GBR",
    "industry": "Investment Banking, Quantitative Tech & Risk",
    "sponsorshipTypes": [
      "UK Skilled Worker Visa (Tier 2 Equivalent)",
      "Certificate of Sponsorship Fast-Track",
      "NHS Surcharge Reimbursement"
    ],
    "featuredJobTitle": "Quantitative Analytics Developer (Python / C++)",
    "location": "London / Glasgow / Northampton",
    "salaryRangeUSD": "$95,000 - $138,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UK Register of Licensed Worker Sponsors (gov.uk)",
      "officialRegisterUrl": "https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers"
    }
  },
  {
    "id": "emp_amazon_lux",
    "companyName": "Amazon Europe Core SARL",
    "country": "LUX",
    "industry": "E-Commerce Infrastructure, AWS & Operations HQ",
    "sponsorshipTypes": [
      "Luxembourg EU Blue Card",
      "Direct Ministry of Foreign Affairs (MAEE) Fast-Track",
      "Relocation Package with Temporary Belval Housing"
    ],
    "featuredJobTitle": "Software Development Manager - European Payment Systems",
    "location": "Luxembourg City (Cloche d’Or / Kirchberg)",
    "salaryRangeUSD": "$125,000 - $175,000 / year (€115k - €160k)",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "ADEM Luxembourg Work & Employer Portal",
      "officialRegisterUrl": "https://adem.public.lu/en/demandeurs-demploi.html"
    }
  },
  {
    "id": "emp_spuerkeess_lux",
    "companyName": "Spuerkeess (Banque et Caisse d’Épargne de l’État)",
    "country": "LUX",
    "industry": "State Banking, Capital Markets & Digital Wealth",
    "sponsorshipTypes": [
      "EU Blue Card High-Skilled Tech",
      "ADEM Labor Exemption for Shortage ICT",
      "Language Training (French/Luxembourgish) Support"
    ],
    "featuredJobTitle": "Lead Cybersecurity & Core Banking Modernization Engineer",
    "location": "Luxembourg City (19, Avenue de la Liberté)",
    "salaryRangeUSD": "$98,000 - $140,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "ADEM Luxembourg Work & Employer Portal",
      "officialRegisterUrl": "https://adem.public.lu/en/demandeurs-demploi.html"
    }
  },
  {
    "id": "emp_pwc_lux",
    "companyName": "PwC Luxembourg",
    "country": "LUX",
    "industry": "Financial Advisory, Tax Tech & European Auditing",
    "sponsorshipTypes": [
      "Luxembourg EU Blue Card",
      "Impatriate Relocation Tax Scheme Partner (50% Tax Relief)",
      "Work Permit for Highly Qualified Workers"
    ],
    "featuredJobTitle": "Senior Manager - Financial Data Analytics & Risk Assurance",
    "location": "Luxembourg City (Crystal Park, Gasperich)",
    "salaryRangeUSD": "$90,000 - $130,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "ADEM Luxembourg Work & Employer Portal",
      "officialRegisterUrl": "https://adem.public.lu/en/demandeurs-demploi.html"
    }
  },
  {
    "id": "emp_ses_lux",
    "companyName": "SES Satellites (Société Européenne des Satellites)",
    "country": "LUX",
    "industry": "Space Telecommunications, O3b Satellites & Defense",
    "sponsorshipTypes": [
      "Luxembourg EU Blue Card",
      "High-Skilled Aerospace Permit",
      "Complete Relocation & Family Schooling Concierge"
    ],
    "featuredJobTitle": "Satellite Network Architect & Ground Software Systems Lead",
    "location": "Betzdorf Castle / Luxembourg City",
    "salaryRangeUSD": "$105,000 - $148,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "ADEM Luxembourg Work & Employer Portal",
      "officialRegisterUrl": "https://adem.public.lu/en/demandeurs-demploi.html"
    }
  },
  {
    "id": "emp_outsystems_prt",
    "companyName": "OutSystems Portugal",
    "country": "PRT",
    "industry": "Low-Code Enterprise Cloud Platforms",
    "sponsorshipTypes": [
      "IAPMEI Tech Visa Certified (Fast-Track SEF/AIMA)",
      "D3 Highly Qualified Activity Visa",
      "Relocation & NIF Tax Support"
    ],
    "featuredJobTitle": "Senior Platform Core Runtime Engineer (C# / Distributed Systems)",
    "location": "Lisbon / Braga / Remote Portugal",
    "salaryRangeUSD": "$65,000 - $95,000 / year (€60k - €88k)",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "AIMA & Portuguese Visa Official Guidelines",
      "officialRegisterUrl": "https://aima.gov.pt/"
    }
  },
  {
    "id": "emp_farfetch_prt",
    "companyName": "Farfetch Portugal",
    "country": "PRT",
    "industry": "Luxury Fashion Tech & Global Marketplaces",
    "sponsorshipTypes": [
      "Tech Visa IAPMEI Fast-Track",
      "D3 Highly Qualified Residence Permit",
      "Remote-First Flexible Sponsorship"
    ],
    "featuredJobTitle": "Lead Search & Recommendation Systems Engineer (Python)",
    "location": "Porto / Lisbon / Guimarães",
    "salaryRangeUSD": "$60,000 - $90,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "AIMA & Portuguese Visa Official Guidelines",
      "officialRegisterUrl": "https://aima.gov.pt/"
    }
  },
  {
    "id": "emp_feedzai_prt",
    "companyName": "Feedzai (Financial Crime Prevention)",
    "country": "PRT",
    "industry": "Fintech Security, Anti-Fraud & Real-Time Risk Systems",
    "sponsorshipTypes": [
      "Tech Visa Certified by IAPMEI",
      "D3 Visa Fast-Track AIMA Appointment",
      "Schengen Residency Sponsorship"
    ],
    "featuredJobTitle": "Senior Risk & Anti-Fraud Systems Architect",
    "location": "Lisbon / Coimbra / Porto",
    "salaryRangeUSD": "$70,000 - $102,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "AIMA & Portuguese Visa Official Guidelines",
      "officialRegisterUrl": "https://aima.gov.pt/"
    }
  },
  {
    "id": "emp_talkdesk_prt",
    "companyName": "Talkdesk Portugal",
    "country": "PRT",
    "industry": "Cloud Contact Center & Customer Experience Software",
    "sponsorshipTypes": [
      "Tech Visa Framework Accredited",
      "D3 Highly Skilled Worker",
      "Relocation Stipend & Portuguese Health Registration"
    ],
    "featuredJobTitle": "Staff VoIP & Real-Time Communication Systems Engineer",
    "location": "Lisbon / Porto / Coimbra",
    "salaryRangeUSD": "$62,000 - $92,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "AIMA & Portuguese Visa Official Guidelines",
      "officialRegisterUrl": "https://aima.gov.pt/"
    }
  },
  {
    "id": "emp_google_usa",
    "companyName": "Google LLC (Alphabet)",
    "country": "USA",
    "industry": "Search, Cloud Infrastructure & Distributed Platforms",
    "sponsorshipTypes": [
      "H-1B Specialty Occupation",
      "O-1 Extraordinary Ability",
      "EB-2 / EB-3 PERM Green Card Sponsorship",
      "L-1 Intra-Company Transfer"
    ],
    "featuredJobTitle": "Staff Distributed Storage Infrastructure Engineer (C++ / Go)",
    "location": "Mountain View, CA / New York, NY / Seattle, WA",
    "salaryRangeUSD": "$175,000 - $265,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "USCIS H-1B & Permanent Worker Official Resources",
      "officialRegisterUrl": "https://www.uscis.gov/working-in-the-united-states"
    }
  },
  {
    "id": "emp_microsoft_usa",
    "companyName": "Microsoft Corporation",
    "country": "USA",
    "industry": "Azure Cloud Computing & Enterprise Software",
    "sponsorshipTypes": [
      "H-1B Cap & Cap-Exempt Transfers",
      "EB-2 NIW / PERM Green Card Fast Track",
      "J-1 Scholar Transition to O-1"
    ],
    "featuredJobTitle": "Principal Cloud Systems & Security Architect (Azure Core)",
    "location": "Redmond, WA / Silicon Valley, CA / Atlanta, GA",
    "salaryRangeUSD": "$165,000 - $250,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "USCIS H-1B & Permanent Worker Official Resources",
      "officialRegisterUrl": "https://www.uscis.gov/working-in-the-united-states"
    }
  },
  {
    "id": "emp_mayo_clinic_usa",
    "companyName": "Mayo Clinic & Research Institute",
    "country": "USA",
    "industry": "Healthcare, Biomedical Informatics & Cap-Exempt Research",
    "sponsorshipTypes": [
      "Cap-Exempt H-1B (No Lottery Needed)",
      "J-1 Research Alien with O-1 / EB-2 NIW Support",
      "Direct Permanent Residency Support"
    ],
    "featuredJobTitle": "Senior Clinical Bioinformatics & Genomics Scientist",
    "location": "Rochester, MN / Jacksonville, FL / Phoenix, AZ",
    "salaryRangeUSD": "$130,000 - $185,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "USCIS H-1B & Permanent Worker Official Resources",
      "officialRegisterUrl": "https://www.uscis.gov/working-in-the-united-states"
    }
  },
  {
    "id": "emp_nvidia_usa",
    "companyName": "NVIDIA Corporation",
    "country": "USA",
    "industry": "Accelerated Computing, GPU Architecture & Chip Design",
    "sponsorshipTypes": [
      "H-1B Visa Sponsorship",
      "O-1A Extraordinary Ability in Science",
      "EB-2 PERM Expedited Green Card Sponsorship"
    ],
    "featuredJobTitle": "Senior CUDA Compiler & Deep Learning Hardware Architect",
    "location": "Santa Clara, CA / Austin, TX / Redmond, WA",
    "salaryRangeUSD": "$170,000 - $260,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "USCIS H-1B & Permanent Worker Official Resources",
      "officialRegisterUrl": "https://www.uscis.gov/working-in-the-united-states"
    }
  },
  {
    "id": "emp_atlassian_aus",
    "companyName": "Atlassian Australia",
    "country": "AUS",
    "industry": "Collaboration Software & Enterprise Cloud (Jira / Confluence)",
    "sponsorshipTypes": [
      "Temporary Skill Shortage (TSS Subclass 482 - Medium Term)",
      "Employer Nomination Scheme (Subclass 186 Direct PR)",
      "Global Talent Employer Sponsored (GTES)"
    ],
    "featuredJobTitle": "Staff Site Reliability & Cloud Infrastructure Engineer (AWS / Kubernetes)",
    "location": "Sydney, NSW / Work Anywhere Australia",
    "salaryRangeUSD": "$130,000 - $185,000 / year ($195k - $275k AUD)",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Australian Dept. of Home Affairs Sponsor Guidelines",
      "officialRegisterUrl": "https://immi.homeaffairs.gov.au/visas/employing-and-sponsoring-someone/sponsoring-workers"
    }
  },
  {
    "id": "emp_canva_aus",
    "companyName": "Canva Australia",
    "country": "AUS",
    "industry": "Visual Communication, Design & High-Scale Media",
    "sponsorshipTypes": [
      "TSS 482 Visa Accredited Sponsor",
      "Subclass 186 Transition to Permanent Residency",
      "Full Relocation to Sydney"
    ],
    "featuredJobTitle": "Lead Software Engineer - Media & Design Platform",
    "location": "Sydney (Surry Hills), NSW, Australia",
    "salaryRangeUSD": "$125,000 - $178,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Australian Dept. of Home Affairs Sponsor Guidelines",
      "officialRegisterUrl": "https://immi.homeaffairs.gov.au/visas/employing-and-sponsoring-someone/sponsoring-workers"
    }
  },
  {
    "id": "emp_csiro_aus",
    "companyName": "CSIRO (Commonwealth Scientific and Industrial Research Organisation)",
    "country": "AUS",
    "industry": "National Scientific Research, Data61 & Renewable Tech",
    "sponsorshipTypes": [
      "Global Talent Independent (GTI) Pathway Supporter",
      "Subclass 482 Government Business Sponsor",
      "Direct PR Subclass 186 Fast-Track"
    ],
    "featuredJobTitle": "Senior Research Scientist - Quantum Computing & Cyber Resilience (Data61)",
    "location": "Canberra (ACT) / Melbourne (VIC) / Brisbane (QLD)",
    "salaryRangeUSD": "$105,000 - $152,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Australian Dept. of Home Affairs Sponsor Guidelines",
      "officialRegisterUrl": "https://immi.homeaffairs.gov.au/visas/employing-and-sponsoring-someone/sponsoring-workers"
    }
  },
  {
    "id": "emp_macquarie_aus",
    "companyName": "Macquarie Group",
    "country": "AUS",
    "industry": "Global Investment Banking, Green Infrastructure & FinTech",
    "sponsorshipTypes": [
      "Subclass 482 TSS Visa (Shortage List)",
      "Subclass 186 PR Sponsorship",
      "Relocation & Accommodation Support"
    ],
    "featuredJobTitle": "Senior Quantitative Systems Engineer - Global Energy Commodities",
    "location": "Sydney (50 Martin Place) / Melbourne, Australia",
    "salaryRangeUSD": "$120,000 - $175,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Australian Dept. of Home Affairs Sponsor Guidelines",
      "officialRegisterUrl": "https://immi.homeaffairs.gov.au/visas/employing-and-sponsoring-someone/sponsoring-workers"
    }
  },
  {
    "id": "emp_asml_nld",
    "companyName": "ASML Netherlands B.V.",
    "country": "NLD",
    "industry": "Semiconductor Lithography & Deep Tech Engineering",
    "sponsorshipTypes": [
      "IND Recognized Sponsor (Fast-Track 2-Week Kennismigrant)",
      "30% Tax Facility Processing",
      "Full Relocation & Temporary Housing Package"
    ],
    "featuredJobTitle": "Senior Embedded Software Architect - EUV Lithography Control",
    "location": "Veldhoven / Eindhoven (Brainport), Netherlands",
    "salaryRangeUSD": "$105,000 - $155,000 / year (€95k - €140k)",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "IND Public Register of Recognized Labour Sponsors",
      "officialRegisterUrl": "https://ind.nl/en/public-register-recognised-sponsors/public-register-regular-labour-and-highly-skilled-migrants"
    }
  },
  {
    "id": "emp_booking_nld",
    "companyName": "Booking.com B.V.",
    "country": "NLD",
    "industry": "Global Travel Tech, Cloud Architecture & Search Platform",
    "sponsorshipTypes": [
      "Kennismigrant (Highly Skilled Migrant)",
      "Orientation Year (Zoekjaar) Transition",
      "Direct International Flight & Housing Allowance"
    ],
    "featuredJobTitle": "Principal Distributed Systems Engineer - Search & Booking Platform",
    "location": "Amsterdam (Oosterdokseiland HQ), Netherlands",
    "salaryRangeUSD": "$115,000 - $165,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "IND Public Register of Recognized Labour Sponsors",
      "officialRegisterUrl": "https://ind.nl/en/public-register-recognised-sponsors/public-register-regular-labour-and-highly-skilled-migrants"
    }
  },
  {
    "id": "emp_adyen_nld",
    "companyName": "Adyen N.V.",
    "country": "NLD",
    "industry": "Global FinTech & Omnichannel Payments Platform",
    "sponsorshipTypes": [
      "Kennismigrant Visa Sponsorship",
      "30% Ruling Tax Assistance",
      "EU Blue Card Support"
    ],
    "featuredJobTitle": "Staff Backend Software Engineer (Java / High-Throughput Core Banking)",
    "location": "Amsterdam (Rokin Campus), Netherlands",
    "salaryRangeUSD": "$110,000 - $160,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "IND Public Register of Recognized Labour Sponsors",
      "officialRegisterUrl": "https://ind.nl/en/public-register-recognised-sponsors/public-register-regular-labour-and-highly-skilled-migrants"
    }
  },
  {
    "id": "emp_stripe_irl",
    "companyName": "Stripe Ireland Ltd.",
    "country": "IRL",
    "industry": "Global Payments Infrastructure & Financial Software",
    "sponsorshipTypes": [
      "Critical Skills Employment Permit (CSEP Fast-Track)",
      "Stamp 4 PR Transition Support (21-Month)",
      "Relocation Stipend & Health Insurance"
    ],
    "featuredJobTitle": "Staff Infrastructure Engineer - Global Payments Routing",
    "location": "Dublin (Silicon Docks / Grand Canal Dock), Ireland",
    "salaryRangeUSD": "$130,000 - $190,000 / year (€120k - €175k)",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "DETE Trusted Partner & Critical Skills Employment Rules",
      "officialRegisterUrl": "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/"
    }
  },
  {
    "id": "emp_google_irl",
    "companyName": "Google Ireland (EMEA Headquarters)",
    "country": "IRL",
    "industry": "Cloud Computing, Software Systems & EMEA Enterprise Tech",
    "sponsorshipTypes": [
      "Critical Skills Employment Permit",
      "Intra-Company Transfer",
      "Comprehensive Relocation & Spousal Support"
    ],
    "featuredJobTitle": "Site Reliability Engineering Manager - Google Cloud Platform",
    "location": "Dublin (Barrow Street), Ireland",
    "salaryRangeUSD": "$125,000 - $185,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "DETE Trusted Partner & Critical Skills Employment Rules",
      "officialRegisterUrl": "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/"
    }
  },
  {
    "id": "emp_pfizer_irl",
    "companyName": "Pfizer Global Supply Ireland",
    "country": "IRL",
    "industry": "Biopharmaceuticals, BioTech & Sterile Injectables",
    "sponsorshipTypes": [
      "Critical Skills Employment Permit (STEM Shortage)",
      "Stamp 1G Graduate Intake Program",
      "Full Pension & Health Plan"
    ],
    "featuredJobTitle": "Senior Process Automation & Data Scientist",
    "location": "Dublin (Grange Castle) / Cork (Ringaskiddy), Ireland",
    "salaryRangeUSD": "$95,000 - $140,000 / year",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "DETE Trusted Partner & Critical Skills Employment Rules",
      "officialRegisterUrl": "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/"
    }
  },
  {
    "id": "emp_g42_are",
    "companyName": "G42 (Group 42 Cloud & Technology Holding)",
    "country": "ARE",
    "industry": "Cloud Infrastructure, Enterprise Software & Data Platforms",
    "sponsorshipTypes": [
      "Dubai/Abu Dhabi 10-Year Golden Visa Nomination",
      "0% Tax Relocation Package",
      "Comprehensive Health & Family Visa Sponsorship"
    ],
    "featuredJobTitle": "Lead Research Scientist - Cloud & Data Systems",
    "location": "Abu Dhabi (Al Maryah Island) / Dubai (DIFC), UAE",
    "salaryRangeUSD": "$140,000 - $220,000 / year (Tax-Free AED)",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "MOHRE & ICP Official UAE Residency Services",
      "officialRegisterUrl": "https://icp.gov.ae/en/"
    }
  },
  {
    "id": "emp_emirates_are",
    "companyName": "The Emirates Group (Aviation & IT Tech)",
    "country": "ARE",
    "industry": "Global Aviation, Flight Systems & Enterprise Digitalization",
    "sponsorshipTypes": [
      "MOHRE Employment Residence Visa (3-Year Renewable)",
      "Furnished Accommodation & Transport Allowance",
      "Annual Flight Tickets for Family"
    ],
    "featuredJobTitle": "Principal Cloud Platform Architect - Global Flight Scheduling Systems",
    "location": "Dubai (Emirates Group HQ, Garhoud), UAE",
    "salaryRangeUSD": "$110,000 - $165,000 / year (Tax-Free AED)",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "MOHRE & ICP Official UAE Residency Services",
      "officialRegisterUrl": "https://icp.gov.ae/en/"
    }
  },
  {
    "id": "emp_careem_are",
    "companyName": "Careem (An Uber Company)",
    "country": "ARE",
    "industry": "Super App Platform, Mobility & FinTech Services",
    "sponsorshipTypes": [
      "Green Visa & Tech Specialist Golden Visa Support",
      "Remote-First Flexibility in UAE",
      "Complete Dubai Visa Processing"
    ],
    "featuredJobTitle": "Staff iOS & Distributed Backend Engineer - Careem Pay",
    "location": "Dubai (Dubai Media City), UAE",
    "salaryRangeUSD": "$105,000 - $155,000 / year (Tax-Free AED)",
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "MOHRE & ICP Official UAE Residency Services",
      "officialRegisterUrl": "https://icp.gov.ae/en/"
    }
  }
];

export const EXPANDED_IMMIGRATION_EXPERTS: ImmigrationExpert[] = [
  {
    "id": "exp_singer_can",
    "name": "Colin R. Singer, Esq.",
    "title": "Managing Partner, Singer & Associates / Immigration.ca",
    "licenseNumber": "Barreau du Québec / CBA Member",
    "accreditationBody": "Barreau du Québec & Canadian Bar Association (CBA)",
    "countryFocus": [
      "CAN"
    ],
    "hourlyRateUSD": 220,
    "consultationFeeUSD": 125,
    "specialties": [
      "Express Entry (FSWP & CEC)",
      "Quebec Arrima & PEQ",
      "Global Talent Stream LMIA",
      "Provincial Nominee Programs (PNP)"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "CICC Public Register of Licensed Consultants",
      "officialRegisterUrl": "https://college-ic.ca/protecting-the-public/find-an-immigration-consultant"
    }
  },
  {
    "id": "exp_bellissimo_can",
    "name": "Mario D. Bellissimo, C.S.",
    "title": "Certified Specialist in Citizenship & Immigration Law (LSO)",
    "licenseNumber": "LSO #36291B",
    "accreditationBody": "Law Society of Ontario (Certified Specialist)",
    "countryFocus": [
      "CAN"
    ],
    "hourlyRateUSD": 260,
    "consultationFeeUSD": 150,
    "specialties": [
      "Complex Express Entry Appeals",
      "Federal Court Judicial Review",
      "Medical/Financial Inadmissibility",
      "Corporate LMIA Compliance"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "CICC Public Register of Licensed Consultants",
      "officialRegisterUrl": "https://college-ic.ca/protecting-the-public/find-an-immigration-consultant"
    }
  },
  {
    "id": "exp_green_can",
    "name": "Stephen W. Green, Esq.",
    "title": "Senior Partner, Green and Spiegel LLP",
    "licenseNumber": "LSO #24918C",
    "accreditationBody": "Law Society of Ontario & Past Chair CBA Immigration Section",
    "countryFocus": [
      "CAN",
      "USA"
    ],
    "hourlyRateUSD": 240,
    "consultationFeeUSD": 140,
    "specialties": [
      "Start-Up Visa (SUV) Program",
      "Intra-Company Transfers (ICT / C12)",
      "Global Skills Strategy (2-week)",
      "Cross-Border US-Canada Relocation"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "CICC Public Register of Licensed Consultants",
      "officialRegisterUrl": "https://college-ic.ca/protecting-the-public/find-an-immigration-consultant"
    }
  },
  {
    "id": "exp_cohen_can",
    "name": "David Cohen, Senior Counsel",
    "title": "Senior Attorney, Campbell Cohen Canadian Immigration Law",
    "licenseNumber": "Barreau de Montréal / LSO",
    "accreditationBody": "Barreau de Montréal (Quebec Bar) & LSO",
    "countryFocus": [
      "CAN"
    ],
    "hourlyRateUSD": 195,
    "consultationFeeUSD": 110,
    "specialties": [
      "Federal Skilled Worker (FSW)",
      "Canadian Experience Class (CEC)",
      "Spousal Sponsorship",
      "Study-to-PR Transition Roadmap"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "CICC Public Register of Licensed Consultants",
      "officialRegisterUrl": "https://college-ic.ca/protecting-the-public/find-an-immigration-consultant"
    }
  },
  {
    "id": "exp_rcic_sarah",
    "name": "Sarah Jenkins, RCIC",
    "title": "Regulated Canadian Immigration Consultant (R709212)",
    "licenseNumber": "CICC R709212",
    "accreditationBody": "College of Immigration and Citizenship Consultants (CICC)",
    "countryFocus": [
      "CAN"
    ],
    "hourlyRateUSD": 150,
    "consultationFeeUSD": 85,
    "specialties": [
      "Express Entry (FSW/CEC)",
      "PNP Category STEM Draws",
      "Global Talent Stream LMIA",
      "Post-Grad Work Permit (PGWP)"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "CICC Public Register of Licensed Consultants",
      "officialRegisterUrl": "https://college-ic.ca/protecting-the-public/find-an-immigration-consultant"
    }
  },
  {
    "id": "exp_schirp_deu",
    "name": "Rechtsanwalt Dr. Thomas Schirp",
    "title": "Managing Partner, Schirp & Partner Rechtsanwälte mbB",
    "licenseNumber": "RAK-BLN-104928",
    "accreditationBody": "Rechtsanwaltskammer Berlin (Berlin Bar) & DAV",
    "countryFocus": [
      "DEU",
      "LUX"
    ],
    "hourlyRateUSD": 210,
    "consultationFeeUSD": 115,
    "specialties": [
      "Opportunity Card (Chancenkarte §20a AufenthG)",
      "EU Blue Card (§18g AufenthG)",
      "ZAB Statement of Comparability",
      "IT Specialist Fast-Track"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "German Federal Bar Association (BRAK) Official Register",
      "officialRegisterUrl": "https://www.brak.de/en/"
    }
  },
  {
    "id": "exp_hasse_deu",
    "name": "Rechtsanwalt Sven Hasse",
    "title": "Specialist in German Migration Law, Hasse & Partner",
    "licenseNumber": "RAK-BLN-774912",
    "accreditationBody": "Deutscher Anwaltverein (DAV) - AG Migrationsrecht",
    "countryFocus": [
      "DEU"
    ],
    "hourlyRateUSD": 190,
    "consultationFeeUSD": 100,
    "specialties": [
      "Skilled Immigration Act (Fachkräfteeinwanderungsgesetz)",
      "Accelerated Skilled Worker Procedure (§81a)",
      "Foreign Degree Recognition (IHK/ZAB)"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "German Federal Bar Association (BRAK) Official Register",
      "officialRegisterUrl": "https://www.brak.de/en/"
    }
  },
  {
    "id": "exp_schuppert_deu",
    "name": "Rechtsanwältin Dr. Ursula Schuppert",
    "title": "Fachanwältin für Migrationsrecht (Frankfurt Bar)",
    "licenseNumber": "RAK-FFM-882104",
    "accreditationBody": "Rechtsanwaltskammer Frankfurt am Main",
    "countryFocus": [
      "DEU"
    ],
    "hourlyRateUSD": 225,
    "consultationFeeUSD": 120,
    "specialties": [
      "Freelance & Self-Employment Visas (§21)",
      "Niederlassungserlaubnis (Permanent Settlement)",
      "Corporate Relocation Packages",
      "Family Reunification"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "German Federal Bar Association (BRAK) Official Register",
      "officialRegisterUrl": "https://www.brak.de/en/"
    }
  },
  {
    "id": "exp_law_hans",
    "name": "RA Hans Müller",
    "title": "Certified Specialist Lawyer for German & EU Migration Law",
    "licenseNumber": "RA-BLN-998231",
    "accreditationBody": "Rechtsanwaltskammer Berlin (Berlin Bar)",
    "countryFocus": [
      "DEU",
      "LUX"
    ],
    "hourlyRateUSD": 180,
    "consultationFeeUSD": 95,
    "specialties": [
      "Opportunity Card (Chancenkarte §20a)",
      "EU Blue Card (§18g)",
      "Luxembourg High-Skilled Tech Visa",
      "ZAB Credential Statement Disputes"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "German Federal Bar Association (BRAK) Official Register",
      "officialRegisterUrl": "https://www.brak.de/en/"
    }
  },
  {
    "id": "exp_devine_gbr",
    "name": "Laura Devine, Solicitor",
    "title": "Managing Partner, Laura Devine Immigration (London & NY)",
    "licenseNumber": "SRA ID 154820",
    "accreditationBody": "Law Society of England & Wales / Solicitor of Senior Courts",
    "countryFocus": [
      "GBR",
      "USA"
    ],
    "hourlyRateUSD": 280,
    "consultationFeeUSD": 160,
    "specialties": [
      "Global Talent Visa (Tech Nation & Royal Society)",
      "UK Skilled Worker Visa (Sponsor Compliance)",
      "Innovator Founder Visa",
      "High Potential Individual (HPI)"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "SRA / IAA (OISC) Immigration Adviser Register",
      "officialRegisterUrl": "https://www.gov.uk/find-an-immigration-adviser"
    }
  },
  {
    "id": "exp_trott_gbr",
    "name": "Philip Trott, Senior Counsel",
    "title": "Senior Counsel, Bates Wells Immigration Practice",
    "licenseNumber": "SRA ID 112940",
    "accreditationBody": "Law Society of England & Wales & ILPA (Legal 500 Hall of Fame)",
    "countryFocus": [
      "GBR"
    ],
    "hourlyRateUSD": 270,
    "consultationFeeUSD": 155,
    "specialties": [
      "Complex Skilled Worker Sponsorship",
      "Indefinite Leave to Remain (ILR)",
      "Scale-up Visa Framework",
      "Home Office Administrative Review & Appeals"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "SRA / IAA (OISC) Immigration Adviser Register",
      "officialRegisterUrl": "https://www.gov.uk/find-an-immigration-adviser"
    }
  },
  {
    "id": "exp_carter_gbr",
    "name": "Nichola Carter, Solicitor",
    "title": "Managing Partner, Carter Thomas Solicitors",
    "licenseNumber": "SRA ID 432190",
    "accreditationBody": "Law Society of England & Wales & ILPA",
    "countryFocus": [
      "GBR"
    ],
    "hourlyRateUSD": 230,
    "consultationFeeUSD": 130,
    "specialties": [
      "Sponsor Licences for Tech Employers",
      "Skilled Worker Minimum Salary Compliance (£41,700)",
      "Student-to-Work Conversions",
      "British Citizenship"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "SRA / IAA (OISC) Immigration Adviser Register",
      "officialRegisterUrl": "https://www.gov.uk/find-an-immigration-adviser"
    }
  },
  {
    "id": "exp_oisc_david",
    "name": "David O’Connor, OISC L3",
    "title": "Senior Immigration Solicitor & OISC Level 3 Practitioner",
    "licenseNumber": "OISC F201800042",
    "accreditationBody": "Office of the Immigration Services Commissioner (OISC UK)",
    "countryFocus": [
      "GBR"
    ],
    "hourlyRateUSD": 165,
    "consultationFeeUSD": 90,
    "specialties": [
      "UK Skilled Worker Visa (CoS Compliance)",
      "Innovator Founder Visa",
      "Global Talent Route Endorsements",
      "Administrative Review Appeals"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "SRA / IAA (OISC) Immigration Adviser Register",
      "officialRegisterUrl": "https://www.gov.uk/find-an-immigration-adviser"
    }
  },
  {
    "id": "exp_prum_lux",
    "name": "Me. François Prum",
    "title": "Avocat à la Cour, Former Bâtonnier of the Luxembourg Bar",
    "licenseNumber": "BARREAU-LUX-1988",
    "accreditationBody": "Ordre des Avocats du Barreau de Luxembourg",
    "countryFocus": [
      "LUX"
    ],
    "hourlyRateUSD": 290,
    "consultationFeeUSD": 165,
    "specialties": [
      "High-Skilled Tech Worker Authorisation de Séjour",
      "EU Blue Card Luxembourg (€65,652 threshold)",
      "MAEE Fast-Track Approvals",
      "Impatriate Relocation Tax Scheme"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Barreau de Luxembourg Official Lawyer Directory",
      "officialRegisterUrl": "https://www.barreau.lu/"
    }
  },
  {
    "id": "exp_att_elena_lux",
    "name": "Me. Claire Schmit-Laurent",
    "title": "Avocat à la Cour (Luxembourg Bar Association)",
    "licenseNumber": "BARREAU-LUX-4819",
    "accreditationBody": "Ordre des Avocats du Barreau de Luxembourg",
    "countryFocus": [
      "LUX"
    ],
    "hourlyRateUSD": 195,
    "consultationFeeUSD": 110,
    "specialties": [
      "Luxembourg EU Blue Card",
      "Minister of Foreign Affairs (MAEE) Authorisation de Séjour",
      "Impatriate Relocation Tax Optimization",
      "Formation Continue Co-Financing"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Barreau de Luxembourg Official Lawyer Directory",
      "officialRegisterUrl": "https://www.barreau.lu/"
    }
  },
  {
    "id": "exp_defay_lux",
    "name": "Me. Céline Defay",
    "title": "Avocat à la Cour, Elvinger Hoss Prussen Employment & Immigration",
    "licenseNumber": "BARREAU-LUX-5632",
    "accreditationBody": "Ordre des Avocats du Barreau de Luxembourg",
    "countryFocus": [
      "LUX"
    ],
    "hourlyRateUSD": 240,
    "consultationFeeUSD": 135,
    "specialties": [
      "Cross-Border Commuter & Secondment Structures",
      "Financial Sector Visas (CSSF/MAEE)",
      "High-Skilled Residence Permits",
      "Luxembourg Citizenship after 5 Years"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Barreau de Luxembourg Official Lawyer Directory",
      "officialRegisterUrl": "https://www.barreau.lu/"
    }
  },
  {
    "id": "exp_silva_prt",
    "name": "Dr. Tiago Camarinha Silva",
    "title": "Senior Partner, Edge International Lawyers (Lisbon)",
    "licenseNumber": "OA-45812",
    "accreditationBody": "Ordem dos Advogados Portugueses (Lisbon Bar)",
    "countryFocus": [
      "PRT"
    ],
    "hourlyRateUSD": 190,
    "consultationFeeUSD": 105,
    "specialties": [
      "D8 Digital Nomad Visa (Subordinate & Remote)",
      "D3 Highly Qualified Tech Activity",
      "Tech Visa (IAPMEI) Framework",
      "Non-Habitual Resident (NHR 2.0 / IFICI)"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Ordem dos Advogados Official Lawyer Search",
      "officialRegisterUrl": "https://portal.oa.pt/"
    }
  },
  {
    "id": "exp_lima_prt",
    "name": "Dr. Vanessa Lima",
    "title": "Managing Immigration Attorney, Prime Legal Lisbon",
    "licenseNumber": "OA-58210",
    "accreditationBody": "Ordem dos Advogados Portugueses",
    "countryFocus": [
      "PRT"
    ],
    "hourlyRateUSD": 165,
    "consultationFeeUSD": 90,
    "specialties": [
      "D8 Digital Nomad Visa",
      "D7 Passive Income Route",
      "NIF & Portuguese Bank Opening",
      "AIMA Appointment Representation"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Ordem dos Advogados Official Lawyer Search",
      "officialRegisterUrl": "https://portal.oa.pt/"
    }
  },
  {
    "id": "exp_adv_miguel_prt",
    "name": "Dr. Miguel Vasconcelos",
    "title": "Advogado Especialista em Imigração e Nacionalidade",
    "licenseNumber": "OA-PRT-52109",
    "accreditationBody": "Ordem dos Advogados Portugueses (Lisbon Bar)",
    "countryFocus": [
      "PRT"
    ],
    "hourlyRateUSD": 140,
    "consultationFeeUSD": 75,
    "specialties": [
      "D8 Digital Nomad Visa",
      "D3 Highly Qualified Tech Visa",
      "Tech Visa (IAPMEI) Framework",
      "NIF & Portuguese Bank Opening"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Ordem dos Advogados Official Lawyer Search",
      "officialRegisterUrl": "https://portal.oa.pt/"
    }
  },
  {
    "id": "exp_pinheiro_prt",
    "name": "Dr. Pedro Catão Pinheiro",
    "title": "Senior Immigration Counsel, GPA Advogados",
    "licenseNumber": "OA-39201",
    "accreditationBody": "Ordem dos Advogados Portugueses",
    "countryFocus": [
      "PRT"
    ],
    "hourlyRateUSD": 175,
    "consultationFeeUSD": 95,
    "specialties": [
      "Tech Visa (IAPMEI) Company Certification",
      "Startup Visa Portugal",
      "D2 Entrepreneur Visa",
      "EU Family Reunification"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Ordem dos Advogados Official Lawyer Search",
      "officialRegisterUrl": "https://portal.oa.pt/"
    }
  },
  {
    "id": "exp_mehta_usa",
    "name": "Cyrus D. Mehta, Esq.",
    "title": "Managing Partner, Cyrus D. Mehta & Partners PLLC (New York)",
    "licenseNumber": "NY-BAR-189421",
    "accreditationBody": "New York State Bar & Past Chair AILA National Ethics Committee",
    "countryFocus": [
      "USA"
    ],
    "hourlyRateUSD": 310,
    "consultationFeeUSD": 175,
    "specialties": [
      "EB-2 National Interest Waiver (NIW - Dhanasar)",
      "O-1A Extraordinary Ability in Tech & Science",
      "EB-1A / EB-1B Priority Workers",
      "H-1B Specialty Occupation & Cap-Exempt"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "EOIR List of Accredited Representatives & AILA Search",
      "officialRegisterUrl": "https://www.justice.gov/eoir/recognition-accreditation-roster-reports"
    }
  },
  {
    "id": "exp_kuck_usa",
    "name": "Charles H. Kuck, Esq.",
    "title": "Managing Partner, Kuck Baxter LLC (Past President of AILA)",
    "licenseNumber": "GA-BAR-429980",
    "accreditationBody": "State Bar of Georgia & Past President of AILA",
    "countryFocus": [
      "USA"
    ],
    "hourlyRateUSD": 300,
    "consultationFeeUSD": 170,
    "specialties": [
      "H-1B Specialty Occupation & RFEs",
      "L-1A/L-1B Intra-Company Transfers",
      "Federal Court APA Mandamus Actions",
      "EB-1 Outstanding Researcher"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "EOIR List of Accredited Representatives & AILA Search",
      "officialRegisterUrl": "https://www.justice.gov/eoir/recognition-accreditation-roster-reports"
    }
  },
  {
    "id": "exp_murthy_usa",
    "name": "Sheela Murthy, Esq.",
    "title": "President & Founder, Murthy Law Firm",
    "licenseNumber": "MD-BAR-910482 / NY-BAR",
    "accreditationBody": "Maryland State Bar & New York Bar / AILA Member",
    "countryFocus": [
      "USA"
    ],
    "hourlyRateUSD": 275,
    "consultationFeeUSD": 150,
    "specialties": [
      "H-1B Cap Transfers & Cap-Exempt Research",
      "STEM OPT 24-Month Extensions & Transitions",
      "EB-2 / EB-3 PERM Labor Certification",
      "AC21 Job Portability"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "EOIR List of Accredited Representatives & AILA Search",
      "officialRegisterUrl": "https://www.justice.gov/eoir/recognition-accreditation-roster-reports"
    }
  },
  {
    "id": "exp_kurzban_usa",
    "name": "Ira J. Kurzban, Esq.",
    "title": "Senior Partner, Kurzban Kurzban Tetzeli & Pratt P.A.",
    "licenseNumber": "FL-BAR-219480",
    "accreditationBody": "Florida Bar & Author of Kurzban's Immigration Law Sourcebook",
    "countryFocus": [
      "USA"
    ],
    "hourlyRateUSD": 350,
    "consultationFeeUSD": 200,
    "specialties": [
      "Complex Federal Immigration Litigation",
      "EB-1A Extraordinary Ability Petitions",
      "EB-5 Immigrant Investor Program",
      "BIA & Circuit Court Appeals"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "EOIR List of Accredited Representatives & AILA Search",
      "officialRegisterUrl": "https://www.justice.gov/eoir/recognition-accreditation-roster-reports"
    }
  },
  {
    "id": "exp_att_michael_usa",
    "name": "Michael Stern, Esq.",
    "title": "US Immigration Attorney & Member of AILA",
    "licenseNumber": "NY-BAR-491028",
    "accreditationBody": "American Immigration Lawyers Association (AILA) / NY Bar",
    "countryFocus": [
      "USA"
    ],
    "hourlyRateUSD": 210,
    "consultationFeeUSD": 120,
    "specialties": [
      "EB-2 National Interest Waiver (NIW)",
      "O-1A Extraordinary Ability (Tech & Science)",
      "H-1B Cap-Exempt & Specialty Visas",
      "STEM OPT to Green Card Transitions"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "EOIR List of Accredited Representatives & AILA Search",
      "officialRegisterUrl": "https://www.justice.gov/eoir/recognition-accreditation-roster-reports"
    }
  },
  {
    "id": "exp_loch_aus",
    "name": "Michael Loch, Solicitor",
    "title": "Principal Solicitor & Registered Migration Agent (MARN 1172810)",
    "licenseNumber": "MARN 1172810 / Law Society NSW",
    "accreditationBody": "Law Society of New South Wales & OMARA Australia",
    "countryFocus": [
      "AUS"
    ],
    "hourlyRateUSD": 210,
    "consultationFeeUSD": 120,
    "specialties": [
      "TSS Subclass 482 Visa (Medium-Term Shortage)",
      "Employer Nomination Scheme (Subclass 186 Direct PR)",
      "Global Talent Visa (Subclass 858)",
      "AAT Migration Appeals"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "OMARA Official Register of Migration Agents",
      "officialRegisterUrl": "https://portal.mara.gov.au/search-the-register-of-migration-agents/"
    }
  },
  {
    "id": "exp_webster_aus",
    "name": "Mark Webster, MARN",
    "title": "Principal Registered Migration Agent, Acacia Immigration",
    "licenseNumber": "MARN 0004085",
    "accreditationBody": "Office of the Migration Agents Registration Authority (OMARA) & MIA",
    "countryFocus": [
      "AUS"
    ],
    "hourlyRateUSD": 195,
    "consultationFeeUSD": 110,
    "specialties": [
      "General Skilled Migration (Subclass 189 & 190)",
      "ACS & Engineers Australia Skills Assessments",
      "Subclass 491 Regional Nominated",
      "Expression of Interest (EOI) Optimization"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "OMARA Official Register of Migration Agents",
      "officialRegisterUrl": "https://portal.mara.gov.au/search-the-register-of-migration-agents/"
    }
  },
  {
    "id": "exp_hunter_aus",
    "name": "Susan Hunter, MARN",
    "title": "Principal Migration Consultant, Visa Solutions Australia",
    "licenseNumber": "MARN 0852975",
    "accreditationBody": "OMARA Australia & Migration Institute of Australia",
    "countryFocus": [
      "AUS"
    ],
    "hourlyRateUSD": 180,
    "consultationFeeUSD": 100,
    "specialties": [
      "Subclass 482 TSS Employer Sponsorship",
      "Subclass 485 Temporary Graduate Visa Strategy",
      "DAMA Designated Area Agreements",
      "TSS to Permanent Residency (186 TRT)"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "OMARA Official Register of Migration Agents",
      "officialRegisterUrl": "https://portal.mara.gov.au/search-the-register-of-migration-agents/"
    }
  },
  {
    "id": "exp_rayner_aus",
    "name": "Glenn Rayner, FMIA",
    "title": "Managing Director, MyMigration Australia (Fellow MIA)",
    "licenseNumber": "MARN 0317540",
    "accreditationBody": "Fellow of Migration Institute of Australia (FMIA) & OMARA",
    "countryFocus": [
      "AUS"
    ],
    "hourlyRateUSD": 190,
    "consultationFeeUSD": 105,
    "specialties": [
      "State Nomination Pathways (NSW, VIC, SA Subclass 190)",
      "Regional Skilled (Subclass 491)",
      "Skills Assessment Review Appeals",
      "Targeted Tech Sector Nominations"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "OMARA Official Register of Migration Agents",
      "officialRegisterUrl": "https://portal.mara.gov.au/search-the-register-of-migration-agents/"
    }
  },
  {
    "id": "exp_mara_liam_aus",
    "name": "Liam Harrington, MARN",
    "title": "Registered Migration Agent (MARN 1794021)",
    "licenseNumber": "MARA 1794021",
    "accreditationBody": "Migration Agents Registration Authority (OMARA Australia)",
    "countryFocus": [
      "AUS"
    ],
    "hourlyRateUSD": 170,
    "consultationFeeUSD": 95,
    "specialties": [
      "Subclass 189/190 General Skilled Migration",
      "ACS / Engineers Australia Skills Assessments",
      "Subclass 482 TSS Employer Sponsorship",
      "Subclass 485 Graduate Visa Strategy"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "OMARA Official Register of Migration Agents",
      "officialRegisterUrl": "https://portal.mara.gov.au/search-the-register-of-migration-agents/"
    }
  },
  {
    "id": "exp_vandijk_nld",
    "name": "Advocaat Sander van Dijk",
    "title": "Managing Partner, Kroes Advocaten Immigration Lawyers",
    "licenseNumber": "NOvA #A29410",
    "accreditationBody": "Nederlandse Orde van Advocaten (NOvA) & SVMA",
    "countryFocus": [
      "NLD",
      "DEU"
    ],
    "hourlyRateUSD": 215,
    "consultationFeeUSD": 120,
    "specialties": [
      "Highly Skilled Migrant (Kennismigrant)",
      "Orientation Year (Zoekjaar) Applications",
      "IND Sponsor Compliance Audits",
      "Dutch 30% Tax Ruling Filings"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Netherlands Bar Association (NOvA) Lawyer Finder",
      "officialRegisterUrl": "https://www.advocatenorde.nl/"
    }
  },
  {
    "id": "exp_deboer_nld",
    "name": "Advocaat Anouk de Boer",
    "title": "Senior Immigration Attorney, Everaert Advocaten",
    "licenseNumber": "NOvA #B19834",
    "accreditationBody": "Dutch Bar Association (NOvA) - Immigration Law Specialist",
    "countryFocus": [
      "NLD"
    ],
    "hourlyRateUSD": 200,
    "consultationFeeUSD": 110,
    "specialties": [
      "DAFT (Dutch-American Friendship Treaty)",
      "EU Blue Card Netherlands",
      "Permanent Residency & Naturalization",
      "Spousal / Unmarried Partner Visas"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Netherlands Bar Association (NOvA) Lawyer Finder",
      "officialRegisterUrl": "https://www.advocatenorde.nl/"
    }
  },
  {
    "id": "exp_ocallaghan_irl",
    "name": "Conor O'Callaghan, Solicitor",
    "title": "Principal, Gibson & Associates LLP (Corporate Immigration)",
    "licenseNumber": "Law Society of Ireland #S18492",
    "accreditationBody": "Law Society of Ireland & Dublin Solicitors Bar Association",
    "countryFocus": [
      "IRL",
      "GBR"
    ],
    "hourlyRateUSD": 230,
    "consultationFeeUSD": 125,
    "specialties": [
      "Critical Skills Employment Permits (CSEP)",
      "Stamp 4 Fast-Track PR Applications",
      "DETE Trusted Partner Sponsorship",
      "Third Level Graduate (Stamp 1G) Transition"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Law Society of Ireland Official Solicitor Directory",
      "officialRegisterUrl": "https://www.lawsociety.ie/Find-a-Solicitor"
    }
  },
  {
    "id": "exp_murphy_irl",
    "name": "Siobhan Murphy, Barrister-at-Law",
    "title": "Senior Counsel, Irish Immigration & Human Rights Law",
    "licenseNumber": "The Bar of Ireland #BL55219",
    "accreditationBody": "The Bar of Ireland (King's Inns)",
    "countryFocus": [
      "IRL"
    ],
    "hourlyRateUSD": 220,
    "consultationFeeUSD": 115,
    "specialties": [
      "General Employment Permits",
      "Spouse of Critical Skills Holder (Stamp 1G)",
      "Irish Citizenship through Naturalisation",
      "High Court Judicial Reviews"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "Law Society of Ireland Official Solicitor Directory",
      "officialRegisterUrl": "https://www.lawsociety.ie/Find-a-Solicitor"
    }
  },
  {
    "id": "exp_almarri_are",
    "name": "Advocate Tariq Al-Marri, LL.M.",
    "title": "Senior Partner, Al Tamimi & Company (Private Client & Mobility)",
    "licenseNumber": "Dubai Legal Affairs Dept #DLAD-44021",
    "accreditationBody": "UAE Ministry of Justice & Dubai Legal Affairs Department",
    "countryFocus": [
      "ARE"
    ],
    "hourlyRateUSD": 250,
    "consultationFeeUSD": 135,
    "specialties": [
      "Dubai 10-Year Golden Visa (Tech & Executive)",
      "UAE Green Visa (5-Year Freelance)",
      "DIFC / ADGM Corporate Structuring",
      "Equivalency & Degree Attestation"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UAE Ministry of Justice & Dubai Legal Affairs Directory",
      "officialRegisterUrl": "https://legal.dubai.gov.ae/"
    }
  },
  {
    "id": "exp_sharma_are",
    "name": "Rajesh Sharma, Legal Consultant",
    "title": "Head of Global Mobility, BSA Ahmad Bin Hezeem & Associates LLP",
    "licenseNumber": "MOHRE Certified Legal Consultant #LC-88120",
    "accreditationBody": "Dubai Economy & Tourism (DET) & UAE Ministry of Justice",
    "countryFocus": [
      "ARE",
      "GBR"
    ],
    "hourlyRateUSD": 210,
    "consultationFeeUSD": 110,
    "specialties": [
      "Dubai Remote Work Visa (Virtual Working)",
      "Executive Golden Visa Salary Attestation",
      "Free Zone Tech Relocation Packages",
      "UAE Tax Residency Certificates"
    ],
    "isSampleExample": true,
    "verification": {
      "isVerified": false,
      "officialRegisterName": "UAE Ministry of Justice & Dubai Legal Affairs Directory",
      "officialRegisterUrl": "https://legal.dubai.gov.ae/"
    }
  }
];
