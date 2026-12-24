import { formatCalendarDate } from '../application/calendar-queries.js';
import { eventOccursOn } from '../application/calendar-queries.js';

const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];
const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

export function renderCalendarView({
  screen,
  events,
  selectedDate,
  calendarView,
  calendarSearchOpen,
  calendarSearchQuery,
  escapeHTML,
  renderCalendarSearchResults,
  getUpcomingEvents,
}) {
  const d = selectedDate;
  const y = d.getFullYear();
  const m = d.getMonth();
  const on = (date) => events
    .filter((event) => eventOccursOn(event, date))
    .map((event) => ({ ...event, occurrenceDate: formatCalendarDate(date) }));
  const borderColor = (list) => {
    const event = list.find((item) => item.priority === 'high' && item.color);
    return event ? event.color : '';
  };
  const typeLabel = {
    normal: 'Evento normal',
    event_task: 'Evento Tarea',
    birthday: 'Cumpleaños',
    anniversary: 'Aniversario',
    film: 'Evento Film',
    routine: 'Evento Rutina',
  };
  const eventCard = (event, showDate = false) => '<button type="button" class="card calendar-event-card" onclick="openEventDetails(\''
    + escapeHTML(String(event.id)) + '\',\''
    + escapeHTML(event.occurrenceDate || event.date)
    + '\')" style="display:block;width:100%;text-align:left;cursor:pointer;margin-top:10px;border-left:5px solid '
    + (event.priority === 'high' && event.color ? event.color : 'var(--line)')
    + '"><strong>'
    + ({ birthday: '🎂 ', anniversary: '🌹 ', normal: '📌 ', event_task: '🗒 ', film: '🎬 ', routine: '🔄 ' }[event.type] || '📌 ')
    + escapeHTML(event.title)
    + '</strong><div class="muted" style="font-size:12px;margin-top:5px">'
    + (showDate ? new Date(event.date + 'T12:00:00').toLocaleDateString('es-CL', { weekday: 'short', day: 'numeric', month: 'short' }) + ' · ' : '')
    + (event.allDay ? 'Todo el día' : escapeHTML(event.time || ''))
    + ' · ' + (typeLabel[event.type] || 'Evento')
    + '</div>'
    + ((event.alertEnabled ?? !!event.alerts?.length)
      ? '<span class="pill">🔔 ' + (event.alerts?.length ? event.alerts.length + ' alerta(s)' : 'Alerta al inicio') + '</span>'
      : '')
    + '</button>';

  const selectedKey = formatCalendarDate(d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayKey = formatCalendarDate(today);
  let content = '';

  if (calendarView === 'Año') {
    content = '<div class="year-grid">' + MONTHS.map((name, i) => {
      const first = (new Date(y, i, 1).getDay() + 6) % 7;
      const total = new Date(y, i + 1, 0).getDate();
      const cells = Array.from({ length: first }, () => '<span></span>').concat(
        Array.from({ length: total }, (_, n) => {
          const date = new Date(y, i, n + 1);
          const key = formatCalendarDate(date);
          const list = on(date);
          const color = borderColor(list);
          return '<button type="button" class="calendar-day '
            + (date.getDay() === 0 ? 'sunday ' : '')
            + (key === todayKey ? 'today ' : '')
            + (key === selectedKey ? 'selected ' : '')
            + (list.length ? 'has-event ' : '')
            + (color ? 'high-priority' : '')
            + '" style="' + (color ? '--event-border:' + color + ';' : '')
            + '" aria-label="' + date.toLocaleDateString('es-CL')
            + '" aria-pressed="' + (key === selectedKey)
            + '" onclick="selectCalendarDate(' + y + ',' + i + ',' + (n + 1) + ')">'
            + (n + 1) + '</button>';
        }),
      ).join('');
      return '<div class="year-month"><button type="button" class="year-month-title" onclick="selectedDate=new Date('
        + y + ',' + i + ',1);calendarView=\'Mes\';render()">'
        + name + '</button><div class="year-days">'
        + WEEKDAYS.map((weekday) => '<span>' + weekday[0] + '</span>').join('')
        + cells + '</div></div>';
    }).join('') + '</div>';
  } else if (calendarView === 'Día') {
    const list = on(d).sort((a, b) => (
      Number(b.allDay) - Number(a.allDay)
      || (a.time || '').localeCompare(b.time || '')
    ));
    content = '<strong>' + d.toLocaleDateString('es-CL', {
      weekday: 'long', day: 'numeric', month: 'long',
    }) + '</strong>'
      + (list.map((event) => eventCard(event)).join('')
        || '<div class="empty">No hay eventos para este día.</div>');
  } else if (calendarView === 'Semana') {
    const start = new Date(d);
    start.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    content = '<div class="calendar-grid">'
      + WEEKDAYS.map((weekday) => '<div class="weekday">' + weekday + '</div>').join('')
      + Array.from({ length: 7 }, (_, i) => {
        const date = new Date(start);
        date.setDate(start.getDate() + i);
        const key = formatCalendarDate(date);
        const list = on(date);
        const color = borderColor(list);
        return '<button type="button" class="calendar-day '
          + (date.getDay() === 0 ? 'sunday ' : '')
          + (key === todayKey ? 'today ' : '')
          + (key === selectedKey ? 'selected ' : '')
          + (list.length ? 'has-event ' : '')
          + (color ? 'high-priority' : '')
          + '" style="' + (color ? '--event-border:' + color + ';' : '')
          + '" aria-pressed="' + (key === selectedKey)
          + '" onclick="selectCalendarDate(' + date.getFullYear() + ','
          + date.getMonth() + ',' + date.getDate() + ')">'
          + date.getDate() + '</button>';
      }).join('') + '</div>';
  } else {
    const offset = (new Date(y, m, 1).getDay() + 6) % 7;
    const total = new Date(y, m + 1, 0).getDate();
    content = '<div class="calendar-grid">'
      + WEEKDAYS.map((weekday) => '<div class="weekday">' + weekday + '</div>').join('')
      + Array.from({ length: offset }, () => '<div></div>').join('')
      + Array.from({ length: total }, (_, i) => {
        const day = i + 1;
        const date = new Date(y, m, day);
        const key = formatCalendarDate(date);
        const list = on(date);
        const color = borderColor(list);
        return '<button type="button" class="calendar-day '
          + (date.getDay() === 0 ? 'sunday ' : '')
          + (key === todayKey ? 'today ' : '')
          + (key === selectedKey ? 'selected ' : '')
          + (list.length ? 'has-event ' : '')
          + (color ? 'high-priority' : '')
          + '" style="' + (color ? '--event-border:' + color + ';' : '')
          + '" aria-pressed="' + (key === selectedKey)
          + '" onclick="selectCalendarDate(' + y + ',' + m + ',' + day + ')">'
          + day + '</button>';
      }).join('') + '</div>';
  }

  const selectedEvents = on(d).sort((a, b) => (
    Number(b.allDay) - Number(a.allDay)
    || (a.time || '').localeCompare(b.time || '')
  ));
  const selectedDaySection = calendarView === 'Día' ? '' : (
    '<div class="section selected-day-events"><h2>Eventos del '
    + d.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })
    + '</h2>'
    + (selectedEvents.map((event) => eventCard(event)).join('')
      || '<div class="card empty">No hay eventos para este día.</div>')
    + '</div>'
  );
  const upcoming = getUpcomingEvents();
  const upcomingSection = '<div class="section upcoming-events"><h2>Próximos eventos</h2>'
    + (upcoming.map((event) => eventCard(event, true)).join('')
      || '<div class="card empty">No hay eventos en los próximos 7 días.</div>')
    + '</div>';

  screen.innerHTML = '<div class="page-heading calendar-page-heading"><div class="calendar-heading-row"><h1>Calendario</h1><button type="button" class="small-btn calendar-search-toggle" aria-label="Buscar eventos" title="Buscar eventos" onclick="toggleCalendarSearch()">🔍</button></div><p>Organiza las fechas importantes de tu hogar.</p></div>'
    + (calendarSearchOpen
      ? '<div class="calendar-search-panel"><input id="calendarSearchInput" type="search" placeholder="Buscar eventos por nombre, fecha o tipo..." value="'
        + escapeHTML(calendarSearchQuery)
        + '" oninput="updateCalendarSearch(this.value)" autofocus><div id="calendarSearchResults">'
        + renderCalendarSearchResults() + '</div></div>'
      : '')
    + '<div class="toolbar">'
    + ['Año', 'Mes', 'Semana', 'Día'].map((view) => '<button class="small-btn '
      + (calendarView === view ? 'active' : '')
      + '" onclick="calendarView=\'' + view + '\';render()">'
      + view + '</button>').join('')
    + '<button type="button" class="small-btn calendar-today-button" aria-label="Ir a hoy" title="Ir a hoy" onclick="goToToday()">Hoy</button>'
    + '</div><div class="card"><div class="card-row"><button class="small-btn" onclick="changeDate(-1)">‹</button><strong>'
    + (calendarView === 'Año' ? y
      : calendarView === 'Día' ? d.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' })
        : MONTHS[m] + ' ' + y)
    + '</strong><button class="small-btn" onclick="changeDate(1)">›</button></div><div style="margin-top:16px">'
    + content + '</div></div>' + selectedDaySection + upcomingSection
    + '<div class="bottom-space"></div>';
}
