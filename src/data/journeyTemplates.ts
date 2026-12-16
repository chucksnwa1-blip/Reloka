import { JourneyRouteConfig, JourneyStepCitation, JourneyStepContent, TargetCountry, VisaPathway } from '../types';
import { LAST_CHECKED_DATE } from './groundedPathwayRepository';

interface RouteTemplateOverrides {
  step1Choose: {
    whatItIs: string;
    whyItMatters: string;
    whatToDo: string[];
    howLongItTakes: string;
    howMuchItCostsOfficial: string;
    officialLinkLabel?: string;
    officialUrl?: string;
    sourceCitations?: JourneyStepCitation[];
  };
  step2Qualify: {
    whatItIs: string;
    whyItMatters: string;
    whatToDo: string[];
    howLongItTakes: string;
    howMuchItCostsOfficial: string;
    sourceCitations?: JourneyStepCitation[];
  };
  step3DocumentsOrJob: {
    title: string;
    whatItIs: string;
    whyItMatters: string;
    whatToDo: string[];
    whatYouNeed: string[];
    howLongItTakes: string;
    howMuchItCostsOfficial: string;
    approxCostUSD?: number;
    sourceCitations?: JourneyStepCitation[];
  };
  step4Language: {
    whatItIs: string;
    whyItMatters: string;
    whatToDo: string[];
    howLongItTakes: string;
    howMuchItCostsOfficial: string;
    approxCostUSD?: number;
  };
  step5Certificates: {
    whatItIs: string;
    whyItMatters: string;
    whatToDo: string[];
    whatYouNeed: string[];
    howLongItTakes: string;
    howMuchItCostsOfficial: string;
    approxCostUSD?: number;
    connectSchools?: boolean;
  };
  step6MoneyProof: {
    whatItIs: string;
    whyItMatters: string;
    whatToDo: string[];
    howLongItTakes: string;
    howMuchItCostsOfficial: string;
    approxCostUSD?: number;
  };
  step7Apply: {
    whatItIs: string;
    whyItMatters: string;
    whatToDo: string[];
    howLongItTakes: string;
    howMuchItCostsOfficial: string;
    approxCostUSD?: number;
    officialLinkLabel: string;
    officialUrl: string;
  };
  step8Biometrics: {
    whatItIs: string;
    whyItMatters: string;
    whatToDo: string[];
    howLongItTakes: string;
    howMuchItCostsOfficial: string;
    approxCostUSD?: number;
  };
  step9Wait: {
    whatItIs: string;
    whyItMatters: string;
    whatToDo: string[];
    howLongItTakes: string;
  };
  step10Decision: {
    whatItIs: string;
    whyItMatters: string;
    whatToDo: string[];
    howLongItTakes: string;
  };
  step11Travel: {
    whatItIs: string;
    whyItMatters: string;
    whatToDo: string[];
    howLongItTakes: string;
  };
  step12Arrive: {
    whatItIs: string;
    whyItMatters: string;
    whatToDo: string[];
    howLongItTakes: string;
  };
}

