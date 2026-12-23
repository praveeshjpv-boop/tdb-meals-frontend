import type { ValidationErrorKey } from '../i18n';
import { isPastDateIst } from './date';

export interface OrderFormValues {
  pilgrimName: string;
  phone: string;
  diningHallId: string;
  mealDate: string;
}

export type OrderFormErrors = Partial<Record<keyof OrderFormValues, ValidationErrorKey>>;

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

export function validateOrderForm(values: OrderFormValues): OrderFormErrors {
  const errors: OrderFormErrors = {};

  const trimmedName = values.pilgrimName.trim();
  if (!trimmedName) {
    errors.pilgrimName = 'requiredName';
  } else if (trimmedName.length < 2) {
    errors.pilgrimName = 'minName';
  }

  const normalizedPhone = values.phone.trim();
  if (!normalizedPhone) {
    errors.phone = 'requiredPhone';
  } else if (!INDIAN_MOBILE_REGEX.test(normalizedPhone)) {
    errors.phone = 'invalidPhone';
  }

  if (!values.diningHallId) {
    errors.diningHallId = 'requiredHall';
  }

  if (!values.mealDate) {
    errors.mealDate = 'requiredDate';
  } else if (isPastDateIst(values.mealDate)) {
    errors.mealDate = 'pastDate';
  }

  return errors;
}
