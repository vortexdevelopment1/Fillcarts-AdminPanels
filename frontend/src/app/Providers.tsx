import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from '../components/ui';

export const Providers: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <BrowserRouter>
      {children}
      <ToastContainer />
    </BrowserRouter>
  );
};
