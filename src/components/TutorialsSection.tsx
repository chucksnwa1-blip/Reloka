import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause,
  CheckCircle2, 
  Clock, 
  BookOpen, 
  FileText, 
  Award, 
  HelpCircle, 
  Sparkles, 
  Download, 
  Share2, 
  Check, 
  ChevronRight, 
  Tv, 
  ShieldCheck, 
  Globe, 
  Bot, 
  GraduationCap, 
  ExternalLink,
  RotateCcw,
  Volume2,
  VolumeX,
  Mic,
  Radio
} from 'lucide-react';

export interface TutorialGuide {
  id: string;
  title: string;
  category: string;
  country: string;
  flag: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  thumbnailUrl: string;
  description: string;
  narrationScript: string;
  keyTakeaways: string[];
  chapters: {
    time: string;
    title: string;
    summary: string;
    scriptSnippet?: string;
  }[];
  quizQuestions: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
  downloadableResources: {
    name: string;
    type: string;
    size: string;
  }[];
}

const TUTORIAL_DATA: TutorialGuide[] = [
  {
    id: 'express-entry-crs',
    title: 'Express Entry & CRS Score Optimization Blueprint',
    category: 'Points Calculator & Immigration Stream',
    country: 'Canada',
    flag: '🇨🇦',
    duration: '12 min video • Interactive Guide',
    level: 'Intermediate',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517935703635-27c7078861d6?w=800&auto=format&fit=crop&q=80',
    description: 'Master Canada IRCC Express Entry Federal Skilled Worker (FSW) points calculation. Learn how to maximize your Comprehensive Ranking System (CRS) score via IELTS CLB 9 thresholds, ECA credential evaluation, NOC 2021 job mapping, and Provincial Nominee Program (PNP) 600-point boosts.',
    narrationScript: 'Welcome to the Canada Express Entry and Comprehensive Ranking System blueprint. In this tutorial, we analyze how achieving IELTS CLB 9 unlocks up to 64 skill transferability points, how to choose between WES and ICES for fast ECA evaluations, and how category-based STEM draws or a PNP nomination can guarantee your Invitation to Apply.',
    keyTakeaways: [
      'Understanding CLB 9 (IELTS Listening 8.0, R/W/S 7.0) 64-point bonus threshold',
      'WES vs ICES vs CES credential evaluation for dual degrees & Master\'s degrees',
      'How Category-Based Selection targets Healthcare, STEM, Trades, and French proficiency',
      'Provincial Nominee Program (PNP) nomination strategy for guaranteed ITAs'
    ],
    chapters: [
      { 
        time: '0:00', 
        title: 'Introduction to Express Entry Streams (FSW, CEC, FST)', 
        summary: 'Overview of the three federal economic immigration streams under IRCC.',
        scriptSnippet: 'Express Entry manages three federal economic programs: Federal Skilled Worker, Canadian Experience Class, and Federal Skilled Trades. Your CRS score ranks you against other candidates in the pool.'
      },
      { 
        time: '2:45', 
        title: 'Language Proficiency: Breaking the CLB 9 Barrier', 
        summary: 'How achieving CLB 9 adds up to 64 additional CRS points for skill transferability.',
        scriptSnippet: 'Achieving CLB 9 requires Listening 8.0, Reading 7.0, Writing 7.0, and Speaking 7.0 on IELTS General. Reaching CLB 9 unlocks a massive 64 point bonus for skill transferability.'
      },
      { 
        time: '5:30', 
        title: 'Education & ECA Credentials (WES vs ICES)', 
        summary: 'Selecting the fastest credential evaluation body for foreign degrees.',
        scriptSnippet: 'Educational Credential Assessment converts your foreign degrees to Canadian equivalents. WES and ICES evaluate degrees in 3 to 5 weeks for Express Entry.'
      },
      { 
        time: '8:15', 
        title: 'NOC 2021 Mapping & TEER Categories', 
        summary: 'Finding your exact TEER 0, 1, 2, or 3 occupational classification.',
        scriptSnippet: 'Under NOC 2021, job duties are classified into TEER levels 0 through 5. Ensure your primary occupation matches TEER 0, 1, 2, or 3 for skilled work credit.'
      },
      { 
        time: '10:30', 
        title: 'Category-Based Selection & PNP 600-Point Boost', 
        summary: 'Leveraging targeted STEM/Healthcare draws and OINP / AAIP nominations.',
        scriptSnippet: 'IRCC now conducts category-based draws for Healthcare, STEM, Trades, and French speakers. Alternatively, a Provincial Nomination awards 600 bonus points.'
      }
    ],
    quizQuestions: [
      {
        question: 'What IELTS General Training score minimum is required to achieve the critical CLB 9 threshold?',
        options: [
          'Reading 6.0, Writing 6.0, Speaking 6.0, Listening 6.0',
          'Reading 7.0, Writing 7.0, Speaking 7.0, Listening 8.0',
          'Reading 8.0, Writing 8.0, Speaking 8.0, Listening 8.0',
          'Reading 6.5, Writing 6.5, Speaking 6.5, Listening 7.5'
        ],
        correctIndex: 1,
        explanation: 'CLB 9 requires Listening 8.0, Reading 7.0, Writing 7.0, and Speaking 7.0 on IELTS General Training.'
      },
      {
        question: 'How many bonus CRS points does a Provincial Nomination (PNP) add to an Express Entry profile?',
        options: ['100 points', '200 points', '600 points', '1000 points'],
        correctIndex: 2,
        explanation: 'A provincial nomination awards 600 additional CRS points, virtually guaranteeing an Invitation to Apply (ITA).'
      }
    ],
    downloadableResources: [
      { name: 'IRCC_CRS_Points_Calculation_Worksheet_2026.pdf', type: 'PDF Document', size: '1.4 MB' },
      { name: 'NOC_2021_TEER_Code_Mapping_Guide.pdf', type: 'PDF Document', size: '890 KB' }
    ]
  },
  {
    id: 'germany-chancenkarte',
    title: 'Germany Chancenkarte (Opportunity Card) & Blocked Account Setup',
    category: 'Job Seeker & Blocked Account',
    country: 'Germany',
    flag: '🇩🇪',
    duration: '10 min video • Step-by-Step Walkthrough',
    level: 'Beginner',
    thumbnailUrl: 'https://images.unsplash.com/photo-1599946347371-68eb71b16afc?w=800&auto=format&fit=crop&q=80',
    description: 'A complete guide to Germany\'s new Chancenkarte (Opportunity Card) points system and Fintiba/Expatrio Sperrkonto (€11,904 EUR) setup. Learn how to secure a 1-year residence permit to search for qualified work in Germany.',
    narrationScript: 'Welcome to the Germany Opportunity Card masterclass. Under the new Skilled Immigration Act, applicants score points for university degrees, German or English language skills, work experience, and age. You must also deposit 11,904 Euros in a statutory blocked account to receive your one year job search visa.',
    keyTakeaways: [
      'Scoring 6 points on Germany\'s Opportunity Card matrix (Degrees, Work, Age, Language)',
      'Opening an official Sperrkonto (Blocked Account) with Fintiba or Expatrio',
      'ZAB Statement of Comparability vs Anabin degree database verification',
      'Converting Chancenkarte to an EU Blue Card or §18b Residence Permit upon job offer'
    ],
    chapters: [
      { 
        time: '0:00', 
        title: 'Chancenkarte Eligibility Overview & 6-Point Criteria', 
        summary: 'Understanding the basic requirements and point accumulation system.',
        scriptSnippet: 'The Opportunity Card allows non-EU candidates to enter Germany for up to 12 months to search for employment. Applicants need at least 6 points on the statutory evaluation grid.'
      },
      { 
        time: '2:15', 
        title: 'Degree Recognition: Anabin & ZAB Comparability', 
        summary: 'Checking H+ university status or submitting a ZAB equivalence application.',
        scriptSnippet: 'Check your university on the Anabin database. If listed as H plus, your degree is fully recognized. Otherwise, apply for a ZAB Statement of Comparability.'
      },
      { 
        time: '4:50', 
        title: 'Opening a Sperrkonto (Blocked Account)', 
        summary: 'Step-by-step deposit of the statutory €11,904 EUR (~€992/month).',
        scriptSnippet: 'The German embassy requires proof of financial subsistence. Open a blocked account with Fintiba or Expatrio and deposit 11,904 Euros for monthly payouts of 992 Euros.'
      },
      { 
        time: '7:20', 
        title: 'Health Insurance Requirements (Feather / Mawista / TK)', 
        summary: 'Selecting compliant incoming expat health insurance.',
        scriptSnippet: 'Incoming expat health insurance from providers like Feather or Mawista is mandatory before your embassy visa interview.'
      },
      { 
        time: '9:00', 
        title: 'Embassy Visa Appointment & German Job Market Strategy', 
        summary: 'Preparing the physical application binder for the German consulate.',
        scriptSnippet: 'Organize your physical application folder with your Anabin printout, Sperrkonto certificate, CV in German tabular format, and motivation letter.'
      }
    ],
    quizQuestions: [
      {
        question: 'What is the required annual statutory blocked account deposit for Chancenkarte applicants in 2026?',
        options: ['€8,500 EUR', '€10,200 EUR', '€11,904 EUR', '€15,000 EUR'],
        correctIndex: 2,
        explanation: 'The German Federal Ministry sets the blocked account minimum at €11,904 EUR (€992 per month).'
      },
      {
        question: 'How many points are required on the Chancenkarte matrix if your foreign degree is not fully equivalent automatically?',
        options: ['3 points', '6 points', '10 points', '12 points'],
        correctIndex: 1,
        explanation: 'Applicants with partial recognition need at least 6 points calculated across qualification, experience, language, and age.'
      }
    ],
    downloadableResources: [
      { name: 'German_Chancenkarte_6Point_Calculator_2026.pdf', type: 'PDF Document', size: '1.1 MB' },
      { name: 'Blocked_Account_StepByStep_Guide_Fintiba.pdf', type: 'PDF Document', size: '750 KB' }
    ]
  },
  {
    id: 'embassy-interview-proof-of-funds',
    title: 'Embassy Consular Interview & Fraud-Proof Proof-of-Funds',
    category: 'Consular Interview & Financial Verification',
    country: 'Global / Multi-Country',
    flag: '🌐',
    duration: '15 min video • Mock Interview Practice',
    level: 'Advanced',
    thumbnailUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=800&auto=format&fit=crop&q=80',
    description: 'Learn how to pass visa officer scrutiny at embassy consular interviews. Master 6-month bank statement seasoning, gift deed affidavits, source-of-funds documentation, and mock interview practice.',
    narrationScript: 'Welcome to consular interview preparation. Visa officers look for financial authenticity and genuine intent. Avoid sudden lump sum bank deposits, ensure 6 months of seasoned statements, and prepare notarized gift deed affidavits when receiving family sponsorship.',
    keyTakeaways: [
      'Top 10 questions asked by visa officers for student, work, and residence visas',
      'Avoiding "Lump Sum Deposit" red flags on 6-month bank statement audits',
      'Structuring legally binding Gift Deed Affidavits and tax clearance certificates',
      'Demonstrating strong ties to home country to satisfy non-immigrant intent rules'
    ],
    chapters: [
      { 
        time: '0:00', 
        title: 'Visa Officer Psychology: What Consular Officers Look For', 
        summary: 'Understanding credibility, intent, and financial authenticity evaluation.',
        scriptSnippet: 'Consular officers spend 2 to 3 minutes reviewing each applicant file. They look for consistent financial history, clear career logic, and strong ties to your home country.'
      },
      { 
        time: '3:10', 
        title: 'Proof of Funds Seasoning & Avoiding Lump Sum Rejections', 
        summary: 'Why sudden large bank deposits lead to immediate visa refusals.',
        scriptSnippet: 'Never deposit a large sudden lump sum into your bank account right before a visa interview. Unseasoned deposits are flagged as borrowed funds and result in immediate refusal.'
      },
      { 
        time: '6:30', 
        title: 'Gift Deed Affidavits & Sponsor Relationship Proof', 
        summary: 'Drafting notarized financial sponsorship letters and tax returns.',
        scriptSnippet: 'If family members sponsor your relocation, provide a notarized Gift Deed Affidavit along with 2 years of tax returns proving source of income.'
      },
      { 
        time: '10:15', 
        title: 'Mock Interview Simulation: Top 10 Consular Questions', 
        summary: 'Roleplay practice for "Why this country?" and "Who is paying for your trip?".',
        scriptSnippet: 'Answer consular questions directly in 2 to 3 concise sentences. Be confident, precise about your host institution or employer, and maintain eye contact.'
      },
      { 
        time: '13:30', 
        title: 'Biometrics Appointment & Document Binder Organization', 
        summary: 'Physical folder tab layout for embassy interview submission day.',
        scriptSnippet: 'Organize your application binder with tabbed sections for passports, admission or offer letters, financial statements, and civil certificates.'
      }
    ],
    quizQuestions: [
      {
        question: 'Why do consular officers flag sudden large deposits ("lump sums") made shortly before submitting a visa application?',
        options: [
          'Because large deposits increase bank transaction fees',
          'Because sudden deposits suggest borrowed funds that do not genuinely belong to the applicant',
          'Because banks do not allow international transfers',
          'Because visa fees must be paid in cash'
        ],
        correctIndex: 1,
        explanation: 'Consular officers view unseasoned lump sum deposits as unverified or temporary loans intended solely to trick the embassy.'
      }
    ],
    downloadableResources: [
      { name: 'Notarized_Gift_Deed_Affidavit_Template_2026.docx', type: 'Word Document', size: '120 KB' },
      { name: 'Embassy_Consular_Interview_Top_25_Questions.pdf', type: 'PDF Document', size: '920 KB' }
    ]
  },
  {
    id: 'escrow-legal-sponsorship',
    title: 'Escrow-Protected Legal Counsel & Visa-Sponsoring Employer Applications',
    category: 'Legal Escrow & Job Sponsorship',
    country: 'Global / Multi-Country',
    flag: '🛡️',
    duration: '8 min video • Legal & Career Masterclass',
    level: 'Intermediate',
    thumbnailUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&auto=format&fit=crop&q=80',
    description: 'Learn how to safely retain certified immigration lawyers using milestone-based escrow contracts and apply to accredited employers offering H-1B, Skilled Worker, and EU Blue Card sponsorship through EOR partners.',
    narrationScript: 'Welcome to the Reloka legal escrow and employer sponsorship masterclass. Never pay full attorney retainers upfront without milestone protection. Inside Reloka, your funds remain locked in bank-grade escrow vaults until verified legal milestones are completed.',
    keyTakeaways: [
      'How milestone-based escrow holds legal fees safely until deliverables are verified',
      'Applying to verified sponsoring employers with EOR partners (Remote.com / Deel)',
      'Checking bar association credentials for immigration attorneys in US, UK, CA, and EU',
      'Filing fee transparency and resolving deliverable disputes with zero loss'
    ],
    chapters: [
      { 
        time: '0:00', 
        title: 'Understanding Milestone-Based Escrow Protection', 
        summary: 'Why paying upfront attorney retainers without escrow leads to fraud risk.',
        scriptSnippet: 'Paying legal fees upfront without escrow creates risk. With Reloka legal escrow, funds are held in secure vaults and released only after milestone approval.'
      },
      { 
        time: '2:10', 
        title: 'Verifying Lawyer Accreditation & Bar Association License', 
        summary: 'Cross-checking ICCRC, Law Society, or Rechtsanwaltskammer licenses.',
        scriptSnippet: 'Always verify your attorney license against provincial law societies, ICCRC CICC registers, or state bar association databases before signing contracts.'
      },
      { 
        time: '4:30', 
        title: 'Applying via Reloka Sponsoring Engine', 
        summary: 'Direct application routing to employers offering visa sponsorship.',
        scriptSnippet: 'Submit job applications directly to accredited employers and EOR partners offering H-1B, UK Skilled Worker, or EU Blue Card visa sponsorship.'
      },
      { 
        time: '6:45', 
        title: 'Milestone Releases & Dispute Escalation Workflow', 
        summary: 'Step-by-step approval and dispute resolution inside Reloka Escrow.',
        scriptSnippet: 'Review filing receipts and case drafts inside your dashboard. Once verified, approve milestone payouts with a single click.'
      }
    ],
    quizQuestions: [
      {
        question: 'When are funds released to an immigration lawyer in a milestone-based escrow contract?',
        options: [
          'Immediately when the contract is signed',
          'Only after the user reviews and approves the verified deliverable for each milestone',
          '30 days after the visa is approved',
          'Directly to the government embassy'
        ],
        correctIndex: 1,
        explanation: 'In Reloka Escrow, funds remain locked in bank-grade vaults until the user confirms completed deliverable milestones.'
      }
    ],
    downloadableResources: [
      { name: 'Legal_Escrow_Milestone_Contract_Template.pdf', type: 'PDF Document', size: '1.2 MB' },
      { name: 'Sponsoring_Employer_Relocation_Checklist.pdf', type: 'PDF Document', size: '680 KB' }
    ]
  }
];

