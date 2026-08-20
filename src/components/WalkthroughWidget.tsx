import React, { useState, useEffect } from 'react';
import { 
  HelpCircle, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Compass, 
  FileText, 
  Building2, 
  ShieldCheck, 
  Home, 
  Bot, 
  Database, 
  Sparkles,
  ArrowRight,
  CheckCircle2,
  PlayCircle,
  Tv,
  Newspaper,
  BookOpen,
  Scale,
  Download,
  GraduationCap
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
    title: 'Welcome to Reloka Platform Engine',
    category: 'Platform Overview',
    icon: Sparkles,
    description: 'Reloka is an AI-native end-to-end global mobility ecosystem for skilled talent, students, and international employers seeking permanent residency and compliant relocation across 10 global destinations.',
    highlights: [
      'Comprehensive Points & Visa Engines for 10 nations: 🇨🇦 CA, 🇩🇪 DE, 🇬🇧 UK, 🇱🇺 LU, 🇵🇹 PT, 🇺🇸 US, 🇦🇺 AU, 🇳🇱 NL, 🇮🇪 IE, 🇦🇪 UAE',
      'Dynamic Visa Progress Timeline with embassy milestone countdowns & statutory approval date forecasting',
      'Embassy Proof-of-Funds currency converter & AI Camera OCR document scanner',
      'Unified Partner Portal for accredited universities, sponsoring employers & bar-licensed lawyers',
      'Digital Signed PDF Dossier export with cryptographic verification & QR code'
    ],
    tip: 'Use the quick navigation buttons or the Target Country filter at any time to tailor your experience.'
  },
  {
    id: 'eligibility',
    tabId: 'eligibility',
    title: 'Eligibility & Visa Pathways Engine',
    category: 'Core Module 1',
    icon: Compass,
    description: 'Simulate CRS scores, point thresholds, and statutory eligibility across 10 destinations: Canada, Germany, UK, Luxembourg, Portugal, USA, Australia, Netherlands, Ireland, and the UAE.',
    highlights: [
      'Interactive points simulator for age, education, NOC/TEER experience, and funds',
      'Grounded pathways: Dutch Kennismigrant, Irish CSEP, Dubai 10-Yr Golden Visa, Chancenkarte, Express Entry, and O-1A',
      'Live policy intelligence grounded with Gemini & real-time Google Search updates',
      'Step-by-step route requirements, official processing times, and cost breakdown'
    ],
    tip: 'Click "Recalculate Points" after updating your profile to see instant feasibility changes.'
  },
  {
    id: 'news',
    tabId: 'news',
    title: 'Global Mobility & Policy Newsroom',
    category: 'Real-Time Intelligence',
    icon: Newspaper,
    description: 'Stay ahead of dynamic immigration law changes with real-time updates directly from official government gazettes across Europe, North America, Oceania, and the Middle East.',
    highlights: [
      'Live search grounding for Canada IRCC, German BAMF, UK Home Office, Dutch IND, Irish ISD, and UAE ICP portals',
      'Instant policy impact breakdown tailored to active skilled candidates and graduate talent',
      'Country-filtered policy dispatches and draw threshold monitors'
    ],
    tip: 'Check the Newsroom regularly to track upcoming express entry draws and policy quotas.'
  },
  {
    id: 'documents',
    tabId: 'documents',
    title: 'Document Vault, Timeline & Dossier Export',
    category: 'Core Module 2',
    icon: FileText,
    description: 'Manage required immigration documents, track interactive visa milestone progress, run AI camera OCR audits, and export an official signed PDF dossier.',
    highlights: [
      'Interactive Visa Progress Timeline with dynamic step readiness, document gate locks, and estimated approval dates',
      'Live exchange rate converter (EUR, GBP, AED, NGN, INR, CAD to USD) vs embassy thresholds',
      'Camera-based instant passport and university transcript OCR parsing',
      'Digital signed PDF visa dossier report generator with cryptographic audit ref & QR code'
    ],
    tip: 'Review your Visa Progress Timeline in the Document Vault to see exactly which documents unlock your next consular milestone!'
  },
  {
    id: 'directory',
    tabId: 'directory',
    title: 'Accredited Placement & Partner Ecosystem',
    category: 'Core Module 3',
    icon: Building2,
    description: 'Connect directly with verified universities, visa-sponsoring employers, and accredited immigration attorneys across 10 countries.',
    highlights: [
      'Higher education institutions with Post-Study Work Permit (PSWP) eligibility, tuition fees, and intake deadlines (e.g., TU Delft, Trinity College Dublin, Khalifa University)',
      'Employers actively sponsoring IND Kennismigrant, Irish CSEP, EU Blue Cards, and H-1B visas (e.g., ASML, Booking.com, Stripe Ireland, G42)',
      'Bar-licensed attorneys and registered migration agents (SRA, CICC, Barreau, IND, MARA, UAE MOJ)',
      'Direct Partner Portal to onboard accredited universities, companies, and licensed counsel'
    ],
    tip: 'Filter directory by legal specialties, university PSWP duration, or employer visa sponsorship tiers.'
  },
  {
    id: 'escrow',
    tabId: 'escrow',
    title: 'Milestone-Based Escrow Marketplace',
    category: 'Core Module 4',
    icon: ShieldCheck,
    description: 'Hire bar-regulated legal counsel with zero fraud risk. Client funds remain locked in escrow until milestones are inspected and approved.',
    highlights: [
      '100% money-back guarantee & bank-grade escrow isolation',
      'Milestone release controls: approve or dispute deliverables with one click',
      'Transparent service tiers, bar credential verification, and SRA/CICC/IND indemnity tracking'
    ],
    tip: 'Select an attorney from the Directory to pre-populate an escrow contract!'
  },
  {
    id: 'settlement',
    tabId: 'settlement',
    title: 'Post-Arrival Settlement Concierge',
    category: 'Core Module 5',
    icon: Home,
    description: 'Your step-by-step roadmap for landing, banking, housing, and social integration in Canada, Germany, UK, Luxembourg, Portugal, Australia, Netherlands, Ireland, and the UAE.',
    highlights: [
      'Pre-arrival multi-currency bank account setup (Wise, Revolut, N26, ABN AMRO, AIB, Emirates NBD)',
      'Housing lease registration & national tax number generation (SIN, Steuer-ID, NIF, BSN, PPSN, Emirates ID)',
      'Local Expat Buddy network matching with 1,500+ verified migrants in Toronto, Munich, London, Amsterdam, Dublin, Dubai and more'
    ],
    tip: 'Mark checklist items complete as you prepare your relocation roadmap.'
  },
  {
    id: 'blog',
    tabId: 'blog',
    title: 'Global Relocation & Master Guides',
    category: 'Specialized Guides',
    icon: BookOpen,
    description: 'Comprehensive destination blueprints detailing high-salary migration routes across Europe, North America, and the Middle East.',
    highlights: [
      'Complete breakdown of the Luxembourg EU Blue Card, Netherlands 30% Tax Ruling, and Irish Stamp 4 PR',
      'Housing market guides, municipal declaration (Anmeldung / Déclaration / BSN), and public healthcare enrollment',
      'Interactive cost-of-living calculator and salary tax simulators'
    ],
    tip: 'Explore the structured modules to master high-income migration into top global tech and finance hubs.'
  },
  {
    id: 'coach',
    tabId: 'coach',
    title: 'AI Migration Coach & Consular Prep',
    category: 'AI Assistant',
    icon: Bot,
    description: 'Powered by Gemini, ask complex policy questions or practice mock consular visa interview scenarios for any of the 10 supported destinations.',
    highlights: [
      'Instant answers tailored to your specific nationality and qualification profile',
      'Embassy consular interview simulation with realistic officer persona and feedback',
      'Suggested quick queries for rapid credential and visa guidance'
    ],
    tip: 'Type any question about visa requirements, ECA credentials, or embassy appointments.'
  },
  {
    id: 'tutorials',
    tabId: 'tutorials',
    title: 'Interactive Migration Video Tutorials',
    category: 'Video Academy',
    icon: Tv,
    description: 'Step-by-step video masterclasses covering Express Entry, Chancenkarte, European Blue Cards, embassy interviews, and legal escrow.',
    highlights: [
      '4 high-impact video guides with chapter timelines & transcripts',
      'Interactive knowledge check quizzes with instant feedback',
      'Downloadable official PDF calculation worksheets & gift deed templates'
    ],
    tip: 'Click any tutorial card to watch the video or take the knowledge check quiz.'
  },
  {
    id: 'system',
    tabId: 'system',
    title: 'System Blueprint & REST API Playground',
    category: 'Developer Specs',
    icon: Database,
    description: 'Explore the full-stack architecture powering Reloka, including database schemas, Firestore synchronization, and backend endpoints.',
    highlights: [
      'PostgreSQL schema migration snippets and Firestore cloud persistence rules',
      'Live Express backend API testing console for profiles, documents, and partners',
      'SOC2 & GDPR data isolation compliance standards'
    ],
    tip: 'Execute live API endpoints directly in the browser to inspect response payloads.'
  }
];

