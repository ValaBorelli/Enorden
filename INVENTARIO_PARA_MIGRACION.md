# Inventario para migración

Este documento debe utilizarse como checklist general durante la migración.

Su objetivo es evitar que se omitan funcionalidades, componentes visuales, información, persistencia, conexiones o comportamientos que ya forman parte de la aplicación.

Forma de trabajo:

Las casillas se marcarán a medida que cada elemento haya sido migrado y verificado. No basta con trasladar el código: también debe comprobarse que el comportamiento se conserve.

## 1. Estructura general de la aplicación

- [ ] Identidad visual: marca EnOrden, nombre y eslogan.
- [ ] Encabezado superior, botones de acceso y paneles desplegables.
- [ ] Panel de notificaciones y acceso a Configuración.
- [ ] Área principal donde se muestran las pantallas.
- [ ] Barra de navegación inferior y sus estados seleccionados.
- [ ] Orden actual de navegación: Inicio, Calendario, Tareas, Listas, Rutinas, Finanzas, Notas, Entretención, Mapa y Chat.
- [ ] Botón flotante «+» y sus acciones según el módulo.
- [ ] Diseño adaptable a distintos tamaños de pantalla.
- [ ] Temas visuales: Natural, Nocturno, Colorido y Ejecutivo.
- [ ] Idiomas: Español, Inglés y Portugués.
- [ ] Sistema de ventanas, modales, confirmaciones, avisos y cancelaciones.
- [ ] Protección ante el cierre accidental de ventanas con cambios sin guardar.
- [ ] Validaciones y mensajes de error.
- [ ] Selector de fecha EnOrden.
- [ ] Reloj Rueda para seleccionar horas.
- [ ] Selector de cantidad de alertas.
- [ ] Selector de duración de Rutinas.

## 2. Inicio

- [ ] Fecha actual, saludo y presentación inicial.
- [ ] Indicador del clima (actualmente es un dato fijo de muestra).
- [ ] Buscador de información del hogar.
- [ ] Búsqueda por voz.
- [ ] Resumen de tareas pendientes.
- [ ] Resumen de eventos próximos.
- [ ] Resumen de productos pendientes de compra.
- [ ] Tarjetas de cuentas regresivas.
- [ ] Sección «Mis módulos» y accesos a los módulos.
- [ ] Navegación desde las tarjetas hacia las secciones correspondientes.

## 3. Calendario

- [ ] Vistas Año, Mes, Semana y Día.
- [ ] Navegación entre fechas y acceso a Hoy.
- [ ] Selección de días y presentación de eventos.
- [ ] Buscador de eventos y resultados.
- [ ] Crear, editar, eliminar y duplicar eventos.
- [ ] Tipos de evento: normal, cumpleaños, aniversario, Film, Rutina y Tarea.
- [ ] Ámbito personal o familiar.
- [ ] Fecha y hora de inicio y término.
- [ ] Eventos de día completo y eventos de varios días.
- [ ] Prioridad y selección de color.
- [ ] Repeticiones: diaria, semanal, mensual, anual y personalizada.
- [ ] Días de repetición y límites de las series.
- [ ] Excepciones de fechas en eventos recurrentes.
- [ ] Alertas configurables: cantidad, unidad y activación.
- [ ] Vista previa y detección de nombres similares.
- [ ] Detalle del evento y acciones disponibles.
- [ ] Eventos vinculados con Tareas, Rutinas y Entretención.
- [ ] Sincronización de eventos generados por otros módulos.
- [ ] Eventos que cruzan la medianoche.
- [ ] Cuentas regresivas: crear, mostrar, actualizar y eliminar.
- [ ] Tarjetas de cuentas regresivas en Inicio.
- [ ] Generación y almacenamiento de notificaciones de eventos.

## 4. Tareas

