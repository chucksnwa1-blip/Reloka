import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  FileText,
  Newspaper,
  MessageCircleQuestion,
  Building2,
  ShieldCheck,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Globe2,
  Flag
} from 'lucide-react';
import heroVisualImg from '../assets/images/reloka_hero_visual_1796757025940.jpg';
import { RelocationProfile, VisaPathway } from '../types';
import {
  PRIMARY_ORIGIN_CODES,
  ORIGIN_COUNTRIES,
  getOriginCountry
} from '../data/originCountries';
import { buildAll13JourneyRoutes } from '../data/journeyTemplates';
import { ScamWarningBox } from './ScamWarningBox';

interface HomePageProps {
  userProfile: RelocationProfile;
  pathways: VisaPathway[];
  onUpdateOriginCountry: (originCode: string) => void;
  onNavigate: (tab: string) => void;
  onStartJourneyForRoute: (pathwayId: string) => void;
  onOpenOnboarding: () => void;
}

const TRUST_CLAIMS = [
  {
    icon: Globe2,
    title: 'Official government rules only',
    description: 'Every rule, fee, and savings amount links straight to official government portals.'
  },
  {
    icon: BookOpen,
    title: 'Plain everyday language',
    description: 'No legal or technical buzzwords. Just clear numbers and honest match reasons.'
  },
  {
    icon: CheckCircle2,
    title: 'Free step-by-step checklists',
    description: 'Follow 12 clear steps, track your documents, and pick up right where you left off.'
  }
];

const HOW_IT_WORKS_STEPS = [
  {
    num: '01',
    title: 'Pick where you are from',
    text: 'See local currency estimates, local police and birth certificate guides, and nearby test centers.'
  },
  {
    num: '02',
    title: 'Check which routes match',
    text: 'Enter your age, degree, work years, English score, savings, and job offer status once.'
  },
  {
    num: '03',
    title: 'Follow 12 simple steps',
    text: 'Work through your chosen visa route one clear step at a time with costs and timelines.'
  },
  {
    num: '04',
    title: 'Prepare papers & apply safely',
    text: 'Keep your documents organized and double-check every link on official government websites.'
  }
];

const WHAT_RELOKA_DOES = [
  {
    icon: Compass,
    title: 'Check Your Eligibility',
    text: 'Compare all 13 routes across 10 countries based strictly on the details you enter.',
    actionLabel: 'Check My Options',
    tabId: 'eligibility',
    status: 'Working now'
  },
  {
    icon: CheckCircle2,
    title: '12-Step Journey Guide',
    text: 'Step-by-step checklist from picking a route and booking tests to arriving safely.',
    actionLabel: 'Open Step-by-Step Guide',
    tabId: 'journey',
    status: 'Working now'
  },
  {
    icon: FileText,
    title: 'My Documents & Money Needed',
    text: 'Upload scans or photos, mark items ready, and compare your savings in local currency.',
    actionLabel: 'Open My Documents',
    tabId: 'documents',
    status: 'Working now'
  },
  {
    icon: Newspaper,
    title: 'Immigration News & Rule Changes',
    text: 'Read salary updates, fee changes, and rule notes checked against official portals.',
    actionLabel: 'Read Immigration News',
    tabId: 'news',
    status: 'Working now'
  },
  {
    icon: MessageCircleQuestion,
    title: 'Ask a Question',
    text: 'Ask everyday questions about points, blocked accounts, or visa routes in simple English.',
    actionLabel: 'Ask a Question',
    tabId: 'coach',
    status: 'Working now'
  },
  {
    icon: Building2,
    title: 'Schools, Jobs & Lawyers',
    text: 'Sample schools, sponsoring employers, and legal links. Direct booking & verification are coming soon.',
    actionLabel: 'Browse Sample Directory',
    tabId: 'directory',
    status: 'Coming soon'
  }
];

