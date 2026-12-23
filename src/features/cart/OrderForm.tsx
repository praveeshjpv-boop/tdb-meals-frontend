import { useEffect, useState, type FormEvent } from 'react';
import { Alert, Button, Input, Select } from '../../components/ui';
import { useLanguage } from '../../i18n';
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
  const { t } = useLanguage();
  const [values, setValues] = useState<OrderFormValues>(() => ({
    pilgrimName: '',
    phone: '',
    diningHallId: '',
    mealDate: getTodayIst(),
  }));
  const [errors, setErrors] = useState<OrderFormErrors>({});
  const [statusNoteKey, setStatusNoteKey] = useState<'emptyCart' | 'ready' | null>(
    null,
  );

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
    if (statusNoteKey) {
      setStatusNoteKey(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateOrderForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusNoteKey(null);
      return;
    }

    if (!hasCartItems) {
      setStatusNoteKey('emptyCart');
      return;
    }

    setStatusNoteKey(null);
    if (onValidatedSubmit) {
      onValidatedSubmit(values);
    } else {
      setStatusNoteKey('ready');
    }
  };

  return (
    <section
      aria-labelledby="order-form-heading"
      className="rounded-2xl border border-sandalwood-200 bg-surface p-5 shadow-card"
    >
      <h2 id="order-form-heading" className="font-display text-lg font-bold text-ink-900">
        {t.orderForm.heading}
      </h2>
      <p className="mt-1 text-xs text-ink-600">{t.orderForm.subtitle}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
        <Input
          id="pilgrim-name"
          label={t.orderForm.pilgrimNameLabel}
          type="text"
          autoComplete="name"
          required
          value={values.pilgrimName}
          onChange={(event) => updateField('pilgrimName', event.target.value)}
          error={errors.pilgrimName ? t.validation[errors.pilgrimName] : undefined}
          placeholder={t.orderForm.pilgrimNamePlaceholder}
          disabled={isSubmitting}
        />

        <Input
          id="pilgrim-phone"
          label={t.orderForm.phoneLabel}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={10}
          required
          value={values.phone}
          onChange={(event) =>
            updateField('phone', event.target.value.replace(/\D/g, '').slice(0, 10))
          }
          error={errors.phone ? t.validation[errors.phone] : undefined}
          hint={t.orderForm.phoneHint}
          placeholder={t.orderForm.phonePlaceholder}
          disabled={isSubmitting}
        />

        {hallsError ? (
          <Alert
            variant="error"
            title={t.orderForm.hallsErrorTitle}
            message={hallsError}
            onRetry={onRetryHalls}
          />
        ) : (
          <Select
            id="dining-hall"
            label={t.orderForm.diningHallLabel}
            required
            value={values.diningHallId}
            onChange={(event) => updateField('diningHallId', event.target.value)}
            error={errors.diningHallId ? t.validation[errors.diningHallId] : undefined}
            aria-busy={hallsLoading}
            disabled={isSubmitting || hallsLoading || diningHalls.length === 0}
          >
            {hallsLoading && diningHalls.length === 0 ? (
              <option value="">{t.orderForm.loadingHallsOption}</option>
            ) : diningHalls.length === 0 ? (
              <option value="">{t.orderForm.noHallsOption}</option>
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
          label={t.orderForm.mealDateLabel}
          type="date"
          min={getTodayIst()}
          required
          value={values.mealDate}
          onChange={(event) => updateField('mealDate', event.target.value)}
          error={errors.mealDate ? t.validation[errors.mealDate] : undefined}
          hint={t.orderForm.mealDateHint}
          disabled={isSubmitting}
        />

        {submitError && (
          <Alert
            variant="error"
            title={t.orderForm.submitErrorTitle}
            message={submitError}
          />
        )}

        {statusNoteKey && !submitError && (
          <Alert
            variant={statusNoteKey === 'ready' ? 'success' : 'warning'}
            message={
              statusNoteKey === 'ready'
                ? t.orderForm.validatedReady
                : t.orderForm.emptyCartWarning
            }
          />
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          disabled={isSubmitting || hallsLoading}
        >
          {isSubmitting ? t.orderForm.placingOrder : t.orderForm.placeOrder}
        </Button>
      </form>
    </section>
  );
}