function buildUnified12Steps(
  base: {
    countryCode: TargetCountry;
    officialSourceName: string;
    officialUrl: string;
    lastChecked: string;
    requiresJobOffer: boolean;
    isStudyLinked?: boolean;
    isComingSoon: boolean;
  },
  o: RouteTemplateOverrides
): JourneyStepContent[] {
  const checkedDate = base.isComingSoon ? undefined : base.lastChecked;

  return [
    {
      stepNumber: 1,
      stepKey: 'choose_route',
      destinationCountry: base.countryCode,
      title: 'Choose your route',
      whatItIs: o.step1Choose.whatItIs,
      whyItMatters: o.step1Choose.whyItMatters,
      whatToDo: o.step1Choose.whatToDo,
      whatYouNeed: ['Your goal (work, study, or permanent move)', 'Your passport nationality'],
      requiredDocCategories: ['PASSPORT'],
      howLongItTakes: o.step1Choose.howLongItTakes,
      howMuchItCostsOfficial: o.step1Choose.howMuchItCostsOfficial,
      officialLinkLabel: o.step1Choose.officialLinkLabel || `Open ${base.officialSourceName}`,
      officialUrl: o.step1Choose.officialUrl || base.officialUrl,
      checkedDate,
      checkedSourceName: base.officialSourceName,
      sourceCitations: o.step1Choose.sourceCitations,
      isUnconfirmed: base.isComingSoon
    },
    {
      stepNumber: 2,
      stepKey: 'check_qualify',
      destinationCountry: base.countryCode,
      title: 'Check you qualify',
      whatItIs: o.step2Qualify.whatItIs,
      whyItMatters: o.step2Qualify.whyItMatters,
      whatToDo: o.step2Qualify.whatToDo,
      whatYouNeed: ['Your age', 'Highest degree or certificate', 'Work years and English/language level'],
      requiredDocCategories: ['TRANSCRIPT'],
      howLongItTakes: o.step2Qualify.howLongItTakes,
      howMuchItCostsOfficial: o.step2Qualify.howMuchItCostsOfficial,
      officialLinkLabel: 'Check official rules',
      officialUrl: base.officialUrl,
      checkedDate,
      checkedSourceName: base.officialSourceName,
      sourceCitations: o.step2Qualify.sourceCitations,
      isUnconfirmed: base.isComingSoon
    },
    {
      stepNumber: 3,
      stepKey: base.requiresJobOffer ? 'get_job_offer' : 'gather_documents',
      destinationCountry: base.countryCode,
      title: o.step3DocumentsOrJob.title,
      whatItIs: o.step3DocumentsOrJob.whatItIs,
      whyItMatters: o.step3DocumentsOrJob.whyItMatters,
      whatToDo: o.step3DocumentsOrJob.whatToDo,
      whatYouNeed: o.step3DocumentsOrJob.whatYouNeed,
      requiredDocCategories: base.requiresJobOffer
        ? ['EMPLOYMENT_LETTER', 'PASSPORT']
        : ['PASSPORT', 'EMPLOYMENT_LETTER'],
      howLongItTakes: o.step3DocumentsOrJob.howLongItTakes,
      howMuchItCostsOfficial: o.step3DocumentsOrJob.howMuchItCostsOfficial,
      approxCostUSD: o.step3DocumentsOrJob.approxCostUSD,
      officialLinkLabel: base.requiresJobOffer ? 'Official sponsor & work rules' : 'Official document list',
      officialUrl: base.officialUrl,
      checkedDate,
      checkedSourceName: base.officialSourceName,
      sourceCitations: o.step3DocumentsOrJob.sourceCitations,
      isUnconfirmed: base.isComingSoon,
      originNoteCategory: base.requiresJobOffer ? 'police' : 'birth',
      connectSchools: base.isStudyLinked,
      connectJobOffers: base.requiresJobOffer,
      showScamBox: base.requiresJobOffer
    },
    {
      stepNumber: 4,
      stepKey: 'language_test',
      destinationCountry: base.countryCode,
      title: 'English or language test',
      whatItIs: o.step4Language.whatItIs,
      whyItMatters: o.step4Language.whyItMatters,
      whatToDo: o.step4Language.whatToDo,
      whatYouNeed: ['Valid passport to book the test', 'Approved language score sheet accepted by this destination'],
      requiredDocCategories: ['PASSPORT'],
      howLongItTakes: o.step4Language.howLongItTakes,
      howMuchItCostsOfficial: o.step4Language.howMuchItCostsOfficial,
      approxCostUSD: o.step4Language.approxCostUSD,
      officialLinkLabel: 'Official language rules',
      officialUrl: base.officialUrl,
      checkedDate,
      checkedSourceName: base.officialSourceName,
      isUnconfirmed: base.isComingSoon,
      originNoteCategory: 'language'
    },
    {
      stepNumber: 5,
      stepKey: 'check_certificates',
      destinationCountry: base.countryCode,
      title: 'Check your certificates',
      whatItIs: o.step5Certificates.whatItIs,
      whyItMatters: o.step5Certificates.whyItMatters,
      whatToDo: o.step5Certificates.whatToDo,
      whatYouNeed: o.step5Certificates.whatYouNeed,
      requiredDocCategories: ['TRANSCRIPT', 'CREDENTIAL_EVALUATION'],
      howLongItTakes: o.step5Certificates.howLongItTakes,
      howMuchItCostsOfficial: o.step5Certificates.howMuchItCostsOfficial,
      approxCostUSD: o.step5Certificates.approxCostUSD,
      officialLinkLabel: 'Official qualification rules',
      officialUrl: base.officialUrl,
      checkedDate,
      checkedSourceName: base.officialSourceName,
      isUnconfirmed: base.isComingSoon,
      originNoteCategory: 'certificates',
      connectSchools: o.step5Certificates.connectSchools ?? base.isStudyLinked
    },
    {
      stepNumber: 6,
      stepKey: 'money_proof',
      destinationCountry: base.countryCode,
      title: 'Prepare your money proof',
      whatItIs: o.step6MoneyProof.whatItIs,
      whyItMatters: o.step6MoneyProof.whyItMatters,
      whatToDo: o.step6MoneyProof.whatToDo,
      whatYouNeed: ['Bank statements (3–6 months)', 'Clear proof for any large transfers or gifts'],
      requiredDocCategories: ['BANK_STATEMENT'],
      howLongItTakes: o.step6MoneyProof.howLongItTakes,
      howMuchItCostsOfficial: o.step6MoneyProof.howMuchItCostsOfficial,
      approxCostUSD: o.step6MoneyProof.approxCostUSD,
      officialLinkLabel: 'Official savings rules',
      officialUrl: base.officialUrl,
      checkedDate,
      checkedSourceName: base.officialSourceName,
      isUnconfirmed: base.isComingSoon,
      originNoteCategory: 'bank',
      showScamBox: true
    },
    {
      stepNumber: 7,
      stepKey: 'apply',
      destinationCountry: base.countryCode,
      title: 'Apply',
      whatItIs: o.step7Apply.whatItIs,
      whyItMatters: o.step7Apply.whyItMatters,
      whatToDo: o.step7Apply.whatToDo,
      whatYouNeed: ['Passport', 'Language scores', 'Degree report', 'Bank proof', 'Police clearance certificate'],
      requiredDocCategories: ['PASSPORT', 'BANK_STATEMENT', 'CREDENTIAL_EVALUATION'],
      howLongItTakes: o.step7Apply.howLongItTakes,
      howMuchItCostsOfficial: o.step7Apply.howMuchItCostsOfficial,
      approxCostUSD: o.step7Apply.approxCostUSD,
      officialLinkLabel: o.step7Apply.officialLinkLabel,
      officialUrl: o.step7Apply.officialUrl,
      checkedDate,
      checkedSourceName: base.officialSourceName,
      isUnconfirmed: base.isComingSoon,
      originNoteCategory: 'police',
      connectLawyers: true,
      showScamBox: true
    },
    {
      stepNumber: 8,
      stepKey: 'biometrics_appointment',
      destinationCountry: base.countryCode,
      title: 'Fingerprints and photos or embassy appointment',
      whatItIs: o.step8Biometrics.whatItIs,
      whyItMatters: o.step8Biometrics.whyItMatters,
      whatToDo: o.step8Biometrics.whatToDo,
      whatYouNeed: [
        'Appointment confirmation letter',
        'Original valid passport',
        base.countryCode === 'GBR'
          ? 'Approved TB clinic certificate (if required for your home country)'
          : 'Approved panel-doctor medical exam (when requested)'
      ],
      requiredDocCategories: ['PASSPORT'],
      howLongItTakes: o.step8Biometrics.howLongItTakes,
      howMuchItCostsOfficial: o.step8Biometrics.howMuchItCostsOfficial,
      approxCostUSD: o.step8Biometrics.approxCostUSD,
      officialLinkLabel: 'Official appointment info',
      officialUrl: base.officialUrl,
      checkedDate,
      checkedSourceName: base.officialSourceName,
      isUnconfirmed: base.isComingSoon,
      originNoteCategory: 'nationality'
    },
    {
      stepNumber: 9,
      stepKey: 'wait_follow_up',
      destinationCountry: base.countryCode,
      title: 'Wait and follow up',
      whatItIs: o.step9Wait.whatItIs,
      whyItMatters: o.step9Wait.whyItMatters,
      whatToDo: o.step9Wait.whatToDo,
      whatYouNeed: ['Your application reference number', 'Access to the email you applied with'],
      requiredDocCategories: ['PASSPORT'],
      howLongItTakes: o.step9Wait.howLongItTakes,
      howMuchItCostsOfficial: '$0 extra unless asked for new tests',
      officialLinkLabel: 'Check processing times',
      officialUrl: base.officialUrl,
      checkedDate,
      checkedSourceName: base.officialSourceName,
      isUnconfirmed: base.isComingSoon
    },
    {
      stepNumber: 10,
      stepKey: 'get_decision',
      destinationCountry: base.countryCode,
      title: 'Get your decision',
      whatItIs: o.step10Decision.whatItIs,
      whyItMatters: o.step10Decision.whyItMatters,
      whatToDo: o.step10Decision.whatToDo,
      whatYouNeed: ['Approval letter or eVisa details', 'Passport for visa vignette (if paper sticker applies)'],
      requiredDocCategories: ['PASSPORT'],
      howLongItTakes: o.step10Decision.howLongItTakes,
      howMuchItCostsOfficial: 'No extra government fee at approval stage',
      officialLinkLabel: 'Official post-decision steps',
      officialUrl: base.officialUrl,
      checkedDate,
      checkedSourceName: base.officialSourceName,
      isUnconfirmed: base.isComingSoon
    },
    {
      stepNumber: 11,
      stepKey: 'prepare_travel',
      destinationCountry: base.countryCode,
      title: 'Prepare to travel',
      whatItIs: o.step11Travel.whatItIs,
      whyItMatters: o.step11Travel.whyItMatters,
      whatToDo: o.step11Travel.whatToDo,
      whatYouNeed: ['Flight booking (after visa approval)', 'Printed copies of key papers in hand luggage', 'First month housing'],
      requiredDocCategories: ['PASSPORT', 'BANK_STATEMENT'],
      howLongItTakes: o.step11Travel.howLongItTakes,
      howMuchItCostsOfficial: 'Flight & initial housing budget (varies by city)',
      officialLinkLabel: 'Pre-arrival guidance',
      officialUrl: base.officialUrl,
      checkedDate,
      checkedSourceName: base.officialSourceName,
      isUnconfirmed: base.isComingSoon
    },
    {
      stepNumber: 12,
      stepKey: 'arrive_settle',
      destinationCountry: base.countryCode,
      title: 'Arrive and settle in',
      whatItIs: o.step12Arrive.whatItIs,
      whyItMatters: o.step12Arrive.whyItMatters,
      whatToDo: o.step12Arrive.whatToDo,
      whatYouNeed: ['Passport & visa approval', 'Address confirmation', 'Local phone SIM card'],
      requiredDocCategories: ['PASSPORT'],
      howLongItTakes: o.step12Arrive.howLongItTakes,
      howMuchItCostsOfficial: 'Most government tax/ID registrations are free',
      officialLinkLabel: 'Arrival & settlement info',
      officialUrl: base.officialUrl,
      checkedDate,
      checkedSourceName: base.officialSourceName,
      isUnconfirmed: base.isComingSoon
    }
  ];
}

