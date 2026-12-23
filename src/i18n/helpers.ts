import type { LanguageOption } from './types';

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', englishLabel: 'English', htmlLang: 'en' },
  { code: 'ml', nativeLabel: 'മലയാളം', englishLabel: 'Malayalam', htmlLang: 'ml' },
  { code: 'ta', nativeLabel: 'தமிழ்', englishLabel: 'Tamil', htmlLang: 'ta' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishLabel: 'Hindi', htmlLang: 'hi' },
];

export function formatTemplate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_match, key: string) => {
    const replacement = values[key];
    return replacement === undefined ? '' : String(replacement);
  });
}
