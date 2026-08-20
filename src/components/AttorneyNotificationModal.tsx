import React from 'react';
import { 
  Mail, 
  CheckCircle2, 
  ExternalLink, 
  Copy, 
  Check, 
  X, 
  ShieldCheck, 
  Building2, 
  UserCheck, 
  ArrowRight 
} from 'lucide-react';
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
        {/* Header with success badge */}
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold uppercase tracking-wider">
                <CheckCircle2 className="w-3 h-3" />
                <span>Cloud Function Email Dispatched</span>
              </div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white mt-1">
                Attorney Escrow Notification Sent
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dispatch Summary Card */}
        <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 space-y-3 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3 border-b border-slate-200 dark:border-slate-700">
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400">Recipient Attorney</span>
              <p className="font-bold text-slate-900 dark:text-white text-sm">{notification.attorneyName}</p>
              <p className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">{notification.attorneyEmail}</p>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400">Escrow Value Funded</span>
              <p className="font-mono font-black text-emerald-700 dark:text-emerald-400 text-sm">
                ${notification.totalEscrowAmountUSD} USD
              </p>
              <p className="text-slate-500 dark:text-slate-400 text-[11px]">Client: {notification.clientName}</p>
            </div>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase text-slate-400">Email Subject Line</span>
            <p className="font-bold text-slate-800 dark:text-slate-200 text-xs mt-0.5">
              {notification.emailSubject}
            </p>
          </div>
        </div>

        {/* Email Preview Snippet */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
              <UserCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Attorney Onboarding Invitation Claim Link</span>
            </span>
            <button
              onClick={handleCopyLink}
              className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span className="text-emerald-600">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>

          <div className="p-3 bg-blue-50/60 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-xl font-mono text-[11px] text-blue-900 dark:text-blue-200 break-all select-all">
            {notification.claimUrl}
          </div>

          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
            When {notification.attorneyName} opens this link, they will be guided to claim their pre-verified firm profile, complete direct deposit KYC verification, and accept the escrow engagement.
          </p>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-1 text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Logged to Firestore Vault Audit Trail</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
