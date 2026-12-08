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
  ShieldAlert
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

export const RoadmapAdminPage: React.FC = () => {
  const [authStatus, setAuthStatus] = useState<{ requiresSetup: boolean; envConfigured: boolean } | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null); // Kept strictly in React memory
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [orders, setOrders] = useState<AdminOrderRecord[]>([]);
  const [refunds, setRefunds] = useState<AdminRefundRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [customCodesByOrder, setCustomCodesByOrder] = useState<Record<string, string>>({});
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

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
      const res = await fetch('/api/roadmap/admin/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.status === 401) {
        setAdminToken(null);
        return;
      }
      const json = await res.json();
      if (json.success) {
        setOrders(json.orders || []);
        setRefunds(json.refunds || []);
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
                {authStatus?.requiresSetup ? 'Set Admin Password' : 'Reloka Roadmap Admin'}
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {authStatus?.requiresSetup
                  ? 'First-time setup: create a password to protect payment requests.'
                  : 'Enter your admin password to confirm transfers and generate access codes.'}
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

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Admin Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0f3d5e] dark:text-white">
            Roadmap Payment & Access Code Admin
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Edit prices and bank account details in <code className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">src/config/roadmapSettings.ts</code>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fetchAdminData(adminToken)}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loadingOrders ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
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

      {/* Create Direct Access Code Box */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Plus className="w-5 h-5 text-[#0d5c63]" />
          <h2 className="text-lg font-extrabold text-[#0f3d5e] dark:text-white">
            Generate or Paste a New Access Code Manually
          </h2>
        </div>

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
  );
};