- [ ] Pantalla principal y navegación lateral.
- [ ] Contadores y accesos a las distintas vistas.
- [ ] Vistas Mi día, Todas, Familia, Personales, Asignadas, Pendientes y Terminadas.
- [ ] Crear, editar, eliminar, duplicar y completar tareas.
- [ ] Tareas personales y familiares.
- [ ] Asignación de responsables e integrantes.
- [ ] Indicadores de tareas asignadas y no revisadas.
- [ ] Subtareas y subtareas anidadas.
- [ ] Expandir, contraer, mover y ordenar tareas.
- [ ] Completar tareas y sincronizar el estado de sus elementos dependientes.
- [ ] Programación por fecha.
- [ ] Advertencias y validaciones de programación.
- [ ] Sincronización de tareas programadas con Calendario.
- [ ] Secciones de tareas programadas y terminadas.
- [ ] Acciones mediante pulsación prolongada.
- [ ] Arrastrar y soltar tareas.
- [ ] Crear, editar, eliminar y reutilizar plantillas.
- [ ] Guardar tareas existentes como plantillas.
- [ ] Conservación y limpieza de tareas completadas según las reglas actuales.

## 5. Tareas → Proyectos Compartidos

Es una sección de Tareas, no un módulo independiente.

- [ ] Listado y organización de proyectos.
- [ ] Crear, editar, abrir y eliminar proyectos.
- [ ] Anclar y desanclar proyectos.
- [ ] Ordenar y mover proyectos.
- [ ] Generar código y enlace para compartir.
- [ ] Copiar y compartir código o enlace.
- [ ] Pantalla para unirse a un proyecto.
- [ ] Usuarios, roles y permisos representados en el prototipo.
- [ ] Crear y ordenar carpetas.
- [ ] Crear, editar, eliminar y mover tareas dentro del proyecto.
- [ ] Tareas generales fuera de carpetas.
- [ ] Pizarra del equipo.
- [ ] Crear, editar, ordenar y eliminar anotaciones.
- [ ] Colores de anotaciones.
- [ ] Administración y vaciado de la pizarra.
- [ ] Chat visual del proyecto.

Estado actual: es un prototipo local. El chat, la incorporación de usuarios y los permisos no representan colaboración real entre dispositivos.

## 6. Listas

- [ ] Pantalla y secciones de productos.
- [ ] Secciones: Despensa, Congelados, Frutas, Verduras, Limpieza, Cocina, Baño, Personales, Extras y Listo.
- [ ] Agregar productos y seleccionar sección.
- [ ] Marcar y desmarcar productos comprados.
- [ ] Eliminar productos.
- [ ] Estados vacíos y presentación de cada sección.
- [ ] Contador de productos pendientes.
- [ ] Integración del contador con Inicio.
- [ ] Persistencia de los productos.

## 7. Rutinas

- [ ] Listado y tarjetas de rutinas.
- [ ] Crear, editar y eliminar rutinas.
- [ ] Activar y desactivar rutinas.
- [ ] Expandir y contraer tarjetas.
- [ ] Ordenar y mover rutinas.
- [ ] Agregar, editar, eliminar y ordenar tareas internas.
- [ ] Duración de cada tarea.
- [ ] Programación por fechas y horarios.
- [ ] Repetición por días y semanas del mes.
- [ ] Vista previa de las fechas programadas.
- [ ] Integración con Calendario.
- [ ] Detección y resolución de conflictos entre rutinas.
- [ ] Iniciar, ejecutar y detener rutinas.
- [ ] Ejecución secuencial de tareas y control de tiempos.
- [ ] Alarmas, avisos y temporizadores.
- [ ] Posponer y apagar alarmas.
- [ ] Límites de posposición y opciones para detener una rutina.
- [ ] Limpieza de temporizadores y estados de ejecución.
- [ ] Selector de duración mediante rueda.

Estado actual: las alarmas dependen de temporizadores del navegador. Su funcionamiento con la aplicación cerrada requiere una futura integración nativa.

## 8. Finanzas

- [ ] Pantalla y acceso protegido.
- [ ] Configuración inicial de seguridad.
- [ ] Activar o desactivar el bloqueo.
- [ ] Crear y confirmar PIN de cuatro dígitos.
- [ ] Verificar PIN y permitir el acceso.
- [ ] Cambio de PIN.
- [ ] Regla de seguridad administrada para el hogar.
- [ ] Configuración del tiempo de bloqueo automático.
- [ ] Temporizador de bloqueo y desbloqueo.

Estado actual: solo existe el prototipo de seguridad. La planilla de ingresos, gastos y presupuestos todavía no está implementada.

## 9. Notas

