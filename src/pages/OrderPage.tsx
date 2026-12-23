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
import { formatTemplate, useLanguage } from '../i18n';
import type { Order } from '../types';
import type { OrderFormValues } from '../utils/validation';

export function OrderPage() {
  const { t } = useLanguage();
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
          : t.orderForm.submitErrorTitle,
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
    centres.find((centre) => centre.id === pendingCentreId)?.name ?? '';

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
            {t.orderPage.eyebrow}
          </p>
          <h1 className="font-display text-2xl font-bold leading-tight text-ink-900 sm:text-3xl">
            {t.orderPage.title}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-ink-600">
            {t.orderPage.subtitle}
          </p>
        </div>

        {centresError ? (
          <div className="mt-5">
            <Alert
              variant="error"
              title={t.orderPage.centresErrorTitle}
              message={centresError}
              onRetry={retryCentres}
            />
          </div>
        ) : centresLoading && centres.length === 0 ? (
          <div className="mt-5">
            <Spinner label={t.orderPage.loadingCentres} />
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <CentreSelector
              centres={centres}
              selectedCentreId={selectedCentreId}
              onChange={handleCentreChange}
              disabled={isSubmitting}
            />

            <Input
              id="meal-search"
              label={t.orderPage.searchLabel}
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t.orderPage.searchPlaceholder}
              leftAdornment={<Search className="h-4 w-4" aria-hidden="true" />}
              rightAdornment={
                searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t.orderPage.clearSearchAria}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink-500 hover:bg-sandalwood-100 hover:text-ink-900"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : undefined
              }
            />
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
              {t.orderPage.mealsHeading}
            </h2>
            {!mealsLoading && !mealsError && meals.length > 0 && (
              <p aria-live="polite" className="text-xs font-medium text-ink-600">
                {formatTemplate(t.orderPage.showingMeals, {
                  shown: filteredMeals.length,
                  total: meals.length,
                })}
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
        title={t.orderPage.switchTitle}
        description={t.orderPage.switchDescription}
        footer={
          <>
            <Button variant="outline" onClick={() => setPendingCentreId(null)}>
              {t.orderPage.keepCart}
            </Button>
            <Button variant="danger" onClick={confirmCentreSwitch}>
              {t.orderPage.clearAndSwitch}
            </Button>
          </>
        }
      >
        <p>
          {formatTemplate(
            cartItems.length === 1
              ? t.orderPage.switchBodySingle
              : t.orderPage.switchBodyPlural,
            { centre: pendingCentreName, count: cartItems.length },
          )}
        </p>
      </Modal>
    </div>
  );
}
