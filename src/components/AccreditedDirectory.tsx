import React, { useState } from 'react';
import {
  Building2,
  GraduationCap,
  Briefcase,
  Scale,
  Search,
  Filter,
  CheckCircle2,
  MapPin,
  Globe,
  ExternalLink,
  Award,
  AlertCircle,
  Info
} from 'lucide-react';
import {
  UniversityInstitution,
  SponsoringEmployer,
  ImmigrationExpert,
  TargetCountry,
  AiSummaryResult,
  ListingVerificationInfo
} from '../types';
import { SponsoringApplicationModal } from './SponsoringApplicationModal';
import { AiSummaryCard } from './AiSummaryCard';
import { AiSummaryModal } from './AiSummaryModal';
import { ListingVerificationBadge } from './ListingVerificationBadge';
import { ScamWarningBox } from './ScamWarningBox';
import { OFFICIAL_REGISTERS_BY_COUNTRY } from '../data/officialRegisters';
import { STANDARD_DISCLAIMER } from '../utils/immigrationRulesEngine';
import {
  UniversityCampusIllustration,
  LawyerInitialsBadge,
  CalmEmptyStateIllustration
} from './RelokaIllustrations';

interface AccreditedDirectoryProps {
  universities: UniversityInstitution[];
  employers: SponsoringEmployer[];
  experts: ImmigrationExpert[];
  selectedCountryFilter: string;
  onBookExpert: (expert: ImmigrationExpert) => void;
  onOpenAttorneyPortal?: () => void;
  onOpenPartnerWizard?: (tab: 'UNIVERSITY' | 'EMPLOYER' | 'ATTORNEY') => void;
  onNavigateAvoidScams?: () => void;
}

const COUNTRY_OPTIONS = [
  { code: 'ALL', label: 'All 10 Countries', flag: '🌐' },
  { code: 'CAN', label: 'Canada', flag: '🇨🇦' },
  { code: 'DEU', label: 'Germany', flag: '🇩🇪' },
  { code: 'GBR', label: 'United Kingdom', flag: '🇬🇧' },
  { code: 'LUX', label: 'Luxembourg', flag: '🇱🇺' },
  { code: 'NLD', label: 'Netherlands', flag: '🇳🇱' },
  { code: 'IRL', label: 'Ireland', flag: '🇮🇪' },
  { code: 'PRT', label: 'Portugal', flag: '🇵🇹' },
  { code: 'AUS', label: 'Australia', flag: '🇦🇺' },
  { code: 'USA', label: 'United States', flag: '🇺🇸' },
  { code: 'ARE', label: 'United Arab Emirates', flag: '🇦🇪' }
];

const VISA_EXPERTISE_OPTIONS = [
  { id: 'ALL', label: 'All Visa Areas' },
  { id: 'Express Entry', label: 'Canada Express Entry' },
  { id: 'EU Blue Card', label: 'EU Blue Card' },
  { id: 'Chancenkarte', label: 'Germany Opportunity Card' },
  { id: 'Skilled Worker', label: 'UK Skilled Worker' },
  { id: 'Study Permit', label: 'Student Visas' },
  { id: 'Digital Nomad', label: 'Portugal Digital Nomad (D8)' },
  { id: 'EB-2', label: 'US EB-2 NIW' }
];

const COUNTRY_LABEL_MAP: Record<string, string> = {
  CAN: '🇨🇦 Canada',
  DEU: '🇩🇪 Germany',
  GBR: '🇬🇧 United Kingdom',
  LUX: '🇱🇺 Luxembourg',
  NLD: '🇳🇱 Netherlands',
  IRL: '🇮🇪 Ireland',
  PRT: '🇵🇹 Portugal',
  AUS: '🇦🇺 Australia',
  USA: '🇺🇸 United States',
  ARE: '🇦🇪 UAE'
};

