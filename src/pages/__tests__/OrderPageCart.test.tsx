import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import * as mockApi from '../../api/mockApi';
import { CART_STORAGE_KEY, CartProvider } from '../../features/cart/CartContext';
import { LanguageProvider } from '../../i18n';
import { addDaysToIsoDate, getTodayIst } from '../../utils/date';
import { OrderPage } from '../OrderPage';

function renderOrderPage() {
  return render(
    <MemoryRouter>
      <LanguageProvider>
        <CartProvider>
          <OrderPage />
        </CartProvider>
      </LanguageProvider>
    </MemoryRouter>,
  );
}

describe('OrderPage — P2 Cart & Order Form', () => {
  it('computes INR total for 2 Veg Lunch Thali + 1 Breakfast as ₹160', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    renderOrderPage();
    await screen.findByRole('heading', { name: 'Veg Lunch Thali' });

    const addThali = screen.getByRole('button', { name: /add veg lunch thali to cart/i });
    const addBreakfast = screen.getByRole('button', { name: /add breakfast to cart/i });

    await user.click(addThali);
    await user.click(addThali);
    await user.click(addBreakfast);

    expect(screen.getByTestId('cart-grand-total')).toHaveTextContent('₹160');

    const stored = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY) ?? '[]');
    expect(stored).toHaveLength(2);
  });

  it('persists cart items across remount (simulated page refresh)', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    const firstMount = renderOrderPage();
    await screen.findByRole('heading', { name: 'Veg Lunch Thali' });

    await user.click(screen.getByRole('button', { name: /add veg lunch thali to cart/i }));
    await user.click(screen.getByRole('button', { name: /add breakfast to cart/i }));
    expect(screen.getByTestId('cart-grand-total')).toHaveTextContent('₹100');

    firstMount.unmount();

    renderOrderPage();
    await screen.findByRole('heading', { name: 'Veg Lunch Thali' });
    expect(screen.getByTestId('cart-grand-total')).toHaveTextContent('₹100');
  });

  it('shows inline validation errors for invalid name, phone, and past date', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    renderOrderPage();
    await screen.findByLabelText(/dining hall/i);

    const nameInput = screen.getByLabelText(/pilgrim name/i);
    const phoneInput = screen.getByLabelText(/phone number/i);
    const dateInput = screen.getByLabelText(/date of meals/i);

    await user.type(nameInput, 'A');
    await user.type(phoneInput, '12345');
    await user.clear(dateInput);
    await user.type(dateInput, addDaysToIsoDate(getTodayIst(), -2));

    await user.click(screen.getByRole('button', { name: /place order/i }));

    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(phoneInput).toHaveAttribute('aria-invalid', 'true');
    expect(dateInput).toHaveAttribute('aria-invalid', 'true');

    expect(screen.getByText(/at least 2 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/valid 10-digit indian mobile number/i)).toBeInTheDocument();
    expect(screen.getByText(/cannot be in the past/i)).toBeInTheDocument();
  });

  it('prompts before clearing cart when switching pilgrim centres', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    renderOrderPage();
    await screen.findByRole('heading', { name: 'Veg Lunch Thali' });
    await user.click(screen.getByRole('button', { name: /add veg lunch thali to cart/i }));

    const centreSelect = screen.getByLabelText(/pilgrim centre/i);
    await user.selectOptions(centreSelect, 'centre-pamba');

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText(/switch pilgrim centre\?/i)).toBeInTheDocument();

    await user.click(within(dialog).getByRole('button', { name: /clear cart & switch/i }));
    expect(centreSelect).toHaveValue('centre-pamba');
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });
});
