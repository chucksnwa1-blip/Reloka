import React, { useState } from 'react';
import {
  Home,
  Compass,
  ListChecks,
  FileText,
  Building2,
  Globe,
  SlidersHorizontal,
  Sun,
  Moon,
  Tv,
  LogIn,
  LogOut,
  BookOpen,
  Newspaper,
  MessageCircleQuestion,
  ShieldAlert,
  Info,
  Mail,
  Menu,
  X,
  FileDown,
  Shield
} from 'lucide-react';
import { RelocationProfile } from '../types';
import {
  ORIGIN_COUNTRIES,
  PRIMARY_ORIGIN_CODES,
  getOriginCountry
} from '../data/originCountries';
import { useTheme } from '../ThemeContext';
import { useLanguage } from '../LanguageContext';
import { useAuth } from '../AuthContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { AuthModal } from './AuthModal';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userProfile: RelocationProfile;
  onOpenOnboarding: () => void;
  onUpdateOriginCountry?: (originCode: string) => void;
  selectedCountryFilter: string;
  setSelectedCountryFilter: (country: string) => void;
  onOpenAccountData?: () => void;
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

const DESTINATION_COUNTRIES = [
  { code: 'CAN', label: '🇨🇦 Canada' },
  { code: 'DEU', label: '🇩🇪 Germany' },
  { code: 'GBR', label: '🇬🇧 United Kingdom' },
  { code: 'LUX', label: '🇱🇺 Luxembourg' },
  { code: 'NLD', label: '🇳🇱 Netherlands' },
  { code: 'IRL', label: '🇮🇪 Ireland' },
  { code: 'PRT', label: '🇵🇹 Portugal' },
  { code: 'AUS', label: '🇦🇺 Australia' },
  { code: 'USA', label: '🇺🇸 United States' },
  { code: 'ARE', label: '🇦🇪 UAE' }
];

