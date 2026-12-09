import React, { useState, useEffect } from 'react';
import {
  Newspaper,
  Search,
  RefreshCw,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  Share2,
  Check,
  AlertTriangle,
  TrendingUp,
  FileText,
  ChevronRight,
  Info,
  ArrowUpRight
} from 'lucide-react';
import { AiSummaryResult } from '../types';
import { AiSummaryModal } from './AiSummaryModal';
import { AiSummaryCard } from './AiSummaryCard';
import { STANDARD_DISCLAIMER } from '../utils/immigrationRulesEngine';
import { LAST_CHECKED_DATE } from '../data/groundedPathwayRepository';
import { RouteDestinationVisual, CalmEmptyStateIllustration } from './RelokaIllustrations';

const FLAG_MAP: Record<string, string> = {
  CAN: '🇨🇦',
  DEU: '🇩🇪',
  GBR: '🇬🇧',
  LUX: '🇱🇺',
  NLD: '🇳🇱',
  IRL: '🇮🇪',
  PRT: '🇵🇹',
  AUS: '🇦🇺',
  USA: '🇺🇸',
  ARE: '🇦🇪'
};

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
  { id: 'POLICY_ALERT', label: 'Rule Changes' },
  { id: 'SALARY_THRESHOLD', label: 'Salary & Money Rules' },
  { id: 'TECH_TALENT', label: 'Skilled & Tech Visas' },
  { id: 'STUDENT_PSWP', label: 'Graduate Visas' },
  { id: 'QUOTA_UPDATE', label: 'Draw & Cap Updates' }
];

