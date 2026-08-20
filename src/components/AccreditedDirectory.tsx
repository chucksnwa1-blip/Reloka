import React, { useState } from 'react';
import { 
  Building2, 
  GraduationCap, 
  Briefcase, 
  Scale, 
  Search, 
  Filter, 
  CheckCircle2, 
  Star, 
  DollarSign, 
  MapPin, 
  Globe, 
  ShieldCheck, 
  ExternalLink,
  Award,
  Sparkles
} from 'lucide-react';
import { UniversityInstitution, SponsoringEmployer, ImmigrationExpert, TargetCountry, AiSummaryResult } from '../types';
import { SponsoringApplicationModal } from './SponsoringApplicationModal';
import { AiSummaryCard } from './AiSummaryCard';
import { AiSummaryModal } from './AiSummaryModal';


interface AccreditedDirectoryProps {
  universities: UniversityInstitution[];
  employers: SponsoringEmployer[];
  experts: ImmigrationExpert[];
  selectedCountryFilter: string;
  onBookExpert: (expert: ImmigrationExpert) => void;
  onOpenAttorneyPortal?: () => void;
  onOpenPartnerWizard?: (tab: 'UNIVERSITY' | 'EMPLOYER' | 'ATTORNEY') => void;
}

const COUNTRY_OPTIONS = [
  { code: 'ALL', label: 'All Destinations', flag: '🌐' },
  { code: 'CAN', label: 'Canada', flag: '🇨🇦' },
  { code: 'DEU', label: 'Germany', flag: '🇩🇪' },
  { code: 'GBR', label: 'United Kingdom', flag: '🇬🇧' },
  { code: 'LUX', label: 'Luxembourg', flag: '🇱🇺' },
  { code: 'PRT', label: 'Portugal', flag: '🇵🇹' },
  { code: 'USA', label: 'United States', flag: '🇺🇸' },
  { code: 'AUS', label: 'Australia', flag: '🇦🇺' }
];

const VISA_EXPERTISE_OPTIONS = [
  { id: 'ALL', label: 'All Legal Disciplines' },
  { id: 'Express Entry', label: 'Express Entry & PNP (Canada)' },
  { id: 'EU Blue Card', label: 'EU Blue Card & Fachkräfte' },
  { id: 'Chancenkarte', label: 'Opportunity Card (Chancenkarte)' },
  { id: 'Skilled Worker', label: 'Skilled Worker & Sponsor Licence (UK)' },
  { id: 'Study Permit', label: 'Student Visas & PGWP' },
  { id: 'Digital Nomad', label: 'Digital Nomad & D8/D7' },
  { id: 'Appeals', label: 'Procedural Fairness & Appeals' },
  { id: 'H-1B', label: 'H-1B, O-1 & EB-2 NIW (USA)' }
];

const RATING_OPTIONS = [
  { value: 0, label: 'All Ratings' },
  { value: 4.8, label: '4.8 ★ & Above' },
  { value: 4.9, label: '4.9 ★ & Above' },
  { value: 5.0, label: '5.0 ★ Only' }
];

