import { isPastDateIst } from './date';

export interface OrderFormValues {
  pilgrimName: string;
  phone: string;
  diningHallId: string;
  mealDate: string;
}

export type OrderFormErrors = Partial<Record<keyof OrderFormValues, string>>;

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

export function validateOrderForm(values: OrderFormValues): OrderFormErrors {
  const errors: OrderFormErrors = {};

  const trimmedName = values.pilgrimName.trim();
  if (!trimmedName) {
    errors.pilgrimName = 'Please enter the pilgrim name.';
  } else if (trimmedName.length < 2) {
    errors.pilgrimName = 'Name must be at least 2 characters.';
  }

  const normalizedPhone = values.phone.trim();
  if (!normalizedPhone) {
    errors.phone = 'Please enter a 10-digit mobile number.';
  } else if (!INDIAN_MOBILE_REGEX.test(normalizedPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
  }

  if (!values.diningHallId) {
    errors.diningHallId = 'Please select a dining hall.';
  }

  if (!values.mealDate) {
    errors.mealDate = 'Please select the date of meals.';
  } else if (isPastDateIst(values.mealDate)) {
    errors.mealDate = 'Date of meals cannot be in the past (IST).';
  }

  return errors;
}