interface WalkthroughWidgetProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const WalkthroughWidget: React.FC<WalkthroughWidgetProps> = ({
  activeTab,
  setActiveTab
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [hasDismissedOnce, setHasDismissedOnce] = useState(false);

  // Auto show on first load after 1.5 seconds if not seen before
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

  const handleStepClick = (index: number) => {
    setCurrentStepIndex(index);
    setActiveTab(TOUR_STEPS[index].tabId);
  };

  const handleCompleteTour = () => {
    localStorage.setItem('reloka_tour_completed', 'true');
    setIsOpen(false);
    setHasDismissedOnce(true);
  };

  const handleLaunchTour = () => {
    setCurrentStepIndex(0);
    setActiveTab(TOUR_STEPS[0].tabId);
    setIsOpen(true);
  };

  const StepIcon = currentStep.icon;

  return (
    <>
      {/* Floating Tour Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={handleLaunchTour}
          className="group relative flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 border border-blue-400/40 active:scale-95 cursor-pointer"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
          </span>
          <HelpCircle className="w-5 h-5 text-white" />
          <span className="text-xs font-extrabold uppercase tracking-wider pr-1">
            Product Walkthrough
          </span>
        </button>
      </div>

      {/* Walkthrough Modal Backdrop & Dialog */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden flex flex-col my-auto transition-all">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white relative">
              <button
                onClick={handleCompleteTour}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-2 mb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-white/20 text-white">
                  {currentStep.category}
                </span>
                <span className="text-[10px] text-blue-200 font-bold">
                  Step {currentStepIndex + 1} of {TOUR_STEPS.length}
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white shrink-0">
                  <StepIcon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-white">{currentStep.title}</h3>
              </div>
            </div>

            {/* Step Progress Bar */}
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5">
              <div 
                className="bg-blue-600 h-1.5 transition-all duration-300"
                style={{ width: `${((currentStepIndex + 1) / TOUR_STEPS.length) * 100}%` }}
              />
            </div>

            {/* Body Content */}
            <div className="p-6 space-y-5 overflow-y-auto max-h-[60vh]">
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                {currentStep.description}
              </p>

              {/* Highlights Bullet List */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/80 space-y-2">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-400">Key Features & Capabilities</p>
                <ul className="space-y-1.5">
                  {currentStep.highlights.map((h, i) => (
                    <li key={i} className="flex items-start space-x-2 text-xs text-slate-800 dark:text-slate-200 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Tip Banner */}
              <div className="bg-blue-50 dark:bg-blue-950/50 p-3.5 rounded-2xl border border-blue-200 dark:border-blue-800/80 text-xs flex items-center space-x-3 text-blue-900 dark:text-blue-200 font-medium">
                <PlayCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span><strong className="font-bold">Pro Tip:</strong> {currentStep.tip}</span>
              </div>

              {/* Step Selector Dots */}
              <div className="flex items-center justify-center space-x-1.5 pt-1">
                {TOUR_STEPS.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => handleStepClick(idx)}
                    title={s.title}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === currentStepIndex
                        ? 'w-7 bg-blue-600'
                        : 'w-2.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Footer Navigation Controls */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <button
                onClick={handlePrev}
                disabled={currentStepIndex === 0}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 disabled:cursor-not-allowed flex items-center space-x-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <button
                onClick={handleCompleteTour}
                className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 font-bold px-2 py-1"
              >
                Skip Walkthrough
              </button>

              <button
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center space-x-1.5 shadow-sm active:scale-95 cursor-pointer"
              >
                <span>{currentStepIndex === TOUR_STEPS.length - 1 ? 'Finish Tour' : 'Next Step'}</span>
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
