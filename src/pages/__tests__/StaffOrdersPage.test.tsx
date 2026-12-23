import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import * as mockApi from '../../api/mockApi';
import { LanguageProvider } from '../../i18n';
import { StaffOrdersPage } from '../StaffOrdersPage';

function renderStaffOrdersPage(initialEntry = '/staff/orders') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <LanguageProvider>
        <Routes>
          <Route path="/staff/orders" element={<StaffOrdersPage />} />
        </Routes>
      </LanguageProvider>
    </MemoryRouter>,
  );
}

describe('StaffOrdersPage — P4 Orders List', () => {
  it('loads paginated orders and resets to page 1 when status filter changes', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    renderStaffOrdersPage();

    expect(await screen.findByText(/page 1 of 5/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /next/i }));
    expect(await screen.findByText(/page 2 of 5/i)).toBeInTheDocument();

    const statusSelect = screen.getByLabelText(/status/i);
    await user.selectOptions(statusSelect, 'CANCELLED');

    expect(await screen.findByText(/page 1 of 1/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /cancel order/i })).not.toBeInTheDocument();
  });

  it('restores filters and page from URL search params on refresh', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);

    renderStaffOrdersPage('/staff/orders?status=CONFIRMED&page=2');

    expect(await screen.findByText(/page 2 of 4/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/status/i)).toHaveValue('CONFIRMED');
  });

  it('cancels a confirmed order in place after modal confirmation', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    const cancelSpy = vi.spyOn(mockApi, 'cancelOrder');

    renderStaffOrdersPage('/staff/orders?status=CONFIRMED');

    const cancelButtons = await screen.findAllByRole('button', { name: /cancel order/i });
    const firstCancelButton = cancelButtons[0]!;
    await user.click(firstCancelButton);

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText(/are you sure you want to cancel/i)).toBeInTheDocument();

    await user.click(within(dialog).getByRole('button', { name: /confirm cancel/i }));

    expect(await screen.findByText(/has been cancelled/i)).toBeInTheDocument();
    expect(cancelSpy).toHaveBeenCalledTimes(1);
    cancelSpy.mockRestore();
  });

  it('shows an error alert with retry when loading orders fails', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    const getOrdersSpy = vi
      .spyOn(mockApi, 'getOrders')
      .mockRejectedValueOnce(new Error('Orders service temporarily unavailable.'));

    renderStaffOrdersPage();

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/orders service temporarily unavailable/i);

    await user.click(screen.getByRole('button', { name: /retry/i }));

    expect(await screen.findByText(/page 1 of 5/i)).toBeInTheDocument();
    expect(getOrdersSpy).toHaveBeenCalledTimes(2);
    getOrdersSpy.mockRestore();
  });
});
