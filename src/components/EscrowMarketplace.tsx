// Coming later: legal payment marketplace hidden from UI
import React from 'react';
import { EscrowContract, ImmigrationExpert } from '../types';

interface EscrowMarketplaceProps {
  contracts: EscrowContract[];
  onUpdateContract: (updated: EscrowContract) => void;
  selectedExpertToBook: ImmigrationExpert | null;
  onClearSelectedExpert: () => void;
  onAddNewContract: (contract: EscrowContract) => void;
  onOpenAttorneyPortal?: () => void;
}

export const EscrowMarketplace: React.FC<EscrowMarketplaceProps> = () => {
  return null;
};
