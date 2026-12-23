import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';
import { Alert, Button, Spinner } from '../components/ui';
import { CancelOrderModal } from '../features/staff/CancelOrderModal';
import { OrdersFilters } from '../features/staff/OrdersFilters';
import { OrdersList } from '../features/staff/OrdersList';
import { Pagination } from '../features/staff/Pagination';
import { useStaffOrders } from '../features/staff/useStaffOrders';
import { formatTemplate, useLanguage } from '../i18n';
import type { Order, OrderStatus } from '../types';

const PAGE_SIZE = 10;

function parseStatusParam(value: string | null): OrderStatus | 'ALL' {
  if (value === 'CONFIRMED' || value === 'CANCELLED') return value;
  return 'ALL';
}

function parsePageParam(value: string | null): number {
  const num = Number(value);
  return Number.isInteger(num) && num >= 1 ? num : 1;
}

export function StaffOrdersPage() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const date = searchParams.get('date') ?? '';
  const status = parseStatusParam(searchParams.get('status'));
  const phoneParam = searchParams.get('phone') ?? '';
  const page = parsePageParam(searchParams.get('page'));

  const [phoneInput, setPhoneInput] = useState(phoneParam);

  const [orderToCancel, setOrderToCancel] = useState<Order | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);
  const [cancelError, setCancelError] = useState<string | null>(null);
  const [cancelledOrder, setCancelledOrder] = useState<{
    orderNumber: string;
    pilgrimName: string;
  } | null>(null);

  const updateParams = useCallback(
    (updates: {
      date?: string;
      status?: OrderStatus | 'ALL';
      phone?: string;
      page?: number;
    }) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);

          if (updates.date !== undefined) {
            if (updates.date) next.set('date', updates.date);
            else next.delete('date');
          }

          if (updates.status !== undefined) {
            if (updates.status !== 'ALL') next.set('status', updates.status);
            else next.delete('status');
          }

          if (updates.phone !== undefined) {
            if (updates.phone) next.set('phone', updates.phone);
            else next.delete('phone');
          }

          if (updates.page !== undefined) {
            if (updates.page > 1) next.set('page', String(updates.page));
            else next.delete('page');
          }

          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  // Keep input synced when URL changes externally (e.g., reset button or back navigation)
  useEffect(() => {
    setPhoneInput(phoneParam);
  }, [phoneParam]);

  // Debounce user typing into URL params without letting stale values overwrite URL resets
  useEffect(() => {
    if (phoneInput === phoneParam) return;
    const timerId = setTimeout(() => {
      updateParams({ phone: phoneInput, page: 1 });
    }, 300);
    return () => clearTimeout(timerId);
  }, [phoneInput, phoneParam, updateParams]);

  const { data, isLoading, error, retry, cancelOrderInPlace } = useStaffOrders({
    date: date || undefined,
    status,
    phone: phoneParam || undefined,
    page,
    pageSize: PAGE_SIZE,
  });

  const hasActiveFilters = Boolean(date || status !== 'ALL' || phoneInput);

  const handleResetFilters = () => {
    setPhoneInput('');
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const handleConfirmCancel = async () => {
    if (!orderToCancel) return;
    setIsCancelling(true);
    setCancelError(null);
    setCancelledOrder(null);

    try {
      const updated = await cancelOrderInPlace(orderToCancel.id);
      setCancelledOrder({
        orderNumber: updated.orderNumber,
        pilgrimName: updated.pilgrimName,
      });
      setOrderToCancel(null);
    } catch (err: unknown) {
      setCancelError(
        err instanceof Error ? err.message : t.staff.ordersErrorTitle,
      );
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold-700">
          {t.staff.eyebrow}
        </p>
        <h1 className="font-display text-2xl font-bold leading-tight text-ink-900 sm:text-3xl">
          {t.staff.title}
        </h1>
        <p className="max-w-2xl text-sm text-ink-600">{t.staff.subtitle}</p>
      </section>

      <OrdersFilters
        date={date}
        status={status}
        phoneInput={phoneInput}
        onDateChange={(nextDate) => updateParams({ date: nextDate, page: 1 })}
        onStatusChange={(nextStatus) => updateParams({ status: nextStatus, page: 1 })}
        onPhoneChange={(nextPhone) => setPhoneInput(nextPhone)}
        onReset={handleResetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {cancelledOrder && (
        <Alert
          variant="success"
          message={formatTemplate(t.staff.cancelledSuccess, cancelledOrder)}
        />
      )}

      {error ? (
        <Alert
          variant="error"
          title={t.staff.ordersErrorTitle}
          message={error}
          onRetry={retry}
        />
      ) : isLoading && !data ? (
        <div className="rounded-2xl border border-sandalwood-200 bg-surface p-10 text-center shadow-card">
          <Spinner label={t.staff.loadingOrders} />
        </div>
      ) : !data || data.items.length === 0 ? (
        <div className="rounded-2xl border border-sandalwood-200 bg-surface p-8 text-center shadow-card">
          <ClipboardList className="mx-auto h-8 w-8 text-gold-700" aria-hidden="true" />
          <p className="mt-3 font-display text-lg font-semibold text-ink-900">
            {t.staff.emptyTitle}
          </p>
          <p className="mt-1 text-sm text-ink-600">{t.staff.emptySubtitle}</p>
          {hasActiveFilters && (
            <div className="mt-4">
              <Button variant="outline" size="sm" onClick={handleResetFilters}>
                {t.staff.resetFilters}
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className={`space-y-4 ${isLoading ? 'opacity-70 transition-opacity' : ''}`}>
          <OrdersList
            orders={data.items}
            onRequestCancel={(order) => {
              setCancelError(null);
              setOrderToCancel(order);
            }}
          />

          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            totalItems={data.total}
            pageSize={data.pageSize}
            disabled={isLoading}
            onPageChange={(nextPage) => updateParams({ page: nextPage })}
          />
        </div>
      )}

      <CancelOrderModal
        order={orderToCancel}
        isCancelling={isCancelling}
        error={cancelError}
        onClose={() => {
          setOrderToCancel(null);
          setCancelError(null);
        }}
        onConfirm={handleConfirmCancel}
      />
    </div>
  );
}
