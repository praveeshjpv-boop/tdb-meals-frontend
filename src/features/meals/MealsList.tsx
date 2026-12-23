import { Utensils } from 'lucide-react';
import { Alert, Button } from '../../components/ui';
import { formatTemplate, useLanguage } from '../../i18n';
import type { Meal } from '../../types';
import { MealCard } from './MealCard';
import { MealsSkeleton } from './MealsSkeleton';

interface MealsListProps {
  meals: Meal[];
  totalCount: number;
  searchQuery: string;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onClearSearch: () => void;
  onAddToCart?: (meal: Meal) => void;
  getItemQuantity?: (mealId: string) => number;
}

export function MealsList({
  meals,
  totalCount,
  searchQuery,
  isLoading,
  error,
  onRetry,
  onClearSearch,
  onAddToCart,
  getItemQuantity,
}: MealsListProps) {
  const { t } = useLanguage();

  if (isLoading) {
    return <MealsSkeleton />;
  }

  if (error) {
    return (
      <Alert
        variant="error"
        title={t.orderPage.mealsErrorTitle}
        message={error}
        onRetry={onRetry}
      />
    );
  }

  if (totalCount === 0) {
    return (
      <div className="rounded-2xl border border-sandalwood-200 bg-surface p-8 text-center">
        <Utensils className="mx-auto h-8 w-8 text-gold-700" aria-hidden="true" />
        <p className="mt-3 font-display text-lg font-semibold text-ink-900">
          {t.orderPage.emptyCentreTitle}
        </p>
        <p className="mt-1 text-sm text-ink-600">{t.orderPage.emptyCentreBody}</p>
      </div>
    );
  }

  if (meals.length === 0) {
    return (
      <div className="rounded-2xl border border-sandalwood-200 bg-surface p-8 text-center">
        <Utensils className="mx-auto h-8 w-8 text-gold-700" aria-hidden="true" />
        <p className="mt-3 font-display text-lg font-semibold text-ink-900">
          {formatTemplate(t.orderPage.emptySearchTitle, { query: searchQuery.trim() })}
        </p>
        <p className="mt-1 text-sm text-ink-600">{t.orderPage.emptySearchBody}</p>
        <div className="mt-4">
          <Button variant="outline" size="sm" onClick={onClearSearch}>
            {t.orderPage.clearSearchButton}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {meals.map((meal) => (
        <MealCard
          key={meal.id}
          meal={meal}
          quantityInCart={getItemQuantity?.(meal.id) ?? 0}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
