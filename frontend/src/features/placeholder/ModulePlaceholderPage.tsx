import React from 'react';
import { Card } from '../../components/ui';

interface ModulePlaceholderPageProps {
  title: string;
  description: string;
}

export const ModulePlaceholderPage: React.FC<ModulePlaceholderPageProps> = ({
  title,
  description,
}) => {
  return (
    <Card className="p-8 text-center">
      <h2 className="text-lg font-semibold text-primary">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </Card>
  );
};
