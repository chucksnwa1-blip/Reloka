import React, { useState, useMemo, useEffect } from 'react';
import {
  Compass,
  CheckCircle2,
  AlertTriangle,
  Clock,
  DollarSign,
  Award,
  RefreshCw,
  BarChart3,
  Globe2,
  ExternalLink,
  Info,
  Flag,
  SlidersHorizontal,
  Briefcase,
  X
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import {
  RelocationProfile,
  VisaPathway,
  DocumentRecord,
  TargetCountry,
  MatchLevel
} from '../types';
import {
  INITIAL_GROUNDED_COUNTRY_MAP,
  CountryGroundedPayload,
  LAST_CHECKED_DATE,
  calculateStaleness
} from '../data/groundedPathwayRepository';
import { OFFICIAL_COUNTRY_SOURCES } from '../data/officialSourceDomains';
import { FX_RATE_AS_OF_DATE, formatApproxHomeCurrencyFromUSD } from '../data/originCountries';
import {
  STANDARD_DISCLAIMER,
  CountryChartSummary,
  ProfileCompletenessResult,
  calculateFSWScore,
  calculateCRSScore,
  calculateGermanyChancenkarteScore,
  calculateUKSkilledWorkerScore,
  calculateAustraliaPoints
} from '../utils/immigrationRulesEngine';
import { RouteDestinationVisual } from './RelokaIllustrations';

interface EligibilityEngineProps {
  userProfile: RelocationProfile;
  pathways: VisaPathway[];
  countrySummaries: CountryChartSummary[];
  profileCompleteness: ProfileCompletenessResult;
  documents?: DocumentRecord[];
  selectedCountryFilter: string;
  cachedThresholds?: Record<string, any>;
  onCachedThresholdsUpdate?: (next: Record<string, any>) => void;
  onOpenProfile?: () => void;
  onStartJourney?: (pathwayId: string) => void;
  onOpenRoadmap?: (pathwayId: string) => void;
}

const MATCH_BADGE_CLASSES: Record<MatchLevel, string> = {
  STRONG: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  POSSIBLE: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
  NEEDS_JOB_OFFER: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  HARD: 'bg-slate-200 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
};

const MATCH_BAR_COLOR: Record<MatchLevel, string> = {
  STRONG: '#059669',
  POSSIBLE: '#2563eb',
  NEEDS_JOB_OFFER: '#d97706',
  HARD: '#64748b'
};

const MATCH_LEVEL_NUMERIC: Record<MatchLevel, number> = {
  STRONG: 4,
  POSSIBLE: 3,
  NEEDS_JOB_OFFER: 2,
  HARD: 1
};

export const EligibilityEngine: React.FC<EligibilityEngineProps> = ({
  userProfile,
  pathways,
  countrySummaries,
  profileCompleteness,
  documents = [],
  selectedCountryFilter,
  cachedThresholds,
  onCachedThresholdsUpdate,
  onOpenProfile,
  onStartJourney,
  onOpenRoadmap
}) => {
  const [selectedPathwayId, setSelectedPathwayId] = useState<string>(pathways[0]?.id || '');

  // Keep selected pathway valid when filter or profile updates
  const filteredPathways = useMemo(() => {
    if (selectedCountryFilter === 'ALL') return pathways;
    return pathways.filter((p) => p.countryCode === selectedCountryFilter);
  }, [pathways, selectedCountryFilter]);

  useEffect(() => {
    if (!filteredPathways.some((p) => p.id === selectedPathwayId)) {
      setSelectedPathwayId(filteredPathways[0]?.id || '');
    }
  }, [filteredPathways, selectedPathwayId]);

  const topPathway = filteredPathways[0];
  const selectedPathway =
    filteredPathways.find((p) => p.id === selectedPathwayId) || filteredPathways[0];

  // Separate Canada FSW vs CRS vs Other Countries points check
  const [pointsTab, setPointsTab] = useState<'FSW_100' | 'CRS_1270' | 'OTHER'>('FSW_100');
  const [simAge, setSimAge] = useState<number>(userProfile.age || 28);
  const [simExp, setSimExp] = useState<number>(userProfile.yearsExperience || 3);
  const [simEdu, setSimEdu] = useState<NonNullable<RelocationProfile['highestEducation']>>(
    userProfile.highestEducation || 'BACHELORS'
  );
  const [simIelts, setSimIelts] = useState<number>(userProfile.languageProficiency?.overall || 7.5);
  const [simJobOffer, setSimJobOffer] = useState<boolean>(Boolean(userProfile.hasJobOffer));
  const [simWageTier, setSimWageTier] = useState<NonNullable<RelocationProfile['jobOfferWageTier']>>(
    userProfile.jobOfferWageTier || 'UNCONFIRMED'
  );
  const [simCanExp, setSimCanExp] = useState<number>(userProfile.canadianWorkExperienceYears || 0);
  const [simHighWageCanWork, setSimHighWageCanWork] = useState<boolean>(
    Boolean(userProfile.hasHighWageCanadianWorkBonus)
  );
  const [simSiblingCanada, setSimSiblingCanada] = useState<boolean>(false);
  const [simPnp, setSimPnp] = useState<boolean>(false);
  const [simFrench, setSimFrench] = useState<boolean>(false);

  // Sync interactive calculator inputs whenever profile changes
  useEffect(() => {
    if (userProfile.age !== undefined) setSimAge(userProfile.age);
    if (userProfile.yearsExperience !== undefined) setSimExp(userProfile.yearsExperience);
    if (userProfile.highestEducation) setSimEdu(userProfile.highestEducation);
    if (userProfile.languageProficiency?.overall !== undefined) setSimIelts(userProfile.languageProficiency.overall);
    setSimJobOffer(Boolean(userProfile.hasJobOffer));
    setSimWageTier(userProfile.jobOfferWageTier || 'UNCONFIRMED');
    setSimCanExp(userProfile.canadianWorkExperienceYears || 0);
    setSimHighWageCanWork(Boolean(userProfile.hasHighWageCanadianWorkBonus));
  }, [
    userProfile.age,
    userProfile.yearsExperience,
    userProfile.highestEducation,
    userProfile.languageProficiency?.overall,
    userProfile.hasJobOffer,
    userProfile.jobOfferWageTier,
    userProfile.canadianWorkExperienceYears,
    userProfile.hasHighWageCanadianWorkBonus
  ]);

  const estimatedClb =
    simIelts >= 8 ? 10 : simIelts >= 7.5 ? 9 : simIelts >= 7 ? 8 : simIelts >= 6 ? 7 : simIelts >= 5.5 ? 6 : 5;

  const mappedCanadaEdu: 'PHD' | 'MASTERS' | 'BACHELORS' | 'TWO_YEAR_DIPLOMA' | 'SECONDARY' =
    simEdu === 'PHD'
      ? 'PHD'
      : simEdu === 'MASTERS'
      ? 'MASTERS'
      : simEdu === 'BACHELORS'
      ? 'BACHELORS'
      : simEdu === 'DIPLOMA'
      ? 'TWO_YEAR_DIPLOMA'
      : 'SECONDARY';

  const fswResult = useMemo(() => {
    return calculateFSWScore({
      age: simAge,
      highestEducation: mappedCanadaEdu,
      yearsExperience: simExp,
      language: {
        firstLangCLB: {
          listening: estimatedClb,
          reading: estimatedClb,
          writing: estimatedClb,
          speaking: estimatedClb
        }
      },
      hasArrangedEmployment: simJobOffer,
      adaptability: {
        relativeInCanada: simSiblingCanada,
        arrangedEmploymentInCanada: simJobOffer,
        principalPastCanadianWork: false
      }
    });
  }, [simAge, mappedCanadaEdu, simExp, estimatedClb, simJobOffer, simSiblingCanada]);

  const crsResult = useMemo(() => {
    return calculateCRSScore({
      hasSpouse: (userProfile.familyMembersCount || 1) > 1,
      age: simAge,
      highestEducation: mappedCanadaEdu,
      firstLangCLB: {
        listening: estimatedClb,
        reading: estimatedClb,
        writing: estimatedClb,
        speaking: estimatedClb
      },
      canadianWorkExperienceYears: simCanExp,
      hasHighWageCanadianWorkBonus: simHighWageCanWork,
      foreignWorkExperienceYears: simExp,
      hasCertificateOfQualificationTrade: false,
      jobOfferWageTier: simJobOffer ? simWageTier : 'UNCONFIRMED',
      additionalPoints: {
        hasProvincialNominationPNP: simPnp,
        siblingInCanadaCitizenOrPR: simSiblingCanada,
        frenchProficiencyNCLC7Plus: simFrench
      }
    });
  }, [
    userProfile.familyMembersCount,
    simAge,
    mappedCanadaEdu,
    estimatedClb,
    simCanExp,
    simHighWageCanWork,
    simExp,
    simPnp,
    simJobOffer,
    simWageTier,
    simSiblingCanada,
    simFrench
  ]);

  const germanyResult = useMemo(() => {
    return calculateGermanyChancenkarteScore({
      hasRecognizedDegreeInGermany: simEdu === 'PHD' || simEdu === 'MASTERS',
      partialRecognitionForeignDegree: simEdu === 'BACHELORS',
      isInShortageOccupation: true,
      professionalExperienceYears: simExp,
      germanLanguageLevel: 'NONE',
      englishLanguageLevel: estimatedClb >= 7 ? 'C1' : 'B2',
      age: simAge,
      previousStayInGermanyMonths: 0,
      spouseMeetsChancenkarte: false,
      hasBlockedAccountProof: true
    });
  }, [simEdu, simExp, estimatedClb, simAge]);

  const ukResult = useMemo(() => {
    return calculateUKSkilledWorkerScore(
      {
        hasLicensedSponsorOffer: simJobOffer,
        jobAtAppropriateSkillLevel: simEdu !== 'HIGH_SCHOOL' || simExp >= 3,
        englishB1Level: estimatedClb >= 5,
        salaryMeetsGeneralThreshold: simJobOffer,
        hasStemPhD: simEdu === 'PHD',
        isOnImmigrationSalaryList: false,
        isNewEntrantUnder26: simAge < 26
      },
      cachedThresholds?.GBR
    );
  }, [simJobOffer, simEdu, simExp, estimatedClb, simAge, cachedThresholds]);

  const ausResult = useMemo(() => {
    return calculateAustraliaPoints({
      age: simAge,
      englishLevel: estimatedClb >= 9 ? 'SUPERIOR' : estimatedClb >= 8 ? 'PROFICIENT' : estimatedClb >= 7 ? 'COMPETENT' : 'NONE',
      overseasExperienceYears: simExp,
      australianExperienceYears: 0,
      highestQualification:
        simEdu === 'PHD' ? 'PHD' : simEdu === 'MASTERS' || simEdu === 'BACHELORS' ? 'BACHELORS_OR_MASTERS' : simEdu === 'DIPLOMA' ? 'TRADE_OR_DIPLOMA' : 'NONE',
      australianStudyRequirement: false,
      specialistSTEMQualification: false,
      communityLanguageNAATI: false,
      regionalStudy: false,
      partnerSkills: (userProfile.familyMembersCount || 1) > 1 ? 'COMPETENT_ENGLISH_ONLY' : 'SINGLE_APPLICANT',
      nomination: 'INDEPENDENT_189'
    });
  }, [simAge, estimatedClb, simExp, simEdu, userProfile.familyMembersCount]);

  // Official rules refresh & Report outdated info state
  const [groundedMap, setGroundedMap] = useState<Record<TargetCountry, CountryGroundedPayload>>(
    INITIAL_GROUNDED_COUNTRY_MAP
  );
  const [refreshCountry, setRefreshCountry] = useState<TargetCountry>('CAN');
  const [refreshStatus, setRefreshStatus] = useState<'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [refreshMessage, setRefreshMessage] = useState<string>('');

  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportTargetCountry, setReportTargetCountry] = useState<TargetCountry>('CAN');
  const [reportRouteName, setReportRouteName] = useState<string>('');
  const [reportNote, setReportNote] = useState<string>('');
  const [reportSubmitting, setReportSubmitting] = useState(false);
  const [reportFeedback, setReportFeedback] = useState<string | null>(null);

  const handleRefreshOfficialRules = async (country: TargetCountry) => {
    setRefreshCountry(country);
    setRefreshStatus('LOADING');
    setRefreshMessage('');
    try {
      const res = await fetch('/api/visa/grounded-updates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ countryCode: country, forceRefresh: true })
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error || 'Could not reach the server.');
      }
      if (data?.success && data?.data) {
        setGroundedMap((prev) => ({
          ...prev,
          [country]: data.data
        }));
        if (data.thresholds && onCachedThresholdsUpdate) {
          onCachedThresholdsUpdate(data.thresholds);
        }
        setRefreshStatus('SUCCESS');
        setRefreshMessage(
          data.message ||
            `Checked official rules for ${data.data.countryName} (${data.data.lastVerifiedDate || LAST_CHECKED_DATE}).`
        );
      } else {
        throw new Error(data?.error || 'Could not confirm updates right now.');
      }
    } catch (err: any) {
      setRefreshStatus('ERROR');
      setRefreshMessage(
        err?.message || 'Could not refresh right now. Please check your internet or open the official link directly.'
      );
    }
  };

  const openReportModal = (country: TargetCountry, routeName: string) => {
    setReportTargetCountry(country);
    setReportRouteName(routeName);
    setReportNote('');
    setReportFeedback(null);
    setReportModalOpen(true);
  };

  const handleSubmitOutdatedReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportNote.trim()) return;
    setReportSubmitting(true);
    try {
      const res = await fetch('/api/visa/report-outdated', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          countryCode: reportTargetCountry,
          pathwayId: reportRouteName,
          notes: reportNote.trim()
        })
      });
      if (!res.ok) throw new Error();
      setReportFeedback('Thank you. We logged your note to review against the official website.');
      setReportNote('');
    } catch {
      setReportFeedback('Could not save your note right now. Please email chucksnwa1@gmail.com.');
    } finally {
      setReportSubmitting(false);
    }
  };

  // Filter 10-country chart data if a single country is selected in the top filter, or show all 10
  const chartRows = useMemo(() => {
    const base =
      selectedCountryFilter === 'ALL'
        ? countrySummaries
        : countrySummaries.filter((c) => c.countryCode === selectedCountryFilter);
    return base.map((c) => ({
      ...c,
      shortName: `${c.flagEmoji} ${c.countryName}`,
      levelValue: MATCH_LEVEL_NUMERIC[c.matchLevel]
    }));
  }, [countrySummaries, selectedCountryFilter]);

  const uploadedDocsCount = documents.filter(
    (d) => d.status === 'UPLOADED' || d.status === 'CHECKED_BY_YOU'
  ).length;

  const activeGroundedCountry = groundedMap[refreshCountry] || groundedMap.CAN;
  const activeGroundedMeta = OFFICIAL_COUNTRY_SOURCES[refreshCountry];

  return (
    <div className="space-y-6 pb-8">
      {/* Visible Legal Disclaimer on Home Page */}
      <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 sm:p-5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="text-base text-amber-950 dark:text-amber-100 leading-relaxed font-medium">
          {STANDARD_DISCLAIMER}
        </p>
      </div>

      {/* Your Entered Details Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            Check Your Eligibility
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Comparing {countrySummaries.length} countries and {pathways.length} official routes using only your entered details.
            {uploadedDocsCount > 0 && (
              <span className="ml-1 font-semibold text-emerald-700 dark:text-emerald-400">
                ({uploadedDocsCount} document{uploadedDocsCount === 1 ? '' : 's'} saved in My Documents.)
              </span>
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenProfile}
          className="min-h-[48px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-base inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Edit Your Details</span>
        </button>
      </div>

      {/* INCOMPLETE PROFILE GATE: Hide all results, charts & scores until required details are filled */}
      {!profileCompleteness.isComplete ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-blue-200 dark:border-blue-800 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-700 dark:text-blue-300 shrink-0">
              <Info className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                Fill in your missing details first
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 mt-1">
                We only show matches from your real information. Please add these missing items before viewing your results:
              </p>
            </div>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {profileCompleteness.missingFields.map((item) => (
              <li
                key={item.key}
                className="px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-base font-bold text-amber-950 dark:text-amber-100 flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Missing: {item.label}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onOpenProfile}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span>Complete My Details</span>
          </button>
        </div>
      ) : (
        <>
          {/* TOP MATCH & BEST ROUTE HIGHLIGHT CARD */}
          {topPathway && (
            <section
              aria-label="Top Match"
              className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-emerald-200 dark:border-emerald-800 p-5 sm:p-7 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-sm font-bold">
                    Top Match
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-bold">
                    Best Route for You
                  </span>
                </div>
                <span
                  className={`px-3.5 py-1.5 rounded-full border text-sm font-extrabold ${
                    MATCH_BADGE_CLASSES[topPathway.matchLevel || 'HARD']
                  }`}
                >
                  {topPathway.matchLabel}
                </span>
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {topPathway.flagEmoji} {topPathway.countryName} — {topPathway.pathwayName}
                </h2>
                <p className="text-base text-slate-700 dark:text-slate-200 mt-2 leading-relaxed">
                  {topPathway.plainReason}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                  <span className="text-sm font-bold text-slate-500 dark:text-slate-400 block">
                    Money You Need to Show
                  </span>
                  <span className="text-base font-extrabold text-slate-900 dark:text-white block mt-0.5">
                    {topPathway.moneyNeededOfficial || `$${topPathway.minFundsRequiredUSD.toLocaleString()} USD`}
                  </span>
                  <span className="text-sm text-slate-600 dark:text-slate-400 block">
                    {formatApproxHomeCurrencyFromUSD(topPathway.minFundsRequiredUSD, userProfile.nationality || userProfile.localCurrency)}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                  <span className="text-sm font-bold text-slate-500 dark:text-slate-400 block">
                    Usual Wait Time
                  </span>
                  <span className="text-base font-extrabold text-slate-900 dark:text-white block mt-0.5">
                    {topPathway.processingTimeMonths}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                  <span className="text-sm font-bold text-slate-500 dark:text-slate-400 block">
                    Job Offer Needed?
                  </span>
                  <span className="text-base font-extrabold text-slate-900 dark:text-white block mt-0.5">
                    {topPathway.requiresJobOffer ? 'Yes — needs a job offer first' : 'No job offer needed'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-sm">
                <div className="flex flex-wrap items-center gap-3">
                  {topPathway.officialSourceUrl && (
                    <a
                      href={topPathway.officialSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center gap-1.5 font-bold text-blue-700 dark:text-blue-400 underline"
                    >
                      <span>{topPathway.officialSourceName || 'Official website'}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <span className="text-slate-600 dark:text-slate-400">
                    Last checked: {topPathway.lastChecked || LAST_CHECKED_DATE}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {onStartJourney && (
                    <button
                      type="button"
                      onClick={() => onStartJourney(topPathway.id)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Start 12-Step Guide</span>
                    </button>
                  )}
                  {onOpenRoadmap && (
                    <button
                      type="button"
                      onClick={() => onOpenRoadmap(topPathway.id)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0f3d5e] hover:bg-[#0c314d] text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>My Reloka Roadmap (PDF)</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openReportModal(topPathway.countryCode, topPathway.pathwayName)}
                    className="min-h-[44px] px-3 py-1.5 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Flag className="w-4 h-4" />
                    <span>Report outdated info</span>
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* 10-COUNTRY MATCH COMPARISON (Consistent across Chart + Mobile Cards) */}
          <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 font-bold text-sm">
                  <BarChart3 className="w-4 h-4" />
                  <span>Your Match Level Across All {chartRows.length} Countries</span>
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                  Best route per country for your profile
                </h2>
              </div>
              <span className="text-sm text-slate-600 dark:text-slate-400">
                Based only on the details you entered.
              </span>
            </div>

            {/* Mobile Stacked Cards (< 640px) */}
            <div className="grid grid-cols-1 gap-3 sm:hidden">
              {chartRows.map((c) => (
                <button
                  key={c.countryCode}
                  type="button"
                  onClick={() => setSelectedPathwayId(c.bestRouteId)}
                  className="w-full text-left p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-extrabold text-slate-900 dark:text-white">
                      {c.flagEmoji} {c.countryName}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full border text-xs font-extrabold shrink-0 ${
                        MATCH_BADGE_CLASSES[c.matchLevel]
                      }`}
                    >
                      {c.matchLabel}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Best route: {c.bestRouteName}
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                    <span>Money: {c.moneyNeededOfficial}</span>
                    <span>Wait: {c.processingTimeMonths}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Desktop / Tablet Horizontal Chart (>= 640px) */}
            <div className="hidden sm:block w-full h-[360px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartRows}
                  layout="vertical"
                  margin={{ top: 8, right: 24, left: 16, bottom: 8 }}
                >
                  <XAxis
                    type="number"
                    domain={[0, 4]}
                    ticks={[1, 2, 3, 4]}
                    tickFormatter={(v) =>
                      v === 4
                        ? 'Strong Match'
                        : v === 3
                        ? 'Possible Match'
                        : v === 2
                        ? 'Needs Job Offer'
                        : v === 1
                        ? 'Hard to Qualify'
                        : ''
                    }
                    tick={{ fontSize: 12, fill: '#64748b' }}
                  />
                  <YAxis
                    type="category"
                    dataKey="shortName"
                    width={150}
                    tick={{ fontSize: 13, fontWeight: 600, fill: '#334155' }}
                  />
                  <Tooltip
                    formatter={(_val: any, _name: any, item: any) => [
                      `${item.payload.matchLabel} (${item.payload.bestRouteName})`,
                      'Match'
                    ]}
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #cbd5e1',
                      fontSize: '14px'
                    }}
                  />
                  <Bar
                    dataKey="levelValue"
                    radius={[0, 8, 8, 0]}
                    barSize={24}
                    onClick={(data: any) => {
                      if (data?.bestRouteId) setSelectedPathwayId(data.bestRouteId);
                    }}
                    className="cursor-pointer"
                  >
                    {chartRows.map((entry) => (
                      <Cell key={entry.countryCode} fill={MATCH_BAR_COLOR[entry.matchLevel]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* ALL 13 ROUTES COMPARISON LIST */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                All {filteredPathways.length} routes compared
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Tap any route card to see full requirements and fees.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPathways.map((route, idx) => {
                const isSelected = selectedPathway?.id === route.id;
                const staleness = calculateStaleness(route.lastChecked || LAST_CHECKED_DATE);
                const isUnconfirmed =
                  staleness.status === 'UNVERIFIED' || !route.officialSourceUrl;
                const groundedCountry = groundedMap[route.countryCode];
                const matchingGroundedPathway =
                  groundedCountry?.pathways?.find((gp) =>
                    route.pathwayName.toLowerCase().includes(gp.pathwayName.split(' ')[0].toLowerCase())
                  ) || groundedCountry?.pathways?.[0];

                return (
                  <article
                    key={route.id}
                    className={`group bg-white dark:bg-slate-900 rounded-2xl border p-5 space-y-3 transition-all ${
                      isSelected
                        ? 'border-blue-600 ring-2 ring-blue-500/20 shadow-md'
                        : 'border-slate-200 dark:border-slate-800 shadow-xs'
                    }`}
                  >
                    <RouteDestinationVisual
                      countryCode={route.countryCode}
                      flagEmoji={route.flagEmoji}
                      countryName={route.countryName}
                      badgeText={idx === 0 ? 'Best Route' : undefined}
                      badgeTone="emerald"
                      heightClass="h-28"
                    />

                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          {route.requiresJobOffer && (
                            <span className="px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-bold inline-flex items-center gap-1">
                              <Briefcase className="w-3 h-3" />
                              <span>Job offer needed</span>
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                          {route.countryName}: {route.pathwayName}
                        </h3>
                      </div>

                      <span
                        className={`px-3 py-1 rounded-full border text-xs sm:text-sm font-extrabold shrink-0 ${
                          MATCH_BADGE_CLASSES[route.matchLevel || 'HARD']
                        }`}
                      >
                        {route.matchLabel}
                      </span>
                    </div>

                    <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                      {route.plainReason}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-700">
                      <div>
                        <span className="text-slate-500 dark:text-slate-400 block font-semibold">
                          Money You Need to Show
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">
                          {isUnconfirmed
                            ? 'Not confirmed. Please check the official website'
                            : route.moneyNeededOfficial || `$${route.minFundsRequiredUSD.toLocaleString()} USD`}
                        </span>
                        {!isUnconfirmed && (
                          <span className="block text-xs text-slate-500 dark:text-slate-400">
                            {formatApproxHomeCurrencyFromUSD(route.minFundsRequiredUSD, userProfile.nationality || userProfile.localCurrency)}
                          </span>
                        )}
                      </div>

                      <div>
                        <span className="text-slate-500 dark:text-slate-400 block font-semibold">
                          Wait Time & Fee
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white block">
                          {route.processingTimeMonths}
                        </span>
                        <span className="text-xs text-slate-600 dark:text-slate-400">
                          Fee: {matchingGroundedPathway?.fees?.applicationFee || `~$${route.estimatedCostUSD.toLocaleString()} USD est.`}
                        </span>
                      </div>
                    </div>

                    {/* Staleness or Unconfirmed Badge */}
                    {(staleness.isStale || isUnconfirmed) && (
                      <div className="px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-sm text-amber-900 dark:text-amber-200 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>
                          {isUnconfirmed
                            ? 'Not confirmed. Please check the official website.'
                            : `Checked ${staleness.daysOld} days ago (>30 days). Confirm on official site.`}
                        </span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        {route.officialSourceUrl && (
                          <a
                            href={route.officialSourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] inline-flex items-center gap-1 font-bold text-blue-700 dark:text-blue-400 underline"
                          >
                            <span>{route.officialSourceName || 'Official site'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <span className="text-slate-500 dark:text-slate-400">
                          Last checked: {route.lastChecked || LAST_CHECKED_DATE}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openReportModal(route.countryCode, route.pathwayName)}
                          className="min-h-[44px] px-3 py-1.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Flag className="w-3.5 h-3.5" />
                          <span>Report</span>
                        </button>
                        {onStartJourney && (
                          <button
                            type="button"
                            onClick={() => onStartJourney(route.id)}
                            className="min-h-[44px] px-3.5 py-1.5 rounded-xl text-sm font-bold bg-teal-700 hover:bg-teal-800 text-white cursor-pointer"
                          >
                            Step Guide
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setSelectedPathwayId(route.id)}
                          className="min-h-[44px] px-4 py-1.5 rounded-xl text-sm font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 cursor-pointer"
                        >
                          {isSelected ? 'Selected' : 'View Details'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* SELECTED ROUTE DETAILS */}
          {selectedPathway && (
            <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <span className="text-sm font-bold text-blue-700 dark:text-blue-400">
                    Selected Route Details
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                    {selectedPathway.flagEmoji} {selectedPathway.countryName} — {selectedPathway.pathwayName}
                  </h2>
                </div>
                <span
                  className={`px-3.5 py-1.5 rounded-full border text-sm font-extrabold ${
                    MATCH_BADGE_CLASSES[selectedPathway.matchLevel || 'HARD']
                  }`}
                >
                  {selectedPathway.matchLabel}
                </span>
              </div>

              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedPathway.plainReason || selectedPathway.salaryOrPointsSummary}
              </p>

              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2.5">
                  Main Official Requirements
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedPathway.keyRequirements.map((req, i) => (
                    <li
                      key={i}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-base text-slate-800 dark:text-slate-200 flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-sm">
                <div className="flex flex-wrap items-center gap-3">
                  {selectedPathway.officialSourceUrl && (
                    <a
                      href={selectedPathway.officialSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold inline-flex items-center gap-2"
                    >
                      <span>Open Official Page ({selectedPathway.officialSourceName || 'Official website'})</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <span className="text-slate-600 dark:text-slate-400">
                    Last checked: {selectedPathway.lastChecked || LAST_CHECKED_DATE}
                  </span>
                </div>

                {onStartJourney && (
                  <button
                    type="button"
                    onClick={() => onStartJourney(selectedPathway.id)}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold cursor-pointer"
                  >
                    Open 12-Step Guide for This Route
                  </button>
                )}
              </div>
            </section>
          )}

          {/* SEPARATE CANADA FSW (67/100) vs CRS (/1270) & POINTS CHECKER */}
          <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-5 shadow-xs">
            <div className="space-y-1">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Points Calculators (Canada FSW vs CRS, Germany, UK & Australia)
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300">
                Canada uses two separate grids: <strong>FSW Eligibility (67/100 pass mark)</strong> and{' '}
                <strong>CRS Pool Ranking (out of 1,270 under 3 Nov 2026 rules)</strong>. Never mix the two scores.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setPointsTab('FSW_100')}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${
                  pointsTab === 'FSW_100'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                🇨🇦 Canada FSW Grid (Out of 100)
              </button>
              <button
                type="button"
                onClick={() => setPointsTab('CRS_1270')}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${
                  pointsTab === 'CRS_1270'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                🇨🇦 Canada CRS Ranking (Out of 1,270)
              </button>
              <button
                type="button"
                onClick={() => setPointsTab('OTHER')}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${
                  pointsTab === 'OTHER'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                🇩🇪 🇬🇧 🇦🇺 Points Summary
              </button>
            </div>

            {/* Interactive Controls synced from Profile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Age
                </label>
                <input
                  type="number"
                  inputMode="numeric"
                  min={18}
                  max={65}
                  value={simAge}
                  onChange={(e) => setSimAge(Number(e.target.value) || 18)}
                  className="w-full min-h-[44px] px-3 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Education
                </label>
                <select
                  value={simEdu}
                  onChange={(e) => setSimEdu(e.target.value as any)}
                  className="w-full min-h-[44px] px-3 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900"
                >
                  <option value="PHD">PhD</option>
                  <option value="MASTERS">Master’s Degree</option>
                  <option value="BACHELORS">Bachelor’s Degree</option>
                  <option value="DIPLOMA">College Diploma</option>
                  <option value="HIGH_SCHOOL">High School</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Work Experience (Years)
                </label>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={30}
                  value={simExp}
                  onChange={(e) => setSimExp(Number(e.target.value) || 0)}
                  className="w-full min-h-[44px] px-3 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  IELTS Score (Approx CLB {estimatedClb})
                </label>
                <input
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  min={4}
                  max={9}
                  value={simIelts}
                  onChange={(e) => setSimIelts(Number(e.target.value) || 4)}
                  className="w-full min-h-[44px] px-3 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900"
                />
              </div>
            </div>

            {pointsTab === 'FSW_100' && (
              <div className="p-5 rounded-2xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      Canada FSW 100-Point Eligibility Grid
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Pass mark on canada.ca: <strong>67 / 100</strong>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-blue-700 dark:text-blue-300">
                      {fswResult.totalScore} / 100
                    </span>
                    <span
                      className={`block text-sm font-bold ${
                        fswResult.isEligible ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {fswResult.isEligible ? 'Meets 67-point minimum' : 'Below 67-point minimum'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-sm">
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 block">Age (max 12)</span>
                    <strong className="text-base">{fswResult.factorBreakdown.age.score}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 block">Education (max 25)</span>
                    <strong className="text-base">{fswResult.factorBreakdown.education.score}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 block">Work (max 15)</span>
                    <strong className="text-base">{fswResult.factorBreakdown.experience.score}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 block">Language (max 28)</span>
                    <strong className="text-base">{fswResult.factorBreakdown.language.score}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 block">Job Offer (max 10)</span>
                    <strong className="text-base">{fswResult.factorBreakdown.arrangedEmployment.score}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 block">Adaptability (max 10)</span>
                    <strong className="text-base">{fswResult.factorBreakdown.adaptability.score}</strong>
                  </div>
                </div>

                <label className="inline-flex items-center gap-2 text-base font-medium text-slate-800 dark:text-slate-200 cursor-pointer min-h-[44px]">
                  <input
                    type="checkbox"
                    checked={simSiblingCanada}
                    onChange={(e) => setSimSiblingCanada(e.target.checked)}
                    className="w-5 h-5 rounded"
                  />
                  <span>I have an eligible relative in Canada (adds adaptability points)</span>
                </label>

                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Source:{' '}
                  <a
                    href="https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/federal-skilled-workers.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-bold text-blue-700 dark:text-blue-400"
                  >
                    IRCC Federal Skilled Worker Grid (canada.ca)
                  </a>
                </p>
              </div>
            )}

            {pointsTab === 'CRS_1270' && (
              <div className="p-5 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      Canada Express Entry CRS Ranking Score (3 Nov 2026 Rules)
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Separate ranking system used to invite candidates from the Express Entry pool (out of 1,270). LMIA gives 0 extra points or priority.
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-emerald-700 dark:text-emerald-300">
                      {crsResult.totalCRS} / 1,270
                    </span>
                    <span className="block text-sm font-semibold text-slate-600 dark:text-slate-400 max-w-xs">
                      {crsResult.summaryRecommendation}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-sm">
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 block">Section A (incl. LMI)</span>
                    <strong className="text-base">
                      {crsResult.sectionA_CoreHumanCapital.total} / {crsResult.sectionA_CoreHumanCapital.maxPossible}
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 block">Labour Market Integration</span>
                    <strong className="text-base">
                      {crsResult.sectionA_CoreHumanCapital.labourMarketIntegration.total} /{' '}
                      {crsResult.sectionA_CoreHumanCapital.labourMarketIntegration.maxPossible}
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 block">Spouse Factors</span>
                    <strong className="text-base">{crsResult.sectionB_SpouseFactors.total}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 block">Skill Transferability</span>
                    <strong className="text-base">{crsResult.sectionC_SkillTransferability.total}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 block">Additional Points</span>
                    <strong className="text-base">{crsResult.sectionD_AdditionalPoints.total}</strong>
                  </div>
                </div>

                {/* Labour Market Integration Options (Mutual Exclusivity) */}
                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Labour Market Integration (Section A — picks highest of Option A or Option B, never both)
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                        Option A: Canadian skilled work years (0 - 5+)
                      </label>
                      <input
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={10}
                        value={simCanExp}
                        onChange={(e) => setSimCanExp(Math.max(0, Number(e.target.value) || 0))}
                        className="w-full min-h-[44px] px-3 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800"
                      />
                      <label className="inline-flex items-center gap-2 mt-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 cursor-pointer min-h-[44px]">
                        <input
                          type="checkbox"
                          checked={simHighWageCanWork}
                          onChange={(e) => setSimHighWageCanWork(e.target.checked)}
                          className="w-5 h-5 rounded"
                        />
                        <span>High-wage Canadian work bonus (if eligible)</span>
                      </label>
                    </div>

                    <div>
                      <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 cursor-pointer min-h-[44px]">
                        <input
                          type="checkbox"
                          checked={simJobOffer}
                          onChange={(e) => setSimJobOffer(e.target.checked)}
                          className="w-5 h-5 rounded"
                        />
                        <span>Option B: I have a Canadian job offer (no LMIA needed)</span>
                      </label>

                      {simJobOffer && (
                        <div className="space-y-1.5 mt-1">
                          <select
                            aria-label="Canadian job offer wage tier"
                            value={simWageTier}
                            onChange={(e) => setSimWageTier(e.target.value as any)}
                            className="w-full min-h-[44px] px-3 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800"
                          >
                            <option value="UNCONFIRMED">Not confirmed yet (0 pts)</option>
                            <option value="BELOW_1_3X">Below 1.3x median wage (0 pts)</option>
                            <option value="TIER_1_3X">1.3x median wage or above (50 pts)</option>
                            <option value="TIER_1_5X">1.5x median wage or above (70 pts)</option>
                            <option value="TIER_2X">2.0x median wage or above (100 pts)</option>
                          </select>
                          {simWageTier === 'UNCONFIRMED' && (
                            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                              Not confirmed yet. Please check the official website (exact CAD dollar thresholds depend on your job and location).
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-base">
                  <label className="inline-flex items-center gap-2 cursor-pointer min-h-[44px]">
                    <input
                      type="checkbox"
                      checked={simPnp}
                      onChange={(e) => setSimPnp(e.target.checked)}
                      className="w-5 h-5 rounded"
                    />
                    <span>Provincial Nomination (+600)</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer min-h-[44px]">
                    <input
                      type="checkbox"
                      checked={simFrench}
                      onChange={(e) => setSimFrench(e.target.checked)}
                      className="w-5 h-5 rounded"
                    />
                    <span>Strong French NCLC 7+ (+25/50)</span>
                  </label>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Source:{' '}
                  <a
                    href="https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/check-score/crs-criteria.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-bold text-blue-700 dark:text-blue-400"
                  >
                    IRCC CRS Criteria (canada.ca)
                  </a>{' '}
                  •{' '}
                  <a
                    href="https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/job-offer.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-bold text-blue-700 dark:text-blue-400"
                  >
                    3 Nov 2026 Job Offer Rules (canada.ca)
                  </a>
                </p>
              </div>
            )}

            {pointsTab === 'OTHER' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-base">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <h3 className="font-extrabold text-slate-900 dark:text-white">
                    🇩🇪 Germany Opportunity Card
                  </h3>
                  <p className="text-xl font-black text-blue-700 dark:text-blue-300">
                    {germanyResult.totalPoints} / 14 points (min 6)
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{germanyResult.explanation}</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <h3 className="font-extrabold text-slate-900 dark:text-white">
                    🇬🇧 UK Skilled Worker
                  </h3>
                  <p className="text-xl font-black text-blue-700 dark:text-blue-300">
                    {ukResult.totalPoints} / 70 points (min 70)
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{ukResult.explanation}</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <h3 className="font-extrabold text-slate-900 dark:text-white">
                    🇦🇺 Australia Subclass 189
                  </h3>
                  <p className="text-xl font-black text-blue-700 dark:text-blue-300">
                    {ausResult.totalPoints} points (min 65)
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {ausResult.isEligible ? 'Meets 65-point minimum.' : 'Below 65-point minimum.'}
                  </p>
                </div>
              </div>
            )}
          </section>
        </>
      )}

      {/* OFFICIAL GOVERNMENT RULES CHECKER (All 10 Countries) */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
              <Globe2 className="w-4 h-4" />
              <span>Official Government Rules & Fees</span>
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
              Check official thresholds for any of the 10 countries
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Pick country to check official rules"
              value={refreshCountry}
              onChange={(e) => {
                setRefreshCountry(e.target.value as TargetCountry);
                setRefreshStatus('IDLE');
                setRefreshMessage('');
              }}
              className="min-h-[44px] px-3.5 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-slate-900 dark:text-white"
            >
              {(Object.values(groundedMap) as CountryGroundedPayload[]).map((c) => (
                <option key={c.countryCode} value={c.countryCode}>
                  {OFFICIAL_COUNTRY_SOURCES[c.countryCode]?.flagEmoji || ''} {c.countryName}
                </option>
              ))}
            </select>

            <button
              type="button"
              disabled={refreshStatus === 'LOADING'}
              onClick={() => handleRefreshOfficialRules(refreshCountry)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${refreshStatus === 'LOADING' ? 'animate-spin' : ''}`} />
              <span>{refreshStatus === 'LOADING' ? 'Checking...' : 'Refresh Official Rules'}</span>
            </button>
          </div>
        </div>

        {refreshStatus === 'SUCCESS' && refreshMessage && (
          <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-base text-emerald-900 dark:text-emerald-200">
            {refreshMessage}
          </div>
        )}

        {refreshStatus === 'ERROR' && refreshMessage && (
          <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-base text-rose-900 dark:text-rose-200">
            {refreshMessage}
          </div>
        )}

        {activeGroundedCountry && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600 dark:text-slate-400">
              <span>
                Official agency: <strong className="text-slate-900 dark:text-white">{activeGroundedCountry.authorityName}</strong>
              </span>
              <div className="flex items-center gap-3">
                <span>Last checked: {activeGroundedCountry.lastVerifiedDate || LAST_CHECKED_DATE}</span>
                {activeGroundedCountry.officialPortalUrl && (
                  <a
                    href={activeGroundedCountry.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1 font-bold text-blue-700 dark:text-blue-400 underline"
                  >
                    <span>{activeGroundedMeta?.governmentPortalName || activeGroundedCountry.primaryOfficialDomain}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeGroundedCountry.pathways.map((p, idx) => {
                const staleness = calculateStaleness(p.lastVerified || activeGroundedCountry.lastVerifiedDate);
                const unverified = p.verificationStatus === 'UNVERIFIED' || !p.sourceUrl;
                const thresholdDisplay =
                  p.pointsThreshold?.displayString ||
                  p.incomeThreshold?.displayString ||
                  p.streamType ||
                  'See official portal';

                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                        {p.pathwayName}
                      </h3>
                      {(unverified || staleness.isStale) && (
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold shrink-0">
                          {unverified ? 'Check official site' : '>30 days old'}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1 text-sm text-slate-700 dark:text-slate-300">
                      <p>
                        <strong>Threshold / Rule:</strong> {thresholdDisplay}
                      </p>
                      <p>
                        <strong>Money Needed:</strong>{' '}
                        {p.settlementFundsThreshold?.displayString ||
                          p.settlementFundsThreshold?.requirementRule ||
                          'See official website'}
                      </p>
                      <p>
                        <strong>Government Fees:</strong>{' '}
                        {p.fees?.applicationFee || 'Not confirmed. Please check the official website'}
                      </p>
                      <p>
                        <strong>Wait Time:</strong> {p.processingTime}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-700 text-sm">
                      {p.sourceUrl ? (
                        <a
                          href={p.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] inline-flex items-center gap-1 font-bold text-blue-700 dark:text-blue-400 underline"
                        >
                          <span>{p.officialDomain || p.authority || 'Official website'}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="text-amber-800 dark:text-amber-300 font-semibold">
                          Not confirmed. Please check the official website.
                        </span>
                      )}

                      <div className="flex items-center gap-3">
                        <span className="text-slate-500 dark:text-slate-400">
                          Last checked: {p.lastVerified || activeGroundedCountry.lastVerifiedDate}
                        </span>
                        <button
                          type="button"
                          onClick={() => openReportModal(activeGroundedCountry.countryCode, p.pathwayName)}
                          className="min-h-[44px] px-2.5 py-1 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Flag className="w-3.5 h-3.5" />
                          <span>Report</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Disclaimer Repeated at End of Results */}
      <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        {STANDARD_DISCLAIMER}
      </div>

      {/* Report Outdated Info Modal */}
      {reportModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setReportModalOpen(false);
          }}
        >
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Report outdated info
              </h3>
              <button
                type="button"
                onClick={() => setReportModalOpen(false)}
                aria-label="Close"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300">
              Route: <strong>{reportRouteName || reportTargetCountry}</strong>
            </p>

            {reportFeedback ? (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-base text-emerald-900 dark:text-emerald-100">
                {reportFeedback}
              </div>
            ) : (
              <form onSubmit={handleSubmitOutdatedReport} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    What changed on the official website?
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={reportNote}
                    onChange={(e) => setReportNote(e.target.value)}
                    placeholder="e.g. The fee increased or the salary limit changed on gov.uk..."
                    className="w-full px-3.5 py-2.5 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setReportModalOpen(false)}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={reportSubmitting}
                    className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer disabled:opacity-60"
                  >
                    {reportSubmitting ? 'Sending...' : 'Send Report'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
