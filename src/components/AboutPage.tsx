import React from 'react';
import { ShieldCheck, Globe, BookOpen, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { STANDARD_DISCLAIMER } from '../utils/immigrationRulesEngine';

interface AboutPageProps {
  onNavigate?: (tab: 'eligibility' | 'documents' | 'news' | 'coach' | 'contact') => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-10 space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-sm font-bold">
          <Globe className="w-4 h-4" />
          <span>About Reloka</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          A simple, honest guide to moving abroad
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Reloka helps people compare official work, study, and skilled visa routes across 10 countries in plain everyday language. We show you what each country asks for, link straight to official government websites, and help you get your paperwork organized.
        </p>
      </div>

      {/* Prominent Disclaimer */}
      <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="text-base text-amber-950 dark:text-amber-100 leading-relaxed font-medium">
          {STANDARD_DISCLAIMER}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* What Reloka Does */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400 font-bold text-lg">
            <CheckCircle2 className="w-5 h-5" />
            <h2>What Reloka does</h2>
          </div>
          <ul className="space-y-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold mt-0.5">•</span>
              <span>Shows visa routes for 10 countries using rules from official government websites only.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold mt-0.5">•</span>
              <span>Uses only the age, education, work years, language score, savings, and job offer details you enter.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold mt-0.5">•</span>
              <span>Shows clickable links to official portals and the real date each rule was last checked.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 font-bold mt-0.5">•</span>
              <span>Lets you store and check off your own documents in one place.</span>
            </li>
          </ul>
        </div>

        {/* What Reloka Does Not Do */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2>What Reloka does not do</h2>
          </div>
          <ul className="space-y-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-slate-400 font-bold mt-0.5">•</span>
              <span>We are not a law firm, embassy, or licensed immigration agent, and we do not give legal advice.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-slate-400 font-bold mt-0.5">•</span>
              <span>We cannot guarantee a visa approval, job offer, or university admission.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-slate-400 font-bold mt-0.5">•</span>
              <span>We do not officially verify your bank statements or certificates—only embassies or authorized bodies do that.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-slate-400 font-bold mt-0.5">•</span>
              <span>We never use blogs, rumors, or unverified websites for fees or money rules.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Official Sources Note */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
        <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-lg">
          <BookOpen className="w-5 h-5 text-emerald-600" />
          <h2>Where our rules come from</h2>
        </div>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Every fee, processing time, and money threshold on Reloka comes directly from official government websites: canada.ca, make-it-in-germany.com, gov.uk, guichet.lu, ind.nl, enterprise.gov.ie, irishimmigration.ie, aima.gov.pt, immi.homeaffairs.gov.au, uscis.gov, icp.gov.ae, and gdrfad.gov.ae.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          {onNavigate && (
            <>
              <button
                onClick={() => onNavigate('eligibility')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Check Your Eligibility</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold text-base transition-colors cursor-pointer"
              >
                Contact Us
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
