import React, { useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Briefcase,
  Home,
  CreditCard,
  Users,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Search,
  Calculator,
  Clock,
  Calendar,
  Share2,
  Check,
  FileText,
  Compass,
  Building2,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Info,
  CheckSquare,
  MessageSquare,
  AlertCircle
} from 'lucide-react';
import { BlogTabKey } from '../types';
import { BLOG_POSTS } from '../data/blogData';
import { STANDARD_DISCLAIMER } from '../utils/immigrationRulesEngine';

interface LuxembourgBlogProps {
  onNavigateTab: (tabId: string) => void;
  onOpenOnboarding: () => void;
}

export const LuxembourgBlog: React.FC<LuxembourgBlogProps> = ({
  onNavigateTab,
  onOpenOnboarding
}) => {
  const [activeSubTab, setActiveSubTab] = useState<BlogTabKey>('upskill');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  // Interactive Tool States
  const [trainingHours, setTrainingHours] = useState<number>(40);
  const [offeredSalary, setOfferedSalary] = useState<number>(66000);
  const [checkedArrivalItems, setCheckedArrivalItems] = useState<Record<string, boolean>>({
    step_commune: true,
    step_transit: true
  });

  const currentPost = BLOG_POSTS.find((p) => p.tabKey === activeSubTab) || BLOG_POSTS[0];

  const subTabNavItems = [
    { key: 'upskill', label: '1. Job Training & Leave', icon: GraduationCap, badge: 'Guichet.lu' },
    { key: 'blue-card', label: '2. EU Blue Card', icon: Briefcase, badge: '€65,652/yr' },
    { key: 'housing', label: '3. Housing & Free Transit', icon: Home, badge: 'Free Transit' },
    { key: 'banking', label: '4. Banking & Taxes', icon: CreditCard, badge: 'Tax Guide' },
    { key: 'family-school', label: '5. Family & Schools', icon: Users, badge: 'State Schools' },
    { key: 'reloka-guide', label: '6. How to Use Reloka', icon: Compass, badge: 'User Guide' }
  ];

  const handleCopyLink = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const toggleChecklistItem = (id: string) => {
    setCheckedArrivalItems((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const toggleFaq = (idx: number) => {
    setExpandedFaqIndex(expandedFaqIndex === idx ? null : idx);
  };

  const filteredPosts =
    searchQuery.trim() === ''
      ? BLOG_POSTS
      : BLOG_POSTS.filter(
          (p) =>
            p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.practicalSteps.some(
              (s) =>
                s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                s.description.toLowerCase().includes(searchQuery.toLowerCase())
            )
        );

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-4 sm:py-6 space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border border-slate-800 text-white p-5 sm:p-8 shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Luxembourg Guides & Reloka Help</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Luxembourg Visa, Arrival & Platform Guide
            </h1>

            <p className="text-slate-200 text-sm sm:text-base font-medium leading-relaxed">
              Simple step-by-step guides on Luxembourg’s EU Blue Card, arrival registration, free public transport, state schools, and how to use Reloka.
            </p>
          </div>

          <div className="w-full md:w-80 space-y-2 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-300 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search these guides..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-slate-300 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <p className="text-xs text-slate-300 px-1">
              6 guides • Official government links included
            </p>
          </div>
        </div>
      </div>

      {/* Sub-Tabs Navigation Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2">
          {subTabNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSubTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setActiveSubTab(item.key as BlogTabKey);
                  setSearchQuery('');
                }}
                className={`min-h-[48px] flex flex-col items-start p-3 rounded-xl text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <div
                    className={`p-1.5 rounded-lg ${
                      isActive ? 'bg-white/20 text-white' : 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
                <span className="text-sm font-bold leading-snug">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search results notice */}
      {searchQuery && (
        <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-sm text-blue-900 dark:text-blue-200">
            <Search className="w-4 h-4 text-blue-600 shrink-0" />
            <span>
              Matching guides for "<strong>{searchQuery}</strong>": {filteredPosts.length}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {filteredPosts.map((fp) => (
              <button
                key={fp.id}
                type="button"
                onClick={() => {
                  setActiveSubTab(fp.tabKey);
                  setSearchQuery('');
                }}
                className="min-h-[44px] px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800 text-xs font-bold text-blue-700 dark:text-blue-300 cursor-pointer"
              >
                Open: {fp.title}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="min-h-[44px] px-3 py-1.5 text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Left Column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
            {/* Meta */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
                  {currentPost.heroBadge}
                </span>
                <span className="text-slate-500 dark:text-slate-400 font-medium">{currentPost.category}</span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-slate-500 dark:text-slate-400">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{currentPost.readTime}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{currentPost.publishDate}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="min-h-[44px] px-2 flex items-center space-x-1 text-slate-600 dark:text-slate-300 hover:text-blue-600 cursor-pointer font-semibold"
                >
                  {copiedLink ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
                  <span>{copiedLink ? 'Copied' : 'Share'}</span>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight">
                {currentPost.title}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentPost.subtitle}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
              <div className="flex items-center space-x-2 text-sm font-bold text-slate-800 dark:text-slate-200">
                <Info className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Quick Summary</span>
              </div>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentPost.summary}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Key Points
              </h3>
              <div className="grid grid-cols-1 gap-2.5">
                {currentPost.keyTakeaways.map((takeaway, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-3 p-3.5 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 text-sm text-slate-800 dark:text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Step-by-Step Guide */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-black text-slate-900 dark:text-white">Step-by-Step Guide</h3>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                {currentPost.practicalSteps.length} Steps
              </span>
            </div>

            <div className="space-y-4">
              {currentPost.practicalSteps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-2"
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-7 h-7 rounded-xl bg-blue-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                      {step.stepNumber}
                    </span>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">{step.title}</h4>
                  </div>

                  <p className="text-sm text-slate-700 dark:text-slate-300 sm:pl-10 leading-relaxed">
                    {step.description}
                  </p>

                  {step.tips && (
                    <div className="sm:ml-10 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                      <strong>Tip:</strong> {step.tips}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Extra Sections */}
          {currentPost.contentSections.map((section, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 shadow-sm space-y-4"
            >
              <h3 className="text-lg font-black text-slate-900 dark:text-white">{section.heading}</h3>

              <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>

              {section.highlightStats && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {section.highlightStats.map((stat, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-center space-y-1"
                    >
                      <p className="text-xs font-bold text-slate-500 uppercase">{stat.label}</p>
                      <p className="text-lg font-black text-blue-600 dark:text-blue-400">{stat.value}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{stat.subtext}</p>
                    </div>
                  ))}
                </div>
              )}

              {section.callout && (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-900 dark:text-emerald-200">
                  <p className="font-bold mb-1">{section.callout.title}</p>
                  <p>{section.callout.text}</p>
                </div>
              )}
            </div>
          ))}

          {/* FAQs */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center space-x-2">
              <HelpCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-black text-slate-900 dark:text-white">Common Questions</h3>
            </div>

            <div className="space-y-3">
              {currentPost.faqs.map((faq, idx) => {
                const isExpanded = expandedFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full min-h-[48px] p-4 text-left flex items-center justify-between font-bold text-sm text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-slate-500 shrink-0 ml-2" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 ml-2" />
                      )}
                    </button>
                    {isExpanded && (
                      <div className="p-4 text-sm text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-4 space-y-6">
          {/* Interactive Tools */}
          {currentPost.tabKey === 'upskill' && (
            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-blue-300">
                <Calculator className="w-4 h-4" />
                <span>Simple Leave Estimator</span>
              </div>
              <h4 className="text-base font-black text-white">Training Leave Hours Check</h4>
              <div className="space-y-4 text-sm">
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>Course Hours:</span>
                    <span className="text-blue-300">{trainingHours} hrs</span>
                  </div>
                  <input
                    type="range"
                    min="8"
                    max="160"
                    step="8"
                    value={trainingHours}
                    onChange={(e) => setTrainingHours(Number(e.target.value))}
                    className="w-full accent-blue-400 cursor-pointer"
                  />
                  <p className="text-xs text-slate-300 mt-1">8 hours = 1 day (career cap is usually 20 days)</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/10 border border-white/10 flex justify-between">
                  <span className="text-slate-300">Estimated Days:</span>
                  <span className="font-black text-emerald-400">
                    {Math.min(20, Math.floor(trainingHours / 8))} Days
                  </span>
                </div>
                <a
                  href="https://guichet.public.lu/en/citoyens/travail-emploi/formation-continue/conges-formation.html"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full min-h-[44px] py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center justify-center space-x-1.5"
                >
                  <span>Check Official Rules (guichet.public.lu)</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}

          {currentPost.tabKey === 'blue-card' && (
            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-blue-300">
                <Briefcase className="w-4 h-4" />
                <span>Salary Threshold Check</span>
              </div>
              <h4 className="text-base font-black text-white">Luxembourg EU Blue Card</h4>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>Your Job Offer Salary:</span>
                    <span className="text-blue-300">€{offeredSalary.toLocaleString()}/yr</span>
                  </div>
                  <input
                    type="range"
                    min="45000"
                    max="120000"
                    step="1000"
                    value={offeredSalary}
                    onChange={(e) => setOfferedSalary(Number(e.target.value))}
                    className="w-full accent-blue-400 cursor-pointer"
                  />
                </div>
                {(() => {
                  const required = 65652;
                  const passes = offeredSalary >= required;
                  return (
                    <div
                      className={`p-4 rounded-2xl border space-y-1 ${
                        passes
                          ? 'bg-emerald-950/60 border-emerald-600 text-emerald-200'
                          : 'bg-amber-950/60 border-amber-600 text-amber-200'
                      }`}
                    >
                      <p className="font-bold">
                        {passes ? 'Meets €65,652 EUR/year threshold' : 'Below €65,652 EUR/year threshold'}
                      </p>
                      <p className="text-xs">
                        Official threshold checked on guichet.public.lu (March 3, 2026): €65,652 EUR/year.
                      </p>
                    </div>
                  );
                })()}
                <button
                  type="button"
                  onClick={() => onNavigateTab('eligibility')}
                  className="w-full min-h-[44px] py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Check Your Eligibility</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {currentPost.tabKey === 'housing' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-blue-600 dark:text-blue-400">
                <CheckSquare className="w-4 h-4" />
                <span>First-Week Checklist</span>
              </div>
              <div className="space-y-2 text-sm">
                {[
                  { id: 'step_commune', title: '1. Register at town hall (within 3 days)', detail: 'Local commune' },
                  { id: 'step_transit', title: '2. Download Mobilitéit.lu app', detail: 'Free buses, trains & trams' },
                  { id: 'step_cns', title: '3. Receive 13-digit ID & CNS card', detail: 'Health insurance' },
                  { id: 'step_bank', title: '4. Open local bank account', detail: 'With LuxTrust login' },
                  { id: 'step_taxcard', title: '5. Check electronic tax card', detail: 'From tax office' }
                ].map((item) => {
                  const isDone = !!checkedArrivalItems[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleChecklistItem(item.id)}
                      className={`w-full min-h-[48px] p-3 rounded-xl border text-left flex items-start space-x-2.5 cursor-pointer ${
                        isDone
                          ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                          : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 ${
                          isDone ? 'bg-emerald-600 text-white' : 'border border-slate-400'
                        }`}
                      >
                        {isDone && <Check className="w-3 h-3" />}
                      </div>
                      <div>
                        <p className={`font-bold text-xs ${isDone ? 'line-through text-slate-500' : 'text-slate-800 dark:text-slate-200'}`}>
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500">{item.detail}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('settlement')}
                className="w-full min-h-[44px] py-2.5 rounded-xl bg-slate-900 dark:bg-blue-600 text-white font-bold text-sm flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Open Arrival Checklists</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {currentPost.tabKey === 'banking' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-blue-600 dark:text-blue-400">
                <CreditCard className="w-4 h-4" />
                <span>Money Check Note</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Exact savings amounts in Luxembourg depend on your permit type (student, private reasons, or salaried worker). Always confirm the current official figure on{' '}
                <a
                  href="https://guichet.public.lu/en/citoyens/immigration.html"
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 dark:text-blue-400 underline font-semibold"
                >
                  guichet.public.lu
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => onNavigateTab('documents')}
                className="w-full min-h-[44px] py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Open My Documents</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {currentPost.tabKey === 'family-school' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-blue-600 dark:text-blue-400">
                <Users className="w-4 h-4" />
                <span>Official Family Portals</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Check exact monthly child benefit amounts and CSA childcare fee tables on the official Luxembourg portals below before budgeting.
              </p>
              <a
                href="https://cae.public.lu/en.html"
                target="_blank"
                rel="noreferrer"
                className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center space-x-2"
              >
                <span>Visit CAE Official Portal</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}

          {currentPost.tabKey === 'reloka-guide' && (
            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-4">
              <h4 className="text-base font-black text-white">Jump to a Section</h4>
              <div className="grid grid-cols-1 gap-2 text-sm">
                {[
                  { tab: 'eligibility', label: '1. Check Your Eligibility', desc: 'Compare 10 countries & 13 routes', icon: Compass },
                  { tab: 'documents', label: '2. My Documents', desc: 'Track your files & savings', icon: FileText },
                  { tab: 'directory', label: '3. Schools & Employers', desc: 'Sample directory guide', icon: Building2 },
                  { tab: 'settlement', label: '4. Arrival Checklists', desc: 'First-week arrival tasks', icon: Home },
                  { tab: 'coach', label: '5. Ask a Question', desc: 'Plain-language answers', icon: MessageSquare }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.tab}
                      type="button"
                      onClick={() => onNavigateTab(item.tab)}
                      className="min-h-[48px] p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-between text-left cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-blue-600 text-white">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-white leading-tight">{item.label}</p>
                          <p className="text-xs text-slate-300">{item.desc}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-blue-300 shrink-0" />
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={onOpenOnboarding}
                className="w-full min-h-[44px] py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Edit My Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Official Links */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 text-sm font-bold text-slate-800 dark:text-slate-200">
              <ExternalLink className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Official Links</span>
            </div>

            <div className="space-y-3">
              {currentPost.officialLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target={link.url.startsWith('#') ? '_self' : '_blank'}
                  rel="noreferrer"
                  onClick={(e) => {
                    if (link.url.startsWith('#')) {
                      e.preventDefault();
                      onNavigateTab(link.url.replace('#', ''));
                    }
                  }}
                  className="min-h-[44px] p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:border-blue-400 transition-all flex flex-col space-y-1 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline">
                      {link.label}
                    </span>
                    {link.isGovernment && (
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 shrink-0">
                        Official Gov
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{link.authority}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{link.description}</p>
                </a>
              ))}
            </div>
          </div>

          {/* Ask a Question Box */}
          <div className="bg-blue-50 dark:bg-slate-800 border border-blue-200 dark:border-slate-700 rounded-3xl p-6 shadow-sm space-y-3">
            <div className="flex items-center space-x-2 text-sm font-bold text-blue-700 dark:text-blue-300">
              <MessageSquare className="w-4 h-4" />
              <span>Have a Question?</span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Ask a general question about Luxembourg routes, required documents, or arrival steps.
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('coach')}
              className="w-full min-h-[44px] py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Ask a Question</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start space-x-2.5 text-sm text-slate-700 dark:text-slate-300">
        <AlertCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <p className="leading-relaxed">{STANDARD_DISCLAIMER}</p>
      </div>
    </div>
  );
};
