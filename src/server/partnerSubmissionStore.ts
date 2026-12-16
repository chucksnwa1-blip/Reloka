import fs from 'fs';
import path from 'path';
import {
  ImmigrationExpert,
  ListingVerificationInfo,
  SponsoringEmployer,
  TargetCountry,
  UniversityInstitution
} from '../types';

export type PartnerCategory = 'ATTORNEY' | 'UNIVERSITY' | 'EMPLOYER';

export interface StoredPartnerSubmission {
  id: string;
  partnerType: PartnerCategory;
  status: 'PENDING_REVIEW' | 'APPROVED_PUBLISHED' | 'REJECTED';
  submittedAt: string;
  approvedAt?: string;
  rejectedAt?: string;
  adminNotes?: string;
  verification?: ListingVerificationInfo;
  // Raw submitted fields (never expose PII publicly)
  payload: Record<string, any>;
}

interface PartnerStoreData {
  universities: StoredPartnerSubmission[];
  employers: StoredPartnerSubmission[];
  attorneys: StoredPartnerSubmission[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const PARTNERS_FILE = path.join(DATA_DIR, 'partner_submissions.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readStore(): PartnerStoreData {
  ensureDataDir();
  if (!fs.existsSync(PARTNERS_FILE)) {
    return { universities: [], employers: [], attorneys: [] };
  }
  try {
    const raw = fs.readFileSync(PARTNERS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return {
      universities: Array.isArray(parsed?.universities) ? parsed.universities : [],
      employers: Array.isArray(parsed?.employers) ? parsed.employers : [],
      attorneys: Array.isArray(parsed?.attorneys) ? parsed.attorneys : []
    };
  } catch {
    return { universities: [], employers: [], attorneys: [] };
  }
}

function writeStore(data: PartnerStoreData) {
  ensureDataDir();
  fs.writeFileSync(PARTNERS_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function getBucketKey(type: PartnerCategory): keyof PartnerStoreData {
  if (type === 'UNIVERSITY') return 'universities';
  if (type === 'EMPLOYER') return 'employers';
  return 'attorneys';
}

export function createPartnerSubmission(
  type: PartnerCategory,
  rawPayload: Record<string, any>
): StoredPartnerSubmission {
  const store = readStore();
  const bucket = getBucketKey(type);

  const sanitizedPayload: Record<string, any> = { ...rawPayload };
  delete sanitizedPayload.status;
  delete sanitizedPayload.approvedAt;
  delete sanitizedPayload.verification;
  delete sanitizedPayload.isVerified;
  delete sanitizedPayload.verificationDocVerified;

  const defaultPrefix = type === 'UNIVERSITY' ? 'uni_app' : type === 'EMPLOYER' ? 'emp_app' : 'attorney';
  const id =
    typeof rawPayload?.id === 'string' && rawPayload.id.trim().length > 0
      ? rawPayload.id.trim().slice(0, 120)
      : `${defaultPrefix}_${Date.now()}`;

  const record: StoredPartnerSubmission = {
    id,
    partnerType: type,
    status: 'PENDING_REVIEW',
    submittedAt: new Date().toISOString(),
    payload: { ...sanitizedPayload, id }
  };

  store[bucket] = [record, ...store[bucket].filter((item) => item.id !== id)];
  writeStore(store);
  return record;
}

export function listAllPartnerSubmissions(): PartnerStoreData {
  return readStore();
}

export interface PartnerVerificationInput {
  officialRegisterUrl: string;
  registerIdOrNumber: string;
  verifiedDate: string;
  verificationSourceName?: string;
  officialRegisterName?: string;
  adminNotes?: string;
}

export function approvePartnerSubmission(
  type: PartnerCategory,
  applicationId: string,
  input: PartnerVerificationInput
): StoredPartnerSubmission | null {
  const officialRegisterUrl = (input.officialRegisterUrl || '').trim();
  const registerIdOrNumber = (input.registerIdOrNumber || '').trim();
  const verifiedDate = (input.verifiedDate || '').trim();

  if (!officialRegisterUrl || !registerIdOrNumber || !verifiedDate) {
    throw new Error(
      'Official register link, licence or registration number, and check date are required before approving.'
    );
  }
  if (!/^https?:\/\//i.test(officialRegisterUrl)) {
    throw new Error('Official register link must start with https:// or http://.');
  }

  const store = readStore();
  const bucket = getBucketKey(type);
  const index = store[bucket].findIndex((item) => item.id === applicationId);
  if (index === -1) return null;

  const existing = store[bucket][index];
  const verification: ListingVerificationInfo = {
    isVerified: true,
    verifiedDate,
    verificationSourceName: (input.verificationSourceName || 'Reloka Official Register Check').trim(),
    verificationSourceUrl: officialRegisterUrl,
    officialRegisterName: (input.officialRegisterName || 'Official Government or Licensing Register').trim(),
    officialRegisterUrl,
    registerIdOrNumber
  };

  const updated: StoredPartnerSubmission = {
    ...existing,
    status: 'APPROVED_PUBLISHED',
    approvedAt: new Date().toISOString(),
    adminNotes: input.adminNotes?.trim() || existing.adminNotes,
    verification
  };

  store[bucket][index] = updated;
  writeStore(store);
  return updated;
}

export function rejectPartnerSubmission(
  type: PartnerCategory,
  applicationId: string,
  adminNotes?: string
): StoredPartnerSubmission | null {
  const store = readStore();
  const bucket = getBucketKey(type);
  const index = store[bucket].findIndex((item) => item.id === applicationId);
  if (index === -1) return null;

  const existing = store[bucket][index];
  const updated: StoredPartnerSubmission = {
    ...existing,
    status: 'REJECTED',
    rejectedAt: new Date().toISOString(),
    adminNotes: adminNotes?.trim() || existing.adminNotes
  };

  store[bucket][index] = updated;
  writeStore(store);
  return updated;
}

function hasCompleteVerification(v?: ListingVerificationInfo): v is ListingVerificationInfo {
  return Boolean(
    v?.isVerified &&
      v?.verifiedDate &&
      v?.officialRegisterUrl &&
      v?.registerIdOrNumber &&
      v?.verificationSourceName &&
      v?.verificationSourceUrl
  );
}

// Public directory output strictly strips ALL PII (email, phone, bankPayoutDetails, insurancePolicyNumber)
export function getPublishedPartnersPublic(): {
  universities: UniversityInstitution[];
  employers: SponsoringEmployer[];
  experts: ImmigrationExpert[];
} {
  const store = readStore();

  const universities: UniversityInstitution[] = store.universities
    .filter((item) => item.status === 'APPROVED_PUBLISHED' && hasCompleteVerification(item.verification))
    .map((item) => {
      const p = item.payload || {};
      return {
        id: `uni_${item.id}`,
        name: String(p.institutionName || 'Verified School'),
        country: (p.country as TargetCountry) || 'GBR',
        countryName: String(p.countryName || p.country || 'United Kingdom'),
        city: String(p.city || ''),
        tuitionFeeRangeUSD: String(p.tuitionFeeRangeUSD || 'Check university website'),
        postStudyWorkPermitYears: Number(p.postStudyWorkPermitYears || 2),
        topPrograms: Array.isArray(p.featuredDegreePrograms) ? p.featuredDegreePrograms.map(String) : [],
        intakeMonths: Array.isArray(p.intakeMonths) ? p.intakeMonths.map(String) : [],
        accreditedStatus: true,
        isSampleExample: false,
        verification: item.verification
      };
    });

  const employers: SponsoringEmployer[] = store.employers
    .filter((item) => item.status === 'APPROVED_PUBLISHED' && hasCompleteVerification(item.verification))
    .map((item) => {
      const p = item.payload || {};
      return {
        id: `emp_${item.id}`,
        companyName: String(p.companyName || 'Verified Employer'),
        country: (p.country as TargetCountry) || 'DEU',
        industry: String(p.industry || 'Skilled Roles'),
        activeVisaRoles: Number(p.activeVisaRolesCount || 1),
        sponsorshipTypes: Array.isArray(p.sponsorshipTypes) ? p.sponsorshipTypes.map(String) : [],
        featuredJobTitle: String(p.featuredJobTitle || 'Open Sponsored Role'),
        location: String(p.location || ''),
        salaryRangeUSD: String(p.featuredJobSalaryUSD || 'Check job posting'),
        isSampleExample: false,
        verification: item.verification
      };
    });

  const experts: ImmigrationExpert[] = store.attorneys
    .filter((item) => item.status === 'APPROVED_PUBLISHED' && hasCompleteVerification(item.verification))
    .map((item) => {
      const p = item.payload || {};
      return {
        id: `exp_${item.id}`,
        name: String(p.fullName || 'Licensed Legal Professional'),
        title: String(p.lawFirm || 'Immigration Law Practice'),
        licenseNumber: item.verification!.registerIdOrNumber || String(p.licenseNumber || ''),
        accreditationBody: String(p.barAssociation || item.verification!.officialRegisterName || 'Official Register'),
        countryFocus: Array.isArray(p.countryFocus) ? (p.countryFocus as TargetCountry[]) : ['CAN'],
        specialties: Array.isArray(p.specialties) ? p.specialties.map(String) : [],
        officialRegisterUrl: item.verification!.officialRegisterUrl,
        isSampleExample: false,
        verification: item.verification
      };
    });

  return { universities, employers, experts };
}
