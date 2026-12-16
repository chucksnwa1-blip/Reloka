import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Check, DollarSign, Award, User, ArrowLeft, ArrowRight, ListChecks } from 'lucide-react';
import { RelocationProfile, TargetCountry } from '../types';
import { ORIGIN_COUNTRIES, PRIMARY_ORIGIN_CODES, getOriginCountry, convertLocalToUSD } from '../data/originCountries';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: RelocationProfile;
  onSaveProfile: (updated: RelocationProfile) => void;
}

const TARGET_COUNTRY_OPTIONS: Array<{ code: TargetCountry; label: string }> = [
  { code: 'CAN', label: '🇨🇦 Canada' },
  { code: 'DEU', label: '🇩🇪 Germany' },
  { code: 'GBR', label: '🇬🇧 United Kingdom' },
  { code: 'LUX', label: '🇱🇺 Luxembourg' },
  { code: 'NLD', label: '🇳🇱 Netherlands' },
  { code: 'IRL', label: '🇮🇪 Ireland' },
  { code: 'PRT', label: '🇵🇹 Portugal' },
  { code: 'AUS', label: '🇦🇺 Australia' },
  { code: 'USA', label: '🇺🇸 United States' },
  { code: 'ARE', label: '🇦🇪 UAE' }
];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onSaveProfile
}) => {
  const [formData, setFormData] = useState<RelocationProfile>(userProfile);
  const [stepByStep, setStepByStep] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);

  useEffect(() => {
    if (isOpen) {
      setFormData(userProfile);
      setCurrentStep(0);
      if (typeof window !== 'undefined' && window.innerWidth < 640) {
        setStepByStep(true);
      } else {
        setStepByStep(false);
      }
    }
  }, [isOpen, userProfile]);

  const handleOriginChange = (countryCode: string) => {
    if (!countryCode) {
      setFormData((prev) => ({ ...prev, nationality: '' }));
      return;
    }
    const origin = getOriginCountry(countryCode);
    setFormData((prev) => ({
      ...prev,
      nationality: origin.code,
      localCurrency: origin.currency,
      proofOfFundsLocal:
        prev.localCurrency !== origin.currency
          ? origin.defaultPoFLocal
          : prev.proofOfFundsLocal,
      proofOfFundsUSD:
        prev.localCurrency !== origin.currency
          ? origin.defaultPoFUSD
          : convertLocalToUSD(prev.proofOfFundsLocal || 0, origin.currency)
    }));
  };

  const handleCurrencyChange = (currencyCode: string) => {
    const origin = getOriginCountry(currencyCode);
    setFormData((prev) => ({
      ...prev,
      localCurrency: origin.currency,
      proofOfFundsUSD: convertLocalToUSD(prev.proofOfFundsLocal || 0, origin.currency)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const localAmount = formData.proofOfFundsLocal;
    const usd =
      localAmount !== undefined && !Number.isNaN(localAmount)
        ? convertLocalToUSD(localAmount, formData.localCurrency || 'USD')
        : 0;

    const updated: RelocationProfile = {
      ...formData,
      proofOfFundsUSD: usd,
      updatedAt: new Date().toISOString()
    };

    onSaveProfile(updated);
    onClose();
  };

  const handleCountryToggle = (code: TargetCountry) => {
    const exists = formData.targetCountries.includes(code);
    setFormData((prev) => ({
      ...prev,
      targetCountries: exists
        ? prev.targetCountries.filter((c) => c !== code)
        : [...prev.targetCountries, code]
    }));
  };

  const steps = [
    {
      title: 'Where are you from?',
      content: (
        <div className="space-y-4">
          <div className="space-y-2.5">
            <label htmlFor="profile-nationality" className="block text-base font-bold text-slate-800 dark:text-slate-200">
              Where are you from? *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PRIMARY_ORIGIN_CODES.map((code) => {
                const oc = getOriginCountry(code);
                const selected = formData.nationality === oc.code;
                return (
                  <button
                    key={oc.code}
                    type="button"
                    onClick={() => handleOriginChange(oc.code)}
                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-sm font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[#0f3d5e] text-white border-[#0f3d5e]'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    <span>{oc.flagEmoji}</span>
                    <span className="truncate">{oc.name}</span>
                  </button>
                );
              })}
            </div>
            <select
              id="profile-nationality"
              value={formData.nationality || ''}
              onChange={(e) => handleOriginChange(e.target.value)}
              className="w-full min-h-[48px] px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">Or pick another country from the full list</option>
              {ORIGIN_COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flagEmoji} {c.name} ({c.currency})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="profile-name" className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1.5">
              Your name (optional)
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
              <input
                id="profile-name"
                type="text"
                value={formData.fullName || ''}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="e.g. Amina Abubakar"
                className="w-full min-h-[48px] pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Age & Schooling',
      content: (
        <div className="space-y-4">
          <div>
            <label htmlFor="profile-age" className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1.5">
              Your age *
            </label>
            <input
              id="profile-age"
              type="number"
              inputMode="numeric"
              min={16}
              max={85}
              value={formData.age ?? ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  age: e.target.value === '' ? undefined : Number(e.target.value)
                })
              }
              placeholder="e.g. 28"
              className="w-full min-h-[48px] px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label htmlFor="profile-edu" className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1.5">
              Highest education completed *
            </label>
            <select
              id="profile-edu"
              value={formData.highestEducation || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  highestEducation: (e.target.value || undefined) as RelocationProfile['highestEducation']
                })
              }
              className="w-full min-h-[48px] px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">Select education level</option>
              <option value="PHD">Doctorate (PhD)</option>
              <option value="MASTERS">Master’s Degree</option>
              <option value="BACHELORS">Bachelor’s Degree (3-4 Years)</option>
              <option value="DIPLOMA">College Diploma / Associate Degree</option>
              <option value="HIGH_SCHOOL">High School / Secondary</option>
            </select>
          </div>
        </div>
      )
    },
    {
      title: 'Work & English',
      content: (
        <div className="space-y-4">
          <div>
            <label htmlFor="profile-exp" className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1.5">
              Years of full-time skilled work *
            </label>
            <input
              id="profile-exp"
              type="number"
              inputMode="numeric"
              min={0}
              max={40}
              value={formData.yearsExperience ?? ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  yearsExperience: e.target.value === '' ? undefined : Number(e.target.value)
                })
              }
              placeholder="e.g. 4"
              className="w-full min-h-[48px] px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label htmlFor="profile-lang" className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1.5">
              English test score (IELTS overall 1.0 - 9.0) *
            </label>
            <div className="relative">
              <Award className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
              <input
                id="profile-lang"
                type="number"
                inputMode="decimal"
                step="0.5"
                min={0}
                max={9}
                value={formData.languageProficiency?.overall ?? ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    languageProficiency: {
                      ...formData.languageProficiency,
                      overall: e.target.value === '' ? undefined : Number(e.target.value)
                    }
                  })
                }
                placeholder="e.g. 7.5"
                className="w-full min-h-[48px] pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Money & Job Offer',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="profile-currency" className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                Your currency
              </label>
              <select
                id="profile-currency"
                value={formData.localCurrency || 'NGN'}
                onChange={(e) => handleCurrencyChange(e.target.value)}
                className="w-full min-h-[48px] px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {ORIGIN_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.currency}>
                    {c.flagEmoji} {c.currency} ({c.currencySymbol})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="profile-funds" className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                Money available ({formData.localCurrency || 'NGN'}) *
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
                <input
                  id="profile-funds"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={formData.proofOfFundsLocal ?? ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      proofOfFundsLocal: e.target.value === '' ? undefined : Number(e.target.value)
                    })
                  }
                  placeholder="e.g. 25000000"
                  className="w-full min-h-[48px] pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-base text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>
          </div>

          <div>
            <span className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-2">
              Do you already have a written job offer abroad? *
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, hasJobOffer: true })}
                className={`min-h-[48px] px-4 py-3 rounded-xl border text-base font-bold cursor-pointer transition-colors ${
                  formData.hasJobOffer === true
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border-emerald-400'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                }`}
              >
                Yes, I have one
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, hasJobOffer: false, jobOfferWageTier: 'UNCONFIRMED' })}
                className={`min-h-[48px] px-4 py-3 rounded-xl border text-base font-bold cursor-pointer transition-colors ${
                  formData.hasJobOffer === false
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-200 border-blue-400'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                }`}
              >
                No job offer yet
              </button>
            </div>

            {formData.hasJobOffer && (
              <div className="mt-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1.5">
                <label htmlFor="profile-wage-tier" className="block text-sm font-bold text-slate-800 dark:text-slate-200">
                  If this is a Canadian job offer, does the pay meet IRCC wage tiers? (Optional)
                </label>
                <select
                  id="profile-wage-tier"
                  value={formData.jobOfferWageTier || 'UNCONFIRMED'}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      jobOfferWageTier: e.target.value as RelocationProfile['jobOfferWageTier']
                    })
                  }
                  className="w-full min-h-[44px] px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl text-base text-slate-900 dark:text-white"
                >
                  <option value="UNCONFIRMED">Not confirmed yet (0 job offer CRS points)</option>
                  <option value="BELOW_1_3X">Below 1.3x median wage (0 pts)</option>
                  <option value="TIER_1_3X">At least 1.3x median wage (50 pts)</option>
                  <option value="TIER_1_5X">At least 1.5x median wage (70 pts)</option>
                  <option value="TIER_2X">At least 2.0x median wage (100 pts)</option>
                </select>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  From 3 November 2026, LMIA gives 0 extra points; only confirmed wage tiers add CRS points.
                </p>
              </div>
            )}
          </div>
        </div>
      )
    },
    {
      title: 'Countries you want to compare',
      content: (
        <div>
          <span className="block text-base font-bold text-slate-800 dark:text-slate-200 mb-2">
            Pick the countries you are interested in
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {TARGET_COUNTRY_OPTIONS.map((c) => {
              const selected = formData.targetCountries.includes(c.code);
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => handleCountryToggle(c.code)}
                  className={`min-h-[44px] py-2.5 px-3 rounded-xl border text-sm font-bold flex items-center justify-between cursor-pointer transition-colors ${
                    selected
                      ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-200 border-blue-400'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  <span>{c.label}</span>
                  {selected && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl text-slate-800 dark:text-slate-100 p-5 sm:p-7 my-4 max-h-[92vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
          >
            {/* Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  Your Details
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1">
                  Every match on Reloka comes directly from what you enter here.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-500 hover:text-slate-800 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step-by-Step vs All Fields Toggle */}
            <div className="flex items-center justify-between pt-4 pb-2">
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                {stepByStep ? `Question ${currentStep + 1} of ${steps.length}: ${steps[currentStep].title}` : 'All questions'}
              </span>
              <button
                type="button"
                onClick={() => setStepByStep(!stepByStep)}
                className="min-h-[44px] px-3 py-1.5 rounded-xl text-sm font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ListChecks className="w-4 h-4" />
                <span>{stepByStep ? 'Show all fields' : 'One by one'}</span>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-3 space-y-6">
              {stepByStep ? (
                <div className="py-2">{steps[currentStep].content}</div>
              ) : (
                <div className="space-y-6">
                  {steps.map((s, idx) => (
                    <div key={idx} className="pb-5 border-b border-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0">
                      {s.content}
                    </div>
                  ))}
                </div>
              )}

              {/* Footer Actions */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                {stepByStep && currentStep > 0 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep((s) => s - 1)}
                    className="min-h-[48px] px-4 py-2.5 rounded-xl text-base font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[48px] px-4 py-2.5 rounded-xl text-base font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 cursor-pointer"
                  >
                    Cancel
                  </button>
                )}

                {stepByStep && currentStep < steps.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep((s) => s + 1)}
                    className="min-h-[48px] px-6 py-2.5 rounded-xl text-base font-bold text-white bg-blue-600 hover:bg-blue-700 inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="min-h-[48px] px-6 py-2.5 rounded-xl text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm cursor-pointer"
                  >
                    Save & Check My Options
                  </button>
                )}
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
