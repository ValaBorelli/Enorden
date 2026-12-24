# Continuidad oficial — MIG-0014 — Calendario 3B

## 1. Estado y propósito

Documento de continuidad para que el siguiente chat audite y continúe MIG-0014 sin perder decisiones ni reconstruir el trabajo existente.

**Estado: EN CURSO. No está validada ni cerrada.**

- Rama autorizada: `EnOrden-Desarrollo`.
- Baseline previo: `f333215a8a45a5060125ef4c30b5450c4a946298`.
- ENTRADA MIG-0014: `57cd2dd2dca54d0b512e55177e948cb09b1350f2`.
- HEAD auditado: `89aabd04e9afa59797de834a5e8f3eb1d9f668d0`.
- Hay 29 commits desde la ENTRADA hasta ese HEAD.
- Preservar todos los commits y archivos existentes. No reconstruir ni revertir la migración.

## 2. Protocolo operativo obligatorio

Prevalecen `ENORDEN_RULES.md` y `MIGRACION_CHECKLIST.md`.

- Todo cambio de código o documentación y todo commit se realiza exclusivamente desde el Codespace existente, mediante terminal y Git.
- Prohibidas las escrituras mediante GitHub API, editores web u otros entornos.
- Trabajar exclusivamente en `EnOrden-Desarrollo`.
- `main` está protegida. Cualquier operación requiere autorización expresa y específica de Vale.
- Antes de modificar archivos: verificar Codespace, rama, SHA local y remoto y `git status`.
- Si hay divergencias, cambios inesperados o no se puede verificar el estado, detenerse e informar. No sincronizar ni corregir por iniciativa propia.
- Si no hay acceso operativo al Codespace, detenerse. No sustituir el método.
- No repetir investigaciones de cuotas, plan o creación del Codespace: están documentadas en DOC-0001.
- Una autorización no amplía el alcance ni permite modificar otros módulos.
- Nunca afirmar pruebas o verificaciones que no se hayan ejecutado.
- Cada proceso debe registrar ENTRADA y SALIDA en la bitácora.
- Dar a Vale un comando por mensaje, esperar su resultado y mantener las instrucciones breves.

## 3. Objetivo de MIG-0014

Migrar incrementalmente el Calendario desde el script clásico de `index.html` a `src/modules/calendario/`, sin reescribir la aplicación.

Arquitectura de seis capas:
- `ui/`
- `application/`
- `domain/`
- `data/`
- `contracts/`
- `tests/`

Tecnología: JavaScript nativo, HTML y CSS; sin framework visual ni dependencias nuevas. Mantener la aplicación web funcional y la compatibilidad existente.

## 4. Decisiones funcionales aprobadas en 3A

### Funciones que deben preservarse

- Vistas Año, Mes, Semana y Día.
- Navegación de fechas y acción Hoy.
- Búsqueda y selección de eventos.
- Prioridad, color y operaciones CRUD.
- Duplicación y eliminación.
- Recurrencias, días de semana y exclusiones.
- Eventos de varios días, todo el día y con horas.
- Ámbitos Personal y Familiar.
- Alertas, notificaciones y cuentas regresivas en Inicio.

Personal y Familiar permanecen visibles conjuntamente. No agregar filtros ni permisos.

### Persistencia

Claves existentes:
- `enorden_events`
- `enorden_event_countdowns`
- `enorden_notifications`

Preservar estructuras, identificadores, relaciones y datos históricos.

Campos conocidos del evento:

`id`, `seriesId`, `title`, `type`, `date`, `endDate`, `time`, `endTime`, `allDay`, `scope`, `priority`, `color`, `repeat`, `weekdays`, `excludedDates`, `alertEnabled`, `alerts`, `links`, `createdAt`, `taskId`, `routineId`, `filmId`, `routineGenerated`, `alertNotificationsSent`, `notificationSentFor`.

Fechas `YYYY-MM-DD`; horas `HH:mm`; el modelo actual no define zona horaria explícita.

### Eventos nocturnos

- Evento no recurrente: si `endDate` coincide con `date` y `endTime` es menor que `time`, al guardar se avanza `endDate` un día.
- Si se indicó una fecha final posterior, se respeta.
- Horas iguales no significan automáticamente 24 horas.
- Eventos de todo el día quedan excluidos.
- En recurrencias, `endDate` de la serie sigue siendo el límite inclusivo y no se modifica.
- Cada ocurrencia calcula su fecha final efectiva desde su fecha y horas; si `endTime` es menor que `time`, termina al día siguiente.
- Usar aritmética de fechas locales, incluidos cambios de mes, año y años bisiestos.

### Cuentas regresivas

Preservar comportamiento y clave `enorden_event_countdowns`. Verificar integridad y asociación con eventos.

### Integraciones actuales

Consumidores activos identificados:
- Inicio: próximos eventos y cuentas regresivas.
- Tareas: `taskId` y `calendarEventId`.
- Rutinas: eventos y alertas.
- Entretención: eventos asociados a películas.
- Sistema global de notificaciones.

