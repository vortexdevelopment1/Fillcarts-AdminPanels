import React, { useState } from 'react';
import { FileText, CheckCircle2, XCircle } from 'lucide-react';
import { VendorDocument } from '../../../types/operations';
import { Button, Card, ConfirmDialog } from '../../../components/ui';
import { DocumentStatusBadge } from './VendorStatusBadge';
import { formatDateTime } from '../../../utils/format';

interface VendorDocumentsPanelProps {
  documents: VendorDocument[];
  onVerify: (docId: string) => Promise<void>;
  onReject: (docId: string, reason: string) => Promise<void>;
}

export const VendorDocumentsPanel: React.FC<VendorDocumentsPanelProps> = ({
  documents,
  onVerify,
  onReject,
}) => {
  const [rejectTarget, setRejectTarget] = useState<VendorDocument | null>(null);
  const [verifyingId, setVerifyingId] = useState<string | null>(null);

  const handleVerify = async (docId: string) => {
    setVerifyingId(docId);
    try {
      await onVerify(docId);
    } finally {
      setVerifyingId(null);
    }
  };

  return (
    <Card className="p-5">
      <h3 className="text-base font-semibold text-primary">Required Documents</h3>
      <p className="mt-0.5 text-xs text-secondary">
        Only document metadata and verification status are shown.
      </p>

      <div className="mt-4 divide-y divide-neutral">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="flex flex-wrap items-center justify-between gap-3 py-3.5"
          >
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-neutral p-2 text-primary">
                <FileText className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium text-primary">{doc.type}</p>
                <p className="text-xs text-secondary">
                  {doc.fileName} • Uploaded {formatDateTime(doc.uploadedAt)}
                </p>
                {doc.rejectionReason && (
                  <p className="mt-1 text-xs text-red-600">
                    Reason: {doc.rejectionReason}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <DocumentStatusBadge status={doc.status} />
              <Button
                size="sm"
                variant="outline"
                disabled={doc.status === 'Verified' || verifyingId === doc.id}
                loading={verifyingId === doc.id}
                onClick={() => handleVerify(doc.id)}
                title={doc.status === 'Verified' ? 'Already verified' : 'Verify document'}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verify
              </Button>
              <Button
                size="sm"
                variant="danger"
                disabled={doc.status === 'Rejected'}
                onClick={() => setRejectTarget(doc)}
                title={doc.status === 'Rejected' ? 'Already rejected' : 'Reject document'}
              >
                <XCircle className="h-3.5 w-3.5" />
                Reject
              </Button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(rejectTarget)}
        onClose={() => setRejectTarget(null)}
        onConfirm={async (reason) => {
          if (rejectTarget) await onReject(rejectTarget.id, reason);
        }}
        title="Reject Document"
        description={`Provide a reason for rejecting "${rejectTarget?.type ?? ''}".`}
        confirmLabel="Reject Document"
        confirmVariant="danger"
        requireReason
        reasonPlaceholder="e.g. Document is expired or unreadable"
      />
    </Card>
  );
};
