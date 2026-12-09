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
  Flag,
  Check
} from 'lucide-react';
import { RelocationProfile, VisaPathway } from '../types';
import {
  PRIMARY_ORIGIN_CODES,
  ORIGIN_COUNTRIES,
  getOriginCountry
} from '../data/originCountries';
import { buildAll13JourneyRoutes } from '../data/journeyTemplates';
import { ScamWarningBox } from './ScamWarningBox';
import { RouteDestinationVisual, HomeFeatureIllustration } from './RelokaIllustrations';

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
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071e31] via-[#0f3d5e] to-[#0d5c63] text-white p-6 sm:p-10 lg:p-14 shadow-xl border border-white/10">
        {/* Subtle fine grid texture + ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '36px 36px'
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 w-96 h-96 rounded-full bg-teal-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-amber-400/15 blur-3xl"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/10 border border-amber-300/30 text-amber-200 text-sm font-bold backdrop-blur-xs">
              <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
              <span>13 official visa routes across 10 countries</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-white tracking-[-0.025em] leading-[1.08]">
              Your move abroad,{' '}
              <span className="bg-gradient-to-r from-teal-200 via-amber-200 to-amber-300 bg-clip-text text-transparent">
                one clear step at a time
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Compare official visa rules, money requirements, and simple 12-step checklists written in everyday words.
            </p>

            {/* Where are you from? Selector */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/35 border border-white/15 backdrop-blur-md space-y-3">
              <label htmlFor="home-origin-select" className="block text-sm font-extrabold text-amber-200">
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
                      className={`min-h-[44px] px-3 py-2 rounded-xl border text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                        active
                          ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-sm'
                          : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                      }`}
                    >
                      <span>{oc.flagEmoji}</span>
                      <span>{oc.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-1">
                <select
                  id="home-origin-select"
                  value={activeOrigin.code}
                  onChange={(e) => onUpdateOriginCountry(e.target.value)}
                  className="min-h-[44px] px-3 py-2 rounded-xl border border-white/25 bg-slate-900/90 text-sm font-semibold text-white"
                >
                  {ORIGIN_COUNTRIES.map((oc) => (
                    <option key={oc.code} value={oc.code} className="bg-slate-900 text-white">
                      {oc.flagEmoji} {oc.name} ({oc.currency})
                    </option>
                  ))}
                </select>
                <span className="text-xs sm:text-sm text-slate-200">
                  Currency & local document guides adjusted for <strong className="text-white">{activeOrigin.name}</strong> ({activeOrigin.currency}).
                </span>
              </div>
            </div>

            {/* Hero Buttons (all words untouched, >=48px tall) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('eligibility')}
                className="min-h-[50px] px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 active:translate-y-0.5 text-slate-950 font-extrabold text-base inline-flex items-center gap-2 shadow-lg shadow-amber-950/30 cursor-pointer transition-all"
              >
                <span>Check My Options</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={scrollToHowItWorks}
                className="min-h-[50px] px-5 py-3 rounded-xl border border-white/35 bg-white/5 hover:bg-white/15 active:translate-y-0.5 text-white font-bold text-base cursor-pointer transition-all"
              >
                See How It Works
              </button>

              <button
                type="button"
                onClick={() => onNavigate('roadmap')}
                className="min-h-[48px] px-4 py-3 rounded-xl bg-teal-400/15 border border-teal-300/35 text-teal-100 hover:bg-teal-400/25 font-bold text-sm sm:text-base inline-flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <FileText className="w-4 h-4 text-amber-300" />
                <span>My Reloka Roadmap (PDF)</span>
              </button>

              <button
                type="button"
                onClick={onOpenOnboarding}
                className="min-h-[44px] px-3 py-2 text-sm font-bold text-amber-200 hover:text-amber-100 hover:underline cursor-pointer"
              >
                Edit my details
              </button>
            </div>
          </div>

          {/* Right Visual: Real Reloka Phone Screen + Glowing Route SVG + Floating Glass Cards */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center py-2">
            {/* Glowing curved route line: Home -> Step markers -> Destination */}
            <div className="w-full max-w-[440px] mb-3 px-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-200 mb-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 border border-white/15">
                  <span>{activeOrigin.flagEmoji}</span>
                  <span>Home: {activeOrigin.name}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-400/20 border border-amber-300/35 text-amber-200">
                  <span>🇨🇦</span>
                  <span>Destination</span>
                </span>
              </div>
              <svg viewBox="0 0 380 38" className="w-full h-9 overflow-visible" aria-hidden="true">
                <path
                  d="M 18 28 Q 190 2 362 24"
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="2.5"
                />
                <path
                  d="M 18 28 Q 190 2 362 24"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2.5"
                  className="reloka-route-flow"
                />
                <circle cx="18" cy="28" r="5" fill="#5eead4" stroke="#071e31" strokeWidth="2" />
                <circle cx="108" cy="14" r="3.5" fill="#ffffff" />
                <circle cx="192" cy="10" r="4" fill="#fbbf24" />
                <circle cx="278" cy="14" r="3.5" fill="#ffffff" />
                <circle cx="362" cy="24" r="5.5" fill="#fbbf24" stroke="#071e31" strokeWidth="2" />
              </svg>
            </div>

            <div className="relative w-full max-w-[420px] flex items-center justify-center">
              {/* Refined Phone Frame showing authentic Reloka UI */}
              <div className="w-[270px] sm:w-[292px] rounded-[2rem] bg-slate-950 p-2.5 shadow-2xl border border-white/20">
                <div className="w-16 h-1.5 rounded-full bg-slate-700 mx-auto my-1.5" />
                <div className="rounded-[1.5rem] bg-slate-50 text-slate-900 p-4 space-y-3.5">
                  {/* Real screen header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-[#0f3d5e] text-white text-xs font-black flex items-center justify-center">
                        R
                      </span>
                      <span className="text-xs font-extrabold text-[#0f3d5e]">Step 4 of 12</span>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-teal-100 text-teal-900">
                      33%
                    </span>
                  </div>

                  {/* Step progress bar */}
                  <div className="space-y-1.5">
                    <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-full w-1/3 rounded-full bg-[#0d5c63]" />
                    </div>
                    <p className="text-xs font-bold text-slate-800">
                      Book your English or language test
                    </p>
                  </div>

                  {/* Real Match Card inside phone */}
                  <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                        Strong Match
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">🇨🇦 Canada</span>
                    </div>
                    <p className="text-xs font-extrabold text-slate-900 leading-snug">
                      Express Entry (Federal Skilled Worker)
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 text-[11px] bg-slate-50 p-2 rounded-xl border border-slate-100">
                      <div>
                        <span className="text-slate-500 block">Pass mark</span>
                        <strong className="text-slate-900">67 / 100 pts</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Savings</span>
                        <strong className="text-slate-900">$15,263 CAD</strong>
                      </div>
                    </div>
                  </div>

                  {/* Real mini action row */}
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#0d5c63]">
                    <span className="inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>canada.ca link</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#0f3d5e] text-white">Next step &rarr;</span>
                  </div>
                </div>
              </div>

              {/* Floating glass card 1 (Desktop/Tablet) */}
              <div className="hidden sm:flex flex-col gap-0.5 absolute -left-4 lg:-left-6 top-8 px-3.5 py-2.5 rounded-2xl bg-white/12 border border-white/25 backdrop-blur-md shadow-lg text-white max-w-[158px]">
                <span className="text-[11px] font-extrabold text-amber-300">Official Sources Only</span>
                <span className="text-xs font-semibold text-slate-100">canada.ca • gov.uk • ind.nl</span>
              </div>

              {/* Floating glass card 2 */}
              <div className="hidden sm:flex flex-col gap-0.5 absolute -right-3 lg:-right-5 bottom-10 px-3.5 py-2.5 rounded-2xl bg-white/12 border border-white/25 backdrop-blur-md shadow-lg text-white max-w-[162px]">
                <span className="text-[11px] font-extrabold text-teal-200">Personal Roadmap PDF</span>
                <span className="text-xs font-semibold text-slate-100">Fees in {activeOrigin.currency}</span>
              </div>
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
            const isSoon = feat.status === 'Coming soon';
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-xs hover:border-[#0d5c63]/50 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <HomeFeatureIllustration index={idx} />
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
                className="group text-left p-3.5 sm:p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-[#0f3d5e] dark:hover:border-teal-500 hover:shadow-sm transition-all flex flex-col justify-between gap-3 cursor-pointer"
              >
                <div className="space-y-3">
                  <RouteDestinationVisual
                    countryCode={route.countryCode}
                    flagEmoji={route.flagEmoji}
                    countryName={route.countryName}
                    badgeText={isFull ? 'Full guide' : 'Coming soon'}
                    badgeTone={isFull ? 'emerald' : 'amber'}
                  />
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
