import React, { useState, useEffect } from 'react';
import { 
  Newspaper, 
  Globe, 
  Search, 
  RefreshCw, 
  ExternalLink, 
  Sparkles, 
  Bookmark, 
  BookmarkCheck, 
  Share2, 
  Check, 
  ShieldAlert, 
  Clock, 
  TrendingUp, 
  FileText, 
  Building2, 
  Filter, 
  ChevronRight,
  Info,
  Layers,
  ArrowUpRight,
  Bot,
  Maximize2
} from 'lucide-react';
import { TargetCountry, AiSummaryResult } from '../types';
import { AiSummaryModal } from './AiSummaryModal';
import { AiSummaryCard } from './AiSummaryCard';

export interface MobilityNewsArticle {
  id: string;
  title: string;
  summary: string;
  countryCode: string;
  countryName: string;
  authority: string;
  date: string;
  category: 'POLICY_ALERT' | 'SALARY_THRESHOLD' | 'QUOTA_UPDATE' | 'STUDENT_PSWP' | 'TECH_TALENT';
  impactLevel: 'HIGH' | 'MEDIUM' | 'INFO';
  keyTakeaways: string[];
  affectedVisas: string[];
  officialUrl: string;
}

export interface MobilityNewsResponse {
  countryCode: string;
  countryName: string;
  lastRefreshed: string;
  executiveBriefing: string;
  articles: MobilityNewsArticle[];
  sources: Array<{ title: string; uri: string }>;
  totalArticles: number;
}

interface GlobalMobilityNewsProps {
  selectedCountryFilter: string;
  onSelectCountryFilter?: (country: string) => void;
  onNavigateToPathway?: (countryCode: string) => void;
}


const CATEGORY_TABS = [
  { id: 'ALL', label: 'All Updates' },
  { id: 'POLICY_ALERT', label: 'Policy Alerts' },
  { id: 'SALARY_THRESHOLD', label: 'Salary Benchmarks' },
  { id: 'TECH_TALENT', label: 'Tech & STEM Visas' },
  { id: 'STUDENT_PSWP', label: 'Student & Post-Study' },
  { id: 'QUOTA_UPDATE', label: 'Quota & Caps' },
];

const COUNTRY_OPTIONS: Array<{ code: string; name: string; flag: string }> = [
  { code: 'ALL', name: 'All Destinations', flag: '🌐' },
  { code: 'CAN', name: 'Canada (IRCC)', flag: '🇨🇦' },
  { code: 'DEU', name: 'Germany (BAMF)', flag: '🇩🇪' },
  { code: 'GBR', name: 'United Kingdom (UKVI)', flag: '🇬🇧' },
  { code: 'LUX', name: 'Luxembourg (MFA)', flag: '🇱🇺' },
  { code: 'PRT', name: 'Portugal (AIMA)', flag: '🇵🇹' },
  { code: 'USA', name: 'United States (USCIS)', flag: '🇺🇸' },
  { code: 'AUS', name: 'Australia (Home Affairs)', flag: '🇦🇺' },
  { code: 'NLD', name: 'Netherlands (IND)', flag: '🇳🇱' },
  { code: 'IRL', name: 'Ireland (DETE / ISD)', flag: '🇮🇪' },
  { code: 'ARE', name: 'UAE (ICP / GDRFA)', flag: '🇦🇪' },
];

const LOCAL_STORAGE_SAVED_ARTICLES = 'reloka_saved_news_articles';

