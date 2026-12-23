import { useEffect, useMemo, useState } from 'react';
import { MapPin, Search, X } from 'lucide-react';
import { Alert, Input, Spinner } from '../components/ui';
import { CentreSelector } from '../features/meals/CentreSelector';
import { MealsList } from '../features/meals/MealsList';
import { useCentres } from '../features/meals/useCentres';
import { useMeals } from '../features/meals/useMeals';

export function OrderPage() {
  const { centres, isLoading: centresLoading, error: centresError, retry: retryCentres } =
    useCentres();
  const [selectedCentreId, setSelectedCentreId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const firstCentre = centres[0];
    if (!selectedCentreId && firstCentre) {
      setSelectedCentreId(firstCentre.id);
    }
  }, [centres, selectedCentreId]);

  const { meals, isLoading: mealsLoading, error: mealsError, retry: retryMeals } =
    useMeals(selectedCentreId);

  const selectedCentre = centres.find((centre) => centre.id === selectedCentreId);

  const filteredMeals = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    if (!trimmed) return meals;
    return meals.filter((meal) => meal.name.toLowerCase().includes(trimmed));
  }, [meals, searchQuery]);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-sandalwood-200 bg-surface p-5 shadow-card sm:p-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-700">
            Pure Sattvic Vegetarian Meals
          </p>
          <h1 className="font-display text-2xl font-bold leading-tight text-ink-900 sm:text-3xl">
            Meal Coupon Pre-Order
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-ink-600">
            Select your pilgrim centre to view daily vegetarian meal offerings prepared at
            Travancore Devaswom Board Annadana halls.
          </p>
        </div>

        {centresError ? (
          <div className="mt-5">
            <Alert
              variant="error"
              title="Could not load pilgrim centres"
              message={centresError}
              onRetry={retryCentres}
            />
          </div>
        ) : centresLoading && centres.length === 0 ? (
          <div className="mt-5">
            <Spinner label="Loading pilgrim centres…" />
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <CentreSelector
              centres={centres}
              selectedCentreId={selectedCentreId}
              onChange={(centreId) => {
                setSelectedCentreId(centreId);
                setSearchQuery('');
              }}
            />

            <div className="relative">
              <Input
                id="meal-search"
                label="Search Meals"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="e.g., Veg Lunch Thali, Breakfast"
                className="pl-10 pr-10"
              />
              <Search
                className="pointer-events-none absolute left-3 top-[40px] h-4 w-4 text-ink-500"
                aria-hidden="true"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear meal search"
                  className="absolute right-1.5 top-[31px] inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-500 hover:bg-sandalwood-100 hover:text-ink-900"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}

        {selectedCentre && (
          <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-ink-600">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-maroon-700" aria-hidden="true" />
            <span>
              {selectedCentre.location} — {selectedCentre.description}
            </span>
          </p>
        )}
      </section>

      <section aria-labelledby="meals-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="meals-heading" className="font-display text-xl font-bold text-ink-900">
            Available Meals
          </h2>
          {!mealsLoading && !mealsError && meals.length > 0 && (
            <p className="text-xs font-medium text-ink-600">
              Showing {filteredMeals.length} of {meals.length} meal options
            </p>
          )}
        </div>

        <MealsList
          meals={filteredMeals}
          totalCount={meals.length}
          searchQuery={searchQuery}
          isLoading={centresLoading || mealsLoading}
          error={mealsError}
          onRetry={retryMeals}
          onClearSearch={() => setSearchQuery('')}
        />
      </section>
    </div>
  );
}
