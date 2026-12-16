import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  CheckCircle2,
  Clock,
  BookOpen,
  FileText,
  HelpCircle,
  Download,
  Check,
  ChevronRight,
  Volume2,
  VolumeX,
  Mic,
  AlertTriangle
} from 'lucide-react';
import { STANDARD_DISCLAIMER } from '../utils/immigrationRulesEngine';
import guideCanadaImg from '../assets/images/guide_canada_steps_1796757026541.webp';
import guideGermanyImg from '../assets/images/guide_germany_steps_1796757025306.webp';
import guideDocsImg from '../assets/images/guide_documents_prep_1796757026563.webp';
import guideWorkImg from '../assets/images/guide_work_abroad_1796757027106.webp';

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
    content: string;
  }[];
}

const TUTORIAL_DATA: TutorialGuide[] = [
  {
    id: 'express-entry-crs',
    title: 'Canada Express Entry: 67 Points & CRS Score Explained',
    category: 'Points & Savings Guide',
    country: 'Canada',
    flag: '🇨🇦',
    duration: '12 min guide',
    level: 'Intermediate',
    thumbnailUrl: guideCanadaImg,
    description:
      'Learn the difference between the two Canada Express Entry scores: first passing the 67/100 Federal Skilled Worker grid, and then getting ranked in the Express Entry pool out of 1,270 CRS points (under 3 Nov 2026 rules). Also check the $15,263 CAD money requirement.',
    narrationScript:
      'To use Canada Express Entry as a Federal Skilled Worker, you first need at least 67 out of 100 points on the selection grid, at least 1 year of skilled work experience, CLB 7 language scores, and $15,263 Canadian dollars in savings for one person. After entering the pool, your separate CRS score out of 1,270 decides whether you receive an invitation.',
    keyTakeaways: [
      'Two separate scores: 67/100 to qualify, then CRS (pool ranking score) out of 1,270 to get invited',
      '1-person savings minimum is $15,263 CAD (confirmed on canada.ca)',
      'Higher IELTS/TEF scores (CLB 9+) add major bonus points in CRS',
      'From 3 November 2026, no LMIA is needed (and LMIA adds 0 extra points); qualifying high-wage job offers (1.3x, 1.5x, or 2x median wage) can earn 50, 70, or 100 points under Labour Market Integration'
    ],
    chapters: [
      {
        time: '0:00',
        title: 'Step 1: Pass the 67/100 Federal Skilled Worker Grid',
        summary: 'Why the 67-point pass mark comes before your CRS ranking score.',
        scriptSnippet:
          'First, check whether you score 67 out of 100 on the six selection factors: language, education, work experience, age, arranged job offer, and adaptability.'
      },
      {
        time: '3:00',
        title: 'Step 2: Understand Your CRS Score (Out of 1,270)',
        summary: 'How age, Master’s degrees, CLB 9 scores, and Labour Market Integration raise your CRS rank.',
        scriptSnippet:
          'Your CRS score ranks you against everyone else in the Express Entry pool out of 1,270. Reaching CLB 9 in English, adding French, or qualifying under Labour Market Integration boosts your points.'
      },
      {
        time: '6:00',
        title: 'Step 3: Education Check (ECA) & Job Classification',
        summary: 'Getting your foreign degree checked by an approved group like WES.',
        scriptSnippet:
          'Before you submit an Express Entry profile, an approved group such as WES must confirm what your degree equals in Canada.'
      },
      {
        time: '9:00',
        title: 'Step 4: Money You Need to Show ($15,263 CAD)',
        summary: 'Showing clear bank savings for yourself and any family members.',
        scriptSnippet:
          'A single applicant needs at least $15,263 Canadian dollars in savings unless they hold a valid job offer and work permit.'
      }
    ],
    quizQuestions: [
      {
        question: 'What is the minimum pass mark on the Canada Federal Skilled Worker (FSW) selection grid?',
        options: ['50 out of 100', '67 out of 100', '450 out of 1,270', '700 out of 1,270'],
        correctIndex: 1,
        explanation: 'You must score at least 67 out of 100 points on the FSW selection grid first, separate from your CRS score out of 1,270.'
      },
      {
        question: 'How much money must 1 single person show for Canada Express Entry (FSW)?',
        options: ['$5,000 CAD', '$10,000 CAD', '$15,263 CAD', '$30,000 CAD'],
        correctIndex: 2,
        explanation: 'The IRCC (canada.ca) minimum for 1 person is $15,263 CAD.'
      }
    ],
    downloadableResources: [
      {
        name: 'Canada_Express_Entry_Checklist.txt',
        type: 'Plain Text Checklist',
        content:
          'CANADA EXPRESS ENTRY SIMPLE CHECKLIST\nSource: https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html\n\n1. Pass FSW 100-point grid: 67/100 minimum.\n2. Language test: At least CLB 7 in all 4 skills (IELTS 6.0 each).\n3. Education Credential Assessment (ECA), e.g., WES.\n4. Work history: At least 1 continuous year of skilled full-time work.\n5. Savings for 1 person: $15,263 CAD.\n6. Check your separate CRS score out of 1,270 for recent draw rounds.\n'
      }
    ]
  },
  {
    id: 'germany-chancenkarte',
    title: 'Germany Opportunity Card & Blocked Account (€13,092 EUR)',
    category: 'Job Seeker Route',
    country: 'Germany',
    flag: '🇩🇪',
    duration: '10 min guide',
    level: 'Beginner',
    thumbnailUrl: guideGermanyImg,
    description:
      'A plain guide to Germany’s Opportunity Card (Chancenkarte), which lets skilled workers spend up to 1 year in Germany looking for a job. Covers the 6-point grid and the €13,092 EUR blocked bank account.',
    narrationScript:
      'Germany’s Opportunity Card lets skilled workers enter Germany for up to 12 months to look for work. You need a degree or 2-year trade certificate, English B2 or German A1, at least 6 points on the grid (or full German degree recognition), and €13,092 EUR in a blocked bank account, which equals €1,091 EUR per month.',
    keyTakeaways: [
      'No job offer needed before applying (1 year to look for work)',
      'Need 6 out of 14 points (or full degree recognition in Germany)',
      'Blocked account requirement is €13,092 EUR (€1,091/month)',
      'Visa fee is €75 EUR at the German embassy'
    ],
    chapters: [
      {
        time: '0:00',
        title: 'Who Can Apply for the Opportunity Card',
        summary: 'Basic degree, training, and language requirements from make-it-in-germany.com.',
        scriptSnippet:
          'You need either a university degree or at least two years of vocational training recognized in your home country, plus German A1 or English B2.'
      },
      {
        time: '3:00',
        title: 'How the 6-Point Grid Works',
        summary: 'Points for partial degree recognition, work years, age under 35, and language.',
        scriptSnippet:
          'If your degree is fully recognized in Germany, you qualify automatically. Otherwise, you need at least 6 points out of 14.'
      },
      {
        time: '6:00',
        title: 'Opening a Blocked Account (€13,092 EUR)',
        summary: 'Why Germany requires €1,091 EUR per month locked for 12 months.',
        scriptSnippet:
          'Before your visa is stamped, you must place €13,092 Euros into an approved blocked account that pays out €1,091 Euros per month while you look for work.'
      }
    ],
    quizQuestions: [
      {
        question: 'How much money must be placed in a German blocked account for 12 months on the Opportunity Card?',
        options: ['€8,500 EUR', '€10,200 EUR', '€13,092 EUR (€1,091/mo)', '€20,000 EUR'],
        correctIndex: 2,
        explanation: 'Germany requires €1,091 EUR per month for 12 months, which totals €13,092 EUR.'
      },
      {
        question: 'How many points are required if your degree is not already fully recognized in Germany?',
        options: ['3 points', '6 points', '10 points', '12 points'],
        correctIndex: 1,
        explanation: 'You need at least 6 points out of 14 on the Opportunity Card grid.'
      }
    ],
    downloadableResources: [
      {
        name: 'Germany_Opportunity_Card_Checklist.txt',
        type: 'Plain Text Checklist',
        content:
          'GERMANY OPPORTUNITY CARD CHECKLIST\nSource: https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card\n\n1. Degree or 2+ years vocational training.\n2. Language proof: English B2 or German A1.\n3. Score 6 out of 14 points (or get full German degree recognition on Anabin/ZAB).\n4. Blocked bank account (Sperrkonto): €13,092 EUR (€1,091 EUR/month).\n5. Health insurance & €75 EUR visa fee.\n'
      }
    ]
  },
  {
    id: 'embassy-interview-proof-of-funds',
    title: 'Visa Interview Tips & Bank Savings Rules',
    category: 'Documents & Interviews',
    country: 'All Countries',
    flag: '🌐',
    duration: '15 min guide',
    level: 'Beginner',
    thumbnailUrl: guideDocsImg,
    description:
      'Simple steps to prepare clear bank statements, explain where your money came from, and answer common visa officer questions honestly and calmly.',
    narrationScript:
      'Visa officers check two main things: whether your money truly belongs to you, and whether your travel story makes sense. Keep your savings steady in your bank account for several months before applying, avoid unexplained last-minute cash deposits, and answer interview questions in two or three clear sentences.',
    keyTakeaways: [
      'Avoid unexplained sudden large deposits right before applying',
      'Keep supporting proof if family members give you money (gift letter & bank proof)',
      'Answer interview questions clearly and directly in 2-3 sentences',
      'Never submit fake bank statements or altered letters'
    ],
    chapters: [
      {
        time: '0:00',
        title: 'Why Visa Officers Check Bank History',
        summary: 'Understanding why steady balances matter more than one-day balances.',
        scriptSnippet:
          'Officers look back 3 to 6 months on your bank statement to confirm your savings are genuinely yours and not temporarily borrowed.'
      },
      {
        time: '5:00',
        title: 'Common Visa Interview Questions',
        summary: 'How to explain your job, degree, savings, and relocation plan simply.',
        scriptSnippet:
          'Be ready to explain why you picked that country, who is paying for your trip, and what exact job or school program you applied for.'
      }
    ],
    quizQuestions: [
      {
        question: 'Why do visa officers often question sudden large cash deposits made right before you apply?',
        options: [
          'Because banks charge extra fees',
          'Because it can look like borrowed money that does not really belong to you',
          'Because embassies only accept cash',
          'Because older accounts are not allowed'
        ],
        correctIndex: 1,
        explanation: 'Unexplained large deposits right before applying make officers worry the money was temporarily borrowed just for the visa check.'
      }
    ],
    downloadableResources: [
      {
        name: 'Visa_Interview_And_Savings_Guide.txt',
        type: 'Plain Text Checklist',
        content:
          'BANK SAVINGS & INTERVIEW PREPARATION GUIDE\n\n1. Use official bank statements covering the months required by your target country (for example, 28 days in a row for UK £1,270 GBP, or 6 months for many embassies).\n2. Keep clear receipts or letters for any large legitimate transfer (like property sale, bonus, or parent gift).\n3. Know your exact numbers: visa route name, city, fee, and savings balance.\n4. Always check the official government website before your appointment.\n'
      }
    ]
  },
  {
    id: 'work-sponsorship-basics',
    title: 'How Employer Visa Sponsorship Works (UK, NL, IE, LU, UAE)',
    category: 'Job Offer Routes',
    country: 'Multiple Countries',
    flag: '💼',
    duration: '8 min guide',
    level: 'Beginner',
    thumbnailUrl: guideWorkImg,
    description:
      'Understand which countries require a confirmed job offer first (UK Skilled Worker, Luxembourg EU Blue Card, Netherlands Skilled Migrant, Ireland Critical Skills, UAE Golden Visa) and how to check official salary minimums.',
    narrationScript:
      'Several popular work visas cannot be applied for until an approved employer gives you a real job offer meeting that country’s minimum salary. Examples include the UK Skilled Worker Visa at £41,700 GBP per year, Luxembourg EU Blue Card at €65,652 EUR per year, Ireland Critical Skills at €40,904 EUR per year, and Netherlands Skilled Migrant at €5,942 EUR per month for people aged 30 and over.',
    keyTakeaways: [
      'Job-offer routes require a signed job contract BEFORE applying for the visa',
      'Always verify the employer is on that country’s official approved sponsor list',
      'Check minimum annual or monthly salary on the government site first',
      'Never pay a fee to buy a fake job offer'
    ],
    chapters: [
      {
        time: '0:00',
        title: 'Which Routes Require a Job Offer First',
        summary: 'UK, Luxembourg, Netherlands Skilled Migrant, Ireland CSEP, and UAE Golden Visa.',
        scriptSnippet:
          'Unlike Canada Express Entry or Germany’s Opportunity Card, these work visas require an employer to sponsor you first.'
      },
      {
        time: '4:00',
        title: 'Checking Minimum Salary Rules',
        summary: 'Why even with a job offer, the pay must meet the government minimum.',
        scriptSnippet:
          'Check the official government website for the exact salary minimum for your age and occupation before accepting an offer.'
      }
    ],
    quizQuestions: [
      {
        question: 'Can you get a UK Skilled Worker Visa or Netherlands Highly Skilled Migrant visa without a job offer?',
        options: [
          'Yes, if you have high IELTS scores',
          'No, both require a confirmed job offer from an approved sponsor first',
          'Yes, if you show extra savings',
          'Only if you are under 25'
        ],
        correctIndex: 1,
        explanation: 'Both the UK Skilled Worker Visa and Netherlands Highly Skilled Migrant route strictly require an approved employer job offer first.'
      }
    ],
    downloadableResources: [
      {
        name: 'Job_Offer_Visas_Comparison.txt',
        type: 'Plain Text Checklist',
        content:
          'JOB OFFER WORK VISAS COMPARISON\n\n- United Kingdom Skilled Worker (gov.uk): Job offer + £41,700 GBP/yr minimum (or going rate).\n- Luxembourg EU Blue Card (guichet.public.lu): Work contract + €65,652 EUR/yr minimum.\n- Netherlands Highly Skilled Migrant (ind.nl): Approved sponsor + €5,942 EUR/mo (age 30+) or €4,357 EUR/mo (under 30).\n- Ireland Critical Skills (enterprise.gov.ie): 2-yr job offer + €40,904 EUR/yr (with matching degree).\n- UAE Golden Visa (icp.gov.ae): UAE job contract + AED 30,000/mo + Bachelor’s degree.\n'
      }
    ]
  }
];

