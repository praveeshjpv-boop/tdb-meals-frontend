import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '../../components/ui';
import { formatTemplate, useLanguage } from '../../i18n';
import { formatInr } from '../../utils/currency';
import { useCart } from './CartContext';

interface CartSummaryProps {
  disabled?: boolean;
}

export function CartSummary({ disabled = false }: CartSummaryProps) {
  const { t } = useLanguage();
  const {
    items,
    totalItems,
    totalAmountInr,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
  } = useCart();

  return (
    <section
      aria-labelledby="cart-heading"
      className="rounded-2xl border border-sandalwood-200 bg-surface p-5 shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sandalwood-200 pb-3">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 shrink-0 text-maroon-700" aria-hidden="true" />
          <h2 id="cart-heading" className="font-display text-lg font-bold text-ink-900">
            {t.cart.heading}
          </h2>
          {totalItems > 0 && (
            <span className="inline-flex min-w-[24px] items-center justify-center rounded-full bg-maroon-700 px-2 py-0.5 text-xs font-semibold tabular-nums text-surface">
              {totalItems}
            </span>
          )}
        </div>
        {items.length > 0 && (
          <button
            type="button"
            disabled={disabled}
            onClick={clearCart}
            className="text-xs font-semibold text-kumkum-700 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t.cart.clearAll}
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="py-6 text-center text-sm text-ink-600">
          <p>{t.cart.emptyTitle}</p>
          <p className="mt-1 text-xs">{t.cart.emptySubtitle}</p>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <ul className="divide-y divide-sandalwood-200/80">
            {items.map((item) => (
              <li key={item.mealId} className="space-y-2.5 py-3 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold leading-snug text-ink-900">{item.name}</p>
                    <p className="text-xs tabular-nums text-ink-600">
                      {formatTemplate(t.cart.eachLabel, {
                        price: formatInr(item.priceInr),
                      })}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-bold tabular-nums text-maroon-800">
                    {formatInr(item.priceInr * item.quantity)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1 rounded-lg border border-sandalwood-300 bg-cream-50 p-0.5">
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={disabled}
                      onClick={() => decrementItem(item.mealId)}
                      aria-label={formatTemplate(t.cart.decreaseQtyAria, {
                        name: item.name,
                      })}
                      className="h-11 w-11 min-h-[44px] px-0 text-ink-900 hover:bg-sandalwood-100"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <span
                      aria-label={formatTemplate(t.cart.quantityAria, {
                        name: item.name,
                      })}
                      className="min-w-[28px] text-center text-sm font-semibold tabular-nums text-ink-900"
                    >
                      {item.quantity}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={disabled}
                      onClick={() => incrementItem(item.mealId)}
                      aria-label={formatTemplate(t.cart.increaseQtyAria, {
                        name: item.name,
                      })}
                      className="h-11 w-11 min-h-[44px] px-0 text-ink-900 hover:bg-sandalwood-100"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>

                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => removeItem(item.mealId)}
                    aria-label={formatTemplate(t.cart.removeAria, {
                      name: item.name,
                    })}
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2.5 text-xs font-semibold text-kumkum-700 hover:bg-kumkum-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.cart.remove}</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex items-baseline justify-between border-t border-sandalwood-200 pt-3">
            <span className="text-sm font-semibold text-ink-700">
              {t.cart.orderTotal}
            </span>
            <span
              data-testid="cart-grand-total"
              className="font-display text-xl font-bold tabular-nums text-maroon-800"
            >
              {formatInr(totalAmountInr)}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
