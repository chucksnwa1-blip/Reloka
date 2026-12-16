import React, { useState, useMemo, useEffect } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  Compass,
  Check,
  Clock,
  DollarSign,
  FileText,
  HelpCircle,
  Globe2,
  GraduationCap,
  Briefcase,
  Scale,
  Plus,
  ShieldAlert
} from 'lucide-react';
import {
  RelocationProfile,
  DocumentRecord,
  TargetCountry,
  VisaPathway,
  UniversityInstitution,
  SponsoringEmployer,
  ImmigrationExpert
} from '../types';
import {
  ORIGIN_COUNTRIES,
  PRIMARY_ORIGIN_CODES,
  FX_RATE_AS_OF_DATE,
  getOriginCountry,
  formatApproxHomeCurrencyFromUSD
} from '../data/originCountries';
import { EXPANDED_VISA_PATHWAYS } from '../data/expandedDirectoryData';
import { buildAll13JourneyRoutes } from '../data/journeyTemplates';
import { getPairOriginNotes, NO_SPECIAL_PAIR_RULES_MESSAGE } from '../data/pairOriginNotes';
import { ScamWarningBox } from './ScamWarningBox';
import { ListingVerificationBadge } from './ListingVerificationBadge';
import { OFFICIAL_REGISTERS_BY_COUNTRY } from '../data/officialRegisters';
import { STANDARD_DISCLAIMER } from '../utils/immigrationRulesEngine';
import { JourneyStepIllustration } from './RelokaIllustrations';

interface VisaProgressTimelineProps {
  userProfile: RelocationProfile;
  documents: DocumentRecord[];
  selectedTargetCountry?: TargetCountry;
  pathways?: VisaPathway[];
  universities?: UniversityInstitution[];
  employers?: SponsoringEmployer[];
  experts?: ImmigrationExpert[];
  selectedPathwayId?: string;
  onSelectPathwayId?: (pathwayId: string) => void;
  onUpdateOriginCountry?: (originCode: string) => void;
  onToggleDocumentCheck?: (docId: string) => void;
  onAddDocument?: (doc: DocumentRecord) => void;
  onOpenUploadModal?: () => void;
  onOpenDossierExport?: () => void;
  onNavigateTab?: (tab: string) => void;
}

const DOC_CATEGORY_LABELS: Record<string, string> = {
  PASSPORT: 'Valid Passport',
  TRANSCRIPT: 'Degree / School Transcript',
  BANK_STATEMENT: 'Bank Statements / Money Proof',
  EMPLOYMENT_LETTER: 'Job Offer / Work Reference Letter',
  CREDENTIAL_EVALUATION: 'Certificate Check'
};

function getDocCategoryLabel(category: string, countryCode: TargetCountry): string {
  if (category === 'CREDENTIAL_EVALUATION') {
    switch (countryCode) {
      case 'CAN':
        return 'Certificate Check (WES / ICAS / IQAS / CES / ICES)';
      case 'DEU':
        return 'Degree Check (Anabin / ZAB)';
      case 'GBR':
        return 'Qualification Check (Ecctis)';
      case 'AUS':
        return 'Skills Assessment (ACS / Engineers Australia / VETASSESS)';
      case 'NLD':
        return 'Degree Check (Nuffic / IDW)';
      default:
        return 'Degree / Certificate Check';
    }
  }
  return DOC_CATEGORY_LABELS[category] || category;
}

