import { useEffect, useState, type FormEvent } from 'react';
import { Alert, Button, Input, Select } from '../../components/ui';
import type { DiningHall } from '../../types';
import { getTodayIst } from '../../utils/date';
import {
  validateOrderForm,
  type OrderFormErrors,
  type OrderFormValues,
} from '../../utils/validation';

interface OrderFormProps {
  diningHalls: DiningHall[];
  hallsLoading: boolean;
  hallsError: string | null;
  onRetryHalls: () => void;
  hasCartItems: boolean;
  isSubmitting?: boolean;
  submitError?: string | null;
  onValidatedSubmit?: (values: OrderFormValues) => void;
}

export function OrderForm({
  diningHalls,
  hallsLoading,
  hallsError,
  onRetryHalls,
  hasCartItems,
  isSubmitting = false,
  submitError = null,
  onValidatedSubmit,
}: OrderFormProps) {
  const [values, setValues] = useState<OrderFormValues>(() => ({
    pilgrimName: '',
    phone: '',
    diningHallId: '',
    mealDate: getTodayIst(),
  }));
  const [errors, setErrors] = useState<OrderFormErrors>({});
  const [statusNote, setStatusNote] = useState<string | null>(null);

  useEffect(() => {
    setValues((prev) => {
      const stillValid = diningHalls.some((hall) => hall.id === prev.diningHallId);
      if (stillValid) return prev;
      return {
        ...prev,
        diningHallId: diningHalls[0]?.id ?? '',
      };
    });
  }, [diningHalls]);

  const updateField = <K extends keyof OrderFormValues>(
    field: K,
    value: OrderFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (statusNote) {
      setStatusNote(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateOrderForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusNote(null);
      return;
    }

    if (!hasCartItems) {
      setStatusNote('Please add at least one meal coupon to your cart before ordering.');
      return;
    }

    setStatusNote(null);
    if (onValidatedSubmit) {
      onValidatedSubmit(values);
    } else {
      setStatusNote('Details look good. Ready to confirm your order.');
    }
  };

  return (
    <section
      aria-labelledby="order-form-heading"
      className="rounded-2xl border border-sandalwood-200 bg-surface p-5 shadow-card"
    >
      <h2 id="order-form-heading" className="font-display text-lg font-bold text-ink-900">
        Pilgrim Details
      </h2>
      <p className="mt-1 text-xs text-ink-600">
        Provide your details to reserve meal coupons at the selected dining hall.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
        <Input
          id="pilgrim-name"
          label="Pilgrim Name"
          type="text"
          autoComplete="name"
          required
          value={values.pilgrimName}
          onChange={(event) => updateField('pilgrimName', event.target.value)}
          error={errors.pilgrimName}
          placeholder="e.g., Aravind Nair"
          disabled={isSubmitting}
        />

        <Input
          id="pilgrim-phone"
          label="Phone Number"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={10}
          required
          value={values.phone}
          onChange={(event) =>
            updateField('phone', event.target.value.replace(/\D/g, '').slice(0, 10))
          }
          error={errors.phone}
          hint="10-digit Indian mobile number"
          placeholder="e.g., 9847012345"
          disabled={isSubmitting}
        />

        {hallsError ? (
          <Alert
            variant="error"
            title="Dining halls unavailable"
            message={hallsError}
            onRetry={onRetryHalls}
          />
        ) : (
          <Select
            id="dining-hall"
            label="Dining Hall"
            required
            value={values.diningHallId}
            onChange={(event) => updateField('diningHallId', event.target.value)}
            error={errors.diningHallId}
            aria-busy={hallsLoading}
            disabled={isSubmitting || hallsLoading || diningHalls.length === 0}
          >
            {hallsLoading && diningHalls.length === 0 ? (
              <option value="">Loading dining halls…</option>
            ) : diningHalls.length === 0 ? (
              <option value="">No dining halls available</option>
            ) : (
              diningHalls.map((hall) => (
                <option key={hall.id} value={hall.id}>
                  {hall.name}
                </option>
              ))
            )}
          </Select>
        )}

        <Input
          id="meal-date"
          label="Date of Meals"
          type="date"
          min={getTodayIst()}
          required
          value={values.mealDate}
          onChange={(event) => updateField('mealDate', event.target.value)}
          error={errors.mealDate}
          hint="Dates are validated in IST (Asia/Kolkata)"
          disabled={isSubmitting}
        />

        {submitError && (
          <Alert variant="error" title="Order could not be placed" message={submitError} />
        )}

        {statusNote && !submitError && (
          <Alert
            variant={hasCartItems ? 'success' : 'warning'}
            message={statusNote}
          />
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          disabled={isSubmitting || hallsLoading}
        >
          {isSubmitting ? 'Placing order…' : 'Place Order'}
        </Button>
      </form>
    </section>
  );
}
