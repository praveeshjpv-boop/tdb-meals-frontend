import { useEffect, useMemo, useRef, useState } from 'react';
import { MapPin, Search, X } from 'lucide-react';
import { createOrder } from '../api/mockApi';
import { Alert, Button, Input, Modal, Spinner } from '../components/ui';
import { useCart } from '../features/cart/CartContext';
import { CartSummary } from '../features/cart/CartSummary';
import { OrderConfirmationCard } from '../features/cart/OrderConfirmationCard';
import { OrderForm } from '../features/cart/OrderForm';
import { useDiningHalls } from '../features/cart/useDiningHalls';
import { CentreSelector } from '../features/meals/CentreSelector';
import { MealsList } from '../features/meals/MealsList';
import { useCentres } from '../features/meals/useCentres';
import { useMeals } from '../features/meals/useMeals';
import type { Order } from '../types';
import type { OrderFormValues } from '../utils/validation';

export function OrderPage() {
  const { centres, isLoading: centresLoading, error: centresError, retry: retryCentres } =
    useCentres();
  const { items: cartItems, cartCentreId, addItem, clearCart, getItemQuantity } = useCart();

  const [selectedCentreId, setSelectedCentreId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [pendingCentreId, setPendingCentreId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [formResetKey, setFormResetKey] = useState(0);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (selectedCentreId || centres.length === 0) return;
    const savedCentre = cartCentreId
      ? centres.find((centre) => centre.id === cartCentreId)
      : undefined;
    const initialCentre = savedCentre ?? centres[0];
    if (initialCentre) {
      setSelectedCentreId(initialCentre.id);
    }
  }, [centres, cartCentreId, selectedCentreId]);

  const { meals, isLoading: mealsLoading, error: mealsError, retry: retryMeals } =
    useMeals(selectedCentreId);
  const {
    diningHalls,
    isLoading: hallsLoading,
    error: hallsError,
    retry: retryHalls,
  } = useDiningHalls(selectedCentreId);

  const selectedCentre = centres.find((centre) => centre.id === selectedCentreId);

  const filteredMeals = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    if (!trimmed) return meals;
    return meals.filter((meal) => meal.name.toLowerCase().includes(trimmed));
  }, [meals, searchQuery]);

  const handleCentreChange = (nextCentreId: string) => {
    if (nextCentreId === selectedCentreId) return;
    if (cartItems.length > 0) {
      setPendingCentreId(nextCentreId);
      return;
    }
    setSelectedCentreId(nextCentreId);
    setSearchQuery('');
  };

  const confirmCentreSwitch = () => {
    if (!pendingCentreId) return;
    clearCart();
    setSelectedCentreId(pendingCentreId);
    setSearchQuery('');
    setSubmitError(null);
    setPendingCentreId(null);
  };

  const handleOrderSubmit = async (values: OrderFormValues) => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const order = await createOrder({
        centreId: selectedCentreId,
        diningHallId: values.diningHallId,
        pilgrimName: values.pilgrimName,
        phone: values.phone,
        mealDate: values.mealDate,
        items: cartItems.map((item) => ({
          mealId: item.mealId,
          name: item.name,
          priceInr: item.priceInr,
          quantity: item.quantity,
        })),
      });

      clearCart();
      setConfirmedOrder(order);
      setFormResetKey((prev) => prev + 1);
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not confirm your order. Please try again.',
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handlePlaceAnotherOrder = () => {
    setConfirmedOrder(null);
    setSubmitError(null);
    setSearchQuery('');
  };

  const pendingCentreName =
    centres.find((centre) => centre.id === pendingCentreId)?.name ?? 'the selected centre';

  if (confirmedOrder) {
    return (
      <OrderConfirmationCard
        order={confirmedOrder}
        onPlaceAnotherOrder={handlePlaceAnotherOrder}
      />
    );
  }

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
            Select your pilgrim centre to browse vegetarian meals, build your cart, and
            pre-order coupons for Travancore Devaswom Board Annadana halls.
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
              onChange={handleCentreChange}
              disabled={isSubmitting}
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

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <section aria-labelledby="meals-heading" className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="meals-heading" className="font-display text-xl font-bold text-ink-900">
              Available Meals
            </h2>
            {!mealsLoading && !mealsError && meals.length > 0 && (
              <p aria-live="polite" className="text-xs font-medium text-ink-600">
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
            onAddToCart={addItem}
            getItemQuantity={getItemQuantity}
          />
        </section>

        <aside className="space-y-5 lg:sticky lg:top-24">
          <CartSummary disabled={isSubmitting} />
          <OrderForm
            key={formResetKey}
            diningHalls={diningHalls}
            hallsLoading={hallsLoading}
            hallsError={hallsError}
            onRetryHalls={retryHalls}
            hasCartItems={cartItems.length > 0}
            isSubmitting={isSubmitting}
            submitError={submitError}
            onValidatedSubmit={handleOrderSubmit}
          />
        </aside>
      </div>

      <Modal
        isOpen={Boolean(pendingCentreId)}
        onClose={() => setPendingCentreId(null)}
        title="Switch pilgrim centre?"
        description="Meals and dining halls are tied to a single pilgrim centre per order."
        footer={
          <>
            <Button variant="outline" onClick={() => setPendingCentreId(null)}>
              Keep current cart
            </Button>
            <Button variant="danger" onClick={confirmCentreSwitch}>
              Clear cart &amp; switch
            </Button>
          </>
        }
      >
        <p>
          Switching to <strong>{pendingCentreName}</strong> will clear the{' '}
          <strong>{cartItems.length}</strong> meal item{cartItems.length === 1 ? '' : 's'}{' '}
          currently in your cart.
        </p>
      </Modal>
    </div>
  );
}