- [ ] Pizarra de corcho.
- [ ] Crear notas personales y familiares.
- [ ] Seleccionar colores de papel.
- [ ] Editar y mostrar el contenido de las notas.
- [ ] Corrección de una nota una sola vez.
- [ ] Mostrar visualmente las diferencias de la corrección.
- [ ] Mover notas mediante arrastre.
- [ ] Permisos de visualización, administración y corrección.
- [ ] Identificación del propietario de cada nota.
- [ ] Papelera de notas.
- [ ] Restaurar notas.
- [ ] Vaciar papelera con confirmación.
- [ ] Persistencia y recuperación de las notas.

## 10. Entretención

- [ ] Configuración de preferencias de búsqueda.
- [ ] Selección de películas, series o ambas.
- [ ] Selección de géneros.
- [ ] Selección de plataformas de streaming.
- [ ] Filtros por año.
- [ ] Consulta y presentación de resultados del catálogo.
- [ ] Normalización de resultados y paginación.
- [ ] Ruleta visual y animaciones.
- [ ] Selección aleatoria y presentación del resultado.
- [ ] Nueva sesión y reinicio de la ruleta.
- [ ] Ficha del resultado: título, imagen, sinopsis, año y géneros.
- [ ] Favoritos: agregar, consultar y quitar.
- [ ] Información de disponibilidad de streaming.
- [ ] Plataformas y modalidades de disponibilidad.
- [ ] Enlaces para abrir o buscar contenido en plataformas.
- [ ] Caché de disponibilidad y manejo de errores.
- [ ] Acceso a búsqueda de reseñas en TikTok.
- [ ] Búsqueda de tráileres en YouTube.
- [ ] Selección del idioma para búsquedas de tráileres.
- [ ] Programar una película o serie.
- [ ] Selección de fecha, hora o día completo.
- [ ] Creación del evento correspondiente en Calendario.
- [ ] Aviso previo del evento programado.
- [ ] Créditos de las fuentes utilizadas.

## 11. Mapa

- [ ] Acceso desde la navegación inferior.
- [ ] Pantalla actual y mensaje de módulo en desarrollo.

Estado actual: solo existe la pantalla de presentación. No están implementados mapas, GPS, ubicación compartida, marcadores ni rutas.

## 12. Chat

- [ ] Pantalla y listado de conversaciones.
- [ ] Conversación principal Familia.
- [ ] Selección y navegación de conversaciones.
- [ ] Envío y presentación de mensajes de texto.
- [ ] Identificación del emisor y hora de envío.
- [ ] Responder mensajes.
- [ ] Vista previa y cancelación de respuestas.
- [ ] Reconocimiento de voz y transcripción a texto.
- [ ] Idioma de transcripción según configuración de EnOrden.
- [ ] Presentación de mensajes identificados como transcripciones.
- [ ] Ciclos de conversación de siete días.
- [ ] Vencimiento y eliminación del contenido del ciclo.
- [ ] Inicio de un nuevo ciclo al enviar otro mensaje.
- [ ] Presentación del estado y vencimiento del ciclo.

Estado actual: prototipo local. No existe mensajería real entre integrantes, envío de audio ni sincronización entre dispositivos.

## 13. Notificaciones

- [ ] Almacenamiento y recuperación de notificaciones.
- [ ] Pantalla y tarjetas de notificaciones.
- [ ] Acceso desde el encabezado.
- [ ] Indicadores de notificaciones nuevas.
- [ ] Registro de avisos provenientes de módulos.
- [ ] Avisos de Calendario.
- [ ] Avisos asociados a Rutinas y películas.
- [ ] Control de avisos ya enviados para evitar duplicados.
- [ ] Reglas actuales de presentación y conservación.

## 14. Configuración

- [ ] Perfil del usuario.
- [ ] Nombre de usuario e historial de nombres.
- [ ] Avatar de muestra.
- [ ] Cargar imagen de perfil.
- [ ] Vista previa, recorte, zoom, desplazamiento y rotación de imagen.
- [ ] Guardar imagen de perfil.
- [ ] Correo de ingreso.
- [ ] Correo alternativo y verificación de demostración.
- [ ] Número de WhatsApp y verificación de demostración.
- [ ] Seguridad y dispositivos.
- [ ] Configuración de seguridad de Finanzas.
- [ ] Información del hogar, código y rol.
- [ ] Copiar y compartir código del hogar.
- [ ] Acciones de abandonar o eliminar hogar.
- [ ] Personalización de apariencia.
- [ ] Selección de idioma.
- [ ] Preguntas frecuentes.
- [ ] Ayuda e instrucciones de uso.
- [ ] Sección Contáctanos.
- [ ] Fuentes y créditos.

