import type { ReactNode } from 'react';
import { Header } from './Header';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-cream-50 text-ink-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-maroon-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-surface"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>
      <footer className="border-t border-sandalwood-200 bg-sandalwood-100/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 text-center text-xs text-ink-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-left">
          <p className="font-medium text-ink-700">
            Travancore Devaswom Board — Pure Vegetarian Meal Coupon Portal
          </p>
          <p>All timings shown in IST (Asia/Kolkata).</p>
        </div>
      </footer>
    </div>
  );
}
