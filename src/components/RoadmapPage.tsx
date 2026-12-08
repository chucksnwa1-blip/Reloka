import React, { useMemo, useState } from 'react';
import {
  FileText,
  Download,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Unlock,
  Flag,
  RefreshCw,
  SlidersHorizontal,
  ArrowRight,
  Landmark,
  KeyRound,
  RotateCcw,
  ExternalLink,
  X
} from 'lucide-react';
import { DocumentRecord, RelocationProfile, VisaPathway } from '../types';
import {
  BANK_TRANSFER_SETTINGS,
  ONLINE_PAYMENT_PROVIDERS,
  ROADMAP_HONEST_SOURCE_LINE,
  getRoadmapPriceForOrigin
} from '../config/roadmapSettings';
import { buildPersonalRoadmap } from '../utils/roadmapBuilder';
import {
  GeneratedRoadmapPdf,
  generatePersonalRoadmapPDF,
  triggerRoadmapPdfDownload
} from '../utils/roadmapPdfGenerator';
import { getOriginCountry } from '../data/originCountries';

interface RoadmapPageProps {
  userProfile: RelocationProfile;
  pathways: VisaPathway[];
  documents: DocumentRecord[];
  cachedThresholds?: Record<string, any>;
  selectedRouteId?: string;
  onSelectRouteId?: (pathwayId: string) => void;
  onOpenOnboarding: () => void;
  onNavigate: (tab: string) => void;
}

const FULL_ROADMAP_ITEMS = [
  '1. Cover page with your first name and today’s date',
  '2. Where you are starting (your entered age, education, work, savings, language, job offer)',
  '3. Your top 1 to 3 matching routes, plain reasons, and what stops a stronger match',
  '4. Your full step-by-step road from today to arrival with times, costs, and official links',
  '5. Your personal document checklist with local instructions for your home country and tick boxes',
  '6. Your money plan table separating fees only, savings to show, and monthly income to prove',
  '7. A clear visual timeline from today to landing',
  '8. Common mistakes to avoid and how to spot fake agents or fake job offers',
  '9. Your next 3 clear actions to take this week',
  '10. Every official website link used, with real checked dates',
  '11. Plain-language disclaimer and outdated-info link'
];

