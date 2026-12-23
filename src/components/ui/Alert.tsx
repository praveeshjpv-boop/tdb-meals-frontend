import type { ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Info, RotateCw } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { Button } from './Button';

export type AlertVariant = 'error' | 'success' | 'info' | 'warning';

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  message: ReactNode;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}

const STYLES: Record<AlertVariant, string> = {
  error: 'bg-kumkum-50 border-kumkum-200 text-kumkum-700',
  success: 'bg-leaf-50 border-leaf-200 text-leaf-700',
  info: 'bg-sandalwood-100 border-sandalwood-200 text-ink-900',
  warning: 'bg-gold-50 border-gold-200 text-gold-700',
};

export function Alert({
  variant = 'info',
  title,
  message,
  onRetry,
  retryLabel,
  className = '',
}: AlertProps) {
  const { t } = useLanguage();
  const effectiveRetryLabel = retryLabel ?? t.common.retry;
  const Icon =
    variant === 'error'
      ? AlertCircle
      : variant === 'success'
        ? CheckCircle2
        : Info;

  return (
    <div
      role={variant === 'error' || variant === 'warning' ? 'alert' : 'status'}
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
      className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${STYLES[variant]} ${className}`}
    >
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div className="space-y-0.5 text-sm">
          {title && <p className="font-semibold">{title}</p>}
          <div className="text-ink-900/90">{message}</div>
        </div>
      </div>
      {onRetry && (
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          className="shrink-0 self-start sm:self-center"
        >
          <RotateCw className="h-4 w-4" aria-hidden="true" />
          {effectiveRetryLabel}
        </Button>
      )}
    </div>
  );
}
