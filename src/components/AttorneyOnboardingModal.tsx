import React, { useState } from 'react';
import {
  Scale,
  Building2,
  ShieldCheck,
  CheckCircle2,
  X,
  Award,
  ChevronRight,
  ChevronLeft,
  Check,
  AlertCircle
} from 'lucide-react';
import {
  AttorneyApplication,
  EscrowServiceTier,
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
  { id: 'LSO', label: 'Law Society / Bar (Canada)', country: 'CAN' },
  { id: 'CICC', label: 'College of Immigration & Citizenship Consultants (Canada)', country: 'CAN' },
  { id: 'RAK', label: 'German Bar Association (Germany)', country: 'DEU' },
  { id: 'SRA', label: 'Solicitors Regulation Authority / OISC (UK)', country: 'GBR' },
  { id: 'BARREAU_LUX', label: 'Luxembourg Bar Association (Luxembourg)', country: 'LUX' },
  { id: 'NOvA', label: 'Netherlands Bar Association (Netherlands)', country: 'NLD' },
  { id: 'LSI', label: 'Law Society of Ireland (Ireland)', country: 'IRL' },
  { id: 'OA_PORTUGAL', label: 'Ordem dos Advogados (Portugal)', country: 'PRT' },
  { id: 'OMARA', label: 'Migration Agents Registration Authority (Australia)', country: 'AUS' },
  { id: 'STATE_BAR_US', label: 'US State Bar (United States)', country: 'USA' },
  { id: 'UAE_MOJ', label: 'UAE Ministry of Justice Legal Roll (UAE)', country: 'ARE' }
];

const COUNTRY_OPTIONS: { code: TargetCountry; label: string; flag: string }[] = [
  { code: 'CAN', label: 'Canada', flag: '🇨🇦' },
  { code: 'DEU', label: 'Germany', flag: '🇩🇪' },
  { code: 'GBR', label: 'United Kingdom', flag: '🇬🇧' },
  { code: 'LUX', label: 'Luxembourg', flag: '🇱🇺' },
  { code: 'NLD', label: 'Netherlands', flag: '🇳🇱' },
  { code: 'IRL', label: 'Ireland', flag: '🇮🇪' },
  { code: 'PRT', label: 'Portugal', flag: '🇵🇹' },
  { code: 'AUS', label: 'Australia', flag: '🇦🇺' },
  { code: 'USA', label: 'United States', flag: '🇺🇸' },
  { code: 'ARE', label: 'UAE', flag: '🇦🇪' }
];

const DEFAULT_SERVICE_TIERS: EscrowServiceTier[] = [
  {
    id: 'tier-1',
    name: 'Document & Route Check',
    priceUSD: 250,
    turnaroundDays: 3,
    description: 'Review your entered details and confirm which official visa route fits best.',
    deliverables: ['Written route summary', 'List of documents to gather', '30-minute video call']
  },
  {
    id: 'tier-2',
    name: 'Full Visa Application Help',
    priceUSD: 1800,
    turnaroundDays: 14,
    description: 'Help preparing forms, checking papers, and submitting your application.',
    deliverables: ['Official representative form', 'Document review', 'Submission support']
  }
];

