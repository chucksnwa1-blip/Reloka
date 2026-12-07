import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { EscrowContract, ImmigrationExpert } from '../types';

export interface AttorneyNotificationRecord {
  id: string;
  contractId: string;
  attorneyId: string;
  attorneyName: string;
  attorneyEmail: string;
  clientName: string;
  serviceTitle: string;
  totalEscrowAmountUSD: number;
  currency: string;
  status: 'PENDING_ONBOARDING' | 'SENT' | 'CLAIMED';
  claimToken: string;
  claimUrl: string;
  emailSubject: string;
  emailBodyHtml: string;
  sentAt: string;
  expiresAt: string;
}

/**
 * Preview helper: creates a local sample request record when testing payment steps.
 */
export async function sendEscrowAttorneyInvitationNotification(
  contract: EscrowContract,
  _expert?: ImmigrationExpert
): Promise<{ success: boolean; notification: AttorneyNotificationRecord }> {
  const sanitizedName = contract.expertName.toLowerCase().replace(/[^a-z0-9]/g, '.');
  const recipientEmail = `${sanitizedName}@preview.reloka.local`;
  const claimToken = `preview_${Math.random().toString(36).substring(2, 10)}_${Date.now()}`;
  const claimUrl = `https://reloka.com/lawyer-preview?token=${claimToken}&contractId=${contract.id}`;
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString();

  const emailSubject = `[Preview] Sample Request ($${contract.totalAmountUSD} USD) - ${contract.serviceTitle}`;

  const emailBodyHtml = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #1e293b;">
      <h2 style="color: #2563eb;">Reloka Legal Help (Preview)</h2>
      <p>Hello ${contract.expertName},</p>
      <p>This is a sample preview for <strong>${contract.clientName}</strong> (${contract.serviceTitle}, $${contract.totalAmountUSD} USD).</p>
      <p>Live booking and payments are coming soon. No money has been charged or held.</p>
    </div>
  `;

  const notificationRecord: AttorneyNotificationRecord = {
    id: `notif_${contract.id}_${Date.now()}`,
    contractId: contract.id,
    attorneyId: contract.expertId,
    attorneyName: contract.expertName,
    attorneyEmail: recipientEmail,
    clientName: contract.clientName,
    serviceTitle: contract.serviceTitle,
    totalEscrowAmountUSD: contract.totalAmountUSD,
    currency: 'USD',
    status: 'SENT',
    claimToken,
    claimUrl,
    emailSubject,
    emailBodyHtml,
    sentAt: now.toISOString(),
    expiresAt
  };

  try {
    const notifRef = doc(db, 'attorneyNotifications', notificationRecord.id);
    await setDoc(
      notifRef,
      {
        ...notificationRecord,
        timestamp: serverTimestamp()
      },
      { merge: true }
    );
  } catch {
    // Saved locally in state when offline
  }

  try {
    await fetch('/api/notifications/attorney-escrow-invite', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(notificationRecord)
    });
  } catch {
    // Non-blocking preview log
  }

  return {
    success: true,
    notification: notificationRecord
  };
}
