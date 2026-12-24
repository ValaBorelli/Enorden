import {
  addCalendarDays,
  compareCalendarDates,
  differenceInCalendarDays,
  parseCalendarDate,
} from './calendar-date.js';

function hasDateReachedSeriesLimit(event, occurrenceDate) {
  if (!event.endDate) return true;
  return compareCalendarDates(occurrenceDate, event.endDate) <= 0;
}

/**
 * Indica si un evento tiene una ocurrencia en la fecha local indicada.
 * Conserva la semántica existente de las series y sus excepciones.
 */
export function eventOccursOn(event, date) {
  if (!event?.date || !(date instanceof Date) || Number.isNaN(date.getTime())) {
    return false;
  }

  const base = parseCalendarDate(event.date);
  if (!base) return false;

  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
  const targetKey = [
    String(target.getFullYear()).padStart(4, '0'),
    String(target.getMonth() + 1).padStart(2, '0'),
    String(target.getDate()).padStart(2, '0'),
  ].join('-');

  if (compareCalendarDates(targetKey, event.date) < 0) return false;
  const repeat = event.repeat || 'none';
  if (repeat === 'none') {
    const effectiveEnd = getOccurrenceEndDate(event, event.date) || event.date;
    if (compareCalendarDates(targetKey, effectiveEnd) > 0) return false;
  } else if (!hasDateReachedSeriesLimit(event, targetKey)) {
    return false;
  }
  if (Array.isArray(event.excludedDates) && event.excludedDates.includes(targetKey)) {
    return false;
  }

  if (repeat === 'none') return true;

  const diff = differenceInCalendarDays(event.date, targetKey);
  if (repeat === 'daily') return true;
  if (repeat === 'weekly') return diff % 7 === 0;

  if (repeat === 'monthly') {
    const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    return target.getDate() === Math.min(base.getDate(), lastDay);
  }

  if (repeat === 'yearly') {
    const lastDay = new Date(target.getFullYear(), base.getMonth() + 1, 0).getDate();
    return target.getMonth() === base.getMonth()
      && target.getDate() === Math.min(base.getDate(), lastDay);
  }

  if (repeat === 'custom') {
    return Array.isArray(event.weekdays)
      && event.weekdays.includes((target.getDay() + 6) % 7);
  }

  return diff === 0;
}

/**
 * Normaliza el término al guardar un evento simple que cruza medianoche.
 * No cambia fechas explícitas posteriores ni el límite de una serie.
 */
export function normalizeSingleEventEndDate(event) {
  if (
    !event ||
    event.allDay ||
    (event.repeat && event.repeat !== 'none') ||
    !event.date ||
    event.endDate !== event.date ||
    !event.time ||
    !event.endTime ||
    event.endTime >= event.time
  ) {
    return event;
  }

  const nextDate = addCalendarDays(event.date, 1);
  return nextDate ? { ...event, endDate: nextDate } : event;
}

/**
 * Devuelve la fecha efectiva de término de una ocurrencia.
 * En series, endDate continúa siendo exclusivamente el límite de la serie.
 */
export function getOccurrenceEndDate(event, occurrenceDate = event?.date) {
  if (!event || !occurrenceDate) return null;

  const recurring = !!event.repeat && event.repeat !== 'none';
  if (event.allDay) return recurring ? occurrenceDate : (event.endDate || occurrenceDate);

  if (event.time && event.endTime && event.endTime < event.time) {
    if (recurring) return addCalendarDays(occurrenceDate, 1);
    if ((event.endDate || event.date) === event.date) {
      return addCalendarDays(event.date, 1);
    }
  }

  return recurring ? occurrenceDate : (event.endDate || occurrenceDate);
}
