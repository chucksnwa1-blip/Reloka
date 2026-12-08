import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const ORDERS_FILE = path.join(DATA_DIR, 'roadmap_orders.json');
const REFUNDS_FILE = path.join(DATA_DIR, 'roadmap_refunds.json');
const ADMIN_AUTH_FILE = path.join(DATA_DIR, 'roadmap_admin_auth.json');

const RUNTIME_SESSION_KEY = process.env.ROADMAP_SESSION_SECRET || crypto.randomBytes(32).toString('hex');

export interface RoadmapOrderRecord {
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
  adminNote?: string;
}

export interface RoadmapRefundRecord {
  id: string;
  name: string;
  contact: string;
  referenceOrCode: string;
  problemDescription: string;
  status: 'OPEN' | 'RESOLVED';
  createdAt: string;
}

interface AdminAuthRecord {
  salt: string;
  hash: string;
  claimedAt: string;
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonArray<T>(filePath: string): T[] {
  ensureDataDir();
  if (!fs.existsSync(filePath)) return [];
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeJsonData(filePath: string, data: unknown) {
  ensureDataDir();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

export function isEnvAdminPasswordConfigured(): boolean {
  return Boolean(process.env.RELOKA_ADMIN_PASSWORD && process.env.RELOKA_ADMIN_PASSWORD.trim().length > 0);
}

function readClaimedAdminAuth(): AdminAuthRecord | null {
  ensureDataDir();
  if (!fs.existsSync(ADMIN_AUTH_FILE)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(ADMIN_AUTH_FILE, 'utf-8'));
    if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function getAdminAuthStatus(): { requiresSetup: boolean; envConfigured: boolean } {
  const envConfigured = isEnvAdminPasswordConfigured();
  if (envConfigured) {
    return { requiresSetup: false, envConfigured: true };
  }
  const claimed = readClaimedAdminAuth();
  return { requiresSetup: !claimed, envConfigured: false };
}

export function setupInitialAdminPassword(password: string): boolean {
  const trimmed = password.trim();
  if (trimmed.length < 8) {
    throw new Error('Password must be at least 8 characters long.');
  }
  if (isEnvAdminPasswordConfigured()) {
    throw new Error('Admin password is already set by server configuration.');
  }
  if (readClaimedAdminAuth()) {
    throw new Error('Admin password has already been claimed.');
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(trimmed, salt, 64).toString('hex');
  writeJsonData(ADMIN_AUTH_FILE, {
    salt,
    hash,
    claimedAt: new Date().toISOString()
  });
  return true;
}

export function verifyAdminPassword(password: string): boolean {
  const candidate = password.trim();
  if (!candidate) return false;

  const envPassword = process.env.RELOKA_ADMIN_PASSWORD?.trim();
  if (envPassword) {
    const a = crypto.createHash('sha256').update(candidate).digest();
    const b = crypto.createHash('sha256').update(envPassword).digest();
    return crypto.timingSafeEqual(a, b);
  }

  const claimed = readClaimedAdminAuth();
  if (!claimed) return false;

  const derived = crypto.scryptSync(candidate, claimed.salt, 64);
  const stored = Buffer.from(claimed.hash, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

export function issueAdminSessionToken(): string {
  const payload = {
    role: 'roadmap_admin',
    iat: Date.now(),
    exp: Date.now() + 1000 * 60 * 60 * 8
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', RUNTIME_SESSION_KEY)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(token?: string | null): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', RUNTIME_SESSION_KEY)
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8'));
    if (decoded?.role !== 'roadmap_admin') return false;
    if (typeof decoded.exp !== 'number' || Date.now() > decoded.exp) return false;
    return true;
  } catch {
    return false;
  }
}

function generateReadableAccessCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(8);
  let part1 = '';
  let part2 = '';
  for (let i = 0; i < 4; i++) {
    part1 += alphabet[bytes[i] % alphabet.length];
    part2 += alphabet[bytes[i + 4] % alphabet.length];
  }
  return `RLK-${part1}-${part2}`;
}

export function createPaymentRequest(input: {
  fullName: string;
  contact: string;
  paymentReference: string;
  receiptFileName?: string;
  originCountryCode: string;
  amountShown: string;
  routeId: string;
  routeTitle: string;
}): RoadmapOrderRecord {
  const orders = readJsonArray<RoadmapOrderRecord>(ORDERS_FILE);
  const record: RoadmapOrderRecord = {
    id: `req_${Date.now()}_${crypto.randomInt(100, 999)}`,
    fullName: String(input.fullName || '').trim().slice(0, 120),
    contact: String(input.contact || '').trim().slice(0, 140),
    paymentReference: String(input.paymentReference || '').trim().slice(0, 120),
    receiptFileName: input.receiptFileName ? String(input.receiptFileName).trim().slice(0, 120) : undefined,
    originCountryCode: String(input.originCountryCode || 'NGA').trim().slice(0, 12),
    amountShown: String(input.amountShown || '').trim().slice(0, 80),
    routeId: String(input.routeId || '').trim().slice(0, 80),
    routeTitle: String(input.routeTitle || '').trim().slice(0, 140),
    status: 'PENDING',
    createdAt: new Date().toISOString()
  };

  orders.unshift(record);
  writeJsonData(ORDERS_FILE, orders);
  return record;
}

export function listAllPaymentRequests(): RoadmapOrderRecord[] {
  return readJsonArray<RoadmapOrderRecord>(ORDERS_FILE);
}

export function confirmPaymentRequest(
  requestId: string,
  customCode?: string,
  adminNote?: string
): RoadmapOrderRecord | null {
  const orders = readJsonArray<RoadmapOrderRecord>(ORDERS_FILE);
  const idx = orders.findIndex((o) => o.id === requestId);
  if (idx === -1) return null;

  const cleanedCode = customCode && customCode.trim().length >= 4
    ? customCode.trim().toUpperCase().slice(0, 40)
    : orders[idx].accessCode || generateReadableAccessCode();

  orders[idx] = {
    ...orders[idx],
    status: 'CONFIRMED',
    accessCode: cleanedCode,
    confirmedAt: new Date().toISOString(),
    adminNote: adminNote ? String(adminNote).trim().slice(0, 200) : orders[idx].adminNote
  };
  writeJsonData(ORDERS_FILE, orders);
  return orders[idx];
}

export function createStandaloneAccessCode(input: {
  fullName: string;
  contact: string;
  customCode?: string;
  routeTitle?: string;
}): RoadmapOrderRecord {
  const orders = readJsonArray<RoadmapOrderRecord>(ORDERS_FILE);
  const cleanedCode = input.customCode && input.customCode.trim().length >= 4
    ? input.customCode.trim().toUpperCase().slice(0, 40)
    : generateReadableAccessCode();

  const record: RoadmapOrderRecord = {
    id: `req_${Date.now()}_${crypto.randomInt(100, 999)}`,
    fullName: String(input.fullName || 'Manual Entry').trim().slice(0, 120),
    contact: String(input.contact || 'Created by admin').trim().slice(0, 140),
    paymentReference: 'ADMIN_DIRECT',
    originCountryCode: 'NGA',
    amountShown: 'Confirmed manually',
    routeId: 'manual',
    routeTitle: String(input.routeTitle || 'Any route').trim().slice(0, 140),
    status: 'CONFIRMED',
    accessCode: cleanedCode,
    createdAt: new Date().toISOString(),
    confirmedAt: new Date().toISOString()
  };

  orders.unshift(record);
  writeJsonData(ORDERS_FILE, orders);
  return record;
}

export function revokePaymentRequest(requestId: string): RoadmapOrderRecord | null {
  const orders = readJsonArray<RoadmapOrderRecord>(ORDERS_FILE);
  const idx = orders.findIndex((o) => o.id === requestId);
  if (idx === -1) return null;

  orders[idx] = {
    ...orders[idx],
    status: 'REVOKED'
  };
  writeJsonData(ORDERS_FILE, orders);
  return orders[idx];
}

export function verifyUserAccessCode(rawCode: string): {
  valid: boolean;
  fullName?: string;
  routeTitle?: string;
  confirmedAt?: string;
} {
  const normalized = String(rawCode || '').trim().toUpperCase();
  if (normalized.length < 4 || normalized.length > 50) {
    return { valid: false };
  }

  const candidateHash = crypto.createHash('sha256').update(normalized).digest();
  const orders = readJsonArray<RoadmapOrderRecord>(ORDERS_FILE);

  for (const order of orders) {
    if (order.status !== 'CONFIRMED' || !order.accessCode) continue;
    const storedHash = crypto.createHash('sha256').update(order.accessCode.trim().toUpperCase()).digest();
    if (crypto.timingSafeEqual(candidateHash, storedHash)) {
      return {
        valid: true,
        fullName: order.fullName,
        routeTitle: order.routeTitle,
        confirmedAt: order.confirmedAt
      };
    }
  }

  return { valid: false };
}

export function createRefundRequest(input: {
  name: string;
  contact: string;
  referenceOrCode?: string;
  problemDescription: string;
}): RoadmapRefundRecord {
  const refunds = readJsonArray<RoadmapRefundRecord>(REFUNDS_FILE);
  const record: RoadmapRefundRecord = {
    id: `ref_${Date.now()}_${crypto.randomInt(100, 999)}`,
    name: String(input.name || '').trim().slice(0, 120),
    contact: String(input.contact || '').trim().slice(0, 140),
    referenceOrCode: String(input.referenceOrCode || '').trim().slice(0, 120),
    problemDescription: String(input.problemDescription || '').trim().slice(0, 1000),
    status: 'OPEN',
    createdAt: new Date().toISOString()
  };
  refunds.unshift(record);
  writeJsonData(REFUNDS_FILE, refunds);
  return record;
}

export function listAllRefundRequests(): RoadmapRefundRecord[] {
  return readJsonArray<RoadmapRefundRecord>(REFUNDS_FILE);
}

export function updateRefundStatus(refundId: string, status: 'OPEN' | 'RESOLVED'): RoadmapRefundRecord | null {
  const refunds = readJsonArray<RoadmapRefundRecord>(REFUNDS_FILE);
  const idx = refunds.findIndex((r) => r.id === refundId);
  if (idx === -1) return null;
  refunds[idx] = { ...refunds[idx], status };
  writeJsonData(REFUNDS_FILE, refunds);
  return refunds[idx];
}
