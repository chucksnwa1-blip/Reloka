import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  limit,
  updateDoc, 
  deleteDoc,
  serverTimestamp,
  addDoc
} from 'firebase/firestore';
import { db, auth } from './firebase';
import { RelocationProfile, DocumentRecord, EscrowContract, AttorneyApplication } from './types';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

function isBrowserOffline(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false;
}

export function withTimeout<T>(promise: Promise<T>, timeoutMs = 6000, fallbackValue: T): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((resolve) => setTimeout(() => resolve(fallbackValue), timeoutMs))
  ]);
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.warn('Firestore Operation Context:', JSON.stringify(errInfo));
  return errInfo;
}

// ==========================================
// 1. User Profile Sync
// ==========================================
export async function saveUserProfileToFirestore(userId: string, profile: RelocationProfile): Promise<void> {
  const path = `userProfiles/${userId}`;
  try {
    const userRef = doc(db, 'userProfiles', userId);
    await setDoc(userRef, {
      ...profile,
      userId,
      updatedAt: new Date().toISOString()
    }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    throw error;
  }
}

export async function getUserProfileFromFirestore(userId: string): Promise<RelocationProfile | null> {
  if (isBrowserOffline()) return null;
  const path = `userProfiles/${userId}`;
  try {
    return await withTimeout(
      (async () => {
        const userRef = doc(db, 'userProfiles', userId);
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          return snap.data() as RelocationProfile;
        }
        return null;
      })(),
      6000,
      null
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
}

// ==========================================
// 2. Documents & PoF Sync
// ==========================================
export async function saveDocumentToFirestore(userId: string, document: DocumentRecord): Promise<void> {
  const path = `documents/${document.id}`;
  try {
    const docRef = doc(db, 'documents', document.id);
    await setDoc(docRef, {
      ...document,
      userId,
      uploadedAt: serverTimestamp()
    }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    throw error;
  }
}

export async function getUserDocumentsFromFirestore(userId: string): Promise<DocumentRecord[]> {
  if (isBrowserOffline()) return [];
  const path = 'documents';
  try {
    return await withTimeout(
      (async () => {
        const q = query(collection(db, 'documents'), where('userId', '==', userId), limit(50));
        const snapshot = await getDocs(q);
        const list: DocumentRecord[] = [];
        snapshot.forEach(docSnap => {
          list.push(docSnap.data() as DocumentRecord);
        });
        return list;
      })(),
      6000,
      []
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

export async function deleteDocumentFromFirestore(docId: string): Promise<void> {
  const path = `documents/${docId}`;
  try {
    await deleteDoc(doc(db, 'documents', docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
    throw error;
  }
}

// ==========================================
// 3. Escrow Contracts Sync (Coming later)
// ==========================================
// Coming later: escrow payments are disabled until regulated launch.
export async function saveEscrowContractToFirestore(userId: string, contract: EscrowContract): Promise<void> {
  const path = `escrowContracts/${contract.id}`;
  try {
    const contractRef = doc(db, 'escrowContracts', contract.id);
    await setDoc(contractRef, {
      ...contract,
      userId,
      lastUpdated: new Date().toISOString()
    }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    throw error;
  }
}

export async function getUserEscrowContractsFromFirestore(userId: string): Promise<EscrowContract[]> {
  if (isBrowserOffline()) return [];
  const path = 'escrowContracts';
  try {
    return await withTimeout(
      (async () => {
        const q = query(collection(db, 'escrowContracts'), where('userId', '==', userId), limit(50));
        const snapshot = await getDocs(q);
        const list: EscrowContract[] = [];
        snapshot.forEach(docSnap => {
          list.push(docSnap.data() as EscrowContract);
        });
        return list;
      })(),
      6000,
      []
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

// ==========================================
// 4. Settlement Checklist State
// ==========================================
export async function saveSettlementChecklistToFirestore(userId: string, completedItems: Record<string, boolean>): Promise<void> {
  const path = `settlementChecklists/${userId}`;
  try {
    const checklistRef = doc(db, 'settlementChecklists', userId);
    await setDoc(checklistRef, {
      userId,
      completedItems,
      updatedAt: new Date().toISOString()
    }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function getSettlementChecklistFromFirestore(userId: string): Promise<Record<string, boolean> | null> {
  if (isBrowserOffline()) return null;
  const path = `settlementChecklists/${userId}`;
  try {
    return await withTimeout(
      (async () => {
        const checklistRef = doc(db, 'settlementChecklists', userId);
        const snap = await getDoc(checklistRef);
        if (snap.exists()) {
          return snap.data().completedItems || {};
        }
        return null;
      })(),
      6000,
      null
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
}

// ==========================================
// 5. Expat Buddy Request Dispatch (Coming later)
// ==========================================
// Coming later: local buddy matching is disabled until reviewed.
export async function dispatchBuddyRequestToFirestore(
  userId: string, 
  userEmail: string, 
  buddy: { id: string; name: string; city: string }, 
  introMessage: string
): Promise<string> {
  const path = 'expatBuddyRequests';
  try {
    const coll = collection(db, 'expatBuddyRequests');
    const docRef = await addDoc(coll, {
      userId,
      userEmail,
      buddyId: buddy.id,
      buddyName: buddy.name,
      targetCity: buddy.city,
      introMessage,
      status: 'DISPATCHED_PENDING_RESPONSE',
      createdAt: new Date().toISOString()
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
    throw error;
  }
}

// ==========================================
// 6. Direct Lawyer Portal & Attorney Onboarding Sync
// ==========================================
export async function saveAttorneyApplicationToFirestore(application: AttorneyApplication): Promise<void> {
  const path = `attorneyApplications/${application.id}`;
  try {
    const appRef = doc(db, 'attorneyApplications', application.id);
    await setDoc(appRef, {
      ...application,
      updatedAt: new Date().toISOString()
    }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    throw error;
  }
}

export async function getAttorneyApplicationsFromFirestore(userId?: string): Promise<AttorneyApplication[]> {
  if (!userId || isBrowserOffline()) return [];
  const path = 'attorneyApplications';
  try {
    return await withTimeout(
      (async () => {
        const q = query(collection(db, 'attorneyApplications'), where('userId', '==', userId), limit(50));
        const snapshot = await getDocs(q);
        const list: AttorneyApplication[] = [];
        snapshot.forEach(docSnap => {
          list.push(docSnap.data() as AttorneyApplication);
        });
        return list;
      })(),
      6000,
      []
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

export async function updateAttorneyApplicationStatusInFirestore(
  appId: string, 
  status: 'PENDING_REVIEW' | 'APPROVED_PUBLISHED' | 'REJECTED',
  adminNotes?: string
): Promise<void> {
  const path = `attorneyApplications/${appId}`;
  try {
    const appRef = doc(db, 'attorneyApplications', appId);
    const updatePayload: Record<string, any> = {
      status,
      updatedAt: new Date().toISOString()
    };
    if (status === 'APPROVED_PUBLISHED') {
      updatePayload.approvedAt = new Date().toISOString();
    }
    if (adminNotes !== undefined) {
      updatePayload.adminNotes = adminNotes;
    }
    await updateDoc(appRef, updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
    throw error;
  }
}

// ==========================================
// 7. University Applications & Institutional Profiles
// ==========================================
export async function saveUniversityApplicationToFirestore(application: any): Promise<void> {
  const path = `universityApplications/${application.id}`;
  try {
    const appRef = doc(db, 'universityApplications', application.id);
    await setDoc(appRef, {
      ...application,
      updatedAt: new Date().toISOString()
    }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    throw error;
  }
}

export async function getUniversityApplicationsFromFirestore(userId?: string): Promise<any[]> {
  if (!userId || isBrowserOffline()) return [];
  const path = 'universityApplications';
  try {
    return await withTimeout(
      (async () => {
        const q = query(collection(db, 'universityApplications'), where('userId', '==', userId), limit(50));
        const snapshot = await getDocs(q);
        const list: any[] = [];
        snapshot.forEach(docSnap => {
          list.push(docSnap.data());
        });
        return list;
      })(),
      6000,
      []
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

export async function updateUniversityApplicationStatusInFirestore(
  appId: string,
  status: 'PENDING_REVIEW' | 'APPROVED_PUBLISHED' | 'REJECTED',
  adminNotes?: string
): Promise<void> {
  const path = `universityApplications/${appId}`;
  try {
    const appRef = doc(db, 'universityApplications', appId);
    const updatePayload: Record<string, any> = {
      status,
      updatedAt: new Date().toISOString()
    };
    if (status === 'APPROVED_PUBLISHED') {
      updatePayload.approvedAt = new Date().toISOString();
    }
    if (adminNotes !== undefined) {
      updatePayload.adminNotes = adminNotes;
    }
    await updateDoc(appRef, updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
    throw error;
  }
}

// ==========================================
// 8. Employer Applications & Sponsor Profiles
// ==========================================
export async function saveEmployerApplicationToFirestore(application: any): Promise<void> {
  const path = `employerApplications/${application.id}`;
  try {
    const appRef = doc(db, 'employerApplications', application.id);
    await setDoc(appRef, {
      ...application,
      updatedAt: new Date().toISOString()
    }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    throw error;
  }
}

export async function getEmployerApplicationsFromFirestore(userId?: string): Promise<any[]> {
  if (!userId || isBrowserOffline()) return [];
  const path = 'employerApplications';
  try {
    return await withTimeout(
      (async () => {
        const q = query(collection(db, 'employerApplications'), where('userId', '==', userId), limit(50));
        const snapshot = await getDocs(q);
        const list: any[] = [];
        snapshot.forEach(docSnap => {
          list.push(docSnap.data());
        });
        return list;
      })(),
      6000,
      []
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

export async function updateEmployerApplicationStatusInFirestore(
  appId: string,
  status: 'PENDING_REVIEW' | 'APPROVED_PUBLISHED' | 'REJECTED',
  adminNotes?: string
): Promise<void> {
  const path = `employerApplications/${appId}`;
  try {
    const appRef = doc(db, 'employerApplications', appId);
    const updatePayload: Record<string, any> = {
      status,
      updatedAt: new Date().toISOString()
    };
    if (status === 'APPROVED_PUBLISHED') {
      updatePayload.approvedAt = new Date().toISOString();
    }
    if (adminNotes !== undefined) {
      updatePayload.adminNotes = adminNotes;
    }
    await updateDoc(appRef, updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
    throw error;
  }
}

export interface DeletedUserDataSummary {
  profileDeleted: boolean;
  documentsDeleted: number;
  checklistDeleted: boolean;
  applicationsDeleted: number;
  otherDeleted: number;
}

export async function deleteAllUserDataFromFirestore(userId: string): Promise<DeletedUserDataSummary> {
  const summary: DeletedUserDataSummary = {
    profileDeleted: false,
    documentsDeleted: 0,
    checklistDeleted: false,
    applicationsDeleted: 0,
    otherDeleted: 0
  };
  if (!userId || isBrowserOffline()) return summary;

  try {
    const profileRef = doc(db, 'userProfiles', userId);
    const snap = await getDoc(profileRef);
    if (snap.exists()) {
      await deleteDoc(profileRef);
      summary.profileDeleted = true;
    }
  } catch {}

  try {
    const checklistRef = doc(db, 'settlementChecklists', userId);
    const snap = await getDoc(checklistRef);
    if (snap.exists()) {
      await deleteDoc(checklistRef);
      summary.checklistDeleted = true;
    }
  } catch {}

  const deleteByUserId = async (collectionName: string): Promise<number> => {
    let deleted = 0;
    try {
      const q = query(collection(db, collectionName), where('userId', '==', userId), limit(200));
      const snap = await getDocs(q);
      for (const docSnap of snap.docs) {
        await deleteDoc(doc(db, collectionName, docSnap.id));
        deleted += 1;
      }
    } catch {}
    return deleted;
  };

  summary.documentsDeleted = await deleteByUserId('documents');
  const attorneyDel = await deleteByUserId('attorneyApplications');
  const uniDel = await deleteByUserId('universityApplications');
  const empDel = await deleteByUserId('employerApplications');
  summary.applicationsDeleted = attorneyDel + uniDel + empDel;

  const escrowDel = await deleteByUserId('escrowContracts');
  const buddyDel = await deleteByUserId('expatBuddyRequests');
  summary.otherDeleted = escrowDel + buddyDel;

  return summary;
}


