const IST_TIMEZONE = 'Asia/Kolkata';

const istDateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: IST_TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const displayDateFormatter = new Intl.DateTimeFormat('en-IN', {
  timeZone: IST_TIMEZONE,
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

export function getTodayIst(): string {
  return istDateFormatter.format(new Date());
}

export function isPastDateIst(dateString: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return true;
  }
  return dateString < getTodayIst();
}

export function addDaysToIsoDate(baseDate: string, days: number): string {
  const parts = baseDate.split('-').map(Number);
  const year = parts[0] ?? 2026;
  const month = (parts[1] ?? 1) - 1;
  const day = parts[2] ?? 1;
  const utcDate = new Date(Date.UTC(year, month, day + days));
  const y = utcDate.getUTCFullYear();
  const m = String(utcDate.getUTCMonth() + 1).padStart(2, '0');
  const d = String(utcDate.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDisplayDate(dateString: string): string {
  const parts = dateString.split('-').map(Number);
  if (parts.length !== 3) return dateString;
  const [year, month, day] = parts;
  if (!year || !month || !day) return dateString;
  return displayDateFormatter.format(new Date(Date.UTC(year, month - 1, day, 6, 0, 0)));
}
