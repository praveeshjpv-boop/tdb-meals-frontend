import { RotateCcw } from 'lucide-react';
import { Button, Input, Select } from '../../components/ui';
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
  return (
    <section
      aria-label="Filter orders"
      className="rounded-2xl border border-sandalwood-200 bg-surface p-4 shadow-card sm:p-5"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
        <Input
          id="filter-date"
          label="Meal Date"
          type="date"
          value={date}
          onChange={(event) => onDateChange(event.target.value)}
        />

        <Select
          id="filter-status"
          label="Status"
          value={status}
          onChange={(event) => onStatusChange(event.target.value as OrderStatus | 'ALL')}
        >
          <option value="ALL">All statuses</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="CANCELLED">Cancelled</option>
        </Select>

        <Input
          id="filter-phone"
          label="Phone Number"
          type="search"
          inputMode="numeric"
          placeholder="Search by phone digits"
          value={phoneInput}
          onChange={(event) => onPhoneChange(event.target.value.replace(/[^\d]/g, ''))}
        />

        <Button
          variant="outline"
          onClick={onReset}
          disabled={!hasActiveFilters}
          className="w-full lg:w-auto"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Reset</span>
        </Button>
      </div>
    </section>
  );
}