No se identificaron integraciones activas con Listas, Mapa, Chat, Compartidos, Notas o Finanzas.

`calendar-contract.js` debe exponer solo las operaciones requeridas por consumidores activos.

### Futuras integraciones

- Mantener Selector de Fecha EnOrden y Reloj Rueda. Reloj Analógico está obsoleto.
- No implementar integración con Notas en MIG-0014.
- Contrato futuro posible: tras guardar un aniversario, Calendario podría emitir `calendar.anniversary.created` con `{eventId,title,date:"YYYY-MM-DD",source:"calendar"}`.
- Notas será responsable de persistencia, idempotencia por `eventId` y prevención de duplicados. Calendario no escribirá datos de Notas.

## 5. Archivos existentes identificados

Agregados:
- `src/modules/calendario/application/calendar-queries.js`
- `src/modules/calendario/application/calendar-use-cases.js`
- `src/modules/calendario/contracts/calendar-contract.js`
- `src/modules/calendario/data/local-calendar-repository.js`
- `src/modules/calendario/domain/calendar-date.js`
- `src/modules/calendario/domain/event-recurrence.js`
- `src/modules/calendario/index.js`
- `src/modules/calendario/tests/calendar-alerts.test.js`
- `src/modules/calendario/tests/calendar-contract.test.js`
- `src/modules/calendario/tests/calendar-domain.test.js`
- `src/modules/calendario/tests/calendar-repository.test.js`
- `src/modules/calendario/tests/calendar-ui.test.js`
- `src/modules/calendario/ui/countdown-widget.js`
- `src/modules/calendario/ui/event-editor.js`
- `src/modules/calendario/ui/render-calendar.js`

Modificados:
- `MIGRACION_CHECKLIST.md`
- `index.html`
- `src/app/main.js`

La comparación general también registró cambios en documentación y reglas. Confirmar siempre el diff real antes de atribuir cambios.

## 6. Historial de commits de MIG-0014

1. `57cd2dd2dca54d0b512e55177e948cb09b1350f2` — Registra entrada MIG-0014: implementación de Calendario
2. `3492b950ce3f061a2313b0885f1c18e300fd8f56` — Agrega utilidades locales de fecha para Calendario
3. `b8e417db5bb3fc6ba471953c265e79099e126f86` — Extrae reglas puras de recurrencia y ocurrencias de Calendario
4. `511fee46e8b99b4015de6d91682f5d9507dedb88` — Agrega pruebas de fechas, recurrencias y eventos nocturnos
5. `7b3b5caf75659d8bc813f88a9bacbde7089ca7b3` — Agrega repositorios locales compatibles de Calendario
6. `fd28eec17be4170d263489a87c31b9f4d53bdc9b` — Agrega casos de uso de persistencia y cuentas regresivas
7. `ee83000f43cb30ac004081467ab39101bdf9378c` — Agrega consulta compartida de próximos eventos de Calendario
8. `a4454313b9c3afeb3597c106bfaba5dde521ea54` — Agrega pruebas de persistencia e integridad de cuentas regresivas
9. `b27e5f2cc173e0285f013be83d6abd95b567b67d` — Define contrato público mínimo para consumidores activos de Calendario
10. `0ff3b1d51b10c59273e354729260a852a56ffdd3` — Compone capas iniciales del módulo Calendario
11. `5423724ee16d2f3b6c045d08e9b2499281fe997a` — Prueba contrato público y consumidores actuales de Calendario
12. `5e93d6186fb50c0bbb4e0a33f2158615457e84aa` — Extrae el widget actual de cuentas regresivas de Inicio
13. `70d69049f8059f93ed981867dadb447c7db0765a` — Conecta el widget de cuentas regresivas al módulo Calendario
14. `23027b2112ad40cf913529933b85781f36bd9d79` — Compone el módulo Calendario en el arranque de EnOrden
15. `abf6a0c87b0fde17360700148c8f30b34b84b983` — Conecta Calendario modular con persistencia e integraciones existentes
16. `756e1c225e8011fdb87732f7cd56f4c988beb2c4` — Refuerza el parseo de años en fechas locales
17. `11fa88a307cd893ea8a213207eaf3ce3cc3b6df0` — Aplica término nocturno efectivo también a registros simples heredados
18. `6d47876988091227eeac508a23cd03c1ffdcfd0f` — Preserva el año visible en las cuentas regresivas
19. `cf4d6683ab574e600efcade0352ec1e70f89a9fc` — Simplifica eliminación de cuentas regresivas sin dependencia de this
20. `def38076d6b67bb681bfa536380be45de3a47d16` — Calcula fecha efectiva de término para eventos nocturnos heredados
21. `acc19d4483d86f74f1f11f495b3ff869ac4b69dc` — Prueba compatibilidad nocturna de eventos históricos
22. `2ac98d571a80100ccc7e1f675388eab171b3862d` — Extrae el renderizado de las vistas de Calendario
23. `49f306e373d8b129af4c8c775fb04769f0216b79` — Integra el renderizador de Calendario en su composición
24. `9e9a350c3c506c9bc7a58098f40886f0cd3e8d87` — Delegar las vistas de Calendario a su capa de interfaz
25. `32fdeb29b7ae49b136e21093fee870c06d64a801` — Extrae cálculos de hora y fecha del editor de eventos
26. `2bcc1e4ca17a7153e14db8924259b823d837172b` — Agrega pruebas de renderizado de las cuatro vistas de Calendario
27. `0b58970190dedeab4b4cb647fd85d078de82f531` — Integra helpers del editor de eventos
28. `075e51abdfa3b10ad53220a960078b7d73e7eeed` — Delegar cálculos del editor a la UI modular de Calendario
29. `89aabd04e9afa59797de834a5e8f3eb1d9f668d0` — Prueba alertas y deduplicación de Calendario

