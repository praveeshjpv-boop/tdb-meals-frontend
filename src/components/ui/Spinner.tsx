import { Loader2 } from 'lucide-react';
import { useLanguage } from '../../i18n';

interface SpinnerProps {
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function Spinner({
  label,
  size = 'md',
  className = '',
}: SpinnerProps) {
  const { t } = useLanguage();
  const effectiveLabel = label ?? t.common.loading;
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-6 w-6';
  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2.5 text-sm text-ink-600 ${className}`}
    >
      <Loader2 className={`${iconSize} animate-spin text-maroon-700`} aria-hidden="true" />
      <span>{effectiveLabel}</span>
    </div>
  );
}
