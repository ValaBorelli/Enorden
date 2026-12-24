import test from 'node:test';
import assert from 'node:assert/strict';

import {
  CALENDAR_COUNTDOWNS_KEY,
  CALENDAR_EVENTS_KEY,
  createLocalCalendarRepository,
} from '../data/local-calendar-repository.js';
import { createCalendarUseCases } from '../application/calendar-use-cases.js';

function createStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem(key) {
      return values.get(key) ?? null;
    },
    setItem(key, value) {
      values.set(key, String(value));
    },
    read(key) {
      return values.get(key);
    },
  };
}

test('carga y guarda eventos con las claves y normalizaciones heredadas', () => {
  const storage = createStorage({
    [CALENDAR_EVENTS_KEY]: JSON.stringify([
      { id: 1, taskId: 7, type: 'normal' },
      { id: 2, type: 'special' },
      { id: 3, type: 'birthday' },
    ]),
  });
  const repository = createLocalCalendarRepository(storage);
  const events = repository.loadEvents();

  assert.equal(events[0].type, 'event_task');
  assert.equal(events[1].type, 'normal');
  assert.equal(events[2].type, 'birthday');

  repository.saveEvents(events);
  assert.equal(storage.read(CALENDAR_EVENTS_KEY), JSON.stringify(events));
});

test('preserva literalmente los datos y vínculos de cuentas regresivas', () => {
  const countdowns = [
    { eventId: 10, title: 'Aniversario', date: '2027-01-10', custom: 'legacy' },
    { eventId: 'event-2', title: 'Viaje', date: '2027-02-01' },
  ];
  const storage = createStorage({
    [CALENDAR_COUNTDOWNS_KEY]: JSON.stringify(countdowns),
  });
  const repository = createLocalCalendarRepository(storage);

  assert.deepEqual(repository.loadCountdowns(), countdowns);
  repository.saveCountdowns(repository.loadCountdowns());
  assert.equal(storage.read(CALENDAR_COUNTDOWNS_KEY), JSON.stringify(countdowns));
  assert.deepEqual(repository.loadCountdowns().map((item) => item.eventId), [10, 'event-2']);
});

test('crear cuenta regresiva conserva el formato actual y evita duplicados', () => {
  const storage = createStorage();
  const repository = createLocalCalendarRepository(storage);
  const useCases = createCalendarUseCases(repository, () => new Date('2026-12-04T12:00:00'));
  const event = { id: 22, title: 'Viaje', date: '2026-12-05' };

  const first = useCases.createCountdown(event, []);
  const second = useCases.createCountdown(event, first);

  assert.deepEqual(first, [{ eventId: 22, title: 'Viaje', date: '2026-12-05' }]);
  assert.deepEqual(second, first);
  assert.equal(storage.read(CALENDAR_COUNTDOWNS_KEY), JSON.stringify(first));
});

test('eliminar una cuenta regresiva no elimina el evento y conserva otros vínculos', () => {
  const storage = createStorage({
    [CALENDAR_EVENTS_KEY]: JSON.stringify([{ id: 22, title: 'Viaje' }]),
    [CALENDAR_COUNTDOWNS_KEY]: JSON.stringify([
      { eventId: 22, title: 'Viaje', date: '2026-12-05' },
      { eventId: 23, title: 'Otro', date: '2026-12-06' },
    ]),
  });
  const repository = createLocalCalendarRepository(storage);
  const useCases = createCalendarUseCases(repository, () => new Date('2026-12-04T12:00:00'));

  const remaining = useCases.deleteCountdown(22);
  assert.deepEqual(remaining, [{ eventId: 23, title: 'Otro', date: '2026-12-06' }]);
  assert.equal(repository.loadEvents().length, 1);
});

test('eliminar el evento asociado elimina su cuenta regresiva mediante la operación dedicada', () => {
  const storage = createStorage({
    [CALENDAR_COUNTDOWNS_KEY]: JSON.stringify([
      { eventId: 22, title: 'Viaje', date: '2026-12-05' },
      { eventId: 23, title: 'Otro', date: '2026-12-06' },
    ]),
  });
  const repository = createLocalCalendarRepository(storage);
  const useCases = createCalendarUseCases(repository, () => new Date('2026-12-04T12:00:00'));

  assert.deepEqual(useCases.deleteCountdownsForEvent(22), [
    { eventId: 23, title: 'Otro', date: '2026-12-06' },
  ]);
});

test('sincronizar evento actualizado modifica solo su cuenta regresiva y conserva datos adicionales', () => {
  const original = [
    { eventId: 22, title: 'Viaje', date: '2026-12-05', custom: 'legacy' },
    { eventId: 23, title: 'Otro', date: '2026-12-06' },
  ];
  const storage = createStorage({
    [CALENDAR_COUNTDOWNS_KEY]: JSON.stringify(original),
  });
  const repository = createLocalCalendarRepository(storage);
  const useCases = createCalendarUseCases(repository);

  const updated = useCases.syncCountdown(
    { id: 22, title: 'Viaje actualizado', date: '2026-12-20' },
    original,
  );

  assert.deepEqual(updated, [
    { eventId: 22, title: 'Viaje actualizado', date: '2026-12-20', custom: 'legacy' },
    { eventId: 23, title: 'Otro', date: '2026-12-06' },
  ]);
  assert.deepEqual(repository.loadCountdowns(), updated);
});

test('sincronizar evento sin cuenta regresiva asociada no crea ni guarda una', () => {
  const storage = createStorage();
  const repository = createLocalCalendarRepository(storage);
  const useCases = createCalendarUseCases(repository);
  const current = [{ eventId: 23, title: 'Otro', date: '2026-12-06' }];

  const unchanged = useCases.syncCountdown(
    { id: 22, title: 'Nuevo título', date: '2026-12-20' },
    current,
  );

  assert.deepEqual(unchanged, current);
  assert.equal(storage.read(CALENDAR_COUNTDOWNS_KEY), undefined);
});
