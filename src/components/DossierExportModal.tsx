import React, { useState } from 'react';
import { FileCheck, Download, Printer, X, CheckCircle2, AlertTriangle } from 'lucide-react';
import { RelocationProfile, DocumentRecord, TargetCountry } from '../types';
import { exportCompiledDocumentChecklistPDF } from '../utils/pdfExport';
import { STANDARD_DISCLAIMER, getCountryPoFThreshold, getEducationLabel } from '../utils/immigrationRulesEngine';
import { FX_RATE_AS_OF_DATE, formatApproxNGNFromUSD } from '../data/originCountries';

interface DossierExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: RelocationProfile;
  documents: DocumentRecord[];
  selectedTargetCountry: TargetCountry;
}

export const DossierExportModal: React.FC<DossierExportModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  documents,
  selectedTargetCountry
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [signatureName, setSignatureName] = useState(userProfile.fullName || 'Applicant');
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const issueDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const pofInfo = getCountryPoFThreshold(selectedTargetCountry, userProfile.familyMembersCount || 1);
  const userMoneyUSD = userProfile.proofOfFundsUSD || 0;
  const hasEnough = userMoneyUSD >= pofInfo.approxUSDThreshold;

  const handleDownloadPDF = () => {
    setIsGenerating(true);
    setDownloadSuccess(null);
    try {
      const fileName = exportCompiledDocumentChecklistPDF({
        userProfile,
        documents,
        selectedTargetCountry,
        signatureName
      });
      setDownloadSuccess(fileName);
      setTimeout(() => setDownloadSuccess(null), 4000);
    } catch {
      setDownloadSuccess(null);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92vh]">
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3 print:hidden shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white">Your Document Checklist Summary</h3>
              <p className="text-sm text-slate-300">Personal summary based on what you entered</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadPDF}
              disabled={isGenerating}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{isGenerating ? 'Saving PDF...' : 'Download PDF'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-300 hover:text-white rounded-xl hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {downloadSuccess && (
          <div className="bg-emerald-50 border-b border-emerald-200 px-5 py-3 flex items-center gap-2 text-emerald-800 text-sm font-bold print:hidden">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Saved: {downloadSuccess}</span>
          </div>
        )}

        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-slate-900 dark:text-slate-100">
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 flex items-start gap-2.5 text-sm text-amber-950 dark:text-amber-100">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{STANDARD_DISCLAIMER}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-sm">
            <div>
              <span className="text-slate-500 block font-semibold">Name</span>
              <strong className="text-base">{signatureName}</strong>
            </div>
            <div>
              <span className="text-slate-500 block font-semibold">Country</span>
              <strong className="text-base">{pofInfo.countryName}</strong>
            </div>
            <div>
              <span className="text-slate-500 block font-semibold">Your Entered Education & Work</span>
              <strong className="text-base">
                {getEducationLabel(userProfile.highestEducation)} • {userProfile.yearsExperience ?? 0} yrs
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block font-semibold">Date</span>
              <strong className="text-base">{issueDate}</strong>
            </div>
          </div>

          <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2 text-base">
            <h4 className="font-extrabold">Money You Need to Show</h4>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Official rule: <strong>{pofInfo.nativeDisplayString}</strong> ({formatApproxNGNFromUSD(pofInfo.approxUSDThreshold)}, FX {FX_RATE_AS_OF_DATE}).
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              What you entered: <strong>{(userProfile.proofOfFundsLocal || 0).toLocaleString()} {userProfile.localCurrency}</strong> (~${userMoneyUSD.toLocaleString()} USD) —{' '}
              <strong className={hasEnough ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-300'}>
                {hasEnough ? 'Meets official amount' : 'Below official amount'}
              </strong>
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-extrabold text-base">Your Documents ({documents.length})</h4>
            <div className="space-y-2">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2 text-sm"
                >
                  <div>
                    <strong className="block">{doc.title}</strong>
                    <span className="text-slate-500 dark:text-slate-400">{doc.fileName || 'Checklist item'}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-xs font-bold">
                    {doc.status === 'CHECKED_BY_YOU'
                      ? 'Checked off by you'
                      : doc.status === 'UPLOADED'
                      ? 'Uploaded'
                      : 'Needs info'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 print:hidden">
            <label className="block text-sm font-bold text-slate-600 dark:text-slate-300 mb-1">
              Name on PDF
            </label>
            <input
              type="text"
              value={signatureName}
              onChange={(e) => setSignatureName(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
