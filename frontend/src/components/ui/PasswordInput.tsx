import React, { forwardRef, useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';

export interface PasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  hasError?: boolean;
  onCapsLockChange?: (isOn: boolean) => void;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ hasError = false, onCapsLockChange, className = '', onKeyDown, onKeyUp, onFocus, ...props }, ref) => {
    const [visible, setVisible] = useState(false);

    const checkCapsLock = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (typeof e.getModifierState === 'function') {
        onCapsLockChange?.(e.getModifierState('CapsLock'));
      }
    };

    return (
      <div className="relative">
        <Lock
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary"
          aria-hidden="true"
        />
        <input
          ref={ref}
          type={visible ? 'text' : 'password'}
          onKeyDown={(e) => {
            checkCapsLock(e);
            onKeyDown?.(e);
          }}
          onKeyUp={(e) => {
            checkCapsLock(e);
            onKeyUp?.(e);
          }}
          onFocus={(e) => {
            onFocus?.(e);
          }}
          className={`h-12 w-full rounded-xl border bg-background pl-10 pr-11 text-sm text-primary placeholder:text-secondary/60 transition-colors focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60 ${
            hasError
              ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10'
              : 'border-secondary/30 focus:border-primary focus:ring-primary/10'
          } ${className}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          disabled={props.disabled}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-secondary transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary disabled:pointer-events-none disabled:opacity-50"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';