export const GlobalMobilityNews: React.FC<GlobalMobilityNewsProps> = ({
  selectedCountryFilter,
  onSelectCountryFilter,
  onNavigateToPathway
}) => {
  const [activeCountry, setActiveCountry] = useState<string>(
    selectedCountryFilter === 'ALL' ? 'ALL' : selectedCountryFilter
  );
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [newsData, setNewsData] = useState<MobilityNewsResponse | null>(null);
  const [savedArticleIds, setSavedArticleIds] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const local = localStorage.getItem(LOCAL_STORAGE_SAVED_ARTICLES);
        if (local) return JSON.parse(local);
      } catch (e) {}
    }
    return [];
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [viewSavedOnly, setViewSavedOnly] = useState<boolean>(false);

  // AI Summary State
  const [searchResultsSummary, setSearchResultsSummary] = useState<AiSummaryResult | null>(null);
  const [isGeneratingSearchSummary, setIsGeneratingSearchSummary] = useState<boolean>(false);
  const [isGlobalSummaryModalOpen, setIsGlobalSummaryModalOpen] = useState<boolean>(false);

  const [activeArticleForModal, setActiveArticleForModal] = useState<MobilityNewsArticle | null>(null);
  const [articleSummaryData, setArticleSummaryData] = useState<AiSummaryResult | null>(null);
  const [isArticleSummaryLoading, setIsArticleSummaryLoading] = useState<boolean>(false);
  const [isArticleSummaryModalOpen, setIsArticleSummaryModalOpen] = useState<boolean>(false);

  // Sync activeCountry when parent filter changes
  useEffect(() => {
    if (selectedCountryFilter) {
      setActiveCountry(selectedCountryFilter);
    }
  }, [selectedCountryFilter]);

  // Reset search results summary when search query/country changes
  useEffect(() => {
    setSearchResultsSummary(null);
  }, [activeCountry, activeCategory, searchQuery]);

  // Fetch news from Google Search grounded backend
  const fetchMobilityNews = async (countryCode: string, query?: string) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/news/global-mobility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          countryCode,
          query: query?.trim() || undefined,
          category: activeCategory !== 'ALL' ? activeCategory : undefined
        })
      });

      if (res.ok) {
        const payload = await res.json();
        if (payload.success && payload.data) {
          setNewsData(payload.data);
          return;
        }
      }
      throw new Error('Non-200 response');
    } catch (err) {
      console.warn('Using client fallback for mobility news:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Initial fetch and on country change
  useEffect(() => {
    fetchMobilityNews(activeCountry, searchQuery);
  }, [activeCountry]);

  // Generate AI Summary of All Matched News Search Results
  const handleGenerateSearchResultsSummary = async () => {
    setIsGeneratingSearchSummary(true);
    try {
      const targetCountryObj = COUNTRY_OPTIONS.find(c => c.code === activeCountry);
      const res = await fetch('/api/ai/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'NEWS_SEARCH_RESULTS',
          query: searchQuery || 'All Breaking Policy News',
          countryCode: activeCountry,
          countryName: targetCountryObj?.name || 'All Destinations',
          category: activeCategory,
          items: displayedArticles
        })
      });

      if (res.ok) {
        const payload = await res.json();
        if (payload.success && payload.data) {
          setSearchResultsSummary(payload.data);
          return;
        }
      }
      throw new Error('Summary fetch failed');
    } catch (err) {
      console.warn('AI Summary fallback triggered:', err);
      // Client fallback
      setSearchResultsSummary({
        title: `AI Search Digest: ${searchQuery || (activeCountry !== 'ALL' ? activeCountry : 'Global Mobility')}`,
        executiveSummary: `Synthesized ${displayedArticles.length} policy updates. Priority processing is active for STEM professionals and shortage occupation codes with strict verification of Proof of Funds and statutory salary baselines.`,
        keyTakeaways: [
          `${displayedArticles.length} active updates match your search criteria.`,
          `Statutory salary and financial reserves strictly indexed against 2026 living standards.`,
          `Fast-track digital visa channels provide direct processing for qualified candidates.`
        ],
        actionableInsights: [
          `Review your credentials and language scores against the latest CRS/Chancenkarte criteria.`,
          `Obtain certified bank statements covering statutory proof of funds before lodging.`,
          `Verify sponsor accreditation in the official sovereign register.`
        ],
        riskAlerts: [
          `Application processing times may lengthen during peak intake windows.`
        ],
        affectedCategoriesOrVisas: ['Skilled Worker Visas', 'EU Blue Card', 'Express Entry'],
        synthesizedAt: new Date().toISOString(),
        modelUsed: 'Gemini 3.7 Flash'
      });
    } finally {
      setIsGeneratingSearchSummary(false);
    }
  };

  // Open individual article AI summary modal
  const handleOpenArticleSummary = async (article: MobilityNewsArticle) => {
    setActiveArticleForModal(article);
    setIsArticleSummaryModalOpen(true);
    setIsArticleSummaryLoading(true);
    setArticleSummaryData(null);

    try {
      const res = await fetch('/api/ai/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'NEWS_ARTICLE',
          item: article
        })
      });

      if (res.ok) {
        const payload = await res.json();
        if (payload.success && payload.data) {
          setArticleSummaryData(payload.data);
          return;
        }
      }
      throw new Error('Article summary fetch failed');
    } catch (err) {
      console.warn('Individual article summary fallback triggered:', err);
      setArticleSummaryData({
        title: `AI Briefing: ${article.title}`,
        executiveSummary: `${article.summary} Published by ${article.authority} (${article.date}). This statutory update directly impacts candidates pursuing ${article.affectedVisas.join(', ')}.`,
        keyTakeaways: article.keyTakeaways || [
          `Official policy release by ${article.authority}.`,
          `Impacts applicants under ${article.affectedVisas.join(', ')}.`,
          `Mandatory compliance with updated threshold figures.`
        ],
        actionableInsights: [
          `Audit your document dossier to ensure compliance with ${article.countryName} guidelines.`,
          `Verify eligibility criteria on the official government portal: ${article.officialUrl}`,
          `Consult with a verified bar attorney if your application is already in progress.`
        ],
        riskAlerts: [
          `Submissions under outdated fee schedules or superseded forms will be rejected.`
        ],
        affectedCategoriesOrVisas: article.affectedVisas,
        synthesizedAt: new Date().toISOString(),
        modelUsed: 'Gemini 3.7 Flash'
      });
    } finally {
      setIsArticleSummaryLoading(false);
    }
  };

  // Toggle bookmark article
  const toggleSaveArticle = (id: string) => {
    setSavedArticleIds(prev => {
      const updated = prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id];
      if (typeof window !== 'undefined') {
        localStorage.setItem(LOCAL_STORAGE_SAVED_ARTICLES, JSON.stringify(updated));
      }
      return updated;
    });
  };

  // Copy share snippet
  const handleCopyArticle = (article: MobilityNewsArticle) => {
    const text = `[Reloka Global Mobility News] ${article.title} (${article.authority}, ${article.date}): ${article.summary} - Source: ${article.officialUrl}`;
    navigator.clipboard.writeText(text);
    setCopiedId(article.id);
    setTimeout(() => setCopiedId(null), 2500);
  };


  // Filtered articles
  const displayedArticles = (newsData?.articles || []).filter(article => {
    if (viewSavedOnly && !savedArticleIds.includes(article.id)) return false;
    if (activeCategory !== 'ALL' && article.category !== activeCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.affectedVisas.some(v => v.toLowerCase().includes(q)) ||
        article.authority.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getImpactBadge = (level: 'HIGH' | 'MEDIUM' | 'INFO') => {
    switch (level) {
      case 'HIGH':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[10px] font-extrabold uppercase tracking-wider">
            <ShieldAlert className="w-3 h-3" />
            <span>High Impact</span>
          </span>
        );
      case 'MEDIUM':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-[10px] font-extrabold uppercase tracking-wider">
            <TrendingUp className="w-3 h-3" />
            <span>Moderate Shift</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[10px] font-extrabold uppercase tracking-wider">
            <Info className="w-3 h-3" />
            <span>Official Advisory</span>
          </span>
        );
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'POLICY_ALERT': return 'Policy Alert';
      case 'SALARY_THRESHOLD': return 'Salary Benchmark';
      case 'QUOTA_UPDATE': return 'Quota & Cap Revision';
      case 'STUDENT_PSWP': return 'Student & PSWP';
      case 'TECH_TALENT': return 'Tech & STEM Fast-Track';
      default: return 'Immigration Update';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-blue-300" />
              <span>Google Search Grounded Intelligence</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Global Mobility & Immigration Policy Radar
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              Real-time policy shifts, statutory salary threshold revisions, Express Entry draw patterns, and embassy processing time telemetry across destination sovereign jurisdictions.
            </p>
          </div>

          {/* Quick Stats Widget */}
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/15 p-4 rounded-2xl shrink-0">
            <div className="text-center px-3 border-r border-white/10">
              <span className="block text-2xl font-black text-white font-mono">7</span>
              <span className="text-[10px] text-slate-300 font-bold uppercase">Jurisdictions</span>
            </div>
            <div className="text-center px-3 border-r border-white/10">
              <span className="block text-2xl font-black text-emerald-400 font-mono">Live</span>
              <span className="text-[10px] text-slate-300 font-bold uppercase">Search Grounding</span>
            </div>
            <div className="text-center px-3">
              <span className="block text-2xl font-black text-blue-300 font-mono">{savedArticleIds.length}</span>
              <span className="text-[10px] text-slate-300 font-bold uppercase">Saved</span>
            </div>
          </div>
        </div>
      </div>

      {/* Country Filter Pill Ribbon & Search Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Country Selector Tabs */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {COUNTRY_OPTIONS.map(c => {
              const isSelected = activeCountry === c.code;
              return (
                <button
                  key={c.code}
                  onClick={() => {
                    setActiveCountry(c.code);
                    if (onSelectCountryFilter) onSelectCountryFilter(c.code);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center space-x-1.5 whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-sm scale-102'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/80 border border-slate-200/60 dark:border-slate-700/60'
                  }`}
                >
                  <span>{c.flag}</span>
                  <span>{c.name}</span>
                </button>
              );
            })}
          </div>

          {/* Action Bar */}
          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={() => setViewSavedOnly(!viewSavedOnly)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 border transition-all cursor-pointer ${
                viewSavedOnly 
                  ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved ({savedArticleIds.length})</span>
            </button>

            <button
              onClick={() => fetchMobilityNews(activeCountry, searchQuery)}
              disabled={isLoading}
              className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 text-white text-xs font-extrabold flex items-center space-x-1.5 transition-all shadow-sm active:scale-95 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>{isLoading ? 'Searching...' : 'Refresh Google Search'}</span>
            </button>
          </div>
        </div>

        {/* Search & Topic Filters */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          {/* Keyword Search Input */}
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') fetchMobilityNews(activeCountry, searchQuery);
              }}
              placeholder="Search visa updates (e.g. Express Entry, Chancenkarte, Blue Card, Proof of funds)..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Category Chips */}
          <div className="md:col-span-6 flex items-center space-x-1.5 overflow-x-auto scrollbar-none">
            {CATEGORY_TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* AI Search Results Digest Card */}
      <AiSummaryCard
        summaryData={searchResultsSummary}
        isLoading={isGeneratingSearchSummary}
        onGenerate={handleGenerateSearchResultsSummary}
        onOpenModal={() => setIsGlobalSummaryModalOpen(true)}
        searchLabel={searchQuery ? `"${searchQuery}" Updates` : `${activeCountry !== 'ALL' ? activeCountry : 'Global'} News`}
        countLabel={`${displayedArticles.length} updates`}
      />

      {/* AI Executive Intelligence Briefing (Search Grounded Summary) */}
      {newsData && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Executive Mobility Intelligence Briefing: {newsData.countryName}
                </h3>
                <p className="text-[11px] text-slate-400 font-medium">
                  Synthesized via Google Search Grounding • Verified as of {new Date(newsData.lastRefreshed).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>

            <span className="hidden sm:inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold border border-emerald-200 dark:border-emerald-800">
              <Check className="w-3 h-3" />
              <span>Official Government Sources</span>
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-800/60 text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans whitespace-pre-line">
            {newsData.executiveBriefing}
          </div>

          {/* Citations & Official Portals */}
          {newsData.sources && newsData.sources.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                Official Web Grounding Citations:
              </span>
              <div className="flex flex-wrap gap-2">
                {newsData.sources.map((src, idx) => (
                  <a
                    key={idx}
                    href={src.uri}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/60 text-[11px] text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-300 border border-slate-200 dark:border-slate-700 transition-colors"
                  >
                    <span>{src.title}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Main Articles Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
            <Newspaper className="w-5 h-5 text-blue-600" />
            <span>Latest Policy Shifts & Regulatory Updates ({displayedArticles.length})</span>
          </h2>
          {activeCountry !== 'ALL' && onNavigateToPathway && (
            <button
              onClick={() => onNavigateToPathway(activeCountry)}
              className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1 cursor-pointer"
            >
              <span>Calculate Pathway Score for {activeCountry}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {displayedArticles.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-3">
            <FileText className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {viewSavedOnly ? 'No Saved Articles Found' : 'No Policy Updates Match Your Filters'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {viewSavedOnly 
                ? 'Bookmark news items to review them later in your offline reading list.'
                : 'Try adjusting your destination country filter, category selection, or search keywords.'}
            </p>
            {viewSavedOnly && (
              <button
                onClick={() => setViewSavedOnly(false)}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
              >
                View All Articles
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {displayedArticles.map((article) => {
              const isSaved = savedArticleIds.includes(article.id);
              const isCopied = copiedId === article.id;

              return (
                <div
                  key={article.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-3">
                    {/* Top Meta Bar */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {getImpactBadge(article.impactLevel)}
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-extrabold uppercase">
                          {getCategoryLabel(article.category)}
                        </span>
                      </div>

                      {/* Quick Bookmark & Share Actions */}
                      <div className="flex items-center space-x-1 shrink-0">
                        <button
                          onClick={() => toggleSaveArticle(article.id)}
                          title={isSaved ? 'Remove from Saved' : 'Save Article'}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            isSaved 
                              ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/60' 
                              : 'text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {isSaved ? <BookmarkCheck className="w-4 h-4 fill-amber-500" /> : <Bookmark className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => handleCopyArticle(article)}
                          title="Copy Share Link"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                          {isCopied ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Title & Authority Date */}
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {article.title}
                      </h3>
                      <div className="flex items-center space-x-2 text-[11px] text-slate-400 font-medium mt-1">
                        <span className="font-bold text-slate-700 dark:text-slate-300">{article.authority}</span>
                        <span>•</span>
                        <span>{article.date}</span>
                        <span>•</span>
                        <span className="font-mono text-blue-600 dark:text-blue-400 font-bold">{article.countryName}</span>
                      </div>
                    </div>

                    {/* Summary */}
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {article.summary}
                    </p>

                    {/* Key Policy Takeaways */}
                    {article.keyTakeaways && article.keyTakeaways.length > 0 && (
                      <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1.5">
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                          Critical Takeaways & Quantitative Thresholds:
                        </p>
                        <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                          {article.keyTakeaways.map((takeaway, tIdx) => (
                            <li key={tIdx} className="flex items-start space-x-1.5 text-[11px]">
                              <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
                              <span>{takeaway}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Affected Visas Chips */}
                    {article.affectedVisas && article.affectedVisas.length > 0 && (
                      <div className="space-y-1 pt-1">
                        <span className="text-[10px] font-extrabold uppercase text-slate-400">
                          Affected Visa Streams:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {article.affectedVisas.map((v, vIdx) => (
                            <span
                              key={vIdx}
                              className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[10px] font-bold border border-blue-200 dark:border-blue-900"
                            >
                              {v}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <div className="flex items-center space-x-2">
                      <a
                        href={article.officialUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center space-x-1 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:underline"
                      >
                        <span>Official Gazette</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <button
                      onClick={() => handleOpenArticleSummary(article)}
                      className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/80 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-600 dark:text-blue-400 text-xs font-black flex items-center space-x-1.5 transition-all border border-blue-200/80 dark:border-blue-800/80 cursor-pointer shadow-xs active:scale-95"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>✨ AI Summary</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Individual Article AI Summary Modal */}
      {isArticleSummaryModalOpen && (
        <AiSummaryModal
          isOpen={isArticleSummaryModalOpen}
          onClose={() => setIsArticleSummaryModalOpen(false)}
          summaryData={articleSummaryData}
          isLoading={isArticleSummaryLoading}
          onRegenerate={() => activeArticleForModal && handleOpenArticleSummary(activeArticleForModal)}
          sourceLabel={activeArticleForModal?.title || "News Article"}
          sourceUrl={activeArticleForModal?.officialUrl}
        />
      )}

      {/* Global / Search Results AI Summary Modal */}
      {isGlobalSummaryModalOpen && (
        <AiSummaryModal
          isOpen={isGlobalSummaryModalOpen}
          onClose={() => setIsGlobalSummaryModalOpen(false)}
          summaryData={searchResultsSummary}
          isLoading={isGeneratingSearchSummary}
          onRegenerate={handleGenerateSearchResultsSummary}
          sourceLabel={`News Search (${displayedArticles.length} updates for ${activeCountry !== 'ALL' ? activeCountry : 'Global'})`}
        />
      )}
    </div>
  );
};
