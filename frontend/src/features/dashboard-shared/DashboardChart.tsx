import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Card } from '../../components/ui';
import { ChartPoint } from '../../types';
import { THEME } from '../../config/theme';

interface DashboardChartProps {
  title: string;
  primaryLabel: string;
  secondaryLabel: string;
  data: ChartPoint[];
}

export const DashboardChart: React.FC<DashboardChartProps> = ({
  title,
  primaryLabel,
  secondaryLabel,
  data,
}) => {
  return (
    <Card className="p-5">
      <h3 className="mb-4 text-base font-semibold text-primary">{title}</h3>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={THEME.neutral} />
            <XAxis dataKey="label" tick={{ fill: THEME.secondary, fontSize: 12 }} />
            <YAxis tick={{ fill: THEME.secondary, fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                borderRadius: '0.5rem',
                borderColor: THEME.neutral,
                fontSize: '12px',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar
              dataKey="primary"
              name={primaryLabel}
              fill={THEME.primary}
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="secondary"
              name={secondaryLabel}
              fill={THEME.secondary}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
