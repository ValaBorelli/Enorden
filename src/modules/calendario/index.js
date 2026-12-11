import { defaultEventEndTime, customEventDefaultEndDate } from './ui/event-editor.js';
import { renderCalendarView } from './ui/render-calendar.js';
import { renderCountdownWidgets } from './ui/countdown-widget.js';
import { createLocalCalendarRepository } from './data/local-calendar-repository.js';
import { createCalendarUseCases } from './application/calendar-use-cases.js';
import { getUpcomingCalendarEvents } from './application/calendar-queries.js';
import { processCalendarEventAlerts } from './application/calendar-alerts.js';
import {
  eventOccursOn,
  getOccurrenceEndDate,
  normalizeSingleEventEndDate,
} from './domain/event-recurrence.js';
import { createCalendarContract } from './contracts/calendar-contract.js';

export function createCalendarModule(dependencies, repository = createLocalCalendarRepository()) {
  if (
    typeof dependencies?.getEvents !== 'function'
    || typeof dependencies?.replaceEvents !== 'function'
    || typeof dependencies?.getCountdowns !== 'function'
    || typeof dependencies?.replaceCountdowns !== 'function'
  ) {
    throw new TypeError('Faltan dependencias de estado para iniciar Calendario.');
  }

  const useCases = createCalendarUseCases(repository);

  const calendar = {
    getUpcomingEvents(fromDate = new Date()) {
      return getUpcomingCalendarEvents(dependencies.getEvents(), fromDate);
    },

    eventOccursOn,

    getOccurrenceEndDate,

    normalizeEventEndDate(event) {
      return normalizeSingleEventEndDate(event);
    },

    defaultEventEndTime,

    customEventDefaultEndDate,

    persistEvents(events = dependencies.getEvents()) {
      repository.saveEvents(events);
    },

    processEventAlerts(now = new Date()) {
      return processCalendarEventAlerts({
        events: dependencies.getEvents(),
        notifications: dependencies.getNotifications?.() ?? [],
        setNotifications: dependencies.replaceNotifications ?? (() => {}),
        persistNotifications: dependencies.persistNotifications ?? (() => {}),
        persistEvents: (events) => calendar.persistEvents(events),
        now,
      });
    },

    getCountdowns() {
      return dependencies.getCountdowns();
    },

    renderCountdownWidgets() {
      return renderCountdownWidgets(dependencies.getCountdowns());
    },

    renderCalendar(options) {
      renderCalendarView(options);
    },

    persistCountdowns(countdowns = dependencies.getCountdowns()) {
      repository.saveCountdowns(countdowns);
    },

    createCountdown(event) {
      const next = useCases.createCountdown(event, dependencies.getCountdowns());
      dependencies.replaceCountdowns(next);
      return next;
    },

    syncCountdown(event) {
      const next = useCases.syncCountdown(event, dependencies.getCountdowns());
      dependencies.replaceCountdowns(next);
      return next;
    },

    deleteCountdown(eventId) {
      const next = useCases.deleteCountdown(eventId, dependencies.getCountdowns());
      dependencies.replaceCountdowns(next);
      return next;
    },

    syncTaskEvent(task) {
      const events = dependencies.getEvents();
      const existing = events.find((event) => String(event.taskId) === String(task.id));

      if (!task.scheduledDate || task.scope === 'shared') {
        const next = existing ? events.filter((event) => event !== existing) : events;
        if (next !== events) dependencies.replaceEvents(next);
        task.calendarEventId = null;
        return null;
      }

      if (existing) {
        existing.title = task.title;
        existing.date = task.scheduledDate;
        existing.scope = task.scope;
        existing.type = 'event_task';
        existing.priority = 'high';
        existing.taskId = task.id;
        existing.color = '#f28c28';
        return existing;
      }

      const id = Date.now() + Math.floor(Math.random() * 1000);
      const event = {
        id,
        seriesId: 'series-' + id,
        title: task.title,
        type: 'event_task',
        date: task.scheduledDate,
        time: null,
        allDay: true,
        scope: task.scope,
        priority: 'high',
        color: '#f28c28',
        repeat: 'none',
        weekdays: [],
        alerts: [],
        links: [{ type: 'task', id: task.id }],
        taskId: task.id,
        createdAt: new Date().toISOString(),
      };
      events.push(event);
      task.calendarEventId = id;
      return event;
    },

    syncRoutineEvents(routine, occurrenceDates = []) {
      let events = dependencies.getEvents().filter(
        (event) => String(event.routineId) !== String(routine.id),
      );

      if (routine.scheduleEnabled && routine.startDate && routine.endDate) {
        for (const date of occurrenceDates) {
          events.push({
            id: 'routine-event-' + routine.id + '-' + date,
            seriesId: 'routine-series-' + routine.id,
            routineId: routine.id,
            type: 'routine',
            title: routine.name,
            date,
            time: null,
            allDay: true,
            scope: 'personal',
            priority: 'normal',
            alerts: [],
            repeat: 'none',
            weekdays: [],
            routineGenerated: true,
          });
        }
      }

      dependencies.replaceEvents(events);
      return events;
    },

    createFilmEvent({ item, date, time, allDay }) {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      const event = {
        id,
        seriesId: 'series-' + id,
        title: 'Ver ' + item.title,
        type: 'film',
        date,
        time: allDay ? null : time,
        allDay,
        scope: 'personal',
        priority: 'high',
        color: '#C3B091',
        repeat: 'none',
        weekdays: [],
        alerts: allDay ? [] : [{ amount: 15, unit: 'minutes' }],
        links: [{ type: 'entertainment', id: item.id, label: item.title }],
        filmId: item.id,
        createdAt: new Date().toISOString(),
        notificationSentFor: '',
      };
      dependencies.getEvents().push(event);
      return event;
    },
  };

  calendar.contract = createCalendarContract(calendar);
  return calendar;
}
