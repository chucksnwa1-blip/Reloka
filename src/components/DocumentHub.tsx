import React, { useState, useMemo, useEffect } from 'react';
import {
  FileText,
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  DollarSign,
  Globe2,
  Camera,
  Download,
  Check,
  Plus,
  X,
  ArrowRight,
  Compass,
  ExternalLink,
  Trash2
} from 'lucide-react';
import { DocumentRecord, RelocationProfile, TargetCountry } from '../types';
import { DossierExportModal } from './DossierExportModal';
import { FX_RATE_AS_OF_DATE, formatApproxHomeCurrencyFromUSD, getOriginCountry } from '../data/originCountries';
import { getPairOriginNotes, NO_SPECIAL_PAIR_RULES_MESSAGE } from '../data/pairOriginNotes';
import { exportCompiledDocumentChecklistPDF } from '../utils/pdfExport';
import { validateUploadFile } from '../utils/uploadValidation';
import {
  STANDARD_DISCLAIMER,
  getCountryPoFThreshold,
  analyzeBankStatementBalance,
  validateCredentialAssessmentBody
} from '../utils/immigrationRulesEngine';

interface DocumentHubProps {
  userProfile: RelocationProfile;
  documents: DocumentRecord[];
  onAddDocument: (doc: DocumentRecord) => void;
  onToggleCheck?: (docId: string) => void;
  onDeleteDocument?: (docId: string) => void;
  onUpdateProfile?: (updated: RelocationProfile) => void;
  onNavigate?: (tab: string) => void;
}

