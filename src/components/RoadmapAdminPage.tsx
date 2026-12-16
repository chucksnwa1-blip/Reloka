import React, { useEffect, useState } from 'react';
import {
  Lock,
  CheckCircle2,
  KeyRound,
  RefreshCw,
  LogOut,
  Plus,
  RotateCcw,
  Copy,
  ShieldAlert,
  Globe2,
  AlertTriangle,
  Undo2,
  ExternalLink,
  XCircle,
  Clock,
  Building2
} from 'lucide-react';

interface AdminOrderRecord {
  id: string;
  fullName: string;
  contact: string;
  paymentReference: string;
  receiptFileName?: string;
  originCountryCode: string;
  amountShown: string;
  routeId: string;
  routeTitle: string;
  status: 'PENDING' | 'CONFIRMED' | 'REVOKED';
  accessCode?: string;
  createdAt: string;
  confirmedAt?: string;
}

interface AdminRefundRecord {
  id: string;
  name: string;
  contact: string;
  referenceOrCode: string;
  problemDescription: string;
  status: 'OPEN' | 'RESOLVED';
  createdAt: string;
}

interface AuditRouteFact {
  routeKey: string;
  pathwayId: string;
  countryCode: string;
  countryName: string;
  routeTitle: string;
  authority: string;
  currency: string;
  pointsPassMark: number | null;
  annualSalaryMin: number | null;
  monthlySalaryMin: number | null;
  livingFundsMin: number | null;
  applicationFee: string;
  processingTime: string;
  routeStatus: 'OPEN' | 'CLOSED';
  sourceUrl: string;
  lastConfirmedDate: string | null;
  lastAttemptAt: string;
  lastAttemptOutcome: 'Confirmed' | 'Needs review' | 'Could not check';
  lastAttemptNote?: string;
  factStatus: string;
}

