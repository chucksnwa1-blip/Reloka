import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  X,
  ChevronRight,
  ChevronLeft,
  Compass,
  FileText,
  Building2,
  Home,
  MessageSquare,
  CheckCircle2,
  BookOpen,
  Newspaper,
  Mail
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
    id: 'welcome',
    tabId: 'eligibility',
    title: 'Welcome to Reloka',
    category: 'Quick Overview',
    icon: Compass,
    description:
      'Reloka is a simple immigration guide for 10 countries. Enter your details once to see which visa routes fit you, how much money you need to show, and links to official government websites.',
    highlights: [
      '10 countries: Canada, Germany, UK, Luxembourg, Netherlands, Ireland, Portugal, Australia, USA, and UAE',
      'Plain match levels: Strong Match, Possible Match, Hard to Qualify, or Needs a job offer first',
      'Direct links to official government pages with the date each rule was last checked'
    ],
    tip: 'Fill in your profile completely first so Reloka can calculate accurate results from your details.'
  },
  {
    id: 'eligibility',
    tabId: 'eligibility',
    title: 'Check Your Eligibility',
    category: 'Step 1',
    icon: Compass,
    description:
      'Compare all 13 routes side by side using your age, education, work years, language test score, money available, and whether you already have a job offer.',
    highlights: [
      'Separate Canada Federal Skilled Worker points (67/100) and CRS score (out of 1,200)',
      'Clear "Needs a job offer first" status for employer-sponsored routes',
      'Refresh button to check official government rules and a button to report changed rules'
    ],
    tip: 'Tap any route card to read its full requirements, timeline, fees, and official government link.'
  },
  {
    id: 'news',
    tabId: 'news',
    title: 'Immigration News',
    category: 'Step 2',
    icon: Newspaper,
    description:
      'Read recent rule changes, salary updates, and draw cutoffs collected from official government portals for all 10 countries.',
    highlights: [
      'Filter updates by country or topic',
      'Click "Official Website" on any card to verify on the government portal',
      'Bookmark updates you want to check again later'
    ],
    tip: 'Always open the official website link before paying any visa fee.'
  },
  {
    id: 'documents',
    tabId: 'documents',
    title: 'My Documents & Money Needed',
    category: 'Step 3',
    icon: FileText,
    description:
      'Keep track of your passport, degree papers, and bank statements. Check how much money you need in official currency and approximate Naira.',
    highlights: [
      'Upload documents directly from your phone camera or files',
      'Documents are labeled "Uploaded" or "Checked off by you" (Reloka does not verify documents)',
      'Print or save a simple summary sheet of your entered details'
    ],
    tip: 'Use the Money You Need to Show helper to see if your savings meet the official amount for your chosen country.'
  },
  {
    id: 'directory',
    tabId: 'directory',
    title: 'Schools, Employers & Guides',
    category: 'Step 4',
    icon: Building2,
    description:
      'Browse sample schools, employers, and arrival checklists, plus detailed Luxembourg guides and a simple Q&A tool.',
    highlights: [
      'Simple arrival checklists in Settlement Guides',
      'Ask plain-language questions in Ask a Question',
      'Read About Reloka or reach us at chucksnwa1@gmail.com on Contact'
    ],
    tip: 'You can open this quick tour anytime from the button in the bottom-right corner.'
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

  useEffect(() => {
    const seenTour = localStorage.getItem('reloka_tour_completed');
    if (!seenTour) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, []);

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
    localStorage.setItem('reloka_tour_completed', 'true');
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
          className="min-h-[44px] flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-full shadow-lg border border-blue-400/40 transition-colors cursor-pointer"
        >
          <HelpCircle className="w-5 h-5 text-white" />
          <span className="text-sm font-bold">Quick Guide</span>
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden flex flex-col my-auto">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-5 sm:p-6 text-white relative">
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
                <span className="text-xs text-blue-100 font-semibold">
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
                className="bg-blue-600 h-1.5 transition-all duration-300"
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

              <div className="bg-blue-50 dark:bg-blue-950/50 p-3.5 rounded-2xl border border-blue-200 dark:border-blue-800 text-sm text-blue-900 dark:text-blue-200">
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
                        ? 'w-7 bg-blue-600'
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
                className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center gap-1.5 cursor-pointer"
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
