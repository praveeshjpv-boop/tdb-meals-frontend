import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-maroon-700 text-surface border border-maroon-700 hover:bg-maroon-800 active:bg-maroon-900 disabled:bg-sandalwood-200 disabled:border-sandalwood-200 disabled:text-ink-500',
  secondary:
    'bg-gold-50 text-gold-700 border border-gold-200 hover:bg-gold-200/60 disabled:bg-sandalwood-100 disabled:border-sandalwood-200 disabled:text-ink-500',
  outline:
    'bg-surface text-ink-900 border border-sandalwood-300 hover:bg-sandalwood-100 disabled:bg-sandalwood-100 disabled:text-ink-500',
  ghost:
    'bg-transparent text-maroon-700 border border-transparent hover:bg-maroon-50 disabled:text-ink-500',
  danger:
    'bg-kumkum-700 text-surface border border-kumkum-700 hover:bg-[#821a1a] disabled:bg-sandalwood-200 disabled:border-sandalwood-200 disabled:text-ink-500',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-3 py-1.5 text-sm',
  md: 'min-h-[44px] px-4 py-2 text-sm',
  lg: 'min-h-[48px] px-5 py-2.5 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon-700 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