const FEATURED_ORIGINS = ORIGIN_COUNTRIES.filter((c) => PRIMARY_ORIGIN_CODES.includes(c.code));
const OTHER_ORIGINS = ORIGIN_COUNTRIES.filter((c) => !PRIMARY_ORIGIN_CODES.includes(c.code));

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  userProfile,
  onOpenOnboarding,
  onUpdateOriginCountry,
  selectedCountryFilter,
  setSelectedCountryFilter,
  onOpenAccountData,
  onOpenPrivacy,
  onOpenTerms
}) => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const { user, signOut } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeOrigin = getOriginCountry(userProfile.nationality || userProfile.localCurrency || 'NGA');

  const navItems = [
    { id: 'home', label: t('nav.home', 'Home'), icon: Home },
    { id: 'eligibility', label: t('nav.eligibility', 'Check Eligibility'), icon: Compass },
    { id: 'journey', label: t('nav.journey', 'Step-by-Step Guide'), icon: ListChecks },
    { id: 'roadmap', label: t('nav.roadmap', 'My Roadmap (PDF)'), icon: FileDown },
    { id: 'documents', label: t('nav.documents', 'My Documents'), icon: FileText },
    { id: 'news', label: t('nav.news', 'Immigration News'), icon: Newspaper },
    { id: 'directory', label: t('nav.directory', 'Schools & Employers'), icon: Building2 },
    { id: 'coach', label: t('nav.coach', 'Ask a Question'), icon: MessageCircleQuestion },
    { id: 'avoid-scams', label: t('nav.avoidScams', 'Avoid Scams'), icon: ShieldAlert },
    { id: 'blog', label: t('nav.blog', 'Guides'), icon: BookOpen },
    { id: 'tutorials', label: t('nav.tutorials', 'Videos'), icon: Tv },
    { id: 'about', label: t('nav.about', 'About'), icon: Info },
    { id: 'contact', label: t('nav.contact', 'Contact'), icon: Mail }
  ];

  const handleNavSelect = (tabId: string) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 shadow-xs transition-colors duration-200">
      {/* Compact Top Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[58px] sm:min-h-[64px] py-1.5 gap-2">
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleNavSelect('home')}
            className="flex items-center space-x-2.5 text-left min-h-[44px] cursor-pointer shrink-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#0f3d5e] rounded-xl flex items-center justify-center text-white font-extrabold text-lg sm:text-xl shadow-xs shrink-0">
              R
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-2xl tracking-tight text-[#0f3d5e] dark:text-white block leading-none">
                RELOKA
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block font-medium mt-0.5">
                {t('app.tagline', 'Simple Immigration & Visa Guide')}
              </span>
            </div>
          </button>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Home Country Selector (Desktop) */}
            <div className="hidden lg:flex items-center space-x-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 min-h-[44px] text-sm shrink-0">
              <span className="text-base shrink-0">{activeOrigin.flagEmoji}</span>
              <select
                aria-label="Where are you from?"
                value={activeOrigin.code}
                onChange={(e) => onUpdateOriginCountry?.(e.target.value)}
                className="bg-transparent text-slate-900 dark:text-slate-100 font-semibold focus:outline-none cursor-pointer max-w-[140px] text-sm"
              >
                <optgroup label="Featured countries">
                  {FEATURED_ORIGINS.map((c) => (
                    <option
                      key={c.code}
                      value={c.code}
                      className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    >
                      {c.flagEmoji} {c.name} ({c.currency})
                    </option>
                  ))}
                </optgroup>
                <optgroup label="More countries">
                  {OTHER_ORIGINS.map((c) => (
                    <option
                      key={c.code}
                      value={c.code}
                      className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    >
                      {c.flagEmoji} {c.name} ({c.currency})
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            {/* Target Country Filter (Desktop) */}
            <div className="hidden xl:flex items-center space-x-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 min-h-[44px] text-sm">
              <Globe className="w-4 h-4 text-[#0d5c63] dark:text-teal-400 shrink-0" />
              <select
                aria-label="Filter by country"
                value={selectedCountryFilter}
                onChange={(e) => setSelectedCountryFilter(e.target.value)}
                className="bg-transparent text-slate-900 dark:text-slate-100 font-semibold focus:outline-none cursor-pointer text-sm"
              >
                <option value="ALL" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">
                  {t('header.allDestinations', 'All 10 Countries')}
                </option>
                {DESTINATION_COUNTRIES.map((c) => (
                  <option
                    key={c.code}
                    value={c.code}
                    className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>

            <div className="hidden md:block">
              <PWAInstallButton />
            </div>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              aria-label="Toggle dark mode"
              className="min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors flex items-center justify-center cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-600" />
              )}
            </button>

            {/* Your Details Button */}
            <button
              type="button"
              onClick={onOpenOnboarding}
              className="min-h-[44px] flex items-center gap-2 bg-[#0f3d5e] hover:bg-[#0c314d] text-white text-sm font-bold px-3 sm:px-4 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{t('header.profile', 'Your Details')}</span>
              <span className="sm:hidden">Details</span>
            </button>

            {/* Sign In / My Data / Out (Desktop) */}
            {user ? (
              <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                {onOpenAccountData && (
                  <button
                    type="button"
                    onClick={onOpenAccountData}
                    title="My Account & Data"
                    className="min-h-[44px] flex items-center gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 px-3 text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    <Shield className="w-4 h-4 shrink-0" />
                    <span>My Data</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => signOut()}
                  title="Sign out"
                  aria-label="Sign out"
                  className="min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-slate-600 hover:text-rose-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 flex items-center justify-center cursor-pointer shrink-0"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsAuthModalOpen(true)}
                className="hidden sm:flex min-h-[44px] items-center gap-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-[#0f3d5e] dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-sm font-bold px-3.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <LogIn className="w-4 h-4 shrink-0" />
                <span>Sign In</span>
              </button>
            )}

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              className="md:hidden min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-800 dark:text-slate-100 cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Navigation Tabs */}
      <nav aria-label="Main navigation" className="hidden md:block bg-slate-50 dark:bg-slate-900/90 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-1 py-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavSelect(item.id)}
                className={`min-h-[44px] flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0f3d5e] text-white shadow-xs'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Slide-Down Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 space-y-4 max-h-[82vh] overflow-y-auto shadow-xl">
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                Where are you from?
              </label>
              <select
                value={activeOrigin.code}
                onChange={(e) => onUpdateOriginCountry?.(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold"
              >
                <optgroup label="Featured countries">
                  {FEATURED_ORIGINS.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flagEmoji} {c.name} ({c.currency})
                    </option>
                  ))}
                </optgroup>
                <optgroup label="More countries">
                  {OTHER_ORIGINS.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flagEmoji} {c.name} ({c.currency})
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                Destination Filter
              </label>
              <select
                value={selectedCountryFilter}
                onChange={(e) => setSelectedCountryFilter(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold"
              >
                <option value="ALL">All 10 Countries</option>
                {DESTINATION_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavSelect(item.id)}
                  className={`min-h-[48px] w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-bold text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0f3d5e] text-white'
                      : 'text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <LanguageSwitcher />
            <PWAInstallButton />
            {user ? (
              <div className="flex flex-wrap items-center gap-2">
                {onOpenAccountData && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenAccountData();
                    }}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-sm flex items-center gap-2 cursor-pointer"
                  >
                    <Shield className="w-4 h-4" />
                    <span>My Data</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    signOut();
                    setIsMobileMenuOpen(false);
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsAuthModalOpen(true);
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0f3d5e] text-white font-bold text-sm flex items-center gap-2 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In / Save</span>
              </button>
            )}
          </div>
        </div>
      )}

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
      />
    </header>
  );
};
