import React, { useState, useMemo, useEffect } from 'react';
import {
  CheckCircle2,
  Calendar,
  AlertCircle,
  ArrowRight,
  ExternalLink,
  Compass,
  Info,
  Check,
  Clock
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
  requiredDocumentCategories: Array<
    'PASSPORT' | 'TRANSCRIPT' | 'BANK_STATEMENT' | 'EMPLOYMENT_LETTER' | 'CREDENTIAL_EVALUATION'
  >;
  governingAuthority: string;
  criticalTips: string;
}

export interface PathwayTimelineConfig {
  pathwayId: string;
  pathwayName: string;
  targetCountry: TargetCountry;
  countryName: string;
  flagEmoji: string;
  standardProcessingMonths: string;
  officialUrl: string;
  steps: VisaTimelineStep[];
}

const TIMELINE_PATHWAYS_MAP: Record<TargetCountry, PathwayTimelineConfig[]> = {
  CAN: [
    {
      pathwayId: 'can_express_entry_fswp',
      pathwayName: 'Express Entry — Federal Skilled Worker',
      targetCountry: 'CAN',
      countryName: 'Canada',
      flagEmoji: '🇨🇦',
      standardProcessingMonths: '5 - 7 months',
      officialUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html',
      steps: [
        {
          id: 'can_step_1',
          stepNumber: 1,
          title: 'Degree Check (ECA) & Language Test',
          shortDescription: 'Get your degree checked by WES or another approved body, and take IELTS or CELPIP (CLB 7 or higher).',
          estimatedWeeksFromStart: 4,
          durationWeeks: 4,
          requiredDocumentCategories: ['TRANSCRIPT', 'CREDENTIAL_EVALUATION'],
          governingAuthority: 'WES / Approved Language Center',
          criticalTips: 'Make sure your test scores are valid when you submit your profile.'
        },
        {
          id: 'can_step_2',
          stepNumber: 2,
          title: 'Create Express Entry Profile',
          shortDescription: 'Enter the Express Entry pool on canada.ca to receive your CRS ranking score.',
          estimatedWeeksFromStart: 6,
          durationWeeks: 2,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'IRCC (canada.ca)',
          criticalTips: 'Check both your 67/100 FSW eligibility points and your CRS score out of 1,200.'
        },
        {
          id: 'can_step_3',
          stepNumber: 3,
          title: 'Invitation to Apply & Bank Statement',
          shortDescription: 'After an invitation draw, prepare a 6-month bank statement showing at least $15,263 CAD (single).',
          estimatedWeeksFromStart: 12,
          durationWeeks: 6,
          requiredDocumentCategories: ['BANK_STATEMENT', 'EMPLOYMENT_LETTER'],
          governingAuthority: 'IRCC Portal',
          criticalTips: 'Funds must belong to you and stay available during processing.'
        },
        {
          id: 'can_step_4',
          stepNumber: 4,
          title: 'Submit Application, Fees & Biometrics',
          shortDescription: 'Pay the $1,525 CAD fee (+ $85 CAD biometrics), complete medical exam, and submit documents.',
          estimatedWeeksFromStart: 18,
          durationWeeks: 6,
          requiredDocumentCategories: ['PASSPORT', 'CREDENTIAL_EVALUATION'],
          governingAuthority: 'IRCC / VFS Global',
          criticalTips: 'Keep police clearance certificates ready from every country you lived in for 6+ months.'
        }
      ]
    }
  ],
  DEU: [
    {
      pathwayId: 'deu_chancenkarte',
      pathwayName: 'Germany Opportunity Card (Chancenkarte)',
      targetCountry: 'DEU',
      countryName: 'Germany',
      flagEmoji: '🇩🇪',
      standardProcessingMonths: '1 - 3 months',
      officialUrl: 'https://www.make-it-in-germany.com/en/visa-residence/types/visa-jobseekers',
      steps: [
        {
          id: 'deu_step_1',
          stepNumber: 1,
          title: 'Check Your Degree on Anabin',
          shortDescription: 'Confirm your university and degree are listed on Anabin or request a ZAB evaluation.',
          estimatedWeeksFromStart: 2,
          durationWeeks: 2,
          requiredDocumentCategories: ['TRANSCRIPT', 'CREDENTIAL_EVALUATION'],
          governingAuthority: 'ZAB / Anabin',
          criticalTips: 'Save screenshots of both your university and degree pages from Anabin.'
        },
        {
          id: 'deu_step_2',
          stepNumber: 2,
          title: 'Open Blocked Account (€13,092 EUR)',
          shortDescription: 'Deposit €13,092 EUR (€1,091/month) into an approved German blocked account (Sperrkonto).',
          estimatedWeeksFromStart: 4,
          durationWeeks: 2,
          requiredDocumentCategories: ['BANK_STATEMENT'],
          governingAuthority: 'German Blocked Account Provider',
          criticalTips: 'You also need valid incoming health insurance for Germany.'
        },
        {
          id: 'deu_step_3',
          stepNumber: 3,
          title: 'Apply at German Embassy or Consular Portal',
          shortDescription: 'Submit passport, degree proof, language proof (English B2 or German A1), blocked account confirmation, and €75 EUR fee.',
          estimatedWeeksFromStart: 10,
          durationWeeks: 6,
          requiredDocumentCategories: ['PASSPORT', 'BANK_STATEMENT', 'CREDENTIAL_EVALUATION'],
          governingAuthority: 'German Embassy / Auslandsportal',
          criticalTips: 'You can work up to 20 hours a week while looking for full-time work in Germany.'
        }
      ]
    }
  ],
  GBR: [
    {
      pathwayId: 'gbr_skilled_worker',
      pathwayName: 'UK Skilled Worker Visa',
      targetCountry: 'GBR',
      countryName: 'United Kingdom',
      flagEmoji: '🇬🇧',
      standardProcessingMonths: '3 - 8 weeks',
      officialUrl: 'https://www.gov.uk/skilled-worker-visa',
      steps: [
        {
          id: 'gbr_step_1',
          stepNumber: 1,
          title: 'Get a Job Offer & Certificate of Sponsorship',
          shortDescription: 'Receive a job offer from a licensed UK sponsor paying at least £41,700 GBP/year (or the job’s going rate).',
          estimatedWeeksFromStart: 2,
          durationWeeks: 2,
          requiredDocumentCategories: ['EMPLOYMENT_LETTER'],
          governingAuthority: 'UK Home Office Licensed Employer',
          criticalTips: 'Do not pay for a visa until you have a real Certificate of Sponsorship reference number.'
        },
        {
          id: 'gbr_step_2',
          stepNumber: 2,
          title: 'English Test & TB Screening',
          shortDescription: 'Meet the English requirement (B1 level or approved degree) and take a TB test if required in your country.',
          estimatedWeeksFromStart: 4,
          durationWeeks: 2,
          requiredDocumentCategories: ['TRANSCRIPT', 'CREDENTIAL_EVALUATION'],
          governingAuthority: 'UKVI Approved Test Center',
          criticalTips: 'TB certificates are usually valid for 6 months.'
        },
        {
          id: 'gbr_step_3',
          stepNumber: 3,
          title: 'Apply Online on gov.uk & Pay Health Surcharge',
          shortDescription: 'Pay the visa fee (£819–£1,618) plus £1,035/year Immigration Health Surcharge and show £1,270 GBP savings (unless sponsor covers it).',
          estimatedWeeksFromStart: 8,
          durationWeeks: 4,
          requiredDocumentCategories: ['PASSPORT', 'BANK_STATEMENT'],
          governingAuthority: 'UKVI (gov.uk)',
          criticalTips: 'Always confirm the exact occupation code fee on gov.uk.'
        }
      ]
    }
  ],
  LUX: [
    {
      pathwayId: 'lux_eu_blue_card',
      pathwayName: 'Luxembourg EU Blue Card',
      targetCountry: 'LUX',
      countryName: 'Luxembourg',
      flagEmoji: '🇱🇺',
      standardProcessingMonths: '1 - 3 months',
      officialUrl: 'https://guichet.public.lu/en/citoyens/immigration/plus-3-mois/ressortissant-tiers/hautement-qualifie/carte-bleue-europeenne.html',
      steps: [
        {
          id: 'lux_step_1',
          stepNumber: 1,
          title: 'Sign Job Contract (€65,652+ EUR/year)',
          shortDescription: 'Get a work contract of at least 6 months meeting the current Luxembourg EU Blue Card salary rule.',
          estimatedWeeksFromStart: 2,
          durationWeeks: 2,
          requiredDocumentCategories: ['EMPLOYMENT_LETTER', 'TRANSCRIPT'],
          governingAuthority: 'Luxembourg Employer & Ministry',
          criticalTips: 'You also need a 3+ year university degree (or 5+ years senior experience).'
        },
        {
          id: 'lux_step_2',
          stepNumber: 2,
          title: 'Apply for Authorization to Stay',
          shortDescription: 'Apply to Luxembourg’s Immigration Directorate with passport, criminal record check, diploma, and €80 EUR fee.',
          estimatedWeeksFromStart: 8,
          durationWeeks: 6,
          requiredDocumentCategories: ['PASSPORT', 'CREDENTIAL_EVALUATION'],
          governingAuthority: 'Directorate of Immigration (guichet.lu)',
          criticalTips: 'Non-EU documents generally need legalization or an Apostille.'
        },
        {
          id: 'lux_step_3',
          stepNumber: 3,
          title: 'Visa Type D & Arrival Registration',
          shortDescription: 'Apply for your entry visa after approval, register at your local commune within 3 days of arrival, and pick up your Blue Card.',
          estimatedWeeksFromStart: 12,
          durationWeeks: 4,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'Commune & Immigration Office',
          criticalTips: 'Register promptly after arriving so you can open a bank account and get health coverage.'
        }
      ]
    }
  ],
  NLD: [
    {
      pathwayId: 'nld_kennismigrant',
      pathwayName: 'Netherlands Highly Skilled Migrant',
      targetCountry: 'NLD',
      countryName: 'Netherlands',
      flagEmoji: '🇳🇱',
      standardProcessingMonths: '2 - 4 weeks',
      officialUrl: 'https://ind.nl/en/residence-permits/work/highly-skilled-migrant',
      steps: [
        {
          id: 'nld_step_1',
          stepNumber: 1,
          title: 'Job Offer from IND Recognized Sponsor',
          shortDescription: 'Get a contract paying at least €5,942 EUR/month (age 30+) or €4,357 EUR/month (under 30).',
          estimatedWeeksFromStart: 2,
          durationWeeks: 2,
          requiredDocumentCategories: ['EMPLOYMENT_LETTER'],
          governingAuthority: 'IND Recognized Sponsor',
          criticalTips: 'Only companies listed on IND’s public sponsor register can use this route.'
        },
        {
          id: 'nld_step_2',
          stepNumber: 2,
          title: 'Employer Applies to IND',
          shortDescription: 'Your employer submits your application to IND (€423 EUR fee).',
          estimatedWeeksFromStart: 4,
          durationWeeks: 2,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'IND (ind.nl)',
          criticalTips: 'Decisions from recognized sponsors often take around 2 to 4 weeks.'
        }
      ]
    }
  ],
  IRL: [
    {
      pathwayId: 'irl_csep',
      pathwayName: 'Ireland Critical Skills Employment Permit',
      targetCountry: 'IRL',
      countryName: 'Ireland',
      flagEmoji: '🇮🇪',
      standardProcessingMonths: '4 - 8 weeks',
      officialUrl: 'https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/critical-skills-employment-permit/',
      steps: [
        {
          id: 'irl_step_1',
          stepNumber: 1,
          title: '2-Year Job Offer on Critical Skills List',
          shortDescription: 'Receive a 2-year job offer paying €40,904+ EUR/year (with relevant degree) or €68,911+ EUR/year.',
          estimatedWeeksFromStart: 2,
          durationWeeks: 2,
          requiredDocumentCategories: ['EMPLOYMENT_LETTER', 'TRANSCRIPT'],
          governingAuthority: 'DETE (enterprise.gov.ie)',
          criticalTips: 'Confirm the occupation code is eligible on enterprise.gov.ie.'
        },
        {
          id: 'irl_step_2',
          stepNumber: 2,
          title: 'Employment Permit & Entry Visa',
          shortDescription: 'Apply for the €1,000 permit, then apply for an Irish entry visa if needed and register your IRP card (€300).',
          estimatedWeeksFromStart: 8,
          durationWeeks: 6,
          requiredDocumentCategories: ['PASSPORT', 'BANK_STATEMENT'],
          governingAuthority: 'DETE / Irish Immigration',
          criticalTips: 'After 21 months you can usually apply for Stamp 4 permission.'
        }
      ]
    }
  ],
  PRT: [
    {
      pathwayId: 'prt_d8_digital_nomad',
      pathwayName: 'Portugal D8 Digital Nomad Visa',
      targetCountry: 'PRT',
      countryName: 'Portugal',
      flagEmoji: '🇵🇹',
      standardProcessingMonths: '2 - 4 months',
      officialUrl: 'https://vistos.mne.gov.pt/en/national-visas/necessary-documentation/residency',
      steps: [
        {
          id: 'prt_step_1',
          stepNumber: 1,
          title: 'Gather Remote Income & Savings Proof',
          shortDescription: 'Prepare 3 months of payslips/bank statements showing €3,680+ EUR/month remote income and €11,040+ EUR savings.',
          estimatedWeeksFromStart: 3,
          durationWeeks: 3,
          requiredDocumentCategories: ['BANK_STATEMENT', 'EMPLOYMENT_LETTER'],
          governingAuthority: 'Portuguese Consulate / VFS',
          criticalTips: 'Remote work contract must be with an employer or clients outside Portugal.'
        },
        {
          id: 'prt_step_2',
          stepNumber: 2,
          title: 'NIF, Housing & Consular Application',
          shortDescription: 'Get a Portuguese tax number (NIF), book housing, and apply with €110 EUR fee + Apostilled police record.',
          estimatedWeeksFromStart: 10,
          durationWeeks: 7,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'MNE / AIMA (aima.gov.pt)',
          criticalTips: 'After entering Portugal, attend your AIMA appointment to receive your residence card.'
        }
      ]
    }
  ],
  AUS: [
    {
      pathwayId: 'aus_189',
      pathwayName: 'Australia Skilled Independent (Subclass 189)',
      targetCountry: 'AUS',
      countryName: 'Australia',
      flagEmoji: '🇦🇺',
      standardProcessingMonths: '3 - 10 months',
      officialUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189',
      steps: [
        {
          id: 'aus_step_1',
          stepNumber: 1,
          title: 'Skills Assessment & English Test',
          shortDescription: 'Have your occupation assessed by the right Australian body and take IELTS or PTE.',
          estimatedWeeksFromStart: 6,
          durationWeeks: 6,
          requiredDocumentCategories: ['TRANSCRIPT', 'CREDENTIAL_EVALUATION', 'EMPLOYMENT_LETTER'],
          governingAuthority: 'Assessing Authority (ACS / VETASSESS / Engineers Australia)',
          criticalTips: 'Your skills assessment must match your nominated occupation.'
        },
        {
          id: 'aus_step_2',
          stepNumber: 2,
          title: 'Submit EOI & Wait for Invitation',
          shortDescription: 'Submit a SkillSelect Expression of Interest (65+ points, age under 45) and apply after receiving an invitation (from AUD $6,135).',
          estimatedWeeksFromStart: 20,
          durationWeeks: 14,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'Department of Home Affairs (immi.homeaffairs.gov.au)',
          criticalTips: 'Higher points improve your chance of an invitation round.'
        }
      ]
    }
  ],
  USA: [
    {
      pathwayId: 'usa_eb2_niw',
      pathwayName: 'US EB-2 National Interest Waiver (NIW)',
      targetCountry: 'USA',
      countryName: 'United States',
      flagEmoji: '🇺🇸',
      standardProcessingMonths: '6 - 12 months',
      officialUrl: 'https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-second-preference-eb-2',
      steps: [
        {
          id: 'usa_step_1',
          stepNumber: 1,
          title: 'Prepare Degree & Impact Evidence',
          shortDescription: 'Gather your Master’s/PhD (or Bachelor’s + 5 yrs experience) and evidence showing your work benefits the US.',
          estimatedWeeksFromStart: 6,
          durationWeeks: 6,
          requiredDocumentCategories: ['TRANSCRIPT', 'CREDENTIAL_EVALUATION', 'EMPLOYMENT_LETTER'],
          governingAuthority: 'USCIS (uscis.gov)',
          criticalTips: 'Prepare reference letters and clear proof of past achievements.'
        },
        {
          id: 'usa_step_2',
          stepNumber: 2,
          title: 'File Form I-140',
          shortDescription: 'Submit Form I-140 ($715 USD + $300 Asylum Fee; optional $2,965 fast review) and wait for priority date to become current.',
          estimatedWeeksFromStart: 26,
          durationWeeks: 20,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'USCIS / US Embassy',
          criticalTips: 'Check the Visa Bulletin before applying for a green card or consular interview.'
        }
      ]
    }
  ],
  ARE: [
    {
      pathwayId: 'are_golden_visa',
      pathwayName: 'UAE 10-Year Golden Visa / 5-Year Green Visa',
      targetCountry: 'ARE',
      countryName: 'United Arab Emirates',
      flagEmoji: '🇦🇪',
      standardProcessingMonths: '1 - 3 weeks',
      officialUrl: 'https://icp.gov.ae/en/service/golden-visa/',
      steps: [
        {
          id: 'are_step_1',
          stepNumber: 1,
          title: 'Attest Degree & Prepare Income Proof',
          shortDescription: 'Attest your Bachelor’s/Master’s degree and gather your UAE contract (AED 30,000/mo for Golden Visa) or freelance proof (Green Visa).',
          estimatedWeeksFromStart: 2,
          durationWeeks: 2,
          requiredDocumentCategories: ['TRANSCRIPT', 'EMPLOYMENT_LETTER', 'BANK_STATEMENT'],
          governingAuthority: 'ICP / GDRFA Dubai',
          criticalTips: 'Confirm current fees directly on icp.gov.ae or gdrfad.gov.ae.'
        },
        {
          id: 'are_step_2',
          stepNumber: 2,
          title: 'Medical Check & Emirates ID',
          shortDescription: 'Complete UAE medical fitness test, biometrics, and receive your residence permit and Emirates ID.',
          estimatedWeeksFromStart: 4,
          durationWeeks: 2,
          requiredDocumentCategories: ['PASSPORT'],
          governingAuthority: 'ICP / GDRFA',
          criticalTips: 'Health insurance is required when completing UAE residency.'
        }
      ]
    }
  ]
};

