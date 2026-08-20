import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  DollarSign, 
  ArrowRight, 
  FileCheck, 
  User, 
  RefreshCw, 
  Plus, 
  Check, 
  Mail, 
  Send,
  Scale
} from 'lucide-react';
import { EscrowContract, EscrowMilestone, ImmigrationExpert } from '../types';
import { 
  sendEscrowAttorneyInvitationNotification, 
  AttorneyNotificationRecord 
} from '../services/attorneyNotificationService';
import { AttorneyNotificationModal } from './AttorneyNotificationModal';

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
  const [isDispatchingInvite, setIsDispatchingInvite] = useState(false);
  const [activeNotificationModal, setActiveNotificationModal] = useState<AttorneyNotificationRecord | null>(null);

  const activeContract = contracts.find(c => c.id === activeContractId) || contracts[0];

  // Execute milestone action (e.g. Approve & Release Funds)
  const handleMilestoneAction = async (milestoneId: string, actionType: 'APPROVE' | 'FUND' | 'DISPUTE') => {
    if (!activeContract) return;
    setExecutingAction(`${milestoneId}_${actionType}`);

    try {
      // Call backend escrow route
      await fetch('/api/escrow/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contractId: activeContract.id,
          milestoneId,
          action: actionType === 'APPROVE' ? 'APPROVE_MILESTONE' : actionType
        })
      });

      // Update local state state machine
      const updatedMilestones = activeContract.milestones.map(ms => {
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
        .filter(m => m.status === 'APPROVED')
        .reduce((sum, m) => sum + m.amountUSD, 0);

      const updatedContract: EscrowContract = {
        ...activeContract,
        releasedAmountUSD: releasedSum,
        milestones: updatedMilestones,
        status: releasedSum >= activeContract.totalAmountUSD ? 'COMPLETED' : 'IN_PROGRESS'
      };

      onUpdateContract(updatedContract);
    } catch (err) {
      console.error('Escrow action error:', err);
    } finally {
      setExecutingAction(null);
    }
  };

  // Create new escrow contract if an expert was selected from directory
  const handleCreateNewEscrowFromExpert = async () => {
    if (!selectedExpertToBook) return;
    setIsDispatchingInvite(true);

    const newContract: EscrowContract = {
      id: `esc_${Date.now()}`,
      expertId: selectedExpertToBook.id,
      expertName: selectedExpertToBook.name,
      expertTitle: selectedExpertToBook.title,
      clientName: 'Amina Abubakar',
      serviceTitle: `${selectedExpertToBook.name} - Custom Legal Review Package`,
      totalAmountUSD: selectedExpertToBook.consultationFeeUSD + 350,
      fundedAmountUSD: selectedExpertToBook.consultationFeeUSD + 350,
      releasedAmountUSD: 0,
      status: 'ESCROW_FUNDED',
      createdAt: new Date().toISOString().split('T')[0],
      milestones: [
        {
          id: `ms_${Date.now()}_1`,
          title: 'Milestone 1: Profile & Document Pre-Check',
          description: 'Comprehensive review of passport scans, WES ECA report, and bank statements.',
          amountUSD: selectedExpertToBook.consultationFeeUSD,
          status: 'FUNDED',
          dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]
        },
        {
          id: `ms_${Date.now()}_2`,
          title: 'Milestone 2: Final Submission Strategy & Legal Sign-Off',
          description: 'Formal legal opinion letter and submission confirmation.',
          amountUSD: 350,
          status: 'PENDING',
          dueDate: new Date(Date.now() + 21 * 86400000).toISOString().split('T')[0]
        }
      ]
    };

    onAddNewContract(newContract);
    setActiveContractId(newContract.id);

    // Trigger Cloud Function Email Notification to Attorney
    try {
      const result = await sendEscrowAttorneyInvitationNotification(newContract, selectedExpertToBook);
      if (result.success) {
        setActiveNotificationModal(result.notification);
      }
    } catch (err) {
      console.error('Cloud Function email dispatch error:', err);
    } finally {
      setIsDispatchingInvite(false);
      onClearSelectedExpert();
    }
  };

  // Re-trigger invitation email for existing active contract
  const handleResendAttorneyNotification = async (contract: EscrowContract) => {
    setIsDispatchingInvite(true);
    try {
      const result = await sendEscrowAttorneyInvitationNotification(contract);
      if (result.success) {
        setActiveNotificationModal(result.notification);
      }
    } catch (err) {
      console.error('Failed to resend notification:', err);
    } finally {
      setIsDispatchingInvite(false);
    }
  };

  return (
    <div className="space-y-8 py-6">
      {/* Banner & Guarantee */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Milestone-Based Escrow Protection</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Verified Escrow & Legal Service Marketplace
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
              Funds are held securely in escrow and released to certified attorneys or application reviewers only when you verify completed deliverables at each milestone.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-stretch sm:items-center gap-3">
            <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1 text-xs">
              <p className="text-[10px] uppercase font-extrabold text-slate-400">Escrow Security State</p>
              <p className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center space-x-1 text-sm">
                <Lock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Bank-Grade Escrow Vault</span>
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">0% Fraud Guarantee & KYC/KYB Verified</p>
            </div>

            {onOpenAttorneyPortal && (
              <button
                type="button"
                onClick={onOpenAttorneyPortal}
                className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200 hover:bg-indigo-100 dark:hover:bg-indigo-900/80 transition-all text-left space-y-1 cursor-pointer"
              >
                <div className="flex items-center space-x-1.5 text-indigo-600 dark:text-indigo-400 font-extrabold text-xs">
                  <Scale className="w-3.5 h-3.5" />
                  <span>Join as Attorney</span>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                  Stripe Connect & Escrow Payouts
                </p>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Expert Booking Prompt Banner if coming from directory */}
      {selectedExpertToBook && (
        <div className="bg-blue-50 dark:bg-blue-950/50 border-2 border-blue-200 dark:border-blue-800 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">Create Escrow Contract for {selectedExpertToBook.name}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300">{selectedExpertToBook.title} • Consultation: ${selectedExpertToBook.consultationFeeUSD} USD</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onClearSelectedExpert}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateNewEscrowFromExpert}
              className="px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 shadow-sm transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Initialize Escrow Contract (${selectedExpertToBook.consultationFeeUSD + 350} USD)</span>
            </button>
          </div>
        </div>
      )}

      {/* Active Contracts Selector & Overview */}
      {activeContract ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Contracts List */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Active Escrow Contracts</h3>
            {contracts.map(c => {
              const selected = c.id === activeContract.id;
              return (
                <div
                  key={c.id}
                  onClick={() => setActiveContractId(c.id)}
                  className={`cursor-pointer p-5 rounded-2xl border transition-all ${
                    selected
                      ? 'bg-blue-50/50 dark:bg-blue-950/40 border-blue-600 ring-1 ring-blue-600'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">{c.serviceTitle}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{c.expertName}</p>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                      {c.status}
                    </span>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex justify-between text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-medium text-slate-500 dark:text-slate-400">Escrow Total:</span>
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">${c.totalAmountUSD} USD</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Active Contract Milestones Breakdown */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{activeContract.serviceTitle}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Expert: {activeContract.expertName} ({activeContract.expertTitle})</p>
                <div className="mt-2 flex items-center space-x-2">
                  <button
                    onClick={() => handleResendAttorneyNotification(activeContract)}
                    disabled={isDispatchingInvite}
                    className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/80 hover:bg-blue-100 dark:hover:bg-blue-900/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[11px] font-bold transition-all cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{isDispatchingInvite ? 'Dispatching Mail...' : 'View Attorney Onboarding Invitation Email'}</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-slate-50 dark:bg-slate-800/80 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs font-mono">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Funded</p>
                  <p className="font-bold text-slate-900 dark:text-white">${activeContract.fundedAmountUSD} USD</p>
                </div>
                <div className="w-px h-6 bg-slate-200 dark:bg-slate-700" />
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Released</p>
                  <p className="font-bold text-emerald-700 dark:text-emerald-400">${activeContract.releasedAmountUSD} USD</p>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                <span>Contract Deliverable Progress</span>
                <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                  {Math.round((activeContract.releasedAmountUSD / activeContract.totalAmountUSD) * 100)}% Released
                </span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
                <div
                  className="bg-blue-600 dark:bg-blue-500 h-full transition-all duration-500"
                  style={{ width: `${(activeContract.releasedAmountUSD / activeContract.totalAmountUSD) * 100}%` }}
                />
              </div>
            </div>

            {/* Milestones List */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">Milestone Deliverable Timeline</h4>

              {activeContract.milestones.map((ms, idx) => {
                const isApproved = ms.status === 'APPROVED';
                const isFunded = ms.status === 'FUNDED';

                return (
                  <div key={ms.id} className="bg-slate-50 dark:bg-slate-800/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center space-x-3">
                        <span className={`w-7 h-7 rounded-full font-bold text-xs flex items-center justify-center shrink-0 ${
                          isApproved
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                            : isFunded
                            ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-300 dark:border-blue-800'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                        }`}>
                          {isApproved ? <Check className="w-4 h-4" /> : idx + 1}
                        </span>
                        <div>
                          <h5 className="font-bold text-slate-900 dark:text-white text-sm">{ms.title}</h5>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Due: {ms.dueDate}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <span className="text-sm font-bold font-mono text-emerald-700 dark:text-emerald-400">${ms.amountUSD} USD</span>
                        <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md border uppercase ${
                          isApproved
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                            : isFunded
                            ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                        }`}>
                          {ms.status}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-10 font-medium">
                      {ms.description}
                    </p>

                    {/* Milestone Controls */}
                    <div className="pl-10 pt-2.5 flex flex-col sm:flex-row sm:items-center justify-between border-t border-slate-200/80 dark:border-slate-700/80 text-xs gap-3">
                      <span className="text-slate-500 dark:text-slate-400 text-[11px] font-medium">
                        {isApproved
                          ? '✓ Deliverable accepted & payment released to lawyer.'
                          : isFunded
                          ? '🔒 Escrow funded. Awaiting lawyer deliverable submission.'
                          : 'Pending previous milestone release.'}
                      </span>

                      {isFunded && (
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleMilestoneAction(ms.id, 'DISPUTE')}
                            className="px-3 py-1.5 rounded-xl text-rose-700 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-950/60 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-[11px] font-bold cursor-pointer"
                          >
                            Raise Dispute
                          </button>

                          <button
                            onClick={() => handleMilestoneAction(ms.id, 'APPROVE')}
                            disabled={executingAction === `${ms.id}_APPROVE`}
                            className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold uppercase tracking-wider transition-all flex items-center space-x-1 shadow-sm active:scale-95 cursor-pointer"
                          >
                            {executingAction === `${ms.id}_APPROVE` ? (
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <CheckCircle className="w-3.5 h-3.5" />
                            )}
                            <span>Approve & Release ${ms.amountUSD}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl text-slate-500 dark:text-slate-400">
          <ShieldCheck className="w-12 h-12 text-slate-400 mx-auto mb-3" />
          <p className="font-bold text-slate-900 dark:text-white">No active escrow contracts yet</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Select an immigration expert from the Accredited Directory to initialize milestone protection.</p>
        </div>
      )}
      {/* Attorney Onboarding & Notification Claim Modal */}
      {activeNotificationModal && (
        <AttorneyNotificationModal
          notification={activeNotificationModal}
          onClose={() => setActiveNotificationModal(null)}
        />
      )}
    </div>
  );
};
