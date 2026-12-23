import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import * as mockApi from '../../api/mockApi';
import { AppRoutes } from '../../App';

function renderApp(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('P5 — Accessibility & Keyboard Landmarks', () => {
  it('exposes skip link, primary navigation landmark, and properly labeled order controls', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);

    renderApp('/');

    expect(screen.getByRole('link', { name: /skip to main content/i })).toHaveAttribute(
      'href',
      '#main-content',
    );
    expect(screen.getByRole('navigation', { name: /primary navigation/i })).toBeInTheDocument();

    expect(await screen.findByLabelText(/pilgrim centre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/search meals/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/pilgrim name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument();
    expect(await screen.findByLabelText(/dining hall/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/date of meals/i)).toBeInTheDocument();
  });

  it('wires validation errors via aria-describedby and role=alert on invalid submit', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    renderApp('/');
    await screen.findByLabelText(/dining hall/i);

    await user.click(screen.getByRole('button', { name: /place order/i }));

    const nameInput = screen.getByLabelText(/pilgrim name/i);
    const describedById = nameInput.getAttribute('aria-describedby');
    expect(describedById).toBeTruthy();

    const errorNode = document.getElementById(describedById!);
    expect(errorNode).toHaveAttribute('role', 'alert');
    expect(errorNode).toHaveTextContent(/enter the pilgrim name/i);
  });

  it('exposes labeled filter controls on the staff orders page', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);

    renderApp('/staff/orders');

    expect(await screen.findByLabelText(/meal date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument();
  });
});
