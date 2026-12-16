import React, { useState } from 'react';
import { Download, Trash2, X, CheckCircle2, AlertCircle, Shield } from 'lucide-react';
import {
  RelocationProfile,
  DocumentRecord,
  AttorneyApplication,
  UniversityApplication,
  EmployerApplication
} from '../types';
import { DeletedUserDataSummary } from '../firestoreService';

interface AccountDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail?: string | null;
  userId?: string | null;
  userProfile: RelocationProfile;
  documents: DocumentRecord[];
  attorneyApplications: AttorneyApplication[];
  universityApplications: UniversityApplication[];
  employerApplications: EmployerApplication[];
  onDeleteAccountAndData: () => Promise<DeletedUserDataSummary>;
  onOpenPrivacy: () => void;
}

export const AccountDataModal: React.FC<AccountDataModalProps> = ({
  isOpen,
  onClose,
  userEmail,
  userId,
  userProfile,
  documents,
  attorneyApplications,
  universityApplications,
  employerApplications,
  onDeleteAccountAndData,
  onOpenPrivacy
}) => {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deletedSummary, setDeletedSummary] = useState<DeletedUserDataSummary | null>(null);

  if (!isOpen) return null;

  const handleDownloadData = () => {
    const localProgress: Record<string, any> = {};
    if (typeof window !== 'undefined') {
      try {
        for (let i = 0; i < localStorage.length; i += 1) {
          const key = localStorage.key(i);
          if (key && key.startsWith('reloka_')) {
            const raw = localStorage.getItem(key);
            try {
              localProgress[key] = raw ? JSON.parse(raw) : raw;
            } catch {
              localProgress[key] = raw;
            }
          }
        }
      } catch {}
    }

    const exportPayload = {
      exportedAt: new Date().toISOString(),
      account: {
        userId: userId || null,
        email: userEmail || userProfile.email || null
      },
      profile: userProfile,
      documents,
      applications: {
        attorneyApplications,
        universityApplications,
        employerApplications
      },
      savedProgress: localProgress
    };

    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reloka-my-data-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    setDeleteError(null);
    try {
      const summary = await onDeleteAccountAndData();
      setDeletedSummary(summary);
      setConfirmingDelete(false);
    } catch (err: any) {
      setDeleteError(
        err?.message || 'We could not delete your account right now. Please sign in again and retry.'
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 my-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-700 dark:text-blue-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                My Account &amp; Data
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {userEmail || 'Signed-in account'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {deletedSummary ? (
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-2.5 text-sm text-emerald-950 dark:text-emerald-100">
            <div className="flex items-center gap-2 font-extrabold">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Your account and saved data have been deleted</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
              <li>Saved profile: {deletedSummary.profileDeleted ? 'Deleted' : 'None found'}</li>
              <li>Saved document records deleted: {deletedSummary.documentsDeleted}</li>
              <li>Settlement checklist: {deletedSummary.checklistDeleted ? 'Deleted' : 'None found'}</li>
              <li>Submitted partner forms deleted: {deletedSummary.applicationsDeleted}</li>
              <li>Local browser cache cleared.</li>
            </ul>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] w-full mt-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Download a copy of your data
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Get a single file containing your saved profile, document checklist ({documents.length} items), and progress stored on your account.
              </p>
              <button
                type="button"
                onClick={handleDownloadData}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0f3d5e] hover:bg-[#0c314d] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download my data</span>
              </button>
            </div>

            <div className="p-4 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 space-y-3">
              <h3 className="text-sm font-extrabold text-rose-900 dark:text-rose-200">
                Delete my account and data
              </h3>
              <p className="text-xs sm:text-sm text-rose-900 dark:text-rose-300 leading-relaxed">
                This permanently removes your profile, saved document entries, checklists, and account sign-in. This cannot be undone.
              </p>

              {deleteError && (
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-rose-300 dark:border-rose-800 text-xs sm:text-sm text-rose-700 dark:text-rose-300 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{deleteError}</span>
                </div>
              )}

              {!confirmingDelete ? (
                <button
                  type="button"
                  onClick={() => {
                    setConfirmingDelete(true);
                    setDeleteError(null);
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300 hover:bg-rose-100 text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete my account and data</span>
                </button>
              ) : (
                <div className="space-y-2.5 pt-1">
                  <p className="text-xs font-extrabold text-rose-800 dark:text-rose-200">
                    Are you sure? Click below to permanently erase everything.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={handleConfirmDelete}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold cursor-pointer disabled:opacity-60"
                    >
                      {isDeleting ? 'Deleting...' : 'Yes, permanently delete everything'}
                    </button>
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() => setConfirmingDelete(false)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-bold cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPrivacy();
                }}
                className="underline font-semibold hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer min-h-[44px]"
              >
                Read Privacy Policy (Draft)
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