function buildComingSoonRoute(pathway: VisaPathway): JourneyRouteConfig {
  const isJob = pathway.requiresJobOffer;
  const isStudy = pathway.streamType === 'STUDY_PERMIT' || pathway.id === 'pw_nld_zoekjaar';
  return {
    pathwayId: pathway.id,
    countryCode: pathway.countryCode,
    countryName: pathway.countryName,
    flagEmoji: pathway.flagEmoji,
    routeTitle: pathway.pathwayName,
    shortTagline: pathway.salaryOrPointsSummary || pathway.keyRequirements[0] || 'Official visa route',
    guideStatus: 'COMING_SOON',
    guideStatusLabel: 'Basic information. Full guide coming soon',
    requiresJobOffer: isJob,
    isStudyLinked: isStudy,
    officialSourceName: pathway.officialSourceName || 'Official government website',
    officialUrl: pathway.officialSourceUrl || '',
    lastChecked: pathway.lastChecked || LAST_CHECKED_DATE,
    steps: buildUnified12Steps(
      {
        countryCode: pathway.countryCode,
        officialSourceName: pathway.officialSourceName || 'Official government website',
        officialUrl: pathway.officialSourceUrl || '',
        lastChecked: pathway.lastChecked || LAST_CHECKED_DATE,
        requiresJobOffer: isJob,
        isStudyLinked: isStudy,
        isComingSoon: true
      },
      {
        step1Choose: {
          whatItIs: `Understand how ${pathway.countryName}'s ${pathway.pathwayName} works before spending money.`,
          whyItMatters: 'Picking the wrong route wastes time and application fees.',
          whatToDo: [
            `Read the main summary for ${pathway.pathwayName}.`,
            'Compare it with other routes on Check Your Eligibility.',
            `Visit ${pathway.officialSourceName || 'the official government website'} to confirm it matches your goal.`
          ],
          howLongItTakes: '1 to 3 days',
          howMuchItCostsOfficial: 'Free to research'
        },
        step2Qualify: {
          whatItIs: 'Check the basic official rules for education, work years, and pay or points.',
          whyItMatters: 'You must meet every mandatory rule before applying.',
          whatToDo: pathway.keyRequirements.map((r) => `Confirm you meet this rule: ${r}`),
          howLongItTakes: '1 to 2 days',
          howMuchItCostsOfficial: 'Free to check'
        },
        step3DocumentsOrJob: isJob
          ? {
              title: 'Get a job offer',
              whatItIs: `Receive a real written job offer from an approved employer in ${pathway.countryName}.`,
              whyItMatters: 'This visa cannot be started without an eligible job contract first.',
              whatToDo: [
                'Apply directly on verified employer careers pages.',
                `Confirm the employer is allowed to sponsor workers in ${pathway.countryName}.`,
                `Make sure the written salary meets: ${pathway.salaryOrPointsSummary || 'the official minimum'}.`
              ],
              whatYouNeed: ['Updated CV', 'Signed employment contract', 'Employer sponsor details'],
              howLongItTakes: 'Varies (often 1 to 6 months of job searching)',
              howMuchItCostsOfficial: '$0 — legitimate employers never charge you for a job offer'
            }
          : {
              title: 'Gather documents',
              whatItIs: 'Collect your passport, police check, birth record, and work letters early.',
              whyItMatters: 'Missing or expired papers can pause your visa review.',
              whatToDo: [
                'Check that your passport has at least 12 months left.',
                'Request employer reference letters showing exact dates and duties.',
                'Order police and birth certificates early following your home-country tips below.'
              ],
              whatYouNeed: ['Valid passport', 'Birth certificate', 'Police clearance', 'Work letters'],
              howLongItTakes: '2 to 6 weeks',
              howMuchItCostsOfficial: 'Not confirmed yet. Please check the official website.'
            },
        step4Language: {
          whatItIs: `Check if ${pathway.countryName} asks for an English or local language test for this route.`,
          whyItMatters: 'Only specific approved test providers and minimum scores are accepted.',
          whatToDo: [
            `Check accepted tests on ${pathway.officialSourceName || 'the official government website'}.`,
            'Book a test at an authorized local center.',
            'Keep your official score report ready.'
          ],
          howLongItTakes: '2 to 6 weeks',
          howMuchItCostsOfficial: 'Not confirmed yet. Please check the official website.'
        },
        step5Certificates: {
          whatItIs: 'Confirm whether your degree or qualification needs official recognition or legalization.',
          whyItMatters: 'Many countries ask for Apostille stamps or degree recognition before approval.',
          whatToDo: [
            `Confirm degree rules for ${pathway.pathwayName} on the official portal.`,
            'Prepare sealed transcripts and original certificates.',
            'Use certified translation if documents are not in an accepted language.'
          ],
          whatYouNeed: ['University degree certificate', 'Official transcripts'],
          howLongItTakes: '2 to 8 weeks',
          howMuchItCostsOfficial: 'Not confirmed yet. Please check the official website.',
          connectSchools: isStudy
        },
        step6MoneyProof: {
          whatItIs: 'Prepare the official fees and savings proof required by the government.',
          whyItMatters: 'Visas can be refused if bank balances or fee amounts fall short.',
          whatToDo: [
            `Confirmed baseline figure: ${pathway.moneyNeededOfficial || 'Check official website'}.`,
            'Keep money in an accessible bank account in your own name.',
            'Confirm exact current fees on the official government page before paying.'
          ],
          howLongItTakes: '1 to 4 weeks',
          howMuchItCostsOfficial: pathway.moneyNeededOfficial || 'Not confirmed yet. Please check the official website.',
          approxCostUSD: pathway.estimatedCostUSD
        },
        step7Apply: {
          whatItIs: `Submit your application directly on ${pathway.countryName}'s official government portal.`,
          whyItMatters: 'Only official portals or authorized consulates process real visas.',
          whatToDo: [
            `Open the official ${pathway.officialSourceName || 'government'} link below.`,
            'Review every form carefully so names and dates match your passport.',
            'Pay government fees only through the official portal or consulate receipt.'
          ],
          howLongItTakes: '1 to 3 days to submit',
          howMuchItCostsOfficial: pathway.moneyNeededOfficial || 'Not confirmed yet. Please check the official website.',
          approxCostUSD: pathway.estimatedCostUSD,
          officialLinkLabel: `Open ${pathway.officialSourceName || 'Official Site'}`,
          officialUrl: pathway.officialSourceUrl || ''
        },
        step8Biometrics: {
          whatItIs: 'Give fingerprints and photos (or attend an embassy appointment) if requested.',
          whyItMatters: 'Applications usually wait until identity checks are completed.',
          whatToDo: [
            'Follow the official instruction letter for your nearest visa center or embassy.',
            'Bring your passport and printed appointment confirmation.'
          ],
          howLongItTakes: '1 to 4 weeks depending on appointment slots',
          howMuchItCostsOfficial: 'Not confirmed yet. Please check the official website.'
        },
        step9Wait: {
          whatItIs: 'Wait for processing and reply quickly if the officer asks for extra documents.',
          whyItMatters: 'Missing a document deadline can cause an automatic refusal.',
          whatToDo: [
            `Typical processing time noted: ${pathway.processingTimeMonths}.`,
            'Check your email and application account weekly.',
            'Report any passport or address change right away.'
          ],
          howLongItTakes: pathway.processingTimeMonths
        },
        step10Decision: {
          whatItIs: 'Receive your official approval or passport request.',
          whyItMatters: 'Wait until you hold written approval before resigning or buying non-refundable flights.',
          whatToDo: [
            'Check all spelling, dates, and visa conditions on your approval letter.',
            'Submit your passport if a travel sticker is required.'
          ],
          howLongItTakes: '1 to 2 weeks'
        },
        step11Travel: {
          whatItIs: 'Book travel, health coverage, and temporary housing for your first weeks.',
          whyItMatters: 'Border officers can ask to see where you are staying and your approval papers.',
          whatToDo: [
            'Pack original degree certificates, birth/police records, and visa approval in carry-on baggage.',
            'Arrange travel and initial health coverage.'
          ],
          howLongItTakes: '2 to 4 weeks'
        },
        step12Arrive: {
          whatItIs: `Register locally after landing in ${pathway.countryName} and open your bank and tax accounts.`,
          whyItMatters: 'Local registration is often required to receive residence cards and paychecks.',
          whatToDo: [
            'Complete any required residence card pickup or town-hall registration.',
            'Apply for your local tax number and open a bank account.'
          ],
          howLongItTakes: '1 to 4 weeks after arrival'
        }
      }
    )
  };
}

