import React from 'react';

export const PageLoader: React.FC = () => (
  <div className="flex min-h-screen items-center justify-center bg-neutral">
    <div className="h-9 w-9 animate-spin rounded-full border-4 border-secondary/30 border-t-primary" />
  </div>
);
