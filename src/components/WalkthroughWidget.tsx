import React, { useState } from 'react';
import {
  HelpCircle,
  X,
  ChevronRight,
  ChevronLeft,
  Compass,
  FileText,
  ListChecks,
  Home,
  ShieldAlert,
  CheckCircle2
} from 'lucide-react';

interface WalkthroughStep {
  id: string;
  tabId: string;
  title: string;
  category: string;
  icon: React.ElementType;
  description: string;
  highlights: string[];
  tip: string;
}

const TOUR_STEPS: WalkthroughStep[] = [
  {
    id: 'home',
    tabId: 'home',
    title: 'Welcome to Reloka',
    category: 'Start Here',
    icon: Home,
    description:
      'Reloka is a plain-language guide for 13 visa routes across 10 countries. Pick where you are from first to adjust local currency estimates and home-country paperwork tips.',
    highlights: [
      '4 full step-by-step guides (Canada, UK, Germany, Australia) plus 9 coming-soon routes',
      'Direct links to official government portals and official check dates',
      'Free checklists that save your progress in your browser'
    ],
    tip: 'Pick your home country on the homepage first so fees and document notes match where you are applying from.'
  },
  {
    id: 'eligibility',
    tabId: 'eligibility',
    title: 'Check Your Eligibility',
    category: 'Step 1',
    icon: Compass,
    description:
      'Compare all 13 routes side by side using your age, degree, work years, language test score, savings, and whether you have a job offer.',
    highlights: [
      'Canada Federal Skilled Worker points (67/100) shown separately from CRS score (out of 1,200)',
      'Plain labels: Strong Match, Possible Match, Hard to Qualify, or Needs a job offer first',
      'Click Start This Journey on any route card to begin your 12 steps'
    ],
    tip: 'Enter your real details once—every route card and country chart reads from the same profile.'
  },
  {
    id: 'journey',
    tabId: 'journey',
    title: '12-Step Guide',
    category: 'Step 2',
    icon: ListChecks,
    description:
      'Follow one simple step at a time from choosing your route all the way to arriving and settling in.',
    highlights: [
      'Clear progress bar (Step 1 of 12 to Step 12 of 12) saved automatically',
      'Required documents synced directly with My Documents',
      'Local police certificate, birth certificate, bank, and test-center tips'
    ],
    tip: 'Use the Need help? button inside any step if you get stuck or want to check official lawyer registers.'
  },
  {
    id: 'documents',
    tabId: 'documents',
    title: 'My Documents',
    category: 'Step 3',
    icon: FileText,
    description:
      'Keep track of your passport, degree papers, and bank statements in one checklist and check how much money you need to show.',
    highlights: [
      'Items show Uploaded or Checked off by you—Reloka never fakes verification',
      'Home-country guidance on police clearance, birth certificates, and bank letters',
      'Jump straight back into your 12-Step Guide anytime'
    ],
    tip: 'Make sure your bank statements show steady personal savings with no unexplained lump sums.'
  },
  {
    id: 'avoid-scams',
    tabId: 'avoid-scams',
    title: 'Avoid Scams',
    category: 'Safety',
    icon: ShieldAlert,
    description:
      'Learn the common red flags of fake visa agents, fake job offers, and edited bank statements—and check official government registers directly.',
    highlights: [
      'Every school, employer, and lawyer listing clearly states whether it is verified yet',
      'Direct links to official national school, sponsor, and lawyer registers',
      'Report any outdated or suspicious listing with one click'
    ],
    tip: 'Never pay personal bank accounts or crypto wallets for a visa or job offer.'
  }
];

interface WalkthroughWidgetProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const WalkthroughWidget: React.FC<WalkthroughWidgetProps> = ({
  setActiveTab
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const currentStep = TOUR_STEPS[currentStepIndex];

  const handleNext = () => {
    if (currentStepIndex < TOUR_STEPS.length - 1) {
      const nextIdx = currentStepIndex + 1;
      setCurrentStepIndex(nextIdx);
      setActiveTab(TOUR_STEPS[nextIdx].tabId);
    } else {
      handleCompleteTour();
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      const prevIdx = currentStepIndex - 1;
      setCurrentStepIndex(prevIdx);
      setActiveTab(TOUR_STEPS[prevIdx].tabId);
    }
  };

  const handleCompleteTour = () => {
    try {
      localStorage.setItem('reloka_tour_completed', 'true');
    } catch {}
    setIsOpen(false);
  };

  const handleLaunchTour = () => {
    setCurrentStepIndex(0);
    setActiveTab(TOUR_STEPS[0].tabId);
    setIsOpen(true);
  };

  const StepIcon = currentStep.icon;

  return (
    <>
      <div className="fixed bottom-4 right-4 z-40">
        <button
          type="button"
          onClick={handleLaunchTour}
          className="min-h-[44px] flex items-center gap-2 bg-[#0f3d5e] hover:bg-[#0c314d] text-white px-4 py-2.5 rounded-full shadow-lg border border-white/20 transition-colors cursor-pointer"
        >
          <HelpCircle className="w-5 h-5 text-white" />
          <span className="text-sm font-bold">Quick Guide</span>
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden flex flex-col my-auto">
            <div className="bg-[#0f3d5e] p-5 sm:p-6 text-white relative">
              <button
                type="button"
                onClick={handleCompleteTour}
                aria-label="Close guide"
                className="min-w-[44px] min-h-[44px] absolute top-3 right-3 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2 pr-12">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-white/20 text-white">
                  {currentStep.category}
                </span>
                <span className="text-xs text-slate-200 font-semibold">
                  {currentStepIndex + 1} of {TOUR_STEPS.length}
                </span>
              </div>

              <div className="flex items-center gap-3 pr-10">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white shrink-0">
                  <StepIcon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-black text-white">{currentStep.title}</h3>
              </div>
            </div>

            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5">
              <div
                className="bg-[#0d5c63] h-1.5 transition-all duration-300"
                style={{ width: `${((currentStepIndex + 1) / TOUR_STEPS.length) * 100}%` }}
              />
            </div>

            <div className="p-5 sm:p-6 space-y-4 overflow-y-auto max-h-[60vh]">
              <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                {currentStep.description}
              </p>

              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  What is inside:
                </p>
                <ul className="space-y-2">
                  {currentStep.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-800 dark:text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-teal-50 dark:bg-teal-950/40 p-3.5 rounded-2xl border border-teal-200 dark:border-teal-800 text-sm text-teal-950 dark:text-teal-200">
                <strong>Tip:</strong> {currentStep.tip}
              </div>

              <div className="flex items-center justify-center gap-2 pt-1">
                {TOUR_STEPS.map((s, idx) => (
                  <button
                    type="button"
                    key={s.id}
                    onClick={() => {
                      setCurrentStepIndex(idx);
                      setActiveTab(TOUR_STEPS[idx].tabId);
                    }}
                    aria-label={s.title}
                    className={`h-3 rounded-full transition-all cursor-pointer ${
                      idx === currentStepIndex
                        ? 'w-7 bg-[#0f3d5e]'
                        : 'w-3 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentStepIndex === 0}
                className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-300 disabled:opacity-30 flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={handleCompleteTour}
                className="min-h-[44px] px-3 text-sm text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-semibold cursor-pointer"
              >
                Skip
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-[#0f3d5e] hover:bg-[#0c314d] text-white font-bold text-sm flex items-center gap-1.5 cursor-pointer"
              >
                <span>{currentStepIndex === TOUR_STEPS.length - 1 ? 'Done' : 'Next'}</span>
                {currentStepIndex === TOUR_STEPS.length - 1 ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
