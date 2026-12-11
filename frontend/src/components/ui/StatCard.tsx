import React from 'react';
import * as Icons from 'lucide-react';
import { Card } from './Card';
import { StatCardData } from '../../types';
import { cn } from '../../utils/cn';

interface StatCardProps {
  data: StatCardData;
}

export const StatCard: React.FC<StatCardProps> = ({ data }) => {
  const IconComponent =
    (Icons[data.iconKey as keyof typeof Icons] as React.ComponentType<{
      className?: string;
    }>) || Icons.Activity;

  const trendColor =
    data.trend === 'up'
      ? 'text-emerald-600'
      : data.trend === 'down'
      ? 'text-red-600'
      : 'text-slate-500';

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {data.title}
          </p>
          <p className="mt-2 text-2xl font-bold text-primary">{data.value}</p>
          {data.change && (
            <p className={cn('mt-1.5 text-xs font-medium', trendColor)}>
              {data.change}
            </p>
          )}
        </div>
        <div className="rounded-lg bg-neutral p-2.5 text-primary">
          <IconComponent className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
};
