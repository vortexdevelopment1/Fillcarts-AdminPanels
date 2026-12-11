import React from 'react';
import { Clock } from 'lucide-react';
import { VendorActivity } from '../../../types/operations';
import { Card } from '../../../components/ui';
import { formatDateTime } from '../../../utils/format';

export const VendorActivityTimeline: React.FC<{ activity: VendorActivity[] }> = ({
  activity,
}) => {
  return (
    <Card className="p-5">
      <h3 className="text-base font-semibold text-primary">Activity Timeline</h3>
      <div className="mt-4 space-y-4">
        {activity.map((item) => (
          <div key={item.id} className="flex gap-3 border-l-2 border-neutral pl-3.5">
            <div className="mt-0.5 text-secondary">
              <Clock className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-primary">{item.action}</p>
              <p className="text-xs text-secondary">
                By {item.who} • {formatDateTime(item.at)}
              </p>
              {item.reason && (
                <p className="mt-1 rounded-md bg-neutral px-2.5 py-1.5 text-xs text-primary">
                  {item.reason}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