export const VisaProgressTimeline: React.FC<VisaProgressTimelineProps> = ({
  userProfile,
  documents,
  selectedTargetCountry,
  pathways,
  universities = [],
  employers = [],
  experts = [],
  selectedPathwayId,
  onSelectPathwayId,
  onUpdateOriginCountry,
  onToggleDocumentCheck,
  onAddDocument,
  onOpenUploadModal,
  onOpenDossierExport,
  onNavigateTab
}) => {
  const routes = useMemo(
    () => buildAll13JourneyRoutes(pathways && pathways.length > 0 ? pathways : EXPANDED_VISA_PATHWAYS),
    [pathways]
  );

  const [internalPathwayId, setInternalPathwayId] = useState<string>(() => {
    if (selectedPathwayId && routes.some((r) => r.pathwayId === selectedPathwayId)) {
      return selectedPathwayId;
    }
    if (selectedTargetCountry) {
      const match = routes.find((r) => r.countryCode === selectedTargetCountry);
      if (match) return match.pathwayId;
    }
    return routes[0]?.pathwayId || 'pw_can_express_entry';
  });

  useEffect(() => {
    if (selectedPathwayId && routes.some((r) => r.pathwayId === selectedPathwayId)) {
      setInternalPathwayId(selectedPathwayId);
    }
  }, [selectedPathwayId, routes]);

  const activeRoute = useMemo(
    () => routes.find((r) => r.pathwayId === internalPathwayId) || routes[0],
    [routes, internalPathwayId]
  );

  const handleRouteSelect = (nextId: string) => {
    setInternalPathwayId(nextId);
    onSelectPathwayId?.(nextId);
  };

  const [currentStepNumber, setCurrentStepNumber] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(`reloka_journey_active_${activeRoute.pathwayId}`);
      const parsed = saved ? Number(saved) : 1;
      return parsed >= 1 && parsed <= 12 ? parsed : 1;
    } catch {
      return 1;
    }
  });

  const [completedStepNums, setCompletedStepNums] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(`reloka_journey_completed_${activeRoute.pathwayId}`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [showNeedHelp, setShowNeedHelp] = useState(false);
  const [quickAddTitle, setQuickAddTitle] = useState('');
  const [quickAddCategory, setQuickAddCategory] = useState<DocumentRecord['category']>('PASSPORT');
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [quickAddConsent, setQuickAddConsent] = useState(false);
  const [quickAddError, setQuickAddError] = useState<string | null>(null);

  useEffect(() => {
    setShowNeedHelp(false);
    try {
      const savedActive = localStorage.getItem(`reloka_journey_active_${activeRoute.pathwayId}`);
      const parsedActive = savedActive ? Number(savedActive) : 1;
      setCurrentStepNumber(parsedActive >= 1 && parsedActive <= 12 ? parsedActive : 1);

      const savedDone = localStorage.getItem(`reloka_journey_completed_${activeRoute.pathwayId}`);
      setCompletedStepNums(savedDone ? JSON.parse(savedDone) : []);
    } catch {
      setCurrentStepNumber(1);
      setCompletedStepNums([]);
    }
  }, [activeRoute.pathwayId]);

  const selectStep = (num: number) => {
    const clamped = Math.max(1, Math.min(12, num));
    setCurrentStepNumber(clamped);
    try {
      localStorage.setItem(`reloka_journey_active_${activeRoute.pathwayId}`, String(clamped));
    } catch {}
  };

  const toggleStepDone = (stepNum: number) => {
    setCompletedStepNums((prev) => {
      const exists = prev.includes(stepNum);
      const next = exists ? prev.filter((n) => n !== stepNum) : [...prev, stepNum];
      try {
        localStorage.setItem(`reloka_journey_completed_${activeRoute.pathwayId}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleNextStep = () => {
    if (!completedStepNums.includes(currentStepNumber)) {
      toggleStepDone(currentStepNumber);
    }
    if (currentStepNumber < 12) {
      selectStep(currentStepNumber + 1);
    }
  };

  // Enforce ONE ROUTE, ONE COUNTRY'S RULES: hide any untagged or cross-country steps
  const visibleSteps = useMemo(
    () => activeRoute.steps.filter((s) => s.destinationCountry === activeRoute.countryCode),
    [activeRoute]
  );

  const activeStep =
    visibleSteps.find((s) => s.stepNumber === currentStepNumber) || visibleSteps[0];
  const isCurrentStepDone = activeStep ? completedStepNums.includes(activeStep.stepNumber) : false;

  const activeOrigin = getOriginCountry(userProfile.nationality || userProfile.localCurrency || 'NGA');
  const isPrimaryOrigin = PRIMARY_ORIGIN_CODES.includes(activeOrigin.code);

  // Rules to note for this exact (destinationCountry, originCountry) pair
  const pairOriginNotes = useMemo(() => {
    if (!activeStep) return [];
    const exactCategoryNotes = getPairOriginNotes({
      destinationCountry: activeRoute.countryCode,
      originCountry: activeOrigin.code,
      destinationRouteId: activeRoute.pathwayId,
      category: activeStep.originNoteCategory
    });
    if (exactCategoryNotes.length > 0) return exactCategoryNotes;

    // On Step 1 (nationality), show general pair rules; for other steps, avoid repeating unrelated notes
    if (activeStep.originNoteCategory === 'nationality') {
      return getPairOriginNotes({
        destinationCountry: activeRoute.countryCode,
        originCountry: activeOrigin.code,
        destinationRouteId: activeRoute.pathwayId,
        category: 'nationality'
      });
    }
    return [];
  }, [activeRoute.countryCode, activeRoute.pathwayId, activeOrigin.code, activeStep]);

  // Separate Canada Study Permit origin note (never mixed into Express Entry eligibility)
  const canadaStudyPermitNotes = useMemo(() => {
    if (activeRoute.countryCode !== 'CAN' || activeStep?.stepNumber !== 1) return [];
    return getPairOriginNotes({
      destinationCountry: 'CAN',
      originCountry: activeOrigin.code,
      destinationRouteId: 'can_study_permit',
      category: 'study'
    });
  }, [activeRoute.countryCode, activeStep?.stepNumber, activeOrigin.code]);

  const matchingDocsForStep = useMemo(() => {
    if (!activeStep) return [];
    return activeStep.requiredDocCategories.map((cat) => {
      const matching = documents.filter((d) => d.category === cat);
      const best =
        matching.find((d) => d.status === 'CHECKED_BY_YOU') ||
        matching.find((d) => d.status === 'UPLOADED') ||
        matching[0] ||
        null;
      return {
        category: cat,
        label: getDocCategoryLabel(cat, activeRoute.countryCode),
        doc: best
      };
    });
  }, [activeStep, documents, activeRoute.countryCode]);

  const isListingStrictlyVerified = (
    verification?: {
      isVerified?: boolean;
      verifiedDate?: string;
      verificationSourceName?: string;
      verificationSourceUrl?: string;
      officialRegisterUrl?: string;
      registerIdOrNumber?: string;
    },
    isSampleExample?: boolean
  ) =>
    Boolean(
      !isSampleExample &&
        verification?.isVerified &&
        verification?.verifiedDate &&
        verification?.verificationSourceName &&
        verification?.verificationSourceUrl &&
        (verification?.officialRegisterUrl || verification?.verificationSourceUrl) &&
        verification?.registerIdOrNumber
    );

  const filteredUniversities = useMemo(
    () =>
      universities
        .filter(
          (u) =>
            u.country === activeRoute.countryCode &&
            isListingStrictlyVerified(u.verification, u.isSampleExample)
        )
        .slice(0, 4),
    [universities, activeRoute.countryCode]
  );

  const filteredEmployers = useMemo(
    () =>
      employers
        .filter(
          (e) =>
            e.country === activeRoute.countryCode &&
            isListingStrictlyVerified(e.verification, e.isSampleExample)
        )
        .slice(0, 4),
    [employers, activeRoute.countryCode]
  );

  const filteredExperts = useMemo(
    () =>
      experts
        .filter(
          (ex) =>
            ex.countryFocus.includes(activeRoute.countryCode) &&
            isListingStrictlyVerified(ex.verification, ex.isSampleExample)
        )
        .slice(0, 4),
    [experts, activeRoute.countryCode]
  );

  const activeCountryRegisters =
    OFFICIAL_REGISTERS_BY_COUNTRY[activeRoute.countryCode] || OFFICIAL_REGISTERS_BY_COUNTRY.CAN;

  const handleQuickAddDoc = (e: React.FormEvent) => {
    e.preventDefault();
    setQuickAddError(null);
    if (!quickAddConsent) {
      setQuickAddError('Please tick the privacy consent box first.');
      return;
    }
    if (!quickAddTitle.trim() || !onAddDocument) return;
    onAddDocument({
      id: `doc_${Date.now()}`,
      title: quickAddTitle.trim(),
      category: quickAddCategory,
      fileName: `${quickAddTitle.trim().toLowerCase().replace(/\s+/g, '_')}.pdf`,
      fileSize: 'Added in guide',
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'UPLOADED',
      userChecked: true,
      validationNotes: ['Added from your Step-by-Step Guide checklist.']
    });
    setQuickAddTitle('');
    setShowQuickAdd(false);
  };

  const progressPercent = Math.round((currentStepNumber / 12) * 100);

  return (
    <div className="space-y-6 py-4 pb-10">
      {/* Top Route & Origin Selection Header */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-teal-800 dark:text-teal-300 text-sm font-bold">
              <Compass className="w-4 h-4" />
              <span>Step-by-Step Guide (12 Simple Steps)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {activeRoute.flagEmoji} {activeRoute.countryName}: {activeRoute.routeTitle}
            </h1>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span
                className={`px-3 py-1 rounded-lg text-xs font-extrabold border ${
                  activeRoute.guideStatus === 'FULL_GUIDE'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800'
                    : 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/50 dark:text-amber-200 dark:border-amber-800'
                }`}
              >
                {activeRoute.guideStatusLabel}
              </span>
              <span className="text-sm text-slate-600 dark:text-slate-400">
                {activeRoute.shortTagline}
              </span>
            </div>
          </div>

          {/* Route Picker + Origin Picker */}
          <div className="flex flex-col sm:flex-row gap-3 lg:min-w-[360px]">
            <div className="flex-1">
              <label htmlFor="journey-route-select" className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                Choose a visa route (All 13)
              </label>
              <select
                id="journey-route-select"
                value={activeRoute.pathwayId}
                onChange={(e) => handleRouteSelect(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold text-slate-900 dark:text-white"
              >
                <optgroup label="Full guides (Ready now)">
                  {routes
                    .filter((r) => r.guideStatus === 'FULL_GUIDE')
                    .map((r) => (
                      <option key={r.pathwayId} value={r.pathwayId}>
                        {r.flagEmoji} {r.countryName} — {r.routeTitle} (Full guide)
                      </option>
                    ))}
                </optgroup>
                <optgroup label="Basic information (Full guide coming soon)">
                  {routes
                    .filter((r) => r.guideStatus !== 'FULL_GUIDE')
                    .map((r) => (
                      <option key={r.pathwayId} value={r.pathwayId}>
                        {r.flagEmoji} {r.countryName} — {r.routeTitle} (Coming soon)
                      </option>
                    ))}
                </optgroup>
              </select>
            </div>

            {onUpdateOriginCountry && (
              <div className="sm:w-52">
                <label htmlFor="journey-origin-select" className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Where are you from?
                </label>
                <select
                  id="journey-origin-select"
                  value={isPrimaryOrigin ? activeOrigin.code : activeOrigin.code}
                  onChange={(e) => onUpdateOriginCountry(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold text-slate-900 dark:text-white"
                >
                  <optgroup label="Quick pick">
                    {PRIMARY_ORIGIN_CODES.map((code) => {
                      const oc = getOriginCountry(code);
                      return (
                        <option key={oc.code} value={oc.code}>
                          {oc.flagEmoji} {oc.name} ({oc.currency})
                        </option>
                      );
                    })}
                  </optgroup>
                  <optgroup label="More countries">
                    {ORIGIN_COUNTRIES.filter((c) => !PRIMARY_ORIGIN_CODES.includes(c.code)).map((oc) => (
                      <option key={oc.code} value={oc.code}>
                        {oc.flagEmoji} {oc.name} ({oc.currency})
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Honest Coming-Soon Banner for 9 routes */}
        {activeRoute.guideStatus === 'COMING_SOON' && (
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
              <strong>Basic information. Full guide coming soon.</strong> We are still checking the detailed country steps for this route against official government pages. Use the 12-step outline below to prepare, and always check the official website link directly before you pay or apply.
            </div>
          </div>
        )}

        {/* Clear Progress Bar: Step X of 12 */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                Step {currentStepNumber} of 12
              </span>
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                ({completedStepNums.length} of 12 marked done)
              </span>
            </div>
            <span className="text-sm font-bold text-teal-800 dark:text-teal-300">
              {progressPercent}% through the guide
            </span>
          </div>

          <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-teal-600 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Interactive 12-Step Selector Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1">
            {visibleSteps.map((st) => {
              const isActive = st.stepNumber === currentStepNumber;
              const isDone = completedStepNums.includes(st.stepNumber);
              return (
                <button
                  key={st.stepKey}
                  type="button"
                  onClick={() => selectStep(st.stepNumber)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#0f3d5e] text-white border-[#0f3d5e] shadow-xs'
                      : isDone
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-xs flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-white text-[#0f3d5e]'
                        : isDone
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {isDone ? <Check className="w-3 h-3" /> : st.stepNumber}
                  </span>
                  <span>{st.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Step Main Card */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-4">
            <JourneyStepIllustration stepNumber={activeStep.stepNumber} />
            <div className="space-y-1">
              <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                Step {activeStep.stepNumber} of 12
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {activeStep.title}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleStepDone(activeStep.stepNumber)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                isCurrentStepDone
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-200'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>{isCurrentStepDone ? 'Done ✓' : 'Mark as done'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowNeedHelp((v) => !v)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer border transition-colors ${
                showNeedHelp
                  ? 'bg-amber-100 text-amber-950 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-700'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-50'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>Need help?</span>
            </button>
          </div>
        </div>

        {/* What it is + Why it matters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              What this step is
            </h3>
            <p className="text-base font-medium text-slate-900 dark:text-white leading-relaxed">
              {activeStep.whatItIs}
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Why it matters
            </h3>
            <p className="text-base text-slate-800 dark:text-slate-200 leading-relaxed">
              {activeStep.whyItMatters}
            </p>
          </div>
        </div>

        {/* Exactly what to do */}
        <div className="space-y-3">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Exactly what to do
          </h3>
          <ol className="space-y-2.5">
            {activeStep.whatToDo.map((actionText, idx) => (
              <li
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-start gap-3 text-base text-slate-800 dark:text-slate-200"
              >
                <span className="w-6 h-6 rounded-full bg-[#0f3d5e] text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{actionText}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Pair-Pure Home Country Notes (Destination + Origin) */}
        <div className="p-4 sm:p-5 rounded-2xl bg-teal-50/70 dark:bg-teal-950/25 border border-teal-200 dark:border-teal-800 space-y-3">
          <div className="flex items-center gap-2 text-sm font-extrabold text-teal-900 dark:text-teal-200">
            <Globe2 className="w-4 h-4 shrink-0" />
            <span>
              {activeOrigin.flagEmoji} Rules to note if applying from {activeOrigin.name} for {activeRoute.countryName}
            </span>
          </div>

          {pairOriginNotes.length === 0 ? (
            <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
              {NO_SPECIAL_PAIR_RULES_MESSAGE}
            </p>
          ) : (
            <div className="space-y-3">
              {pairOriginNotes.map((note) => (
                <div
                  key={note.id}
                  className="p-3.5 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-teal-200/80 dark:border-teal-800/80 space-y-1.5"
                >
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {note.title}
                  </p>
                  <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                    {note.text}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs pt-0.5">
                    <a
                      href={note.officialSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-blue-700 dark:text-blue-400 underline"
                    >
                      <span>{note.officialSourceLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                    {note.checkedDate && (
                      <span className="text-slate-600 dark:text-slate-400">
                        Checked on {note.checkedDate} ({note.officialSourceLabel})
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Separate Study Permit Note (shown cleanly outside Express Entry work rules) */}
        {canadaStudyPermitNotes.length > 0 && (
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
              <GraduationCap className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
              <span>Applying for a Canada Study Permit instead? (Separate route)</span>
            </div>
            {canadaStudyPermitNotes.map((note) => (
              <div key={note.id} className="space-y-1 text-sm text-slate-700 dark:text-slate-300">
                <p className="font-bold text-slate-900 dark:text-white">{note.title}</p>
                <p className="leading-relaxed">{note.text}</p>
                <div className="flex flex-wrap items-center gap-3 text-xs pt-0.5">
                  <a
                    href={note.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-blue-700 dark:text-blue-400 underline"
                  >
                    <span>{note.officialSourceLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  {note.checkedDate && (
                    <span className="text-slate-600 dark:text-slate-400">
                      Checked on {note.checkedDate} ({note.officialSourceLabel})
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* What you need + Connected My Documents status */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                <span>What you need & My Documents</span>
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Connected to your My Documents checklist. Add or mark items ready right here.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {onAddDocument && (
                <button
                  type="button"
                  onClick={() => setShowQuickAdd((v) => !v)}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Document</span>
                </button>
              )}
              {!onAddDocument && onOpenUploadModal && (
                <button
                  type="button"
                  onClick={onOpenUploadModal}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Document</span>
                </button>
              )}
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('documents')}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-sm font-bold cursor-pointer"
                >
                  Open My Documents
                </button>
              )}
            </div>
          </div>

          <ul className="space-y-1.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
            {activeStep.whatYouNeed.map((need, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-1" />
                <span>{need}</span>
              </li>
            ))}
          </ul>

          {showQuickAdd && onAddDocument && (
            <form onSubmit={handleQuickAddDoc} className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Do not upload anything you are not comfortable storing. You can delete files at any time.
              </p>
              {quickAddError && (
                <p className="text-xs sm:text-sm font-bold text-rose-700 dark:text-rose-300">
                  {quickAddError}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input
                  type="text"
                  required
                  value={quickAddTitle}
                  onChange={(e) => setQuickAddTitle(e.target.value)}
                  placeholder="Document name (e.g. Police Certificate)"
                  className="min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-base"
                />
                <select
                  value={quickAddCategory}
                  onChange={(e) => setQuickAddCategory(e.target.value as DocumentRecord['category'])}
                  className="min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-base"
                >
                  <option value="PASSPORT">Passport</option>
                  <option value="TRANSCRIPT">Degree / Transcript</option>
                  <option value="CREDENTIAL_EVALUATION">Certificate Check</option>
                  <option value="BANK_STATEMENT">Bank Statement</option>
                  <option value="EMPLOYMENT_LETTER">Job Offer / Work Letter</option>
                </select>
                <button
                  type="submit"
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer"
                >
                  Save to My Documents
                </button>
              </div>
              <label className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 cursor-pointer min-h-[44px] pt-1">
                <input
                  type="checkbox"
                  checked={quickAddConsent}
                  onChange={(e) => {
                    setQuickAddConsent(e.target.checked);
                    setQuickAddError(null);
                  }}
                  className="w-5 h-5 rounded mt-0.5 shrink-0"
                />
                <span>
                  I agree to the{' '}
                  <button
                    type="button"
                    onClick={() => onNavigateTab?.('privacy')}
                    className="underline font-bold text-blue-700 dark:text-blue-400 cursor-pointer"
                  >
                    Privacy Policy
                  </button>{' '}
                  and understand my documents are stored securely and only visible to me.
                </span>
              </label>
            </form>
          )}

          {/* Synced Document Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            {matchingDocsForStep.map(({ category, label, doc }) => {
              const isAdded = doc && (doc.status === 'UPLOADED' || doc.status === 'CHECKED_BY_YOU');
              const statusText =
                doc?.status === 'CHECKED_BY_YOU'
                  ? 'Checked off by you'
                  : doc?.status === 'UPLOADED'
                  ? 'Uploaded'
                  : 'Not added yet';

              return (
                <div
                  key={category}
                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
                    isAdded
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {label}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {doc ? `${doc.title} • ${statusText}` : statusText}
                    </p>
                  </div>

                  {doc && onToggleDocumentCheck ? (
                    <button
                      type="button"
                      onClick={() => onToggleDocumentCheck(doc.id)}
                      className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 cursor-pointer ${
                        doc.status === 'CHECKED_BY_YOU'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600'
                      }`}
                    >
                      {doc.status === 'CHECKED_BY_YOU' ? 'Ready ✓' : 'Mark ready'}
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-amber-800 dark:text-amber-300 shrink-0">
                      Add needed
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Duration, Official Cost + Home Currency, Official Link + Checked Date */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-blue-600" />
              <span>How long it takes</span>
            </span>
            <p className="text-base font-extrabold text-slate-900 dark:text-white">
              {activeStep.howLongItTakes}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-emerald-600" />
              <span>How much it costs</span>
            </span>
            <p className="text-base font-extrabold text-slate-900 dark:text-white">
              {activeStep.isUnconfirmed && activeStep.stepNumber === 7
                ? 'Not confirmed yet. Please check the official website.'
                : activeStep.howMuchItCostsOfficial}
            </p>
            {activeStep.approxCostUSD && activeStep.approxCostUSD > 0 && (
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {formatApproxHomeCurrencyFromUSD(activeStep.approxCostUSD, activeOrigin.code)} (FX {FX_RATE_AS_OF_DATE})
              </p>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
              Official Government Link
            </span>
            <a
              href={activeStep.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-extrabold text-blue-700 dark:text-blue-400 underline"
            >
              <span>{activeStep.officialLinkLabel}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {activeStep.isUnconfirmed || !activeStep.checkedDate
                ? 'Not confirmed yet. Please check the official website.'
                : `Checked on ${activeStep.checkedDate}${activeStep.checkedSourceName ? ` — Source: ${activeStep.checkedSourceName}` : ''}`}
            </p>
          </div>
        </div>

        {/* Official Sources & Checked Dates for Specific Rules on This Step */}
        {activeStep.sourceCitations && activeStep.sourceCitations.length > 0 && (
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 block">
              Where each rule was checked ({activeRoute.countryName} official links)
            </span>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {activeStep.sourceCitations.map((cit, cIdx) => (
                <li key={cIdx} className="flex flex-wrap items-center justify-between gap-2 text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-white">{cit.label}</span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={cit.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-blue-700 dark:text-blue-400 underline"
                    >
                      <span>{cit.sourceName}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                    {cit.checkedDate && (
                      <span className="text-slate-500 dark:text-slate-400">
                        Checked on {cit.checkedDate}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* CONNECTED VERIFIED SCHOOLS (Shown at study-related steps, filtered to country) */}
        {activeStep.connectSchools && (
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                <span>Approved Schools in {activeRoute.countryName}</span>
              </h3>
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('directory')}
                  className="min-h-[44px] px-3 text-sm font-bold text-blue-700 dark:text-blue-400 underline cursor-pointer"
                >
                  Open official registers
                </button>
              )}
            </div>

            {filteredUniversities.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredUniversities.map((uni) => (
                  <div
                    key={uni.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2.5"
                  >
                    <div>
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                        {uni.name}
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {uni.city} • Approx. tuition: {uni.tuitionFeeRangeUSD}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Intakes: {uni.intakeMonths.join(', ')}
                      </p>
                    </div>

                    <ListingVerificationBadge
                      itemType="SCHOOL"
                      itemId={uni.id}
                      itemName={uni.name}
                      countryCode={activeRoute.countryCode}
                      verification={uni.verification}
                      directWebsiteUrl={uni.officialWebsiteUrl}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 space-y-2">
                <p>
                  Check approved schools directly on the official government register for {activeRoute.countryName}:
                </p>
                <a
                  href={activeCountryRegisters.schoolRegisterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-blue-700 dark:text-blue-400 underline min-h-[44px]"
                >
                  <span>{activeCountryRegisters.schoolRegisterName}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              </div>
            )}
          </div>
        )}

        {/* CONNECTED VERIFIED JOB OFFERS (Shown ONLY on job-offer routes at Step 3) */}
        {activeStep.connectJobOffers && (
          <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-teal-700 dark:text-teal-400" />
                <span>Sponsoring Employers in {activeRoute.countryName}</span>
              </h3>
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('directory')}
                  className="min-h-[44px] px-3 text-sm font-bold text-blue-700 dark:text-blue-400 underline cursor-pointer"
                >
                  Open official registers
                </button>
              )}
            </div>

            {filteredEmployers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredEmployers.map((emp) => (
                  <div
                    key={emp.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2.5"
                  >
                    <div>
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                        {emp.companyName}
                      </h4>
                      <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                        {emp.featuredJobTitle}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {emp.location} • Typical pay: {emp.salaryRangeUSD}
                      </p>
                    </div>

                    <ListingVerificationBadge
                      itemType="JOB_OFFER"
                      itemId={emp.id}
                      itemName={`${emp.companyName} — ${emp.featuredJobTitle}`}
                      countryCode={activeRoute.countryCode}
                      verification={emp.verification}
                      directWebsiteUrl={emp.officialCareersUrl}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 space-y-2">
                <p>
                  Check licensed sponsor employers directly on the official government register for {activeRoute.countryName}:
                </p>
                <a
                  href={activeCountryRegisters.employerRegisterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-blue-700 dark:text-blue-400 underline min-h-[44px]"
                >
                  <span>{activeCountryRegisters.employerRegisterName}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              </div>
            )}
          </div>
        )}

        {/* SCAM WARNING BOX (Job offer step, money proof step, or Apply step) */}
        {(activeStep.showScamBox || showNeedHelp) && (
          <ScamWarningBox
            compact={!showNeedHelp}
            onOpenAvoidScams={onNavigateTab ? () => onNavigateTab('avoid-scams') : undefined}
          />
        )}

        {/* CONNECTED IMMIGRATION LAWYERS (Shown inside "Need help?" OR at Step 7 Apply) */}
        {(showNeedHelp || activeStep.connectLawyers) && (
          <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <Scale className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                  <span>Legal Help & Questions ({activeRoute.countryName})</span>
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Direct booking is coming soon. Always verify any representative’s license on the official regulator register before paying anyone.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {onNavigateTab && (
                  <button
                    type="button"
                    onClick={() => onNavigateTab('coach')}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-sm font-bold cursor-pointer"
                  >
                    Ask a Question
                  </button>
                )}
                {onNavigateTab && (
                  <button
                    type="button"
                    onClick={() => onNavigateTab('avoid-scams')}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    <span>Avoid Scams</span>
                  </button>
                )}
              </div>
            </div>

            {filteredExperts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredExperts.map((exp) => (
                  <div
                    key={exp.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2.5"
                  >
                    <div>
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                        {exp.name}
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300">{exp.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Listed license: <strong>{exp.licenseNumber}</strong> ({exp.accreditationBody})
                      </p>
                    </div>

                    <ListingVerificationBadge
                      itemType="LAWYER"
                      itemId={exp.id}
                      itemName={exp.name}
                      countryCode={activeRoute.countryCode}
                      verification={exp.verification}
                      directWebsiteUrl={exp.officialRegisterUrl}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Prominent Previous / Next Step Action Footer */}
        <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentStepNumber <= 1}
            onClick={() => selectStep(currentStepNumber - 1)}
            className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-bold text-base inline-flex items-center gap-2 disabled:opacity-40 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous step</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {onNavigateTab && (
              <button
                type="button"
                onClick={() => onNavigateTab('roadmap')}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-[#0f3d5e] dark:text-teal-300 font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>My Reloka Roadmap (PDF)</span>
              </button>
            )}
            {onOpenDossierExport && (
              <button
                type="button"
                onClick={onOpenDossierExport}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-sm cursor-pointer"
              >
                Save Checklist PDF
              </button>
            )}

            {currentStepNumber < 12 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-base inline-flex items-center gap-2 shadow-sm cursor-pointer"
              >
                <span>Next step</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (!isCurrentStepDone) toggleStepDone(12);
                  onNavigateTab?.('settlement');
                }}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base inline-flex items-center gap-2 shadow-sm cursor-pointer"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Finish & View Arrival Tips</span>
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400">
        {STANDARD_DISCLAIMER}
      </div>
    </div>
  );
};