export const AttorneyOnboardingModal: React.FC<AttorneyOnboardingModalProps> = ({
  isOpen,
  onClose,
  onApplicationSubmitted,
  onApplicationApproved,
  pendingApplications,
  currentUserEmail
}) => {
  const [activeTab, setActiveTab] = useState<'ONBOARDING' | 'PREVIEW_QUEUE'>('ONBOARDING');
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [fullName, setFullName] = useState<string>('');
  const [lawFirm, setLawFirm] = useState<string>('');
  const [email, setEmail] = useState<string>(currentUserEmail || '');
  const [phone, setPhone] = useState<string>('');
  const [yearsInPractice, setYearsInPractice] = useState<number>(5);
  const [selectedCountries, setSelectedCountries] = useState<TargetCountry[]>(['CAN', 'GBR']);
  const [selectedBar, setSelectedBar] = useState<string>('LSO');
  const [licenseNumber, setLicenseNumber] = useState<string>('');
  const [specialties, setSpecialties] = useState<string[]>(['Skilled Worker Visas']);
  const [newSpecialty, setNewSpecialty] = useState<string>('');
  const [hourlyRateUSD, setHourlyRateUSD] = useState<number>(200);

  if (!isOpen) return null;

  const toggleCountry = (country: TargetCountry) => {
    setSelectedCountries((prev) =>
      prev.includes(country)
        ? prev.length > 1
          ? prev.filter((c) => c !== country)
          : prev
        : [...prev, country]
    );
  };

  const handleAddSpecialty = () => {
    if (newSpecialty.trim() && !specialties.includes(newSpecialty.trim())) {
      setSpecialties([...specialties, newSpecialty.trim()]);
      setNewSpecialty('');
    }
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !lawFirm.trim() || !licenseNumber.trim()) return;

    setIsSubmitting(true);
    try {
      const selectedBarObj = BAR_ASSOCIATIONS.find((b) => b.id === selectedBar);
      const newApp: AttorneyApplication = {
        id: `attorney_${Date.now()}`,
        fullName: fullName.trim(),
        lawFirm: lawFirm.trim(),
        email: email.trim(),
        phone: phone.trim(),
        countryFocus: selectedCountries,
        barAssociation: selectedBarObj?.label || selectedBar,
        licenseNumber: licenseNumber.trim(),
        yearsInPractice,
        insuranceProvider: 'To be checked',
        insurancePolicyNumber: '',
        insuranceCoverageUSD: 0,
        insuranceDocFileName: '',
        insuranceDocVerified: false,
        stripeConnectAccountId: '',
        stripeConnectStatus: 'NOT_CONNECTED',
        bankPayoutDetails: {
          accountHolderName: '',
          bankName: '',
          routingOrIban: '',
          payoutCurrency: 'USD'
        },
        hourlyRateUSD,
        consultationFeeUSD: hourlyRateUSD,
        specialties,
        serviceTiers: DEFAULT_SERVICE_TIERS,
        status: 'PENDING_REVIEW',
        submittedAt: new Date().toISOString()
      };

      onApplicationSubmitted(newApp);
      setSuccessMessage('Saved to your local preview list. Live lawyer checks are coming soon.');
      setCurrentStep(3);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden relative">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white border-b border-slate-800 flex items-start justify-between gap-3 shrink-0">
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-200 text-xs font-bold">
              <Scale className="w-3.5 h-3.5" />
              <span>Preview Only — Coming soon</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Immigration Lawyer Sign-Up
            </h2>
            <p className="text-sm text-slate-300">
              Licensed immigration lawyers will soon be able to apply to join the Reloka directory.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lawyer sign-up window"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('ONBOARDING')}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold flex items-center space-x-2 cursor-pointer ${
                activeTab === 'ONBOARDING'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>Lawyer Form</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('PREVIEW_QUEUE')}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold flex items-center space-x-2 cursor-pointer ${
                activeTab === 'PREVIEW_QUEUE'
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Saved Drafts ({pendingApplications.length})</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5">
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-sm text-amber-900 dark:text-amber-200 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p>
              <strong>Coming soon:</strong> Public lawyer verification and payments are not active yet. Anything saved here stays only in your browser for preview.
            </p>
          </div>

          {successMessage && (
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-2 text-sm text-emerald-800 dark:text-emerald-200">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMessage}</span>
              </div>
              <button
                type="button"
                onClick={() => setSuccessMessage(null)}
                className="min-h-[44px] px-3 font-bold underline cursor-pointer"
              >
                Hide
              </button>
            </div>
          )}

          {activeTab === 'ONBOARDING' ? (
            <form onSubmit={handleSubmitApplication} className="space-y-6">
              {currentStep === 1 && (
                <div className="space-y-5">
                  <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center space-x-2">
                    <Building2 className="w-5 h-5 text-blue-600" />
                    <span>Step 1 of 2: Your Name & Practice</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Sarah Jenkins, RCIC"
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Law Firm Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={lawFirm}
                        onChange={(e) => setLawFirm(e.target.value)}
                        placeholder="Your firm or practice name"
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="lawyer@firm.com"
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+44 20 ..."
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Years of Practice
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="60"
                        value={yearsInPractice}
                        onChange={(e) => setYearsInPractice(Number(e.target.value))}
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Typical Hourly Fee (USD)
                      </label>
                      <input
                        type="number"
                        min="50"
                        max="1500"
                        value={hourlyRateUSD}
                        onChange={(e) => setHourlyRateUSD(Number(e.target.value))}
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                      Countries You Cover (All 10 Reloka Destinations) *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                      {COUNTRY_OPTIONS.map((country) => {
                        const isSelected = selectedCountries.includes(country.code);
                        return (
                          <button
                            type="button"
                            key={country.code}
                            onClick={() => toggleCountry(country.code)}
                            className={`min-h-[44px] p-2.5 rounded-xl border text-sm font-bold flex items-center space-x-2 cursor-pointer ${
                              isSelected
                                ? 'bg-blue-50 dark:bg-blue-950/80 border-blue-500 text-blue-800 dark:text-blue-200'
                                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            <span>{country.flag}</span>
                            <span className="truncate">{country.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="min-h-[44px] px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold flex items-center space-x-2 cursor-pointer"
                    >
                      <span>Next: License Details</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-5">
                  <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center space-x-2">
                    <ShieldCheck className="w-5 h-5 text-blue-600" />
                    <span>Step 2 of 2: Bar License & Visa Focus</span>
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Official Bar / Regulator *
                      </label>
                      <select
                        value={selectedBar}
                        onChange={(e) => setSelectedBar(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white"
                      >
                        {BAR_ASSOCIATIONS.map((bar) => (
                          <option key={bar.id} value={bar.id}>
                            {bar.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                        License or Registration Number *
                      </label>
                      <input
                        type="text"
                        required
                        value={licenseNumber}
                        onChange={(e) => setLicenseNumber(e.target.value)}
                        placeholder="Enter your official license number"
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                        Visa Types You Handle
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {specialties.map((spec) => (
                          <span
                            key={spec}
                            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900 text-sm font-bold"
                          >
                            <span>{spec}</span>
                            <button
                              type="button"
                              onClick={() => setSpecialties(specialties.filter((s) => s !== spec))}
                              className="text-blue-500 hover:text-rose-500 cursor-pointer"
                            >
                              ✕
                            </button>
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={newSpecialty}
                          onChange={(e) => setNewSpecialty(e.target.value)}
                          placeholder="Add visa type (e.g. Canada Express Entry)"
                          className="flex-1 min-h-[44px] px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white"
                        />
                        <button
                          type="button"
                          onClick={handleAddSpecialty}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-bold border border-slate-200 dark:border-slate-700 cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-bold flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="min-h-[44px] px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>{isSubmitting ? 'Saving...' : 'Save Lawyer Draft (Preview)'}</span>
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="p-6 text-center space-y-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    Draft Saved in Preview
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                    Your details ({fullName} • {lawFirm}) are saved locally for preview. Public listing approval is coming soon.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab('PREVIEW_QUEUE')}
                      className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold cursor-pointer"
                    >
                      View Saved Drafts
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-bold cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </form>
          ) : (
            <div className="space-y-4">
              {pendingApplications.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                  <p className="text-sm text-slate-600 dark:text-slate-400">No saved lawyer drafts yet.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('ONBOARDING');
                      setCurrentStep(1);
                    }}
                    className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold cursor-pointer"
                  >
                    Fill Out Lawyer Form
                  </button>
                </div>
              ) : (
                pendingApplications.map((app) => (
                  <div
                    key={app.id}
                    className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">{app.fullName}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {app.lawFirm} • {app.licenseNumber}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onApplicationApproved(app)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold flex items-center justify-center space-x-1.5 cursor-pointer"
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
      </div>
    </div>
  );
};
