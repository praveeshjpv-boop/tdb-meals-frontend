import { Utensils } from 'lucide-react';
import type { Meal } from '../../types';
import { Alert, Button } from '../../components/ui';
import { MealCard } from './MealCard';
import { MealsSkeleton } from './MealsSkeleton';

interface MealsListProps {
  meals: Meal[];
  searchQuery: string;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onClearSearch: () => void;
  onAddToCart?: (meal: Meal) => void;
}

export function MealsList({
  meals,
  searchQuery,
  isLoading,
  error,
  onRetry,
  onClearSearch,
  onAddToCart,
}: MealsListProps) {
  if (isLoading) {
    return <MealsSkeleton />;
  }

  if (error) {
    return (
      <Alert
        variant="error"
        title="Could not load meals"
        message={error}
        onRetry={onRetry}
      />
    );
  }

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const filteredMeals = trimmedQuery
    ? meals.filter((meal) => meal.name.toLowerCase().includes(trimmedQuery))
    : meals;

  if (meals.length === 0) {
    return (
      <div className="rounded-2xl border border-sandalwood-200 bg-surface p-8 text-center">
        <Utensils className="mx-auto h-8 w-8 text-gold-700" aria-hidden="true" />
        <p className="mt-3 font-display text-lg font-semibold text-ink-900">
          No meals listed for this centre
        </p>
        <p className="mt-1 text-sm text-ink-600">
          Please select another pilgrim centre or try again later.
        </p>
      </div>
    );
  }

  if (filteredMeals.length === 0) {
    return (
      <div className="rounded-2xl border border-sandalwood-200 bg-surface p-8 text-center">
        <Utensils className="mx-auto h-8 w-8 text-gold-700" aria-hidden="true" />
        <p className="mt-3 font-display text-lg font-semibold text-ink-900">
          No meals match &ldquo;{searchQuery.trim()}&rdquo;
        </p>
        <p className="mt-1 text-sm text-ink-600">
          Try a different keyword or clear the search filter to browse all meals.
        </p>
        <div className="mt-4">
          <Button variant="outline" size="sm" onClick={onClearSearch}>
            Clear search
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {filteredMeals.map((meal) => (
        <MealCard key={meal.id} meal={meal} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}