export function buildAll13JourneyRoutes(pathways: VisaPathway[]): JourneyRouteConfig[] {
  const fullGuides: Record<string, JourneyRouteConfig> = {
    pw_can_express_entry: {
      pathwayId: 'pw_can_express_entry',
      countryCode: 'CAN',
      countryName: 'Canada',
      flagEmoji: '🇨🇦',
      routeTitle: 'Express Entry (Federal Skilled Worker)',
      shortTagline: 'Direct permanent residency points route — no job offer required',
      guideStatus: 'FULL_GUIDE',
      guideStatusLabel: 'Full guide',
      requiresJobOffer: false,
      officialSourceName: 'canada.ca (IRCC)',
      officialUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html',
      lastChecked: '2026-12-09',
      steps: buildUnified12Steps(
        {
          countryCode: 'CAN',
          officialSourceName: 'canada.ca (IRCC)',
          officialUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html',
          lastChecked: '2026-12-09',
          requiresJobOffer: false,
          isComingSoon: false
        },
        {
          step1Choose: {
            whatItIs: 'Confirm Canada Express Entry (Federal Skilled Worker) fits your work experience and permanent residency goal.',
            whyItMatters:
              'Express Entry gives permanent residency directly without needing a Canadian job offer first. Meeting the minimum does not guarantee an invitation. You join a pool and the highest scores are invited first. Being eligible does not mean you are accepted.',
            whatToDo: [
              'Confirm you have at least 1 year of paid, full-time skilled work, or the equal amount of part-time, in one job type in the last 10 years, in TEER 0, 1, 2, or 3 (Canada’s job skill level system).',
              'Pass at least 67 out of 100 points on the Federal Skilled Worker selection grid.',
              'Check your job skill level on Canada’s official NOC (National Occupational Classification) job list using the link below.',
              'Know what you will also need for this route: an approved language test (minimum CLB level 7 — Canadian Language Benchmark 7), your degree checked by an approved Canadian organization (WES, ICAS, IQAS, CES, or ICES), and a medical exam by an approved panel doctor later.'
            ],
            howLongItTakes: '1 to 3 days',
            howMuchItCostsOfficial: 'Free to research',
            officialLinkLabel: 'Open Canada’s official job list (canada.ca)',
            officialUrl:
              'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/find-national-occupation-code.html',
            sourceCitations: [
              {
                label: 'Canada official job list (NOC / TEER 0, 1, 2, or 3)',
                url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/find-national-occupation-code.html',
                sourceName: 'canada.ca (IRCC)',
                checkedDate: '2026-12-09'
              },
              {
                label: 'Federal Skilled Worker eligibility (1 year skilled work & 67 out of 100 points)',
                url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/federal-skilled-workers.html',
                sourceName: 'canada.ca (IRCC)',
                checkedDate: '2026-12-09'
              },
              {
                label: 'Language test rules (minimum CLB level 7)',
                url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html',
                sourceName: 'canada.ca (IRCC)',
                checkedDate: '2026-12-09'
              },
              {
                label: 'Education check rules (WES, ICAS, IQAS, CES, or ICES)',
                url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/education-assessment.html',
                sourceName: 'canada.ca (IRCC)',
                checkedDate: '2026-12-09'
              },
              {
                label: 'Medical exam rules (approved panel doctor)',
                url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/medical-exams.html',
                sourceName: 'canada.ca (IRCC)',
                checkedDate: '2026-12-09'
              }
            ]
          },
          step2Qualify: {
            whatItIs:
              'Check both your 67 out of 100 eligibility score AND your separate CRS (Comprehensive Ranking System — Canada’s 1,270-point pool score under the 3 November 2026 rules).',
            whyItMatters: 'You must pass 67 out of 100 to enter the pool, then your CRS score decides if IRCC invites you.',
            whatToDo: [
              'Use Check Your Eligibility on Reloka to see your FSW (Federal Skilled Worker) 67/100 score and CRS score separately.',
              'Confirmed rule change (3 November 2026): a Canadian job offer no longer needs an LMIA, and having an LMIA gives 0 extra points or priority. Points for high-wage Canadian work or high-wage job offers now sit under Labour Market Integration (50, 70, or 100 points for 1.3x, 1.5x, or 2x median wage tiers).',
              'Review recent Express Entry invitation cutoffs on canada.ca, or raise your CRS score with higher language results or French.'
            ],
            howLongItTakes: '1 day',
            howMuchItCostsOfficial: 'Free',
            sourceCitations: [
              {
                label: 'Job offer rules updated 3 November 2026 (no LMIA required)',
                url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/job-offer.html',
                sourceName: 'canada.ca (IRCC)',
                checkedDate: '2026-12-09'
              },
              {
                label: 'Recent Express Entry changes summary',
                url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/changes.html',
                sourceName: 'canada.ca (IRCC)',
                checkedDate: '2026-12-09'
              }
            ]
          },
          step3DocumentsOrJob: {
            title: 'Gather documents',
            whatItIs: 'Start collecting your passport, employer reference letters, and birth/police records early.',
            whyItMatters: 'Employer letters must list exact job duties, hours per week, and pay to count for IRCC points.',
            whatToDo: [
              'Check your passport does not expire soon.',
              'Ask current and past employers for signed reference letters on company letterhead matching your TEER job duties.',
              'If you hold a valid Canadian job offer, note that effective 3 November 2026 it no longer requires an LMIA (an employer approval document used under older rules) to count.',
              'Check how to obtain a police clearance certificate in your home country below (wait until closer to applying if police checks expire quickly).'
            ],
            whatYouNeed: ['Valid passport', 'Signed work reference letters', 'Birth certificate', 'Police clearance plan'],
            howLongItTakes: '2 to 4 weeks',
            howMuchItCostsOfficial: 'Passport / local document fees vary by country',
            sourceCitations: [
              {
                label: 'Valid job offer rules (effective 3 November 2026 — no LMIA needed)',
                url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/job-offer.html',
                sourceName: 'canada.ca (IRCC)',
                checkedDate: '2026-12-09'
              }
            ]
          },
          step4Language: {
            whatItIs:
              'Take an approved English or French test (IELTS General Training, CELPIP-General, PTE Core, or TEF/TCF) and score at least CLB 7 (Canadian Language Benchmark 7).',
            whyItMatters: 'CLB 7 in all 4 skills is required to qualify, and CLB 9+ gives big bonus points in CRS.',
            whatToDo: [
              'Book IELTS General Training, CELPIP-General, or PTE Core (Academic IELTS is NOT accepted for Express Entry).',
              'Aim for at least 6.0 in each IELTS band (CLB 7), or 8.0 Listening / 7.0 others (CLB 9).',
              'Keep your official Test Report Form number to enter into your Express Entry profile.'
            ],
            howLongItTakes: '2 to 6 weeks (prep + results)',
            howMuchItCostsOfficial: 'Approx. $220 – $330 USD (paid to test center)',
            approxCostUSD: 280
          },
          step5Certificates: {
            whatItIs:
              'Get an ECA (Education Credential Assessment — an official check of your foreign degree) from an organization approved by Canada.',
            whyItMatters: 'Canada requires an official ECA report to award education points for degrees earned outside Canada.',
            whatToDo: [
              'Create an account with WES, ICAS, IQAS, CES, or ICES (or MCC/PEBC for doctors/pharmacists).',
              'Ask your university registrar to send sealed or verified transcripts directly to your chosen body.',
              'Wait for the ECA reference number (valid for 5 years).'
            ],
            whatYouNeed: ['University degree certificate', 'Official transcripts sent by your school'],
            howLongItTakes: '4 to 10 weeks',
            howMuchItCostsOfficial: 'Approx. $240 – $320 CAD (~$180 – $240 USD)',
            approxCostUSD: 210
          },
          step6MoneyProof: {
            whatItIs: 'Show official proof of settlement savings ($15,263 CAD for 1 person, more for family).',
            whyItMatters: 'IRCC refuses applications without clear, unborrowed funds held in your account.',
            whatToDo: [
              'Check the current IRCC table for your exact family size ($15,263 CAD for 1 person).',
              'Request an official bank letter on bank letterhead showing 6 months average balance and current balance.',
              'Document any large recent transfers (such as property sale or family gift deed) clearly.'
            ],
            howLongItTakes: '1 to 2 weeks to gather bank letters',
            howMuchItCostsOfficial: '$15,263 CAD savings minimum (for 1 person)',
            approxCostUSD: 11300
          },
          step7Apply: {
            whatItIs: 'Create your Express Entry profile on canada.ca, then submit your PR application if you receive an Invitation to Apply (ITA).',
            whyItMatters: 'You only get 60 days after an ITA to upload all documents and pay IRCC fees.',
            whatToDo: [
              'Create your free Express Entry profile on canada.ca using your language test and ECA numbers.',
              'If invited (ITA), complete the online PR forms, upload all PDFs, and get a panel-physician medical exam.',
              'Pay the $1,525 CAD PR processing + Right of Permanent Residence fee (+ $85 CAD biometrics).'
            ],
            howLongItTakes: 'Pool wait varies; 60 days to submit after ITA',
            howMuchItCostsOfficial: '$1,525 CAD PR fee + $85 CAD biometrics (~$1,190 USD)',
            approxCostUSD: 1190,
            officialLinkLabel: 'Apply on canada.ca (IRCC)',
            officialUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html'
          },
          step8Biometrics: {
            whatItIs: 'Visit an official Visa Application Centre (VFS Global) to give fingerprints and a photo.',
            whyItMatters: 'IRCC cannot finish background checks until biometrics are recorded.',
            whatToDo: [
              'Wait for the Biometrics Instruction Letter (BIL) in your IRCC account after paying fees.',
              'Book a slot at your nearest VFS Global center within 30 days.',
              'Bring your passport, BIL letter, and appointment confirmation.'
            ],
            howLongItTakes: '1 to 3 weeks',
            howMuchItCostsOfficial: '$85 CAD per person (already included in Step 7 total)',
            approxCostUSD: 63
          },
          step9Wait: {
            whatItIs: 'Track your IRCC account updates while background, medical, and eligibility checks finish.',
            whyItMatters: 'IRCC sometimes sends short-deadline requests for extra documents.',
            whatToDo: [
              'Check your IRCC portal messages at least once a week.',
              'Typical processing after a complete PR submission is around 5 to 7 months.'
            ],
            howLongItTakes: '5 to 7 months'
          },
          step10Decision: {
            whatItIs: 'Submit your passport to VFS when requested and receive your Permanent Resident visa and CoPR.',
            whyItMatters: 'Your Confirmation of Permanent Residence (CoPR) has an expiry date you must enter Canada before.',
            whatToDo: [
              'Follow the Ready for Visa / Passport Request email instructions promptly.',
              'Double-check your name, birth date, and CoPR expiry date when your passport returns.'
            ],
            howLongItTakes: '2 to 4 weeks'
          },
          step11Travel: {
            whatItIs: 'Book flights to Canada before your CoPR expires and arrange short-term housing.',
            whyItMatters: 'You must carry original proof of funds and your CoPR letter in your carry-on bag at the airport.',
            whatToDo: [
              'Book arrival flights well before your CoPR expiry date.',
              'Keep your CoPR, passport, bank letter, and list of goods accompanying you in carry-on baggage.'
            ],
            howLongItTakes: '2 to 6 weeks'
          },
          step12Arrive: {
            whatItIs: 'Complete PR landing at the Canadian airport, then get your SIN number, bank account, and provincial health card.',
            whyItMatters: 'You need a Social Insurance Number (SIN) to legally work and get paid in Canada.',
            whatToDo: [
              'Present your CoPR to the border officer at your first Canadian airport and give a Canadian mailing address for your PR card.',
              'Visit Service Canada to get your SIN number on the same week.',
              'Open a Canadian bank account and register for provincial health care.'
            ],
            howLongItTakes: '1 to 2 weeks after landing'
          }
        }
      )
    },

    pw_gbr_skilled_worker: {
      pathwayId: 'pw_gbr_skilled_worker',
      countryCode: 'GBR',
      countryName: 'United Kingdom',
      flagEmoji: '🇬🇧',
      routeTitle: 'Skilled Worker Visa',
      shortTagline: 'Employer-sponsored UK work visa — requires job offer first',
      guideStatus: 'FULL_GUIDE',
      guideStatusLabel: 'Full guide',
      requiresJobOffer: true,
      officialSourceName: 'gov.uk',
      officialUrl: 'https://www.gov.uk/skilled-worker-visa',
      lastChecked: LAST_CHECKED_DATE,
      steps: buildUnified12Steps(
        {
          countryCode: 'GBR',
          officialSourceName: 'gov.uk',
          officialUrl: 'https://www.gov.uk/skilled-worker-visa',
          lastChecked: LAST_CHECKED_DATE,
          requiresJobOffer: true,
          isComingSoon: false
        },
        {
          step1Choose: {
            whatItIs: 'Check if the UK Skilled Worker Visa fits your job field and timeline.',
            whyItMatters: 'You cannot apply for a UK Skilled Worker Visa without a confirmed job offer from a licensed UK employer first.',
            whatToDo: [
              'Confirm your occupation is on the UK Eligible Occupations list on gov.uk.',
              'Know that you must obtain a job offer paying at least £41,700 GBP/year (or the higher going rate for that job) before applying.'
            ],
            howLongItTakes: '1 to 2 days',
            howMuchItCostsOfficial: 'Free to research'
          },
          step2Qualify: {
            whatItIs: 'Confirm you meet the 70-point rule (licensed sponsor offer + skill level + English B1 + salary threshold).',
            whyItMatters: 'All 70 points are required; a job offer paying below the official rate will be refused.',
            whatToDo: [
              'Confirm the minimum salary for your occupation code on gov.uk (£41,700 GBP general rule, or discounted rate only if eligible e.g. under 26 new entrant / STEM PhD).',
              'Check whether your role requires a criminal record certificate (for healthcare, teaching, or social care roles).'
            ],
            howLongItTakes: '1 to 2 days',
            howMuchItCostsOfficial: 'Free'
          },
          step3DocumentsOrJob: {
            title: 'Get a job offer',
            whatItIs: 'Get a written job offer and Certificate of Sponsorship (CoS) reference number from a UK Home Office licensed sponsor.',
            whyItMatters: 'A job letter alone is not enough—the employer must issue an electronic CoS inside the Home Office system.',
            whatToDo: [
              'Verify the company appears on the official Register of Licensed Sponsors on gov.uk.',
              'Apply directly on the employer’s website (never pay recruiters or agents for a job or CoS).',
              'Check your CoS reference number, job code, and salary once issued (valid for 3 months).'
            ],
            whatYouNeed: ['CV', 'Written job contract', 'Certificate of Sponsorship (CoS) number from employer'],
            howLongItTakes: 'Varies (often 1 to 6 months to secure an offer)',
            howMuchItCostsOfficial: '$0 — paying for a Certificate of Sponsorship is illegal under UK rules'
          },
          step4Language: {
            whatItIs: 'Pass an approved UKVI English test at B1 level (or verify an English-taught degree via Ecctis).',
            whyItMatters: 'Standard IELTS Academic or General is not accepted unless it is specifically "IELTS for UKVI".',
            whatToDo: [
              'Book a UKVI-approved SELT test (IELTS for UKVI, PTE Academic UKVI, or LanguageCert UKVI) — OR use Ecctis if your degree was taught in English.',
              'Score at least CEFR B1 (4.0 in every section on IELTS for UKVI).'
            ],
            howLongItTakes: '2 to 4 weeks',
            howMuchItCostsOfficial: 'Approx. £170 – £210 GBP (~$220 – $270 USD)',
            approxCostUSD: 250
          },
          step5Certificates: {
            whatItIs: 'Check if you need Ecctis degree confirmation or professional registration (for healthcare/engineering).',
            whyItMatters: 'Nurses, doctors, and social workers need UK regulatory registration before applying.',
            whatToDo: [
              'If claiming English via an overseas degree taught in English, apply to Ecctis (ecctis.com).',
              'Check if your role needs GMC, NMC, or HCPC registration.'
            ],
            whatYouNeed: ['Degree certificate', 'Medium-of-instruction letter (if using Ecctis)'],
            howLongItTakes: '2 to 4 weeks',
            howMuchItCostsOfficial: 'Ecctis check approx. £140 – £210 GBP (~$180 – $270 USD)',
            approxCostUSD: 200,
            connectSchools: true
          },
          step6MoneyProof: {
            whatItIs: 'Show £1,270 GBP held in your account for 28 consecutive days (unless your UK sponsor certifies maintenance on your CoS).',
            whyItMatters: 'If your balance drops below £1,270 GBP for even 1 day during the 28-day window, UKVI can refuse your visa.',
            whatToDo: [
              'Ask your employer whether "Sponsor certifies maintenance" is ticked YES on your CoS.',
              'If NO, hold at least £1,270 GBP (plus extra for spouse/children) untouched for 28 days in a row before applying.',
              'Prepare funds for the visa fee (£819–£1,618 GBP) and Immigration Health Surcharge (£1,035 GBP per year).'
            ],
            howLongItTakes: '28+ days',
            howMuchItCostsOfficial: '£1,270 GBP savings + £819/£1,618 visa fee + £1,035/yr health fee',
            approxCostUSD: 2400
          },
          step7Apply: {
            whatItIs: 'Complete the Skilled Worker Visa form on gov.uk and pay the visa fee and Immigration Health Surcharge.',
            whyItMatters: 'You can apply up to 3 months before your job start date listed on your CoS.',
            whatToDo: [
              'Start your online application at gov.uk/skilled-worker-visa.',
              'Enter your Certificate of Sponsorship reference number exactly as written.',
              'Pay the Immigration Health Surcharge (£1,035 GBP per year of visa) and application fee online.'
            ],
            howLongItTakes: '1 to 2 days to submit',
            howMuchItCostsOfficial: '£819 GBP (up to 3 yrs) or £1,618 GBP (over 3 yrs) + £1,035/yr IHS',
            approxCostUSD: 2400,
            officialLinkLabel: 'Apply on gov.uk',
            officialUrl: 'https://www.gov.uk/skilled-worker-visa/apply-from-outside-the-uk'
          },
          step8Biometrics: {
            whatItIs: 'Get an approved TB test (if required in your country) and complete fingerprints/photo at a visa center or UK Immigration ID Check app.',
            whyItMatters: 'Applicants from Nigeria, Ghana, Kenya, India, Indonesia, Pakistan, and several other countries must include a valid IOM/approved TB certificate.',
            whatToDo: [
              'Book your IOM/approved TB clinic test before submitting your visa if your country is on the gov.uk TB list.',
              'Attend your TLScontact or VFS Global appointment (or use the UK Immigration ID Check app if prompted).'
            ],
            howLongItTakes: '1 to 3 weeks',
            howMuchItCostsOfficial: 'TB test ~$100–$180 USD; standard biometrics included in visa fee',
            approxCostUSD: 150
          },
          step9Wait: {
            whatItIs: 'Wait for your UKVI visa decision (usually 3 weeks outside the UK).',
            whyItMatters: 'Do not book travel until you receive your written decision email.',
            whatToDo: [
              'Monitor the email used on gov.uk for any UKVI request for extra information.',
              'Standard outside-UK decision time is around 3 to 8 weeks.'
            ],
            howLongItTakes: '3 to 8 weeks'
          },
          step10Decision: {
            whatItIs: 'Receive your UKVI decision email and check your digital eVisa status.',
            whyItMatters: 'The UK has moved to digital eVisas—you must link your UKVI account to view and share your status.',
            whatToDo: [
              'Sign into your UKVI account to check your eVisa dates and conditions.',
              'Collect your passport if a 90-day entry vignette was issued.'
            ],
            howLongItTakes: '1 week'
          },
          step11Travel: {
            whatItIs: 'Fly to the UK within your entry window and carry your CoS details, TB certificate, and housing confirmation.',
            whyItMatters: 'You must enter before your travel vignette or visa window expires.',
            whatToDo: [
              'Confirm start date with your UK employer’s HR team.',
              'Prepare a Share Code from your UKVI eVisa account for UK landlords and HR checks.'
            ],
            howLongItTakes: '1 to 3 weeks'
          },
          step12Arrive: {
            whatItIs: 'Start work, apply for a National Insurance (NI) number, register with an NHS GP doctor, and open a UK bank account.',
            whyItMatters: 'Your NI number tracks your tax and pension contributions, and registering with a GP gives you NHS care.',
            whatToDo: [
              'Generate a Right to Work Share Code on gov.uk for your employer.',
              'Apply online for a National Insurance number at gov.uk/apply-national-insurance-number.',
              'Register with a local GP clinic near your address.'
            ],
            howLongItTakes: '1 to 3 weeks after landing'
          }
        }
      )
    },

    pw_deu_opportunity_card: {
      pathwayId: 'pw_deu_opportunity_card',
      countryCode: 'DEU',
      countryName: 'Germany',
      flagEmoji: '🇩🇪',
      routeTitle: 'Chancenkarte (Opportunity Card)',
      shortTagline: '1-year German job-seeker visa — no job offer required first',
      guideStatus: 'FULL_GUIDE',
      guideStatusLabel: 'Full guide',
      requiresJobOffer: false,
      officialSourceName: 'make-it-in-germany.com',
      officialUrl: 'https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card',
      lastChecked: LAST_CHECKED_DATE,
      steps: buildUnified12Steps(
        {
          countryCode: 'DEU',
          officialSourceName: 'make-it-in-germany.com',
          officialUrl: 'https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card',
          lastChecked: LAST_CHECKED_DATE,
          requiresJobOffer: false,
          isComingSoon: false
        },
        {
          step1Choose: {
            whatItIs: 'Confirm Germany’s Opportunity Card (Chancenkarte) fits your plan to look for skilled work inside Germany.',
            whyItMatters: 'It lets you move to Germany for up to 12 months without a job offer and work part-time (up to 20 hrs/week) while interviewing.',
            whatToDo: [
              'Check the two ways in: either full degree recognition in Germany, OR at least 6 out of 14 points with a degree or 2-year trade qualification.',
              'Check if you have access to €13,092 EUR for a German Sperrkonto (a locked German bank account that pays you monthly living money).'
            ],
            howLongItTakes: '1 to 2 days',
            howMuchItCostsOfficial: 'Free to research'
          },
          step2Qualify: {
            whatItIs: 'Check your Opportunity Card points (6/14 minimum) or full German degree equivalence.',
            whyItMatters: 'Applicants under 35, with 2–5 years of experience, shortage occupations, or German skills reach 6 points easily.',
            whatToDo: [
              'Check your score on Reloka’s Check Your Eligibility page.',
              'Verify your university degree or 2-year vocational training qualifies in your home country.'
            ],
            howLongItTakes: '1 day',
            howMuchItCostsOfficial: 'Free'
          },
          step3DocumentsOrJob: {
            title: 'Gather documents',
            whatItIs: 'Prepare your passport, birth certificate, CV, and signed work reference letters.',
            whyItMatters: 'German embassies inspect work certificates carefully when awarding points for experience.',
            whatToDo: [
              'Update a clean German-style CV (Lebenslauf) and short motivation letter explaining your job search plan in Germany.',
              'Gather employer letters confirming full-time dates and role duties.',
              'Legalize or Apostille your civil documents if required by the German embassy in your country.'
            ],
            whatYouNeed: ['Valid passport', 'CV & motivation letter', 'Work experience letters', 'Civil records'],
            howLongItTakes: '2 to 4 weeks',
            howMuchItCostsOfficial: 'Local legalization / translation costs vary'
          },
          step4Language: {
            whatItIs: 'Pass either English B2 OR German A1 (higher German scores also give extra points).',
            whyItMatters: 'Without at least English B2 or German A1, you cannot apply for the Opportunity Card.',
            whatToDo: [
              'Take Goethe-Institut A1/A2/B1 (for German) or an accepted B2 English test (such as IELTS 5.5–6.5 or TOEFL).',
              'Book early—Goethe-Institut slots in Lagos, Accra, Nairobi, Delhi, and Jakarta fill fast.'
            ],
            howLongItTakes: '2 to 8 weeks',
            howMuchItCostsOfficial: 'Approx. €100 – €260 EUR (~$110 – $280 USD)',
            approxCostUSD: 200
          },
          step5Certificates: {
            whatItIs: 'Check your university on Germany’s Anabin database or apply for a ZAB Statement of Comparability.',
            whyItMatters: 'If Anabin lists your university as H+ and your degree as equivalent, you save time and fees.',
            whatToDo: [
              'Search anabin.kmk.org for both your university (Institution) and exact degree name (Abschlüsse).',
              'If your degree is not listed or only partially recognized, apply to ZAB (zab.kmk.org) for a Statement of Comparability.',
              'Applicants from India: check whether APS India verification applies to your category.'
            ],
            whatYouNeed: ['University diploma', 'Academic transcripts', 'Anabin printout or ZAB certificate'],
            howLongItTakes: '1 day (Anabin printout) to 8 weeks (ZAB)',
            howMuchItCostsOfficial: 'Anabin lookup is free; ZAB fee is €208 EUR (~$226 USD)',
            approxCostUSD: 226,
            connectSchools: true
          },
          step6MoneyProof: {
            whatItIs: 'Open a German blocked bank account (Sperrkonto) and deposit €13,092 EUR (€1,091/month for 12 months).',
            whyItMatters: 'The German embassy requires proof that your living costs are locked and will pay you €1,091/month after arrival.',
            whatToDo: [
              'Open an approved Sperrkonto (such as Expatrio, Coracle, or Fintiba) OR obtain a formal declaration of commitment (Verpflichtungserklärung) from a sponsor in Germany.',
              'Transfer €13,092 EUR plus provider setup fee and download the official Blocking Confirmation PDF.',
              'Purchase incoming German health insurance covering your arrival period.'
            ],
            howLongItTakes: '1 to 3 weeks',
            howMuchItCostsOfficial: '€13,092 EUR blocked savings (~$14,231 USD) + ~€50–€100 account fee',
            approxCostUSD: 14231
          },
          step7Apply: {
            whatItIs: 'Apply online via Germany’s Consular Services Portal (Auslandsportal) or local German embassy appointment system.',
            whyItMatters: 'Online pre-checking on Germany’s Consular Portal reduces missing-paper delays at your embassy visit.',
            whatToDo: [
              'Fill out the Opportunity Card application on digital.diplo.de or your local German mission portal.',
              'Upload passport, Anabin/ZAB proof, language certificate, Sperrkonto confirmation, and health insurance.',
              'Pay the €75 EUR national visa fee.'
            ],
            howLongItTakes: '1 to 3 days to submit',
            howMuchItCostsOfficial: '€75 EUR (~$85 USD)',
            approxCostUSD: 85,
            officialLinkLabel: 'Official Opportunity Card guide',
            officialUrl: 'https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card'
          },
          step8Biometrics: {
            whatItIs: 'Attend your in-person German embassy / VFS appointment to show originals and give fingerprints.',
            whyItMatters: 'All applicants must present original degrees, passport, and pay/verify fees in person.',
            whatToDo: [
              'Bring original degree certificates, Anabin/ZAB printouts, blocked account confirmation, insurance, and passport photos.',
              'Answer basic questions calmly about your target jobs in Germany.'
            ],
            howLongItTakes: '1 to 8 weeks wait depending on local embassy slots',
            howMuchItCostsOfficial: '€75 EUR visa fee (usually paid at appointment if not online)'
          },
          step9Wait: {
            whatItIs: 'Wait for your German national visa (Type D) processing.',
            whyItMatters: 'Embassies may contact ZAB or verify documents if anything is unclear.',
            whatToDo: [
              'Check your Auslandsportal account and email regularly.',
              'Typical processing time is around 1 to 3 months.'
            ],
            howLongItTakes: '1 to 3 months'
          },
          step10Decision: {
            whatItIs: 'Receive your Type D Opportunity Card visa stamped inside your passport.',
            whyItMatters: 'Verify the start date, spelling, and the 20 hours/week part-time work note.',
            whatToDo: [
              'Pick up your passport or receive it by courier.',
              'Check your visa start and end dates right away.'
            ],
            howLongItTakes: '1 week'
          },
          step11Travel: {
            whatItIs: 'Fly to Germany and arrange accommodation where you can register your address (Anmeldung).',
            whyItMatters: 'Without a landlord confirmation (Wohnungsgeberbestätigung), you cannot register your address or unfreeze your blocked account.',
            whatToDo: [
              'Book short-term furnished housing that explicitly allows Anmeldung registration.',
              'Carry all original degrees, Sperrkonto papers, and insurance in carry-on.'
            ],
            howLongItTakes: '2 to 4 weeks'
          },
          step12Arrive: {
            whatItIs: 'Complete city registration (Anmeldung), activate your German bank & blocked account payouts, and switch to a full work permit or EU Blue Card once hired.',
            whyItMatters: 'Anmeldung generates your German Tax ID (Steuer-ID), which you need to get paid.',
            whatToDo: [
              'Register your address at the local Bürgeramt within 14 days of moving in.',
              'Open a German IBAN current account to receive your €1,091/month payout.',
              'When you sign a full-time skilled job contract, apply at the Ausländerbehörde to convert to an EU Blue Card or §18b work permit.'
            ],
            howLongItTakes: '2 to 4 weeks after landing'
          }
        }
      )
    },

    pw_aus_subclass_189: {
      pathwayId: 'pw_aus_subclass_189',
      countryCode: 'AUS',
      countryName: 'Australia',
      flagEmoji: '🇦🇺',
      routeTitle: 'Skilled Independent Visa (Subclass 189)',
      shortTagline: 'Direct permanent residency points visa — no employer or state sponsor needed',
      guideStatus: 'FULL_GUIDE',
      guideStatusLabel: 'Full guide',
      requiresJobOffer: false,
      officialSourceName: 'immi.homeaffairs.gov.au',
      officialUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested',
      lastChecked: LAST_CHECKED_DATE,
      steps: buildUnified12Steps(
        {
          countryCode: 'AUS',
          officialSourceName: 'immi.homeaffairs.gov.au',
          officialUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested',
          lastChecked: LAST_CHECKED_DATE,
          requiresJobOffer: false,
          isComingSoon: false
        },
        {
          step1Choose: {
            whatItIs: 'Confirm your occupation is on Australia’s Medium and Long-term Strategic Skills List (MLTSSL) for Subclass 189.',
            whyItMatters: 'Only jobs on the official Subclass 189 eligible occupation list can use this direct PR route.',
            whatToDo: [
              'Search your exact occupation on immi.homeaffairs.gov.au Skilled Occupation List.',
              'Check who assesses your job (such as ACS for IT, Engineers Australia for engineering, VETASSESS for many business/science roles, AHPRA/ANMAC for healthcare).'
            ],
            howLongItTakes: '1 to 2 days',
            howMuchItCostsOfficial: 'Free to research'
          },
          step2Qualify: {
            whatItIs: 'Check that you are under 45 years old and score at least 65 points (higher points improve invitation chances).',
            whyItMatters: 'You cannot be invited for Subclass 189 if you turn 45 before receiving an invitation.',
            whatToDo: [
              'Calculate your Australia points on Reloka’s Check Your Eligibility page.',
              'Note that while 65 is the legal minimum, many non-healthcare jobs need 80+ points in invitations.'
            ],
            howLongItTakes: '1 day',
            howMuchItCostsOfficial: 'Free'
          },
          step3DocumentsOrJob: {
            title: 'Gather documents',
            whatItIs: 'Collect detailed work reference letters, payslips/tax records, and passport early.',
            whyItMatters: 'Australian skills assessors ask for proof of paid work (payslips, bank deposits, or tax statements) matching your employer letters.',
            whatToDo: [
              'Gather employer letters listing exact job title, hours/week, pay, and 5+ detailed duties.',
              'Collect matching payslips, pension/tax statements, or bank salary credits for every claimed work year.',
              'Make sure your passport is valid.'
            ],
            whatYouNeed: ['Valid passport', 'Detailed employer letters', 'Payslips or tax proof for each job'],
            howLongItTakes: '2 to 5 weeks',
            howMuchItCostsOfficial: 'Free to gather'
          },
          step4Language: {
            whatItIs: 'Take IELTS, PTE Academic, or another approved English test (aim for IELTS 7.0+ or 8.0+ each band for extra points).',
            whyItMatters: 'IELTS 6.0 in each skill gives 0 points; 7.0 in each gives +10 points; 8.0 in each gives +20 points.',
            whatToDo: [
              'Check accepted tests and scores on immi.homeaffairs.gov.au.',
              'Book IELTS or PTE Academic at an official center in your city.',
              'Retake if needed to move from Competent (0 pts) to Proficient (+10) or Superior (+20).'
            ],
            howLongItTakes: '2 to 6 weeks',
            howMuchItCostsOfficial: 'Approx. $250 – $320 USD (test center fee)',
            approxCostUSD: 280
          },
          step5Certificates: {
            whatItIs: 'Complete a positive Australian Skills Assessment for your nominated occupation.',
            whyItMatters: 'You MUST hold a valid positive skills assessment before submitting an Expression of Interest (EOI).',
            whatToDo: [
              'Check the exact rules on your assessing authority’s portal (ACS, Engineers Australia, VETASSESS, ANMAC, AITSL).',
              'Submit your degree, transcripts, and work proof and wait for the official Skills Assessment outcome letter.'
            ],
            whatYouNeed: ['Degree & transcripts', 'Work reference letters & pay proof', 'English test (if required by assessor)'],
            howLongItTakes: '6 to 14 weeks',
            howMuchItCostsOfficial: 'Approx. AUD $550 – $1,200 (~$370 – $800 USD)',
            approxCostUSD: 600,
            connectSchools: true
          },
          step6MoneyProof: {
            whatItIs: 'Budget for the official Subclass 189 visa fee (from AUD $6,135 for the main applicant).',
            whyItMatters: 'Subclass 189 does not publish a fixed bank savings threshold, but the visa application fee itself is high and non-refundable.',
            whatToDo: [
              'Check exact visa charges on Home Affairs Visa Pricing Estimator for yourself and any spouse/children.',
              'Ensure your card can clear international AUD payments cleanly.'
            ],
            howLongItTakes: '1 to 2 weeks',
            howMuchItCostsOfficial: 'From AUD $6,135 main applicant (~$4,080 USD)',
            approxCostUSD: 4080
          },
          step7Apply: {
            whatItIs: 'Submit your free SkillSelect Expression of Interest (EOI), then apply in ImmiAccount if invited.',
            whyItMatters: 'You only pay the visa fee AFTER Home Affairs sends you an official invitation.',
            whatToDo: [
              'Submit your EOI in SkillSelect using your exact skills assessment and English score.',
              'Wait for an invitation round. Once invited, log into ImmiAccount within 60 days, upload all documents, and pay the visa fee.'
            ],
            howLongItTakes: 'EOI wait varies; 60 days to lodge once invited',
            howMuchItCostsOfficial: 'From AUD $6,135 (~$4,080 USD)',
            approxCostUSD: 4080,
            officialLinkLabel: 'Apply via Home Affairs (immi.homeaffairs.gov.au)',
            officialUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested'
          },
          step8Biometrics: {
            whatItIs: 'Complete your Australian panel-physician health exam, police clearance certificates, and biometrics if requested.',
            whyItMatters: 'Every adult applicant needs police clearances from countries lived in for 12+ months in the past 10 years.',
            whatToDo: [
              'Generate your HAP ID in ImmiAccount and book an approved panel clinic health exam.',
              'Upload your national police clearance certificate(s) and attend biometrics if requested.'
            ],
            howLongItTakes: '2 to 4 weeks',
            howMuchItCostsOfficial: 'Medical & police check fees paid locally (~$150 – $350 USD)',
            approxCostUSD: 250
          },
          step9Wait: {
            whatItIs: 'Wait for your ImmiAccount application assessment and answer any Section 56 requests for extra info.',
            whyItMatters: 'Subclass 189 decisions typically take several months while checks are completed.',
            whatToDo: [
              'Check ImmiAccount weekly for any messages.',
              'Typical processing time is around 3 to 10 months after lodgement.'
            ],
            howLongItTakes: '3 to 10 months'
          },
          step10Decision: {
            whatItIs: 'Receive your electronic Visa Grant Notification (Australia uses paperless visas linked to your passport).',
            whyItMatters: 'Your grant letter lists your "Initial entry date" — you must enter Australia before that date.',
            whatToDo: [
              'Save your Visa Grant Notification PDF and check VEVO to confirm your PR status.',
              'Note your first-entry deadline carefully.'
            ],
            howLongItTakes: 'Instant once approved'
          },
          step11Travel: {
            whatItIs: 'Book flights to Australia before your initial entry date and organize short-term housing.',
            whyItMatters: 'No visa sticker is needed in your passport—airlines verify your grant electronically via passport number.',
            whatToDo: [
              'Check that your passport number matches your Visa Grant Notification before flying.',
              'Carry printed copies of your grant letter, degree, and work references in hand luggage.'
            ],
            howLongItTakes: '2 to 6 weeks'
          },
          step12Arrive: {
            whatItIs: 'Apply for your Tax File Number (TFN), register for Medicare healthcare, and open an Australian bank account.',
            whyItMatters: 'As a Subclass 189 permanent resident, you can live anywhere in Australia and enroll in Medicare immediately.',
            whatToDo: [
              'Apply online for a Tax File Number (ato.gov.au).',
              'Enroll in Medicare at Services Australia.',
              'Activate your Australian bank account and superannuation (pension) details for your employer.'
            ],
            howLongItTakes: '1 to 3 weeks after arrival'
          }
        }
      )
    }
  };

  return pathways.map((p) => fullGuides[p.id] || buildComingSoonRoute(p));
}
