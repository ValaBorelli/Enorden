import test from 'node:test';
import assert from 'node:assert/strict';

import { processCalendarEventAlerts } from '../application/calendar-alerts.js';

test('procesa avisos al inicio y registra deduplicación en el evento', () => {
  const now = new Date('2026-12-04T10:00:20');
  const events = [{
    id: 1,
    title: 'Reunión',
    type: 'normal',
    date: '2026-12-04',
    time: '10:00',
    repeat: 'none',
    alertEnabled: true,
    alerts: [],
  }];
  const notifications = [];
  let savedEvents = null;
  let savedNotifications = null;

  const result = processCalendarEventAlerts({
    events,
    notifications,
    setNotifications: (next) => { savedNotifications = next; },
    persistNotifications: (next) => { savedNotifications = next; },
    persistEvents: (next) => { savedEvents = JSON.parse(JSON.stringify(next)); },
    now,
  });

  assert.equal(result.changed, true);
  assert.equal(savedNotifications.length, 1);
  assert.equal(savedNotifications[0].module, 'Calendario');
  assert.equal(savedEvents[0].alertNotificationsSent.length, 1);
});

test('no duplica avisos ya enviados ni procesa eventos de Rutinas o Tareas', () => {
  const now = new Date('2026-12-04T10:00:20');
  const triggerKey = '2026-12-04|' + new Date('2026-12-04T10:00:00').toISOString();
  const events = [
    {
      id: 1, title: 'Reunión', type: 'normal', date: '2026-12-04', time: '10:00',
      repeat: 'none', alertEnabled: true, alerts: [],
      alertNotificationsSent: [triggerKey],
    },
    { id: 2, title: 'Rutina', type: 'routine', date: '2026-12-04', alertEnabled: true },
    { id: 3, title: 'Tarea', type: 'event_task', date: '2026-12-04', alertEnabled: true },
  ];
  let writes = 0;
  const result = processCalendarEventAlerts({
    events,
    notifications: [],
    setNotifications: () => { writes += 1; },
    persistNotifications: () => { writes += 1; },
    persistEvents: () => { writes += 1; },
    now,
  });

  assert.equal(result.changed, false);
  assert.equal(writes, 0);
});
