import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Sparkles, Check, DollarSign, BookOpen, Award, Globe, User } from 'lucide-react';
import { RelocationProfile, TargetCountry } from '../types';
import { ORIGIN_COUNTRIES, getOriginCountry, convertLocalToUSD } from '../data/originCountries';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: RelocationProfile;
  onSaveProfile: (updated: RelocationProfile) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onSaveProfile
}) => {
  const [formData, setFormData] = useState<RelocationProfile>(userProfile);

  useEffect(() => {
    if (isOpen) {
      setFormData(userProfile);
    }
  }, [isOpen, userProfile]);

  // When origin country changes, intelligently update default currency and local PoF if needed
  const handleOriginChange = (countryCode: string) => {
    const origin = getOriginCountry(countryCode);
    setFormData(prev => ({
      ...prev,
      nationality: origin.code,
      localCurrency: origin.currency,
      proofOfFundsLocal: prev.localCurrency !== origin.currency ? origin.defaultPoFLocal : prev.proofOfFundsLocal,
      proofOfFundsUSD: prev.localCurrency !== origin.currency ? origin.defaultPoFUSD : convertLocalToUSD(prev.proofOfFundsLocal, origin.currency)
    }));
  };

  const handleCurrencyChange = (currencyCode: string) => {
    const origin = getOriginCountry(currencyCode);
    setFormData(prev => ({
      ...prev,
      localCurrency: origin.currency,
      proofOfFundsUSD: convertLocalToUSD(prev.proofOfFundsLocal, origin.currency)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Auto-calculate exact USD equivalent based on local currency
    const usd = convertLocalToUSD(formData.proofOfFundsLocal, formData.localCurrency);

    const updated = {
      ...formData,
      proofOfFundsUSD: usd,
      updatedAt: new Date().toISOString()
    };

    onSaveProfile(updated);
    onClose();
  };

  const handleCountryToggle = (code: TargetCountry) => {
    const exists = formData.targetCountries.includes(code);
    if (exists) {
      setFormData({
        ...formData,
        targetCountries: formData.targetCountries.filter(c => c !== code)
      });
    } else {
      setFormData({
        ...formData,
        targetCountries: [...formData.targetCountries, code]
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div 
            className="relative w-full max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl text-slate-800 dark:text-slate-100 p-6 sm:p-8 my-8"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Relocation Profile & Feasibility Setup</h2>
              <p className="text-xs text-slate-500 font-medium">Update parameters to trigger real-time AI pathway re-scoring</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-medium focus:outline-none focus:border-blue-600 shadow-2xs"
                />
              </div>
            </div>

            {/* Nationality ISO */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Home Country / Origin Passport
              </label>
              <select
                value={formData.nationality}
                onChange={e => handleOriginChange(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:border-blue-600 shadow-2xs"
              >
                {ORIGIN_COUNTRIES.map(c => (
                  <option key={c.code} value={c.code} className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">
                    {c.flagEmoji} {c.name} ({c.currency})
                  </option>
                ))}
              </select>
            </div>

            {/* Age */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Age
              </label>
              <input
                type="number"
                min={18}
                max={75}
                value={formData.age}
                onChange={e => setFormData({ ...formData, age: Number(e.target.value) })}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-medium focus:outline-none focus:border-blue-600 shadow-2xs"
              />
            </div>

            {/* Highest Education */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Highest Education
              </label>
              <select
                value={formData.highestEducation}
                onChange={e => setFormData({ ...formData, highestEducation: e.target.value as any })}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-medium focus:outline-none focus:border-blue-600 shadow-2xs"
              >
                <option value="PHD">Doctorate (PhD)</option>
                <option value="MASTERS">Master's Degree / Post-Grad</option>
                <option value="BACHELORS">Bachelor's Degree (3-4 Year)</option>
                <option value="DIPLOMA">Associate Degree / Diploma</option>
                <option value="HIGH_SCHOOL">High School Diploma</option>
              </select>
            </div>

            {/* Field of Study */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Field of Study
              </label>
              <div className="relative">
                <BookOpen className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={formData.fieldOfStudy}
                  onChange={e => setFormData({ ...formData, fieldOfStudy: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-medium focus:outline-none focus:border-blue-600 shadow-2xs"
                  placeholder="e.g. Computer Science"
                />
              </div>
            </div>

            {/* Years Experience */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Work Experience (Years)
              </label>
              <input
                type="number"
                min={0}
                max={30}
                value={formData.yearsExperience}
                onChange={e => setFormData({ ...formData, yearsExperience: Number(e.target.value) })}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-medium focus:outline-none focus:border-blue-600 shadow-2xs"
              />
            </div>

            {/* NOC / Occupation */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Occupation / NOC Title
              </label>
              <input
                type="text"
                value={formData.nocIscoCode}
                onChange={e => setFormData({ ...formData, nocIscoCode: e.target.value })}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-medium focus:outline-none focus:border-blue-600 shadow-2xs"
                placeholder="e.g. NOC 21231 - Software Engineers and Designers"
              />
            </div>

            {/* Proof of Funds */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Proof of Funds ({formData.localCurrency})
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="number"
                  value={formData.proofOfFundsLocal}
                  onChange={e => setFormData({ ...formData, proofOfFundsLocal: Number(e.target.value) })}
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-mono font-medium focus:outline-none focus:border-blue-600 shadow-2xs"
                />
              </div>
            </div>

            {/* Local Currency */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Local Account Currency
              </label>
              <select
                value={formData.localCurrency}
                onChange={e => handleCurrencyChange(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:border-blue-600 shadow-2xs"
              >
                {ORIGIN_COUNTRIES.map(c => (
                  <option key={c.code} value={c.currency} className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">
                    {c.flagEmoji} {c.currency} - {c.currencyName} ({c.currencySymbol})
                  </option>
                ))}
              </select>
            </div>

            {/* IELTS / Language Score */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                IELTS Overall Score (0 - 9.0)
              </label>
              <div className="relative">
                <Award className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="number"
                  step="0.5"
                  min={0}
                  max={9}
                  value={formData.languageProficiency.overall}
                  onChange={e => setFormData({
                    ...formData,
                    languageProficiency: {
                      ...formData.languageProficiency,
                      overall: Number(e.target.value)
                    }
                  })}
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 font-medium focus:outline-none focus:border-blue-600 shadow-2xs"
                />
              </div>
            </div>

            {/* Job offer toggle */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Valid Job Offer in Target Country?
              </label>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, hasJobOffer: !formData.hasJobOffer })}
                className={`w-full py-2.5 px-3 rounded-2xl border text-xs font-bold transition-all shadow-2xs ${
                  formData.hasJobOffer
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-slate-50 text-slate-500 border-slate-200'
                }`}
              >
                {formData.hasJobOffer ? '✓ Yes - Valid Employer Sponsorship' : '✕ No Job Offer Yet'}
              </button>
            </div>
          </div>

          {/* Target Countries Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Preferred Target Destinations
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { code: 'CAN', label: '🇨🇦 Canada' },
                { code: 'DEU', label: '🇩🇪 Germany' },
                { code: 'GBR', label: '🇬🇧 United Kingdom' },
                { code: 'LUX', label: '🇱🇺 Luxembourg' },
                { code: 'PRT', label: '🇵🇹 Portugal' },
                { code: 'USA', label: '🇺🇸 United States' },
                { code: 'AUS', label: '🇦🇺 Australia' },
                { code: 'NLD', label: '🇳🇱 Netherlands' },
                { code: 'IRL', label: '🇮🇪 Ireland' },
                { code: 'ARE', label: '🇦🇪 UAE' }
              ].map(c => {
                const selected = formData.targetCountries.includes(c.code as TargetCountry);
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => handleCountryToggle(c.code as TargetCountry)}
                    className={`py-2 px-3 rounded-2xl border text-xs font-bold flex items-center justify-between transition-all ${
                      selected
                        ? 'bg-blue-50 text-blue-800 border-blue-200'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span>{c.label}</span>
                    {selected && <Check className="w-3.5 h-3.5 text-blue-600" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer Submit */}
          <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl text-xs font-extrabold text-white bg-blue-600 hover:bg-blue-700 uppercase tracking-wider shadow-sm transition-all flex items-center space-x-2 active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-emerald-300" />
              <span>Save & Re-calculate Feasibility</span>
            </button>
          </div>
        </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
