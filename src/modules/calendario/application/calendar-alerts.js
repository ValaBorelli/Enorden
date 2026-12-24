import { eventOccursOn } from '../domain/event-recurrence.js';

export function processCalendarEventAlerts({
  events = [],
  notifications = [],
  setNotifications = () => {},
  persistNotifications = () => {},
  persistEvents = () => {},
  now = new Date(),
}) {
  const currentNotifications = [...notifications];
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const sentWindow = 60000;
  let changed = false;

  events.forEach((event) => {
    if (!event || event.type === 'routine' || event.type === 'event_task') return;

    const enabled = event.alertEnabled ?? !!event.alerts?.length;
    if (!enabled || !event.date) return;

    const reminders = Array.isArray(event.alerts) && event.alerts.length
      ? event.alerts
      : [{ amount: 0, unit: 'minutes' }];

    const sent = Array.isArray(event.alertNotificationsSent)
      ? event.alertNotificationsSent
      : [];

    for (let offset = 0; offset <= 30; offset += 1) {
      const occurrence = new Date(today);
      occurrence.setDate(today.getDate() + offset);

      const occurrenceKey = [
        occurrence.getFullYear(),
        String(occurrence.getMonth() + 1).padStart(2, '0'),
        String(occurrence.getDate()).padStart(2, '0'),
      ].join('-');

      if (event.repeat === 'none' && occurrenceKey !== event.date) continue;
      if (!eventOccursOn(event, occurrence)) continue;

      const eventStart = new Date(
        occurrenceKey + 'T' + (event.allDay ? '00:00' : (event.time || '09:00')) + ':00',
      );

      reminders.forEach((reminder) => {
        const amount = Math.max(0, Number(reminder.amount) || 0);
        const unit = reminder.unit || 'minutes';
        const delta = unit === 'days'
          ? amount * 86400000
          : unit === 'hours'
            ? amount * 3600000
            : amount * 60000;

        const trigger = new Date(eventStart.getTime() - delta);
        const triggerKey = trigger.toISOString();
        const sentKey = occurrenceKey + '|' + triggerKey;

        if (
          sent.includes(sentKey)
          || now < trigger
          || now >= new Date(trigger.getTime() + sentWindow)
        ) return;

        const exactTime = event.allDay ? '00:00' : (event.time || '09:00');
        const whenText = amount === 0
          ? 'Comienza ahora'
          : 'En ' + amount + ' ' + (
            unit === 'minutes' ? 'minuto(s)' : unit === 'hours' ? 'hora(s)' : 'día(s)'
          );

        currentNotifications.push({
          id: 'calendar-event-' + event.id + '-' + encodeURIComponent(sentKey),
          emoji: '📅',
          title: whenText + ': ' + event.title,
          description: amount === 0
            ? 'Tu evento comienza ahora' + (event.allDay ? '.' : ' a las ' + exactTime + '.')
            : 'Tu evento está programado para las ' + exactTime + '.',
          module: 'Calendario',
          when: 'Ahora',
          createdAt: now.toISOString(),
        });

        currentNotifications.splice(0, Math.max(0, currentNotifications.length - 50));
        sent.push(sentKey);
        changed = true;
      });
    }

    event.alertNotificationsSent = sent.slice(-200);
  });

  if (changed) {
    setNotifications(currentNotifications);
    persistNotifications(currentNotifications);
    persistEvents(events);
  }

  return { changed, notifications: currentNotifications };
}
