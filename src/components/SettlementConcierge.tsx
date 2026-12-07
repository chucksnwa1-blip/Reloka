import React, { useState, useEffect } from 'react';
import {
  Home,
  Landmark,
  Receipt,
  Users,
  CheckSquare,
  Square,
  ExternalLink,
  MapPin,
  HeartHandshake,
  AlertCircle,
  Info
} from 'lucide-react';
import { SettlementGuideItem } from '../types';
import { useAuth } from '../AuthContext';
import {
  saveSettlementChecklistToFirestore,
  getSettlementChecklistFromFirestore
} from '../firestoreService';
import { STANDARD_DISCLAIMER } from '../utils/immigrationRulesEngine';

interface SettlementConciergeProps {
  guides: SettlementGuideItem[];
  selectedCountryFilter: string;
}

export const SettlementConcierge: React.FC<SettlementConciergeProps> = ({
  guides,
  selectedCountryFilter
}) => {
  const { user } = useAuth();

  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('reloka_settlement_checklist');
        if (stored) return JSON.parse(stored);
      } catch {}
    }
    return {};
  });

  useEffect(() => {
    if (!user) return;
    async function loadCloudChecklist() {
      try {
        const cloudChecklist = await getSettlementChecklistFromFirestore(user!.uid);
        if (cloudChecklist && Object.keys(cloudChecklist).length > 0) {
          setCompletedItems(cloudChecklist);
        }
      } catch {}
    }
    loadCloudChecklist();
  }, [user]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('reloka_settlement_checklist', JSON.stringify(completedItems));
      } catch {}
    }
    if (user) {
      saveSettlementChecklistToFirestore(user.uid, completedItems).catch(() => {});
    }
  }, [completedItems, user]);

  const toggleCheck = (itemId: string, checkIndex: number) => {
    const key = `${itemId}_${checkIndex}`;
    setCompletedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6 py-4 sm:py-6">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
              <Home className="w-4 h-4" />
              <span>Arrival Checklists</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              First Steps After You Land
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Practical arrival checklists for opening a bank account, finding housing, registering for tax and health care, and settling in. Your checked boxes save automatically on this device (and in your account if signed in).
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-sm">
            <p className="font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
              <MapPin className="w-4 h-4 text-blue-600" />
              <span>
                Filter: {selectedCountryFilter === 'ALL' ? 'All 10 Countries' : selectedCountryFilter}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Checklist Guide Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guides.map((item) => {
          const getIcon = () => {
            if (item.category === 'BANKING') return Landmark;
            if (item.category === 'HOUSING') return Home;
            if (item.category === 'TAX_LEGAL') return Receipt;
            return Users;
          };
          const Icon = getIcon();

          return (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-xs text-blue-700 dark:text-blue-400 font-bold">{item.providerOrStep}</p>
                  </div>
                </div>

                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {item.estimatedTime}
                </span>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/80 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700">
                {item.description}
              </p>

              {/* Checklist */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Action Steps (Checked off by you)
                </p>
                {item.checklist.map((step, idx) => {
                  const isChecked = !!completedItems[`${item.id}_${idx}`];
                  return (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => toggleCheck(item.id, idx)}
                      className={`w-full min-h-[44px] text-left p-3 rounded-2xl text-sm flex items-start space-x-3 transition-all border font-medium cursor-pointer ${
                        isChecked
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 line-through'
                          : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span>{step}</span>
                    </button>
                  );
                })}
              </div>

              {/* Official Links */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-slate-500 text-xs font-medium">Helpful links:</span>
                <div className="flex flex-wrap items-center gap-3">
                  {item.partnerLinks.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-[44px] text-blue-600 dark:text-blue-400 hover:underline font-bold flex items-center space-x-1"
                    >
                      <span>{link.name}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mentor Matching Coming Soon Notice */}
      <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-bold text-slate-900 dark:text-white text-base">
                Local Mentor Matching
              </h4>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200 text-xs font-bold">
                Coming soon
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              We are building a way to connect safely with real newcomers who have already settled in your destination city. This feature is not open yet.
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-1.5 text-xs text-slate-500 shrink-0">
          <Info className="w-4 h-4" />
          <span>No fake profiles shown</span>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start space-x-2.5 text-sm text-slate-700 dark:text-slate-300">
        <AlertCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <p className="leading-relaxed">{STANDARD_DISCLAIMER}</p>
      </div>
    </div>
  );
};
