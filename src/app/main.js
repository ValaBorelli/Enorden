import { createListasModule } from '../modules/listas/index.js';
import { createNotasModule } from '../modules/notas/index.js';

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

if (typeof window.render !== 'function') {
  throw new Error('No se pudo iniciar EnOrden: render no está disponible.');
}

window.render();
