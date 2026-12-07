import React from 'react';
import { Mail, CheckCircle2, Copy, Check, X, ShieldCheck } from 'lucide-react';
import { AttorneyNotificationRecord } from '../services/attorneyNotificationService';

interface AttorneyNotificationModalProps {
  notification: AttorneyNotificationRecord;
  onClose: () => void;
}

export const AttorneyNotificationModal: React.FC<AttorneyNotificationModalProps> = ({
  notification,
  onClose
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(notification.claimUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-xl w-full p-5 sm:p-7 shadow-2xl space-y-5 relative">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Preview Notice (Coming soon)</span>
              </span>
              <h3 className="text-lg font-black text-slate-900 dark:text-white mt-1">
                Sample Lawyer Request Saved
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close notice"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 space-y-3 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3 border-b border-slate-200 dark:border-slate-700">
            <div>
              <span className="text-xs font-bold uppercase text-slate-500">Lawyer Name</span>
              <p className="font-bold text-slate-900 dark:text-white">{notification.attorneyName}</p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-slate-500">Sample Amount</span>
              <p className="font-bold text-slate-900 dark:text-white">${notification.totalEscrowAmountUSD} USD</p>
              <p className="text-xs text-slate-500">Client: {notification.clientName}</p>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase text-slate-500">Subject</span>
            <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">{notification.emailSubject}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Sample Claim Link</span>
            <button
              type="button"
              onClick={handleCopyLink}
              className="min-h-[44px] px-3 text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-600">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>

          <div className="p-3 bg-blue-50/60 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-xl font-mono text-xs text-blue-900 dark:text-blue-200 break-all select-all">
            {notification.claimUrl}
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            This is a preview only. Live lawyer booking and email sending are coming soon, and no money has been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Preview saved in your account</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
