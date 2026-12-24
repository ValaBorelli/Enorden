export const CALENDAR_EVENTS_KEY = 'enorden_events';
export const CALENDAR_COUNTDOWNS_KEY = 'enorden_event_countdowns';

export function createLocalCalendarRepository(storage = globalThis.localStorage) {
  if (!storage) throw new TypeError('Se requiere un almacenamiento local.');

  return {
    loadEvents() {
      return JSON.parse(storage.getItem(CALENDAR_EVENTS_KEY) || '[]')
        .map((event) => event.taskId != null
          ? { ...event, type: 'event_task' }
          : event.type === 'special'
            ? { ...event, type: 'normal' }
            : event);
    },

    saveEvents(events) {
      storage.setItem(CALENDAR_EVENTS_KEY, JSON.stringify(events));
    },

    loadCountdowns() {
      return JSON.parse(storage.getItem(CALENDAR_COUNTDOWNS_KEY) || '[]');
    },

    saveCountdowns(countdowns) {
      storage.setItem(CALENDAR_COUNTDOWNS_KEY, JSON.stringify(countdowns));
    },
  };
}
