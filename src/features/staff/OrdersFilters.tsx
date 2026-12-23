import { RotateCcw } from 'lucide-react';
import { Button, Input, Select } from '../../components/ui';
import { useLanguage } from '../../i18n';
import type { OrderStatus } from '../../types';

interface OrdersFiltersProps {
  date: string;
  status: OrderStatus | 'ALL';
  phoneInput: string;
  onDateChange: (date: string) => void;
  onStatusChange: (status: OrderStatus | 'ALL') => void;
  onPhoneChange: (phone: string) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

export function OrdersFilters({
  date,
  status,
  phoneInput,
  onDateChange,
  onStatusChange,
  onPhoneChange,
  onReset,
  hasActiveFilters,
}: OrdersFiltersProps) {
  const { t } = useLanguage();

  return (
    <section
      aria-label={t.staff.filtersAria}
      className="rounded-2xl border border-sandalwood-200 bg-surface p-4 shadow-card sm:p-5"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
        <Input
          id="filter-date"
          label={t.staff.filterDateLabel}
          type="date"
          value={date}
          onChange={(event) => onDateChange(event.target.value)}
        />

        <Select
          id="filter-status"
          label={t.staff.filterStatusLabel}
          value={status}
          onChange={(event) => onStatusChange(event.target.value as OrderStatus | 'ALL')}
        >
          <option value="ALL">{t.staff.statusAll}</option>
          <option value="CONFIRMED">{t.statuses.CONFIRMED}</option>
          <option value="CANCELLED">{t.statuses.CANCELLED}</option>
        </Select>

        <Input
          id="filter-phone"
          label={t.staff.filterPhoneLabel}
          type="search"
          inputMode="numeric"
          placeholder={t.staff.filterPhonePlaceholder}
          value={phoneInput}
          onChange={(event) => onPhoneChange(event.target.value.replace(/[^\d]/g, ''))}
        />

        <Button
          variant="outline"
          onClick={onReset}
          disabled={!hasActiveFilters}
          className="w-full lg:w-auto"
        >
          <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.common.reset}</span>
        </Button>
      </div>
    </section>
  );
}
