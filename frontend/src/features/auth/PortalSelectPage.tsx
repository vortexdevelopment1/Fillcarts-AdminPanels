import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { PORTALS } from '../../config/portals';
import { useAuthStore } from './authStore';
import { getDefaultDashboardForRoles } from '../../config/permissions';

export const PortalSelectPage: React.FC = () => {
  const { isAuthenticated, user } = useAuthStore();

  if (isAuthenticated && user) {
    return <Navigate to={getDefaultDashboardForRoles(user.roles)} replace />;
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-x-hidden bg-primary px-4 py-8 font-sans text-background">
      {/* Faint decorative circle outlines in opposite corners */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full border border-secondary/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full border border-secondary/25"
      />

      {/* Compact centered header */}
      <header className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-secondary/20 px-3.5 py-1 text-xs font-medium text-background/90">
          <ShieldCheck className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
          <span>FillCarts Admin Panel</span>
        </div>

        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-background md:whitespace-nowrap md:text-5xl">
          Welcome to the Workspace
        </h1>

        <p className="mx-auto mt-2.5 max-w-lg text-base text-background/70">
          Select your portal to continue. Access is restricted based on your assigned role.
        </p>
      </header>

      {/* 2x2 Portal Grid */}
      <main className="relative z-10 mt-8 w-full max-w-4xl">
        <div className="grid auto-rows-fr grid-cols-1 gap-5 md:grid-cols-2">
          {PORTALS.map((portal) => {
            const IconComponent =
              (Icons[portal.icon] as React.ComponentType<{
                className?: string;
                strokeWidth?: number;
              }>) || Icons.Shield;

            return (
              <Link
                key={portal.id}
                to={`/login?role=${portal.id}`}
                className="group flex h-full flex-col rounded-2xl bg-background p-5 text-left shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:ring-2 hover:ring-secondary hover:ring-offset-2 hover:ring-offset-primary focus-visible:-translate-y-0.5 focus-visible:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0"
              >
                {/* Top row: icon tile + title/description + arrow circle */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-background transition-colors duration-200 group-hover:bg-secondary group-focus-visible:bg-secondary">
                    <IconComponent className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-semibold leading-snug text-primary">
                      {portal.label}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-sm leading-snug text-secondary">
                      {portal.description}
                    </p>
                  </div>

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-background group-focus-visible:bg-primary group-focus-visible:text-background">
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Chips row */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {portal.modules.slice(0, 4).map((mod) => (
                    <span
                      key={mod}
                      className="rounded-full bg-neutral px-2.5 py-1 text-xs font-medium text-secondary"
                    >
                      {mod}
                    </span>
                  ))}
                </div>

                {/* Bottom row */}
                <div className="mt-auto pt-3">
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:underline group-focus-visible:underline">
                    Open portal →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-8 text-center text-xs text-background/60">
        <p>Need access? Contact your system administrator.</p>
        <p className="mt-1">© FillCarts. Authorized personnel only.</p>
      </footer>
    </div>
  );
};
