import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  hoverable = false,
  className,
  children,
  ...rest
}) => {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-200 bg-card shadow-sm transition-all',
        hoverable && 'hover:border-accent hover:shadow-md',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
};