interface VisaProgressTimelineProps {
  userProfile: RelocationProfile;
  documents: DocumentRecord[];
  selectedTargetCountry: TargetCountry;
  onOpenUploadModal?: () => void;
  onOpenDossierExport?: () => void;
}

export const VisaProgressTimeline: React.FC<VisaProgressTimelineProps> = ({
  userProfile,
  documents,
  selectedTargetCountry,
  onOpenUploadModal,
  onOpenDossierExport
}) => {
  const availablePathways = TIMELINE_PATHWAYS_MAP[selectedTargetCountry] || TIMELINE_PATHWAYS_MAP.CAN;
  const activePathway = availablePathways[0];

  const [completedStepIds, setCompletedStepIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(`reloka_timeline_completed_${selectedTargetCountry}`);
      if (saved) return new Set(JSON.parse(saved));
    } catch {}
    return new Set();
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`reloka_timeline_completed_${selectedTargetCountry}`);
      setCompletedStepIds(saved ? new Set(JSON.parse(saved)) : new Set());
    } catch {
      setCompletedStepIds(new Set());
    }
  }, [selectedTargetCountry]);

  const savedDocCategories = useMemo(() => {
    const set = new Set<string>();
    documents.forEach((doc) => {
      if (doc.status === 'UPLOADED' || doc.status === 'CHECKED_BY_YOU') {
        set.add(doc.category);
      }
    });
    return set;
  }, [documents]);

  const toggleStepCompletion = (stepId: string) => {
    setCompletedStepIds((prev) => {
      const next = new Set(prev);
      if (next.has(stepId)) next.delete(stepId);
      else next.add(stepId);
      try {
        localStorage.setItem(
          `reloka_timeline_completed_${selectedTargetCountry}`,
          JSON.stringify(Array.from(next))
        );
      } catch {}
      return next;
    });
  };

  const completedCount = activePathway.steps.filter((s) => completedStepIds.has(s.id)).length;
  const activeOrigin = getOriginCountry(userProfile.nationality || userProfile.localCurrency || 'NGA');

  return (
    <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xs space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 text-sm font-bold">
            <Compass className="w-4 h-4" />
            <span>Step-by-Step Guide</span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            {activePathway.flagEmoji} {activePathway.countryName}: {activePathway.pathwayName}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Typical wait time: <strong>{activePathway.standardProcessingMonths}</strong> • Origin: {activeOrigin.flagEmoji} {activeOrigin.name}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-bold text-slate-800 dark:text-slate-200">
            {completedCount} of {activePathway.steps.length} done
          </span>
          <a
            href={activePathway.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-sm font-bold inline-flex items-center gap-1.5"
          >
            <span>Official Site</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="space-y-4">
        {activePathway.steps.map((step) => {
          const isCompleted = completedStepIds.has(step.id);
          return (
            <div
              key={step.id}
              className={`p-4 sm:p-5 rounded-2xl border space-y-3 transition-colors ${
                isCompleted
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                  : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center shrink-0">
                    {isCompleted ? <Check className="w-4 h-4" /> : step.stepNumber}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                </div>
                <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>About {step.durationWeeks} weeks</span>
                </span>
              </div>

              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {step.shortDescription}
              </p>

              <div className="flex flex-col sm:flex-row gap-2 text-sm">
                <div className="flex-1 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <strong className="text-slate-500 dark:text-slate-400 block">Handled by</strong>
                  <span className="font-semibold text-slate-900 dark:text-white">{step.governingAuthority}</span>
                </div>
                <div className="flex-1 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <strong className="text-slate-500 dark:text-slate-400 block flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-amber-500" />
                    <span>Helpful tip</span>
                  </strong>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{step.criticalTips}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  {step.requiredDocumentCategories.map((cat) => {
                    const saved = savedDocCategories.has(cat);
                    return (
                      <span
                        key={cat}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1 ${
                          saved
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {saved ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                        <span>{cat.replace('_', ' ')}</span>
                      </span>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {onOpenUploadModal && (
                    <button
                      type="button"
                      onClick={onOpenUploadModal}
                      className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
                    >
                      Add Document
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleStepCompletion(step.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                      isCompleted
                        ? 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    <span>{isCompleted ? 'Mark Not Done' : 'Mark Done'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {onOpenDossierExport && (
        <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-sm text-slate-700 dark:text-slate-200">
            <strong>Save your checklist:</strong> Download a simple PDF of your documents and required steps to keep on your phone.
          </div>
          <button
            type="button"
            onClick={onOpenDossierExport}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold inline-flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Open Checklist Summary</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
};
