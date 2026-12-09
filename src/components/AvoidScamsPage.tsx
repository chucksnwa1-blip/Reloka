import React from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Mail,
  ArrowRight
} from 'lucide-react';
import { OFFICIAL_REGISTERS_BY_COUNTRY } from '../data/officialRegisters';
import { STANDARD_DISCLAIMER } from '../utils/immigrationRulesEngine';
import { ScamShieldIllustration } from './RelokaIllustrations';

interface AvoidScamsPageProps {
  onNavigate?: (tab: string) => void;
}

const RED_FLAGS = [
  {
    title: 'Anyone who promises a "guaranteed visa"',
    description:
      'No agent, consultant, or lawyer can guarantee a visa or speed up government decisions behind closed doors. Only government officers approve visas.'
  },
  {
    title: 'Agents selling "job offers" or "Certificates of Sponsorship"',
    description:
      'Real employers never charge workers to get hired or sell sponsorship letters. Paying for a fake Certificate of Sponsorship (UK work code) or LMIA (Labour Market Impact Assessment — an employer work approval document) leads to visa refusal and multi-year bans.'
  },
  {
    title: 'Offers to "arrange" bank statements or savings',
    description:
      'Using borrowed lump sums, rented accounts, or edited bank statements is treated as fraud by embassies and can trigger a 5-year to 10-year ban.'
  },
  {
    title: 'Requests for payment to personal bank accounts or crypto',
    description:
      'Official government visa fees are only paid inside official portals (.gov.uk, .canada.ca, .gov.au, embassy portals, or official VFS/TLS visa centers).'
  },
  {
    title: 'Secret "no-test" or "no-requirements" shortcuts',
    description:
      'If a rule on the government website says you need a degree, work years, or an approved English test, no third party has a secret shortcut around it.'
  }
];

const SAFE_CHECKS = [
  'Check the website address: government portals end in official domains such as .canada.ca, .gov.uk, .gov.au, .gov, .public.lu, .ind.nl, or embassy domains.',
  'Always verify a school on the country’s official student sponsor list (for example Canada DLI list, UK Student Sponsor Register, or Australia CRICOS) before paying tuition.',
  'Always check an employer on the country’s official sponsor register before trusting a sponsorship promise.',
  'Always verify an immigration lawyer or consultant directly on their national regulator website (such as CICC in Canada, SRA/IAA in the UK, or OMARA in Australia).',
  'Keep all copies of every form submitted in your name. Never let anyone submit a visa application without letting you read every answer first.'
];

export const AvoidScamsPage: React.FC<AvoidScamsPageProps> = ({ onNavigate }) => {
  const registerList = Object.values(OFFICIAL_REGISTERS_BY_COUNTRY);

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4 pb-10">
      {/* Header */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-sm font-bold">
            <ShieldAlert className="w-4 h-4 text-amber-700 dark:text-amber-400" />
            <span>Stay Safe When Moving Abroad</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
            How to Avoid Visa, Job & School Scams
          </h1>

          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Moving to another country takes time, money, and careful planning. Knowing the warning signs protects your money, your personal documents, and your future right to travel.
          </p>
        </div>
        <ScamShieldIllustration />
      </section>

      {/* Common Red Flags */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <span>5 Clear Warning Signs of a Scam</span>
        </h2>

        <div className="space-y-3">
          {RED_FLAGS.map((flag, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800 space-y-1"
            >
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                {i + 1}. {flag.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {flag.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Safe Checklist */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>5 Simple Steps Before You Pay Anyone</span>
        </h2>

        <ul className="space-y-3">
          {SAFE_CHECKS.map((item, i) => (
            <li
              key={i}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex items-start gap-3 text-sm sm:text-base text-slate-800 dark:text-slate-200"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Official Register Directory */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Official Government Lists to Check Yourself
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-1">
            Use these official links to look up schools, licensed sponsors, and regulated immigration lawyers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {registerList.map((reg) => (
            <div
              key={reg.countryCode}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2"
            >
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                {reg.countryName}
              </h3>
              <div className="space-y-1.5 text-sm">
                <a
                  href={reg.schoolRegisterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-blue-700 dark:text-blue-400 font-semibold hover:underline"
                >
                  <span>Schools: {reg.schoolRegisterName}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href={reg.employerRegisterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-blue-700 dark:text-blue-400 font-semibold hover:underline"
                >
                  <span>Sponsors: {reg.employerRegisterName}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href={reg.lawyerRegisterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-blue-700 dark:text-blue-400 font-semibold hover:underline"
                >
                  <span>Lawyers: {reg.lawyerRegisterName}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Report CTA */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold">See something suspicious or wrong on Reloka?</h2>
          <p className="text-sm sm:text-base text-slate-300">
            Use the "Report a problem" button on any listing or contact us at{' '}
            <a href="mailto:chucksnwa1@gmail.com" className="underline text-amber-300 font-bold">
              chucksnwa1@gmail.com
            </a>.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('journey')}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Step-by-Step Guide</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
          <a
            href="mailto:chucksnwa1@gmail.com"
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm inline-flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            <span>Email Reloka</span>
          </a>
        </div>
      </section>

      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400">
        {STANDARD_DISCLAIMER}
      </div>
    </div>
  );
};
