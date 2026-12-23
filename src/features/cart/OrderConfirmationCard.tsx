import { CalendarDays, CheckCircle2, MapPin, ReceiptText } from 'lucide-react';
import { Button } from '../../components/ui';
import { useLanguage } from '../../i18n';
import type { Order } from '../../types';
import { formatInr } from '../../utils/currency';
import { formatDisplayDate } from '../../utils/date';

interface OrderConfirmationCardProps {
  order: Order;
  onPlaceAnotherOrder: () => void;
}

export function OrderConfirmationCard({
  order,
  onPlaceAnotherOrder,
}: OrderConfirmationCardProps) {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="order-confirmation-heading"
      role="status"
      aria-live="polite"
      className="mx-auto max-w-2xl rounded-2xl border border-leaf-200 bg-surface p-6 shadow-card sm:p-8"
    >
      <div className="flex flex-col items-center text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-leaf-200 bg-leaf-50 text-leaf-700">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-leaf-700">
          {t.confirmation.eyebrow}
        </p>
        <h2
          id="order-confirmation-heading"
          className="mt-1 font-display text-2xl font-bold text-ink-900 sm:text-3xl"
        >
          {t.confirmation.title}
        </h2>
        <p className="mt-2 max-w-md text-sm text-ink-600">
          {t.confirmation.subtitle}
        </p>
      </div>

      <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-sandalwood-200 bg-cream-50 p-4 sm:grid-cols-2 sm:p-5">
        <div>
          <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-600">
            <ReceiptText className="h-3.5 w-3.5 text-maroon-700" aria-hidden="true" />
            <span>{t.confirmation.orderNumber}</span>
          </dt>
          <dd className="mt-1 font-display text-xl font-bold tabular-nums text-maroon-800">
            {order.orderNumber}
          </dd>
        </div>

        <div>
          <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-600">
            <CalendarDays className="h-3.5 w-3.5 text-maroon-700" aria-hidden="true" />
            <span>{t.confirmation.mealDate}</span>
          </dt>
          <dd className="mt-1 text-base font-semibold text-ink-900">
            {formatDisplayDate(order.mealDate)}
          </dd>
        </div>

        <div className="sm:col-span-2">
          <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-600">
            <MapPin className="h-3.5 w-3.5 text-maroon-700" aria-hidden="true" />
            <span>{t.confirmation.diningHall}</span>
          </dt>
          <dd className="mt-1 text-base font-semibold text-ink-900">
            {order.diningHallName}
          </dd>
          <dd className="text-xs text-ink-600">{order.centreName}</dd>
        </div>
      </dl>

      <div className="mt-5 rounded-xl border border-sandalwood-200 bg-surface p-4">
        <h3 className="text-sm font-bold text-ink-900">
          {t.confirmation.summaryHeading}
        </h3>
        <ul className="mt-3 divide-y divide-sandalwood-200/70 text-sm">
          {order.items.map((item) => (
            <li key={item.mealId} className="flex items-baseline justify-between gap-3 py-2">
              <span className="text-ink-700">
                {item.quantity} × {item.name}
              </span>
              <span className="shrink-0 font-semibold tabular-nums text-ink-900">
                {formatInr(item.priceInr * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-baseline justify-between border-t border-sandalwood-200 pt-3">
          <span className="text-sm font-semibold text-ink-700">
            {t.confirmation.totalPaid}
          </span>
          <span
            data-testid="confirmed-order-total"
            className="font-display text-xl font-bold tabular-nums text-maroon-800"
          >
            {formatInr(order.totalAmountInr)}
          </span>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button variant="primary" size="lg" onClick={onPlaceAnotherOrder}>
          {t.confirmation.placeAnotherOrder}
        </Button>
      </div>
    </section>
  );
}
