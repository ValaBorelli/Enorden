if (typeof window.render !== 'function') {
  throw new Error('No se pudo iniciar EnOrden: render no está disponible.');
}

window.render();
