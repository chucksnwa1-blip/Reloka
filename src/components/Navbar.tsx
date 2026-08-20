import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Compass, 
  FileText, 
  Building2, 
  ShieldCheck, 
  Home, 
  Bot, 
  Database, 
  Globe, 
  UserCheck, 
  SlidersHorizontal,
  Sun,
  Moon,
  Tv,
  LogIn,
  LogOut,
  User as UserIcon,
  CloudCheck,
  BookOpen,
  Newspaper,
  Scale,
  MapPin
} from 'lucide-react';
import { RelocationProfile } from '../types';
import { ORIGIN_COUNTRIES, getOriginCountry } from '../data/originCountries';
import { useTheme } from '../ThemeContext';
import { useLanguage } from '../LanguageContext';
import { useAuth } from '../AuthContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { AuthModal } from './AuthModal';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userProfile: RelocationProfile;
  onOpenOnboarding: () => void;
  onOpenAttorneyPortal?: () => void;
  onOpenPartnerPortal?: (tab?: 'UNIVERSITY' | 'EMPLOYER' | 'ATTORNEY') => void;
  onUpdateOriginCountry?: (originCode: string) => void;
  pendingApplicationsCount?: number;
  selectedCountryFilter: string;
  setSelectedCountryFilter: (country: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  userProfile,
  onOpenOnboarding,
  onOpenAttorneyPortal,
  onOpenPartnerPortal,
  onUpdateOriginCountry,
  pendingApplicationsCount = 0,
  selectedCountryFilter,
  setSelectedCountryFilter
}) => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const { user, signOut, loading } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const activeOrigin = getOriginCountry(userProfile.nationality || userProfile.localCurrency || 'IND');

  const navItems = [
    { id: 'eligibility', label: t('nav.eligibility', 'Eligibility & Pathways'), icon: Compass, badge: t('badge.aiEngine', 'AI Engine') },
    { id: 'news', label: t('nav.news', 'Global Mobility News'), icon: Newspaper, badge: t('badge.liveSearch', 'Live Search') },
    { id: 'documents', label: t('nav.documents', 'Document & PoF Vault'), icon: FileText, badge: t('badge.ocr', 'OCR') },
    { id: 'directory', label: t('nav.directory', 'Accredited Placement'), icon: Building2 },
    { id: 'escrow', label: t('nav.escrow', 'Escrow Marketplace'), icon: ShieldCheck, badge: t('badge.protected', 'Protected') },
    { id: 'settlement', label: t('nav.settlement', 'Post-Arrival Concierge'), icon: Home },
    { id: 'blog', label: t('nav.blog', 'Luxembourg & Reloka Guide'), icon: BookOpen, badge: t('badge.luxGuide', '6 Guides') },
    { id: 'coach', label: t('nav.coach', 'AI Migration Coach'), icon: Bot, badge: t('badge.gemini', 'Gemini') },
    { id: 'tutorials', label: t('nav.tutorials', 'Video Tutorials'), icon: Tv, badge: '4 Guides' },
    { id: 'system', label: t('nav.system', 'System Architecture'), icon: Database, badge: t('badge.api', 'API') }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 shadow-sm transition-colors duration-200">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Platform Name */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-extrabold text-xl shadow-sm">
              R
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-2xl tracking-tight text-slate-900 dark:text-white">
                  RELOKA<span className="text-blue-600 underline decoration-2 underline-offset-4">ENGINE</span>
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 uppercase tracking-wider">
                  {t('app.activeBadge', 'v1.0 ACTIVE')}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block font-medium">
                {t('app.tagline', 'AI-Native Global Migration & Placement Engine')}
              </p>
            </div>
          </div>

          {/* User Profile Quick Bar, Language Switcher, Dark Mode Toggle, Origin Country & Target Filter */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Origin Talent Country & Home Currency Filter */}
            <div className="hidden md:flex items-center space-x-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-700 dark:text-slate-300 shadow-2xs">
              <span className="text-sm shrink-0">{activeOrigin.flagEmoji}</span>
              <span className="font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] hidden xl:inline">
                Origin:
              </span>
              <select
                value={activeOrigin.code}
                onChange={(e) => {
                  if (onUpdateOriginCountry) {
                    onUpdateOriginCountry(e.target.value);
                  }
                }}
                className="bg-transparent text-slate-900 dark:text-slate-100 font-bold focus:outline-none cursor-pointer max-w-[130px] truncate text-xs"
                title={`Talent Origin: ${activeOrigin.name} (${activeOrigin.currency})`}
              >
                {ORIGIN_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code} className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">
                    {c.flagEmoji} {c.name} ({c.currency})
                  </option>
                ))}
              </select>
            </div>

            {/* Target Country Filter */}
            <div className="hidden lg:flex items-center space-x-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-700 dark:text-slate-300">
              <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
                {t('header.target', 'Target:')}
              </span>
              <select
                value={selectedCountryFilter}
                onChange={(e) => setSelectedCountryFilter(e.target.value)}
                className="bg-transparent text-slate-900 dark:text-slate-100 font-bold focus:outline-none cursor-pointer"
              >
                <option value="ALL" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">{t('header.allDestinations', 'All Global Destinations')}</option>
                <option value="CAN" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">🇨🇦 Canada</option>
                <option value="DEU" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">🇩🇪 Germany</option>
                <option value="GBR" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">🇬🇧 United Kingdom</option>
                <option value="LUX" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">🇱🇺 Luxembourg</option>
                <option value="PRT" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">🇵🇹 Portugal</option>
                <option value="USA" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">🇺🇸 United States</option>
                <option value="AUS" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">🇦🇺 Australia</option>
                <option value="NLD" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">🇳🇱 Netherlands</option>
                <option value="IRL" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">🇮🇪 Ireland</option>
                <option value="ARE" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">🇦🇪 United Arab Emirates</option>
              </select>
            </div>

            {/* i18n Language Switcher */}
            <LanguageSwitcher />

            {/* Direct Partner Portal (Universities, Employers & Attorneys) Onboarding Trigger */}
            {(onOpenPartnerPortal || onOpenAttorneyPortal) && (
              <button
                onClick={() => onOpenPartnerPortal ? onOpenPartnerPortal('UNIVERSITY') : onOpenAttorneyPortal?.()}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 hover:bg-indigo-100 dark:hover:bg-indigo-900/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-bold transition-all active:scale-95 cursor-pointer"
                title="For Universities, Employers & Legal Professionals / Partner Portal"
              >
                <Building2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span className="hidden xl:inline">Partner Portal</span>
                <span className="xl:hidden hidden sm:inline">Partners</span>
                {pendingApplicationsCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-indigo-600 text-white text-[9px] font-mono font-black">
                    {pendingApplicationsCount}
                  </span>
                )}
              </button>
            )}

            {/* Dark Mode Toggle Button */}
            <button
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle Theme"
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all flex items-center justify-center active:scale-95 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>

            {/* Profile & Cloud Auth Button */}
            {user ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={onOpenOnboarding}
                  className="flex items-center space-x-2.5 bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 text-white text-xs font-semibold px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl transition-all shadow-sm border border-slate-800 dark:border-blue-500 active:scale-95 cursor-pointer"
                  title="Edit Migration Profile"
                >
                  <div className="w-5 h-5 rounded-full bg-emerald-500 text-white font-black text-[10px] flex items-center justify-center shrink-0">
                    {user.displayName ? user.displayName[0].toUpperCase() : user.email ? user.email[0].toUpperCase() : 'U'}
                  </div>
                  <div className="text-left hidden sm:block">
                    <p className="font-bold text-white leading-none truncate max-w-[110px]">
                      {user.displayName || userProfile.fullName || 'My Account'}
                    </p>
                    <p className="text-[10px] text-emerald-300 dark:text-emerald-200 leading-none mt-1 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>Cloud Synced</span>
                    </p>
                  </div>
                  <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 dark:text-blue-200 ml-1" />
                </button>

                <button
                  onClick={() => signOut()}
                  title="Sign out of Firebase"
                  className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-slate-600 hover:text-rose-600 dark:text-slate-300 dark:hover:text-rose-400 border border-slate-200 dark:border-slate-700 transition-all active:scale-95 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3.5 py-2 sm:py-2.5 rounded-xl transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sign In / Sync</span>
                  <span className="sm:hidden">Login</span>
                </button>

                <button
                  onClick={onOpenOnboarding}
                  title="Quick Profile Setup"
                  className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all active:scale-95 cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />


      {/* Navigation Tabs */}
      <div className="bg-slate-50 dark:bg-slate-900/90 border-t border-slate-200 dark:border-slate-800 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-1.5 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/80'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-blue-600 rounded-xl shadow-xs"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  />
                )}
                <span className="relative z-10 flex items-center space-x-2">
                  <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-bold uppercase transition-colors ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

