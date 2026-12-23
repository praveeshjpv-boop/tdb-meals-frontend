import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../../components/ui';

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
  const startItem = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalItems);

  return (
    <nav
      aria-label="Orders pagination"
      className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-sandalwood-200 bg-surface px-4 py-3 shadow-card sm:flex-row"
    >
      <p className="text-xs font-medium text-ink-600">
        Showing <span className="font-semibold text-ink-900">{startItem}</span>–
        <span className="font-semibold text-ink-900">{endItem}</span> of{' '}
        <span className="font-semibold text-ink-900">{totalItems}</span> orders
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Previous</span>
        </Button>

        <span
          aria-live="polite"
          className="px-2 text-xs font-semibold tabular-nums text-ink-900"
        >
          Page {page} of {totalPages}
        </span>

        <Button
          variant="outline"
          size="sm"
          disabled={disabled || page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </nav>
  );
}
