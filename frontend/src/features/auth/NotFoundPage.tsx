import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileQuestion } from 'lucide-react';
import { Button } from '../../components/ui';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-4 text-center">
      <div className="mb-4 rounded-full bg-blue-50 p-4 text-action">
        <FileQuestion className="h-10 w-10" />
      </div>
      <p className="text-sm font-semibold uppercase tracking-wider text-action">
        404 Not Found
      </p>
      <h1 className="mt-2 text-2xl font-bold text-primary">Page Not Found</h1>
      <p className="mt-2 max-w-md text-sm text-slate-500">
        The page you are looking for does not exist or has been moved.
      </p>
      <Button className="mt-6" onClick={() => navigate('/')}>
        Back to Workspace
      </Button>
    </div>
  );
};
