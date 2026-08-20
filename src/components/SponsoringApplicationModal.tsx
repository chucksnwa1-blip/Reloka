import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { 
  X, 
  Briefcase, 
  CheckCircle2, 
  MapPin, 
  Building2, 
  Upload, 
  ShieldCheck, 
  Sparkles, 
  Send, 
  FileText, 
  Clock, 
  ExternalLink,
  Award,
  AlertCircle,
  Download
} from 'lucide-react';
import { SponsoringEmployer, DocumentRecord } from '../types';

interface SponsoringApplicationModalProps {
  employer: SponsoringEmployer | null;
  onClose: () => void;
  userDocuments?: DocumentRecord[];
}

export const SponsoringApplicationModal: React.FC<SponsoringApplicationModalProps> = ({
  employer,
  onClose,
  userDocuments = []
}) => {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [trackingId, setTrackingId] = useState<string>('');

  // Form State
  const [fullName, setFullName] = useState('Alex Rivers');
  const [email, setEmail] = useState('alex.rivers@example.com');
  const [phone, setPhone] = useState('+234 803 123 4567');
  const [residence, setResidence] = useState('Nigeria (Lagos)');
  const [timeline, setTimeline] = useState('30_DAYS');
  const [selectedDocId, setSelectedDocId] = useState<string>(userDocuments[0]?.id || 'doc_passport_1');
  const [coverNote, setCoverNote] = useState(
    'I am a Senior Software Architect with 5+ years experience in distributed systems. My ECA credential evaluation is completed, and I am ready for immediate relocation under EU Blue Card / Skilled Worker sponsorship.'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!employer) return;
    setSubmitting(true);

    setTimeout(() => {
      const generatedId = `REL-SPO-2026-${Math.floor(10000 + Math.random() * 90000)}`;
      setTrackingId(generatedId);

      // Save to localStorage
      const existingApps = JSON.parse(localStorage.getItem('reloka_sponsorship_apps') || '[]');
      const newApp = {
        id: generatedId,
        employerName: employer.companyName,
        jobTitle: employer.featuredJobTitle,
        salaryRange: employer.salaryRangeUSD,
        location: employer.location,
        eorPartner: employer.eorPartner,
        appliedAt: new Date().toISOString(),
        status: 'UNDER_REVIEW_48H',
        applicantName: fullName,
        applicantEmail: email
      };
      localStorage.setItem('reloka_sponsorship_apps', JSON.stringify([newApp, ...existingApps]));

      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <AnimatePresence>
      {employer && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div 
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden my-8 flex flex-col max-h-[90vh]"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 p-6 text-white relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-white/20 text-white">
              Sponsoring Engine Portal
            </span>
            <span className="text-[10px] text-blue-200 font-bold flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>EOR Partner: {employer.eorPartner}</span>
            </span>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white shrink-0 mt-0.5">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">{employer.featuredJobTitle}</h3>
              <p className="text-xs text-blue-100 font-medium mt-0.5 flex items-center space-x-2">
                <span>{employer.companyName}</span>
                <span>•</span>
                <span className="flex items-center space-x-1">
                  <MapPin className="w-3 h-3" />
                  <span>{employer.location}</span>
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Job & Visa Match Banner */}
              <div className="bg-blue-50 dark:bg-blue-950/60 p-4 rounded-2xl border border-blue-200 dark:border-blue-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span className="font-extrabold text-blue-900 dark:text-blue-200 uppercase tracking-wider text-[11px]">
                      Automated Visa Sponsorship Match
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-mono font-bold border border-emerald-300 dark:border-emerald-800">
                    96% Eligibility Match
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-medium">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Salary Offer</span>
                    <p className="text-slate-900 dark:text-white font-mono font-bold">{employer.salaryRangeUSD}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Industry</span>
                    <p className="text-slate-900 dark:text-white font-bold">{employer.industry}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Visas Offered</span>
                    <p className="text-blue-700 dark:text-blue-300 font-bold">{employer.sponsorshipTypes.join(', ')}</p>
                  </div>
                </div>
              </div>

              {/* Applicant Fields */}
              <div className="space-y-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Applicant Relocation Dossier
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Phone / WhatsApp</label>
                    <input
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Current Residence</label>
                    <input
                      type="text"
                      required
                      value={residence}
                      onChange={(e) => setResidence(e.target.value)}
                      className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Relocation Readiness Timeline</label>
                    <select
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
                    >
                      <option value="IMMEDIATE">Ready Immediately (ECA & Passport Valid)</option>
                      <option value="30_DAYS">Ready in 30 Days</option>
                      <option value="60_DAYS">Ready in 60-90 Days</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Attach Resume / Passport Copy</label>
                    <select
                      value={selectedDocId}
                      onChange={(e) => setSelectedDocId(e.target.value)}
                      className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
                    >
                      <option value="doc_passport_1">Verified International Passport (Page 1 & 2)</option>
                      <option value="doc_eca_1">Verified WES / ZAB Credential Report</option>
                      <option value="doc_resume_1">Curriculum Vitae / Tech Portfolio (PDF)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Relocation Motivation & Statement</label>
                  <textarea
                    rows={3}
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600 text-xs leading-relaxed"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 shadow-sm cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Clock className="w-4 h-4 animate-spin" />
                      <span>Transmitting Dossier to EOR...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Visa Sponsorship Application</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* Confirmation View */
            <div className="py-6 text-center space-y-6">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-mono font-bold">
                  Ref: {trackingId}
                </span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                  Sponsorship Application Transmitted!
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium max-w-md mx-auto leading-relaxed">
                  Your candidate profile and document dossier have been submitted to <strong className="text-slate-900 dark:text-white">{employer.companyName}</strong> HR and processed via Employer-of-Record partner <strong className="text-blue-600 dark:text-blue-400">{employer.eorPartner}</strong>.
                </p>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs text-left max-w-md mx-auto space-y-2 font-medium">
                <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                  <span className="text-slate-400">Position:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{employer.featuredJobTitle}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                  <span className="text-slate-400">Review SLA:</span>
                  <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">48 Hours (Guaranteed)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Visa Protocol:</span>
                  <span className="font-bold text-blue-700 dark:text-blue-300">{employer.sponsorshipTypes.join(', ')}</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => {
                    alert(`Submission Receipt PDF generated for Reference #${trackingId}`);
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center space-x-1.5 border border-slate-200 dark:border-slate-700 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Download Application Receipt</span>
                </button>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider cursor-pointer shadow-sm"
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