Estado actual: las verificaciones de contacto y las acciones de administración del hogar son demostraciones locales; no existe un sistema real de cuentas.

## 15. Elementos técnicos y compartidos

- [ ] Estado global y navegación de la aplicación.
- [ ] Funciones compartidas de presentación, validación y ventanas.
- [ ] Persistencia y recuperación de datos.
- [ ] Adaptadores y contratos entre módulos.
- [ ] Integraciones entre Calendario, Tareas, Rutinas, Entretención, Inicio y Notificaciones.
- [ ] Temporizadores, alarmas y procesamiento periódico.
- [ ] Búsqueda por voz y reconocimiento de voz.
- [ ] Portapapeles y función de compartir del dispositivo.
- [ ] Operaciones con archivos, imágenes y Canvas.
- [ ] Protección y cálculo de PIN de Finanzas.
- [ ] Eventos del DOM, arrastre, desplazamiento y gestos táctiles.
- [ ] Diseño adaptable, animaciones y preferencias de movimiento reducido.

### Persistencia actual

Deben conservarse las claves y los datos existentes:

- [ ] Calendario: `"enorden_events"`, `"enorden_event_countdowns"`.
- [ ] Tareas: `"enorden_tasks"`, `"enorden_task_templates"`.
- [ ] Listas: `"enorden_products"`.
- [ ] Rutinas: `"enorden_routines"`.
- [ ] Notas: `"enorden_notes_v1"`, `"enorden_notes_owner_id"`.
- [ ] Proyectos Compartidos: `"enorden_shared_projects"`, `"enorden_shared_project_prefs"`, `"enorden_shared_board_*"`.
- [ ] Chat: `"enorden_chat_v1_messages"`, `"enorden_chat_v1_meta"`.
- [ ] Notificaciones: `"enorden_notifications"`, `"enorden_notifications_opened"`.
- [ ] Entretención: `"enorden_entertainment_favorites"`, `"enorden_entertainment_streaming_cache_v1"`.
- [ ] Perfil: `"enorden_profile_avatar"`, `"enorden_profile_image"`, `"enorden_profile_name"`, `"enorden_profile_name_history"`.
- [ ] Contacto: `"enorden_login_email"`, `"enorden_alternate_email"`, `"enorden_alternate_verified"`, `"enorden_whatsapp"`, `"enorden_whatsapp_verified"`.
- [ ] Hogar: `"enorden_home_code"`, `"enorden_user_id"`, `"enorden_household_device"`, `"enorden_household_member_count"`, `"enorden_household_role"`.
- [ ] Preferencias: `"enorden_language"`, `"enorden_theme"`.
- [ ] Finanzas: `"enorden_finance_admin_rule"`, `"enorden_finance_lock"`, `"enorden_finance_lock_minutes"`, `"enorden_finance_pin_hash"`, `"enorden_finance_unlock_until"`.

Son 38 claves o familias de claves. El prefijo `"enorden_shared_board_*"` representa las claves dinámicas de las pizarras de proyectos.

### Servicios y fuentes externas

- [ ] TMDB mediante el servicio intermediario de Cloudflare Workers.
- [ ] Imágenes del catálogo mediante el servidor de imágenes de TMDB.
- [ ] Información de disponibilidad atribuida a JustWatch a través de TMDB.
- [ ] Búsquedas de reseñas en TikTok.
- [ ] Búsquedas de tráileres en YouTube.
- [ ] Reconocimiento de voz mediante las API disponibles en el navegador.
- [ ] Funciones del navegador para compartir y copiar información.
- [ ] Tipografía Caveat y su licencia.

### Estilos y recursos

- [ ] Estilos globales, variables visuales y tipografía de la aplicación.
- [ ] Estilos de encabezado, navegación, tarjetas, formularios y botones.
- [ ] Estilos de ventanas, selectores y pantallas.
- [ ] Estilos específicos de Calendario, Tareas, Compartidos, Rutinas, Finanzas, Chat y Entretención.
- [ ] Estilos propios de Notas.
- [ ] Diseño adaptable y animaciones.
- [ ] Archivo `"assets/fonts/Caveat-Variable.ttf"`.
- [ ] Licencia `"assets/fonts/OFL.txt"`.

