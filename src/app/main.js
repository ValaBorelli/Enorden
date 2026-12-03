import { createListasModule } from '../modules/listas/index.js';

const listas = createListasModule();

window.enordenListas = listas;
window.enordenListasPersistence.connect(listas.persist);

if (typeof window.render !== 'function') {
  throw new Error('No se pudo iniciar EnOrden: render no está disponible.');
}

window.render();
