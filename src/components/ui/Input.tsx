import type { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  leftAdornment?: ReactNode;
  rightAdornment?: ReactNode;
}

export function Input({
  id,
  label,
  error,
  hint,
  leftAdornment,
  rightAdornment,
  className = '',
  required,
  ...rest
}: InputProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy =
    [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className="w-full space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-ink-900"
      >
        {label}
        {required && (
          <span className="ml-1 text-kumkum-700" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <div className="relative">
        {leftAdornment && (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ink-500">
            {leftAdornment}
          </span>
        )}
        <input
          id={id}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`w-full min-h-[44px] rounded-lg border bg-surface px-3.5 py-2 text-sm text-ink-900 placeholder:text-ink-500 transition-colors focus:border-maroon-700 focus:outline-none focus:ring-2 focus:ring-maroon-700/20 disabled:bg-sandalwood-100 disabled:text-ink-500 ${
            leftAdornment ? 'pl-10' : ''
          } ${rightAdornment ? 'pr-11' : ''} ${
            error
              ? 'border-kumkum-700 focus:border-kumkum-700 focus:ring-kumkum-700/20'
              : 'border-sandalwood-300'
          } ${className}`}
          {...rest}
        />
        {rightAdornment && (
          <span className="absolute inset-y-0 right-1 flex items-center">
            {rightAdornment}
          </span>
        )}
      </div>
      {hint && !error && (
        <p id={hintId} className="text-xs text-ink-600">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-kumkum-700">
          {error}
        </p>
      )}
    </div>
  );
}
