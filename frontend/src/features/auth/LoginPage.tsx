import React, { useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import * as Icons from 'lucide-react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Check,
  Loader2,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { useAuthStore } from './authStore';
import { getPortalBySlug } from '../../config/portals';
import { DEMO_ACCOUNTS_BY_ROLE } from '../../services/authService';
import { FormField, PasswordInput, useToastStore } from '../../components/ui';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const portalSlug = searchParams.get('role');
  const portal = getPortalBySlug(portalSlug);

  const { login, loading, error, clearError } = useAuthStore();
  const pushToast = useToastStore((s) => s.push);

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [capsLockOn, setCapsLockOn] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{
    identifier?: string;
    password?: string;
  }>({});

  const identifierRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  if (!portal) {
    return <Navigate to="/" replace />;
  }

  const PortalIcon =
    (Icons[portal.icon] as React.ComponentType<{ className?: string }>) ||
    Icons.Shield;
  const demoAccount = DEMO_ACCOUNTS_BY_ROLE[portal.loginRole];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    const trimmedIdentifier = identifier.trim();
    const nextErrors: { identifier?: string; password?: string } = {};

    if (!trimmedIdentifier) {
      nextErrors.identifier = 'Email or mobile number is required.';
    }
    if (!password) {
      nextErrors.password = 'Password is required.';
    }

    if (nextErrors.identifier || nextErrors.password) {
      setFieldErrors(nextErrors);
      if (nextErrors.identifier) {
        identifierRef.current?.focus();
      } else if (nextErrors.password) {
        passwordRef.current?.focus();
      }
      return;
    }

    setFieldErrors({});

    try {
      const redirectPath = await login({
        identifier: trimmedIdentifier,
        password,
        expectedRole: portal.loginRole,
        rememberMe,
      });
      navigate(redirectPath, { replace: true });
    } catch {
      // Error is handled in store
    }
  };

  const handleFillDemo = () => {
    clearError();
    setFieldErrors({});
    setIdentifier(demoAccount.email);
    setPassword('admin123');
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-x-hidden bg-neutral px-4 py-12 font-body text-primary">
      {/* Decorative background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/[0.08] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-secondary/[0.12] blur-3xl"
      />
      {/* Faint dotted pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:20px_20px]"
      />

      {/* Top-left back link */}
      <div className="relative z-10 mb-6 w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-secondary transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-neutral"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to portals</span>
        </Link>
      </div>

      {/* Main Auth Card */}
      <main className="relative z-10 w-full max-w-md animate-fade-rise overflow-hidden rounded-3xl border border-neutral bg-background shadow-xl shadow-primary/10 motion-reduce:animate-none">
        {/* 4px top gradient accent */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-primary to-secondary"
        />

        <div className="p-6 sm:p-10">
          {/* Header */}
          <header className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-background ring-8 ring-neutral">
              <PortalIcon className="h-7 w-7" aria-hidden="true" />
            </div>
            <span className="inline-block rounded-full bg-neutral px-3 py-1 text-xs font-medium text-primary">
              {portal.label}
            </span>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary">
              FillCarts Admin Portal
            </h1>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-secondary">
              Sign in to access the {portal.label} console.
            </p>
          </header>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <FormField
              label="Email or mobile number"
              htmlFor="login-identifier"
              error={fieldErrors.identifier}
              errorId="login-identifier-error"
            >
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary"
                  aria-hidden="true"
                />
                <input
                  ref={identifierRef}
                  id="login-identifier"
                  type="text"
                  autoComplete="username"
                  disabled={loading}
                  value={identifier}
                  onChange={(e) => {
                    clearError();
                    if (fieldErrors.identifier) {
                      setFieldErrors((prev) => ({ ...prev, identifier: undefined }));
                    }
                    setIdentifier(e.target.value);
                  }}
                  placeholder="name@fillcarts.internal"
                  aria-invalid={Boolean(fieldErrors.identifier)}
                  aria-describedby={
                    fieldErrors.identifier ? 'login-identifier-error' : undefined
                  }
                  className={`h-12 w-full rounded-xl border bg-background pl-10 pr-3.5 text-sm text-primary placeholder:text-secondary/60 transition-colors focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60 ${
                    fieldErrors.identifier
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10'
                      : 'border-secondary/30 focus:border-primary focus:ring-primary/10'
                  }`}
                />
              </div>
            </FormField>

            <FormField
              label="Password"
              htmlFor="login-password"
              error={fieldErrors.password}
              errorId="login-password-error"
              hint={
                capsLockOn ? (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-secondary">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Caps Lock is on</span>
                  </p>
                ) : null
              }
            >
              <PasswordInput
                ref={passwordRef}
                id="login-password"
                autoComplete="current-password"
                disabled={loading}
                value={password}
                onChange={(e) => {
                  clearError();
                  if (fieldErrors.password) {
                    setFieldErrors((prev) => ({ ...prev, password: undefined }));
                  }
                  setPassword(e.target.value);
                }}
                onCapsLockChange={setCapsLockOn}
                placeholder="Enter your password"
                hasError={Boolean(fieldErrors.password)}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={
                  fieldErrors.password ? 'login-password-error' : undefined
                }
              />
            </FormField>

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between gap-2 text-sm">
              <label className="inline-flex cursor-pointer select-none items-center gap-2.5 text-primary">
                <span className="relative flex h-4 w-4 items-center justify-center">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    disabled={loading}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="flex h-4 w-4 items-center justify-center rounded border border-secondary/40 bg-background transition-colors peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-secondary peer-focus-visible:ring-offset-2"
                  >
                    {rememberMe && (
                      <Check className="h-3 w-3 text-background" strokeWidth={3} />
                    )}
                  </span>
                </span>
                <span>Remember me</span>
              </label>

              <button
                type="button"
                disabled={loading}
                onClick={() =>
                  pushToast(
                    'success',
                    'Contact your system administrator to reset your password'
                  )
                }
                className="rounded text-sm font-medium text-secondary transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:opacity-50"
              >
                Forgot password?
              </button>
            </div>

            {/* Form-level error */}
            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-background transition-all hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>

          {/* Demo account helper */}
          <div className="mt-6 rounded-xl border border-secondary/15 bg-neutral p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-primary">Demo account</p>
                <p className="mt-1 truncate font-mono text-xs text-secondary">
                  {demoAccount.email}
                </p>
                <p className="font-mono text-xs text-secondary">admin123</p>
              </div>
              <button
                type="button"
                disabled={loading}
                onClick={handleFillDemo}
                className="shrink-0 rounded-lg border border-secondary/30 bg-background px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:border-primary hover:bg-neutral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary disabled:opacity-50"
              >
                Fill
              </button>
            </div>
            <p className="mt-2 text-[11px] text-secondary">
              Mock data, remove when backend is connected
            </p>
          </div>

          {/* Footer inside card */}
          <div className="mt-6 flex items-center justify-center gap-1.5 border-t border-neutral pt-5 text-center text-xs text-secondary">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Centralized authentication. Access is strictly audited.</span>
          </div>
        </div>
      </main>

      {/* Footer below card */}
      <footer className="relative z-10 mt-6 text-center text-xs text-secondary">
        © FillCarts. Authorized personnel only.
      </footer>
    </div>
  );
};
