import type { ReactNode } from 'react';

export type BadgeVariant = 'gold' | 'leaf' | 'kumkum' | 'muted' | 'maroon';

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  gold: 'bg-gold-50 text-gold-700 border-gold-200',
  leaf: 'bg-leaf-50 text-leaf-700 border-leaf-200',
  kumkum: 'bg-kumkum-50 text-kumkum-700 border-kumkum-200',
  muted: 'bg-sandalwood-100 text-ink-600 border-sandalwood-200',
  maroon: 'bg-maroon-50 text-maroon-700 border-maroon-100',
};

export function Badge({ variant = 'muted', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