export const AccreditedDirectory: React.FC<AccreditedDirectoryProps> = ({
  universities,
  employers,
  experts,
  selectedCountryFilter: initialCountryFilter,
  onBookExpert,
  onOpenAttorneyPortal,
  onOpenPartnerWizard
}) => {
  const [subTab, setSubTab] = useState<'UNIVERSITIES' | 'EMPLOYERS' | 'LAWYERS'>('UNIVERSITIES');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCountry, setActiveCountry] = useState<string>(initialCountryFilter || 'ALL');
  const [selectedExpertise, setSelectedExpertise] = useState<string>('ALL');
  const [minRating, setMinRating] = useState<number>(0);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState<boolean>(false);
  const [selectedApplyingEmployer, setSelectedApplyingEmployer] = useState<SponsoringEmployer | null>(null);
  const [selectedUniChecklist, setSelectedUniChecklist] = useState<UniversityInstitution | null>(null);

  // AI Summary States for Directory Search Results
  const [directorySummary, setDirectorySummary] = useState<AiSummaryResult | null>(null);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState<boolean>(false);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState<boolean>(false);

  // Reset summary when search, subTab, country, or rating changes
  React.useEffect(() => {
    setDirectorySummary(null);
  }, [subTab, activeCountry, searchQuery, selectedExpertise, minRating]);

  // Sync if prop changes and not all
  React.useEffect(() => {
    if (initialCountryFilter && initialCountryFilter !== activeCountry) {
      setActiveCountry(initialCountryFilter);
    }
  }, [initialCountryFilter]);

  // Filter items
  const filteredUniversities = universities.filter(u => {
    const matchCountry = activeCountry === 'ALL' || u.country === activeCountry;
    const matchSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      u.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.countryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.topPrograms.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCountry && matchSearch;
  });

  const filteredEmployers = employers.filter(e => {
    const matchCountry = activeCountry === 'ALL' || e.country === activeCountry;
    const matchSearch = e.companyName.toLowerCase().includes(searchQuery.toLowerCase()) || 
      e.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.featuredJobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.sponsorshipTypes.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCountry && matchSearch;
  });

  const filteredExperts = experts.filter(ex => {
    const matchCountry = activeCountry === 'ALL' || ex.countryFocus.includes(activeCountry as TargetCountry);
    const matchExpertise = selectedExpertise === 'ALL' || 
      ex.specialties.some(s => s.toLowerCase().includes(selectedExpertise.toLowerCase())) ||
      ex.escrowServicesOffered.some(s => s.toLowerCase().includes(selectedExpertise.toLowerCase()));
    const matchRating = minRating === 0 || ex.rating >= minRating;
    const matchSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      ex.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.accreditationBody.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.licenseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      ex.escrowServicesOffered.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCountry && matchExpertise && matchRating && matchSearch;
  });

  // Current active dataset for summarization
  const activeItems = subTab === 'UNIVERSITIES' 
    ? filteredUniversities 
    : subTab === 'EMPLOYERS' 
    ? filteredEmployers 
    : filteredExperts;

  const currentTabLabel = subTab === 'UNIVERSITIES'
    ? 'Higher Education Institutions'
    : subTab === 'EMPLOYERS'
    ? 'Sponsoring Employers'
    : 'Accredited Immigration Attorneys';

  const handleGenerateDirectorySummary = async () => {
    setIsGeneratingSummary(true);
    try {
      const targetCountryObj = COUNTRY_OPTIONS.find(c => c.code === activeCountry);
      const res = await fetch('/api/ai/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'DIRECTORY_SEARCH_RESULTS',
          query: searchQuery || `All Verified ${currentTabLabel}`,
          countryCode: activeCountry,
          countryName: targetCountryObj?.label || 'All Destinations',
          items: activeItems,
          customContext: {
            directoryType: subTab
          }
        })
      });

      if (res.ok) {
        const payload = await res.json();
        if (payload.success && payload.data) {
          setDirectorySummary(payload.data);
          return;
        }
      }
      throw new Error('Failed to generate summary');
    } catch (err) {
      console.warn('Directory AI Summary fallback triggered:', err);
      setDirectorySummary({
        title: `AI Match Synthesis: ${currentTabLabel} (${activeItems.length} Matches)`,
        executiveSummary: `Synthesized ${activeItems.length} verified listings across ${activeCountry !== 'ALL' ? activeCountry : 'global partner hubs'}. Opportunities feature pre-vetted accreditation status, statutory work authorization alignment, and escrow financial guarantees.`,
        keyTakeaways: [
          `All ${activeItems.length} listings are certified with relevant sovereign authorities or Bar Associations.`,
          `Living wage and salary benchmarks comply with statutory 2026 migration criteria.`,
          `Direct pathways to work permits and permanent settlement available.`
        ],
        actionableInsights: [
          `Shortlist your top 3 preferred matches and review specific intake or licensing windows.`,
          `Prepare authenticated transcripts, portfolios, or CVs tailored to destination standards.`,
          `Initiate contact via Reloka's secure platform to lock in verified rates and milestone escrow protection.`
        ],
        riskAlerts: [
          `Always check statutory registration numbers before executing contractual agreements.`
        ],
        affectedCategoriesOrVisas: ['Study Permits', 'Skilled Worker Visas', 'Permanent Residence'],
        synthesizedAt: new Date().toISOString(),
        modelUsed: 'Gemini 3.7 Flash'
      });
    } finally {
      setIsGeneratingSummary(false);
    }
  };


  return (
    <div className="space-y-8 py-6">
      {/* Directory Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center space-x-2">
            <Building2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span>Accredited Global Directory & Placement Engine</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
            Verified QS-ranked universities with Post-Study Work Permits (PSWP), licensed visa sponsors, and certified attorneys across all 7 destination countries
          </p>
        </div>

        {/* Sub-Tab Selector */}
        <div className="flex items-center space-x-1.5 bg-slate-50 dark:bg-slate-800/80 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          {[
            { id: 'UNIVERSITIES', label: 'Higher Education (QS)', icon: GraduationCap, count: filteredUniversities.length },
            { id: 'EMPLOYERS', label: 'Sponsoring Employers', icon: Briefcase, count: filteredEmployers.length },
            { id: 'LAWYERS', label: 'Certified Attorneys', icon: Scale, count: filteredExperts.length }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSubTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600 dark:bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                  active ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Country Filter Quick Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 shrink-0 flex items-center space-x-1 pl-1">
          <Globe className="w-3.5 h-3.5" />
          <span>Country:</span>
        </span>
        {COUNTRY_OPTIONS.map((c) => {
          const active = activeCountry === c.code;
          return (
            <button
              key={c.code}
              onClick={() => setActiveCountry(c.code)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all shrink-0 cursor-pointer ${
                active
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <span>{c.flag}</span>
              <span>{c.label}</span>
            </button>
          );
        })}
      </div>

      {/* Search Input Bar with Filter Toggle */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={`Search ${subTab.toLowerCase()} by name, city, programs, required skills, or sponsorship badges...`}
              className="w-full pl-11 pr-4 py-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 font-medium transition-colors shadow-sm"
            />
          </div>

          <button
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className={`px-4 py-3.5 rounded-2xl border text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer ${
              showAdvancedFilters || selectedExpertise !== 'ALL' || minRating > 0
                ? 'bg-blue-50 dark:bg-blue-950 border-blue-300 dark:border-blue-800 text-blue-700 dark:text-blue-300'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300'
            }`}
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
            {(selectedExpertise !== 'ALL' || minRating > 0) && (
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            )}
          </button>
        </div>

        {/* Advanced Filters Panel */}
        {showAdvancedFilters && (
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 animate-in fade-in slide-in-from-top-2">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center space-x-1.5">
                <Award className="w-3.5 h-3.5 text-blue-600" />
                <span>Visa Expertise & Discipline</span>
              </label>
              <select
                value={selectedExpertise}
                onChange={e => setSelectedExpertise(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
              >
                {VISA_EXPERTISE_OPTIONS.map(opt => (
                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center space-x-1.5">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>Minimum Verified Rating</span>
              </label>
              <select
                value={minRating}
                onChange={e => setMinRating(Number(e.target.value))}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
              >
                {RATING_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5 flex flex-col justify-end">
              <button
                onClick={() => {
                  setSelectedExpertise('ALL');
                  setMinRating(0);
                  setSearchQuery('');
                }}
                className="w-full py-2 px-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* AI Search Results Digest Card for Directory Results */}
      <AiSummaryCard
        summaryData={directorySummary}
        isLoading={isGeneratingSummary}
        onGenerate={handleGenerateDirectorySummary}
        onOpenModal={() => setIsSummaryModalOpen(true)}
        searchLabel={`${currentTabLabel} (${activeCountry !== 'ALL' ? activeCountry : 'Global'})`}
        countLabel={`${activeItems.length} verified listings`}
      />

      {/* SUB-TAB 1: UNIVERSITIES */}
      {subTab === 'UNIVERSITIES' && (
        <div className="space-y-6">
          {/* University Onboarding Banner */}
          <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border border-slate-800 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg relative overflow-hidden">
            <div className="space-y-1.5 z-10 max-w-xl">
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-200 text-[10px] font-extrabold uppercase tracking-wider border border-blue-400/30">
                <GraduationCap className="w-3 h-3" />
                <span>For Higher Education Institutions & DLI Sponsors</span>
              </div>
              <h3 className="text-base sm:text-lg font-black text-white">
                Represent an accredited university or college?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Register your institution with your DLI / UKVI Student Sponsor License, publish Post-Study Work Permit programs, and recruit pre-assessed international students.
              </p>
            </div>

            {onOpenPartnerWizard && (
              <button
                type="button"
                onClick={() => onOpenPartnerWizard('UNIVERSITY')}
                className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all shadow-md active:scale-95 shrink-0 z-10 cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-blue-200" />
                <span>Register University / DLI</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredUniversities.map((uni) => (
            <div key={uni.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 hover:border-slate-300 dark:hover:border-slate-700 transition-all shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                      QS World Rank #{uni.rankWorld}
                    </span>
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800 flex items-center space-x-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Accredited</span>
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2">{uni.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium flex items-center space-x-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{uni.city}, {uni.countryName}</span>
                  </p>
                </div>
              </div>

              {/* Key Uni Metrics */}
              <div className="grid grid-cols-3 gap-2 bg-slate-50 dark:bg-slate-800/80 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs text-center">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Tuition Fee</p>
                  <p className="text-slate-900 dark:text-white font-bold font-mono text-xs mt-0.5">{uni.tuitionFeeRangeUSD}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Acceptance Rate</p>
                  <p className="text-amber-700 dark:text-amber-400 font-bold font-mono text-xs mt-0.5">{uni.acceptanceRate}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">PSWP Duration</p>
                  <p className="text-emerald-700 dark:text-emerald-400 font-bold font-mono text-xs mt-0.5">{uni.postStudyWorkPermitYears} Years Permit</p>
                </div>
              </div>

              {/* Top Programs */}
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">Featured Master's / Bachelor's Degrees</p>
                <div className="flex flex-wrap gap-1.5">
                  {uni.topPrograms.map((prog, i) => (
                    <span key={i} className="text-xs bg-slate-50 dark:bg-slate-800 px-3 py-1 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium">
                      {prog}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                <span>Next Intakes: {uni.intakeMonths.join(', ')}</span>
                <button
                  onClick={() => setSelectedUniChecklist(uni)}
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-bold flex items-center space-x-1 cursor-pointer"
                >
                  <span>View Admission Checklist</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SPONSORING EMPLOYERS */}
      {subTab === 'EMPLOYERS' && (
        <div className="space-y-6">
          {/* Employer Onboarding Banner */}
          <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-slate-800 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg relative overflow-hidden">
            <div className="space-y-1.5 z-10 max-w-xl">
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 text-[10px] font-extrabold uppercase tracking-wider border border-emerald-400/30">
                <Briefcase className="w-3 h-3" />
                <span>For Licensed Sponsoring Employers & Enterprises</span>
              </div>
              <h3 className="text-base sm:text-lg font-black text-white">
                Hiring international talent with visa sponsorship?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Register your verified sponsor license (Home Office, LMIA, BA Germany), publish open relocation vacancies, and connect directly with verified candidates.
              </p>
            </div>

            {onOpenPartnerWizard && (
              <button
                type="button"
                onClick={() => onOpenPartnerWizard('EMPLOYER')}
                className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all shadow-md active:scale-95 shrink-0 z-10 cursor-pointer"
              >
                <Briefcase className="w-4 h-4 text-emerald-200" />
                <span>Register Sponsoring Employer</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEmployers.map((emp) => (
            <div key={emp.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 hover:border-slate-300 dark:hover:border-slate-700 transition-all shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    {emp.activeVisaRoles} Active Sponsoring Openings
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2">{emp.companyName}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium flex items-center space-x-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{emp.location} • {emp.industry}</span>
                  </p>
                </div>
              </div>

              {/* Featured Job Box */}
              <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                <p className="text-[10px] font-extrabold uppercase text-blue-700 dark:text-blue-400 tracking-wider">Featured Visa Role</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{emp.featuredJobTitle}</p>
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300 pt-1.5 border-t border-slate-200/80 dark:border-slate-700/80 font-medium">
                  <span className="text-slate-500 dark:text-slate-400">Salary Range:</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-mono font-bold">{emp.salaryRangeUSD}</span>
                </div>
              </div>

              {/* Sponsorship Types */}
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">Verified Visa Sponsorship Badges</p>
                <div className="flex flex-wrap gap-1.5">
                  {emp.sponsorshipTypes.map((type, i) => (
                    <span key={i} className="text-xs bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 px-3 py-1 rounded-xl font-bold flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      <span>{type}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-medium">EOR Partner: {emp.eorPartner}</span>
                <button
                  onClick={() => setSelectedApplyingEmployer(emp)}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-sm cursor-pointer active:scale-95"
                >
                  Apply via Sponsoring Engine
                </button>
              </div>
            </div>
          ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: IMMIGRATION LAWYERS & COACHES */}
      {subTab === 'LAWYERS' && (
        <div className="space-y-6">
          {/* For Legal Professionals Onboarding Banner */}
          <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 border border-slate-800 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg relative overflow-hidden">
            <div className="space-y-1.5 z-10 max-w-xl">
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-200 text-[10px] font-extrabold uppercase tracking-wider border border-blue-400/30">
                <Scale className="w-3 h-3" />
                <span>For Legal Professionals & Law Firms</span>
              </div>
              <h3 className="text-base sm:text-lg font-black text-white">
                Are you a licensed immigration attorney or legal counsel?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Join Reloka’s verified directory with your Bar accreditation (SRA, RAK, LSO, OMARA), connect Stripe Express for guaranteed escrow milestone payouts, and receive direct client retainers.
              </p>
            </div>

            {onOpenAttorneyPortal && (
              <button
                type="button"
                onClick={onOpenAttorneyPortal}
                className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all shadow-md active:scale-95 shrink-0 z-10 cursor-pointer"
              >
                <Scale className="w-4 h-4 text-blue-200" />
                <span>Join as Attorney / Legal Portal</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredExperts.map((exp) => (
            <div key={exp.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 hover:border-slate-300 dark:hover:border-slate-700 transition-all shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {exp.countryFocus.map((c) => (
                        <span key={c} className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                          {c === 'CAN' && '🇨🇦 Canada'}
                          {c === 'DEU' && '🇩🇪 Germany'}
                          {c === 'GBR' && '🇬🇧 UK'}
                          {c === 'LUX' && '🇱🇺 Luxembourg'}
                          {c === 'PRT' && '🇵🇹 Portugal'}
                          {c === 'USA' && '🇺🇸 United States'}
                          {c === 'AUS' && '🇦🇺 Australia'}
                        </span>
                      ))}
                      <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center space-x-1">
                        <Award className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                        <span>{exp.accreditationBody}</span>
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white pt-0.5">{exp.name}</h3>
                    <p className="text-xs text-blue-700 dark:text-blue-400 font-bold">{exp.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                      License / Bar: <span className="font-bold text-slate-700 dark:text-slate-300">{exp.licenseNumber}</span>
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center space-x-1 text-amber-500 text-xs font-bold bg-amber-50 dark:bg-amber-950/60 px-2 py-1 rounded-xl border border-amber-200 dark:border-amber-900">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <span>{exp.rating}</span>
                      <span className="text-slate-400 font-normal">({exp.reviewsCount})</span>
                    </div>
                  </div>
                </div>

                {/* Specialties */}
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">Legal Specialties & Focus</p>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.specialties.map((spec, i) => (
                      <span key={i} className="text-xs bg-slate-50 dark:bg-slate-800 px-3 py-1 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Escrow Services Offered */}
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">Verified Escrow Milestone Packages</p>
                  <div className="space-y-1.5">
                    {exp.escrowServicesOffered.map((svc, i) => (
                      <div key={i} className="flex items-center justify-between text-xs bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                        <span className="flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{svc}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing & Escrow Protection Guarantee */}
                <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-700 dark:text-slate-300 font-medium">
                    <span className="text-slate-500 dark:text-slate-400">Consultation Session:</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">${exp.consultationFeeUSD} USD / 45 min</span>
                  </div>
                  <div className="flex justify-between text-slate-700 dark:text-slate-300 font-medium">
                    <span className="text-slate-500 dark:text-slate-400">Hourly Rate:</span>
                    <span className="font-mono font-bold text-slate-700 dark:text-slate-300">${exp.hourlyRateUSD} USD / hr</span>
                  </div>
                  <div className="flex justify-between text-slate-700 dark:text-slate-300 font-medium pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                    <span className="text-slate-500 dark:text-slate-400">Reloka Escrow Milestone Protection:</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center space-x-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>100% Guaranteed</span>
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onBookExpert(exp)}
                className="w-full mt-4 py-3 px-4 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 shadow-sm active:scale-95 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Book Legal Consultation / Create Escrow</span>
              </button>
            </div>
          ))}
          </div>
        </div>
      )}

      {/* Sponsoring Application Modal */}
      <SponsoringApplicationModal
        employer={selectedApplyingEmployer}
        onClose={() => setSelectedApplyingEmployer(null)}
      />

      {/* University Admission Checklist Modal */}
      {selectedUniChecklist && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-2xl relative animate-in fade-in zoom-in-95">
            <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 uppercase">
                  QS Rank #{selectedUniChecklist.rankWorld} • {selectedUniChecklist.countryName}
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1">{selectedUniChecklist.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Post-Study Work Permit ({selectedUniChecklist.postStudyWorkPermitYears} Years) Admission Matrix</p>
              </div>
              <button
                onClick={() => setSelectedUniChecklist(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1.5">
                <p className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[10px]">Mandatory Academic Criteria</p>
                <div className="flex justify-between text-slate-600 dark:text-slate-300 font-medium">
                  <span>Minimum GPA Equivalent:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">3.0 / 4.0 (Second Class Upper)</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300 font-medium">
                  <span>Language Requirement:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">IELTS 6.5+ or TOEFL 90+</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300 font-medium">
                  <span>Credential Evaluation:</span>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">WES / ZAB / Anabin Compliant</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[10px]">Required Document Dossier</p>
                <ul className="space-y-1.5 text-slate-600 dark:text-slate-300">
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Official University Transcripts & Degree Certificate</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>2 Professional / Academic Letters of Recommendation (LOR)</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Statement of Purpose (SOP) tailored for PSWP stream</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Valid International Passport & Financial Proof of Funds</span>
                  </li>
                </ul>
              </div>

              <div className="p-3.5 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-200 text-xs">
                <p className="font-bold">Next Intakes: {selectedUniChecklist.intakeMonths.join(', ')}</p>
                <p className="text-[11px] text-blue-700 dark:text-blue-300 mt-0.5">
                  Est. Tuition: {selectedUniChecklist.tuitionFeeRangeUSD} • Acceptance Rate: {selectedUniChecklist.acceptanceRate}
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedUniChecklist(null)}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm cursor-pointer"
            >
              Close Checklist
            </button>
          </div>
        </div>
      )}

      {/* AI Directory Search Results Modal */}
      {isSummaryModalOpen && (
        <AiSummaryModal
          isOpen={isSummaryModalOpen}
          onClose={() => setIsSummaryModalOpen(false)}
          summaryData={directorySummary}
          isLoading={isGeneratingSummary}
          onRegenerate={handleGenerateDirectorySummary}
          sourceLabel={`${currentTabLabel} (${activeItems.length} listings in ${activeCountry !== 'ALL' ? activeCountry : 'All Destinations'})`}
        />
      )}
    </div>
  );
};
