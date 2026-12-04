import test from 'node:test';
import assert from 'node:assert/strict';

import { createCalendarContract } from '../contracts/calendar-contract.js';
import { createCalendarModule } from '../index.js';

test('el contrato público expone únicamente operaciones activas', () => {
  const calls = [];
  const calendar = Object.fromEntries([
    'getUpcomingEvents',
    'syncTaskEvent',
    'syncRoutineEvents',
    'createFilmEvent',
  ].map((name) => [name, (...args) => {
    calls.push([name, ...args]);
    return name;
  }]));

  const contract = createCalendarContract(calendar);
  assert.deepEqual(Object.keys(contract), [
    'getUpcomingEvents',
    'syncTaskEvent',
    'syncRoutineEvents',
    'createFilmEvent',
  ]);
  assert.equal(contract.syncTaskEvent({ id: 1 }), 'syncTaskEvent');
  assert.equal(calls[0][0], 'syncTaskEvent');
  assert.equal('createAnniversaryNote' in contract, false);
});

test('mantiene sincronización existente de Tareas sin cambiar el módulo consumidor', () => {
  let events = [];
  const countdowns = [];
  const module = createCalendarModule({
    getEvents: () => events,
    replaceEvents: (next) => { events = next; },
    getCountdowns: () => countdowns,
    replaceCountdowns: () => {},
  }, {
    saveEvents() {},
    saveCountdowns() {},
    loadEvents: () => events,
    loadCountdowns: () => countdowns,
  });

  const task = { id: 10, title: 'Comprar pan', scheduledDate: '2026-12-10', scope: 'personal' };
  const created = module.contract.syncTaskEvent(task);
  assert.equal(created.type, 'event_task');
  assert.equal(task.calendarEventId, created.id);
  assert.equal(events.length, 1);

  task.title = 'Comprar leche';
  module.contract.syncTaskEvent(task);
  assert.equal(events[0].title, 'Comprar leche');

  task.scheduledDate = null;
  module.contract.syncTaskEvent(task);
  assert.equal(events.length, 0);
  assert.equal(task.calendarEventId, null);
});

test('mantiene eventos de Rutinas y Film con sus formatos actuales', () => {
  let events = [];
  const module = createCalendarModule({
    getEvents: () => events,
    replaceEvents: (next) => { events = next; },
    getCountdowns: () => [],
    replaceCountdowns() {},
  }, {
    saveEvents() {},
    saveCountdowns() {},
    loadEvents: () => [],
    loadCountdowns: () => [],
  });

  module.contract.syncRoutineEvents({
    id: 4, name: 'Mañana', scheduleEnabled: true, startDate: '2026-12-01', endDate: '2026-12-02',
  }, ['2026-12-01', '2026-12-02']);
  assert.equal(events.length, 2);
  assert.equal(events[0].id, 'routine-event-4-2026-12-01');

  const film = module.contract.createFilmEvent({
    item: { id: 'film-1', title: 'Película' },
    date: '2026-12-20',
    time: '20:00',
    allDay: false,
  });
  assert.equal(film.type, 'film');
  assert.deepEqual(film.alerts, [{ amount: 15, unit: 'minutes' }]);
  assert.equal(events.length, 3);
});
