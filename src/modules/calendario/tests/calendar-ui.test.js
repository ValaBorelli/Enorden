import test from 'node:test';
import assert from 'node:assert/strict';

import { renderCalendarView } from '../ui/render-calendar.js';

function render(view, events = []) {
  const screen = { innerHTML: '' };
  renderCalendarView({
    screen,
    events,
    selectedDate: new Date(2026, 11, 4),
    calendarView: view,
    calendarSearchOpen: false,
    calendarSearchQuery: '',
    escapeHTML: (value) => String(value),
    renderCalendarSearchResults: () => '',
    getUpcomingEvents: () => [],
  });
  return screen.innerHTML;
}

test('renderiza las vistas Año, Mes, Semana y Día', () => {
  assert.match(render('Año'), /year-grid/);
  assert.match(render('Mes'), /calendar-grid/);
  assert.match(render('Semana'), /calendar-grid/);
  assert.match(render('Día'), /No hay eventos para este día/);
});

test('mantiene las tarjetas y los tipos de eventos existentes', () => {
  const html = render('Mes', [{
    id: 1,
    title: 'Reunión',
    type: 'normal',
    date: '2026-12-04',
    time: '18:00',
    allDay: false,
    priority: 'high',
    color: '#123456',
    alerts: [{ amount: 15, unit: 'minutes' }],
  }]);

  assert.match(html, /Reunión/);
  assert.match(html, /Evento normal/);
  assert.match(html, /Próximos eventos/);
  assert.match(html, /calendar-event-card/);
});
