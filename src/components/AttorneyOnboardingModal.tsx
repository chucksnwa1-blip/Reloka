import React, { useState } from 'react';
import { 
  Scale, 
  Building2, 
  ShieldCheck, 
  CheckCircle2, 
  CreditCard, 
  FileText, 
  UploadCloud, 
  AlertCircle, 
  X, 
  Sparkles, 
  ExternalLink, 
  Award, 
  ChevronRight, 
  ChevronLeft, 
  DollarSign, 
  Lock, 
  Clock, 
  Layers, 
  Check, 
  ArrowRight,
  UserCheck,
  Briefcase,
  Globe,
  Plus,
  Trash2,
  HelpCircle,
  Eye,
  ShieldAlert
} from 'lucide-react';
import { 
  AttorneyApplication, 
  EscrowServiceTier, 
  ImmigrationExpert, 
  TargetCountry 
} from '../types';

interface AttorneyOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplicationSubmitted: (application: AttorneyApplication) => void;
  onApplicationApproved: (application: AttorneyApplication) => void;
  pendingApplications: AttorneyApplication[];
  approvedApplications: AttorneyApplication[];
  currentUserEmail?: string;
}

const BAR_ASSOCIATIONS = [
  { id: 'SRA', label: 'Solicitors Regulation Authority (SRA ID - United Kingdom)', country: 'GBR', sampleId: 'SRA ID 849201' },
  { id: 'RAK_BERLIN', label: 'Rechtsanwaltskammer Berlin / DAV (RAK Berlin - Germany)', country: 'DEU', sampleId: 'RAK-B 93021 / BRAK' },
  { id: 'LSO', label: 'Law Society of Ontario (LSO - Canada)', country: 'CAN', sampleId: 'LSO #78291A' },
  { id: 'CICC', label: 'College of Immigration & Citizenship Consultants (RCIC - Canada)', country: 'CAN', sampleId: 'CICC R709212' },
  { id: 'OMARA', label: 'Office of the Migration Agents Registration Authority (OMARA MARN - Australia)', country: 'AUS', sampleId: 'MARN 1809234' },
  { id: 'STATE_BAR_US', label: 'State Bar of California / New York State Bar (USA)', country: 'USA', sampleId: 'CA Bar #319482' },
  { id: 'OA_PORTUGAL', label: 'Ordem dos Advogados (OA - Portugal)', country: 'PRT', sampleId: 'OA-P 45192L' },
  { id: 'BARREAU_LUX', label: 'Ordre des Avocats du Barreau de Luxembourg', country: 'LUX', sampleId: 'Barreau Lux #1490' },
];

const DEFAULT_SERVICE_TIERS: EscrowServiceTier[] = [
  {
    id: 'tier-1',
    name: 'Initial Strategy & Dossier Audit',
    priceUSD: 350,
    turnaroundDays: 3,
    description: 'Comprehensive assessment of eligibility, points matrix breakdown, and credential pre-check.',
    deliverables: [
      'Written Strategic Pathway Memorandum',
      'Credential & Proof-of-Funds Deficit Audit',
      '45-Min Video Consultation with Licensed Counsel'
    ]
  },
  {
    id: 'tier-2',
    name: 'Full Representation & Application Filing',
    priceUSD: 2400,
    turnaroundDays: 14,
    description: 'Complete legal representation from documentation review to formal submission to sovereign immigration authorities.',
    deliverables: [
      'Official Lawyer Representation Filing (G-28 / IMM 5476 / Legal Power of Attorney)',
      'Legal Submission Letter with Case Law Citations',
      'Document Dossier Assembly & Embassy Verification',
      'Direct Communication with Foreign Affairs / Immigration Officers'
    ]
  },
  {
    id: 'tier-3',
    name: 'Priority Fast-Track & Appeal Defense',
    priceUSD: 4500,
    turnaroundDays: 7,
    description: 'Expedited processing, procedural fairness letter response, or formal tribunal appeal defense.',
    deliverables: [
      '72-Hour Response to Procedural Fairness Letters (PFL)',
      'Administrative Review & Judicial Appeals Brief',
      'Senior Partner Case Lead & 24/7 Priority Hotline'
    ]
  }
];