export const AccreditedDirectory: React.FC<AccreditedDirectoryProps> = ({
  universities,
  employers,
  experts,
  selectedCountryFilter: initialCountryFilter,
  onOpenAttorneyPortal,
  onOpenPartnerWizard,
  onNavigateAvoidScams
}) => {
  const [subTab, setSubTab] = useState<'UNIVERSITIES' | 'EMPLOYERS' | 'LAWYERS'>('UNIVERSITIES');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCountry, setActiveCountry] = useState<string>(initialCountryFilter || 'ALL');
  const [selectedExpertise, setSelectedExpertise] = useState<string>('ALL');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState<boolean>(false);
  const [selectedApplyingEmployer, setSelectedApplyingEmployer] = useState<SponsoringEmployer | null>(null);
  const [selectedUniChecklist, setSelectedUniChecklist] = useState<UniversityInstitution | null>(null);
  const [selectedLawyerNotice, setSelectedLawyerNotice] = useState<ImmigrationExpert | null>(null);

  const [showExampleListings, setShowExampleListings] = useState<boolean>(false);
  const [directorySummary, setDirectorySummary] = useState<AiSummaryResult | null>(null);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState<boolean>(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState<boolean>(false);

  const isStrictlyVerified = (v?: ListingVerificationInfo) =>
    Boolean(
      v?.isVerified &&
        v?.verifiedDate &&
        v?.verificationSourceName &&
        v?.verificationSourceUrl &&
        (v?.officialRegisterUrl || v?.verificationSourceUrl) &&
        v?.registerIdOrNumber
    );

  React.useEffect(() => {
    setDirectorySummary(null);
    setSummaryError(null);
  }, [subTab, activeCountry, searchQuery, selectedExpertise]);

  React.useEffect(() => {
    if (initialCountryFilter && initialCountryFilter !== activeCountry) {
      setActiveCountry(initialCountryFilter);
    }
  }, [initialCountryFilter]);

  const matchingUniversities = universities.filter((u) => {
    const matchCountry = activeCountry === 'ALL' || u.country === activeCountry;
    const matchSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.countryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.topPrograms.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCountry && matchSearch;
  });

  const verifiedUniversities = matchingUniversities.filter(
    (u) => !u.isSampleExample && isStrictlyVerified(u.verification)
  );
  const exampleUniversities = matchingUniversities.filter((u) => Boolean(u.isSampleExample));

  const matchingEmployers = employers.filter((e) => {
    const matchCountry = activeCountry === 'ALL' || e.country === activeCountry;
    const matchSearch =
      e.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.featuredJobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.sponsorshipTypes.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCountry && matchSearch;
  });

  const verifiedEmployers = matchingEmployers.filter(
    (e) => !e.isSampleExample && isStrictlyVerified(e.verification)
  );
  const exampleEmployers = matchingEmployers.filter((e) => Boolean(e.isSampleExample));

  const matchingExperts = experts.filter((ex) => {
    const matchCountry =
      activeCountry === 'ALL' || ex.countryFocus.includes(activeCountry as TargetCountry);
    const matchExpertise =
      selectedExpertise === 'ALL' ||
      ex.specialties.some((s) => s.toLowerCase().includes(selectedExpertise.toLowerCase()));
    const matchSearch =
      ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.accreditationBody.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.licenseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.specialties.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCountry && matchExpertise && matchSearch;
  });

  const verifiedExperts = matchingExperts.filter(
    (ex) => !ex.isSampleExample && isStrictlyVerified(ex.verification)
  );
  const exampleExperts = matchingExperts.filter((ex) => Boolean(ex.isSampleExample));

  const filteredUniversities = showExampleListings
    ? [...verifiedUniversities, ...exampleUniversities]
    : verifiedUniversities;
  const filteredEmployers = showExampleListings
    ? [...verifiedEmployers, ...exampleEmployers]
    : verifiedEmployers;
  const filteredExperts = showExampleListings
    ? [...verifiedExperts, ...exampleExperts]
    : verifiedExperts;

  const activeItems =
    subTab === 'UNIVERSITIES'
      ? filteredUniversities
      : subTab === 'EMPLOYERS'
      ? filteredEmployers
      : filteredExperts;

  const currentTabLabel =
    subTab === 'UNIVERSITIES'
      ? 'Schools & Universities'
      : subTab === 'EMPLOYERS'
      ? 'Sponsor Employers'
      : 'Legal Counsel Directory';

  const officialRegistersToShow =
    activeCountry === 'ALL'
      ? Object.values(OFFICIAL_REGISTERS_BY_COUNTRY)
      : OFFICIAL_REGISTERS_BY_COUNTRY[activeCountry as TargetCountry]
      ? [OFFICIAL_REGISTERS_BY_COUNTRY[activeCountry as TargetCountry]]
      : Object.values(OFFICIAL_REGISTERS_BY_COUNTRY);

  const handleGenerateDirectorySummary = async () => {
    setIsGeneratingSummary(true);
    setSummaryError(null);
    try {
      const targetCountryObj = COUNTRY_OPTIONS.find((c) => c.code === activeCountry);
      const res = await fetch('/api/ai/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'DIRECTORY_SEARCH_RESULTS',
          query: searchQuery || currentTabLabel,
          countryCode: activeCountry,
          countryName: targetCountryObj?.label || 'All 10 Countries',
          items: activeItems,
          customContext: { directoryType: subTab }
        })
      });

      if (res.ok) {
        const payload = await res.json();
        if (payload.success && payload.data) {
          setDirectorySummary(payload.data);
          return;
        }
      }
      throw new Error('Could not create summary');
    } catch {
      setSummaryError('Could not load a summary right now. You can browse the listings below.');
      setDirectorySummary({
        title: `Summary: ${currentTabLabel} (${activeItems.length} listed)`,
        executiveSummary: `You are viewing ${activeItems.length} sample listings in ${
          activeCountry !== 'ALL' ? activeCountry : 'all 10 countries'
        }. Direct applications and bookings through Reloka are coming soon — always check the official school, employer, or legal regulator website directly.`,
        keyTakeaways: [
          `Showing ${activeItems.length} sample entries matching your current filter.`,
          'Tuition ranges, salary bands, and post-study work lengths vary by program and country.',
          'Always check an employer sponsor license or lawyer registration number on the official government register.'
        ],
        actionableInsights: [
          'Compare tuition and living costs alongside your savings before choosing a country.',
          'Prepare your passport, degree transcripts, and language test results early.',
          'Confirm all fees and rules on the official government website.'
        ],
        riskAlerts: [
          'Never pay money to anyone claiming guaranteed visa approval.'
        ],
        affectedCategoriesOrVisas: ['Student Visas', 'Work Permits', 'Permanent Residence'],
        synthesizedAt: new Date().toISOString()
      });
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  return (
    <div className="space-y-6 py-4 sm:py-6">
      {/* Notice Banner */}
      <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-blue-950 dark:text-blue-100">
        <div className="flex items-start space-x-3">
          <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Official Registers First — Only Verified Listings Shown</p>
            <p className="text-xs sm:text-sm mt-0.5 leading-relaxed">
              Reloka does not recommend or endorse any school, employer, or lawyer unless they are checked against an official government register with a link and check date. Use the official government register links below to check any organization directly.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowExampleListings((prev) => !prev)}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-blue-300 dark:border-blue-700 bg-white dark:bg-slate-900 text-blue-800 dark:text-blue-200 font-bold text-xs sm:text-sm shrink-0 cursor-pointer"
        >
          {showExampleListings ? 'Hide example format' : 'Show example format'}
        </button>
      </div>

      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center space-x-2">
            <Building2 className="w-6 h-6 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>Schools, Employers &amp; Lawyers</span>
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Official government lists and verified listings across all 10 supported countries.
          </p>
        </div>

        {/* Sub-Tab Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-slate-50 dark:bg-slate-800/80 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          {[
            { id: 'UNIVERSITIES', label: 'Schools', icon: GraduationCap, count: filteredUniversities.length },
            { id: 'EMPLOYERS', label: 'Employers', icon: Briefcase, count: filteredEmployers.length },
            { id: 'LAWYERS', label: 'Lawyers', icon: Scale, count: filteredExperts.length }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id as any)}
                className={`min-h-[44px] flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded font-bold ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Country Filter Quick Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1 pr-1">
          <Globe className="w-4 h-4" />
          <span>Country:</span>
        </span>
        {COUNTRY_OPTIONS.map((c) => {
          const active = activeCountry === c.code;
          return (
            <button
              key={c.code}
              type="button"
              onClick={() => setActiveCountry(c.code)}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${
                active
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              <span>{c.flag}</span>
              <span>{c.label}</span>
            </button>
          );
        })}
      </div>

      {/* Search Input Bar */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, city, study field, or job role..."
              className="w-full min-h-[44px] pl-11 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-base text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-600 shadow-sm"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className={`min-h-[44px] px-4 py-3 rounded-2xl border text-sm font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
              showAdvancedFilters || selectedExpertise !== 'ALL'
                ? 'bg-blue-50 dark:bg-blue-950 border-blue-300 dark:border-blue-800 text-blue-700 dark:text-blue-300'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>

        {showAdvancedFilters && (
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                <Award className="w-4 h-4 text-blue-600" />
                <span>Visa Area</span>
              </label>
              <select
                value={selectedExpertise}
                onChange={(e) => setSelectedExpertise(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
              >
                {VISA_EXPERTISE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col justify-end">
              <button
                type="button"
                onClick={() => {
                  setSelectedExpertise('ALL');
                  setSearchQuery('');
                  setActiveCountry('ALL');
                }}
                className="w-full min-h-[44px] py-2 px-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Simple Summary Card */}
      {summaryError && (
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-sm text-amber-900 dark:text-amber-200">
          {summaryError}
        </div>
      )}

      <AiSummaryCard
        summaryData={directorySummary}
        isLoading={isGeneratingSummary}
        onGenerate={handleGenerateDirectorySummary}
        onOpenModal={() => setIsSummaryModalOpen(true)}
        searchLabel={`${currentTabLabel} (${activeCountry !== 'ALL' ? activeCountry : 'All 10 Countries'})`}
        countLabel={`${activeItems.length} listings shown`}
      />

      {/* SUB-TAB 1: UNIVERSITIES */}
      {subTab === 'UNIVERSITIES' && (
        <div className="space-y-6">
          <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <UniversityCampusIllustration />
              <div className="space-y-1.5 max-w-xl">
                <h3 className="text-base sm:text-lg font-black text-white">
                  Represent a recognized university or college?
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Applications are reviewed by Reloka before anything is shown.
                </p>
              </div>
            </div>

            {onOpenPartnerWizard && (
              <button
                type="button"
                onClick={() => onOpenPartnerWizard('UNIVERSITY')}
                className="min-h-[44px] px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center space-x-2 shrink-0 cursor-pointer"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Apply as a School</span>
              </button>
            )}
          </div>

          {filteredUniversities.length === 0 ? (
            <div className="p-6 sm:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-5">
              <div className="text-center space-y-2 max-w-xl mx-auto">
                <CalmEmptyStateIllustration />
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  No verified school listings added yet
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  We only show schools after checking their official study sponsor number. Check accredited schools directly on official government lists below:
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {officialRegistersToShow.map((reg) => (
                  <a
                    key={reg.countryCode}
                    href={reg.schoolRegisterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:border-blue-400 flex items-center justify-between gap-2 text-sm font-bold text-blue-700 dark:text-blue-400"
                  >
                    <span>{reg.countryName}: {reg.schoolRegisterName}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredUniversities.map((uni) => (
                <div
                  key={uni.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm"
                >
                  {uni.isSampleExample && (
                    <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 text-xs sm:text-sm font-extrabold text-amber-950 dark:text-amber-100">
                      Example only. Not a real recommendation.
                    </div>
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                        {uni.countryName}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2">{uni.name}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center space-x-1 mt-0.5">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>
                        {uni.city}, {uni.countryName}
                      </span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 dark:bg-slate-800/80 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-sm">
                    <div>
                      <p className="text-xs text-slate-500 font-bold uppercase">Approx. Tuition</p>
                      <p className="text-slate-900 dark:text-white font-bold mt-0.5">{uni.tuitionFeeRangeUSD}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-bold uppercase">Post-Study Work</p>
                      <p className="text-emerald-700 dark:text-emerald-400 font-bold mt-0.5">
                        Up to {uni.postStudyWorkPermitYears} Years (Check gov site)
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Example Programs
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {uni.topPrograms.map((prog, i) => (
                        <span
                          key={i}
                          className="text-xs bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium"
                        >
                          {prog}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <span>Typical intakes: {uni.intakeMonths.join(', ')}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedUniChecklist(uni)}
                      className="min-h-[44px] px-3 text-blue-600 dark:text-blue-400 hover:underline font-bold flex items-center space-x-1 cursor-pointer"
                    >
                      <span>View Application Checklist</span>
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>

                  <ListingVerificationBadge
                    itemType="SCHOOL"
                    itemId={uni.id}
                    itemName={uni.name}
                    countryCode={uni.country}
                    verification={uni.verification}
                    directWebsiteUrl={uni.officialWebsiteUrl}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: SPONSORING EMPLOYERS */}
      {subTab === 'EMPLOYERS' && (
        <div className="space-y-6">
          <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
            <div className="space-y-1.5 max-w-xl">
              <h3 className="text-base sm:text-lg font-black text-white">
                Hiring international workers with visa sponsorship?
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Applications are reviewed by Reloka before anything is shown. Job seekers should always check official sponsor registers on government websites.
              </p>
            </div>

            {onOpenPartnerWizard && (
              <button
                type="button"
                onClick={() => onOpenPartnerWizard('EMPLOYER')}
                className="min-h-[44px] px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center space-x-2 shrink-0 cursor-pointer"
              >
                <Briefcase className="w-4 h-4" />
                <span>Apply as an Employer</span>
              </button>
            )}
          </div>

          {filteredEmployers.length === 0 ? (
            <div className="p-6 sm:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-5">
              <div className="text-center space-y-2 max-w-xl mx-auto">
                <CalmEmptyStateIllustration />
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  No verified employer listings added yet
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Check official government sponsor lists directly to verify whether an employer holds a real sponsorship license:
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {officialRegistersToShow.map((reg) => (
                  <a
                    key={reg.countryCode}
                    href={reg.employerRegisterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:border-blue-400 flex items-center justify-between gap-2 text-sm font-bold text-blue-700 dark:text-blue-400"
                  >
                    <span>{reg.countryName}: {reg.employerRegisterName}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredEmployers.map((emp) => (
                <div
                  key={emp.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm"
                >
                  {emp.isSampleExample && (
                    <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 text-xs sm:text-sm font-extrabold text-amber-950 dark:text-amber-100">
                      Example only. Not a real recommendation.
                    </div>
                  )}
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">{emp.companyName}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center space-x-1 mt-0.5">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>
                        {emp.location} • {emp.industry}
                      </span>
                    </p>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                    <p className="text-xs font-bold uppercase text-blue-700 dark:text-blue-400">Example Role</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{emp.featuredJobTitle}</p>
                    <div className="flex justify-between text-xs sm:text-sm text-slate-600 dark:text-slate-300 pt-1.5 border-t border-slate-200 dark:border-slate-700">
                      <span>Typical Pay:</span>
                      <span className="text-emerald-700 dark:text-emerald-400 font-bold">{emp.salaryRangeUSD}</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Visa Routes Often Used
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {emp.sponsorshipTypes.map((type, i) => (
                        <span
                          key={i}
                          className="text-xs bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 px-3 py-1 rounded-xl font-bold flex items-center space-x-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span>{type}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="text-xs text-slate-500">Direct applications coming soon</span>
                    <button
                      type="button"
                      onClick={() => setSelectedApplyingEmployer(emp)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
                    >
                      Save / Preview Note
                    </button>
                  </div>

                  <ListingVerificationBadge
                    itemType="JOB_OFFER"
                    itemId={emp.id}
                    itemName={`${emp.companyName} — ${emp.featuredJobTitle}`}
                    countryCode={emp.country}
                    verification={emp.verification}
                    directWebsiteUrl={emp.officialCareersUrl}
                  />
                </div>
              ))}
            </div>
          )}

          <ScamWarningBox onOpenAvoidScams={onNavigateAvoidScams} />
        </div>
      )}

      {/* SUB-TAB 3: IMMIGRATION LAWYERS (PREVIEW) */}
      {subTab === 'LAWYERS' && (
        <div className="space-y-6">
          <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
            <div className="space-y-1.5 max-w-xl">
              <h3 className="text-base sm:text-lg font-black text-white">
                Licensed immigration lawyer or consultant?
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Applications are reviewed by Reloka before anything is shown. Always check any representative’s license on the official regulator register (such as CICC in Canada or SRA / OISC in the UK) before paying anyone.
              </p>
            </div>

            {onOpenAttorneyPortal && (
              <button
                type="button"
                onClick={onOpenAttorneyPortal}
                className="min-h-[44px] px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center space-x-2 shrink-0 cursor-pointer"
              >
                <Scale className="w-4 h-4" />
                <span>Apply as a Lawyer</span>
              </button>
            )}
          </div>

          {filteredExperts.length === 0 ? (
            <div className="p-6 sm:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-5">
              <div className="text-center space-y-2 max-w-xl mx-auto">
                <CalmEmptyStateIllustration />
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  No verified legal professionals added yet
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  We only list immigration lawyers after checking their license number on the official regulator register. Check official lawyer registers directly below:
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {officialRegistersToShow.map((reg) => (
                  <a
                    key={reg.countryCode}
                    href={reg.lawyerRegisterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:border-blue-400 flex items-center justify-between gap-2 text-sm font-bold text-blue-700 dark:text-blue-400"
                  >
                    <span>{reg.countryName}: {reg.lawyerRegisterName}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredExperts.map((exp) => (
                <div
                  key={exp.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    {exp.isSampleExample && (
                      <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 text-xs sm:text-sm font-extrabold text-amber-950 dark:text-amber-100">
                        Example only. Not a real recommendation.
                      </div>
                    )}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {exp.countryFocus.map((c) => (
                        <span
                          key={c}
                          className="text-xs font-bold px-2.5 py-0.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                        >
                          {COUNTRY_LABEL_MAP[c] || c}
                        </span>
                      ))}
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {exp.accreditationBody}
                      </span>
                    </div>
                    <div className="flex items-center gap-3.5">
                      <LawyerInitialsBadge name={exp.name} />
                      <div className="min-w-0">
                        <h3 className="text-xl font-black text-slate-900 dark:text-white truncate">{exp.name}</h3>
                        <p className="text-sm text-blue-700 dark:text-blue-400 font-bold">{exp.title}</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500">
                      Confirm license directly on the official regulator website ({exp.licenseNumber}).
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.specialties.map((spec, i) => (
                        <span
                          key={i}
                          className="text-xs bg-slate-50 dark:bg-slate-800 px-3 py-1 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                    <div className="space-y-2.5 pt-2">
                      <ListingVerificationBadge
                        itemType="LAWYER"
                        itemId={exp.id}
                        itemName={exp.name}
                        countryCode={exp.countryFocus[0] || 'CAN'}
                        verification={exp.verification}
                        directWebsiteUrl={exp.officialRegisterUrl}
                      />

                      <button
                        type="button"
                        onClick={() => setSelectedLawyerNotice(exp)}
                        className="w-full min-h-[44px] py-3 px-4 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 text-white font-bold text-sm cursor-pointer"
                      >
                        Check Official License (Booking Coming Soon)
                      </button>
                    </div>
                </div>
              ))}
            </div>
          )}

          <ScamWarningBox onOpenAvoidScams={onNavigateAvoidScams} />
        </div>
      )}

      {/* Lawyer Regulator Verification Notice Modal */}
      {selectedLawyerNotice && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedLawyerNotice(null);
          }}
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {selectedLawyerNotice.name}
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Direct booking and payments on Reloka are coming soon. Before paying any immigration representative, always verify their license number (<strong>{selectedLawyerNotice.licenseNumber}</strong>) directly on the official regulator register.
            </p>
            {(() => {
              const primaryCountry = selectedLawyerNotice.countryFocus[0] || 'CAN';
              const reg = OFFICIAL_REGISTERS_BY_COUNTRY[primaryCountry];
              return (
                <a
                  href={reg.lawyerRegisterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] w-full px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2"
                >
                  <span>Open {reg.lawyerRegisterName}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              );
            })()}
            <button
              type="button"
              onClick={() => setSelectedLawyerNotice(null)}
              className="w-full min-h-[44px] py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-sm cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Sponsoring Application Preview Modal */}
      <SponsoringApplicationModal
        employer={selectedApplyingEmployer}
        onClose={() => setSelectedApplyingEmployer(null)}
      />

      {/* University Admission Checklist Modal */}
      {selectedUniChecklist && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 max-w-lg w-full space-y-5 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                  {selectedUniChecklist.countryName}
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1">
                  {selectedUniChecklist.name}
                </h3>
                <p className="text-xs text-slate-500">
                  General student application checklist (check the school website for exact rules)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUniChecklist(null)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <p className="font-bold text-slate-900 dark:text-white">Common Documents Schools Ask For</p>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Official school transcripts and degree certificates</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Language test results (IELTS, TOEFL, or equivalent)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Reference letters and personal statement</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Valid passport and money to show for tuition and living costs</span>
                </li>
              </ul>

              <div className="p-3.5 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-200 text-xs sm:text-sm">
                <p className="font-bold">Typical Intakes: {selectedUniChecklist.intakeMonths.join(', ')}</p>
                <p className="mt-0.5">Approx. Tuition: {selectedUniChecklist.tuitionFeeRangeUSD}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedUniChecklist(null)}
              className="w-full min-h-[44px] py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {isSummaryModalOpen && (
        <AiSummaryModal
          isOpen={isSummaryModalOpen}
          onClose={() => setIsSummaryModalOpen(false)}
          summaryData={directorySummary}
          isLoading={isGeneratingSummary}
          onRegenerate={handleGenerateDirectorySummary}
          sourceLabel={`${currentTabLabel} (${activeItems.length} listed)`}
        />
      )}

      {/* Disclaimer */}
      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start space-x-2.5 text-sm text-slate-700 dark:text-slate-300">
        <AlertCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <p className="leading-relaxed">{STANDARD_DISCLAIMER}</p>
      </div>
    </div>
  );
};