export const RoadmapPage: React.FC<RoadmapPageProps> = ({
  userProfile,
  pathways,
  documents,
  cachedThresholds,
  selectedRouteId,
  onSelectRouteId,
  onOpenOnboarding,
  onNavigate
}) => {
  const [chosenRouteId, setChosenRouteId] = useState<string>(
    selectedRouteId || pathways[0]?.id || 'pw_can_express_entry'
  );

  // Sync when navigated from another tab with a selected route
  React.useEffect(() => {
    if (selectedRouteId) {
      setChosenRouteId(selectedRouteId);
    }
  }, [selectedRouteId]);

  const activeOrigin = getOriginCountry(userProfile.nationality || userProfile.localCurrency || 'NGA');
  const priceInfo = getRoadmapPriceForOrigin(activeOrigin.code);

  const roadmapData = useMemo(
    () =>
      buildPersonalRoadmap({
        userProfile,
        evaluatedPathways: pathways,
        documents,
        selectedPathwayId: chosenRouteId,
        cachedThresholds
      }),
    [userProfile, pathways, documents, chosenRouteId, cachedThresholds]
  );

  // Payment request state
  const [payerName, setPayerName] = useState(userProfile.fullName || '');
  const [payerContact, setPayerContact] = useState(userProfile.email || '');
  const [paymentReference, setPaymentReference] = useState('');
  const [receiptFileName, setReceiptFileName] = useState('');
  const [submittingPayment, setSubmittingPayment] = useState(false);
  const [paymentSubmittedMsg, setPaymentSubmittedMsg] = useState<string | null>(null);
  const [paymentErrorMsg, setPaymentErrorMsg] = useState<string | null>(null);

  // Access code unlock state
  const [accessCodeInput, setAccessCodeInput] = useState('');
  const [verifyingCode, setVerifyingCode] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [unlockError, setUnlockError] = useState<string | null>(null);
  const [unlockedMeta, setUnlockedMeta] = useState<{ fullName?: string; confirmedAt?: string } | null>(null);

  // PDF generation & download state
  const [generatedPdf, setGeneratedPdf] = useState<GeneratedRoadmapPdf | null>(null);
  const [downloadFeedback, setDownloadFeedback] = useState<string | null>(null);

  // Extras: Refund request + Outdated info report
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [refundName, setRefundName] = useState(userProfile.fullName || '');
  const [refundContact, setRefundContact] = useState(userProfile.email || '');
  const [refundRef, setRefundRef] = useState('');
  const [refundProblem, setRefundProblem] = useState('');
  const [refundBusy, setRefundBusy] = useState(false);
  const [refundStatusMsg, setRefundStatusMsg] = useState<string | null>(null);

  const [showOutdatedModal, setShowOutdatedModal] = useState(false);
  const [outdatedNote, setOutdatedNote] = useState('');
  const [outdatedBusy, setOutdatedBusy] = useState(false);
  const [outdatedStatusMsg, setOutdatedStatusMsg] = useState<string | null>(null);

  const handleRouteSelection = (id: string) => {
    setChosenRouteId(id);
    onSelectRouteId?.(id);
    setGeneratedPdf(null);
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingPayment(true);
    setPaymentSubmittedMsg(null);
    setPaymentErrorMsg(null);

    try {
      const res = await fetch('/api/roadmap/payment-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: payerName.trim(),
          contact: payerContact.trim(),
          paymentReference: paymentReference.trim(),
          receiptFileName: receiptFileName || undefined,
          originCountryCode: activeOrigin.code,
          amountShown: `${priceInfo.localFormatted} (${priceInfo.usdFormatted})`,
          routeId: roadmapData.primaryRoute.pathwayId,
          routeTitle: `${roadmapData.primaryRoute.countryName} - ${roadmapData.primaryRoute.pathwayName}`
        })
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setPaymentErrorMsg(json.error || 'Could not save your request. Please check your details.');
      } else {
        setPaymentSubmittedMsg(json.message || 'We will confirm and send your access code within 24 hours.');
        setPaymentReference('');
        setReceiptFileName('');
      }
    } catch {
      setPaymentErrorMsg('Could not send your request right now. Please try again.');
    } finally {
      setSubmittingPayment(false);
    }
  };

  const handleVerifyAccessCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessCodeInput.trim()) return;
    setVerifyingCode(true);
    setUnlockError(null);

    try {
      const res = await fetch('/api/roadmap/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: accessCodeInput.trim() })
      });
      const json = await res.json();
      if (!res.ok || !json.valid) {
        setUnlockError(json.error || 'Access code not valid yet.');
      } else {
        setIsUnlocked(true);
        setUnlockedMeta({ fullName: json.fullName, confirmedAt: json.confirmedAt });
      }
    } catch {
      setUnlockError('Could not check your code right now. Please try again.');
    } finally {
      setVerifyingCode(false);
    }
  };

  const handleDownloadFullPdf = () => {
    setDownloadFeedback(null);
    try {
      const pdf = generatePersonalRoadmapPDF(roadmapData);
      setGeneratedPdf(pdf);
      triggerRoadmapPdfDownload(pdf);
      setDownloadFeedback(`Downloaded: ${pdf.fileName}`);
    } catch {
      setDownloadFeedback('Could not create the PDF. Please check your entered details and try again.');
    }
  };

  const handleRefundSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRefundBusy(true);
    setRefundStatusMsg(null);
    try {
      const res = await fetch('/api/roadmap/refund-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: refundName.trim(),
          contact: refundContact.trim(),
          referenceOrCode: refundRef.trim(),
          problemDescription: refundProblem.trim()
        })
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setRefundStatusMsg(json.message);
        setRefundProblem('');
      } else {
        setRefundStatusMsg(json.error || 'Could not send refund request.');
      }
    } catch {
      setRefundStatusMsg('Could not send right now. Please email chucksnwa1@gmail.com.');
    } finally {
      setRefundBusy(false);
    }
  };

  const handleOutdatedSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!outdatedNote.trim()) return;
    setOutdatedBusy(true);
    setOutdatedStatusMsg(null);
    try {
      const res = await fetch('/api/visa/report-outdated', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          countryCode: roadmapData.primaryRoute.countryCode,
          pathwayId: roadmapData.primaryRoute.pathwayId,
          reportedThreshold: roadmapData.primaryRoute.pathwayName,
          officialUrl: roadmapData.primaryRoute.officialSourceUrl,
          notes: outdatedNote.trim()
        })
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setOutdatedStatusMsg('Thank you. Your report was saved and will be checked against official websites.');
        setOutdatedNote('');
      } else {
        setOutdatedStatusMsg(json.error || 'Could not save report.');
      }
    } catch {
      setOutdatedStatusMsg('Could not send right now. Please email chucksnwa1@gmail.com.');
    } finally {
      setOutdatedBusy(false);
    }
  };

  // Stop honestly if profile is incomplete
  if (!roadmapData.completeness.isComplete) {
    return (
      <div className="max-w-3xl mx-auto py-8 space-y-6">
        <div className="bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-7 h-7 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h1 className="text-2xl font-extrabold text-[#0f3d5e] dark:text-white">
                Complete your details first to build My Reloka Roadmap
              </h1>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Reloka never invents missing details. Before we can show your preview or make your personal PDF roadmap, please fill in these missing items:
              </p>
            </div>
          </div>

          <ul className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 space-y-2 text-base text-amber-950 dark:text-amber-100 font-semibold">
            {roadmapData.completeness.missingFields.map((field) => (
              <li key={field.key} className="flex items-center gap-2">
                <span>•</span>
                <span>{field.label}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onOpenOnboarding}
            className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#0f3d5e] hover:bg-[#0c314d] text-white font-bold text-base inline-flex items-center gap-2 cursor-pointer"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span>Complete Your Details</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header Banner */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-[#0d5c63] dark:text-teal-300 text-xs font-bold">
              <FileText className="w-3.5 h-3.5" />
              Personal PDF Guide
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f3d5e] dark:text-white tracking-tight">
              My Reloka Roadmap
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              A personal, easy-to-read PDF made from your entered details—showing where you start, your best routes, step-by-step actions, local documents, and clear costs.
            </p>
            <p className="text-sm font-semibold text-[#0d5c63] dark:text-teal-300">
              {ROADMAP_HONEST_SOURCE_LINE}
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 sm:min-w-[260px] space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Roadmap Price ({activeOrigin.name})
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-[#0f3d5e] dark:text-white">
                {priceInfo.localFormatted}
              </span>
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                (about {priceInfo.usdFormatted})
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {priceInfo.priceNote} Page 1 preview is free below.
            </p>
          </div>
        </div>

        {/* Route selector */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex-1">
            <label htmlFor="roadmap-route-select" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
              Choose which route your roadmap focuses on (default is your #1 match):
            </label>
            <select
              id="roadmap-route-select"
              value={chosenRouteId}
              onChange={(e) => handleRouteSelection(e.target.value)}
              className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-base"
            >
              {pathways.map((p, idx) => {
                const isFull =
                  p.id === 'pw_can_express_entry' ||
                  p.id === 'pw_gbr_skilled_worker' ||
                  p.id === 'pw_deu_opportunity_card' ||
                  p.id === 'pw_aus_subclass_189';
                return (
                  <option key={p.id} value={p.id}>
                    {idx === 0 ? '★ Top Match: ' : ''}
                    {p.countryName} — {p.pathwayName} ({p.matchLabel}) • {isFull ? 'Full guide' : 'Coming soon (shorter guide)'}
                  </option>
                );
              })}
            </select>
          </div>

          <button
            type="button"
            onClick={onOpenOnboarding}
            className="min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 text-slate-800 dark:text-slate-100 text-sm font-bold inline-flex items-center gap-2 shrink-0 cursor-pointer self-end"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Edit My Details</span>
          </button>
        </div>

        {roadmapData.isShorterPreviewForComingSoon && (
          <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 flex items-start gap-2.5 text-sm text-amber-950 dark:text-amber-100">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Basic information. Full guide coming soon.</strong>{' '}
              This route does not have a full 12-step guide yet, so its PDF provides a shorter verified overview. For the deepest step-by-step road, you can pick one of the 4 Full Guide routes (Canada Express Entry, UK Skilled Worker, Germany Opportunity Card, or Australia Subclass 189).
            </div>
          </div>
        )}
      </section>

      {/* FREE PREVIEW: PAGE 1 ONLY */}
      <section className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-xl font-extrabold text-[#0f3d5e] dark:text-white">
            Free Preview (Page 1 of Your Roadmap)
          </h2>
          <span className="px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
            Free to view before paying
          </span>
        </div>

        {/* Simulated Page 1 Paper Card */}
        <div className="bg-white dark:bg-slate-900 border-2 border-[#0f3d5e]/20 dark:border-slate-700 rounded-3xl overflow-hidden shadow-md">
          {/* Page 1 Cover Strip */}
          <div className="bg-[#0f3d5e] text-white p-6 sm:p-8 border-b-4 border-[#0d5c63]">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white text-[#0f3d5e] font-black text-xl flex items-center justify-center">
                  R
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-200 font-bold">RELOKA</p>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">My Reloka Roadmap</h3>
                </div>
              </div>
              <div className="text-left sm:text-right text-sm text-slate-200">
                <p>
                  Prepared for: <strong className="text-white">{roadmapData.firstName}</strong>
                </p>
                <p>Date: {roadmapData.generatedDate}</p>
              </div>
            </div>
          </div>

          {/* Page 1 Content: Starting Point + #1 Best Route */}
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Where You Are Starting */}
            <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 space-y-3">
              <h4 className="text-lg font-extrabold text-[#0f3d5e] dark:text-white">
                Where you are starting
              </h4>
              <dl className="divide-y divide-slate-200 dark:divide-slate-700 text-sm sm:text-base">
                <div className="py-2 flex justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400">Home country</dt>
                  <dd className="font-bold text-slate-900 dark:text-white text-right">{roadmapData.startingPoint.homeCountry}</dd>
                </div>
                <div className="py-2 flex justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400">Age</dt>
                  <dd className="font-bold text-slate-900 dark:text-white text-right">{roadmapData.startingPoint.age}</dd>
                </div>
                <div className="py-2 flex justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400">Education</dt>
                  <dd className="font-bold text-slate-900 dark:text-white text-right">{roadmapData.startingPoint.education}</dd>
                </div>
                <div className="py-2 flex justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400">Work experience</dt>
                  <dd className="font-bold text-slate-900 dark:text-white text-right">{roadmapData.startingPoint.workExperience}</dd>
                </div>
                <div className="py-2 flex justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400">Savings entered</dt>
                  <dd className="font-bold text-slate-900 dark:text-white text-right">{roadmapData.startingPoint.savings}</dd>
                </div>
                <div className="py-2 flex justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400">Language test</dt>
                  <dd className="font-bold text-slate-900 dark:text-white text-right">{roadmapData.startingPoint.language}</dd>
                </div>
                <div className="py-2 flex justify-between gap-3">
                  <dt className="text-slate-500 dark:text-slate-400">Job offer</dt>
                  <dd className="font-bold text-slate-900 dark:text-white text-right">{roadmapData.startingPoint.jobOffer}</dd>
                </div>
              </dl>
            </div>

            {/* Best Route Preview */}
            <div className="bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800 rounded-2xl p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0d5c63] dark:text-teal-300">
                    Selected Best Route
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#0f3d5e] text-white text-xs font-bold">
                    {roadmapData.primaryRoute.matchLabel}
                  </span>
                </div>

                <h4 className="text-xl font-extrabold text-[#0f3d5e] dark:text-white">
                  {roadmapData.primaryRoute.countryName}: {roadmapData.primaryRoute.pathwayName}
                </h4>

                <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {roadmapData.primaryRoute.simpleReason}
                </p>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    What stops you from being a stronger match
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {roadmapData.primaryRoute.whatStopsStrongerMatch}
                  </p>
                </div>
              </div>

              <div className="pt-2 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between flex-wrap gap-2">
                <span>Status: {roadmapData.primaryRoute.guideStatusLabel}</span>
                <a
                  href={roadmapData.primaryRoute.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0f3d5e] dark:text-teal-300 font-bold hover:underline inline-flex items-center gap-1"
                >
                  <span>{roadmapData.primaryRoute.officialSourceName}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-700 px-6 py-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Preview of Page 1 only</span>
            <span>Full PDF includes pages 2 to finish</span>
          </div>
        </div>
      </section>

      {/* WHAT THE FULL ROADMAP CONTAINS */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-xl font-extrabold text-[#0f3d5e] dark:text-white">
          What the Full PDF Roadmap Contains
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {FULL_ROADMAP_ITEMS.map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm sm:text-base text-slate-800 dark:text-slate-200"
            >
              <CheckCircle2 className="w-5 h-5 text-[#0d5c63] shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* UNLOCK / DOWNLOAD PANEL */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Bank Transfer & Request Form */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center gap-2.5">
            <Landmark className="w-6 h-6 text-[#0f3d5e] dark:text-teal-300" />
            <h2 className="text-xl font-extrabold text-[#0f3d5e] dark:text-white">
              Step 1: Pay by Bank Transfer
            </h2>
          </div>

          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {BANK_TRANSFER_SETTINGS.instructions}
          </p>

          {!BANK_TRANSFER_SETTINGS.isConfiguredForLivePayments && (
            <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl p-3.5 text-sm text-amber-950 dark:text-amber-100">
              <strong>Owner setup note:</strong> Update your real bank account details in{' '}
              <code className="font-mono text-xs bg-white/70 dark:bg-slate-900 px-1.5 py-0.5 rounded">
                src/config/roadmapSettings.ts
              </code>{' '}
              before taking live payments.
            </div>
          )}

          {/* Bank Details Box */}
          <div className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 sm:p-5 space-y-2.5 text-sm sm:text-base">
            <div className="flex justify-between gap-3">
              <span className="text-slate-500 dark:text-slate-400">Amount ({activeOrigin.name})</span>
              <strong className="text-[#0f3d5e] dark:text-white">
                {priceInfo.localFormatted} (about {priceInfo.usdFormatted})
              </strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-slate-500 dark:text-slate-400">Bank Name</span>
              <strong className="text-slate-900 dark:text-white text-right">{BANK_TRANSFER_SETTINGS.bankName}</strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-slate-500 dark:text-slate-400">Account Name</span>
              <strong className="text-slate-900 dark:text-white text-right">{BANK_TRANSFER_SETTINGS.accountName}</strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-slate-500 dark:text-slate-400">Account Number</span>
              <strong className="text-slate-900 dark:text-white font-mono text-right">{BANK_TRANSFER_SETTINGS.accountNumber}</strong>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200 dark:border-slate-700">
              {priceInfo.priceNote} {BANK_TRANSFER_SETTINGS.internationalNote}
            </p>
          </div>

          {/* Payment Confirmation Request Form */}
          {paymentSubmittedMsg ? (
            <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-5 space-y-2 text-emerald-900 dark:text-emerald-200">
              <div className="flex items-center gap-2 font-extrabold text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Request Received</span>
              </div>
              <p className="text-base leading-relaxed">{paymentSubmittedMsg}</p>
              <button
                type="button"
                onClick={() => setPaymentSubmittedMsg(null)}
                className="text-sm font-bold text-[#0f3d5e] dark:text-teal-300 underline cursor-pointer pt-1"
              >
                Submit another payment reference
              </button>
            </div>
          ) : (
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              {paymentErrorMsg && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-sm font-semibold">
                  {paymentErrorMsg}
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={payerName}
                  onChange={(e) => setPayerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full min-h-[44px] px-3.5 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Email or WhatsApp Number (where we send your access code)
                </label>
                <input
                  type="text"
                  required
                  value={payerContact}
                  onChange={(e) => setPayerContact(e.target.value)}
                  placeholder="e.g. name@email.com or +234..."
                  className="w-full min-h-[44px] px-3.5 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Payment Reference / Transfer Session ID
                </label>
                <input
                  type="text"
                  required
                  value={paymentReference}
                  onChange={(e) => setPaymentReference(e.target.value)}
                  placeholder="Paste your bank transfer reference"
                  className="w-full min-h-[44px] px-3.5 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Upload Receipt Screenshot (optional)
                </label>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={(e) => setReceiptFileName(e.target.files?.[0]?.name || '')}
                  className="w-full text-sm text-slate-600 dark:text-slate-300 file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-slate-100 file:text-slate-800 hover:file:bg-slate-200 cursor-pointer"
                />
                {receiptFileName && (
                  <p className="text-xs text-slate-500 mt-1">Attached filename: {receiptFileName}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submittingPayment}
                className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[#0f3d5e] hover:bg-[#0c314d] text-white font-bold text-base flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {submittingPayment ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <ArrowRight className="w-5 h-5" />
                )}
                <span>{submittingPayment ? 'Sending request...' : 'I Have Sent the Transfer'}</span>
              </button>
            </form>
          )}

          {/* Future Online Checkout Adapters Note (honest, no fake logos) */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
            Future card & local instant checkout options ({ONLINE_PAYMENT_PROVIDERS.map((p) => p.label).join(', ')}) are planned and will appear here once connected.
          </div>
        </div>

        {/* Right: Enter Access Code & Download Full PDF */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center gap-2.5">
            {isUnlocked ? (
              <Unlock className="w-6 h-6 text-emerald-600" />
            ) : (
              <Lock className="w-6 h-6 text-[#0f3d5e] dark:text-teal-300" />
            )}
            <h2 className="text-xl font-extrabold text-[#0f3d5e] dark:text-white">
              Step 2: Enter Access Code & Download
            </h2>
          </div>

          {!isUnlocked ? (
            <form onSubmit={handleVerifyAccessCode} className="space-y-4">
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Once we confirm your transfer, we will send your access code. Enter it below to unlock and download your full personal PDF roadmap.
              </p>

              {unlockError && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-sm font-semibold">
                  {unlockError}
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Access Code
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={accessCodeInput}
                    onChange={(e) => setAccessCodeInput(e.target.value.toUpperCase())}
                    placeholder="e.g. RLK-XXXX-XXXX"
                    className="w-full min-h-[46px] pl-10 pr-3.5 py-2 text-base font-mono uppercase rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={verifyingCode}
                className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[#0d5c63] hover:bg-[#09464c] text-white font-bold text-base flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <Unlock className="w-5 h-5" />
                <span>{verifyingCode ? 'Checking code...' : 'Unlock Full Roadmap'}</span>
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 space-y-1">
                <div className="flex items-center gap-2 font-extrabold text-emerald-800 dark:text-emerald-300 text-base">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Full Roadmap Unlocked</span>
                </div>
                <p className="text-sm text-emerald-900 dark:text-emerald-200">
                  Access confirmed{unlockedMeta?.fullName ? ` for ${unlockedMeta.fullName}` : ''}. Click the button below to save your PDF on phone or laptop.
                </p>
              </div>

              <button
                type="button"
                onClick={handleDownloadFullPdf}
                className="w-full min-h-[52px] px-5 py-3.5 rounded-2xl bg-[#0f3d5e] hover:bg-[#0c314d] text-white font-extrabold text-base flex items-center justify-center gap-2.5 shadow-md cursor-pointer"
              >
                <Download className="w-5 h-5" />
                <span>Download My Reloka Roadmap (PDF)</span>
              </button>

              {downloadFeedback && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm space-y-1.5">
                  <p className="font-bold text-slate-800 dark:text-slate-100">{downloadFeedback}</p>
                  {generatedPdf && (
                    <a
                      href={generatedPdf.blobUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0d5c63] dark:text-teal-300 font-bold underline inline-flex items-center gap-1"
                    >
                      <span>Open PDF directly (if download didn’t start on iPhone)</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Extras: Refund Request & Report Outdated Info */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Trust & Support
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setShowRefundModal(true);
                  setRefundStatusMsg(null);
                }}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-slate-800 dark:text-slate-200 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Refund request</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowOutdatedModal(true);
                  setOutdatedStatusMsg(null);
                }}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-slate-800 dark:text-slate-200 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Flag className="w-4 h-4" />
                <span>Report outdated info</span>
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {ROADMAP_HONEST_SOURCE_LINE}
            </p>
          </div>
        </div>
      </section>

      {/* Refund Request Modal */}
      {showRefundModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#0f3d5e] dark:text-white">
                Request a Refund for an Error
              </h3>
              <button
                type="button"
                onClick={() => setShowRefundModal(false)}
                aria-label="Close refund form"
                className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {refundStatusMsg ? (
              <div className="space-y-4">
                <p className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-sm font-semibold">
                  {refundStatusMsg}
                </p>
                <button
                  type="button"
                  onClick={() => setShowRefundModal(false)}
                  className="w-full min-h-[44px] rounded-xl bg-[#0f3d5e] text-white font-bold text-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleRefundSubmit} className="space-y-3">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  If your roadmap has a wrong number or broken section, tell us below so we can fix it or refund you.
                </p>
                <input
                  type="text"
                  required
                  value={refundName}
                  onChange={(e) => setRefundName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
                <input
                  type="text"
                  required
                  value={refundContact}
                  onChange={(e) => setRefundContact(e.target.value)}
                  placeholder="Your email or WhatsApp number"
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
                <input
                  type="text"
                  value={refundRef}
                  onChange={(e) => setRefundRef(e.target.value)}
                  placeholder="Payment reference or access code (optional)"
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
                <textarea
                  rows={3}
                  required
                  value={refundProblem}
                  onChange={(e) => setRefundProblem(e.target.value)}
                  placeholder="What error did you see in your roadmap?"
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
                <button
                  type="submit"
                  disabled={refundBusy}
                  className="w-full min-h-[46px] rounded-xl bg-[#0f3d5e] hover:bg-[#0c314d] text-white font-bold text-sm cursor-pointer disabled:opacity-60"
                >
                  {refundBusy ? 'Sending...' : 'Send Refund Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Outdated Info Modal */}
      {showOutdatedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#0f3d5e] dark:text-white">
                Report Outdated Information
              </h3>
              <button
                type="button"
                onClick={() => setShowOutdatedModal(false)}
                aria-label="Close report modal"
                className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {outdatedStatusMsg ? (
              <div className="space-y-4">
                <p className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-sm font-semibold">
                  {outdatedStatusMsg}
                </p>
                <button
                  type="button"
                  onClick={() => setShowOutdatedModal(false)}
                  className="w-full min-h-[44px] rounded-xl bg-[#0f3d5e] text-white font-bold text-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleOutdatedSubmit} className="space-y-3">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Route: <strong>{roadmapData.primaryRoute.countryName} — {roadmapData.primaryRoute.pathwayName}</strong>
                </p>
                <textarea
                  rows={3}
                  required
                  value={outdatedNote}
                  onChange={(e) => setOutdatedNote(e.target.value)}
                  placeholder="Tell us which fee, rule, or government link looks outdated..."
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowOutdatedModal(false);
                      onNavigate('avoid-scams');
                    }}
                    className="text-xs font-bold text-[#0d5c63] dark:text-teal-300 underline cursor-pointer"
                  >
                    Open Avoid Scams page
                  </button>
                  <button
                    type="submit"
                    disabled={outdatedBusy}
                    className="min-h-[44px] px-5 rounded-xl bg-[#0f3d5e] hover:bg-[#0c314d] text-white font-bold text-sm cursor-pointer disabled:opacity-60"
                  >
                    {outdatedBusy ? 'Sending...' : 'Send Report'}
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
