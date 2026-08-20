import React, { useState } from 'react';
import { 
  BookOpen, 
  GraduationCap, 
  Briefcase, 
  Home, 
  CreditCard, 
  Users, 
  Sparkles, 
  ExternalLink, 
  CheckCircle2, 
  ArrowRight, 
  Search, 
  Calculator, 
  ShieldCheck, 
  Clock, 
  Calendar, 
  User, 
  Bookmark, 
  Share2, 
  Check, 
  FileText, 
  Compass, 
  Building2, 
  Bot, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Building, 
  Info, 
  Globe, 
  Zap, 
  CheckSquare, 
  Tv, 
  Layers
} from 'lucide-react';
import { BlogPost, BlogTabKey } from '../types';
import { BLOG_POSTS } from '../data/blogData';
import { useLanguage } from '../LanguageContext';

interface LuxembourgBlogProps {
  onNavigateTab: (tabId: string) => void;
  onOpenOnboarding: () => void;
}

export const LuxembourgBlog: React.FC<LuxembourgBlogProps> = ({
  onNavigateTab,
  onOpenOnboarding
}) => {
  const { t } = useLanguage();
  const [activeSubTab, setActiveSubTab] = useState<BlogTabKey>('upskill');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  // Interactive Tool States
  // 1. Upskill Leave Calculator State
  const [trainingHours, setTrainingHours] = useState<number>(40);
  const [hourlyWage, setHourlyWage] = useState<number>(35);

  // 2. Blue Card Checker State
  const [blueCardRoleType, setBlueCardRoleType] = useState<'SHORTAGE' | 'STANDARD'>('SHORTAGE');
  const [offeredSalary, setOfferedSalary] = useState<number>(65000);

  // 3. Housing / Arrival Checklist State
  const [checkedArrivalItems, setCheckedArrivalItems] = useState<Record<string, boolean>>({
    step_commune: true,
    step_transit: true
  });

  // 4. PoF & Net Salary Calculator State
  const [liquidPoFAmount, setLiquidPoFAmount] = useState<number>(18000);
  const [targetMonths, setTargetMonths] = useState<number>(6);

  // 5. CSA Childcare & Voucher Calculator State
  const [numChildrenUnder4, setNumChildrenUnder4] = useState<number>(1);
  const [enrolledLanguageHours, setEnrolledLanguageHours] = useState<number>(60);

  // Find active post
  const currentPost = BLOG_POSTS.find(p => p.tabKey === activeSubTab) || BLOG_POSTS[0];

  const subTabNavItems = [
    { key: 'upskill', label: '1. Upskill & Training', icon: GraduationCap, badge: '50% Co-Financed' },
    { key: 'blue-card', label: '2. EU Blue Card Guide', icon: Briefcase, badge: '€61.4k Threshold' },
    { key: 'housing', label: '3. Housing & Free Transit', icon: Home, badge: '100% Free Transit' },
    { key: 'banking', label: '4. Banking, PoF & Tax', icon: CreditCard, badge: 'Impatriate 50%' },
    { key: 'family-school', label: '5. Family & European Schools', icon: Users, badge: 'Free State Schools' },
    { key: 'reloka-guide', label: '6. How to Use Reloka', icon: Sparkles, badge: 'Platform Tour' }
  ];

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const toggleChecklistItem = (id: string) => {
    setCheckedArrivalItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const toggleFaq = (idx: number) => {
    setExpandedFaqIndex(expandedFaqIndex === idx ? null : idx);
  };

  // Filtered posts if searching
  const filteredPosts = searchQuery.trim() === ''
    ? BLOG_POSTS
    : BLOG_POSTS.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.practicalSteps.some(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()) || s.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      
      {/* Blog Hub Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border border-slate-800 text-white p-6 sm:p-10 shadow-xl">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Luxembourg Practical Knowledge Hub & Reloka Manual</span>
            </div>
            
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Luxembourg Immigration, Upskilling & Platform Guide
            </h1>
            
            <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed">
              Explore 6 in-depth practical guides covering state-funded training programs, EU Blue Card thresholds, free nationwide transit, tax deductions, multilingual public European schooling, and a full master tour on navigating the Reloka platform.
            </p>
          </div>

          {/* Quick Search & Search stats */}
          <div className="w-full md:w-80 space-y-3 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search topics, laws, or steps..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/10 border border-white/15 text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-blue-400 backdrop-blur-md"
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 font-medium">
              <span>6 Active Master Guides</span>
              <span className="flex items-center space-x-1 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Verified Legal Regulations</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 6 Sub-Tabs Navigation Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-sm">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {subTabNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSubTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => {
                  setActiveSubTab(item.key as BlogTabKey);
                  setSearchQuery('');
                }}
                className={`flex flex-col items-start p-3 rounded-xl text-left transition-all cursor-pointer relative ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1.5">
                  <div className={`p-1.5 rounded-lg ${isActive ? 'bg-white/20 text-white' : 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider ${
                    isActive 
                      ? 'bg-white/20 text-white' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}>
                    {item.badge}
                  </span>
                </div>
                <span className="text-xs font-bold leading-snug line-clamp-1">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search results notice if search query active */}
      {searchQuery && (
        <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs text-blue-900 dark:text-blue-200">
            <Search className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Showing results matching "<strong>{searchQuery}</strong>" ({filteredPosts.length} matches found)</span>
          </div>
          <button
            onClick={() => setSearchQuery('')}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      )}

      {/* Main Article Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left / Main Content Column (8 cols) */}
        <div className="lg:col-span-8 space-y-8">

          {/* Article Header Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            
            {/* Meta Tags */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
                  {currentPost.heroBadge}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500 dark:text-slate-400 font-medium">
                  {currentPost.category}
                </span>
              </div>

              <div className="flex items-center space-x-4 text-slate-400 text-xs">
                <div className="flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{currentPost.readTime}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{currentPost.publishDate}</span>
                </div>
                <button
                  onClick={handleCopyLink}
                  className="flex items-center space-x-1 text-slate-600 dark:text-slate-300 hover:text-blue-600 cursor-pointer"
                  title="Share guide link"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Copied!' : 'Share'}</span>
                </button>
              </div>
            </div>

            {/* Title & Subtitle */}
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight">
                {currentPost.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {currentPost.subtitle}
              </p>
            </div>

            {/* Author Byline */}
            <div className="flex items-center space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-sm flex items-center justify-center">
                {currentPost.author[0]}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">{currentPost.author}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">{currentPost.authorRole}</p>
              </div>
            </div>

            {/* Executive Summary Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                <Info className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Executive Summary & Legal Framework</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentPost.summary}
              </p>
            </div>

            {/* Key Takeaways Checklist */}
            <div className="space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Key Strategic Takeaways
              </h3>
              <div className="grid grid-cols-1 gap-2.5">
                {currentPost.keyTakeaways.map((takeaway, idx) => (
                  <div key={idx} className="flex items-start space-x-3 p-3 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 text-xs text-slate-800 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Practical Step-by-Step Guide */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">Action Plan</span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
                  Step-by-Step Practical Implementation
                </h3>
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                {currentPost.practicalSteps.length} Steps
              </span>
            </div>

            <div className="space-y-4">
              {currentPost.practicalSteps.map((step) => (
                <div 
                  key={step.stepNumber} 
                  className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-2.5 transition-all hover:border-blue-300 dark:hover:border-blue-700"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="w-7 h-7 rounded-xl bg-blue-600 text-white font-black text-xs flex items-center justify-center shadow-sm">
                        {step.stepNumber}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {step.title}
                      </h4>
                    </div>
                    {step.actionTag && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 uppercase">
                        {step.actionTag}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 pl-10 leading-relaxed">
                    {step.description}
                  </p>

                  {step.tips && (
                    <div className="ml-10 p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-[11px] text-amber-800 dark:text-amber-300 flex items-start space-x-2">
                      <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>Pro-Tip:</strong> {step.tips}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Deep Content Sections & Visual Highlight Stats */}
          {currentPost.contentSections.map((section, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                {section.heading}
              </h3>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>

              {/* Highlight Stats if available */}
              {section.highlightStats && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
                  {section.highlightStats.map((stat, sIdx) => (
                    <div key={sIdx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-center space-y-1">
                      <p className="text-[11px] font-bold text-slate-400 uppercase">{stat.label}</p>
                      <p className="text-xl font-black text-blue-600 dark:text-blue-400">{stat.value}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{stat.subtext}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Callout if available */}
              {section.callout && (
                <div className={`p-4 rounded-2xl border text-xs flex items-start space-x-3 ${
                  section.callout.type === 'tip'
                    ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-200'
                    : section.callout.type === 'success'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                    : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                }`}>
                  <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold mb-0.5">{section.callout.title}</p>
                    <p>{section.callout.text}</p>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Interactive FAQs Accordion */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center space-x-2">
              <HelpCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Frequently Asked Practical Questions
              </h3>
            </div>

            <div className="space-y-3">
              {currentPost.faqs.map((faq, idx) => {
                const isExpanded = expandedFaqIndex === idx;
                return (
                  <div 
                    key={idx} 
                    className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-4 text-left flex items-center justify-between font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-200 bg-slate-50/80 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0 ml-2" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-2" />}
                    </button>
                    {isExpanded && (
                      <div className="p-4 text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Interactive Tool & Official Verified Links (4 cols) */}
        <div className="lg:col-span-4 space-y-6">

          {/* 1. DYNAMIC INTERACTIVE TOOL BASED ON CURRENT POST */}
          
          {/* TOOL 1: Upskill Training Leave Calculator */}
          {currentPost.tabKey === 'upskill' && (
            <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-3xl p-6 shadow-xl border border-blue-800 space-y-5">
              <div className="flex items-center space-x-2 text-xs font-bold text-blue-300">
                <Calculator className="w-4 h-4" />
                <span>Interactive Training Leave Simulator</span>
              </div>

              <h4 className="text-base font-black text-white">
                Luxembourg Congé-Formation Calculator
              </h4>

              <div className="space-y-4 text-xs">
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>Course Duration:</span>
                    <span className="text-blue-300 font-extrabold">{trainingHours} Hours</span>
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
                  <p className="text-[10px] text-slate-300 mt-0.5">8 hours of training = 1 paid day off</p>
                </div>

                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>Gross Hourly Salary:</span>
                    <span className="text-blue-300 font-extrabold">€{hourlyWage}/hr</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="80"
                    step="1"
                    value={hourlyWage}
                    onChange={(e) => setHourlyWage(Number(e.target.value))}
                    className="w-full accent-blue-400 cursor-pointer"
                  />
                </div>

                {/* Calculation Results */}
                <div className="p-4 rounded-2xl bg-white/10 border border-white/10 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Eligible Paid Days:</span>
                    <span className="font-black text-emerald-400 text-sm">
                      {Math.min(20, Math.floor(trainingHours / 8))} Days ({(Math.min(20, Math.floor(trainingHours / 8)) * 8)} hrs)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">State Employer Refund:</span>
                    <span className="font-black text-white text-sm">
                      ~€{(Math.min(20, Math.floor(trainingHours / 8)) * 8 * Math.min(59.52, hourlyWage)).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-[9px] text-slate-400 pt-1 border-t border-white/10">
                    State covers gross salary + social security charges up to 4x social minimum wage.
                  </p>
                </div>

                <a
                  href="https://guichet.public.lu/en/citoyens/travail-emploi/formation-continue/conges-formation.html"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-3 rounded-xl bg-blue-500 hover:bg-blue-400 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition-all text-center"
                >
                  <span>Download Guichet Application Form</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* TOOL 2: Blue Card Salary & Shortage Checker */}
          {currentPost.tabKey === 'blue-card' && (
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-5">
              <div className="flex items-center space-x-2 text-xs font-bold text-blue-400">
                <Briefcase className="w-4 h-4" />
                <span>EU Blue Card Salary Checker</span>
              </div>

              <h4 className="text-base font-black text-white">
                Luxembourg Ministerial Threshold Check
              </h4>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-300 block mb-1.5">Occupation Sector:</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setBlueCardRoleType('SHORTAGE')}
                      className={`p-2 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                        blueCardRoleType === 'SHORTAGE'
                          ? 'bg-blue-600 border-blue-400 text-white'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      ICT / Shortage (1.2x)
                    </button>
                    <button
                      onClick={() => setBlueCardRoleType('STANDARD')}
                      className={`p-2 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                        blueCardRoleType === 'STANDARD'
                          ? 'bg-blue-600 border-blue-400 text-white'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      Standard Roles (1.5x)
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>Offered Gross Annual Salary:</span>
                    <span className="text-blue-300 font-extrabold">€{offeredSalary.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="50000"
                    max="120000"
                    step="2500"
                    value={offeredSalary}
                    onChange={(e) => setOfferedSalary(Number(e.target.value))}
                    className="w-full accent-blue-400 cursor-pointer"
                  />
                </div>

                {/* Status Evaluation */}
                {(() => {
                  const required = blueCardRoleType === 'SHORTAGE' ? 61428 : 76785;
                  const isEligible = offeredSalary >= required;
                  return (
                    <div className={`p-4 rounded-2xl border space-y-2 ${
                      isEligible 
                        ? 'bg-emerald-950/40 border-emerald-600 text-emerald-200' 
                        : 'bg-amber-950/40 border-amber-600 text-amber-200'
                    }`}>
                      <div className="flex items-center space-x-2">
                        {isEligible ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Info className="w-5 h-5 text-amber-400" />}
                        <span className="font-extrabold text-sm">
                          {isEligible ? 'Salary Threshold Met!' : 'Below Legal Threshold'}
                        </span>
                      </div>
                      <p className="text-[11px] leading-relaxed">
                        Required threshold: <strong>€{required.toLocaleString()}</strong>. Your contract is {isEligible ? 'above threshold by €' + (offeredSalary - required).toLocaleString() : 'short by €' + (required - offeredSalary).toLocaleString()}.
                      </p>
                    </div>
                  );
                })()}

                <button
                  onClick={() => onNavigateTab('eligibility')}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  <span>Score in Eligibility Engine</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* TOOL 3: Housing & Arrival Checklist */}
          {currentPost.tabKey === 'housing' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-blue-600 dark:text-blue-400">
                <CheckSquare className="w-4 h-4" />
                <span>Arrival Registration Tracker</span>
              </div>

              <h4 className="text-base font-black text-slate-900 dark:text-white">
                Luxembourg 3-Day Checklist
              </h4>

              <div className="space-y-2 text-xs">
                {[
                  { id: 'step_commune', title: '1. Commune Déclaration d\'arrivée (within 3 days)', detail: 'Bierger-Center appointment' },
                  { id: 'step_transit', title: '2. Download Mobilitéit.lu App (100% Free)', detail: 'Nationwide buses, trains, trams' },
                  { id: 'step_cns', title: '3. CNS & CCSS Matricule (13 digits)', detail: 'Social security registration' },
                  { id: 'step_bank', title: '4. Open Resident Account (Spuerkeess / BGL)', detail: 'With LuxTrust mobile key' },
                  { id: 'step_taxcard', title: '5. Receive Electronic Tax Card', detail: 'Fiche de retenue d\'impôt' }
                ].map((item) => {
                  const isDone = !!checkedArrivalItems[item.id];
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleChecklistItem(item.id)}
                      className={`w-full p-3 rounded-xl border text-left flex items-start space-x-2.5 transition-all cursor-pointer ${
                        isDone
                          ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-slate-800 dark:text-slate-200'
                          : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center ${
                        isDone ? 'bg-emerald-600 text-white' : 'border border-slate-400'
                      }`}>
                        {isDone && <Check className="w-3 h-3" />}
                      </div>
                      <div>
                        <p className={`font-bold ${isDone ? 'line-through text-slate-500' : ''}`}>{item.title}</p>
                        <p className="text-[10px] text-slate-400">{item.detail}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => onNavigateTab('settlement')}
                className="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-blue-600 text-white font-bold text-xs flex items-center justify-center space-x-2 hover:bg-slate-800 cursor-pointer"
              >
                <span>Full Settlement Concierge</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* TOOL 4: PoF & Net Salary Estimator */}
          {currentPost.tabKey === 'banking' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-blue-600 dark:text-blue-400">
                <CreditCard className="w-4 h-4" />
                <span>Proof of Funds Compliance Check</span>
              </div>

              <h4 className="text-base font-black text-slate-900 dark:text-white">
                Luxembourg Minimum Living Fund Index
              </h4>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between font-bold mb-1 text-slate-700 dark:text-slate-300">
                    <span>Available Liquid Funds:</span>
                    <span className="text-blue-600 font-extrabold">€{liquidPoFAmount.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="5000"
                    max="40000"
                    step="1000"
                    value={liquidPoFAmount}
                    onChange={(e) => setLiquidPoFAmount(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-bold mb-1 text-slate-700 dark:text-slate-300">
                    <span>Stay Duration Target:</span>
                    <span className="text-blue-600 font-extrabold">{targetMonths} Months</span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="12"
                    step="1"
                    value={targetMonths}
                    onChange={(e) => setTargetMonths(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>

                {/* Calculation */}
                {(() => {
                  const monthlyLivingCostMin = 2570; // Grand-Ducal statutory living index
                  const requiredFunds = monthlyLivingCostMin * targetMonths;
                  const passes = liquidPoFAmount >= requiredFunds;
                  return (
                    <div className={`p-3.5 rounded-2xl border space-y-1.5 ${
                      passes 
                        ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 text-emerald-900 dark:text-emerald-200' 
                        : 'bg-rose-50 dark:bg-rose-950/30 border-rose-300 text-rose-900 dark:text-rose-200'
                    }`}>
                      <div className="flex items-center space-x-2 font-bold text-xs">
                        {passes ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Info className="w-4 h-4 text-rose-600" />}
                        <span>{passes ? 'Meets Embassy PoF Standards' : 'Funds Below Minimum Benchmark'}</span>
                      </div>
                      <p className="text-[10px]">
                        Required for {targetMonths} months: <strong>€{requiredFunds.toLocaleString()}</strong> (@ €{monthlyLivingCostMin}/mo minimum wage).
                      </p>
                    </div>
                  );
                })()}

                <button
                  onClick={() => onNavigateTab('documents')}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  <span>Upload & Verify in OCR Vault</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* TOOL 5: CSA Childcare & Voucher Calculator */}
          {currentPost.tabKey === 'family-school' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-blue-600 dark:text-blue-400">
                <Users className="w-4 h-4" />
                <span>Family Allowance & CSA Subsidy</span>
              </div>

              <h4 className="text-base font-black text-slate-900 dark:text-white">
                Childcare Voucher Estimator
              </h4>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between font-bold mb-1 text-slate-700 dark:text-slate-300">
                    <span>Children Aged 1–4:</span>
                    <span className="text-blue-600 font-extrabold">{numChildrenUnder4}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="4"
                    step="1"
                    value={numChildrenUnder4}
                    onChange={(e) => setNumChildrenUnder4(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-2 text-slate-800 dark:text-slate-200">
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Free Weekly Crèche Hours:</span>
                    <span className="font-extrabold text-blue-600 dark:text-blue-400">{numChildrenUnder4 * 20} Hours / Week</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Monthly Family Benefit (CAE):</span>
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400">~€{(numChildrenUnder4 * 308).toLocaleString()} / Month</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Tuition at European Schools:</span>
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400">€0 (100% Free State)</span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigateTab('settlement')}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  <span>Connect with Expat Family Buddy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* TOOL 6: Reloka Interactive Platform Launcher */}
          {currentPost.tabKey === 'reloka-guide' && (
            <div className="bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 shadow-xl border border-blue-800 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-blue-300">
                <Sparkles className="w-4 h-4" />
                <span>Instant Feature Launcher</span>
              </div>

              <h4 className="text-base font-black text-white">
                Launch Any Reloka Engine
              </h4>

              <div className="grid grid-cols-1 gap-2 text-xs">
                {[
                  { tab: 'eligibility', label: '1. Eligibility Matrix', desc: 'Score your CRS & points', icon: Compass },
                  { tab: 'documents', label: '2. OCR Document Vault', desc: 'Verify PoF & credentials', icon: FileText },
                  { tab: 'directory', label: '3. Accredited Placement', desc: 'Universities & sponsors', icon: Building2 },
                  { tab: 'escrow', label: '4. Escrow Marketplace', desc: 'Book RCIC / Bar lawyers', icon: ShieldCheck },
                  { tab: 'settlement', label: '5. Post-Arrival Concierge', desc: 'Expat buddy matchmaking', icon: Home },
                  { tab: 'coach', label: '6. AI Migration Coach', desc: 'Live Gemini consultation', icon: Bot }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.tab}
                      onClick={() => onNavigateTab(item.tab)}
                      className="p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-between text-left transition-all active:scale-98 cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-blue-600 text-white">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-white leading-none">{item.label}</p>
                          <p className="text-[10px] text-slate-300 mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-blue-300" />
                    </button>
                  );
                })}
              </div>

              <button
                onClick={onOpenOnboarding}
                className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-lg"
              >
                <span>Edit My Migration Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* 2. OFFICIAL VERIFIED GOVERNMENT LINKS & PORTALS */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 text-xs font-bold text-slate-800 dark:text-slate-200">
              <ExternalLink className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Official Government & Legal Portals</span>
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
                  className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:border-blue-400 dark:hover:border-blue-600 transition-all flex flex-col space-y-1 group cursor-pointer block"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 group-hover:underline flex items-center space-x-1">
                      <span>{link.label}</span>
                      <ExternalLink className="w-3 h-3 inline ml-1" />
                    </span>
                    {link.isGovernment && (
                      <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                        Official Gov
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    {link.authority}
                  </p>
                  <p className="text-[10px] text-slate-600 dark:text-slate-300 leading-snug">
                    {link.description}
                  </p>
                </a>
              ))}
            </div>
          </div>

          {/* Quick AI Migration Coach Query Box */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-850 border border-blue-200 dark:border-slate-700 rounded-3xl p-6 shadow-sm space-y-3 text-slate-900 dark:text-white">
            <div className="flex items-center space-x-2 text-xs font-bold text-blue-700 dark:text-blue-300">
              <Bot className="w-4 h-4" />
              <span>Need Personalized Advice?</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              Ask our AI Migration Coach questions about Luxembourg visas, tax exemptions, or school applications with real-time Google search grounding.
            </p>
            <button
              onClick={() => onNavigateTab('coach')}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Ask AI Migration Coach</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
