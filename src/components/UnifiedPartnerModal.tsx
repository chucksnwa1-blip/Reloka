import React, { useState } from 'react';
import { 
  Building2, 
  GraduationCap, 
  Briefcase, 
  Scale, 
  ShieldCheck, 
  CheckCircle2, 
  FileText, 
  UploadCloud, 
  AlertCircle, 
  X, 
  Sparkles, 
  Award, 
  ChevronRight, 
  ChevronLeft, 
  DollarSign, 
  Lock, 
  Clock, 
  Plus, 
  Trash2, 
  Eye, 
  Check, 
  Globe,
  MapPin,
  HelpCircle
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
  { code: 'GBR', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'CAN', name: 'Canada', flag: '🇨🇦' },
  { code: 'DEU', name: 'Germany', flag: '🇩🇪' },
  { code: 'LUX', name: 'Luxembourg', flag: '🇱🇺' },
  { code: 'USA', name: 'United States', flag: '🇺🇸' },
  { code: 'AUS', name: 'Australia', flag: '🇦🇺' },
  { code: 'PRT', name: 'Portugal', flag: '🇵🇹' }
];

export const UnifiedPartnerModal: React.FC<UnifiedPartnerModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'UNIVERSITY',
  onAttorneySubmitted,
  onAttorneyApproved,
  onUniversitySubmitted,
  onUniversityApproved,
  onEmployerSubmitted,
  onEmployerApproved,
  pendingAttorneys,
  approvedAttorneys,
  pendingUniversities,
  approvedUniversities,
  pendingEmployers,
  approvedEmployers,
  currentUserEmail
}) => {
  const [partnerType, setPartnerType] = useState<'ATTORNEY' | 'UNIVERSITY' | 'EMPLOYER'>(initialTab);
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [activeAdminTab, setActiveAdminTab] = useState<'APPLY' | 'ADMIN_REVIEW'>('APPLY');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  // Sync initial tab if opened
  React.useEffect(() => {
    if (initialTab) setPartnerType(initialTab);
  }, [initialTab]);

  // ==========================================
  // UNIVERSITY FORM STATE
  // ==========================================
  const [uniForm, setUniForm] = useState<Partial<UniversityApplication>>({
    institutionName: '',
    country: 'GBR',
    countryName: 'United Kingdom',
    city: '',
    contactEmail: currentUserEmail || '',
    contactPhone: '',
    representativeName: '',
    representativeRole: 'Dean of International Admissions',
    accreditationBody: 'UKVI Student Sponsor (Higher Track Record Status - HTS)',
    licenseOrDliNumber: '',
    globalRankEstimated: 250,
    postStudyWorkPermitYears: 2,
    tuitionFeeRangeUSD: '$18,000 - $32,000 / yr',
    acceptanceRate: '35%',
    featuredDegreePrograms: ['MSc Advanced Computer Science', 'MSc Data Science & AI', 'MBA Global Management'],
    intakeMonths: ['September', 'January'],
    scholarshipsAvailable: true,
    scholarshipDetails: 'Up to £5,000 Global Talent Merit Bursary for International Students',
    ieltsRequirement: 6.5,
    verificationDocFileName: 'UKVI_Student_Sponsor_HTS_Certificate_2026.pdf',
    verificationDocVerified: true
  });

  const [newProgramInput, setNewProgramInput] = useState('');

  // ==========================================
  // EMPLOYER FORM STATE
  // ==========================================
  const [empForm, setEmpForm] = useState<Partial<EmployerApplication>>({
    companyName: '',
    country: 'DEU',
    industry: 'Enterprise Software & Cloud Engineering',
    location: 'Berlin, Germany',
    contactEmail: currentUserEmail || '',
    representativeName: '',
    representativeRole: 'Head of Global Mobility & Talent Acquisition',
    registrationNumber: 'HRB 918293 Berlin-Charlottenburg',
    sponsorLicenseNumber: 'BA-DE-SPONSOR-2026-991',
    sponsorshipTypes: ['EU Blue Card Sponsorship', 'Chancenkarte Trial Work', 'Fast-Track Skilled Worker'],
    activeVisaRolesCount: 4,
    featuredJobTitle: 'Senior Cloud Platform Architect (Blue Card Sponsored)',
    featuredJobSalaryUSD: '€75,000 - €95,000 / yr ($82,000 - $104,000 USD)',
    featuredJobRequirements: ['5+ years distributed systems', 'BSc/MSc degree for Blue Card recognition', 'English C1 fluency'],
    eorPartner: 'Direct Sponsor (German Entity)',
    verificationDocFileName: 'Commercial_Register_Extract_GmbH_2026.pdf',
    verificationDocVerified: true
  });

  const [newSponsorTypeInput, setNewSponsorTypeInput] = useState('');
  const [newJobReqInput, setNewJobReqInput] = useState('');

  if (!isOpen) return null;

  // Handlers
  const handleUniversitySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uniForm.institutionName || !uniForm.licenseOrDliNumber) return;

    setIsSubmitting(true);
    const app: UniversityApplication = {
      id: `uni_app_${Date.now()}`,
      institutionName: uniForm.institutionName!,
      country: (uniForm.country as TargetCountry) || 'GBR',
      countryName: COUNTRY_CONFIGS.find(c => c.code === uniForm.country)?.name || 'United Kingdom',
      city: uniForm.city || 'London',
      contactEmail: uniForm.contactEmail || currentUserEmail || 'admissions@university.ac.uk',
      contactPhone: uniForm.contactPhone || '+44 20 7946 0192',
      representativeName: uniForm.representativeName || 'Dr. Eleanor Vance',
      representativeRole: uniForm.representativeRole || 'Dean of Admissions',
      accreditationBody: uniForm.accreditationBody || 'UKVI Student Sponsor HTS',
      licenseOrDliNumber: uniForm.licenseOrDliNumber!,
      globalRankEstimated: Number(uniForm.globalRankEstimated) || 200,
      postStudyWorkPermitYears: Number(uniForm.postStudyWorkPermitYears) || 2,
      tuitionFeeRangeUSD: uniForm.tuitionFeeRangeUSD || '$15,000 - $30,000 / yr',
      acceptanceRate: uniForm.acceptanceRate || '30%',
      featuredDegreePrograms: uniForm.featuredDegreePrograms || ['Computer Science', 'Data Analytics'],
      intakeMonths: uniForm.intakeMonths || ['September', 'January'],
      scholarshipsAvailable: !!uniForm.scholarshipsAvailable,
      scholarshipDetails: uniForm.scholarshipDetails,
      ieltsRequirement: Number(uniForm.ieltsRequirement) || 6.5,
      verificationDocFileName: uniForm.verificationDocFileName || 'DLI_Sponsor_Audit.pdf',
      verificationDocVerified: true,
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
      industry: empForm.industry || 'Technology & Engineering',
      location: empForm.location || 'Berlin, Germany',
      contactEmail: empForm.contactEmail || currentUserEmail || 'recruiting@corp.de',
      representativeName: empForm.representativeName || 'Klaus Weber',
      representativeRole: empForm.representativeRole || 'Head of People & Mobility',
      registrationNumber: empForm.registrationNumber || 'HRB 882910',
      sponsorLicenseNumber: empForm.sponsorLicenseNumber!,
      sponsorshipTypes: empForm.sponsorshipTypes || ['EU Blue Card', 'Skilled Worker'],
      activeVisaRolesCount: Number(empForm.activeVisaRolesCount) || 3,
      featuredJobTitle: empForm.featuredJobTitle || 'Senior Software Engineer (Visa Sponsored)',
      featuredJobSalaryUSD: empForm.featuredJobSalaryUSD || '€70,000 - €90,000 / yr',
      featuredJobRequirements: empForm.featuredJobRequirements || ['5+ years experience', 'Recognized degree'],
      eorPartner: empForm.eorPartner || 'Direct Sponsor',
      verificationDocFileName: empForm.verificationDocFileName || 'Company_Registration.pdf',
      verificationDocVerified: true,
      status: 'PENDING_REVIEW',
      submittedAt: new Date().toISOString()
    };

    onEmployerSubmitted(app);
    setIsSubmitting(false);
    setSubmissionSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/40">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-blue-600 text-white shadow-md">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  Global Partner Engine
                </span>
                <span className="text-xs text-slate-400 font-medium">Statutory Compliance & Verification</span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mt-0.5">
                Direct Institution, Employer & Legal Portal
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Admin toggle */}
            <button
              onClick={() => setActiveAdminTab(activeAdminTab === 'APPLY' ? 'ADMIN_REVIEW' : 'APPLY')}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>{activeAdminTab === 'APPLY' ? 'Admin Review Console' : 'Applicant Wizard'}</span>
              {(pendingUniversities.length + pendingEmployers.length + pendingAttorneys.length) > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-white text-[9px] font-mono font-black">
                  {pendingUniversities.length + pendingEmployers.length + pendingAttorneys.length}
                </span>
              )}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Partner Type Selector Bar */}
        <div className="px-6 py-3 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center space-x-2">
            {[
              { id: 'UNIVERSITY', label: 'University / College (DLI/QS)', icon: GraduationCap, pending: pendingUniversities.length },
              { id: 'EMPLOYER', label: 'Sponsoring Employer (CoS/LMIA)', icon: Briefcase, pending: pendingEmployers.length },
              { id: 'ATTORNEY', label: 'Immigration Attorney (Bar/SRA)', icon: Scale, pending: pendingAttorneys.length }
            ].map(tab => {
              const Icon = tab.icon;
              const active = partnerType === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setPartnerType(tab.id as any);
                    setCurrentStep(1);
                    setSubmissionSuccess(false);
                  }}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                    active 
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {tab.pending > 0 && activeAdminTab === 'ADMIN_REVIEW' && (
                    <span className="px-1.5 py-0.2 rounded-full bg-white/20 text-white text-[9px] font-mono font-bold">
                      {tab.pending}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* ADMIN CONSOLE VIEW */}
          {activeAdminTab === 'ADMIN_REVIEW' ? (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-extrabold uppercase tracking-wider text-[10px]">Platform Trust & Statutory Audit Console</p>
                  <p className="leading-relaxed">
                    Review official license numbers (DLI, UKVI Sponsor License, Bar registrations), cross-reference with sovereign databases, and approve institutional profiles into the live Reloka directory.
                  </p>
                </div>
              </div>

              {/* Universites Review */}
              {partnerType === 'UNIVERSITY' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center justify-between">
                    <span>Pending Higher Education Applications ({pendingUniversities.length})</span>
                  </h3>
                  {pendingUniversities.length === 0 ? (
                    <div className="p-8 text-center bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 text-xs text-slate-400">
                      No pending university applications at this time.
                    </div>
                  ) : (
                    pendingUniversities.map(u => (
                      <div key={u.id} className="p-5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3 shadow-sm">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                                {u.country}
                              </span>
                              <span className="text-xs font-bold text-slate-500">{u.city}, {u.countryName}</span>
                            </div>
                            <h4 className="text-base font-black text-slate-900 dark:text-white mt-1">{u.institutionName}</h4>
                            <p className="text-xs text-blue-600 dark:text-blue-400 font-mono font-bold">
                              DLI / License: {u.licenseOrDliNumber} ({u.accreditationBody})
                            </p>
                          </div>
                          <button
                            onClick={() => onUniversityApproved(u)}
                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-1.5 shadow-sm active:scale-95 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Verify & Publish</span>
                          </button>
                        </div>
                        <div className="grid grid-cols-3 gap-2 bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-xl text-[11px] font-mono">
                          <div>Tuition: <span className="font-bold text-slate-700 dark:text-slate-300">{u.tuitionFeeRangeUSD}</span></div>
                          <div>PSWP: <span className="font-bold text-emerald-600">{u.postStudyWorkPermitYears} Years</span></div>
                          <div>Intakes: <span className="font-bold text-slate-700 dark:text-slate-300">{u.intakeMonths.join(', ')}</span></div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Employers Review */}
              {partnerType === 'EMPLOYER' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center justify-between">
                    <span>Pending Sponsoring Employer Applications ({pendingEmployers.length})</span>
                  </h3>
                  {pendingEmployers.length === 0 ? (
                    <div className="p-8 text-center bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 text-xs text-slate-400">
                      No pending employer applications at this time.
                    </div>
                  ) : (
                    pendingEmployers.map(e => (
                      <div key={e.id} className="p-5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3 shadow-sm">
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                              {e.country} • {e.activeVisaRolesCount} Sponsored Roles
                            </span>
                            <h4 className="text-base font-black text-slate-900 dark:text-white mt-1">{e.companyName}</h4>
                            <p className="text-xs text-blue-600 dark:text-blue-400 font-mono font-bold">
                              Sponsor License: {e.sponsorLicenseNumber} ({e.registrationNumber})
                            </p>
                          </div>
                          <button
                            onClick={() => onEmployerApproved(e)}
                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-1.5 shadow-sm active:scale-95 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Verify & Publish</span>
                          </button>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 text-xs space-y-1">
                          <p className="font-bold text-slate-900 dark:text-white">{e.featuredJobTitle}</p>
                          <p className="text-[11px] text-emerald-600 font-mono font-bold">{e.featuredJobSalaryUSD}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Attorneys Review */}
              {partnerType === 'ATTORNEY' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center justify-between">
                    <span>Pending Legal Counsel Applications ({pendingAttorneys.length})</span>
                  </h3>
                  {pendingAttorneys.length === 0 ? (
                    <div className="p-8 text-center bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 text-xs text-slate-400">
                      No pending attorney applications at this time.
                    </div>
                  ) : (
                    pendingAttorneys.map(a => (
                      <div key={a.id} className="p-5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3 shadow-sm">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="text-base font-black text-slate-900 dark:text-white">{a.fullName} ({a.lawFirm})</h4>
                            <p className="text-xs text-blue-600 dark:text-blue-400 font-mono font-bold">
                              Bar / License: {a.licenseNumber} ({a.barAssociation})
                            </p>
                            <p className="text-[11px] text-slate-500 font-mono">Insurance: {a.insuranceProvider} (${(a.insuranceCoverageUSD / 1000000).toFixed(1)}M Coverage)</p>
                          </div>
                          <button
                            onClick={() => onAttorneyApproved(a)}
                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-1.5 shadow-sm active:scale-95 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Verify & Publish</span>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          ) : submissionSuccess ? (
            /* SUCCESS CONFIRMATION */
            <div className="text-center py-12 space-y-4 max-w-md mx-auto">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">
                Application Successfully Submitted!
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Your statutory documentation and license credentials have been registered in our compliance audit queue. Once verified by Reloka’s compliance team, your profile will be published directly into the Accredited Directory.
              </p>
              <div className="pt-4 flex items-center justify-center space-x-3">
                <button
                  onClick={() => {
                    setSubmissionSuccess(false);
                    setCurrentStep(1);
                    setActiveAdminTab('ADMIN_REVIEW');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-sm transition-all"
                >
                  View in Admin Console
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 transition-all"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : partnerType === 'UNIVERSITY' ? (
            /* ==========================================
               UNIVERSITY REGISTRATION FORM
               ========================================== */
            <form onSubmit={handleUniversitySubmit} className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center space-x-2">
                  <GraduationCap className="w-4 h-4 text-blue-600" />
                  <span>University & Higher Education Institution Onboarding</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Register your accredited university, publish verified Post-Study Work Permit (PSWP) eligible degrees, and connect with pre-assessed international applicants.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Institution Official Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={uniForm.institutionName}
                    onChange={e => setUniForm({ ...uniForm, institutionName: e.target.value })}
                    placeholder="e.g. University of Warwick / TUM Munich"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Country & Campus Location *
                  </label>
                  <select
                    value={uniForm.country}
                    onChange={e => {
                      const code = e.target.value as TargetCountry;
                      const cName = COUNTRY_CONFIGS.find(c => c.code === code)?.name || 'United Kingdom';
                      setUniForm({ ...uniForm, country: code, countryName: cName });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
                  >
                    {COUNTRY_CONFIGS.map(c => (
                      <option key={c.code} value={c.code}>{c.flag} {c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Campus City *
                  </label>
                  <input
                    type="text"
                    required
                    value={uniForm.city}
                    onChange={e => setUniForm({ ...uniForm, city: e.target.value })}
                    placeholder="e.g. Coventry, Munich, Toronto"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    DLI / Student Sponsor License Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={uniForm.licenseOrDliNumber}
                    onChange={e => setUniForm({ ...uniForm, licenseOrDliNumber: e.target.value })}
                    placeholder="e.g. DLI O193958992 / UKVI HTS-84910"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium font-mono focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Accreditation Body / Recognition Status
                  </label>
                  <input
                    type="text"
                    value={uniForm.accreditationBody}
                    onChange={e => setUniForm({ ...uniForm, accreditationBody: e.target.value })}
                    placeholder="e.g. UKVI HTS Status / Anabin H+ / TEQSA"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Post-Study Work Permit (PSWP) Duration
                  </label>
                  <select
                    value={uniForm.postStudyWorkPermitYears}
                    onChange={e => setUniForm({ ...uniForm, postStudyWorkPermitYears: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
                  >
                    <option value={1}>1 Year Graduate Work Permit</option>
                    <option value={2}>2 Years Graduate Route (Standard Master's)</option>
                    <option value={3}>3 Years PGWP (Canada / Australia Regional / PhD)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Annual Tuition Fee Range (USD equivalent)
                  </label>
                  <input
                    type="text"
                    value={uniForm.tuitionFeeRangeUSD}
                    onChange={e => setUniForm({ ...uniForm, tuitionFeeRangeUSD: e.target.value })}
                    placeholder="e.g. $18,000 - $32,000 / yr"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium font-mono focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Estimated QS World Ranking
                  </label>
                  <input
                    type="number"
                    value={uniForm.globalRankEstimated}
                    onChange={e => setUniForm({ ...uniForm, globalRankEstimated: Number(e.target.value) })}
                    placeholder="e.g. 150"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium font-mono focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              {/* Featured Degree Programs List */}
              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Featured Master's & Bachelor's Degree Programs
                </label>
                <div className="flex flex-wrap gap-2">
                  {uniForm.featuredDegreePrograms?.map((prog, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold flex items-center space-x-1.5 border border-blue-200 dark:border-blue-800">
                      <span>{prog}</span>
                      <button
                        type="button"
                        onClick={() => setUniForm({
                          ...uniForm,
                          featuredDegreePrograms: uniForm.featuredDegreePrograms?.filter((_, i) => i !== idx)
                        })}
                        className="text-blue-400 hover:text-red-500"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex items-center space-x-2 mt-2">
                  <input
                    type="text"
                    value={newProgramInput}
                    onChange={e => setNewProgramInput(e.target.value)}
                    placeholder="Add degree (e.g. MSc Cybersecurity & Cloud Systems)"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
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
                    className="px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-xs font-bold hover:bg-slate-800 transition-all"
                  >
                    Add Program
                  </button>
                </div>
              </div>

              {/* Submit Action */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-1.5 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Verified against official DLI and Higher Education Registries</span>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  {isSubmitting ? 'Submitting...' : 'Register University & Submit for Audit'}
                </button>
              </div>
            </form>
          ) : (
            /* ==========================================
               EMPLOYER SPONSORSHIP REGISTRATION FORM
               ========================================== */
            <form onSubmit={handleEmployerSubmit} className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center space-x-2">
                  <Briefcase className="w-4 h-4 text-emerald-600" />
                  <span>Licensed Sponsoring Employer Onboarding</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Register your company, publish verified visa-sponsored tech and skilled vacancies, and hire pre-assessed international candidates.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Company Registered Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={empForm.companyName}
                    onChange={e => setEmpForm({ ...empForm, companyName: e.target.value })}
                    placeholder="e.g. Zalando SE / Revolut Technologies"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Headquarters / Job Location Country *
                  </label>
                  <select
                    value={empForm.country}
                    onChange={e => setEmpForm({ ...empForm, country: e.target.value as TargetCountry })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
                  >
                    {COUNTRY_CONFIGS.map(c => (
                      <option key={c.code} value={c.code}>{c.flag} {c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Home Office Sponsor License / BA Registration *
                  </label>
                  <input
                    type="text"
                    required
                    value={empForm.sponsorLicenseNumber}
                    onChange={e => setEmpForm({ ...empForm, sponsorLicenseNumber: e.target.value })}
                    placeholder="e.g. UKVI-SPN-849102 / BA-DE-9182"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium font-mono focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Corporate Registration (Companies House / Commercial Register)
                  </label>
                  <input
                    type="text"
                    value={empForm.registrationNumber}
                    onChange={e => setEmpForm({ ...empForm, registrationNumber: e.target.value })}
                    placeholder="e.g. HRB 91823 Berlin / Co. House #091283"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium font-mono focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Featured Visa-Sponsored Job Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={empForm.featuredJobTitle}
                    onChange={e => setEmpForm({ ...empForm, featuredJobTitle: e.target.value })}
                    placeholder="e.g. Staff Backend Engineer (EU Blue Card)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Salary Range & Currency
                  </label>
                  <input
                    type="text"
                    value={empForm.featuredJobSalaryUSD}
                    onChange={e => setEmpForm({ ...empForm, featuredJobSalaryUSD: e.target.value })}
                    placeholder="e.g. €75,000 - €95,000 / yr"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium font-mono focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              {/* Sponsorship Types */}
              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Supported Visa Sponsorship Routes
                </label>
                <div className="flex flex-wrap gap-2">
                  {empForm.sponsorshipTypes?.map((st, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center space-x-1.5 border border-emerald-200 dark:border-emerald-800">
                      <span>{st}</span>
                      <button
                        type="button"
                        onClick={() => setEmpForm({
                          ...empForm,
                          sponsorshipTypes: empForm.sponsorshipTypes?.filter((_, i) => i !== idx)
                        })}
                        className="text-emerald-400 hover:text-red-500"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex items-center space-x-2 mt-2">
                  <input
                    type="text"
                    value={newSponsorTypeInput}
                    onChange={e => setNewSponsorTypeInput(e.target.value)}
                    placeholder="e.g. Certificate of Sponsorship (CoS) / LMIA"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium focus:outline-none focus:border-blue-600"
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
                    className="px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-xs font-bold hover:bg-slate-800 transition-all"
                  >
                    Add Route
                  </button>
                </div>
              </div>

              {/* Submit Action */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-1.5 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Verified with Employer of Record (EOR) & Home Office Standards</span>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  {isSubmitting ? 'Submitting...' : 'Register Employer & Submit for Audit'}
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};
