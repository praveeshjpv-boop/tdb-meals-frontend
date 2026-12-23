import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../../components/ui';
import { formatTemplate, useLanguage } from '../../i18n';

interface PaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export function Pagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  disabled = false,
}: PaginationProps) {
  const { t } = useLanguage();
  const startItem = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalItems);

  return (
    <nav
      aria-label={t.staff.paginationAria}
      className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-sandalwood-200 bg-surface px-4 py-3 shadow-card sm:flex-row"
    >
      <p className="text-center text-xs font-medium text-ink-600 sm:text-left">
        {formatTemplate(t.staff.showingRange, {
          start: startItem,
          end: endItem,
          total: totalItems,
        })}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.staff.previous}</span>
        </Button>

        <span
          aria-live="polite"
          className="px-2 text-xs font-semibold tabular-nums text-ink-900"
        >
          {formatTemplate(t.staff.pageIndicator, { page, totalPages })}
        </span>

        <Button
          variant="outline"
          size="sm"
          disabled={disabled || page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <span>{t.staff.next}</span>
          <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Button>
      </div>
    </nav>
  );
}