const COUNTRY_OPTIONS: Array<{ code: string; name: string; flag: string }> = [
  { code: 'ALL', name: 'All 10 Countries', flag: '🌐' },
  { code: 'CAN', name: 'Canada (IRCC)', flag: '🇨🇦' },
  { code: 'DEU', name: 'Germany (BAMF)', flag: '🇩🇪' },
  { code: 'GBR', name: 'United Kingdom (UKVI)', flag: '🇬🇧' },
  { code: 'LUX', name: 'Luxembourg (Guichet)', flag: '🇱🇺' },
  { code: 'NLD', name: 'Netherlands (IND)', flag: '🇳🇱' },
  { code: 'IRL', name: 'Ireland (DETE / ISD)', flag: '🇮🇪' },
  { code: 'PRT', name: 'Portugal (AIMA)', flag: '🇵🇹' },
  { code: 'AUS', name: 'Australia (Home Affairs)', flag: '🇦🇺' },
  { code: 'USA', name: 'United States (USCIS)', flag: '🇺🇸' },
  { code: 'ARE', name: 'UAE (ICP / GDRFA)', flag: '🇦🇪' }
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
  const [loadError, setLoadError] = useState<string>('');
  const [newsData, setNewsData] = useState<MobilityNewsResponse | null>(null);
  const [savedArticleIds, setSavedArticleIds] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const local = localStorage.getItem(LOCAL_STORAGE_SAVED_ARTICLES);
        if (local) return JSON.parse(local);
      } catch {}
    }
    return [];
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [viewSavedOnly, setViewSavedOnly] = useState<boolean>(false);

  // Summary state
  const [searchResultsSummary, setSearchResultsSummary] = useState<AiSummaryResult | null>(null);
  const [isGeneratingSearchSummary, setIsGeneratingSearchSummary] = useState<boolean>(false);
  const [isGlobalSummaryModalOpen, setIsGlobalSummaryModalOpen] = useState<boolean>(false);

  const [activeArticleForModal, setActiveArticleForModal] = useState<MobilityNewsArticle | null>(null);
  const [articleSummaryData, setArticleSummaryData] = useState<AiSummaryResult | null>(null);
  const [isArticleSummaryLoading, setIsArticleSummaryLoading] = useState<boolean>(false);
  const [isArticleSummaryModalOpen, setIsArticleSummaryModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (selectedCountryFilter) {
      setActiveCountry(selectedCountryFilter);
    }
  }, [selectedCountryFilter]);

  useEffect(() => {
    setSearchResultsSummary(null);
  }, [activeCountry, activeCategory, searchQuery]);

  const fetchMobilityNews = async (countryCode: string, query?: string) => {
    setIsLoading(true);
    setLoadError('');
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
      throw new Error('Could not load official updates right now.');
    } catch {
      setLoadError('Could not load updates right now. Please check your internet connection and tap Refresh.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMobilityNews(activeCountry, searchQuery);
  }, [activeCountry]);

  const displayedArticles = (newsData?.articles || []).filter((article) => {
    if (viewSavedOnly && !savedArticleIds.includes(article.id)) return false;
    if (activeCategory !== 'ALL' && article.category !== activeCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.affectedVisas.some((v) => v.toLowerCase().includes(q)) ||
        article.authority.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleGenerateSearchResultsSummary = async () => {
    setIsGeneratingSearchSummary(true);
    try {
      const targetCountryObj = COUNTRY_OPTIONS.find((c) => c.code === activeCountry);
      const res = await fetch('/api/ai/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'NEWS_SEARCH_RESULTS',
          query: searchQuery || 'Latest Visa Updates',
          countryCode: activeCountry,
          countryName: targetCountryObj?.name || 'All 10 Countries',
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
      throw new Error('Summary failed');
    } catch {
      setSearchResultsSummary({
        title: `Summary: ${searchQuery || (activeCountry !== 'ALL' ? activeCountry : 'All 10 Countries')}`,
        executiveSummary: `You are looking at ${displayedArticles.length} official government updates. Always check the official government website link before paying any fee or submitting an application.`,
        keyTakeaways: [
          `${displayedArticles.length} updates match your current filter.`,
          'All numbers come from official government immigration websites.',
          'Check job-offer requirements carefully before picking a route.'
        ],
        actionableInsights: [
          'Compare these rules against your entered details in Check Your Eligibility.',
          'Check the official government website link on any route you plan to apply for.'
        ],
        riskAlerts: [
          'Government fees and minimum salaries can change without long notice.'
        ],
        affectedCategoriesOrVisas: ['Work Visas', 'Permanent Residency', 'Graduate Visas'],
        synthesizedAt: new Date().toISOString()
      });
    } finally {
      setIsGeneratingSearchSummary(false);
    }
  };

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
      throw new Error('Article summary failed');
    } catch {
      setArticleSummaryData({
        title: `Simple Summary: ${article.title}`,
        executiveSummary: `${article.summary} Published by ${article.authority} (${article.date}).`,
        keyTakeaways: article.keyTakeaways || [
          `Source: ${article.authority}.`,
          `Routes affected: ${article.affectedVisas.join(', ')}.`
        ],
        actionableInsights: [
          `Read the full official details on ${article.authority}: ${article.officialUrl}`,
          'Check whether your saved profile details meet these updated rules.'
        ],
        riskAlerts: [
          'Confirm all fees and rules on the official website before you apply.'
        ],
        affectedCategoriesOrVisas: article.affectedVisas,
        synthesizedAt: new Date().toISOString()
      });
    } finally {
      setIsArticleSummaryLoading(false);
    }
  };

  const toggleSaveArticle = (id: string) => {
    setSavedArticleIds((prev) => {
      const updated = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      if (typeof window !== 'undefined') {
        localStorage.setItem(LOCAL_STORAGE_SAVED_ARTICLES, JSON.stringify(updated));
      }
      return updated;
    });
  };

  const handleCopyArticle = (article: MobilityNewsArticle) => {
    const text = `[Reloka Immigration News] ${article.title} (${article.authority}, ${article.date}): ${article.summary} - Official source: ${article.officialUrl}`;
    navigator.clipboard.writeText(text);
    setCopiedId(article.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const getImpactBadge = (level: 'HIGH' | 'MEDIUM' | 'INFO') => {
    switch (level) {
      case 'HIGH':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-800 text-xs font-bold">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Big Change</span>
          </span>
        );
      case 'MEDIUM':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-800 text-xs font-bold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Updated Rule</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-800 text-xs font-bold">
            <Info className="w-3.5 h-3.5" />
            <span>Official Note</span>
          </span>
        );
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'POLICY_ALERT':
        return 'Rule Change';
      case 'SALARY_THRESHOLD':
        return 'Salary & Money Rule';
      case 'QUOTA_UPDATE':
        return 'Draw & Cap Update';
      case 'STUDENT_PSWP':
        return 'Graduate Visa';
      case 'TECH_TALENT':
        return 'Skilled & Tech Visa';
      default:
        return 'Official Update';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold">
              <Newspaper className="w-3.5 h-3.5" />
              <span>Official Government Websites Only</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Immigration News & Rule Changes
            </h1>
            <p className="text-slate-200 text-base leading-relaxed">
              Recent visa rule changes, salary minimums, savings updates, and processing times across all 10 Reloka countries.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-white/10 border border-white/15 p-4 rounded-2xl shrink-0">
            <div className="text-center px-3 border-r border-white/15">
              <span className="block text-2xl font-black text-white">10</span>
              <span className="text-xs text-slate-200 font-semibold">Countries</span>
            </div>
            <div className="text-center px-3">
              <span className="block text-2xl font-black text-blue-200">{savedArticleIds.length}</span>
              <span className="text-xs text-slate-200 font-semibold">Saved</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Country Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
            {COUNTRY_OPTIONS.map((c) => {
              const isSelected = activeCountry === c.code;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => {
                    setActiveCountry(c.code);
                    if (onSelectCountryFilter) onSelectCountryFilter(c.code);
                  }}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <span>{c.flag}</span>
                  <span>{c.name}</span>
                </button>
              );
            })}
          </div>

          {/* Saved & Refresh Buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setViewSavedOnly(!viewSavedOnly)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                viewSavedOnly
                  ? 'bg-amber-500 text-white border-amber-600'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>Saved ({savedArticleIds.length})</span>
            </button>

            <button
              type="button"
              onClick={() => fetchMobilityNews(activeCountry, searchQuery)}
              disabled={isLoading}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 text-white text-sm font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              <span>{isLoading ? 'Checking...' : 'Refresh Updates'}</span>
            </button>
          </div>
        </div>

        {/* Search Input + Topic Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') fetchMobilityNews(activeCountry, searchQuery);
              }}
              placeholder="Search updates (e.g. Express Entry, UK salary, Blue Card)..."
              className="w-full min-h-[44px] pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="md:col-span-6 flex items-center gap-1.5 overflow-x-auto">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Friendly Error Banner */}
      {loadError && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 flex items-start gap-3 text-rose-900 dark:text-rose-100 text-base">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <span>{loadError}</span>
        </div>
      )}

      {/* Simple Summary Trigger */}
      <AiSummaryCard
        summaryData={searchResultsSummary}
        isLoading={isGeneratingSearchSummary}
        onGenerate={handleGenerateSearchResultsSummary}
        onOpenModal={() => setIsGlobalSummaryModalOpen(true)}
        searchLabel={
          searchQuery
            ? `"${searchQuery}" Updates`
            : `${activeCountry !== 'ALL' ? activeCountry : 'All 10 Countries'} Updates`
        }
        countLabel={`${displayedArticles.length} updates`}
      />

      {/* Country Overview Note */}
      {newsData && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                What Changed: {newsData.countryName}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Last checked: {newsData.lastRefreshed ? newsData.lastRefreshed.split('T')[0] : LAST_CHECKED_DATE}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 text-xs font-bold border border-emerald-200 dark:border-emerald-800">
              <Check className="w-3.5 h-3.5" />
              <span>Official Government Websites</span>
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-800/60 text-base text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
            {newsData.executiveBriefing}
          </div>

          {newsData.sources && newsData.sources.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold uppercase text-slate-500">
                Official Government Links:
              </span>
              <div className="flex flex-wrap gap-2">
                {newsData.sources.map((src, idx) => (
                  <a
                    key={idx}
                    href={src.uri}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 text-sm font-semibold text-blue-700 dark:text-blue-300 border border-slate-200 dark:border-slate-700 transition-colors"
                  >
                    <span>{src.title}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Articles List */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-blue-600" />
            <span>Latest Updates ({displayedArticles.length})</span>
          </h2>
          {activeCountry !== 'ALL' && onNavigateToPathway && (
            <button
              type="button"
              onClick={() => onNavigateToPathway(activeCountry)}
              className="min-h-[44px] px-3 text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Check {activeCountry} Eligibility</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {displayedArticles.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 text-center space-y-3">
            <CalmEmptyStateIllustration />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {viewSavedOnly ? 'No Saved Updates Yet' : 'No Updates Match Your Filter'}
            </h3>
            <p className="text-base text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              {viewSavedOnly
                ? 'Tap the bookmark icon on any update to save it here.'
                : 'Try selecting another country, topic, or clearing your search words.'}
            </p>
            {viewSavedOnly && (
              <button
                type="button"
                onClick={() => setViewSavedOnly(false)}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold cursor-pointer"
              >
                Show All Updates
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
                  className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <RouteDestinationVisual
                      countryCode={article.countryCode}
                      flagEmoji={FLAG_MAP[article.countryCode] || '🌐'}
                      countryName={article.countryName}
                      heightClass="h-24"
                    />
                    {/* Top Row */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {getImpactBadge(article.impactLevel)}
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold">
                          {getCategoryLabel(article.category)}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleSaveArticle(article.id)}
                          aria-label={isSaved ? 'Remove from saved' : 'Save update'}
                          className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                            isSaved
                              ? 'text-amber-600 bg-amber-50 dark:bg-amber-950/60'
                              : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {isSaved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyArticle(article)}
                          aria-label="Copy link"
                          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                          {isCopied ? <Check className="w-5 h-5 text-emerald-500" /> : <Share2 className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    {/* Title */}
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {article.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mt-1">
                        <span className="font-bold text-slate-700 dark:text-slate-300">{article.authority}</span>
                        <span>•</span>
                        <span>Last checked: {article.date}</span>
                        <span>•</span>
                        <span className="text-blue-600 dark:text-blue-400 font-bold">{article.countryName}</span>
                      </div>
                    </div>

                    {/* Summary */}
                    <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                      {article.summary}
                    </p>

                    {/* Key Points */}
                    {article.keyTakeaways && article.keyTakeaways.length > 0 && (
                      <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1.5">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Main Numbers & Rules:
                        </p>
                        <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                          {article.keyTakeaways.map((takeaway, tIdx) => (
                            <li key={tIdx} className="flex items-start gap-2">
                              <span className="text-blue-600 font-bold">•</span>
                              <span>{takeaway}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Affected Routes */}
                    {article.affectedVisas && article.affectedVisas.length > 0 && (
                      <div className="space-y-1 pt-1">
                        <span className="text-xs font-bold uppercase text-slate-500">
                          Routes Affected:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {article.affectedVisas.map((v, vIdx) => (
                            <span
                              key={vIdx}
                              className="px-2.5 py-0.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-blue-200 text-xs font-bold border border-blue-200 dark:border-blue-900"
                            >
                              {v}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={article.officialUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 dark:text-blue-300 hover:underline"
                    >
                      <span>Official Website</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleOpenArticleSummary(article)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-950 hover:bg-blue-100 text-blue-700 dark:text-blue-300 text-sm font-bold flex items-center gap-1.5 transition-colors border border-blue-200 dark:border-blue-800 cursor-pointer"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Simple Summary</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Disclaimer Footer */}
      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-sm sm:text-base text-amber-950 dark:text-amber-100 leading-relaxed">
          {STANDARD_DISCLAIMER}
        </p>
      </div>

      {isArticleSummaryModalOpen && (
        <AiSummaryModal
          isOpen={isArticleSummaryModalOpen}
          onClose={() => setIsArticleSummaryModalOpen(false)}
          summaryData={articleSummaryData}
          isLoading={isArticleSummaryLoading}
          onRegenerate={() => activeArticleForModal && handleOpenArticleSummary(activeArticleForModal)}
          sourceLabel={activeArticleForModal?.title || 'Immigration Update'}
          sourceUrl={activeArticleForModal?.officialUrl}
        />
      )}

      {isGlobalSummaryModalOpen && (
        <AiSummaryModal
          isOpen={isGlobalSummaryModalOpen}
          onClose={() => setIsGlobalSummaryModalOpen(false)}
          summaryData={searchResultsSummary}
          isLoading={isGeneratingSearchSummary}
          onRegenerate={handleGenerateSearchResultsSummary}
          sourceLabel={`${displayedArticles.length} updates for ${activeCountry !== 'ALL' ? activeCountry : 'All 10 Countries'}`}
        />
      )}
    </div>
  );
};
