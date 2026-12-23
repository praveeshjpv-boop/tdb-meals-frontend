import { Clock, Plus } from 'lucide-react';
import { Badge, Button } from '../../components/ui';
import { formatTemplate, useLanguage } from '../../i18n';
import type { Meal } from '../../types';
import { formatInr } from '../../utils/currency';

interface MealCardProps {
  meal: Meal;
  quantityInCart?: number;
  onAddToCart?: (meal: Meal) => void;
}

export function MealCard({ meal, quantityInCart = 0, onAddToCart }: MealCardProps) {
  const { t } = useLanguage();
  const isAvailable = meal.active;

  return (
    <article
      className={`flex h-full flex-col justify-between rounded-2xl border p-5 transition-shadow ${
        isAvailable
          ? 'border-sandalwood-200 bg-surface shadow-card hover:shadow-elevated'
          : 'border-sandalwood-200 bg-sandalwood-100/70 opacity-85'
      }`}
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant={isAvailable ? 'gold' : 'muted'}>
            {t.categories[meal.category]}
          </Badge>
          {!isAvailable ? (
            <Badge variant="muted">{t.orderPage.unavailable}</Badge>
          ) : quantityInCart > 0 ? (
            <Badge variant="maroon">
              {formatTemplate(t.orderPage.inCartBadge, { count: quantityInCart })}
            </Badge>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <h3 className="font-display text-lg font-bold leading-snug text-ink-900">
            {meal.name}
          </h3>
          <p className="text-sm leading-relaxed text-ink-600">{meal.description}</p>
        </div>

        <p className="flex items-center gap-1.5 text-xs font-medium text-ink-600">
          <Clock className="h-3.5 w-3.5 shrink-0 text-gold-700" aria-hidden="true" />
          <span>{meal.servingWindow}</span>
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-sandalwood-200/70 pt-4">
        <span className="text-lg font-bold tabular-nums text-maroon-800">
          {formatInr(meal.priceInr)}
        </span>
        <Button
          variant={isAvailable ? 'primary' : 'outline'}
          size="sm"
          disabled={!isAvailable}
          onClick={() => onAddToCart?.(meal)}
          aria-label={
            isAvailable
              ? formatTemplate(t.orderPage.addMealAria, { name: meal.name })
              : formatTemplate(t.orderPage.unavailableAria, { name: meal.name })
          }
        >
          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{isAvailable ? t.orderPage.addToCart : t.orderPage.unavailable}</span>
        </Button>
      </div>
    </article>
  );
}
