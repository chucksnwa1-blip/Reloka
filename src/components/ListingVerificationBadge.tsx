import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, ExternalLink, Flag, X } from 'lucide-react';
import { ListingVerificationInfo, TargetCountry } from '../types';
import { OFFICIAL_REGISTERS_BY_COUNTRY } from '../data/officialRegisters';

interface ListingVerificationBadgeProps {
  itemType: 'SCHOOL' | 'JOB_OFFER' | 'LAWYER';
  itemId: string;
  itemName: string;
  countryCode: TargetCountry;
  verification?: ListingVerificationInfo;
  directWebsiteUrl?: string;
}

export const ListingVerificationBadge: React.FC<ListingVerificationBadgeProps> = ({
  itemType,
  itemId,
  itemName,
  countryCode,
  verification,
  directWebsiteUrl
}) => {
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportText, setReportText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reportResult, setReportResult] = useState<string | null>(null);

  const registers = OFFICIAL_REGISTERS_BY_COUNTRY[countryCode] || OFFICIAL_REGISTERS_BY_COUNTRY.CAN;

  const fallbackRegisterName =
    itemType === 'SCHOOL'
      ? registers.schoolRegisterName
      : itemType === 'JOB_OFFER'
      ? registers.employerRegisterName
      : registers.lawyerRegisterName;

  const fallbackRegisterUrl =
    itemType === 'SCHOOL'
      ? registers.schoolRegisterUrl
      : itemType === 'JOB_OFFER'
      ? registers.employerRegisterUrl
      : registers.lawyerRegisterUrl;

  const registerName = verification?.officialRegisterName || fallbackRegisterName;
  const registerUrl = verification?.officialRegisterUrl || fallbackRegisterUrl;

  const isStrictlyVerified = Boolean(
    verification?.isVerified &&
      verification?.verifiedDate &&
      verification?.verificationSourceName &&
      verification?.verificationSourceUrl &&
      (verification?.officialRegisterUrl || verification?.verificationSourceUrl) &&
      verification?.registerIdOrNumber
  );

  const handleSubmitProblem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportText.trim()) return;
    setSubmitting(true);
    setReportResult(null);
    try {
      const res = await fetch('/api/visa/report-outdated', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          countryCode,
          pathwayId: `${itemType}:${itemId}`,
          reportedThreshold: itemName,
          officialUrl: directWebsiteUrl || registerUrl,
          notes: reportText.trim()
        })
      });
      if (!res.ok) throw new Error();
      setReportResult('Thank you. Your report was saved and will be checked against official lists.');
      setReportText('');
    } catch {
      setReportResult('Could not send right now. Please email chucksnwa1@gmail.com with the listing name.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
        {isStrictlyVerified ? (
          <a
            href={verification!.officialRegisterUrl || verification!.verificationSourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 hover:underline"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              Verified on {verification!.verifiedDate} ({verification!.verificationSourceName}
              {verification!.registerIdOrNumber ? ` • ID: ${verification!.registerIdOrNumber}` : ''})
            </span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold inline-flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Not verified yet</span>
            </span>

            <a
              href={registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] text-xs sm:text-sm font-bold text-blue-700 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
            >
              <span>Check {registerName}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setShowReportForm(!showReportForm);
            setReportResult(null);
          }}
          className="min-h-[44px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Flag className="w-3.5 h-3.5" />
          <span>Report a problem</span>
        </button>
      </div>

      {showReportForm && (
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              Report a problem with {itemName}
            </span>
            <button
              type="button"
              onClick={() => setShowReportForm(false)}
              aria-label="Close report form"
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {reportResult ? (
            <p className="text-sm font-medium text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-200 dark:border-emerald-800">
              {reportResult}
            </p>
          ) : (
            <form onSubmit={handleSubmitProblem} className="space-y-2">
              <textarea
                rows={2}
                required
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                placeholder="Tell us what looks wrong (for example: license expired, closed school, suspicious link, or wrong fee)..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[40px] px-4 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold cursor-pointer disabled:opacity-60"
                >
                  {submitting ? 'Sending...' : 'Send Report'}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
