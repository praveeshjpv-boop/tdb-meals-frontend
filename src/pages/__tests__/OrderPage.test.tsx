import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import * as mockApi from '../../api/mockApi';
import { CartProvider } from '../../features/cart/CartContext';
import { LanguageProvider } from '../../i18n';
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

describe('OrderPage — P1 Meals List', () => {
  it('auto-selects the first centre and renders meals including unavailable items as disabled', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);

    renderOrderPage();

    const centreSelect = await screen.findByLabelText(/pilgrim centre/i);
    expect(centreSelect).toHaveValue('centre-sannidhanam');

    expect(await screen.findByRole('heading', { name: 'Veg Lunch Thali' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Breakfast' })).toBeInTheDocument();

    const unavailableButton = screen.getByRole('button', {
      name: /paal payasam cup unavailable/i,
    });
    expect(unavailableButton).toBeDisabled();
  });

  it('filters meals case-insensitively when searching by name', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    renderOrderPage();
    await screen.findByText('Veg Lunch Thali');

    const searchInput = screen.getByLabelText(/search meals/i);
    await user.type(searchInput, 'lun');

    expect(screen.getByText('Veg Lunch Thali')).toBeInTheDocument();
    expect(screen.queryByText('Breakfast')).not.toBeInTheDocument();
    expect(screen.queryByText('Puttu & Kadala Curry')).not.toBeInTheDocument();
  });

  it('shows empty state when no meals match and clears search via button', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    renderOrderPage();
    await screen.findByText('Veg Lunch Thali');

    const searchInput = screen.getByLabelText(/search meals/i);
    await user.type(searchInput, 'pizza');

    expect(await screen.findByText(/no meals match/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /clear search/i }));
    expect(await screen.findByRole('heading', { name: 'Breakfast' })).toBeInTheDocument();
  });

  it('displays an error banner with retry when loading meals fails', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    const getMealsSpy = vi
      .spyOn(mockApi, 'getMeals')
      .mockRejectedValueOnce(new Error('Network timeout while fetching meals.'));

    renderOrderPage();

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/network timeout while fetching meals/i);

    await user.click(screen.getByRole('button', { name: /retry/i }));

    expect(await screen.findByText('Veg Lunch Thali')).toBeInTheDocument();
    expect(getMealsSpy).toHaveBeenCalledTimes(2);
    getMealsSpy.mockRestore();
  });
});
