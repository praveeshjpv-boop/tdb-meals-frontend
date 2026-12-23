import { Languages } from 'lucide-react';
import { LANGUAGE_OPTIONS, useLanguage, type LanguageCode } from '../../i18n';

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-sandalwood-300 bg-surface px-2.5">
      <Languages
        className="h-4 w-4 shrink-0 text-maroon-700"
        aria-hidden="true"
      />
      <label htmlFor="language-switcher" className="sr-only">
        {t.common.languageLabel}
      </label>
      <select
        id="language-switcher"
        aria-label={t.common.languageLabel}
        value={language}
        onChange={(event) => setLanguage(event.target.value as LanguageCode)}
        className="min-h-[40px] cursor-pointer bg-transparent pr-1 text-sm font-semibold text-ink-900 focus:outline-none"
      >
        {LANGUAGE_OPTIONS.map((option) => (
          <option
            key={option.code}
            value={option.code}
            lang={option.htmlLang}
          >
            {option.nativeLabel}
          </option>
        ))}
      </select>
    </div>
  );
}
