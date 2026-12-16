// Coming later: attorney notification / escrow invite logic disabled until legal booking launches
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

export async function sendEscrowAttorneyInvitationNotification(
  contract: EscrowContract,
  _expert?: ImmigrationExpert
): Promise<{ success: boolean; notification: AttorneyNotificationRecord }> {
  const now = new Date();
  return {
    success: false,
    notification: {
      id: `disabled_${Date.now()}`,
      contractId: contract.id,
      attorneyId: contract.expertId,
      attorneyName: contract.expertName,
      attorneyEmail: '',
      clientName: contract.clientName,
      serviceTitle: contract.serviceTitle,
      totalEscrowAmountUSD: 0,
      currency: 'USD',
      status: 'PENDING_ONBOARDING',
      claimToken: '',
      claimUrl: '',
      emailSubject: '',
      emailBodyHtml: '',
      sentAt: now.toISOString(),
      expiresAt: now.toISOString()
    }
  };
}
