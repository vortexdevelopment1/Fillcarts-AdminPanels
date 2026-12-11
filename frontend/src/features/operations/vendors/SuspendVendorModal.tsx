import React from 'react';
import { ConfirmDialog } from '../../../components/ui';
import { StoreStatus } from '../../../types/operations';

interface SuspendVendorModalProps {
  targetStatus: StoreStatus | null;
  vendorName: string;
  onClose: () => void;
  onConfirm: (nextStatus: StoreStatus, reason: string) => Promise<void>;
}

export const SuspendVendorModal: React.FC<SuspendVendorModalProps> = ({
  targetStatus,
  vendorName,
  onClose,
  onConfirm,
}) => {
  if (!targetStatus) return null;

  const isDanger = targetStatus === 'Suspended';
  const actionWord =
    targetStatus === 'Suspended'
      ? 'Suspend'
      : targetStatus === 'Paused'
      ? 'Pause'
      : 'Reactivate';

  return (
    <ConfirmDialog
      open={Boolean(targetStatus)}
      onClose={onClose}
      onConfirm={async (reason) => {
        await onConfirm(targetStatus, reason);
      }}
      title={`${actionWord} Vendor Store`}
      description={`Are you sure you want to set "${vendorName}" to ${targetStatus}?`}
      confirmLabel={`${actionWord} Store`}
      confirmVariant={isDanger ? 'danger' : 'primary'}
      requireReason
      reasonPlaceholder={`Provide a reason to ${actionWord.toLowerCase()} this store...`}
    />
  );
};