export const TutorialsSection: React.FC = () => {
  const [activeTutorialId, setActiveTutorialId] = useState<string>(TUTORIAL_DATA[0].id);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [currentChapterIdx, setCurrentChapterIdx] = useState<number>(0);
  const [playbackSeconds, setPlaybackSeconds] = useState<number>(0);
  const [activeSubtitle, setActiveSubtitle] = useState<string>('');

  const [userQuizAnswers, setUserQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});
  const [completedChapters, setCompletedChapters] = useState<Record<string, boolean>>({});

  const activeTutorial = TUTORIAL_DATA.find(t => t.id === activeTutorialId) || TUTORIAL_DATA[0];

  // Web Audio chime effect for audio feedback
  const playChimeSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15); // A5
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      }
    } catch {
      // Audio context fallback
    }
  };

  // Speech synthesis controller
  const speakNarration = (text: string, rate = 1.0) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (isMuted) return;

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = rate;
      utterance.pitch = 1.0;
      
      const voices = window.speechSynthesis.getVoices();
      const englishVoice = voices.find(v => 
        v.lang.startsWith('en') && (
          v.name.includes('Natural') || 
          v.name.includes('Google') || 
          v.name.includes('Samantha') || 
          v.name.includes('Daniel') || 
          v.name.includes('Alex')
        )
      ) || voices.find(v => v.lang.startsWith('en'));

      if (englishVoice) {
        utterance.voice = englishVoice;
      }

      utterance.onstart = () => {
        setActiveSubtitle(text);
      };

      window.speechSynthesis.speak(utterance);
    }
  };

  // Handle Play/Pause Video & Voice
  const handleTogglePlay = (forceState?: boolean) => {
    const nextState = forceState !== undefined ? forceState : !isPlayingVideo;
    setIsPlayingVideo(nextState);

    if (nextState) {
      playChimeSound();
      const scriptToSpeak = activeTutorial.chapters[currentChapterIdx]?.scriptSnippet || activeTutorial.narrationScript || activeTutorial.description;
      setActiveSubtitle(scriptToSpeak);
      speakNarration(scriptToSpeak, speechRate);
    } else {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
  };

  // Jump to specific chapter and speak its script
  const handleSelectChapter = (idx: number) => {
    setCurrentChapterIdx(idx);
    const chapter = activeTutorial.chapters[idx];
    const script = chapter.scriptSnippet || chapter.summary;
    setActiveSubtitle(script);

    if (isPlayingVideo) {
      playChimeSound();
      speakNarration(script, speechRate);
    }
  };

  // Playback timer
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isPlayingVideo) {
      interval = setInterval(() => {
        setPlaybackSeconds(prev => prev + 1);
      }, 1000);
    } else {
      setPlaybackSeconds(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlayingVideo]);

  // Clean up speech on unmount or tutorial change
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [activeTutorialId]);

  const handleSelectOption = (questionIndex: number, optionIndex: number) => {
    setUserQuizAnswers(prev => ({
      ...prev,
      [`${activeTutorial.id}_q${questionIndex}`]: optionIndex
    }));
  };

  const handleSubmitQuiz = (questionIndex: number) => {
    setQuizSubmitted(prev => ({
      ...prev,
      [`${activeTutorial.id}_q${questionIndex}`]: true
    }));
  };

  const toggleChapterComplete = (chapterIdx: number) => {
    const key = `${activeTutorial.id}_ch${chapterIdx}`;
    setCompletedChapters(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const formatSeconds = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8 py-6">
      {/* Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-extrabold uppercase tracking-wider">
              <Tv className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Interactive Migration Video Tutorials & Masterclasses</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Step-by-Step Migration Video Guides & Quizzes
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
              Curated, high-impact video tutorials covering Express Entry points optimization, Chancenkarte blocked account setup, embassy consular interview prep, and escrow-protected legal contracts.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1 text-xs shrink-0">
            <p className="text-[10px] uppercase font-extrabold text-slate-400">Tutorial Academy</p>
            <p className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center space-x-1 text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>4 Interactive Video Modules Active</span>
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Includes Quizzes & Downloadable Checklists</p>
          </div>
        </div>
      </div>

      {/* Tutorial Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TUTORIAL_DATA.map((tut, index) => {
          const selected = tut.id === activeTutorial.id;
          return (
            <div
              key={tut.id}
              onClick={() => {
                setActiveTutorialId(tut.id);
                setIsPlayingVideo(false);
              }}
              className={`cursor-pointer rounded-2xl border p-4 transition-all flex flex-col justify-between space-y-3 ${
                selected
                  ? 'bg-blue-50/80 dark:bg-blue-950/50 border-blue-600 ring-2 ring-blue-600/30 shadow-md'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-mono">
                    Tutorial #{index + 1}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                    <span>{tut.flag}</span>
                    <span>{tut.country}</span>
                  </span>
                </div>

                <h4 className="font-bold text-slate-900 dark:text-white text-xs leading-snug line-clamp-2">
                  {tut.title}
                </h4>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium flex items-center space-x-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>{tut.duration}</span>
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-bold text-blue-600 dark:text-blue-400">
                <span>{selected ? 'Active Module' : 'Watch & Learn'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Active Tutorial Display Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Video Player & Chapters */}
        <div className="lg:col-span-8 space-y-6">
          {/* Simulated Video Player */}
          <div className="bg-slate-900 dark:bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-xl relative group">
            <div className="relative aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
              <img
                src={activeTutorial.thumbnailUrl}
                alt={activeTutorial.title}
                className={`w-full h-full object-cover transition-all duration-500 ${isPlayingVideo ? 'opacity-30 blur-xs' : 'opacity-80 group-hover:scale-105'}`}
              />

              {!isPlayingVideo ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/60 p-6 text-center space-y-4">
                  <button
                    onClick={() => handleTogglePlay(true)}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95 cursor-pointer border-4 border-white/20 group/play"
                  >
                    <Play className="w-8 h-8 sm:w-10 sm:h-10 ml-1 fill-white group-hover/play:scale-110 transition-transform" />
                  </button>
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-300 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/50">
                      {activeTutorial.category}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-white mt-2 max-w-lg">
                      {activeTutorial.title}
                    </h3>
                    <p className="text-xs text-slate-300 font-medium mt-1 flex items-center justify-center space-x-1.5">
                      <Mic className="w-3.5 h-3.5 text-blue-400" />
                      <span>Click to play video & listen to voice narration</span>
                    </p>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex flex-col justify-between p-6 bg-slate-950/85 text-white">
                  {/* Top Bar */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                      <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider flex items-center space-x-1">
                        <Radio className="w-3.5 h-3.5 animate-pulse" />
                        <span>AUDIO STREAM ACTIVE</span>
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      {/* Audio Wave Visualizer */}
                      <div className="flex items-end space-x-1 h-5 px-3 py-1 rounded-lg bg-blue-950/80 border border-blue-800/60">
                        <span className="w-1 bg-blue-400 h-3 animate-pulse" />
                        <span className="w-1 bg-blue-400 h-5 animate-pulse delay-75" />
                        <span className="w-1 bg-blue-400 h-2 animate-pulse delay-150" />
                        <span className="w-1 bg-blue-400 h-4 animate-pulse delay-100" />
                      </div>

                      <button
                        onClick={() => handleTogglePlay(false)}
                        className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer transition-colors"
                      >
                        Pause Stream
                      </button>
                    </div>
                  </div>

                  {/* Subtitle / Closed Caption Overlay Box */}
                  <div className="my-auto max-w-xl mx-auto text-center space-y-3">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-600/30 border border-blue-500/40 text-blue-200 text-[10px] font-mono font-bold uppercase tracking-wider">
                      <Mic className="w-3 h-3 text-blue-400 animate-pulse" />
                      <span>Voice Narration • Chapter #{currentChapterIdx + 1}</span>
                    </div>

                    <div className="bg-slate-900/90 border border-slate-700/80 p-4 rounded-2xl shadow-2xl backdrop-blur-md">
                      <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                        "{activeSubtitle || activeTutorial.narrationScript}"
                      </p>
                    </div>
                  </div>

                  {/* Bottom Timeline Controls */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-semibold text-slate-300">
                      <span>Chapter: <strong className="text-blue-400">{activeTutorial.chapters[currentChapterIdx]?.title}</strong></span>
                      <span className="font-mono text-xs text-blue-300">{formatSeconds(playbackSeconds)}</span>
                    </div>

                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-blue-500 h-full transition-all duration-300" 
                        style={{ width: `${Math.min(100, ((playbackSeconds + currentChapterIdx * 30) / 120) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Video Controls & Audio Sound Bar */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
              <div className="flex items-center space-x-3">
                <span className="text-base">{activeTutorial.flag}</span>
                <span className="font-bold text-white">{activeTutorial.country} Pathway Guide</span>
                <span className="text-slate-500">•</span>
                <span className="font-mono text-blue-400">{activeTutorial.level} Level</span>
              </div>

              <div className="flex items-center space-x-3">
                {/* Voice Speed Toggle */}
                <div className="flex items-center space-x-1 bg-slate-900 border border-slate-800 rounded-lg p-1 text-[11px] font-mono">
                  {[1.0, 1.25, 1.5].map(rate => (
                    <button
                      key={rate}
                      onClick={() => {
                        setSpeechRate(rate);
                        if (isPlayingVideo) {
                          speakNarration(activeSubtitle || activeTutorial.narrationScript, rate);
                        }
                      }}
                      className={`px-2 py-0.5 rounded font-bold cursor-pointer transition-colors ${
                        speechRate === rate ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>

                {/* Mute / Unmute Button */}
                <button
                  onClick={() => {
                    const nextMuted = !isMuted;
                    setIsMuted(nextMuted);
                    if (nextMuted) {
                      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                        window.speechSynthesis.cancel();
                      }
                    } else if (isPlayingVideo) {
                      speakNarration(activeSubtitle || activeTutorial.narrationScript, speechRate);
                    }
                  }}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
                  title={isMuted ? 'Unmute Narration' : 'Mute Narration'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-blue-400" />}
                </button>

                {/* Play / Pause Primary Button */}
                <button 
                  onClick={() => handleTogglePlay()}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm active:scale-95"
                >
                  {isPlayingVideo ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-white" />
                      <span>Pause Narration</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>Play & Speak</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Tutorial Overview & Key Takeaways */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Tutorial Overview & Strategy</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{activeTutorial.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed mt-2">
                {activeTutorial.description}
              </p>
            </div>

            {/* Key Takeaways */}
            <div className="bg-slate-50 dark:bg-slate-800/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">Core Takeaways & Rules</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeTutorial.keyTakeaways.map((takeaway, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-800 dark:text-slate-200 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Chapter Breakdown */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Video Chapters (Click to Play Voice Narration)
                </h4>
                <span className="text-[11px] font-mono font-bold text-blue-600 dark:text-blue-400">
                  {activeTutorial.chapters.length} Timed Chapters
                </span>
              </div>

              <div className="space-y-2">
                {activeTutorial.chapters.map((ch, idx) => {
                  const key = `${activeTutorial.id}_ch${idx}`;
                  const isDone = !!completedChapters[key];
                  const isCurrent = currentChapterIdx === idx;
                  return (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between space-x-3 ${
                        isCurrent && isPlayingVideo
                          ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 shadow-sm'
                          : 'bg-slate-50/70 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/80 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <button
                          onClick={() => toggleChapterComplete(idx)}
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                            isDone 
                              ? 'bg-emerald-600 border-emerald-600 text-white' 
                              : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900'
                          }`}
                        >
                          {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </button>

                        <div 
                          onClick={() => {
                            handleSelectChapter(idx);
                            if (!isPlayingVideo) handleTogglePlay(true);
                          }}
                          className="min-w-0 cursor-pointer"
                        >
                          <div className="flex items-center space-x-2 text-xs">
                            <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{ch.time}</span>
                            <span className={`font-bold truncate ${isDone ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                              {ch.title}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate">
                            {ch.summary}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          handleSelectChapter(idx);
                          if (!isPlayingVideo) handleTogglePlay(true);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center space-x-1 cursor-pointer ${
                          isCurrent && isPlayingVideo
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>{isCurrent && isPlayingVideo ? 'Speaking' : 'Play'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Quiz & Downloadable Resources */}
        <div className="lg:col-span-4 space-y-6">
          {/* Interactive Knowledge Quiz */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-5 shadow-sm">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <HelpCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">Interactive Knowledge Check</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Test your mastery of this tutorial</p>
              </div>
            </div>

            {activeTutorial.quizQuestions.map((q, qIdx) => {
              const answerKey = `${activeTutorial.id}_q${qIdx}`;
              const selectedOpt = userQuizAnswers[answerKey];
              const isSubmitted = !!quizSubmitted[answerKey];
              const isCorrect = selectedOpt === q.correctIndex;

              return (
                <div key={qIdx} className="space-y-3 bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <p className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                    Q{qIdx + 1}: {q.question}
                  </p>

                  <div className="space-y-1.5">
                    {q.options.map((opt, oIdx) => {
                      const isOptionSelected = selectedOpt === oIdx;
                      let optionStyle = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-slate-300';
                      
                      if (isSubmitted) {
                        if (oIdx === q.correctIndex) {
                          optionStyle = 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-500 text-emerald-800 dark:text-emerald-300 font-bold';
                        } else if (isOptionSelected && !isCorrect) {
                          optionStyle = 'bg-rose-50 dark:bg-rose-950/80 border-rose-500 text-rose-800 dark:text-rose-300';
                        }
                      } else if (isOptionSelected) {
                        optionStyle = 'bg-blue-50 dark:bg-blue-950/80 border-blue-600 text-blue-900 dark:text-blue-200 font-bold';
                      }

                      return (
                        <button
                          key={oIdx}
                          disabled={isSubmitted}
                          onClick={() => handleSelectOption(qIdx, oIdx)}
                          className={`w-full text-left p-2.5 rounded-xl text-xs transition-all border font-medium cursor-pointer ${optionStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {!isSubmitted ? (
                    <button
                      disabled={selectedOpt === undefined}
                      onClick={() => handleSubmitQuiz(qIdx)}
                      className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-2xs"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <div className={`p-3 rounded-xl text-xs space-y-1 ${isCorrect ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-200' : 'bg-amber-50 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200'}`}>
                      <p className="font-bold flex items-center space-x-1">
                        {isCorrect ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <HelpCircle className="w-4 h-4 text-amber-600" />}
                        <span>{isCorrect ? 'Correct Answer!' : 'Review Rule:'}</span>
                      </p>
                      <p className="text-[11px] leading-relaxed">{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Downloadable Official Resources & Checklists */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <Download className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">Downloadable Official Guides</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">PDF worksheets & legal templates</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {activeTutorial.downloadableResources.map((res, idx) => (
                <div key={idx} className="bg-slate-50 dark:bg-slate-800/80 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
                  <div className="flex items-center space-x-3 overflow-hidden">
                    <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
                    <div className="truncate">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{res.name}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{res.type} • {res.size}</p>
                    </div>
                  </div>

                  <a
                    href={`#download_${idx}`}
                    onClick={(e) => {
                      e.preventDefault();
                      alert(`Downloading official resource: ${res.name}`);
                    }}
                    className="p-2 rounded-xl bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-blue-600 dark:text-blue-300 border border-slate-200 dark:border-slate-600 transition-colors shrink-0 cursor-pointer"
                    title="Download File"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