const HOME_FAQS = [
  {
    q: 'Is Reloka a law firm or visa agent?',
    a: 'No. Reloka is a free information guide that explains official government rules in plain English. We do not submit visas, verify documents, or give legal advice.'
  },
  {
    q: 'Which routes currently have full 12-step guides?',
    a: 'Canada Express Entry (FSW), UK Skilled Worker, Germany Opportunity Card, and Australia Skilled Independent (189) have full guides. The other 9 routes show basic information with full guides coming soon.'
  },
  {
    q: 'Can I use Reloka if I do not have a job offer yet?',
    a: 'Yes. Routes like Canada Express Entry, Germany Opportunity Card, Australia Subclass 189, Portugal D8, and US EB-2 NIW do not require a job offer before applying. Job-offer routes are clearly labeled so you never waste time.'
  },
  {
    q: 'Does Reloka verify my passport, bank statement, or schools?',
    a: 'No. Your document labels only say "Uploaded" or "Checked off by you", and sample schools, employers, and lawyers show "Not verified yet" with links to check official government lists yourself.'
  },
  {
    q: 'How are home currency amounts calculated?',
    a: 'We convert official government fees and savings rules using approximate reference rates clearly marked with the check date. Always confirm the exact rate with your bank before paying.'
  }
];

export const HomePage: React.FC<HomePageProps> = ({
  userProfile,
  pathways,
  onUpdateOriginCountry,
  onNavigate,
  onStartJourneyForRoute,
  onOpenOnboarding
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const activeOrigin = getOriginCountry(userProfile.nationality || userProfile.localCurrency || 'NGA');
  const routes = buildAll13JourneyRoutes(pathways);

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-12 pb-10">
      {/* 1. HERO SECTION */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 lg:p-10 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0f3d5e]/10 dark:bg-teal-950/60 text-[#0f3d5e] dark:text-teal-300 text-sm font-bold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>13 official visa routes across 10 countries</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Your move abroad, one clear step at a time
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Compare official visa rules, money requirements, and simple 12-step checklists written in everyday words.
            </p>

            {/* Where are you from? Selector */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2.5">
              <label htmlFor="home-origin-select" className="block text-sm font-extrabold text-slate-800 dark:text-slate-200">
                Where are you from?
              </label>

              <div className="flex flex-wrap gap-2">
                {PRIMARY_ORIGIN_CODES.map((code) => {
                  const oc = getOriginCountry(code);
                  const active = activeOrigin.code === oc.code;
                  return (
                    <button
                      key={oc.code}
                      type="button"
                      onClick={() => onUpdateOriginCountry(oc.code)}
                      className={`min-h-[44px] px-3 py-2 rounded-xl border text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#0f3d5e] text-white border-[#0f3d5e]'
                          : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>{oc.flagEmoji}</span>
                      <span>{oc.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-1">
                <select
                  id="home-origin-select"
                  value={activeOrigin.code}
                  onChange={(e) => onUpdateOriginCountry(e.target.value)}
                  className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-white"
                >
                  {ORIGIN_COUNTRIES.map((oc) => (
                    <option key={oc.code} value={oc.code}>
                      {oc.flagEmoji} {oc.name} ({oc.currency})
                    </option>
                  ))}
                </select>
                <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Currency & local document guides adjusted for <strong>{activeOrigin.name}</strong> ({activeOrigin.currency}).
                </span>
              </div>
            </div>

            {/* Hero Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('eligibility')}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-[#0f3d5e] hover:bg-[#0b2f49] text-white font-extrabold text-base inline-flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
              >
                <span>Check My Options</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={scrollToHowItWorks}
                className="min-h-[48px] px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-base cursor-pointer transition-colors"
              >
                See How It Works
              </button>

              <button
                type="button"
                onClick={() => onNavigate('roadmap')}
                className="min-h-[48px] px-5 py-3 rounded-xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-[#0d5c63] dark:text-teal-300 hover:bg-teal-100 font-bold text-base inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>My Reloka Roadmap (PDF)</span>
              </button>

              <button
                type="button"
                onClick={onOpenOnboarding}
                className="min-h-[44px] px-3 py-2 text-sm font-bold text-teal-800 dark:text-teal-300 hover:underline cursor-pointer"
              >
                Edit my details
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 shadow-sm">
              <img
                src={heroVisualImg}
                alt="Calm workspace with passport, travel notebook, and destination guide"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP (3 true claims) */}
      <section aria-label="What we promise" className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TRUST_CLAIMS.map((claim, idx) => {
          const Icon = claim.icon;
          return (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-start gap-3.5 shadow-xs"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {claim.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {claim.description}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      {/* 3. HOW IT WORKS (4 steps) */}
      <section id="how-it-works" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="space-y-1">
          <span className="text-sm font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300">
            How it works
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Four clear steps from idea to official application
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HOW_IT_WORKS_STEPS.map((st) => (
            <div
              key={st.num}
              className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2"
            >
              <span className="text-sm font-black px-2.5 py-1 rounded-lg bg-[#0f3d5e] text-white inline-block">
                {st.num}
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {st.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {st.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHAT RELOKA DOES */}
      <section className="space-y-5">
        <div className="space-y-1">
          <span className="text-sm font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300">
            What Reloka does
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Helpful tools built for beginners
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {WHAT_RELOKA_DOES.map((feat, idx) => {
            const Icon = feat.icon;
            const isSoon = feat.status === 'Coming soon';
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#0f3d5e] dark:text-teal-300 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    {isSoon && (
                      <span className="px-2.5 py-0.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs font-bold">
                        Coming soon
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {feat.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {feat.text}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(feat.tabId)}
                  className="min-h-[44px] w-full px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-sm font-bold inline-flex items-center justify-between cursor-pointer transition-colors"
                >
                  <span>{feat.actionLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. DESTINATIONS GRID (All 13 routes, honestly labeled) */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <span className="text-sm font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300">
              All 13 routes across 10 countries
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Pick a route to open its 12-step guide
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Four major routes have complete guides ready now. The remaining nine show basic official information while full step-by-step guides are finished.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('journey')}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold shrink-0 cursor-pointer"
          >
            Open Step-by-Step Guide
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {routes.map((route) => {
            const isFull = route.guideStatus === 'FULL_GUIDE';
            return (
              <button
                key={route.pathwayId}
                type="button"
                onClick={() => onStartJourneyForRoute(route.pathwayId)}
                className="text-left p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-[#0f3d5e] dark:hover:border-teal-500 transition-colors flex flex-col justify-between gap-3 cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-2xl leading-none">{route.flagEmoji}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold border ${
                        isFull
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                          : 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800'
                      }`}
                    >
                      {isFull ? 'Full guide' : 'Coming soon'}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {route.countryName}: {route.routeTitle}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                      {route.shortTagline}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/80 dark:border-slate-700 flex items-center justify-between text-xs font-bold text-[#0f3d5e] dark:text-teal-300">
                  <span>{isFull ? 'Start 12-step guide' : 'Basic info (Full guide coming soon)'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 6. STAY SAFE (Scam Awareness) */}
      <section aria-label="Stay safe from immigration scams" className="space-y-3">
        <ScamWarningBox onOpenAvoidScams={() => onNavigate('avoid-scams')} />
      </section>

      {/* 7. COMMON QUESTIONS (FAQ Accordion) */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
        <div className="space-y-1">
          <span className="text-sm font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300">
            Common questions
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Honest answers before you begin
          </h2>
        </div>

        <div className="space-y-2.5">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[52px] px-4 sm:px-5 py-3.5 text-left flex items-center justify-between gap-3 font-extrabold text-base text-slate-900 dark:text-white cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-200/70 dark:border-slate-700 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="bg-[#0f3d5e] text-white rounded-3xl p-6 sm:p-10 text-center space-y-5">
        <div className="max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Ready to see which routes match your details?
          </h2>
          <p className="text-base text-slate-200">
            Start by entering your age, education, savings, and whether you have a job offer — or jump straight into a 12-step route checklist.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('eligibility')}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-base inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <span>Check My Options</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('journey')}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-base inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <Flag className="w-4 h-4" />
            <span>Open Step-by-Step Guide</span>
          </button>
        </div>
      </section>
    </div>
  );
};