## 16. Estructura técnica actual

La migración debe considerar tanto el código que ya está separado como el que sigue dentro del archivo principal.

- [ ] `"index.html"`: estructura principal, estilos globales y gran parte de la lógica actual de la aplicación.
- [ ] `"src/app/main.js"`: punto de entrada e inicialización.
- [ ] `"src/modules/calendario/"`: aplicación, dominio, datos, contrato, interfaz y pruebas de Calendario.
- [ ] `"src/modules/listas/"`: aplicación, dominio, datos, contrato, interfaz y pruebas de Listas.
- [ ] `"src/modules/notas/"`: aplicación, dominio, datos, contrato, interfaz, estilos y pruebas de Notas.
- [ ] `"src/infrastructure/providers/"`: espacio reservado para proveedores.
- [ ] `"src/platform/web/"`: espacio reservado para la plataforma web.
- [ ] `"src/shared/ui/"`: espacio reservado para interfaz compartida.
- [ ] `"src/styles/"`: espacio reservado para estilos organizados.
- [ ] `"package.json"` y `"package-lock.json"`.
- [ ] `"vite.config.js"` y configuración de ejecución/build.

### Pruebas existentes

- [ ] Pruebas de dominio, fechas y recurrencias de Calendario.
- [ ] Pruebas de repositorio y persistencia de Calendario.
- [ ] Pruebas de alertas y contrato de Calendario.
- [ ] Pruebas de presentación de Calendario.
- [ ] Pruebas de dominio, operaciones e integración de Listas.
- [ ] Pruebas de dominio y permisos de Notas.

## 17. Documentación existente

La migración también debe conservar y respetar la documentación actual:

- [ ] `"ENORDEN_RULES.md"`
- [ ] `"ARQUITECTURA_SPEC.md"`
- [ ] `"ARQUITECTURA_TECNICA_SPEC.md"`
- [ ] `"CALENDARIO_SPEC.md"`
- [ ] `"TAREAS_SPEC.md"`
- [ ] `"COMPARTIDO_SPEC.md"`
- [ ] `"LISTAS_SPEC.md"`
- [ ] `"RUTINAS_SPEC.md"`
- [ ] `"NOTAS_SPEC.md"`
- [ ] `"ENTRETENCION_SPEC.md"`
- [ ] `"CHAT_SPEC.md"`
- [ ] `"CONFIGURACION_SPEC.md"`
- [ ] `"MIGRACION_CHECKLIST.md"`
- [ ] `"MIGRACION_3B_CALENDARIO_CONTINUIDAD.md"`
- [ ] `"NETLIFY_PREVIEW.md"`
- [ ] `"README.md"`
- [ ] `"src/infrastructure/providers/README.md"`
- [ ] `"src/platform/web/README.md"`
- [ ] `"src/shared/ui/README.md"`
- [ ] `"src/styles/README.md"`

## 18. Elementos que no deben confundirse con funcionalidades existentes

Los siguientes puntos aparecen como objetivos o definiciones futuras, pero no están implementados actualmente. No deben darse por migrados ni incorporarse como funcionalidades nuevas durante una etapa que no los contemple:

- [ ] Sincronización real entre dispositivos.
- [ ] Backend, autenticación y cuentas de usuario.
- [ ] Colaboración multiusuario real en Proyectos Compartidos.
- [ ] Mensajería real entre integrantes.
- [ ] Sistema financiero de ingresos, gastos y presupuestos.
- [ ] Mapas, GPS y ubicación compartida.
- [ ] Mapas descargables y funcionamiento offline completo.
- [ ] Alarmas y notificaciones nativas con la aplicación cerrada.
- [ ] Capacitor y servicios nativos.
- [ ] Widgets y funciones específicas del sistema operativo.
- [ ] Pack propio de iconos 3D.
- [ ] Integración automática de aniversarios con Notas.
- [ ] Clima real en Inicio.

Exclusión expresa: el antiguo Reloj Analógico permanece parcialmente en el código heredado, pero está obsoleto y no debe recuperarse como funcionalidad. El selector oficial es el Reloj Rueda.

Regla final: este inventario representa el conjunto de elementos existentes que deben revisarse durante la migración. Cada etapa puede abordar solo una parte, según lo indique el plan de migración, pero no debe olvidar las dependencias ni los elementos relacionados que también forman parte del inventario.
