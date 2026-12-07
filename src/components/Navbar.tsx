import React, { useState } from 'react';
import {
  Compass,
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
  Info,
  Mail,
  Menu,
  X
} from 'lucide-react';
import { RelocationProfile } from '../types';
import { ORIGIN_COUNTRIES, getOriginCountry } from '../data/originCountries';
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

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  userProfile,
  onOpenOnboarding,
  onUpdateOriginCountry,
  selectedCountryFilter,
  setSelectedCountryFilter
}) => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const { user, signOut } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeOrigin = getOriginCountry(userProfile.nationality || userProfile.localCurrency || 'NGA');

  const navItems = [
    { id: 'eligibility', label: t('nav.eligibility', 'Check Your Eligibility'), icon: Compass },
    { id: 'documents', label: t('nav.documents', 'My Documents'), icon: FileText },
    { id: 'news', label: t('nav.news', 'Immigration News'), icon: Newspaper },
    { id: 'coach', label: t('nav.coach', 'Ask a Question'), icon: MessageCircleQuestion },
    { id: 'directory', label: t('nav.directory', 'Schools & Employers'), icon: Building2 },
    { id: 'blog', label: t('nav.blog', 'Guides'), icon: BookOpen },
    { id: 'tutorials', label: t('nav.tutorials', 'Videos'), icon: Tv },
    { id: 'about', label: t('nav.about', 'About'), icon: Info },
    { id: 'contact', label: t('nav.contact', 'Contact'), icon: Mail }
  ];

  const handleNavSelect = (tabId: string) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 shadow-sm transition-colors duration-200">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[68px] py-2 gap-2">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavSelect('eligibility')}
            className="flex items-center space-x-2.5 text-left min-h-[44px] cursor-pointer shrink-0"
          >
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-sm shrink-0">
              R
            </div>
            <div>
              <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900 dark:text-white block leading-none">
                RELOKA
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block font-medium mt-0.5">
                {t('app.tagline', 'Simple Immigration & Visa Guide')}
              </span>
            </div>
          </button>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Home Country Selector (Desktop) */}
            <div className="hidden lg:flex items-center space-x-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 min-h-[44px] text-sm">
              <span className="text-base shrink-0">{activeOrigin.flagEmoji}</span>
              <select
                aria-label="Home Country"
                value={activeOrigin.code}
                onChange={(e) => onUpdateOriginCountry?.(e.target.value)}
                className="bg-transparent text-slate-900 dark:text-slate-100 font-semibold focus:outline-none cursor-pointer max-w-[130px] text-sm"
              >
                {ORIGIN_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code} className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">
                    {c.flagEmoji} {c.name} ({c.currency})
                  </option>
                ))}
              </select>
            </div>

            {/* Target Country Filter (Desktop) */}
            <div className="hidden xl:flex items-center space-x-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 min-h-[44px] text-sm">
              <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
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
                  <option key={c.code} value={c.code} className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">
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
              className="min-h-[44px] flex items-center gap-2 bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 text-white text-sm font-bold px-3 sm:px-4 rounded-xl transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{t('header.profile', 'Your Details')}</span>
              <span className="sm:hidden">Details</span>
            </button>

            {/* Sign In / Out (Desktop) */}
            {user ? (
              <button
                type="button"
                onClick={() => signOut()}
                title="Sign out"
                aria-label="Sign out"
                className="hidden sm:flex min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-slate-600 hover:text-rose-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 items-center justify-center cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsAuthModalOpen(true)}
                className="hidden sm:flex min-h-[44px] items-center gap-1.5 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-sm font-bold px-3.5 rounded-xl transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-1.5 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavSelect(item.id)}
                className={`min-h-[44px] flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs'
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
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 space-y-4 max-h-[80vh] overflow-y-auto shadow-xl">
          {/* Mobile Country Filters */}
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                Home Country
              </label>
              <select
                value={activeOrigin.code}
                onChange={(e) => onUpdateOriginCountry?.(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold"
              >
                {ORIGIN_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flagEmoji} {c.name} ({c.currency})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                Country Filter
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

          {/* Mobile Menu Links */}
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
                      ? 'bg-blue-600 text-white'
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
            ) : (
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsAuthModalOpen(true);
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center gap-2 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In / Save</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Auth Modal */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </header>
  );
};