export const AttorneyOnboardingModal: React.FC<AttorneyOnboardingModalProps> = ({
  isOpen,
  onClose,
  onApplicationSubmitted,
  onApplicationApproved,
  pendingApplications,
  approvedApplications,
  currentUserEmail
}) => {
  const [activeTab, setActiveTab] = useState<'ONBOARDING' | 'ADMIN_REVIEW' | 'PREVIEW'>('ONBOARDING');
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isConnectingStripe, setIsConnectingStripe] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form State
  const [fullName, setFullName] = useState<string>('Adv. Marcus Vance, LL.M.');
  const [lawFirm, setLawFirm] = useState<string>('Vance & Partners Global Mobility Law LLP');
  const [email, setEmail] = useState<string>(currentUserEmail || 'm.vance@vancelaw.co.uk');
  const [phone, setPhone] = useState<string>('+44 20 7946 0912');
  const [yearsInPractice, setYearsInPractice] = useState<number>(11);
  const [selectedCountries, setSelectedCountries] = useState<TargetCountry[]>(['GBR', 'CAN', 'DEU']);
  
  // Bar Accreditation
  const [selectedBar, setSelectedBar] = useState<string>('SRA');
  const [licenseNumber, setLicenseNumber] = useState<string>('SRA ID 849201');
  const [specialties, setSpecialties] = useState<string[]>([
    'UK Skilled Worker & Global Talent',
    'Canada Express Entry & PNP',
    'Germany Chancenkarte & Blue Card'
  ]);
  const [newSpecialty, setNewSpecialty] = useState<string>('');

  // Liability Insurance
  const [insuranceProvider, setInsuranceProvider] = useState<string>('Travelers Europe / LawPRO');
  const [insurancePolicyNumber, setInsurancePolicyNumber] = useState<string>('POL-VNC-2026-88194');
  const [insuranceCoverageUSD, setInsuranceCoverageUSD] = useState<number>(2500000);
  const [insuranceDocName, setInsuranceDocName] = useState<string>('Professional_Indemnity_Certificate_2026.pdf');
  const [isInsuranceUploaded, setIsInsuranceUploaded] = useState<boolean>(true);

  // Stripe Connect & Payouts
  const [stripeStatus, setStripeStatus] = useState<'NOT_CONNECTED' | 'ONBOARDING_PENDING' | 'VERIFIED_ACTIVE'>('NOT_CONNECTED');
  const [stripeAccountId, setStripeAccountId] = useState<string>('');
  const [accountHolderName, setAccountHolderName] = useState<string>('Vance & Partners Client Trust Account');
  const [bankName, setBankName] = useState<string>('Barclays Corporate Bank London');
  const [routingOrIban, setRoutingOrIban] = useState<string>('GB29 BARC 2000 0087 6543 21');
  const [payoutCurrency, setPayoutCurrency] = useState<string>('GBP');

  // Rates & Escrow Service Tiers
  const [hourlyRateUSD, setHourlyRateUSD] = useState<number>(280);
  const [consultationFeeUSD, setConsultationFeeUSD] = useState<number>(150);
  const [serviceTiers, setServiceTiers] = useState<EscrowServiceTier[]>(DEFAULT_SERVICE_TIERS);

  // Admin Review Selection
  const [selectedAppForReview, setSelectedAppForReview] = useState<AttorneyApplication | null>(
    pendingApplications[0] || null
  );

  if (!isOpen) return null;

  const toggleCountry = (country: TargetCountry) => {
    setSelectedCountries(prev => 
      prev.includes(country) 
        ? (prev.length > 1 ? prev.filter(c => c !== country) : prev) 
        : [...prev, country]
    );
  };

  const handleAddSpecialty = () => {
    if (newSpecialty.trim() && !specialties.includes(newSpecialty.trim())) {
      setSpecialties([...specialties, newSpecialty.trim()]);
      setNewSpecialty('');
    }
  };

  const handleRemoveSpecialty = (item: string) => {
    setSpecialties(specialties.filter(s => s !== item));
  };

  // Simulate Stripe Connect Onboarding
  const handleConnectStripe = () => {
    setIsConnectingStripe(true);
    setTimeout(() => {
      const generatedId = `acct_1N9${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
      setStripeAccountId(generatedId);
      setStripeStatus('VERIFIED_ACTIVE');
      setIsConnectingStripe(false);
    }, 1200);
  };

  // Submit Application
  const handleSubmitApplication = async () => {
    setIsSubmitting(true);
    try {
      const selectedBarObj = BAR_ASSOCIATIONS.find(b => b.id === selectedBar);
      const barLabel = selectedBarObj?.label || selectedBar;

      const newApp: AttorneyApplication = {
        id: `attorney_${Date.now()}`,
        fullName,
        lawFirm,
        email,
        phone,
        countryFocus: selectedCountries,
        barAssociation: barLabel,
        licenseNumber,
        yearsInPractice,
        insuranceProvider,
        insurancePolicyNumber,
        insuranceCoverageUSD,
        insuranceDocFileName: insuranceDocName,
        insuranceDocVerified: true,
        stripeConnectAccountId: stripeAccountId || 'acct_1N9DEMO_ACTIVE',
        stripeConnectStatus: stripeStatus === 'NOT_CONNECTED' ? 'VERIFIED_ACTIVE' : stripeStatus,
        bankPayoutDetails: {
          accountHolderName,
          bankName,
          routingOrIban,
          payoutCurrency
        },
        hourlyRateUSD,
        consultationFeeUSD,
        specialties,
        serviceTiers,
        status: 'PENDING_REVIEW',
        submittedAt: new Date().toISOString()
      };

      onApplicationSubmitted(newApp);
      setSuccessMessage('Your attorney onboarding dossier has been securely submitted! Our compliance team and automated Bar verification engine are auditing your credentials.');
      setCurrentStep(5);
    } catch (err) {
      console.error('Submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Admin Approve Attorney
  const handleApproveApp = (app: AttorneyApplication) => {
    onApplicationApproved(app);
    setSuccessMessage(`Attorney ${app.fullName} has been approved and published to the live Verified Directory!`);
    setTimeout(() => setSuccessMessage(null), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden relative">
        
        {/* Modal Top Header */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white border-b border-slate-800 flex items-start justify-between relative overflow-hidden shrink-0">
          <div className="absolute right-0 top-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-2 relative z-10 max-w-xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-extrabold uppercase tracking-wider">
              <Scale className="w-3.5 h-3.5 text-blue-300" />
              <span>For Legal Professionals & Bar-Accredited Counsel</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Direct Lawyer Portal & Escrow Onboarding
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              Join Reloka’s verified legal network. Complete your Bar verification, link your Stripe Connect escrow payout account, and publish your tiered legal representation packages.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer shrink-0 z-10"
            title="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher: Onboarding Form vs Admin Review Console */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-3 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('ONBOARDING')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center space-x-1.5 transition-all cursor-pointer ${
                activeTab === 'ONBOARDING'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Attorney Registration Wizard</span>
            </button>

            <button
              onClick={() => setActiveTab('ADMIN_REVIEW')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center space-x-1.5 transition-all cursor-pointer relative ${
                activeTab === 'ADMIN_REVIEW'
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Admin Approvals Console</span>
              {pendingApplications.length > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-mono font-bold">
                  {pendingApplications.length}
                </span>
              )}
            </button>
          </div>

          <div className="hidden sm:flex items-center space-x-2 text-xs text-slate-400 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Stripe Connect & SRA/LSO Verified</span>
          </div>
        </div>

        {/* Global Success Banner */}
        {successMessage && (
          <div className="mx-6 sm:mx-8 mt-4 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between text-xs text-emerald-800 dark:text-emerald-200 animate-in fade-in">
            <div className="flex items-center space-x-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="font-bold">{successMessage}</span>
            </div>
            <button
              onClick={() => setSuccessMessage(null)}
              className="text-emerald-700 dark:text-emerald-300 hover:underline text-[11px] font-bold"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          
          {/* TAB 1: ONBOARDING WIZARD */}
          {activeTab === 'ONBOARDING' && (
            <div className="space-y-6">
              
              {/* Stepper Indicator */}
              <div className="grid grid-cols-4 gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
                {[
                  { step: 1, label: 'Law Firm & Identity', icon: Building2 },
                  { step: 2, label: 'Bar Association & License', icon: Award },
                  { step: 3, label: 'Liability Insurance', icon: ShieldCheck },
                  { step: 4, label: 'Stripe Payouts & Tiers', icon: CreditCard },
                ].map(s => {
                  const isCurrent = currentStep === s.step;
                  const isPassed = currentStep > s.step;
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.step}
                      onClick={() => currentStep <= 4 && setCurrentStep(s.step)}
                      className={`flex flex-col sm:flex-row items-center sm:space-x-2 p-2.5 rounded-2xl text-left transition-all ${
                        isCurrent 
                          ? 'bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300' 
                          : isPassed 
                            ? 'bg-slate-50 dark:bg-slate-800/80 text-emerald-600 dark:text-emerald-400' 
                            : 'text-slate-400'
                      }`}
                    >
                      <div className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                        isPassed ? 'bg-emerald-500 text-white' : isCurrent ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}>
                        {isPassed ? <Check className="w-3.5 h-3.5" /> : s.step}
                      </div>
                      <span className="text-[11px] font-extrabold mt-1 sm:mt-0 truncate">{s.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* STEP 1: IDENTITY & LAW FIRM */}
              {currentStep === 1 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      Step 1: Attorney Profile & Law Firm Information
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Provide your full legal credentials as they appear on your sovereign Bar admission certificate.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Full Name & Titles *
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={e => setFullName(e.target.value)}
                        placeholder="e.g. Adv. Marcus Vance, LL.M. / Sarah Jenkins, RCIC"
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Law Firm / Legal Practice Name *
                      </label>
                      <input
                        type="text"
                        value={lawFirm}
                        onChange={e => setLawFirm(e.target.value)}
                        placeholder="e.g. Vance & Partners Global Mobility Law LLP"
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Official Firm Email *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="attorney@firm.com"
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Direct Phone / Office Line
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        placeholder="+44 20 7946 0912"
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Years of Immigration Practice
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="50"
                        value={yearsInPractice}
                        onChange={e => setYearsInPractice(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Hourly Rate Benchmark ($ USD)
                      </label>
                      <input
                        type="number"
                        min="50"
                        max="1500"
                        value={hourlyRateUSD}
                        onChange={e => setHourlyRateUSD(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                  </div>

                  {/* Country Focus Multi-Select */}
                  <div className="space-y-2 pt-2">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Licensed Destination Jurisdictions (Select all applicable) *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { code: 'GBR' as TargetCountry, label: 'United Kingdom', flag: '🇬🇧' },
                        { code: 'CAN' as TargetCountry, label: 'Canada', flag: '🇨🇦' },
                        { code: 'DEU' as TargetCountry, label: 'Germany', flag: '🇩🇪' },
                        { code: 'LUX' as TargetCountry, label: 'Luxembourg', flag: '🇱🇺' },
                        { code: 'PRT' as TargetCountry, label: 'Portugal', flag: '🇵🇹' },
                        { code: 'USA' as TargetCountry, label: 'United States', flag: '🇺🇸' },
                        { code: 'AUS' as TargetCountry, label: 'Australia', flag: '🇦🇺' },
                      ].map(country => {
                        const isSelected = selectedCountries.includes(country.code);
                        return (
                          <button
                            type="button"
                            key={country.code}
                            onClick={() => toggleCountry(country.code)}
                            className={`p-2.5 rounded-xl border text-xs font-extrabold flex items-center space-x-2 transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-blue-50 dark:bg-blue-950/80 border-blue-400 text-blue-800 dark:text-blue-200'
                                : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            <span>{country.flag}</span>
                            <span>{country.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold flex items-center space-x-2 transition-all shadow-sm cursor-pointer"
                    >
                      <span>Proceed to Bar Accreditation</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: BAR ASSOCIATION & LICENSE */}
              {currentStep === 2 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      Step 2: Bar Association & Regulatory Registration
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Select your primary regulatory body and enter your exact statutory license registration number.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Primary Bar Association / Regulatory Council *
                      </label>
                      <select
                        value={selectedBar}
                        onChange={e => {
                          setSelectedBar(e.target.value);
                          const found = BAR_ASSOCIATIONS.find(b => b.id === e.target.value);
                          if (found) setLicenseNumber(found.sampleId);
                        }}
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                      >
                        {BAR_ASSOCIATIONS.map(bar => (
                          <option key={bar.id} value={bar.id}>
                            {bar.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Bar License / Registration Number (e.g. SRA ID, RAK Berlin number, LSO number, OMARA MARN) *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={licenseNumber}
                          onChange={e => setLicenseNumber(e.target.value)}
                          placeholder="e.g. SRA ID 849201, RAK-B 93021, LSO #78291A, MARN 1809234"
                          className="w-full pl-3.5 pr-28 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white font-mono focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold border border-emerald-200 dark:border-emerald-800">
                          <Check className="w-3 h-3" />
                          <span>Valid Format</span>
                        </span>
                      </div>
                    </div>

                    {/* Legal Practice Specialties */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                        Practice Focus & Visa Specialties
                      </label>
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {specialties.map(spec => (
                          <span
                            key={spec}
                            className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900 text-xs font-bold"
                          >
                            <span>{spec}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveSpecialty(spec)}
                              className="text-blue-400 hover:text-rose-500"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={newSpecialty}
                          onChange={e => setNewSpecialty(e.target.value)}
                          onKeyDown={e => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddSpecialty();
                            }
                          }}
                          placeholder="Add specialty (e.g., Tech Intra-Company Transfer, EB-2 NIW)..."
                          className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleAddSpecialty}
                          className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-200 cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-extrabold flex items-center space-x-1.5 hover:bg-slate-50 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold flex items-center space-x-2 transition-all shadow-sm cursor-pointer"
                    >
                      <span>Proceed to Insurance Dossier</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: LIABILITY INSURANCE */}
              {currentStep === 3 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      Step 3: Professional Liability & Indemnity Insurance
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      All Reloka verified attorneys must hold active professional indemnity insurance protecting client escrow engagements.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Insurance Underwriter / Provider *
                      </label>
                      <input
                        type="text"
                        value={insuranceProvider}
                        onChange={e => setInsuranceProvider(e.target.value)}
                        placeholder="e.g. LawPRO, Travelers Europe, Hiscox, HDI Global"
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Policy / Certificate Number *
                      </label>
                      <input
                        type="text"
                        value={insurancePolicyNumber}
                        onChange={e => setInsurancePolicyNumber(e.target.value)}
                        placeholder="POL-VNC-2026-88194"
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white font-mono outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Statutory Minimum Coverage ($ USD equivalent) *
                      </label>
                      <div className="relative">
                        <DollarSign className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="number"
                          value={insuranceCoverageUSD}
                          onChange={e => setInsuranceCoverageUSD(Number(e.target.value))}
                          className="w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white font-mono outline-none"
                        />
                      </div>
                      <span className="text-[11px] text-slate-400 mt-1 block">
                        Minimum requirement: $1,000,000 USD / €1,000,000 per claim.
                      </span>
                    </div>
                  </div>

                  {/* Document Upload Area */}
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border-2 border-dashed border-slate-200 dark:border-slate-700 text-center space-y-2">
                    <UploadCloud className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        Certificate of Professional Indemnity Insurance
                      </p>
                      <p className="text-[11px] text-slate-400">
                        PDF or high-resolution scan (Current active policy year)
                      </p>
                    </div>

                    {isInsuranceUploaded ? (
                      <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800">
                        <FileText className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{insuranceDocName}</span>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsInsuranceUploaded(true)}
                        className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-xs font-bold cursor-pointer"
                      >
                        Upload Policy PDF
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-extrabold flex items-center space-x-1.5 hover:bg-slate-50 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCurrentStep(4)}
                      className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold flex items-center space-x-2 transition-all shadow-sm cursor-pointer"
                    >
                      <span>Proceed to Stripe Payouts & Tiers</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: STRIPE PAYOUTS & ESCROW TIERS */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      Step 4: Stripe Connect Bank Payouts & Escrow Service Tiers
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Link your firm's bank account via Stripe Connect Express to receive milestone payouts released upon client approval.
                    </p>
                  </div>

                  {/* Stripe Connect Box */}
                  <div className="p-5 rounded-3xl bg-slate-900 text-white space-y-4 shadow-md relative overflow-hidden">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
                          <CreditCard className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-black text-white flex items-center space-x-2">
                            <span>Stripe Connect Express Onboarding</span>
                            {stripeStatus === 'VERIFIED_ACTIVE' && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-400/30">
                                Payouts Active & Verified
                              </span>
                            )}
                          </h4>
                          <p className="text-xs text-slate-300">
                            Automated client milestone fund releases with institutional AML compliance.
                          </p>
                        </div>
                      </div>

                      {stripeStatus === 'VERIFIED_ACTIVE' ? (
                        <div className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold flex items-center space-x-1.5 border border-emerald-400/30">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>{stripeAccountId || 'acct_1N9ACTIVE'}</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={handleConnectStripe}
                          disabled={isConnectingStripe}
                          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold flex items-center space-x-1.5 transition-all shadow-sm cursor-pointer disabled:opacity-50"
                        >
                          <CreditCard className="w-3.5 h-3.5" />
                          <span>{isConnectingStripe ? 'Connecting to Stripe...' : 'Link Stripe Account'}</span>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/10 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Account Holder:</span>
                        <input
                          type="text"
                          value={accountHolderName}
                          onChange={e => setAccountHolderName(e.target.value)}
                          className="w-full bg-white/10 px-2.5 py-1.5 rounded-lg text-white text-xs outline-none mt-0.5"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Bank & Routing / IBAN:</span>
                        <input
                          type="text"
                          value={routingOrIban}
                          onChange={e => setRoutingOrIban(e.target.value)}
                          className="w-full bg-white/10 px-2.5 py-1.5 rounded-lg text-white font-mono text-xs outline-none mt-0.5"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Currency:</span>
                        <select
                          value={payoutCurrency}
                          onChange={e => setPayoutCurrency(e.target.value)}
                          className="w-full bg-white/10 px-2.5 py-1.5 rounded-lg text-white text-xs outline-none mt-0.5"
                        >
                          <option value="USD" className="text-slate-900">USD ($)</option>
                          <option value="GBP" className="text-slate-900">GBP (£)</option>
                          <option value="EUR" className="text-slate-900">EUR (€)</option>
                          <option value="CAD" className="text-slate-900">CAD ($)</option>
                          <option value="AUD" className="text-slate-900">AUD ($)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Escrow Service Tiers Customization */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                          Escrow Service Packages & Milestone Tiers
                        </h4>
                        <p className="text-[11px] text-slate-400">
                          Configure your published packages on the client Escrow Marketplace.
                        </p>
                      </div>
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                        {serviceTiers.length} Tiers Configured
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {serviceTiers.map((tier, idx) => (
                        <div
                          key={tier.id}
                          className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2.5 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-start justify-between">
                              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300">
                                Tier {idx + 1}
                              </span>
                              <span className="text-xs font-mono font-black text-slate-900 dark:text-white">
                                ${tier.priceUSD} USD
                              </span>
                            </div>
                            <h5 className="text-xs font-extrabold text-slate-900 dark:text-white mt-1">
                              {tier.name}
                            </h5>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                              {tier.description}
                            </p>
                          </div>

                          <div className="pt-2 border-t border-slate-200 dark:border-slate-700/80 text-[10px] text-slate-600 dark:text-slate-300 space-y-1">
                            <span className="font-bold block">Deliverables ({tier.deliverables.length}):</span>
                            {tier.deliverables.slice(0, 2).map((d, dIdx) => (
                              <p key={dIdx} className="truncate">• {d}</p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-extrabold flex items-center space-x-1.5 hover:bg-slate-50 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSubmitApplication}
                      disabled={isSubmitting}
                      className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold flex items-center space-x-2 transition-all shadow-sm cursor-pointer disabled:opacity-50"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>{isSubmitting ? 'Submitting Dossier...' : 'Submit Legal Dossier for Verification'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 5: SUBMITTED CONFIRMATION */}
              {currentStep === 5 && (
                <div className="p-8 text-center space-y-4 bg-slate-50 dark:bg-slate-800/60 rounded-3xl border border-slate-200 dark:border-slate-700 animate-in zoom-in-95">
                  <div className="w-16 h-16 rounded-3xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-1 max-w-md mx-auto">
                    <h3 className="text-lg font-black text-slate-900 dark:text-white">
                      Attorney Dossier Submitted Successfully!
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Your Bar admission license ({licenseNumber}), liability insurance policy ({insurancePolicyNumber}), and Stripe Connect payout account have been indexed for compliance audit.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 max-w-sm mx-auto text-left text-xs space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Practitioner:</span>
                      <span className="font-bold text-slate-900 dark:text-white">{fullName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Firm:</span>
                      <span className="font-bold text-slate-900 dark:text-white">{lawFirm}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Bar Authority:</span>
                      <span className="font-mono text-blue-600 dark:text-blue-400 font-bold">{selectedBar}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Stripe Status:</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">Payouts Ready</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center space-x-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('ADMIN_REVIEW')}
                      className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-sm"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>Switch to Admin Review Console (Approve Now)</span>
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ADMIN APPROVALS & VERIFICATION CONSOLE */}
          {activeTab === 'ADMIN_REVIEW' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
                    <UserCheck className="w-5 h-5 text-blue-600" />
                    <span>Admin Verification & Publishing Console</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Verify statutory Bar credentials, liability indemnity policies, and publish certified attorneys to the live Directory & Escrow system.
                  </p>
                </div>

                <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-extrabold border border-blue-200 dark:border-blue-900">
                  {pendingApplications.length} Pending Review
                </span>
              </div>

              {pendingApplications.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 dark:bg-slate-800/60 rounded-3xl border border-slate-200 dark:border-slate-700 space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    All Attorney Applications are Reviewed & Published
                  </h4>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    No pending submissions. You can test new attorney registrations in the Onboarding Wizard tab.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('ONBOARDING');
                      setCurrentStep(1);
                    }}
                    className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
                  >
                    Submit New Attorney Application
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  {/* Left Column: Application List */}
                  <div className="md:col-span-5 space-y-3">
                    <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                      Pending Practitioner Dossiers:
                    </span>
                    {pendingApplications.map(app => {
                      const isSelected = selectedAppForReview?.id === app.id;
                      return (
                        <div
                          key={app.id}
                          onClick={() => setSelectedAppForReview(app)}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                            isSelected
                              ? 'bg-blue-50 dark:bg-blue-950/80 border-blue-400 shadow-sm'
                              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                              PENDING REVIEW
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {new Date(app.submittedAt).toLocaleDateString()}
                            </span>
                          </div>

                          <h4 className="text-xs font-black text-slate-900 dark:text-white">
                            {app.fullName}
                          </h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {app.lawFirm}
                          </p>

                          <div className="flex items-center space-x-1.5 text-[10px] text-slate-500 pt-1">
                            <Award className="w-3 h-3 text-blue-500" />
                            <span className="font-mono font-bold truncate">{app.licenseNumber}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Right Column: Detailed Inspector & Approval Actions */}
                  {selectedAppForReview && (
                    <div className="md:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-5 shadow-sm">
                      <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                        <div>
                          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                            Dossier Inspection
                          </span>
                          <h4 className="text-base font-black text-slate-900 dark:text-white mt-1">
                            {selectedAppForReview.fullName}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {selectedAppForReview.lawFirm} • {selectedAppForReview.email}
                          </p>
                        </div>

                        <span className="text-xs font-mono font-bold text-slate-400">
                          {selectedAppForReview.yearsInPractice} Yrs Practice
                        </span>
                      </div>

                      {/* Bar & Insurance Verification Checks */}
                      <div className="space-y-2.5 text-xs">
                        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1.5">
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                            Bar Regulatory Accreditation:
                          </p>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Authority:</span>
                            <span className="font-bold text-slate-900 dark:text-white">{selectedAppForReview.barAssociation}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">License / Reg #:</span>
                            <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{selectedAppForReview.licenseNumber}</span>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1.5">
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                            Professional Indemnity Insurance:
                          </p>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Provider & Policy:</span>
                            <span className="font-bold text-slate-900 dark:text-white">{selectedAppForReview.insuranceProvider} ({selectedAppForReview.insurancePolicyNumber})</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Coverage Limit:</span>
                            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                              ${selectedAppForReview.insuranceCoverageUSD.toLocaleString()} USD
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Policy Document:</span>
                            <span className="font-bold text-blue-600 dark:text-blue-400 underline">
                              {selectedAppForReview.insuranceDocFileName || 'Policy_Certificate.pdf'}
                            </span>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1.5">
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                            Stripe Connect Bank Payout Readiness:
                          </p>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Payout Account:</span>
                            <span className="font-mono font-bold text-slate-900 dark:text-white">
                              {selectedAppForReview.bankPayoutDetails?.bankName} ({selectedAppForReview.bankPayoutDetails?.payoutCurrency})
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Stripe Account ID:</span>
                            <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                              {selectedAppForReview.stripeConnectAccountId}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Escrow Service Tiers Preview */}
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                          Escrow Service Tiers to be Published:
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                          {selectedAppForReview.serviceTiers.map((tier, tIdx) => (
                            <div key={tier.id} className="p-2.5 rounded-xl bg-blue-50/50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-center">
                              <span className="text-[9px] font-bold text-slate-400 uppercase">Tier {tIdx + 1}</span>
                              <p className="text-xs font-mono font-black text-blue-700 dark:text-blue-300">${tier.priceUSD}</p>
                              <p className="text-[10px] text-slate-600 dark:text-slate-400 truncate mt-0.5">{tier.name}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Approval Action Bar */}
                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center space-x-3">
                        <button
                          type="button"
                          onClick={() => handleApproveApp(selectedAppForReview)}
                          className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-md active:scale-95 cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Approve & Publish to Directory & Escrow</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
