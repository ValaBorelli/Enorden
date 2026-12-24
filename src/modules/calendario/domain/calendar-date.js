const DATE_KEY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Interpreta una fecha local YYYY-MM-DD sin conversión UTC.
 * Devuelve null si la fecha no existe en el calendario.
 */
export function parseCalendarDate(value) {
  const match = DATE_KEY_PATTERN.exec(String(value ?? ''));
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(0);
  date.setFullYear(year, month - 1, day);
  date.setHours(12, 0, 0, 0);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

export function formatCalendarDate(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError('Se requiere una fecha válida.');
  }

  return [
    String(date.getFullYear()).padStart(4, '0'),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

export function addCalendarDays(value, amount) {
  const date = parseCalendarDate(value);
  if (!date || !Number.isInteger(amount)) return null;

  date.setDate(date.getDate() + amount);
  return formatCalendarDate(date);
}

export function compareCalendarDates(left, right) {
  const a = parseCalendarDate(left);
  const b = parseCalendarDate(right);
  if (!a || !b) return null;

  const aUtc = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const bUtc = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.sign(aUtc - bUtc);
}

export function differenceInCalendarDays(start, end) {
  const a = parseCalendarDate(start);
  const b = parseCalendarDate(end);
  if (!a || !b) return null;

  const aUtc = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const bUtc = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((bUtc - aUtc) / 86400000);
}
