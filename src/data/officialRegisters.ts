import { TargetCountry } from '../types';

export interface CountryOfficialRegisters {
  countryCode: TargetCountry;
  countryName: string;
  schoolRegisterName: string;
  schoolRegisterUrl: string;
  employerRegisterName: string;
  employerRegisterUrl: string;
  lawyerRegisterName: string;
  lawyerRegisterUrl: string;
}

export const OFFICIAL_REGISTERS_BY_COUNTRY: Record<TargetCountry, CountryOfficialRegisters> = {
  CAN: {
    countryCode: 'CAN',
    countryName: 'Canada',
    schoolRegisterName: 'IRCC Designated Learning Institutions (DLI) List',
    schoolRegisterUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html',
    employerRegisterName: 'Canada Job Bank & IRCC LMIA Compliance Portal',
    employerRegisterUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/hire-temporary-foreign.html',
    lawyerRegisterName: 'CICC Public Register of Licensed Consultants',
    lawyerRegisterUrl: 'https://college-ic.ca/protecting-the-public/find-an-immigration-consultant'
  },
  GBR: {
    countryCode: 'GBR',
    countryName: 'United Kingdom',
    schoolRegisterName: 'UK Register of Licensed Student Sponsors (gov.uk)',
    schoolRegisterUrl: 'https://www.gov.uk/government/publications/register-of-licensed-sponsors-students',
    employerRegisterName: 'UK Register of Licensed Worker Sponsors (gov.uk)',
    employerRegisterUrl: 'https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers',
    lawyerRegisterName: 'SRA / IAA (OISC) Immigration Adviser Register',
    lawyerRegisterUrl: 'https://www.gov.uk/find-an-immigration-adviser'
  },
  DEU: {
    countryCode: 'DEU',
    countryName: 'Germany',
    schoolRegisterName: 'Hochschulkompass & Anabin Recognized Universities',
    schoolRegisterUrl: 'https://anabin.kmk.org/anabin.html',
    employerRegisterName: 'Make it in Germany Official Job & Visa Portal',
    employerRegisterUrl: 'https://www.make-it-in-germany.com/en/working-in-germany/job-listings',
    lawyerRegisterName: 'German Federal Bar Association (BRAK) Official Register',
    lawyerRegisterUrl: 'https://www.brak.de/en/'
  },
  AUS: {
    countryCode: 'AUS',
    countryName: 'Australia',
    schoolRegisterName: 'CRICOS Official Register of Australian Courses & Schools',
    schoolRegisterUrl: 'https://cricos.education.gov.au/',
    employerRegisterName: 'Australian Dept. of Home Affairs Sponsor Guidelines',
    employerRegisterUrl: 'https://immi.homeaffairs.gov.au/visas/employing-and-sponsoring-someone/sponsoring-workers',
    lawyerRegisterName: 'OMARA Official Register of Migration Agents',
    lawyerRegisterUrl: 'https://portal.mara.gov.au/search-the-register-of-migration-agents/'
  },
  LUX: {
    countryCode: 'LUX',
    countryName: 'Luxembourg',
    schoolRegisterName: 'Ministry of Higher Education Accredited Institutions',
    schoolRegisterUrl: 'https://guichet.public.lu/en/citoyens/enseignement-formation/etudes-superieures.html',
    employerRegisterName: 'ADEM Luxembourg Work & Employer Portal',
    employerRegisterUrl: 'https://adem.public.lu/en/demandeurs-demploi.html',
    lawyerRegisterName: 'Barreau de Luxembourg Official Lawyer Directory',
    lawyerRegisterUrl: 'https://www.barreau.lu/'
  },
  NLD: {
    countryCode: 'NLD',
    countryName: 'Netherlands',
    schoolRegisterName: 'IND Recognized Educational Sponsors Register',
    schoolRegisterUrl: 'https://ind.nl/en/public-register-recognised-sponsors/public-register-educational-institutions',
    employerRegisterName: 'IND Public Register of Recognized Labour Sponsors',
    employerRegisterUrl: 'https://ind.nl/en/public-register-recognised-sponsors/public-register-regular-labour-and-highly-skilled-migrants',
    lawyerRegisterName: 'Netherlands Bar Association (NOvA) Lawyer Finder',
    lawyerRegisterUrl: 'https://www.advocatenorde.nl/'
  },
  IRL: {
    countryCode: 'IRL',
    countryName: 'Ireland',
    schoolRegisterName: 'Irish Immigration Interim List of Eligible Programmes (ILEP)',
    schoolRegisterUrl: 'https://www.irishimmigration.ie/coming-to-study-in-ireland/what-are-my-study-visa-options/how-to-apply-for-long-term-study-visa/interim-list-of-eligible-programmes-ilep/',
    employerRegisterName: 'DETE Trusted Partner & Critical Skills Employment Rules',
    employerRegisterUrl: 'https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/',
    lawyerRegisterName: 'Law Society of Ireland Official Solicitor Directory',
    lawyerRegisterUrl: 'https://www.lawsociety.ie/Find-a-Solicitor'
  },
  PRT: {
    countryCode: 'PRT',
    countryName: 'Portugal',
    schoolRegisterName: 'DGES Official Portuguese Higher Education Registry',
    schoolRegisterUrl: 'https://www.dges.gov.pt/en',
    employerRegisterName: 'AIMA & Portuguese Visa Official Guidelines',
    employerRegisterUrl: 'https://aima.gov.pt/',
    lawyerRegisterName: 'Ordem dos Advogados Official Lawyer Search',
    lawyerRegisterUrl: 'https://portal.oa.pt/'
  },
  USA: {
    countryCode: 'USA',
    countryName: 'United States',
    schoolRegisterName: 'DHS Study in the States SEVP-Certified School Search',
    schoolRegisterUrl: 'https://studyinthestates.dhs.gov/school-search',
    employerRegisterName: 'USCIS H-1B & Permanent Worker Official Resources',
    employerRegisterUrl: 'https://www.uscis.gov/working-in-the-united-states',
    lawyerRegisterName: 'EOIR List of Accredited Representatives & AILA Search',
    lawyerRegisterUrl: 'https://www.justice.gov/eoir/recognition-accreditation-roster-reports'
  },
  ARE: {
    countryCode: 'ARE',
    countryName: 'United Arab Emirates',
    schoolRegisterName: 'UAE Ministry of Education Accredited Universities List',
    schoolRegisterUrl: 'https://www.moe.gov.ae/En/Pages/Home.aspx',
    employerRegisterName: 'MOHRE & ICP Official UAE Residency Services',
    employerRegisterUrl: 'https://icp.gov.ae/en/',
    lawyerRegisterName: 'UAE Ministry of Justice & Dubai Legal Affairs Directory',
    lawyerRegisterUrl: 'https://legal.dubai.gov.ae/'
  }
};
