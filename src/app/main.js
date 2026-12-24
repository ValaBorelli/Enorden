import { createListasModule } from '../modules/listas/index.js';
import { createNotasModule } from '../modules/notas/index.js';
import { createCalendarModule } from '../modules/calendario/index.js';

const listas = createListasModule();

window.enordenListas = listas;
window.enordenListasPersistence.connect(listas.persist);

const notesDependencies = window.enordenNotesDependencies;

if (!notesDependencies) {
  throw new Error('No se pudo iniciar EnOrden: faltan las dependencias de Notas.');
}

window.enordenNotas = createNotasModule(
  notesDependencies.screen,
  notesDependencies.escapeHTML,
  notesDependencies.showWindowNotice
);

const calendarDependencies = window.enordenCalendarDependencies;

if (!calendarDependencies) {
  throw new Error('No se pudo iniciar EnOrden: faltan las dependencias de Calendario.');
}

const calendar = createCalendarModule(calendarDependencies);
window.enordenCalendar = calendar;
window.enordenCalendarContract = calendar.contract;
calendar.processEventAlerts();
setInterval(() => calendar.processEventAlerts(), 1000);

if (typeof window.render !== 'function') {
  throw new Error('No se pudo iniciar EnOrden: render no está disponible.');
}

window.render();
