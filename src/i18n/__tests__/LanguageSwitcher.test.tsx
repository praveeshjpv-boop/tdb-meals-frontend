import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import * as mockApi from '../../api/mockApi';
import { AppRoutes } from '../../App';
import { LANGUAGE_STORAGE_KEY } from '../LanguageContext';

function renderApp(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('LanguageSwitcher — EN, ML, TA, HI', () => {
  it('switches UI text and html lang between English, Malayalam, Tamil, and Hindi', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    renderApp('/');
    expect(document.documentElement.lang).toBe('en');
    expect(
      await screen.findByRole('heading', { name: 'Meal Coupon Pre-Order' }),
    ).toBeInTheDocument();

    const switcher = screen.getByLabelText(/language/i);

    await user.selectOptions(switcher, 'ml');
    expect(document.documentElement.lang).toBe('ml');
    expect(
      screen.getByRole('heading', { name: 'ഭക്ഷണ കൂപ്പൺ പ്രീ-ഓർഡർ' }),
    ).toBeInTheDocument();
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('ml');

    await user.selectOptions(screen.getByLabelText('ഭാഷ'), 'ta');
    expect(document.documentElement.lang).toBe('ta');
    expect(
      screen.getByRole('heading', { name: 'உணவு கூப்பன் முன்பதிவு' }),
    ).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('மொழி'), 'hi');
    expect(document.documentElement.lang).toBe('hi');
    expect(
      screen.getByRole('heading', { name: 'भोजन कूपन प्री-ऑर्डर' }),
    ).toBeInTheDocument();
  });

  it('persists selected language across remount (simulated page refresh)', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, 'ml');

    renderApp('/');

    expect(
      await screen.findByRole('heading', { name: 'ഭക്ഷണ കൂപ്പൺ പ്രീ-ഓർഡർ' }),
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('ml');
  });

  it('translates visible inline validation errors live when switching language', async () => {
    mockApi.setFailureRate(0);
    mockApi.setLatencyRange(0, 0);
    const user = userEvent.setup();

    renderApp('/');
    await screen.findByLabelText(/dining hall/i);

    await user.click(screen.getByRole('button', { name: /place order/i }));
    expect(screen.getByText('Please enter the pilgrim name.')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText(/language/i), 'ml');
    expect(
      screen.getByText('ദയവായി തീർത്ഥാടകന്റെ പേര് നൽകുക.'),
    ).toBeInTheDocument();
  });
});
