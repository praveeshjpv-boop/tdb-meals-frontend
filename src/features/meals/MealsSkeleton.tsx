import { useLanguage } from '../../i18n';

export function MealsSkeleton() {
  const { t } = useLanguage();

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={t.orderPage.loadingMealsAria}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <div
          key={index}
          className="animate-pulse rounded-2xl border border-sandalwood-200 bg-surface p-5 shadow-card"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="h-5 w-20 rounded-full bg-sandalwood-100" />
            <div className="h-5 w-14 rounded-full bg-sandalwood-100" />
          </div>
          <div className="mt-4 h-6 w-3/4 rounded bg-sandalwood-100" />
          <div className="mt-2 h-4 w-full rounded bg-sandalwood-100" />
          <div className="mt-1.5 h-4 w-2/3 rounded bg-sandalwood-100" />
          <div className="mt-6 flex items-center justify-between gap-3">
            <div className="h-6 w-16 rounded bg-sandalwood-100" />
            <div className="h-11 w-28 rounded-lg bg-sandalwood-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
