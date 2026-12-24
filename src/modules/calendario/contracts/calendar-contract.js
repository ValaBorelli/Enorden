const REQUIRED_OPERATIONS = [
  'getUpcomingEvents',
  'syncTaskEvent',
  'syncRoutineEvents',
  'createFilmEvent',
];

export function createCalendarContract(calendar) {
  for (const operation of REQUIRED_OPERATIONS) {
    if (typeof calendar?.[operation] !== 'function') {
      throw new TypeError('Falta una operación requerida del contrato de Calendario: ' + operation);
    }
  }

  return Object.freeze({
    getUpcomingEvents: (...args) => calendar.getUpcomingEvents(...args),
    syncTaskEvent: (...args) => calendar.syncTaskEvent(...args),
    syncRoutineEvents: (...args) => calendar.syncRoutineEvents(...args),
    createFilmEvent: (...args) => calendar.createFilmEvent(...args),
  });
}
