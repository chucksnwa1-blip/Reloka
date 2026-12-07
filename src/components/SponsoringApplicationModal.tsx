import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  Briefcase,
  CheckCircle2,
  MapPin,
  Send,
  Clock,
  Download,
  Info
} from 'lucide-react';
import { SponsoringEmployer, DocumentRecord } from '../types';
import { STANDARD_DISCLAIMER } from '../utils/immigrationRulesEngine';

interface SponsoringApplicationModalProps {
  employer: SponsoringEmployer | null;
  onClose: () => void;
  userDocuments?: DocumentRecord[];
}

export const SponsoringApplicationModal: React.FC<SponsoringApplicationModalProps> = ({
  employer,
  onClose
}) => {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [trackingId, setTrackingId] = useState<string>('');
  const [receiptDownloaded, setReceiptDownloaded] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [residence, setResidence] = useState('');
  const [timeline, setTimeline] = useState('30_DAYS');
  const [selectedDocId, setSelectedDocId] = useState<string>('doc_passport_1');
  const [coverNote, setCoverNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!employer) return;
    setSubmitting(true);

    setTimeout(() => {
      const generatedId = `REL-NOTE-${Math.floor(10000 + Math.random() * 90000)}`;
      setTrackingId(generatedId);

      try {
        const existingApps = JSON.parse(localStorage.getItem('reloka_sponsorship_apps') || '[]');
        const newApp = {
          id: generatedId,
          employerName: employer.companyName,
          jobTitle: employer.featuredJobTitle,
          salaryRange: employer.salaryRangeUSD,
          location: employer.location,
          appliedAt: new Date().toISOString(),
          status: 'SAVED_LOCALLY_PREVIEW',
          applicantName: fullName,
          applicantEmail: email
        };
        localStorage.setItem('reloka_sponsorship_apps', JSON.stringify([newApp, ...existingApps]));
      } catch {}

      setSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  const handleDownloadNote = () => {
    if (!employer) return;
    const text = [
      'RELOKA - SAVED JOB NOTE (PREVIEW)',
      `Reference: ${trackingId}`,
      `Date: ${new Date().toISOString().split('T')[0]}`,
      `Employer: ${employer.companyName}`,
      `Role: ${employer.featuredJobTitle}`,
      `Location: ${employer.location}`,
      `Applicant Name: ${fullName || '(not entered)'}`,
      `Email: ${email || '(not entered)'}`,
      `Phone: ${phone || '(not entered)'}`,
      `Residence: ${residence || '(not entered)'}`,
      `Timeline: ${timeline}`,
      `Notes: ${coverNote || '(none)'}`,
      '',
      'Note: Direct employer applications through Reloka are coming soon. Apply directly on the employer’s official careers website.',
      STANDARD_DISCLAIMER
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reloka-job-note-${trackingId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setReceiptDownloaded(true);
  };

  return (
    <AnimatePresence>
      {employer && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden my-6 flex flex-col max-h-[90vh]"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-800 p-5 sm:p-6 text-white relative shrink-0">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute top-3 right-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-start space-x-3 pr-10">
                <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center text-white shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/20 text-white">
                    Preview Only — Coming Soon
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-white mt-1">
                    {employer.featuredJobTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-100 flex items-center space-x-2 mt-0.5">
                    <span>{employer.companyName}</span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{employer.location}</span>
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
              <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-start space-x-2.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Direct applications through Reloka are coming soon. You can draft and download your application note here for your own use, then apply directly on the employer’s official website.
                </span>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full min-h-[44px] p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full min-h-[44px] p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                        Phone or WhatsApp
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 800 000 0000"
                        className="w-full min-h-[44px] p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                        Country You Live In Now
                      </label>
                      <input
                        type="text"
                        required
                        value={residence}
                        onChange={(e) => setResidence(e.target.value)}
                        placeholder="e.g. Nigeria"
                        className="w-full min-h-[44px] p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                        When Can You Move?
                      </label>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full min-h-[44px] p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                      >
                        <option value="IMMEDIATE">Ready now</option>
                        <option value="30_DAYS">In about 1 month</option>
                        <option value="60_DAYS">In 2 to 3 months</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                        Document to Mention
                      </label>
                      <select
                        value={selectedDocId}
                        onChange={(e) => setSelectedDocId(e.target.value)}
                        className="w-full min-h-[44px] p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                      >
                        <option value="doc_passport_1">Valid International Passport</option>
                        <option value="doc_eca_1">Degree Evaluation Report</option>
                        <option value="doc_resume_1">CV / Resume</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1 text-sm">
                      Short Note About Your Work
                    </label>
                    <textarea
                      rows={3}
                      value={coverNote}
                      onChange={(e) => setCoverNote(e.target.value)}
                      placeholder="Write a short note about your skills and work experience..."
                      className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="min-h-[44px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center space-x-2 cursor-pointer disabled:opacity-50"
                    >
                      {submitting ? (
                        <>
                          <Clock className="w-4 h-4 animate-spin" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Save Draft Locally</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="py-4 text-center space-y-5">
                  <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
                      Saved Note ID: {trackingId}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white">
                      Draft Saved on Your Device
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                      This draft was saved only on your device because direct employer submissions through Reloka are coming soon.
                    </p>
                  </div>

                  {receiptDownloaded && (
                    <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      Your note file was downloaded.
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleDownloadNote}
                      className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 font-bold text-sm flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-blue-600" />
                      <span>Download Copy (.txt)</span>
                    </button>

                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
