import test from 'node:test';
import assert from 'node:assert/strict';

import {
  addCalendarDays,
  compareCalendarDates,
  differenceInCalendarDays,
  parseCalendarDate,
} from '../domain/calendar-date.js';
import {
  eventOccursOn,
  getOccurrenceEndDate,
  normalizeSingleEventEndDate,
} from '../domain/event-recurrence.js';

test('valida y opera con fechas locales YYYY-MM-DD', () => {
  assert.equal(parseCalendarDate('2026-02-29'), null);
  assert.equal(parseCalendarDate('2028-02-29') instanceof Date, true);
  assert.equal(addCalendarDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addCalendarDays('2028-02-28', 1), '2028-02-29');
  assert.equal(compareCalendarDates('2026-04-01', '2026-04-02'), -1);
  assert.equal(differenceInCalendarDays('2026-03-07', '2026-03-09'), 2);
});

test('respeta límites inclusivos y excepciones de una serie', () => {
  const event = {
    date: '2026-12-01',
    endDate: '2026-12-15',
    repeat: 'daily',
    excludedDates: ['2026-12-03'],
  };

  assert.equal(eventOccursOn(event, new Date(2026, 11, 1)), true);
  assert.equal(eventOccursOn(event, new Date(2026, 11, 3)), false);
  assert.equal(eventOccursOn(event, new Date(2026, 11, 15)), true);
  assert.equal(eventOccursOn(event, new Date(2026, 11, 16)), false);
});

test('conserva reglas semanal, personalizada y mensual/anual en meses cortos', () => {
  const weekly = { date: '2026-12-02', repeat: 'weekly' };
  assert.equal(eventOccursOn(weekly, new Date(2026, 11, 9)), true);
  assert.equal(eventOccursOn(weekly, new Date(2026, 11, 10)), false);

  const custom = { date: '2026-12-02', repeat: 'custom', weekdays: [2, 4] };
  assert.equal(eventOccursOn(custom, new Date(2026, 11, 4)), true);
  assert.equal(eventOccursOn(custom, new Date(2026, 11, 3)), false);

  const monthly = { date: '2026-01-31', repeat: 'monthly' };
  assert.equal(eventOccursOn(monthly, new Date(2026, 1, 28)), true);

  const yearly = { date: '2024-02-29', repeat: 'yearly' };
  assert.equal(eventOccursOn(yearly, new Date(2025, 1, 28)), true);
});

test('normaliza solo eventos simples que cruzan medianoche', () => {
  const overnight = {
    date: '2026-12-31',
    endDate: '2026-12-31',
    time: '23:30',
    endTime: '00:30',
    repeat: 'none',
    allDay: false,
  };
  assert.equal(normalizeSingleEventEndDate(overnight).endDate, '2027-01-01');

  const explicitMultiDay = normalizeSingleEventEndDate({
    ...overnight,
    endDate: '2027-01-02',
  });
  assert.equal(explicitMultiDay.endDate, '2027-01-02');

  const series = normalizeSingleEventEndDate({
    ...overnight,
    repeat: 'daily',
  });
  assert.equal(series.endDate, '2026-12-31');

  const equalTimes = normalizeSingleEventEndDate({
    ...overnight,
    time: '10:00',
    endTime: '10:00',
  });
  assert.equal(equalTimes.endDate, '2026-12-31');
});

test('calcula el término nocturno por ocurrencia sin alterar el límite de serie', () => {
  const series = {
    date: '2026-12-01',
    endDate: '2026-12-31',
    repeat: 'daily',
    time: '23:30',
    endTime: '00:30',
  };

  assert.equal(getOccurrenceEndDate(series, '2026-12-31'), '2027-01-01');
  assert.equal(series.endDate, '2026-12-31');
  assert.equal(getOccurrenceEndDate({ ...series, allDay: true }, '2026-12-31'), '2026-12-31');
});

test('reconoce el día siguiente de un evento simple nocturno ya guardado', () => {
  const legacyOvernight = {
    date: '2026-12-31',
    endDate: '2026-12-31',
    time: '23:30',
    endTime: '00:30',
    repeat: 'none',
  };

  assert.equal(eventOccursOn(legacyOvernight, new Date(2027, 0, 1)), true);
  assert.equal(getOccurrenceEndDate(legacyOvernight), '2027-01-01');
});
