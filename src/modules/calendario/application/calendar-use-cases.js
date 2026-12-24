export function createCalendarUseCases(repository, now = () => new Date()) {
  if (!repository) throw new TypeError('Se requiere el repositorio de Calendario.');

  const deleteCountdown = (eventId, currentCountdowns = repository.loadCountdowns()) => {
    const next = currentCountdowns.filter(
      (item) => String(item.eventId) !== String(eventId),
    );
    repository.saveCountdowns(next);
    return next;
  };

  return {
    loadEvents() {
      return repository.loadEvents();
    },

    saveEvents(events) {
      repository.saveEvents(events);
    },

    loadCountdowns() {
      return repository.loadCountdowns();
    },

    saveCountdowns(countdowns) {
      repository.saveCountdowns(countdowns);
    },

    createCountdown(event, currentCountdowns = repository.loadCountdowns()) {
      if (!event?.date || !event.id) return currentCountdowns;
      const eventEnd = new Date(event.date + 'T23:59:59');
      if (Number.isNaN(eventEnd.getTime()) || eventEnd < now()) return currentCountdowns;
      if (currentCountdowns.some((item) => String(item.eventId) === String(event.id))) {
        return currentCountdowns;
      }

      const next = [
        ...currentCountdowns,
        { eventId: event.id, title: event.title, date: event.date },
      ];
      repository.saveCountdowns(next);
      return next;
    },

    syncCountdown(event, currentCountdowns = repository.loadCountdowns()) {
      if (!event?.id) return currentCountdowns;
      let changed = false;
      const next = currentCountdowns.map((item) => {
        if (String(item.eventId) !== String(event.id)) return item;
        if (item.title === event.title && item.date === event.date) return item;
        changed = true;
        return { ...item, title: event.title, date: event.date };
      });
      if (changed) repository.saveCountdowns(next);
      return next;
    },

    deleteCountdown,

    deleteCountdownsForEvent: deleteCountdown,
  };
}