const COUNTRY_OPTIONS: Array<{ code: TargetCountry; label: string }> = [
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

const EVALUATOR_OPTIONS_BY_COUNTRY: Record<TargetCountry, Array<{ value: string; label: string }>> = {
  CAN: [
    { value: 'WES_CANADA', label: 'WES Canada' },
    { value: 'IQAS_CANADA', label: 'IQAS (Alberta)' },
    { value: 'ICES_CANADA', label: 'ICES (BCIT)' },
    { value: 'ICAS_CANADA', label: 'ICAS' },
    { value: 'CES_CANADA', label: 'CES (U of T)' }
  ],
  DEU: [{ value: 'ANABIN_GERMANY', label: 'Anabin / ZAB' }],
  GBR: [{ value: 'ECCTIS_UK', label: 'Ecctis (UK)' }],
  AUS: [
    { value: 'ACS_AUSTRALIA', label: 'ACS (IT)' },
    { value: 'ENGINEERS_AUSTRALIA', label: 'Engineers Australia' },
    { value: 'VETASSESS_AUSTRALIA', label: 'VETASSESS' }
  ],
  NLD: [{ value: 'NUFFIC_NETHERLANDS', label: 'Nuffic / IDW' }],
  IRL: [{ value: 'NARIC_IRELAND', label: 'QQI NARIC Ireland' }],
  LUX: [{ value: 'LUX_ENIC_NARIC', label: 'Luxembourg Ministry (ENIC-NARIC)' }],
  PRT: [{ value: 'DGES_PORTUGAL', label: 'DGES Portugal' }],
  USA: [
    { value: 'WES_USA', label: 'WES USA (NACES)' },
    { value: 'ECE_USA', label: 'ECE (NACES)' }
  ],
  ARE: [{ value: 'MOE_UAE', label: 'UAE Ministry of Education / DataFlow' }]
};

const STATUS_DISPLAY: Record<DocumentRecord['status'], { label: string; classes: string }> = {
  CHECKED_BY_YOU: {
    label: 'Checked off by you',
    classes: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
  },
  UPLOADED: {
    label: 'Uploaded',
    classes: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800'
  },
  NEEDS_INFO: {
    label: 'Needs info',
    classes: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800'
  }
};

export const DocumentHub: React.FC<DocumentHubProps> = ({
  userProfile,
  documents,
  onAddDocument,
  onToggleCheck,
  onDeleteDocument,
  onNavigate
}) => {
  const [selectedTarget, setSelectedTarget] = useState<TargetCountry>('CAN');
  const [showExportModal, setShowExportModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocCategory, setNewDocCategory] = useState<DocumentRecord['category']>('PASSPORT');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadConsentChecked, setUploadConsentChecked] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [quickExportMessage, setQuickExportMessage] = useState<string | null>(null);

  const countryEvaluators = EVALUATOR_OPTIONS_BY_COUNTRY[selectedTarget] || EVALUATOR_OPTIONS_BY_COUNTRY.CAN;
  const [selectedEcaBody, setSelectedEcaBody] = useState<string>(countryEvaluators[0].value);

  useEffect(() => {
    const allowed = EVALUATOR_OPTIONS_BY_COUNTRY[selectedTarget] || EVALUATOR_OPTIONS_BY_COUNTRY.CAN;
    if (!allowed.some((opt) => opt.value === selectedEcaBody)) {
      setSelectedEcaBody(allowed[0].value);
    }
  }, [selectedTarget, selectedEcaBody]);

  const statutoryMoneyInfo = useMemo(
    () => getCountryPoFThreshold(selectedTarget, userProfile.familyMembersCount || 1),
    [selectedTarget, userProfile.familyMembersCount]
  );

  const ecaCheck = useMemo(
    () => validateCredentialAssessmentBody(selectedTarget, selectedEcaBody),
    [selectedTarget, selectedEcaBody]
  );

  const bankCheck = useMemo(() => {
    const closingBal = userProfile.proofOfFundsLocal || 0;
    return analyzeBankStatementBalance({
      accountHolderName: userProfile.fullName || 'Applicant',
      currency: userProfile.localCurrency || 'NGN',
      closingBalance: closingBal,
      statementStartDate: '6 months ago',
      statementEndDate: 'Today',
      monthlyBalances: [closingBal],
      transactions: []
    });
  }, [userProfile.proofOfFundsLocal, userProfile.localCurrency, userProfile.fullName]);

  const activeOrigin = getOriginCountry(userProfile.nationality || userProfile.localCurrency || 'NGA');
  const pairOriginNotes = useMemo(
    () =>
      getPairOriginNotes({
        destinationCountry: selectedTarget,
        originCountry: activeOrigin.code
      }),
    [selectedTarget, activeOrigin.code]
  );
  const userMoneyUSD = userProfile.proofOfFundsUSD || 0;
  const hasEnoughMoney = userMoneyUSD >= statutoryMoneyInfo.approxUSDThreshold;
  const moneyDifferenceUSD = Math.abs(userMoneyUSD - statutoryMoneyInfo.approxUSDThreshold);

  const handleFileSelected = (file: File | null) => {
    setUploadError(null);
    if (!file) {
      setSelectedFile(null);
      return;
    }
    const validation = validateUploadFile({
      name: file.name,
      type: file.type,
      size: file.size
    });
    if (!validation.ok) {
      setSelectedFile(null);
      setUploadError(validation.error || 'Please pick a PDF, JPG, JPEG, or PNG file under 5 MB.');
      return;
    }
    setSelectedFile(file);
  };

  const handleFileUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUploadError(null);

    if (!uploadConsentChecked) {
      setUploadError('Please tick the privacy consent box before saving a document.');
      return;
    }

    if (!newDocTitle.trim() && !selectedFile) {
      setUploadError('Please choose a file or photo, or enter a document name.');
      return;
    }

    if (selectedFile) {
      const validation = validateUploadFile({
        name: selectedFile.name,
        type: selectedFile.type,
        size: selectedFile.size
      });
      if (!validation.ok) {
        setUploadError(validation.error || 'Only PDF, JPG, JPEG, and PNG files up to 5 MB are allowed.');
        return;
      }
    }

    const fileName = selectedFile?.name || `${(newDocTitle || newDocCategory).toLowerCase().replace(/\s+/g, '_')}.pdf`;
    const fileSize = selectedFile
      ? `${Math.max(0.1, selectedFile.size / (1024 * 1024)).toFixed(1)} MB`
      : 'Added to checklist';

    const newDoc: DocumentRecord = {
      id: `doc_${Date.now()}`,
      title: newDocTitle.trim() || selectedFile?.name || 'Uploaded Document',
      category: newDocCategory,
      fileName,
      fileSize,
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'UPLOADED',
      userChecked: false,
      extractedInfo: {
        'Added by you': new Date().toLocaleDateString()
      },
      validationNotes: ['Saved by you. Reloka does not verify documents—confirm requirements on the official portal.']
    };

    onAddDocument(newDoc);
    setNewDocTitle('');
    setSelectedFile(null);
    setShowUploadModal(false);
  };

  const handleDownloadPdf = () => {
    try {
      const fileName = exportCompiledDocumentChecklistPDF({
        userProfile,
        documents,
        selectedTargetCountry: selectedTarget,
        signatureName: userProfile.fullName || 'Applicant'
      });
      setQuickExportMessage(`Saved ${fileName}`);
      setTimeout(() => setQuickExportMessage(null), 5000);
    } catch {
      setQuickExportMessage('Could not create PDF right now.');
    }
  };

  return (
    <div className="space-y-6 py-4 pb-10">
      {/* Disclaimer */}
      <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 sm:p-5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="text-base text-amber-950 dark:text-amber-100 leading-relaxed font-medium">
          {STANDARD_DISCLAIMER}
        </p>
      </div>

      {/* Header + Money You Need to Show Check */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              My Documents & Money You Need to Show
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 mt-1">
              Keep your documents organized and compare your entered savings against official rules.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700">
              <Globe2 className="w-4 h-4 text-blue-600 shrink-0" />
              <select
                aria-label="Target Country"
                value={selectedTarget}
                onChange={(e) => setSelectedTarget(e.target.value as TargetCountry)}
                className="bg-transparent text-base font-bold text-slate-900 dark:text-white focus:outline-none cursor-pointer"
              >
                {COUNTRY_OPTIONS.map((c) => (
                  <option key={c.code} value={c.code} className="bg-white dark:bg-slate-900">
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setShowUploadModal(true)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Document</span>
            </button>
          </div>
        </div>

        {/* Money You Need to Show Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
            <span className="text-sm font-bold text-slate-500 dark:text-slate-400 block">
              Money You Entered
            </span>
            <p className="text-xl font-black text-slate-900 dark:text-white">
              {(userProfile.proofOfFundsLocal || 0).toLocaleString()} {activeOrigin.currency}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Approximate: ${userMoneyUSD.toLocaleString()} USD (rate {FX_RATE_AS_OF_DATE})
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
            <span className="text-sm font-bold text-slate-500 dark:text-slate-400 block">
              Official Amount Needed ({statutoryMoneyInfo.countryName})
            </span>
            <p className="text-xl font-black text-slate-900 dark:text-white">
              {statutoryMoneyInfo.nativeDisplayString}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {formatApproxHomeCurrencyFromUSD(statutoryMoneyInfo.approxUSDThreshold, activeOrigin.code)}
            </p>
          </div>

          <div
            className={`p-4 rounded-2xl border space-y-1 ${
              hasEnoughMoney
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                : 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800'
            }`}
          >
            <span className="text-sm font-bold text-slate-600 dark:text-slate-300 block">
              How Your Savings Compare
            </span>
            <p
              className={`text-xl font-black ${
                hasEnoughMoney ? 'text-emerald-800 dark:text-emerald-300' : 'text-amber-900 dark:text-amber-200'
              }`}
            >
              {hasEnoughMoney
                ? `Meets requirement (+$${moneyDifferenceUSD.toLocaleString()} USD)`
                : `Short by ~$${moneyDifferenceUSD.toLocaleString()} USD`}
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              {statutoryMoneyInfo.statutoryRuleSummary}
            </p>
          </div>
        </div>

        {/* Simple Bank Balance & Degree Check Helpers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-base">
              <DollarSign className="w-4 h-4 text-emerald-600" />
              <span>Bank Statement Notes</span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Closing balance entered: <strong>{bankCheck.currency} {bankCheck.closingBalance.toLocaleString()}</strong>.{' '}
              Most embassies ask for 3 to 6 months of bank statements showing steady savings without sudden unexplained deposits.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-900 dark:text-white text-base">
                Degree Evaluation Check ({selectedTarget})
              </span>
              <select
                aria-label="Degree Evaluation Body"
                value={selectedEcaBody}
                onChange={(e) => setSelectedEcaBody(e.target.value)}
                className="min-h-[40px] px-2.5 py-1 text-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-semibold"
              >
                {countryEvaluators.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {ecaCheck.validationMessage}
            </p>
          </div>
        </div>
      </section>

      {/* Where You Are From: Pair-Specific + Local Documents Guide */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xs space-y-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            {activeOrigin.flagEmoji} Rules to note if applying from {activeOrigin.name} ({selectedTarget})
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Showing only confirmed rules for {activeOrigin.name} applicants heading to {statutoryMoneyInfo.countryName}.
          </p>
        </div>

        {/* Pair-specific rules (Destination + Origin) */}
        <div className="p-4 rounded-2xl bg-teal-50/70 dark:bg-teal-950/25 border border-teal-200 dark:border-teal-800 space-y-3">
          {pairOriginNotes.length === 0 ? (
            <p className="text-sm text-slate-800 dark:text-slate-200 font-medium">
              {NO_SPECIAL_PAIR_RULES_MESSAGE}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {pairOriginNotes.map((note) => (
                <div
                  key={note.id}
                  className="p-3.5 rounded-xl bg-white/85 dark:bg-slate-900/75 border border-teal-200/80 dark:border-teal-800/80 space-y-1.5 text-sm"
                >
                  <strong className="text-slate-900 dark:text-white block">{note.title}</strong>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{note.text}</p>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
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
                      <span className="text-slate-500 dark:text-slate-400">
                        Checked on {note.checkedDate} ({note.officialSourceLabel})
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
            <strong className="text-slate-900 dark:text-white block">Police Clearance</strong>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{activeOrigin.localDocuments.policeCertificate}</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
            <strong className="text-slate-900 dark:text-white block">Birth Certificate</strong>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{activeOrigin.localDocuments.birthCertificate}</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
            <strong className="text-slate-900 dark:text-white block">Bank Statements</strong>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{activeOrigin.localDocuments.bankStatements}</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
            <strong className="text-slate-900 dark:text-white block">Degree & Certificate Checks</strong>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{activeOrigin.localDocuments.certificateChecks}</p>
          </div>
        </div>
      </section>

      {/* Your Saved Documents Checklist */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Your Documents ({documents.length})
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Upload photos or PDFs from your phone, and check them off yourself. Reloka does not verify documents.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Checklist PDF</span>
            </button>
            <button
              type="button"
              onClick={() => setShowExportModal(true)}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold text-sm cursor-pointer"
            >
              Preview Summary
            </button>
          </div>
        </div>

        {quickExportMessage && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-sm font-bold text-emerald-800 dark:text-emerald-200">
            {quickExportMessage}
          </div>
        )}

        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300">
          Do not upload anything you are not comfortable storing. You can delete files at any time.
        </div>

        {documents.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-300 dark:border-slate-700 space-y-3">
            <FileText className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-base font-bold text-slate-800 dark:text-slate-200">
              No documents added yet
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              Add your passport, transcripts, bank statements, or work letters to track your checklist privately. Only you can see them.
            </p>
            <button
              type="button"
              onClick={() => setShowUploadModal(true)}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Document</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {documents.map((doc) => {
              const statusInfo = STATUS_DISPLAY[doc.status] || STATUS_DISPLAY.NEEDS_INFO;
              return (
                <div
                  key={doc.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <FileText className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                            {doc.title}
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            {doc.fileName || 'No file attached yet'} {doc.fileSize ? `• ${doc.fileSize}` : ''}
                          </p>
                        </div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full border text-xs font-bold shrink-0 ${statusInfo.classes}`}>
                        {statusInfo.label}
                      </span>
                    </div>

                    {doc.validationNotes && doc.validationNotes.length > 0 && (
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {doc.validationNotes[0]}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {onToggleCheck && (
                      <button
                        type="button"
                        onClick={() => onToggleCheck(doc.id)}
                        className={`min-h-[44px] flex-1 px-4 py-2 rounded-xl border text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                          doc.userChecked || doc.status === 'CHECKED_BY_YOU'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                        <span>
                          {doc.userChecked || doc.status === 'CHECKED_BY_YOU'
                            ? 'Checked off by you'
                            : 'Mark as ready'}
                        </span>
                      </button>
                    )}

                    {onDeleteDocument && (
                      <button
                        type="button"
                        onClick={() => onDeleteDocument(doc.id)}
                        aria-label={`Delete ${doc.title}`}
                        className="min-h-[44px] px-3.5 py-2 rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Link directly to the unified Step-by-Step Guide (no duplication) */}
      <section className="bg-[#0f3d5e] text-white rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-teal-200 text-sm font-bold">
            <Compass className="w-4 h-4" />
            <span>See where each document goes</span>
          </div>
          <h2 className="text-xl font-extrabold">
            Continue your 12-Step Journey
          </h2>
          <p className="text-sm text-slate-200">
            Your uploaded documents sync automatically inside every step of your chosen visa route.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate?.('journey')}
          className="min-h-[48px] px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-extrabold text-sm sm:text-base inline-flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <span>Open Step-by-Step Guide</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Upload / Mobile Camera Modal */}
      {showUploadModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowUploadModal(false);
          }}
        >
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Add a Document
              </h3>
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                aria-label="Close"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {uploadError && (
              <div className="p-3 rounded-xl bg-rose-50 text-rose-800 border border-rose-200 text-sm font-bold">
                {uploadError}
              </div>
            )}

            <form onSubmit={handleFileUploadSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Document Name
                </label>
                <input
                  type="text"
                  value={newDocTitle}
                  onChange={(e) => setNewDocTitle(e.target.value)}
                  placeholder="e.g. Passport Data Page or Bank Statement"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Document Type
                </label>
                <select
                  value={newDocCategory}
                  onChange={(e) => setNewDocCategory(e.target.value as DocumentRecord['category'])}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                >
                  <option value="PASSPORT">Passport</option>
                  <option value="BANK_STATEMENT">Bank Statement</option>
                  <option value="TRANSCRIPT">University Degree / Transcript</option>
                  <option value="CREDENTIAL_EVALUATION">Degree / Certificate Evaluation</option>
                  <option value="EMPLOYMENT_LETTER">Job Offer / Reference Letter</option>
                </select>
              </div>

              <div className="space-y-2">
                <span className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                  Pick a PDF, JPG, JPEG, or PNG file (max 5 MB)
                </span>
                <label className="min-h-[56px] w-full px-4 py-3 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:border-blue-500 flex items-center justify-center gap-2 text-base font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
                  <Camera className="w-5 h-5 text-blue-600" />
                  <span>{selectedFile ? selectedFile.name : 'Choose PDF, JPG, or PNG'}</span>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                    onChange={(e) => handleFileSelected(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Do not upload anything you are not comfortable storing. You can delete files at any time.
                </p>
              </div>

              <label className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 cursor-pointer min-h-[44px]">
                <input
                  type="checkbox"
                  checked={uploadConsentChecked}
                  onChange={(e) => {
                    setUploadConsentChecked(e.target.checked);
                    if (e.target.checked) setUploadError(null);
                  }}
                  className="w-5 h-5 rounded mt-0.5 shrink-0"
                />
                <span>
                  I agree to the{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setShowUploadModal(false);
                      onNavigate?.('privacy');
                    }}
                    className="underline font-bold text-blue-700 dark:text-blue-400 cursor-pointer"
                  >
                    Privacy Policy
                  </button>{' '}
                  and understand my documents are stored securely and only visible to me.
                </span>
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-sm cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>Save Document</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Checklist Summary Preview Modal */}
      <DossierExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        userProfile={userProfile}
        documents={documents}
        selectedTargetCountry={selectedTarget}
      />
    </div>
  );
};