interface AuditPendingReview {
  id: string;
  routeKey: string;
  countryCode: string;
  countryName: string;
  routeTitle: string;
  fieldLabel: string;
  oldValue: string | number | null;
  newValue: string | number | null;
  oldConfirmedDate: string | null;
  percentChange: number | null;
  officialUrls: string[];
  primaryOfficialUrl: string;
  holdReason: string;
  detectedAt: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

interface AuditChangeLogEntry {
  id: string;
  countryName: string;
  routeTitle: string;
  fieldLabel: string;
  oldValue: string | number | null;
  newValue: string | number | null;
  oldConfirmedDate: string | null;
  newConfirmedDate: string;
  officialUrl: string;
  mode: 'AUTO_PUBLISHED' | 'ADMIN_APPROVED';
  reasonSummary: string;
  changedAt: string;
  undone: boolean;
  undoneAt?: string;
}

interface ContentAuditIssue {
  id: string;
  issueType: 'UNTAGGED_HIDDEN' | 'CROSS_COUNTRY_MIXUP' | 'ROUTE_MIXUP' | 'MISSING_SOURCE';
  area: string;
  location: string;
  destinationTag: string;
  matchedTerm?: string;
  reason: string;
  statusLabel: 'Needs review';
}

interface HiddenUntaggedItem {
  id: string;
  area: string;
  title: string;
  reason: string;
  statusLabel: 'Needs review';
}

interface WholeSiteAuditResult {
  status: 'CLEAN' | 'NEEDS_REVIEW';
  checkedAt: string;
  totalItemsScanned: number;
  mixUpCount: number;
  untaggedHiddenCount: number;
  missingSourceCount: number;
  needsReviewCount: number;
  issues: ContentAuditIssue[];
  hiddenUntaggedItems: HiddenUntaggedItem[];
}

interface AuditStateData {
  dailySummary: {
    lastRunAt: string | null;
    lastRunDate: string | null;
    trigger: string;
    routesChecked: number;
    unchangedConfirmed: number;
    autoUpdated: number;
    heldForReview: number;
    couldNotCheck: number;
  };
  routes: AuditRouteFact[];
  pendingReviews: AuditPendingReview[];
  couldNotCheckRoutes: AuditRouteFact[];
  changeLog: AuditChangeLogEntry[];
  activeRuleChangesCount: number;
  contentAudit?: WholeSiteAuditResult;
}

interface RoadmapAdminPageProps {
  onRulesUpdated?: (thresholds: Record<string, any>) => void;
}

const ADMIN_COUNTRY_OPTIONS = [
  { code: 'ALL', label: 'All 10 Countries (13 Routes)' },
  { code: 'CAN', label: 'Canada' },
  { code: 'DEU', label: 'Germany' },
  { code: 'GBR', label: 'United Kingdom' },
  { code: 'LUX', label: 'Luxembourg' },
  { code: 'NLD', label: 'Netherlands' },
  { code: 'IRL', label: 'Ireland' },
  { code: 'PRT', label: 'Portugal' },
  { code: 'AUS', label: 'Australia' },
  { code: 'USA', label: 'United States' },
  { code: 'ARE', label: 'United Arab Emirates' }
];

interface PartnerSubmissionRecord {
  id: string;
  partnerType: 'ATTORNEY' | 'UNIVERSITY' | 'EMPLOYER';
  status: 'PENDING_REVIEW' | 'APPROVED_PUBLISHED' | 'REJECTED';
  submittedAt: string;
  approvedAt?: string;
  rejectedAt?: string;
  adminNotes?: string;
  verification?: {
    officialRegisterUrl?: string;
    registerIdOrNumber?: string;
    verifiedDate?: string;
    verificationSourceName?: string;
  };
  payload: Record<string, any>;
}

interface PartnerVerifyDraft {
  officialRegisterUrl: string;
  registerIdOrNumber: string;
  verifiedDate: string;
  adminNotes: string;
}

export const RoadmapAdminPage: React.FC<RoadmapAdminPageProps> = ({ onRulesUpdated }) => {
  const [authStatus, setAuthStatus] = useState<{ requiresSetup: boolean; envConfigured: boolean } | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null); // Kept strictly in React memory
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [adminSection, setAdminSection] = useState<'RULES' | 'PAYMENTS' | 'PARTNERS'>('RULES');
  const [partnerSubmissions, setPartnerSubmissions] = useState<{
    universities: PartnerSubmissionRecord[];
    employers: PartnerSubmissionRecord[];
    attorneys: PartnerSubmissionRecord[];
  }>({ universities: [], employers: [], attorneys: [] });
  const [partnerDrafts, setPartnerDrafts] = useState<Record<string, PartnerVerifyDraft>>({});
  const [partnerFeedback, setPartnerFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [orders, setOrders] = useState<AdminOrderRecord[]>([]);
  const [refunds, setRefunds] = useState<AdminRefundRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [customCodesByOrder, setCustomCodesByOrder] = useState<Record<string, string>>({});
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Official rules auto-updater state
  const [auditState, setAuditState] = useState<AuditStateData | null>(null);
  const [selectedRefreshCountry, setSelectedRefreshCountry] = useState<string>('ALL');
  const [rulesBusy, setRulesBusy] = useState(false);
  const [rulesFeedback, setRulesFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);

  // Manual code creation
  const [manualName, setManualName] = useState('');
  const [manualContact, setManualContact] = useState('');
  const [manualCustomCode, setManualCustomCode] = useState('');
  const [manualRouteTitle, setManualRouteTitle] = useState('');
  const [creatingManual, setCreatingManual] = useState(false);

  useEffect(() => {
    fetch('/api/roadmap/admin/auth-status')
      .then((r) => r.json())
      .then((d) => {
        if (d?.success) {
          setAuthStatus({ requiresSetup: Boolean(d.requiresSetup), envConfigured: Boolean(d.envConfigured) });
        }
      })
      .catch(() => setAuthStatus({ requiresSetup: false, envConfigured: false }));
  }, []);

  const fetchAdminData = async (token: string) => {
    setLoadingOrders(true);
    try {
      const [ordersRes, auditRes, partnersRes] = await Promise.all([
        fetch('/api/roadmap/admin/orders', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        fetch('/api/visa/admin/audit-state', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        fetch('/api/admin/partners', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      if (ordersRes.status === 401 || auditRes.status === 401 || partnersRes.status === 401) {
        setAdminToken(null);
        return;
      }

      const ordersJson = await ordersRes.json();
      if (ordersJson.success) {
        setOrders(ordersJson.orders || []);
        setRefunds(ordersJson.refunds || []);
      }

      const auditJson = await auditRes.json();
      if (auditJson.success && auditJson.audit) {
        setAuditState(auditJson.audit);
        if (auditJson.thresholds && onRulesUpdated) {
          onRulesUpdated(auditJson.thresholds);
        }
      }

      const partnersJson = await partnersRes.json();
      if (partnersJson.success) {
        setPartnerSubmissions({
          universities: partnersJson.universities || [],
          employers: partnersJson.employers || [],
          attorneys: partnersJson.attorneys || []
        });
      }
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleSetupPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passwordInput.trim().length < 8) {
      setAuthError('Password must be at least 8 characters.');
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/roadmap/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput })
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setAuthError(json.error || 'Could not save admin password.');
      } else {
        setAdminToken(json.token);
        setAuthStatus({ requiresSetup: false, envConfigured: false });
        setPasswordInput('');
        setConfirmPasswordInput('');
        await fetchAdminData(json.token);
      }
    } catch {
      setAuthError('Could not connect to server.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);
    try {
      const res = await fetch('/api/roadmap/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput })
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setAuthError(json.error || 'Wrong password.');
      } else {
        setAdminToken(json.token);
        setPasswordInput('');
        await fetchAdminData(json.token);
      }
    } catch {
      setAuthError('Could not sign in right now.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleRefreshRulesNow = async () => {
    if (!adminToken) return;
    setRulesBusy(true);
    setRulesFeedback(null);
    try {
      const res = await fetch('/api/visa/admin/refresh-now', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({ countryCode: selectedRefreshCountry })
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setRulesFeedback({
          type: 'error',
          text: json.error || 'Could not check official websites right now.'
        });
        return;
      }
      if (json.audit) setAuditState(json.audit);
      if (json.thresholds && onRulesUpdated) onRulesUpdated(json.thresholds);
      setRulesFeedback({
        type: 'success',
        text: json.message || 'Official rules check finished.'
      });
    } catch {
      setRulesFeedback({
        type: 'error',
        text: 'Could not reach the server to check official rules.'
      });
    } finally {
      setRulesBusy(false);
    }
  };

  const handleApprovePendingChange = async (reviewId: string) => {
    if (!adminToken) return;
    setActionBusyId(reviewId);
    setRulesFeedback(null);
    try {
      const res = await fetch('/api/visa/admin/approve-change', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({ reviewId })
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setRulesFeedback({ type: 'error', text: json.error || 'Could not approve change.' });
        return;
      }
      if (json.audit) setAuditState(json.audit);
      if (json.thresholds && onRulesUpdated) onRulesUpdated(json.thresholds);
      setRulesFeedback({
        type: 'success',
        text: 'Approved! The updated rule is now live across eligibility results, route cards, news, and PDF roadmaps.'
      });
    } finally {
      setActionBusyId(null);
    }
  };

  const handleRejectPendingChange = async (reviewId: string) => {
    if (!adminToken) return;
    setActionBusyId(reviewId);
    setRulesFeedback(null);
    try {
      const res = await fetch('/api/visa/admin/reject-change', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({ reviewId })
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setRulesFeedback({ type: 'error', text: json.error || 'Could not reject change.' });
        return;
      }
      if (json.audit) setAuditState(json.audit);
      setRulesFeedback({
        type: 'success',
        text: 'Dismissed. The previous confirmed official rule remains active.'
      });
    } finally {
      setActionBusyId(null);
    }
  };

  const handleUndoChange = async (logId: string) => {
    if (!adminToken) return;
    setActionBusyId(logId);
    setRulesFeedback(null);
    try {
      const res = await fetch('/api/visa/admin/undo-change', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({ logId })
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setRulesFeedback({ type: 'error', text: json.error || 'Could not undo change.' });
        return;
      }
      if (json.audit) setAuditState(json.audit);
      if (json.thresholds && onRulesUpdated) onRulesUpdated(json.thresholds);
      setRulesFeedback({
        type: 'success',
        text: 'Undone. Previous value, check date, and news list have been restored.'
      });
    } finally {
      setActionBusyId(null);
    }
  };

  const handleConfirmOrder = async (requestId: string) => {
    if (!adminToken) return;
    const customCode = customCodesByOrder[requestId] || undefined;
    const res = await fetch('/api/roadmap/admin/confirm', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`
      },
      body: JSON.stringify({ requestId, customCode })
    });
    const json = await res.json();
    if (json.success && json.order) {
      setOrders((prev) => prev.map((o) => (o.id === requestId ? json.order : o)));
    }
  };

  const handleRevokeOrder = async (requestId: string) => {
    if (!adminToken) return;
    const res = await fetch('/api/roadmap/admin/revoke', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`
      },
      body: JSON.stringify({ requestId })
    });
    const json = await res.json();
    if (json.success && json.order) {
      setOrders((prev) => prev.map((o) => (o.id === requestId ? json.order : o)));
    }
  };

  const handleCreateManualCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setCreatingManual(true);
    try {
      const res = await fetch('/api/roadmap/admin/create-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          fullName: manualName.trim() || 'Manual Entry',
          contact: manualContact.trim() || 'Created by admin',
          customCode: manualCustomCode.trim() || undefined,
          routeTitle: manualRouteTitle.trim() || 'Any route'
        })
      });
      const json = await res.json();
      if (json.success && json.order) {
        setOrders((prev) => [json.order, ...prev]);
        setManualName('');
        setManualContact('');
        setManualCustomCode('');
        setManualRouteTitle('');
      }
    } finally {
      setCreatingManual(false);
    }
  };

  const handleToggleRefundStatus = async (refund: AdminRefundRecord) => {
    if (!adminToken) return;
    const nextStatus = refund.status === 'OPEN' ? 'RESOLVED' : 'OPEN';
    const res = await fetch('/api/roadmap/admin/refund-status', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`
      },
      body: JSON.stringify({ refundId: refund.id, status: nextStatus })
    });
    const json = await res.json();
    if (json.success && json.refund) {
      setRefunds((prev) => prev.map((r) => (r.id === refund.id ? json.refund : r)));
    }
  };

  const copyText = (txt: string) => {
    navigator.clipboard?.writeText(txt);
    setCopiedCode(txt);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  if (!adminToken) {
    return (
      <div className="max-w-md mx-auto py-10">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#0f3d5e] text-white flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-[#0f3d5e] dark:text-white">
                {authStatus?.requiresSetup ? 'Set Admin Password' : 'Reloka Admin'}
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {authStatus?.requiresSetup
                  ? 'First-time setup: create a password to protect admin tools.'
                  : 'Enter your admin password to check official rule updates and manage roadmap codes.'}
              </p>
            </div>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-sm font-semibold">
              {authError}
            </div>
          )}

          {authStatus?.requiresSetup ? (
            <form onSubmit={handleSetupPassword} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Create Password (min. 8 characters)
                </label>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
              <button
                type="submit"
                disabled={authBusy}
                className="w-full min-h-[46px] rounded-xl bg-[#0f3d5e] hover:bg-[#0c314d] text-white font-bold text-base cursor-pointer disabled:opacity-60"
              >
                {authBusy ? 'Saving...' : 'Save Password & Open Admin'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Admin Password
                </label>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full min-h-[44px] px-3.5 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
              <button
                type="submit"
                disabled={authBusy}
                className="w-full min-h-[46px] rounded-xl bg-[#0f3d5e] hover:bg-[#0c314d] text-white font-bold text-base cursor-pointer disabled:opacity-60"
              >
                {authBusy ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  const pendingReviewsCount = auditState?.pendingReviews?.length || 0;
  const couldNotCheckCount = auditState?.couldNotCheckRoutes?.length || 0;
  const pendingOrdersCount = orders.filter((o) => o.status === 'PENDING').length;
  const allPartnerItems: PartnerSubmissionRecord[] = [
    ...partnerSubmissions.attorneys,
    ...partnerSubmissions.universities,
    ...partnerSubmissions.employers
  ];
  const pendingPartnersCount = allPartnerItems.filter((p) => p.status === 'PENDING_REVIEW').length;

  const getDraft = (item: PartnerSubmissionRecord): PartnerVerifyDraft => {
    const existing = partnerDrafts[item.id];
    if (existing) return existing;
    const defaultId =
      item.payload?.licenseNumber ||
      item.payload?.licenseOrDliNumber ||
      item.payload?.sponsorLicenseNumber ||
      '';
    return {
      officialRegisterUrl: item.verification?.officialRegisterUrl || '',
      registerIdOrNumber: item.verification?.registerIdOrNumber || String(defaultId),
      verifiedDate: item.verification?.verifiedDate || new Date().toISOString().slice(0, 10),
      adminNotes: item.adminNotes || ''
    };
  };

  const updateDraft = (id: string, item: PartnerSubmissionRecord, patch: Partial<PartnerVerifyDraft>) => {
    const base = getDraft(item);
    setPartnerDrafts((prev) => ({
      ...prev,
      [id]: { ...base, ...patch }
    }));
  };

  const handleApprovePartner = async (item: PartnerSubmissionRecord) => {
    if (!adminToken) return;
    const draft = getDraft(item);
    setActionBusyId(item.id);
    setPartnerFeedback(null);
    try {
      const res = await fetch('/api/admin/partners/approve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          partnerType: item.partnerType,
          applicationId: item.id,
          officialRegisterUrl: draft.officialRegisterUrl,
          registerIdOrNumber: draft.registerIdOrNumber,
          verifiedDate: draft.verifiedDate,
          adminNotes: draft.adminNotes
        })
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setPartnerFeedback({ type: 'error', text: json.error || 'Could not approve listing.' });
        return;
      }
      setPartnerFeedback({ type: 'success', text: 'Listing checked and approved for public display.' });
      await fetchAdminData(adminToken);
    } catch {
      setPartnerFeedback({ type: 'error', text: 'Could not reach server right now.' });
    } finally {
      setActionBusyId(null);
    }
  };

  const handleRejectPartner = async (item: PartnerSubmissionRecord) => {
    if (!adminToken) return;
    const draft = getDraft(item);
    setActionBusyId(item.id);
    setPartnerFeedback(null);
    try {
      const res = await fetch('/api/admin/partners/reject', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          partnerType: item.partnerType,
          applicationId: item.id,
          adminNotes: draft.adminNotes
        })
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setPartnerFeedback({ type: 'error', text: json.error || 'Could not reject application.' });
        return;
      }
      setPartnerFeedback({ type: 'success', text: 'Application kept hidden and marked rejected.' });
      await fetchAdminData(adminToken);
    } catch {
      setPartnerFeedback({ type: 'error', text: 'Could not reach server right now.' });
    } finally {
      setActionBusyId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Admin Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0f3d5e] dark:text-white">
            Reloka Admin Control
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Official rules auto-updater across all 13 routes, partner checks & Roadmap codes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => fetchAdminData(adminToken)}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loadingOrders ? 'animate-spin' : ''}`} />
            <span>Reload</span>
          </button>
          <button
            type="button"
            onClick={() => setAdminToken(null)}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {/* Section Switcher */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => setAdminSection('RULES')}
          className={`min-h-[54px] px-5 py-3 rounded-2xl border text-left flex items-center justify-between gap-3 cursor-pointer transition-colors ${
            adminSection === 'RULES'
              ? 'bg-[#0f3d5e] text-white border-[#0f3d5e] shadow-sm'
              : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Globe2 className="w-5 h-5 shrink-0" />
            <div>
              <span className="block font-extrabold text-base">Official Rules Auto-Updater</span>
              <span className={`text-xs ${adminSection === 'RULES' ? 'text-teal-200' : 'text-slate-500'}`}>
                13 routes across 10 countries
              </span>
            </div>
          </div>
          {(pendingReviewsCount > 0 || couldNotCheckCount > 0) && (
            <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-xs font-extrabold shrink-0">
              {pendingReviewsCount} to review
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setAdminSection('PARTNERS')}
          className={`min-h-[54px] px-5 py-3 rounded-2xl border text-left flex items-center justify-between gap-3 cursor-pointer transition-colors ${
            adminSection === 'PARTNERS'
              ? 'bg-[#0f3d5e] text-white border-[#0f3d5e] shadow-sm'
              : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Building2 className="w-5 h-5 shrink-0" />
            <div>
              <span className="block font-extrabold text-base">Partner Reviews</span>
              <span className={`text-xs ${adminSection === 'PARTNERS' ? 'text-teal-200' : 'text-slate-500'}`}>
                Schools, employers & lawyers
              </span>
            </div>
          </div>
          {pendingPartnersCount > 0 && (
            <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-xs font-extrabold shrink-0">
              {pendingPartnersCount} pending
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setAdminSection('PAYMENTS')}
          className={`min-h-[54px] px-5 py-3 rounded-2xl border text-left flex items-center justify-between gap-3 cursor-pointer transition-colors ${
            adminSection === 'PAYMENTS'
              ? 'bg-[#0f3d5e] text-white border-[#0f3d5e] shadow-sm'
              : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <KeyRound className="w-5 h-5 shrink-0" />
            <div>
              <span className="block font-extrabold text-base">Roadmap Payments & Codes</span>
              <span className={`text-xs ${adminSection === 'PAYMENTS' ? 'text-teal-200' : 'text-slate-500'}`}>
                Bank transfer confirmations & refunds
              </span>
            </div>
          </div>
          {pendingOrdersCount > 0 && (
            <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-xs font-extrabold shrink-0">
              {pendingOrdersCount} pending
            </span>
          )}
        </button>
      </div>

      {/* =================================================================== */}
      {/* TAB 1: OFFICIAL GOVERNMENT RULES AUTO-UPDATER */}
      {/* =================================================================== */}
      {adminSection === 'RULES' && auditState && (
        <div className="space-y-6">
          {/* Daily Summary & Refresh Now Bar */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-extrabold text-[#0f3d5e] dark:text-white">
                  Daily Official Rules Check Summary
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                  Last run:{' '}
                  <strong>
                    {auditState.dailySummary.lastRunAt
                      ? new Date(auditState.dailySummary.lastRunAt).toLocaleString()
                      : auditState.dailySummary.lastRunDate || 'Not yet run'}
                  </strong>{' '}
                  • Trigger: <strong>{auditState.dailySummary.trigger}</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Choose country to check"
                  value={selectedRefreshCountry}
                  onChange={(e) => setSelectedRefreshCountry(e.target.value)}
                  className="min-h-[44px] px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold"
                >
                  {ADMIN_COUNTRY_OPTIONS.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={rulesBusy}
                  onClick={handleRefreshRulesNow}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-[#0d5c63] hover:bg-[#09454b] text-white text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <RefreshCw className={`w-4 h-4 ${rulesBusy ? 'animate-spin' : ''}`} />
                  <span>{rulesBusy ? 'Checking official sites...' : 'Refresh now'}</span>
                </button>
              </div>
            </div>

            {rulesFeedback && (
              <div
                className={`p-3.5 rounded-2xl border text-sm font-semibold ${
                  rulesFeedback.type === 'success'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                }`}
              >
                {rulesFeedback.text}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <span className="text-xs font-bold text-slate-500 block">Routes Checked</span>
                <span className="text-xl font-black text-slate-900 dark:text-white">
                  {auditState.dailySummary.routesChecked}
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 block">Confirmed Same</span>
                <span className="text-xl font-black text-emerald-900 dark:text-emerald-200">
                  {auditState.dailySummary.unchangedConfirmed}
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                <span className="text-xs font-bold text-blue-800 dark:text-blue-300 block">Auto-Updated</span>
                <span className="text-xl font-black text-blue-900 dark:text-blue-200">
                  {auditState.dailySummary.autoUpdated}
                </span>
              </div>
              <div
                className={`p-3.5 rounded-2xl border ${
                  pendingReviewsCount > 0
                    ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700'
                    : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700'
                }`}
              >
                <span className="text-xs font-bold text-amber-900 dark:text-amber-300 block">Needs Review</span>
                <span className="text-xl font-black text-amber-950 dark:text-amber-100">
                  {pendingReviewsCount}
                </span>
              </div>
              <div
                className={`p-3.5 rounded-2xl border col-span-2 sm:col-span-1 ${
                  couldNotCheckCount > 0
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700'
                    : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700'
                }`}
              >
                <span className="text-xs font-bold text-rose-800 dark:text-rose-300 block">Could Not Check</span>
                <span className="text-xl font-black text-rose-950 dark:text-rose-100">
                  {couldNotCheckCount}
                </span>
              </div>
            </div>
          </section>

          {/* Needs Review Queue (Held Big Changes >=5% on 1 source or route closed) */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <h2 className="text-lg font-extrabold text-[#0f3d5e] dark:text-white">
                  Needs Review ({pendingReviewsCount})
                </h2>
              </div>
              <span className="text-xs text-slate-500">
                Big changes (&ge;5% on 1 source) or closed-route notices wait here so users never see unconfirmed drops.
              </span>
            </div>

            {pendingReviewsCount === 0 ? (
              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-900 dark:text-emerald-200 font-medium">
                No changes are waiting for approval right now.
              </div>
            ) : (
              <div className="space-y-3">
                {auditState.pendingReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 sm:p-5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-extrabold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                          {rev.countryName} • {rev.fieldLabel}
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                          {rev.routeTitle}
                        </h3>
                      </div>
                      {rev.percentChange !== null && (
                        <span className="px-2.5 py-1 rounded-lg bg-amber-200 text-amber-950 text-xs font-extrabold">
                          {rev.percentChange}% change
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                        <span className="text-xs font-bold text-slate-500 block">
                          Currently Shown to Users (Confirmed {rev.oldConfirmedDate || 'previously'})
                        </span>
                        <strong className="text-slate-900 dark:text-white">{String(rev.oldValue ?? 'Not set')}</strong>
                      </div>
                      <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700">
                        <span className="text-xs font-bold text-amber-800 dark:text-amber-300 block">
                          New Value Found on Official Site
                        </span>
                        <strong className="text-amber-950 dark:text-amber-100">{String(rev.newValue ?? 'Unclear')}</strong>
                      </div>
                    </div>

                    <p className="text-sm text-slate-700 dark:text-slate-300">{rev.holdReason}</p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {rev.officialUrls.map((url, idx) => (
                          <a
                            key={idx}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-bold text-blue-700 dark:text-blue-400 underline"
                          >
                            <span>Official page {rev.officialUrls.length > 1 ? idx + 1 : ''}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={actionBusyId === rev.id}
                          onClick={() => handleRejectPendingChange(rev.id)}
                          className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          <XCircle className="w-4 h-4 text-rose-600" />
                          <span>Reject</span>
                        </button>
                        <button
                          type="button"
                          disabled={actionBusyId === rev.id}
                          onClick={() => handleApprovePendingChange(rev.id)}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Approve & Publish</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Auto-Update Change Log with 1-Tap Undo */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#0d5c63]" />
                <h2 className="text-lg font-extrabold text-[#0f3d5e] dark:text-white">
                  Auto-Update Change Log ({auditState.changeLog.length})
                </h2>
              </div>
              <span className="text-xs text-slate-500">
                Tap Undo to immediately restore the old figure, old check date, and remove its Rule Change notice.
              </span>
            </div>

            {auditState.changeLog.length === 0 ? (
              <p className="text-sm text-slate-500">No published rule changes logged yet.</p>
            ) : (
              <div className="space-y-2.5">
                {auditState.changeLog.map((entry) => (
                  <div
                    key={entry.id}
                    className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      entry.undone
                        ? 'bg-slate-50/50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-800 opacity-75'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="space-y-1 text-sm">
                      <div className="flex flex-wrap items-center gap-2">
                        <strong className="text-slate-900 dark:text-white">
                          {entry.countryName}: {entry.routeTitle}
                        </strong>
                        <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-200 text-xs font-bold">
                          {entry.mode === 'AUTO_PUBLISHED' ? 'Auto-published' : 'Admin approved'}
                        </span>
                        {entry.undone && (
                          <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-700 text-xs font-bold">
                            Undone
                          </span>
                        )}
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">
                        {entry.fieldLabel}: <strong>{String(entry.oldValue)}</strong> &rarr;{' '}
                        <strong className="text-[#0d5c63] dark:text-teal-300">{String(entry.newValue)}</strong>
                      </p>
                      <p className="text-xs text-slate-500">
                        {entry.reasonSummary} • {new Date(entry.changedAt).toLocaleString()} •{' '}
                        <a
                          href={entry.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline text-blue-700 dark:text-blue-400"
                        >
                          Official link
                        </a>
                      </p>
                    </div>

                    {!entry.undone && (
                      <button
                        type="button"
                        disabled={actionBusyId === entry.id}
                        onClick={() => handleUndoChange(entry.id)}
                        className="min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 hover:bg-rose-50 hover:border-rose-300 text-slate-800 hover:text-rose-800 text-sm font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-50"
                      >
                        <Undo2 className="w-4 h-4" />
                        <span>Undo</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* All 13 Routes & Could Not Check Monitor */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-extrabold text-[#0f3d5e] dark:text-white">
              All 13 Routes Status ({auditState.routes.length})
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {auditState.routes.map((rt) => {
                const outcomeBadge =
                  rt.lastAttemptOutcome === 'Confirmed'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : rt.lastAttemptOutcome === 'Needs review'
                    ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300';

                const primaryMetric =
                  rt.pointsPassMark !== null
                    ? `${rt.pointsPassMark} pts pass mark`
                    : rt.annualSalaryMin !== null
                    ? `${rt.currency} ${rt.annualSalaryMin.toLocaleString()}/yr`
                    : rt.monthlySalaryMin !== null
                    ? `${rt.currency} ${rt.monthlySalaryMin.toLocaleString()}/mo`
                    : rt.livingFundsMin !== null
                    ? `${rt.currency} ${rt.livingFundsMin.toLocaleString()} savings`
                    : 'Rule confirmed';

                return (
                  <div
                    key={rt.routeKey}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5 text-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <strong className="text-slate-900 dark:text-white block">
                          {rt.countryName} — {rt.routeTitle}
                        </strong>
                        <span className="text-xs text-slate-500">{rt.authority}</span>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold shrink-0 ${outcomeBadge}`}>
                        {rt.lastAttemptOutcome}
                      </span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">
                      Live figure: <strong>{primaryMetric}</strong> • Fee: <strong>{rt.applicationFee}</strong>
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-1">
                      <span>Confirmed on: {rt.lastConfirmedDate || 'Not confirmed yet'}</span>
                      <a
                        href={rt.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-blue-700 dark:text-blue-400 underline inline-flex items-center gap-1"
                      >
                        <span>Official page</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Whole-Site Mix-Up & Source Check */}
          {auditState.contentAudit && (
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <ShieldAlert
                    className={`w-5 h-5 ${
                      auditState.contentAudit.status === 'CLEAN' ? 'text-emerald-600' : 'text-amber-600'
                    }`}
                  />
                  <div>
                    <h2 className="text-lg font-extrabold text-[#0f3d5e] dark:text-white">
                      Whole-Site Mix-Up &amp; Source Check
                    </h2>
                    <p className="text-xs text-slate-500">
                      Checks all 13 routes, 12 steps per route, home-country notes, route cards, and PDF roadmaps ({auditState.contentAudit.totalItemsScanned} items checked).
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-xl text-xs font-extrabold border ${
                    auditState.contentAudit.status === 'CLEAN'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800'
                      : 'bg-amber-50 text-amber-900 border-amber-300 dark:bg-amber-950/50 dark:text-amber-200 dark:border-amber-700'
                  }`}
                >
                  {auditState.contentAudit.status === 'CLEAN'
                    ? 'Clean — No Mix-Ups Found'
                    : `${auditState.contentAudit.needsReviewCount} Needs review`}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                  <span className="text-xs font-bold text-slate-500 block">Items Checked</span>
                  <span className="text-xl font-black text-slate-900 dark:text-white">
                    {auditState.contentAudit.totalItemsScanned}
                  </span>
                </div>
                <div
                  className={`p-3 rounded-2xl border ${
                    auditState.contentAudit.mixUpCount > 0
                      ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700'
                      : 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                  }`}
                >
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300 block">Country Mix-Ups</span>
                  <span className="text-xl font-black text-slate-900 dark:text-white">
                    {auditState.contentAudit.mixUpCount}
                  </span>
                </div>
                <div
                  className={`p-3 rounded-2xl border ${
                    auditState.contentAudit.untaggedHiddenCount > 0
                      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700'
                      : 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                  }`}
                >
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300 block">Untagged (Hidden)</span>
                  <span className="text-xl font-black text-slate-900 dark:text-white">
                    {auditState.contentAudit.untaggedHiddenCount}
                  </span>
                </div>
                <div
                  className={`p-3 rounded-2xl border ${
                    auditState.contentAudit.missingSourceCount > 0
                      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700'
                      : 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                  }`}
                >
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300 block">Missing Source Link</span>
                  <span className="text-xl font-black text-slate-900 dark:text-white">
                    {auditState.contentAudit.missingSourceCount}
                  </span>
                </div>
              </div>

              {auditState.contentAudit.issues.length === 0 ? (
                <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-900 dark:text-emerald-200 font-medium">
                  Every route, step, home-country note, and roadmap checked clean: one destination per route, all notes tagged, and official source links present.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {auditState.contentAudit.issues.map((issue) => (
                    <div
                      key={issue.id}
                      className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800 space-y-1 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <strong className="text-slate-900 dark:text-white">{issue.location}</strong>
                        <span className="px-2.5 py-0.5 rounded-lg bg-amber-200 text-amber-950 text-xs font-extrabold">
                          {issue.statusLabel}
                        </span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">{issue.reason}</p>
                      <p className="text-xs text-slate-500">
                        Tag: <strong>{issue.destinationTag}</strong> • Type: <strong>{issue.issueType}</strong>
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {auditState.contentAudit.hiddenUntaggedItems.length > 0 && (
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                  <strong className="text-sm text-slate-900 dark:text-white block">
                    Hidden Untagged Notes Waiting for Your Review ({auditState.contentAudit.hiddenUntaggedItems.length})
                  </strong>
                  <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {auditState.contentAudit.hiddenUntaggedItems.map((item) => (
                      <li key={item.id}>
                        <strong>{item.title}</strong> ({item.area}) — {item.reason} [{item.statusLabel}]
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: ROADMAP PAYMENTS & ACCESS CODES */}
      {/* =================================================================== */}
      {adminSection === 'PAYMENTS' && (
        <div className="space-y-6">
          {/* Create Direct Access Code Box */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <Plus className="w-5 h-5 text-[#0d5c63]" />
              <h2 className="text-lg font-extrabold text-[#0f3d5e] dark:text-white">
                Generate or Paste a New Access Code Manually
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Edit prices and bank account details in{' '}
              <code className="font-mono bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                src/config/roadmapSettings.ts
              </code>.
            </p>

            <form onSubmit={handleCreateManualCode} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <input
                type="text"
                value={manualName}
                onChange={(e) => setManualName(e.target.value)}
                placeholder="User name (optional)"
                className="min-h-[44px] px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
              <input
                type="text"
                value={manualContact}
                onChange={(e) => setManualContact(e.target.value)}
                placeholder="Email / WhatsApp"
                className="min-h-[44px] px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
              <input
                type="text"
                value={manualRouteTitle}
                onChange={(e) => setManualRouteTitle(e.target.value)}
                placeholder="Route note (optional)"
                className="min-h-[44px] px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
              <input
                type="text"
                value={manualCustomCode}
                onChange={(e) => setManualCustomCode(e.target.value.toUpperCase())}
                placeholder="Custom code (or leave blank)"
                className="min-h-[44px] px-3 py-2 text-sm font-mono uppercase rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
              <button
                type="submit"
                disabled={creatingManual}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0d5c63] hover:bg-[#09464c] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <KeyRound className="w-4 h-4" />
                <span>{creatingManual ? 'Creating...' : 'Create Code'}</span>
              </button>
            </form>
          </section>

          {/* Payment Requests List */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-extrabold text-[#0f3d5e] dark:text-white">
              Payment Requests & Access Codes ({orders.length})
            </h2>

            {orders.length === 0 ? (
              <p className="text-sm text-slate-500 py-4">
                No payment requests yet. When users submit a bank transfer reference on the Roadmap page, it will appear here.
              </p>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 text-sm">
                      <div className="flex flex-wrap items-center gap-2">
                        <strong className="text-base text-slate-900 dark:text-white">{order.fullName}</strong>
                        <span
                          className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
                            order.status === 'CONFIRMED'
                              ? 'bg-emerald-100 text-emerald-800'
                              : order.status === 'REVOKED'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {order.status}
                        </span>
                        <span className="text-xs text-slate-500">
                          {new Date(order.createdAt).toLocaleString()}
                        </span>
                      </div>

                      <p className="text-slate-700 dark:text-slate-300">
                        Contact: <strong>{order.contact}</strong> • Ref: <strong className="font-mono">{order.paymentReference}</strong>
                        {order.receiptFileName ? ` • Receipt: ${order.receiptFileName}` : ''}
                      </p>
                      <p className="text-slate-600 dark:text-slate-400">
                        Amount: <strong>{order.amountShown || order.originCountryCode}</strong> • Route: {order.routeTitle || 'Any'}
                      </p>

                      {order.accessCode && (
                        <div className="inline-flex items-center gap-2 pt-1">
                          <span className="px-3 py-1 rounded-lg bg-[#0f3d5e] text-white font-mono text-sm font-bold">
                            {order.accessCode}
                          </span>
                          <button
                            type="button"
                            onClick={() => copyText(order.accessCode!)}
                            className="min-h-[36px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5" />
                            <span>{copiedCode === order.accessCode ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {order.status !== 'CONFIRMED' && (
                        <>
                          <input
                            type="text"
                            value={customCodesByOrder[order.id] || ''}
                            onChange={(e) =>
                              setCustomCodesByOrder((prev) => ({
                                ...prev,
                                [order.id]: e.target.value.toUpperCase()
                              }))
                            }
                            placeholder="Optional custom code"
                            className="min-h-[42px] px-3 py-1.5 text-xs font-mono uppercase rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 w-44"
                          />
                          <button
                            type="button"
                            onClick={() => handleConfirmOrder(order.id)}
                            className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Confirm & Issue Code</span>
                          </button>
                        </>
                      )}
                      {order.status === 'CONFIRMED' && (
                        <button
                          type="button"
                          onClick={() => handleRevokeOrder(order.id)}
                          className="min-h-[42px] px-3.5 py-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <ShieldAlert className="w-3.5 h-3.5" />
                          <span>Revoke Code</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Refund Requests List */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-amber-600" />
              <h2 className="text-lg font-extrabold text-[#0f3d5e] dark:text-white">
                Refund Requests ({refunds.length})
              </h2>
            </div>

            {refunds.length === 0 ? (
              <p className="text-sm text-slate-500">No refund requests received.</p>
            ) : (
              <div className="space-y-3">
                {refunds.map((ref) => (
                  <div
                    key={ref.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center gap-2">
                        <strong>{ref.name}</strong>
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-bold ${
                            ref.status === 'RESOLVED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {ref.status}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300">
                        Contact: {ref.contact} {ref.referenceOrCode ? `• Ref/Code: ${ref.referenceOrCode}` : ''}
                      </p>
                      <p className="text-slate-800 dark:text-slate-200">{ref.problemDescription}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleRefundStatus(ref)}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-600 text-xs font-bold cursor-pointer shrink-0"
                    >
                      {ref.status === 'OPEN' ? 'Mark Resolved' : 'Reopen'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
      {/* =================================================================== */}
      {/* TAB 3: PARTNER APPLICATIONS & OFFICIAL REGISTER CHECKS */}
      {/* =================================================================== */}
      {adminSection === 'PARTNERS' && (
        <div className="space-y-6">
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-[#0f3d5e] dark:text-white">
                Submitted Schools, Employers & Lawyers ({allPartnerItems.length})
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Every application starts hidden. Before approving any listing, enter the official register link, the licence or registration number, and today&apos;s check date. Private contact emails, phone numbers, and bank details are never shown on public pages.
              </p>
            </div>

            {partnerFeedback && (
              <div
                className={`p-3.5 rounded-2xl border text-sm font-bold ${
                  partnerFeedback.type === 'success'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                }`}
              >
                {partnerFeedback.text}
              </div>
            )}

            {allPartnerItems.length === 0 ? (
              <p className="text-sm text-slate-500 py-4">
                No partner applications have been submitted yet.
              </p>
            ) : (
              <div className="space-y-4">
                {allPartnerItems.map((item) => {
                  const draft = getDraft(item);
                  const displayName =
                    item.payload?.institutionName ||
                    item.payload?.companyName ||
                    item.payload?.fullName ||
                    item.id;
                  const typeLabel =
                    item.partnerType === 'UNIVERSITY'
                      ? 'School / University'
                      : item.partnerType === 'EMPLOYER'
                      ? 'Sponsor Employer'
                      : 'Immigration Lawyer';

                  return (
                    <div
                      key={item.id}
                      className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-extrabold">
                            {typeLabel}
                          </span>
                          <strong className="text-base text-slate-900 dark:text-white">{displayName}</strong>
                          <span
                            className={`px-2.5 py-0.5 rounded-md text-xs font-extrabold ${
                              item.status === 'APPROVED_PUBLISHED'
                                ? 'bg-emerald-100 text-emerald-800'
                                : item.status === 'REJECTED'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-amber-100 text-amber-900'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500">
                          Sent {new Date(item.submittedAt).toLocaleString()}
                        </span>
                      </div>

                      <div className="text-sm text-slate-700 dark:text-slate-300 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <p>
                          Submitted ID / Licence:{' '}
                          <strong className="font-mono">
                            {item.payload?.licenseNumber ||
                              item.payload?.licenseOrDliNumber ||
                              item.payload?.sponsorLicenseNumber ||
                              'None'}
                          </strong>
                        </p>
                        <p>
                          Contact (Admin Only):{' '}
                          <strong>{item.payload?.contactEmail || item.payload?.email || 'Not given'}</strong>
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                            Official Register Link (Required to Approve)
                          </label>
                          <input
                            type="url"
                            value={draft.officialRegisterUrl}
                            onChange={(e) =>
                              updateDraft(item.id, item, { officialRegisterUrl: e.target.value })
                            }
                            placeholder="https://..."
                            className="w-full min-h-[44px] px-3 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                            Confirmed Register / Licence Number
                          </label>
                          <input
                            type="text"
                            value={draft.registerIdOrNumber}
                            onChange={(e) =>
                              updateDraft(item.id, item, { registerIdOrNumber: e.target.value })
                            }
                            placeholder="Licence or sponsor number"
                            className="w-full min-h-[44px] px-3 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                            Date Checked
                          </label>
                          <input
                            type="date"
                            value={draft.verifiedDate}
                            onChange={(e) =>
                              updateDraft(item.id, item, { verifiedDate: e.target.value })
                            }
                            className="w-full min-h-[44px] px-3 py-2 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          disabled={actionBusyId === item.id}
                          onClick={() => handleApprovePartner(item)}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{actionBusyId === item.id ? 'Saving...' : 'Verify & Publish'}</span>
                        </button>
                        <button
                          type="button"
                          disabled={actionBusyId === item.id}
                          onClick={() => handleRejectPartner(item)}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                        >
                          <XCircle className="w-4 h-4" />
                          <span>Reject & Keep Hidden</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
