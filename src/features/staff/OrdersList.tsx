import { Badge, Button } from '../../components/ui';
import { formatTemplate, useLanguage } from '../../i18n';
import type { Order } from '../../types';
import { formatInr } from '../../utils/currency';
import { formatDisplayDate } from '../../utils/date';

interface OrdersListProps {
  orders: Order[];
  onRequestCancel: (order: Order) => void;
}

function summarizeMeals(order: Order): string {
  return order.items.map((item) => `${item.quantity}× ${item.name}`).join(', ');
}

export function OrdersList({ orders, onRequestCancel }: OrdersListProps) {
  const { t } = useLanguage();

  return (
    <>
      {/* Mobile stacked cards (< md) */}
      <div className="space-y-3 md:hidden">
        {orders.map((order) => (
          <article
            key={order.id}
            className="rounded-2xl border border-sandalwood-200 bg-surface p-4 shadow-card"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-ink-900">
                  {order.pilgrimName}
                </p>
                <p className="text-xs font-medium tabular-nums text-ink-600">
                  {order.orderNumber} · {formatDisplayDate(order.mealDate)}
                </p>
              </div>
              <Badge variant={order.status === 'CONFIRMED' ? 'leaf' : 'kumkum'}>
                {t.statuses[order.status]}
              </Badge>
            </div>

            <dl className="mt-3 space-y-1.5 border-t border-sandalwood-200/70 pt-3 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-ink-600">{t.staff.mobilePhone}</dt>
                <dd className="font-medium tabular-nums text-ink-900">{order.phone}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-600">
                  {t.staff.mobileMeals}
                </dt>
                <dd className="text-ink-800">{summarizeMeals(order)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 pt-1">
                <dt className="font-semibold text-ink-700">{t.staff.mobileTotal}</dt>
                <dd className="font-display text-lg font-bold tabular-nums text-maroon-800">
                  {formatInr(order.totalAmountInr)}
                </dd>
              </div>
            </dl>

            {order.status === 'CONFIRMED' && (
              <div className="mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  onClick={() => onRequestCancel(order)}
                  aria-label={formatTemplate(t.staff.cancelOrderAria, {
                    orderNumber: order.orderNumber,
                    pilgrimName: order.pilgrimName,
                  })}
                  className="border-kumkum-200 text-kumkum-700 hover:bg-kumkum-50"
                >
                  {t.staff.cancelOrder}
                </Button>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Desktop table (md+) */}
      <div className="hidden overflow-x-auto rounded-2xl border border-sandalwood-200 bg-surface shadow-card md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-sandalwood-200 bg-sandalwood-100/70 text-xs font-semibold uppercase tracking-wider text-ink-700">
              <th scope="col" className="px-4 py-3">
                {t.staff.tableDate}
              </th>
              <th scope="col" className="px-4 py-3">
                {t.staff.tablePilgrim}
              </th>
              <th scope="col" className="px-4 py-3">
                {t.staff.tablePhone}
              </th>
              <th scope="col" className="px-4 py-3">
                {t.staff.tableMeals}
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                {t.staff.tableTotal}
              </th>
              <th scope="col" className="px-4 py-3">
                {t.staff.tableStatus}
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                {t.staff.tableAction}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sandalwood-200/80">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-cream-50/70">
                <td className="whitespace-nowrap px-4 py-3 align-top">
                  <div className="font-medium text-ink-900">
                    {formatDisplayDate(order.mealDate)}
                  </div>
                  <div className="text-xs tabular-nums text-ink-500">
                    {order.orderNumber}
                  </div>
                </td>
                <td className="px-4 py-3 align-top">
                  <div className="font-semibold text-ink-900">{order.pilgrimName}</div>
                  <div className="text-xs text-ink-600">{order.diningHallName}</div>
                </td>
                <td className="whitespace-nowrap px-4 py-3 align-top tabular-nums text-ink-800">
                  {order.phone}
                </td>
                <td className="max-w-xs px-4 py-3 align-top text-ink-700">
                  {summarizeMeals(order)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right align-top font-semibold tabular-nums text-maroon-800">
                  {formatInr(order.totalAmountInr)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 align-top">
                  <Badge variant={order.status === 'CONFIRMED' ? 'leaf' : 'kumkum'}>
                    {t.statuses[order.status]}
                  </Badge>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right align-top">
                  {order.status === 'CONFIRMED' ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onRequestCancel(order)}
                      aria-label={formatTemplate(t.staff.cancelOrderAria, {
                        orderNumber: order.orderNumber,
                        pilgrimName: order.pilgrimName,
                      })}
                      className="border-kumkum-200 text-kumkum-700 hover:bg-kumkum-50"
                    >
                      {t.staff.cancel}
                    </Button>
                  ) : (
                    <span className="text-xs text-ink-500">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
