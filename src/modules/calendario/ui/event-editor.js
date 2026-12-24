import { addCalendarDays, parseCalendarDate } from '../application/calendar-queries.js';

export function defaultEventEndTime(time) {
  const parts = String(time || '09:00').split(':').map(Number);
  const total = ((parts[0] || 0) * 60 + (parts[1] || 0) + 60) % 1440;
  return String(Math.floor(total / 60)).padStart(2, '0')
    + ':' + String(total % 60).padStart(2, '0');
}

export function customEventDefaultEndDate(start, days) {
  const base = parseCalendarDate(start);
  if (!base || !Array.isArray(days) || !days.length) return start;

  const startDay = (base.getDay() + 6) % 7;
  const weekEnd = addCalendarDays(start, 6 - startDay);
  let last = null;

  for (let date = start; date <= weekEnd; date = addCalendarDays(date, 1)) {
    const parsed = parseCalendarDate(date);
    if (days.includes((parsed.getDay() + 6) % 7)) last = date;
  }

  if (!last) {
    for (let date = addCalendarDays(weekEnd, 1); date <= addCalendarDays(start, 13); date = addCalendarDays(date, 1)) {
      const parsed = parseCalendarDate(date);
      if (days.includes((parsed.getDay() + 6) % 7)) {
        last = date;
        break;
      }
    }
  }

  return last || start;
}
