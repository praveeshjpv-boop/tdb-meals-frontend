import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import * as mockApi from '../../api/mockApi';
import { CART_STORAGE_KEY, CartProvider } from '../../features/cart/CartContext';
import { LanguageProvider } from '../../i18n';
import type { Order } from '../../types';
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

async function fillCartAndForm(user: ReturnType<typeof userEvent.setup>) {
  await screen.findByRole('heading', { name: 'Veg Lunch Thali' });
  await screen.findByLabelText(/dining hall/i);

  const addThali = screen.getByRole('button', { name: /add veg lunch thali to cart/i });
  const addBreakfast = screen.getByRole('button', { name: /add breakfast to cart/i });
  await user.click(addThali);
  await user.click(addThali);
  await user.click(addBreakfast);

  await user.type(screen.getByLabelText(/pilgrim name/i), 'Aravind Nair');
  await user.type(screen.getByLabelText(/phone number/i), '9847012345');
}

describe('OrderPage — P3 Order Confirmation & Idempotency', () => {
  it('calls createOrder only once when Place Order is double-clicked', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    let resolveOrder: ((value: Order) => void) | undefined;
    const createOrderSpy = vi.spyOn(mockApi, 'createOrder').mockImplementation(
      () =>
        new Promise<Order>((resolve) => {
          resolveOrder = resolve;
        }),
    );

    renderOrderPage();
    await fillCartAndForm(user);

    const submitButton = screen.getByRole('button', { name: /place order/i });
    await user.dblClick(submitButton);

    expect(createOrderSpy).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: /placing order/i })).toBeDisabled();

    resolveOrder?.({
      id: 'order-9999',
      orderNumber: 'TDB-9999',
      centreId: 'centre-sannidhanam',
      centreName: 'Sabarimala Sannidhanam',
      diningHallId: 'hall-sn-1',
      diningHallName: 'Malikappuram Annadana Mandapam',
      pilgrimName: 'Aravind Nair',
      phone: '9847012345',
      mealDate: '2026-12-23',
      items: [
        { mealId: 'meal-sn-3', name: 'Veg Lunch Thali', priceInr: 60, quantity: 2 },
        { mealId: 'meal-sn-1', name: 'Breakfast', priceInr: 40, quantity: 1 },
      ],
      totalAmountInr: 160,
      status: 'CONFIRMED',
      createdAt: new Date().toISOString(),
    });

    expect(await screen.findByText('TDB-9999')).toBeInTheDocument();
    expect(screen.getByText('Malikappuram Annadana Mandapam')).toBeInTheDocument();
    expect(screen.getByTestId('confirmed-order-total')).toHaveTextContent('₹160');
    expect(window.localStorage.getItem(CART_STORAGE_KEY)).toBeNull();

    createOrderSpy.mockRestore();
  });

  it('keeps cart and form values intact on error and succeeds on retry', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    const originalCreateOrder = mockApi.createOrder;
    const createOrderSpy = vi
      .spyOn(mockApi, 'createOrder')
      .mockRejectedValueOnce(new Error('Temporary network outage. Please retry.'))
      .mockImplementationOnce(originalCreateOrder);

    renderOrderPage();
    await fillCartAndForm(user);

    await user.click(screen.getByRole('button', { name: /place order/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/temporary network outage/i);

    // Cart and form values must remain intact
    expect(screen.getByTestId('cart-grand-total')).toHaveTextContent('₹160');
    expect(screen.getByLabelText(/pilgrim name/i)).toHaveValue('Aravind Nair');
    expect(screen.getByLabelText(/phone number/i)).toHaveValue('9847012345');

    // Retry succeeds
    await user.click(screen.getByRole('button', { name: /place order/i }));

    expect(await screen.findByText(/meal coupons reserved/i)).toBeInTheDocument();
    expect(screen.getByTestId('confirmed-order-total')).toHaveTextContent('₹160');
    expect(createOrderSpy).toHaveBeenCalledTimes(2);

    // Place another order returns to clean state
    await user.click(screen.getByRole('button', { name: /place another order/i }));
    expect(await screen.findByText(/your cart is empty/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/pilgrim name/i)).toHaveValue('');

    createOrderSpy.mockRestore();
  });
});
