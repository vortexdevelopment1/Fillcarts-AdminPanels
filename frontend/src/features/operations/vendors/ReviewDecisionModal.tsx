import React from 'react';
import { ConfirmDialog } from '../../../components/ui';

export type ReviewDecisionType = 'approve' | 'reject' | 'need_info';

interface ReviewDecisionModalProps {
  decision: ReviewDecisionType | null;
  vendorName: string;
  onClose: () => void;
  onConfirm: (decision: ReviewDecisionType, reason: string) => Promise<void>;
}

const CONFIG: Record<
  ReviewDecisionType,
  {
    title: string;
    description: (name: string) => string;
    confirmLabel: string;
    variant: 'primary' | 'danger';
    reasonLabel: string;
    placeholder: string;
  }
> = {
  approve: {
    title: 'Approve Vendor Application',
    description: (name) => `Approve "${name}"? You can activate the store once all documents are verified.`,
    confirmLabel: 'Approve Application',
    variant: 'primary',
    reasonLabel: 'Approval Note (required)',
    placeholder: 'e.g. All business details verified',
  },
  reject: {
    title: 'Reject Vendor Application',
    description: (name) => `Reject "${name}"? This will close the current application.`,
    confirmLabel: 'Reject Application',
    variant: 'danger',
    reasonLabel: 'Rejection Reason (required)',
    placeholder: 'e.g. Incomplete compliance documentation',
  },
  need_info: {
    title: 'Request More Information',
    description: (name) => `Send a note to "${name}" requesting updated information or documents.`,
    confirmLabel: 'Send Request',
    variant: 'primary',
    reasonLabel: 'Note to Vendor (required)',
    placeholder: 'e.g. Please re-upload a clear copy of the trade license',
  },
};

export const ReviewDecisionModal: React.FC<ReviewDecisionModalProps> = ({
  decision,
  vendorName,
  onClose,
  onConfirm,
}) => {
  if (!decision) return null;
  const cfg = CONFIG[decision];

  return (
    <ConfirmDialog
      open={Boolean(decision)}
      onClose={onClose}
      onConfirm={async (reason) => {
        await onConfirm(decision, reason);
      }}
      title={cfg.title}
      description={cfg.description(vendorName)}
      confirmLabel={cfg.confirmLabel}
      confirmVariant={cfg.variant}
      requireReason
      reasonLabel={cfg.reasonLabel}
      reasonPlaceholder={cfg.placeholder}
    />
  );
};
