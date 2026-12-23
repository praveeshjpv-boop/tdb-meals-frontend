import { NavLink } from 'react-router-dom';
import { UtensilsCrossed } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { LanguageSwitcher } from '../ui';

export function Header() {
  const { t } = useLanguage();
  const linkBase =
    'inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold transition-colors whitespace-nowrap';

  return (
    <header className="sticky top-0 z-30 border-b border-sandalwood-200 bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <NavLink
          to="/"
          className="flex min-w-0 items-center gap-2.5 text-ink-900 hover:opacity-90"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-200 bg-maroon-700 text-gold-50 shadow-sm">
            <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-base font-bold leading-tight text-maroon-800 sm:text-lg">
              {t.common.appName}
            </span>
            <span className="block truncate text-[11px] font-medium uppercase tracking-wider text-gold-700">
              {t.common.boardName}
            </span>
          </span>
        </NavLink>

        <div className="flex flex-wrap items-center gap-2">
          <nav aria-label={t.common.primaryNavAria} className="flex flex-wrap items-center gap-1.5">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `${linkBase} ${
                  isActive
                    ? 'bg-maroon-700 text-surface'
                    : 'text-ink-700 hover:bg-sandalwood-100 hover:text-maroon-800'
                }`
              }
            >
              {t.common.navOrderMeals}
            </NavLink>
            <NavLink
              to="/staff/orders"
              className={({ isActive }) =>
                `${linkBase} ${
                  isActive
                    ? 'bg-maroon-700 text-surface'
                    : 'text-ink-700 hover:bg-sandalwood-100 hover:text-maroon-800'
                }`
              }
            >
              {t.common.navStaffOrders}
            </NavLink>
          </nav>

          <LanguageSwitcher />
        </div>
      </div>
      <div className="temple-divider" aria-hidden="true" />
    </header>
  );
}