## 7. Hallazgos técnicos pendientes

- `src/modules/calendario/tests/calendar-alerts.test.js` importa `../application/calendar-alerts.js`.
- Ese archivo no existe en `EnOrden-Desarrollo` en el estado auditado.
- `src/modules/calendario/index.js` tampoco incorpora `processCalendarEventAlerts`.
- El archivo `calendar-alerts.js` fue creado accidentalmente en `main` y eliminado después mediante un commit correctivo autorizado. No asumir que su ausencia en desarrollo es intencional ni recrearlo sin auditar.
- `src/app/main.js` importa `createCalendarModule` e instancia el módulo.
- Auditar imports, composición, contratos y consumidores antes de proponer correcciones.
- No asumir que las seis capas están completas por la mera existencia de carpetas y archivos.
- Revisar si faltan repositorio separado de cuentas regresivas, reglas de series/alertas, estilos propios y pruebas de casos de uso. Son puntos de auditoría, no autorización automática para ampliar alcance.

## 8. Validaciones no realizadas durante la implementación original

No se documentó ejecución de:
- `node --test`
- `node --check`
- `npm run build`
- `git diff --check`
- pruebas manuales en navegador
- revisión visual de las cuatro vistas
- persistencia tras recarga
- alertas y deduplicación
- regresión de Inicio, Tareas, Rutinas y Entretención

La existencia de archivos de test no significa que se hayan ejecutado. El siguiente chat debe determinar las pruebas pertinentes, ejecutarlas desde Codespaces y registrar resultados reales.

## 9. Secuencia para el siguiente chat

1. Leer `ENORDEN_RULES.md`, `ARQUITECTURA_SPEC.md`, `PLAN_DE_MIGRACION.md`, `INVENTARIO_PARA_MIGRACION.md`, `CALENDARIO_SPEC.md` y las secciones pertinentes de `MIGRACION_CHECKLIST.md`.
2. Leer este documento completo.
3. Verificar Codespace, rama, SHA local/remoto y árbol limpio. No repetir investigación de cuotas.
4. Inspeccionar el estado real de los archivos del módulo, `index.html`, `src/app/main.js` y dependencias.
5. Comparar el código con las decisiones aprobadas en 3A y la ENTRADA MIG-0014.
6. Presentar a Vale una auditoría: implementado, faltante, defectos, elementos no probados y correcciones mínimas propuestas.
7. Esperar confirmación antes de modificar código.
8. Continuar incrementalmente, una etapa a la vez, con pruebas y revisión.
9. Preservar commits y archivos existentes salvo correcciones específicas aprobadas.
10. Registrar resultados y SALIDA solo cuando se cumplan los criterios de cierre y Vale pueda revisar el trabajo.

## 10. Incidente en `main`

- Commit accidental: `07e041c58ce2d402da1aa868db74c37ab179d8a0`.
- Commit correctivo autorizado: `d07272b3a8a739dd71f53d1a0ac4042695bcb884`.
- La corrección eliminó únicamente `src/modules/calendario/application/calendar-alerts.js`.
- El árbol de `main` quedó restaurado al estado previo al incidente, pero ambos commits permanecen en el historial.
- No se realizó reset, force-push ni reescritura de historia.
- Este registro es informativo y no autoriza nuevas operaciones en `main`.

## 11. Límites absolutos

- No reconstruir MIG-0014 desde cero.
- No descartar ni revertir los 29 commits.
- No modificar otros módulos para resolver problemas de Calendario sin autorización.
- No implementar la futura integración con Notas.
- No modificar `main`, sincronizarla, fusionar, publicar, crear PR ni desplegar.
- No declarar MIG-0014 cerrada antes de validar los pendientes.
- No reemplazar Codespaces por GitHub API, editor web u otro entorno.

Este documento es un paquete de continuidad y auditoría. No sustituye las especificaciones oficiales ni amplía la autorización de trabajo.
