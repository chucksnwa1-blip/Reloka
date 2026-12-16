// Coming later: attorney booking notification modal hidden from UI
import React from 'react';
import { AttorneyNotificationRecord } from '../services/attorneyNotificationService';

interface AttorneyNotificationModalProps {
  notification: AttorneyNotificationRecord;
  onClose: () => void;
}

export const AttorneyNotificationModal: React.FC<AttorneyNotificationModalProps> = () => {
  return null;
};
