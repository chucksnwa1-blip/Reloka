import React, { useState } from 'react';
import {
  Building2,
  GraduationCap,
  Briefcase,
  Scale,
  CheckCircle2,
  AlertCircle,
  X,
  Check,
  Clock
} from 'lucide-react';
import {
  UniversityApplication,
  EmployerApplication,
  AttorneyApplication,
  TargetCountry
} from '../types';

interface UnifiedPartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'ATTORNEY' | 'UNIVERSITY' | 'EMPLOYER';
  onAttorneySubmitted: (application: AttorneyApplication) => void;
  onAttorneyApproved: (application: AttorneyApplication) => void;
  onUniversitySubmitted: (application: UniversityApplication) => void;
  onUniversityApproved: (application: UniversityApplication) => void;
  onEmployerSubmitted: (application: EmployerApplication) => void;
  onEmployerApproved: (application: EmployerApplication) => void;
  pendingAttorneys: AttorneyApplication[];
  approvedAttorneys: AttorneyApplication[];
  pendingUniversities: UniversityApplication[];
  approvedUniversities: UniversityApplication[];
  pendingEmployers: EmployerApplication[];
  approvedEmployers: EmployerApplication[];
  currentUserEmail?: string;
}

const COUNTRY_CONFIGS: { code: TargetCountry; name: string; flag: string }[] = [
  { code: 'CAN', name: 'Canada', flag: '🇨🇦' },
  { code: 'DEU', name: 'Germany', flag: '🇩🇪' },
  { code: 'GBR', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'LUX', name: 'Luxembourg', flag: '🇱🇺' },
  { code: 'NLD', name: 'Netherlands', flag: '🇳🇱' },
  { code: 'IRL', name: 'Ireland', flag: '🇮🇪' },
  { code: 'PRT', name: 'Portugal', flag: '🇵🇹' },
  { code: 'AUS', name: 'Australia', flag: '🇦🇺' },
  { code: 'USA', name: 'United States', flag: '🇺🇸' },
  { code: 'ARE', name: 'United Arab Emirates', flag: '🇦🇪' }
];