export const TutorialsSection: React.FC = () => {
  const [activeTutorialId, setActiveTutorialId] = useState<string>(TUTORIAL_DATA[0].id);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentChapterIdx, setCurrentChapterIdx] = useState<number>(0);
  const [activeSubtitle, setActiveSubtitle] = useState<string>('');
  const [userQuizAnswers, setUserQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});
  const [completedChapters, setCompletedChapters] = useState<Record<string, boolean>>({});
  const [downloadNotice, setDownloadNotice] = useState<string>('');

  const activeTutorial = TUTORIAL_DATA.find((t) => t.id === activeTutorialId) || TUTORIAL_DATA[0];

  const speakNarration = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (isMuted) return;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.onstart = () => setActiveSubtitle(text);
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleTogglePlay = (forceState?: boolean) => {
    const nextState = forceState !== undefined ? forceState : !isPlayingAudio;
    setIsPlayingAudio(nextState);

    if (nextState) {
      const script =
        activeTutorial.chapters[currentChapterIdx]?.scriptSnippet ||
        activeTutorial.narrationScript;
      setActiveSubtitle(script);
      speakNarration(script);
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleSelectChapter = (idx: number) => {
    setCurrentChapterIdx(idx);
    const ch = activeTutorial.chapters[idx];
    const script = ch.scriptSnippet || ch.summary;
    setActiveSubtitle(script);
    if (isPlayingAudio) {
      speakNarration(script);
    }
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [activeTutorialId]);

  const handleDownloadGuide = (res: { name: string; content: string }) => {
    const blob = new Blob([res.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = res.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloadNotice(`Saved ${res.name} to your device.`);
    setTimeout(() => setDownloadNotice(''), 3500);
  };

  return (
    <div className="space-y-6 py-4">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-bold">
              <BookOpen className="w-4 h-4" />
              <span>Simple Reading & Audio Guides</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Step-by-Step Immigration Guides & Quizzes
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Short lessons explaining points, savings rules, job offers, and visa interviews in everyday words.
            </p>
          </div>
        </div>
      </div>

      {/* Guide Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TUTORIAL_DATA.map((tut, index) => {
          const selected = tut.id === activeTutorial.id;
          return (
            <button
              type="button"
              key={tut.id}
              onClick={() => {
                setActiveTutorialId(tut.id);
                setCurrentChapterIdx(0);
                setIsPlayingAudio(false);
              }}
              className={`text-left cursor-pointer rounded-2xl border p-4 transition-all flex flex-col justify-between gap-3 ${
                selected
                  ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-600 ring-2 ring-blue-600/20 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                    Guide {index + 1}
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">
                    {tut.flag} {tut.country}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-snug">
                  {tut.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{tut.duration}</span>
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
                <span>{selected ? 'Open Now' : 'Read Guide'}</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Guide Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          {/* Audio Guide Header Card */}
          <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-lg">
            <div className="relative aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
              <img
                src={activeTutorial.thumbnailUrl}
                alt={activeTutorial.title}
                loading="lazy"
                decoding="async"
                className={`w-full h-full object-cover ${isPlayingAudio ? 'opacity-25' : 'opacity-60'}`}
              />
              {!isPlayingAudio ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/60 p-6 text-center space-y-3">
                  <button
                    type="button"
                    onClick={() => handleTogglePlay(true)}
                    className="w-16 h-16 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-xl cursor-pointer border-2 border-white/30"
                    aria-label="Listen to guide"
                  >
                    <Play className="w-7 h-7 ml-1 fill-white" />
                  </button>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-white max-w-lg">
                      {activeTutorial.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 mt-1 flex items-center justify-center gap-1.5">
                      <Mic className="w-4 h-4 text-blue-300" />
                      <span>Tap play to listen to this guide out loud</span>
                    </p>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6 bg-slate-950/85 text-white">
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-xs font-bold text-blue-300">
                      Audio Guide Playing • Part {currentChapterIdx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleTogglePlay(false)}
                      className="min-h-[44px] px-4 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
                    >
                      Pause
                    </button>
                  </div>
                  <div className="my-auto max-w-xl mx-auto text-center">
                    <div className="bg-slate-900/90 border border-slate-700 p-4 rounded-2xl">
                      <p className="text-sm sm:text-base font-medium text-white leading-relaxed">
                        "{activeSubtitle || activeTutorial.narrationScript}"
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-slate-300">
                    Current part: <strong>{activeTutorial.chapters[currentChapterIdx]?.title}</strong>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <span>{activeTutorial.flag}</span>
                <span className="font-bold text-white">{activeTutorial.country}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const nextMuted = !isMuted;
                    setIsMuted(nextMuted);
                    if (nextMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                      window.speechSynthesis.cancel();
                    }
                  }}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 cursor-pointer"
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-blue-400" />}
                </button>

                <button
                  type="button"
                  onClick={() => handleTogglePlay()}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  {isPlayingAudio ? (
                    <>
                      <Pause className="w-4 h-4 fill-white" />
                      <span>Pause Audio</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-white" />
                      <span>Listen Out Loud</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Written Guide & Parts */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 space-y-6 shadow-sm">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{activeTutorial.title}</h3>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
                {activeTutorial.description}
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/80 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Key Points to Remember
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeTutorial.keyTakeaways.map((takeaway, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-800 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Parts of This Guide
              </h4>
              <div className="space-y-2.5">
                {activeTutorial.chapters.map((ch, idx) => {
                  const key = `${activeTutorial.id}_ch${idx}`;
                  const isDone = !!completedChapters[key];
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl border bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={() =>
                            setCompletedChapters((prev) => ({ ...prev, [key]: !prev[key] }))
                          }
                          aria-label={isDone ? 'Mark part unfinished' : 'Mark part done'}
                          className={`min-w-[28px] min-h-[28px] rounded-md border flex items-center justify-center shrink-0 mt-0.5 cursor-pointer ${
                            isDone
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900'
                          }`}
                        >
                          {isDone && <Check className="w-4 h-4" />}
                        </button>
                        <div className="min-w-0">
                          <p className={`text-base font-bold ${isDone ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                            {ch.title}
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                            {ch.summary}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          handleSelectChapter(idx);
                          if (!isPlayingAudio) handleTogglePlay(true);
                        }}
                        className="min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-sm font-bold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Listen</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Quiz & Simple Checklists */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-5 shadow-sm">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <HelpCircle className="w-5 h-5 text-blue-600" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">Quick Check</h4>
                <p className="text-xs text-slate-500">Test what you just read</p>
              </div>
            </div>

            {activeTutorial.quizQuestions.map((q, qIdx) => {
              const answerKey = `${activeTutorial.id}_q${qIdx}`;
              const selectedOpt = userQuizAnswers[answerKey];
              const isSubmitted = !!quizSubmitted[answerKey];
              const isCorrect = selectedOpt === q.correctIndex;

              return (
                <div
                  key={qIdx}
                  className="space-y-3 bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    Q{qIdx + 1}: {q.question}
                  </p>

                  <div className="space-y-2">
                    {q.options.map((opt, oIdx) => {
                      const isOptionSelected = selectedOpt === oIdx;
                      let optionStyle =
                        'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200';

                      if (isSubmitted) {
                        if (oIdx === q.correctIndex) {
                          optionStyle =
                            'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                        } else if (isOptionSelected && !isCorrect) {
                          optionStyle =
                            'bg-rose-50 dark:bg-rose-950/80 border-rose-500 text-rose-900 dark:text-rose-200';
                        }
                      } else if (isOptionSelected) {
                        optionStyle =
                          'bg-blue-50 dark:bg-blue-950/80 border-blue-600 text-blue-900 dark:text-blue-200 font-bold';
                      }

                      return (
                        <button
                          type="button"
                          key={oIdx}
                          disabled={isSubmitted}
                          onClick={() =>
                            setUserQuizAnswers((prev) => ({ ...prev, [answerKey]: oIdx }))
                          }
                          className={`min-h-[44px] w-full text-left p-3 rounded-xl text-sm transition-colors border cursor-pointer ${optionStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {!isSubmitted ? (
                    <button
                      type="button"
                      disabled={selectedOpt === undefined}
                      onClick={() =>
                        setQuizSubmitted((prev) => ({ ...prev, [answerKey]: true }))
                      }
                      className="min-h-[44px] w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-bold text-sm cursor-pointer"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <div
                      className={`p-3 rounded-xl text-sm space-y-1 ${
                        isCorrect
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200'
                          : 'bg-amber-50 dark:bg-amber-950 text-amber-900 dark:text-amber-200'
                      }`}
                    >
                      <p className="font-bold">{isCorrect ? 'Correct!' : 'Good try — here is the rule:'}</p>
                      <p>{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Saveable Checklists */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <Download className="w-5 h-5 text-emerald-600" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">
                  Saveable Checklists
                </h4>
                <p className="text-xs text-slate-500">Save a plain-text copy to your phone</p>
              </div>
            </div>

            {downloadNotice && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-medium">
                {downloadNotice}
              </div>
            )}

            <div className="space-y-2.5">
              {activeTutorial.downloadableResources.map((res, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 dark:bg-slate-800/80 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="w-5 h-5 text-blue-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {res.name}
                      </p>
                      <p className="text-xs text-slate-500">{res.type}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDownloadGuide(res)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-700 hover:bg-slate-100 text-blue-600 dark:text-blue-300 border border-slate-200 dark:border-slate-600 shrink-0 cursor-pointer"
                    title="Save checklist"
                    aria-label="Save checklist"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-sm sm:text-base text-amber-950 dark:text-amber-100 leading-relaxed">
          {STANDARD_DISCLAIMER}
        </p>
      </div>
    </div>
  );
};
