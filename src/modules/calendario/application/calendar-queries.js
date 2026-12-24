import { eventOccursOn } from '../domain/event-recurrence.js';
import { addCalendarDays, parseCalendarDate, formatCalendarDate } from '../domain/calendar-date.js';

export function getUpcomingCalendarEvents(events, fromDate = new Date(), days = 7) {
  const start = new Date(
    fromDate.getFullYear(),
    fromDate.getMonth(),
    fromDate.getDate(),
    12,
  );
  const upcoming = [];

  for (let offset = 0; offset < days; offset += 1) {
    const day = new Date(start);
    day.setDate(start.getDate() + offset);
    const date = formatCalendarDate(day);

    events.filter((event) => eventOccursOn(event, day)).forEach((event) => {
      upcoming.push({ ...event, date, occurrenceDate: date });
    });
  }

  return upcoming.sort((left, right) => (
    left.date.localeCompare(right.date)
    || Number(right.allDay) - Number(left.allDay)
    || (left.time || '').localeCompare(right.time || '')
  ));
}

export { addCalendarDays, parseCalendarDate, formatCalendarDate, eventOccursOn };