export const UnifiedPartnerModal: React.FC<UnifiedPartnerModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'UNIVERSITY',
  onAttorneyApproved,
  onUniversitySubmitted,
  onUniversityApproved,
  onEmployerSubmitted,
  onEmployerApproved,
  pendingAttorneys,
  pendingUniversities,
  pendingEmployers,
  currentUserEmail
}) => {
  const [partnerType, setPartnerType] = useState<'ATTORNEY' | 'UNIVERSITY' | 'EMPLOYER'>(initialTab);
  const [activeAdminTab, setActiveAdminTab] = useState<'APPLY' | 'PREVIEW_QUEUE'>('APPLY');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  React.useEffect(() => {
    if (initialTab) setPartnerType(initialTab);
  }, [initialTab]);

  const [uniForm, setUniForm] = useState<Partial<UniversityApplication>>({
    institutionName: '',
    country: 'GBR',
    countryName: 'United Kingdom',
    city: '',
    contactEmail: currentUserEmail || '',
    contactPhone: '',
    representativeName: '',
    representativeRole: 'International Admissions',
    accreditationBody: '',
    licenseOrDliNumber: '',
    globalRankEstimated: 200,
    postStudyWorkPermitYears: 2,
    tuitionFeeRangeUSD: '',
    featuredDegreePrograms: ['MSc Computer Science', 'MSc Data Analytics'],
    intakeMonths: ['September', 'January'],
    scholarshipsAvailable: false,
    ieltsRequirement: 6.5
  });

  const [newProgramInput, setNewProgramInput] = useState('');

  const [empForm, setEmpForm] = useState<Partial<EmployerApplication>>({
    companyName: '',
    country: 'DEU',
    industry: 'Technology',
    location: '',
    contactEmail: currentUserEmail || '',
    representativeName: '',
    representativeRole: 'Hiring Manager',
    registrationNumber: '',
    sponsorLicenseNumber: '',
    sponsorshipTypes: ['Skilled Worker Visa', 'EU Blue Card'],
    activeVisaRolesCount: 1,
    featuredJobTitle: '',
    featuredJobSalaryUSD: ''
  });

  const [newSponsorTypeInput, setNewSponsorTypeInput] = useState('');

  if (!isOpen) return null;

  const handleUniversitySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uniForm.institutionName || !uniForm.licenseOrDliNumber) return;

    setIsSubmitting(true);
    const app: UniversityApplication = {
      id: `uni_app_${Date.now()}`,
      institutionName: uniForm.institutionName!,
      country: (uniForm.country as TargetCountry) || 'GBR',
      countryName: COUNTRY_CONFIGS.find((c) => c.code === uniForm.country)?.name || 'United Kingdom',
      city: uniForm.city || 'Not listed',
      contactEmail: uniForm.contactEmail || currentUserEmail || '',
      contactPhone: uniForm.contactPhone || '',
      representativeName: uniForm.representativeName || 'Admissions Team',
      representativeRole: uniForm.representativeRole || 'Admissions',
      accreditationBody: uniForm.accreditationBody || 'National Registry',
      licenseOrDliNumber: uniForm.licenseOrDliNumber!,
      globalRankEstimated: Number(uniForm.globalRankEstimated) || 0,
      postStudyWorkPermitYears: Number(uniForm.postStudyWorkPermitYears) || 2,
      tuitionFeeRangeUSD: uniForm.tuitionFeeRangeUSD || 'Check university site',
      acceptanceRate: 'Not listed',
      featuredDegreePrograms: uniForm.featuredDegreePrograms || [],
      intakeMonths: uniForm.intakeMonths || ['September', 'January'],
      scholarshipsAvailable: !!uniForm.scholarshipsAvailable,
      scholarshipDetails: uniForm.scholarshipDetails,
      ieltsRequirement: Number(uniForm.ieltsRequirement) || 6.5,
      verificationDocFileName: 'Submitted by school',
      verificationDocVerified: false,
      status: 'PENDING_REVIEW',
      submittedAt: new Date().toISOString()
    };

    onUniversitySubmitted(app);
    setIsSubmitting(false);
    setSubmissionSuccess(true);
  };

  const handleEmployerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!empForm.companyName || !empForm.sponsorLicenseNumber) return;

    setIsSubmitting(true);
    const app: EmployerApplication = {
      id: `emp_app_${Date.now()}`,
      companyName: empForm.companyName!,
      country: (empForm.country as TargetCountry) || 'DEU',
      industry: empForm.industry || 'Technology',
      location: empForm.location || 'Not listed',
      contactEmail: empForm.contactEmail || currentUserEmail || '',
      representativeName: empForm.representativeName || 'Hiring Team',
      representativeRole: empForm.representativeRole || 'Recruiting',
      registrationNumber: empForm.registrationNumber || '',
      sponsorLicenseNumber: empForm.sponsorLicenseNumber!,
      sponsorshipTypes: empForm.sponsorshipTypes || ['Work Visa'],
      activeVisaRolesCount: Number(empForm.activeVisaRolesCount) || 1,
      featuredJobTitle: empForm.featuredJobTitle || 'Open Skilled Role',
      featuredJobSalaryUSD: empForm.featuredJobSalaryUSD || 'Check job posting',
      featuredJobRequirements: [],
      eorPartner: 'Direct Employer',
      verificationDocFileName: 'Submitted by employer',
      verificationDocVerified: false,
      status: 'PENDING_REVIEW',
      submittedAt: new Date().toISOString()
    };

    onEmployerSubmitted(app);
    setIsSubmitting(false);
    setSubmissionSuccess(true);
  };

  const pendingTotal = pendingUniversities.length + pendingEmployers.length + pendingAttorneys.length;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/40">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-blue-600 text-white shadow-sm shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                  Preview — Coming soon
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mt-0.5">
                Partner Sign-Up (Universities, Employers & Lawyers)
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-2 self-end sm:self-center">
            <button
              type="button"
              onClick={() => setActiveAdminTab(activeAdminTab === 'APPLY' ? 'PREVIEW_QUEUE' : 'APPLY')}
              className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <Clock className="w-4 h-4 text-blue-600" />
              <span>{activeAdminTab === 'APPLY' ? `Saved Drafts (${pendingTotal})` : 'Back to Form'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close partner window"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Partner Type Selector */}
        <div className="px-4 sm:px-6 py-3 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap gap-2">
          {[
            { id: 'UNIVERSITY', label: 'University / College', icon: GraduationCap },
            { id: 'EMPLOYER', label: 'Visa-Sponsor Employer', icon: Briefcase },
            { id: 'ATTORNEY', label: 'Immigration Lawyer', icon: Scale }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = partnerType === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setPartnerType(tab.id as any);
                  setSubmissionSuccess(false);
                }}
                className={`min-h-[44px] flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-sm text-amber-900 dark:text-amber-200 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Preview notice:</strong> Live partner checks and public listings are coming soon. Anything you submit here stays in your local preview only and has not been checked against government lists.
            </p>
          </div>

          {activeAdminTab === 'PREVIEW_QUEUE' ? (
            <div className="space-y-4">
              {partnerType === 'UNIVERSITY' && (
                <div className="space-y-3">
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    Draft Schools ({pendingUniversities.length})
                  </h3>
                  {pendingUniversities.length === 0 ? (
                    <div className="p-6 text-center bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-sm text-slate-500">
                      No saved school drafts yet.
                    </div>
                  ) : (
                    pendingUniversities.map((u) => (
                      <div key={u.id} className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h4 className="text-base font-bold text-slate-900 dark:text-white">{u.institutionName}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-300">
                            {u.city}, {u.countryName} • License: {u.licenseOrDliNumber}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onUniversityApproved(u)}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center space-x-1.5 cursor-pointer"
                        >
                          <Check className="w-4 h-4" />
                          <span>Add to Local List</span>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}

              {partnerType === 'EMPLOYER' && (
                <div className="space-y-3">
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    Draft Employers ({pendingEmployers.length})
                  </h3>
                  {pendingEmployers.length === 0 ? (
                    <div className="p-6 text-center bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-sm text-slate-500">
                      No saved employer drafts yet.
                    </div>
                  ) : (
                    pendingEmployers.map((e) => (
                      <div key={e.id} className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h4 className="text-base font-bold text-slate-900 dark:text-white">{e.companyName}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-300">
                            {e.country} • License: {e.sponsorLicenseNumber}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onEmployerApproved(e)}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center space-x-1.5 cursor-pointer"
                        >
                          <Check className="w-4 h-4" />
                          <span>Add to Local List</span>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}

              {partnerType === 'ATTORNEY' && (
                <div className="space-y-3">
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    Draft Lawyers ({pendingAttorneys.length})
                  </h3>
                  {pendingAttorneys.length === 0 ? (
                    <div className="p-6 text-center bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-sm text-slate-500">
                      No saved lawyer drafts yet.
                    </div>
                  ) : (
                    pendingAttorneys.map((a) => (
                      <div key={a.id} className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h4 className="text-base font-bold text-slate-900 dark:text-white">{a.fullName} ({a.lawFirm})</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-300">License: {a.licenseNumber}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onAttorneyApproved(a)}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center space-x-1.5 cursor-pointer"
                        >
                          <Check className="w-4 h-4" />
                          <span>Add to Local List</span>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          ) : submissionSuccess ? (
            <div className="text-center py-8 space-y-4 max-w-md mx-auto">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">Draft Saved in Preview</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Your details are saved locally for preview. Public partner approval is coming soon.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSubmissionSuccess(false);
                    setActiveAdminTab('PREVIEW_QUEUE');
                  }}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
                >
                  View Saved Drafts
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : partnerType === 'UNIVERSITY' ? (
            <form onSubmit={handleUniversitySubmit} className="space-y-5">
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  School & University Listing (Preview)
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Enter your school name and official government study sponsor number.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">School Name *</label>
                  <input
                    type="text"
                    required
                    value={uniForm.institutionName}
                    onChange={(e) => setUniForm({ ...uniForm, institutionName: e.target.value })}
                    placeholder="e.g. University of Toronto"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Country *</label>
                  <select
                    value={uniForm.country}
                    onChange={(e) => {
                      const code = e.target.value as TargetCountry;
                      const cName = COUNTRY_CONFIGS.find((c) => c.code === code)?.name || 'United Kingdom';
                      setUniForm({ ...uniForm, country: code, countryName: cName });
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base text-slate-900 dark:text-white"
                  >
                    {COUNTRY_CONFIGS.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">City *</label>
                  <input
                    type="text"
                    required
                    value={uniForm.city}
                    onChange={(e) => setUniForm({ ...uniForm, city: e.target.value })}
                    placeholder="e.g. Toronto, Munich, Dublin"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                    Official School / Sponsor License Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={uniForm.licenseOrDliNumber}
                    onChange={(e) => setUniForm({ ...uniForm, licenseOrDliNumber: e.target.value })}
                    placeholder="e.g. DLI O193958992"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Contact Email</label>
                  <input
                    type="email"
                    value={uniForm.contactEmail}
                    onChange={(e) => setUniForm({ ...uniForm, contactEmail: e.target.value })}
                    placeholder="admissions@school.edu"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                    Work Permit Years After Graduation
                  </label>
                  <select
                    value={uniForm.postStudyWorkPermitYears}
                    onChange={(e) => setUniForm({ ...uniForm, postStudyWorkPermitYears: Number(e.target.value) })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base text-slate-900 dark:text-white"
                  >
                    <option value={1}>1 Year</option>
                    <option value={2}>2 Years</option>
                    <option value={3}>3 Years</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Study Programs</label>
                <div className="flex flex-wrap gap-2">
                  {uniForm.featuredDegreePrograms?.map((prog, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-sm font-bold flex items-center space-x-2 border border-blue-200 dark:border-blue-800"
                    >
                      <span>{prog}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setUniForm({
                            ...uniForm,
                            featuredDegreePrograms: uniForm.featuredDegreePrograms?.filter((_, i) => i !== idx)
                          })
                        }
                        className="text-blue-500 hover:text-rose-600 cursor-pointer"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-2 mt-2">
                  <input
                    type="text"
                    value={newProgramInput}
                    onChange={(e) => setNewProgramInput(e.target.value)}
                    placeholder="Add a degree name"
                    className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base text-slate-900 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newProgramInput.trim()) {
                        setUniForm({
                          ...uniForm,
                          featuredDegreePrograms: [...(uniForm.featuredDegreePrograms || []), newProgramInput.trim()]
                        });
                        setNewProgramInput('');
                      }
                    }}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-sm font-bold cursor-pointer"
                  >
                    Add Program
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-base shadow-sm cursor-pointer"
                >
                  {isSubmitting ? 'Saving...' : 'Save School Draft (Preview)'}
                </button>
              </div>
            </form>
          ) : partnerType === 'EMPLOYER' ? (
            <form onSubmit={handleEmployerSubmit} className="space-y-5">
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  Employer Sponsorship Listing (Preview)
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Enter your company details and official government sponsor license number.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Company Name *</label>
                  <input
                    type="text"
                    required
                    value={empForm.companyName}
                    onChange={(e) => setEmpForm({ ...empForm, companyName: e.target.value })}
                    placeholder="Registered company name"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Country *</label>
                  <select
                    value={empForm.country}
                    onChange={(e) => setEmpForm({ ...empForm, country: e.target.value as TargetCountry })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base text-slate-900 dark:text-white"
                  >
                    {COUNTRY_CONFIGS.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                    Sponsor License Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={empForm.sponsorLicenseNumber}
                    onChange={(e) => setEmpForm({ ...empForm, sponsorLicenseNumber: e.target.value })}
                    placeholder="Official government sponsor ID"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Job Title *</label>
                  <input
                    type="text"
                    required
                    value={empForm.featuredJobTitle}
                    onChange={(e) => setEmpForm({ ...empForm, featuredJobTitle: e.target.value })}
                    placeholder="e.g. Software Engineer"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Visa Types Sponsored</label>
                <div className="flex flex-wrap gap-2">
                  {empForm.sponsorshipTypes?.map((st, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-sm font-bold flex items-center space-x-2 border border-emerald-200 dark:border-emerald-800"
                    >
                      <span>{st}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setEmpForm({
                            ...empForm,
                            sponsorshipTypes: empForm.sponsorshipTypes?.filter((_, i) => i !== idx)
                          })
                        }
                        className="text-emerald-600 hover:text-rose-600 cursor-pointer"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-2 mt-2">
                  <input
                    type="text"
                    value={newSponsorTypeInput}
                    onChange={(e) => setNewSponsorTypeInput(e.target.value)}
                    placeholder="Add visa type"
                    className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base text-slate-900 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newSponsorTypeInput.trim()) {
                        setEmpForm({
                          ...empForm,
                          sponsorshipTypes: [...(empForm.sponsorshipTypes || []), newSponsorTypeInput.trim()]
                        });
                        setNewSponsorTypeInput('');
                      }
                    }}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-sm font-bold cursor-pointer"
                  >
                    Add Visa Type
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-sm cursor-pointer"
                >
                  {isSubmitting ? 'Saving...' : 'Save Employer Draft (Preview)'}
                </button>
              </div>
            </form>
          ) : (
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center space-y-3">
              <Scale className="w-8 h-8 text-blue-600 mx-auto" />
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Immigration Lawyer Sign-Up — Coming soon
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                Direct lawyer onboarding and bar license checks are not open yet. If you are a licensed immigration lawyer and want to partner with us, email chucksnwa1@gmail.com.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
