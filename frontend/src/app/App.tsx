import React, { useEffect } from 'react';
import { Providers } from './Providers';
import { AppRouter } from './router';
import { useAuthStore } from '../features/auth/authStore';
import { PageLoader } from '../components/ui';

export const App: React.FC = () => {
  const bootstrapping = useAuthStore((s) => s.bootstrapping);
  const bootstrap = useAuthStore((s) => s.bootstrap);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  return (
    <Providers>
      {bootstrapping ? <PageLoader /> : <AppRouter />}
    </Providers>
  );
};
