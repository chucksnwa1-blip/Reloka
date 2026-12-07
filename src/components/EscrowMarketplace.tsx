import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle,
  RefreshCw,
  Plus,
  Check,
  Scale,
  Info,
  AlertCircle
} from 'lucide-react';
import { EscrowContract, ImmigrationExpert } from '../types';
import { STANDARD_DISCLAIMER } from '../utils/immigrationRulesEngine';

interface EscrowMarketplaceProps {
  contracts: EscrowContract[];
  onUpdateContract: (updated: EscrowContract) => void;
  selectedExpertToBook: ImmigrationExpert | null;
  onClearSelectedExpert: () => void;
  onAddNewContract: (contract: EscrowContract) => void;
  onOpenAttorneyPortal?: () => void;
}

export const EscrowMarketplace: React.FC<EscrowMarketplaceProps> = ({
  contracts,
  onUpdateContract,
  selectedExpertToBook,
  onClearSelectedExpert,
  onAddNewContract,
  onOpenAttorneyPortal
}) => {
  const [activeContractId, setActiveContractId] = useState<string>(contracts[0]?.id || '');
  const [executingAction, setExecutingAction] = useState<string | null>(null);

  const activeContract = contracts.find((c) => c.id === activeContractId) || contracts[0];

  const handleMilestoneAction = async (
    milestoneId: string,
    actionType: 'APPROVE' | 'FUND' | 'DISPUTE'
  ) => {
    if (!activeContract) return;
    setExecutingAction(`${milestoneId}_${actionType}`);
    try {
      const updatedMilestones = activeContract.milestones.map((ms) => {
        if (ms.id === milestoneId) {
          let newStatus = ms.status;
          if (actionType === 'APPROVE') newStatus = 'APPROVED';
          if (actionType === 'FUND') newStatus = 'FUNDED';
          if (actionType === 'DISPUTE') newStatus = 'DISPUTED';
          return { ...ms, status: newStatus as any };
        }
        return ms;
      });

      const releasedSum = updatedMilestones
        .filter((m) => m.status === 'APPROVED')
        .reduce((sum, m) => sum + m.amountUSD, 0);

      onUpdateContract({
        ...activeContract,
        releasedAmountUSD: releasedSum,
        milestones: updatedMilestones,
        status: releasedSum >= activeContract.totalAmountUSD ? 'COMPLETED' : 'IN_PROGRESS'
      });
    } finally {
      setExecutingAction(null);
    }
  };

  const handleCreateSampleDraft = () => {
    if (!selectedExpertToBook) return;
    const newContract: EscrowContract = {
      id: `draft_${Date.now()}`,
      expertId: selectedExpertToBook.id,
      expertName: selectedExpertToBook.name,
      expertTitle: selectedExpertToBook.title,
      clientName: 'Your Profile',
      serviceTitle: `${selectedExpertToBook.name} - Sample Plan`,
      totalAmountUSD: selectedExpertToBook.consultationFeeUSD + 350,
      fundedAmountUSD: 0,
      releasedAmountUSD: 0,
      status: 'DRAFT',
      createdAt: new Date().toISOString().split('T')[0],
      milestones: [
        {
          id: `ms_${Date.now()}_1`,
          title: 'Step 1: Document Check',
          description: 'Review passport, degree report, and savings statements.',
          amountUSD: selectedExpertToBook.consultationFeeUSD,
          status: 'PENDING',
          dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]
        },
        {
          id: `ms_${Date.now()}_2`,
          title: 'Step 2: Application Review',
          description: 'Review final forms before you apply on the government website.',
          amountUSD: 350,
          status: 'PENDING',
          dueDate: new Date(Date.now() + 21 * 86400000).toISOString().split('T')[0]
        }
      ]
    };
    onAddNewContract(newContract);
    setActiveContractId(newContract.id);
    onClearSelectedExpert();
  };

  return (
    <div className="space-y-6 py-4 sm:py-6">
      {/* Coming Soon Preview Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-start space-x-3 text-sm text-amber-900 dark:text-amber-200">
        <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">Coming Soon (Preview Only)</p>
          <p className="mt-0.5 leading-relaxed">
            Online legal booking and protected step-by-step payments are not live yet. Reloka does not hold money or verify lawyers today. Always check an immigration representative’s official license on their government regulator’s website before paying anyone.
          </p>
        </div>
      </div>

      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Coming Soon</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Step-by-Step Legal Help (Preview)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              When this feature launches, you will be able to plan legal help in clear steps instead of paying everything upfront.
            </p>
          </div>

          {onOpenAttorneyPortal && (
            <button
              type="button"
              onClick={onOpenAttorneyPortal}
              className="min-h-[44px] px-4 py-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200 font-bold text-sm flex items-center space-x-2 cursor-pointer self-start md:self-center"
            >
              <Scale className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Lawyer Sign-Up (Preview)</span>
            </button>
          )}
        </div>
      </div>

      {selectedExpertToBook && (
        <div className="bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 rounded-3xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              Preview Plan with {selectedExpertToBook.name}
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {selectedExpertToBook.title} • Booking is coming soon
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onClearSelectedExpert}
              className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCreateSampleDraft}
              className="min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 flex items-center space-x-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Save Sample Draft</span>
            </button>
          </div>
        </div>
      )}

      {activeContract ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Sample Plans (No real money held)
            </h3>
            {contracts.map((c) => {
              const selected = c.id === activeContract.id;
              return (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => setActiveContractId(c.id)}
                  className={`w-full text-left cursor-pointer p-4 rounded-2xl border transition-all ${
                    selected
                      ? 'bg-blue-50/50 dark:bg-blue-950/40 border-blue-600 ring-1 ring-blue-600'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">{c.serviceTitle}</h4>
                  <p className="text-xs text-slate-500 mt-1">{c.expertName}</p>
                  <p className="text-xs font-bold text-blue-700 dark:text-blue-400 mt-2">
                    Sample Estimate: ${c.totalAmountUSD} USD (Preview only)
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 space-y-5 shadow-sm">
            <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {activeContract.serviceTitle}
              </h3>
              <p className="text-sm text-slate-500 mt-0.5">
                {activeContract.expertName} • Preview steps only (coming soon)
              </p>
            </div>

            <div className="space-y-4">
              {activeContract.milestones.map((ms, idx) => {
                const isApproved = ms.status === 'APPROVED';
                return (
                  <div
                    key={ms.id}
                    className="bg-slate-50 dark:bg-slate-800/80 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center space-x-3">
                        <span
                          className={`w-7 h-7 rounded-full font-bold text-xs flex items-center justify-center shrink-0 ${
                            isApproved
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {isApproved ? <Check className="w-4 h-4" /> : idx + 1}
                        </span>
                        <div>
                          <h5 className="font-bold text-slate-900 dark:text-white text-sm">{ms.title}</h5>
                          <p className="text-xs text-slate-500">Target: {ms.dueDate}</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        ${ms.amountUSD} USD (Sample)
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {ms.description}
                    </p>

                    {ms.status === 'FUNDED' && (
                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => handleMilestoneAction(ms.id, 'APPROVE')}
                          disabled={executingAction === `${ms.id}_APPROVE`}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center space-x-1.5 cursor-pointer"
                        >
                          {executingAction === `${ms.id}_APPROVE` ? (
                            <RefreshCw className="w-4 h-4 animate-spin" />
                          ) : (
                            <CheckCircle className="w-4 h-4" />
                          )}
                          <span>Mark Step Complete (Preview)</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-10 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl text-slate-600 dark:text-slate-300 px-4">
          <ShieldCheck className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <p className="font-bold text-slate-900 dark:text-white">Legal booking is coming soon</p>
          <p className="text-sm mt-1">
            Always verify any immigration lawyer or consultant directly on their official government regulator site before making payments.
          </p>
        </div>
      )}

      {/* Disclaimer */}
      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start space-x-2.5 text-sm text-slate-700 dark:text-slate-300">
        <AlertCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <p className="leading-relaxed">{STANDARD_DISCLAIMER}</p>
      </div>
    </div>
  );
};
