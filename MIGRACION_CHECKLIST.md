# EnOrden — Checklist y bitácora oficial de migración

**Documento de control:** registro obligatorio del proceso de migración hacia la arquitectura modular por capas.  
**Documento rector:** `ENORDEN_RULES.md`.  
**Referencias técnicas:** `ARQUITECTURA_SPEC.md`, `ARQUITECTURA_TECNICA_SPEC.md` y especificaciones funcionales `*_SPEC.md`.  
**Rama de trabajo:** `EnOrden-Desarrollo`.  
**Rama protegida:** `main`.

---

## 1. Propósito

Este documento es la fuente de continuidad del proceso de migración de EnOrden. Debe permitir conocer qué se planificó, qué se inició, qué se completó, qué se verificó, qué permanece pendiente y cuál es el siguiente paso, incluso si cambia el chat o la persona que continúa el trabajo.

No es solo una lista de tareas: es una bitácora cronológica y verificable. Se actualizará durante todo el proceso y no se eliminarán ni sobrescribirán registros históricos para ocultar cambios de estado.

## 2. Reglas obligatorias: entrada y salida

**Ningún proceso de migración puede comenzar sin registrar primero su ENTRADA. Ningún proceso puede darse por terminado sin registrar después su SALIDA.**

Cada proceso —incluidos diagnóstico, diseño, preparación de una capa, implementación, pruebas, corrección, integración o auditoría— debe tener ambos registros.

### 2.1. Registro de ENTRADA

Antes de ejecutar cualquier trabajo, agregar un registro de entrada que indique:

- ID único del proceso.
- Fecha y hora de inicio.
- Etapa, módulo o área involucrada.
- Objetivo y motivo.
- Alcance exacto: qué se hará y qué queda fuera.
- Archivos, carpetas, contratos, datos o servicios que podrían verse afectados (si se conocen).
- Estado inicial y commit de referencia de la rama.
- Dependencias y requisitos previos.
- Riesgos o posibles regresiones.
- Resultado esperado y criterios para considerar el proceso terminado.
- Aprobación de Vale cuando el trabajo implique cambios que deban ser autorizados.

La entrada debe quedar registrada **antes de inspeccionar o modificar elementos como parte de ese proceso**. Si durante el análisis aparece un alcance nuevo, se detendrá el trabajo y se registrará una ampliación o un proceso nuevo antes de ejecutarlo.

### 2.2. Registro de SALIDA

Al finalizar, detener o suspender el trabajo, agregar un registro de salida que indique:

- ID del proceso al que corresponde.
- Fecha y hora de término o interrupción.
- Estado: completado, completado parcialmente, bloqueado o interrumpido.
- Trabajo realizado realmente (no lo que se esperaba realizar).
- Archivos/carpetas creados, modificados, movidos o eliminados.
- Pruebas ejecutadas y resultado real de cada una; indicar expresamente las no ejecutadas.
- Revisiones visuales o Deploy Previews, si correspondieron, y su resultado.
- Problemas, decisiones, desviaciones respecto del plan y motivo.
- Pendientes y riesgos que permanecen.
- Commit/SHA final y rama donde quedaron los cambios.
- Siguiente paso concreto y cualquier instrucción necesaria para retomarlo.

**No se permite declarar un proceso completado si sus criterios de salida no se verificaron.** Si el trabajo se interrumpe, se registra una salida de interrupción aunque no se haya completado. Para retomarlo se crea una nueva entrada que referencia el ID anterior.

### 2.3. Registro cronológico e integridad

- Los registros se agregan al final de la bitácora; no se reemplazan por resúmenes.
- Las correcciones a un registro se agregan como aclaraciones fechadas, conservando el texto anterior cuando sea relevante para la trazabilidad.
- Cada entrada debe tener una salida correspondiente, aunque sea de interrupción.
- No se iniciará otro proceso dependiente mientras el anterior siga abierto, salvo que Vale autorice expresamente el trabajo paralelo y se registren sus dependencias.
- Una conversación, una intención o una propuesta no equivale a un cambio implementado.
- Nunca se afirmará que algo fue probado, revisado, publicado o sincronizado si no se verificó.

## 3. Estados del checklist

Usar estos estados de manera consistente:

- [ ] **Pendiente:** todavía no iniciado.
- [~] **En curso:** tiene ENTRADA registrada y aún no tiene SALIDA.
- [x] **Completado:** tiene SALIDA y se verificaron todos sus criterios.
- [!] **Bloqueado:** no puede continuar; registrar motivo y condición para desbloquearlo.
- [-] **No aplica:** se justificó por qué no corresponde; no usar para omitir trabajo sin explicación.

El estado de una etapa o módulo debe reflejar el estado real de sus procesos, no una estimación.

## 4. Procedimiento general de migración

La secuencia vigente fue aprobada expresamente por Vale el 2026-11-30, después de contrastarla con la sección 12 de `ARQUITECTURA_TECNICA_SPEC.md`. La arquitectura objetivo se implementará de forma progresiva, sin reescritura total y preservando la aplicación web durante toda la transición.

### Etapa 0 — Preparación y diagnóstico del estado actual

- [x] Confirmar rama activa: `EnOrden-Desarrollo`.
- [x] Verificar SHA actual de `EnOrden-Desarrollo` y de `main`; registrar la relación entre ambas ramas.
- [x] Revisar `ENORDEN_RULES.md` y las especificaciones de arquitectura vigentes.
- [x] Inspeccionar la estructura real del repositorio y el estado del código.
- [x] Inventariar módulos, archivos, servicios compartidos, proveedores, plataformas y recursos.
- [x] Identificar dependencias entre módulos y puntos de acoplamiento.
- [x] Identificar datos, preferencias, configuraciones, recursos e integraciones que deben preservarse.
- [x] Identificar funcionalidades existentes, incluidas las que todavía no estén reflejadas correctamente en la arquitectura objetivo.
- [x] Identificar pruebas existentes, cobertura y mecanismos reales de ejecución.
- [x] Registrar dudas, contradicciones documentales y decisiones pendientes para Vale.

**Criterio de salida:** diagnóstico sustentado en el código real, con dependencias, riesgos, funcionalidades que preservar y vacíos conocidos. No se modifica código como parte del diagnóstico salvo autorización registrada.

### Etapa 1 — Mapa y orden de migración

- [x] Crear inventario de módulos y áreas transversales.
- [x] Registrar para cada módulo su estado actual, dependencias, complejidad y riesgos.
- [x] Identificar servicios compartidos y capacidades de infraestructura de las que depende cada módulo.
- [x] Proponer un orden de migración justificado por dependencias y riesgo.
- [x] Identificar tareas previas que deban resolverse antes de migrar módulos.
- [x] Presentar el mapa y el orden propuesto a Vale.
- [x] Registrar las decisiones y aprobaciones recibidas.

**Criterio de salida:** mapa, dependencias y secuencia revisados y aprobados por Vale. La aprobación de la secuencia corregida queda registrada en la ampliación cronológica posterior a MIG-0002.

### Etapa 2 — Definición del patrón técnico de migración

- [ ] Revisar la arquitectura técnica aprobada como guía de implementación, distinguiendo requisitos obligatorios, objetivos y decisiones aún abiertas.
- [ ] Definir cómo se aplicarán las seis capas de cada módulo: `ui/`, `application/`, `domain/`, `data/`, `contracts/` y `tests/`.
- [ ] Definir responsabilidades y límites de `app/`, `shared/`, `infrastructure/providers/`, `platform/` y `styles/`.
- [ ] Establecer reglas de dependencias, imports, composición, contratos y prevención de ciclos.
- [ ] Definir el patrón de compatibilidad progresiva con la aplicación actual y su versión web.
- [ ] Definir principios de preservación, lectura y escritura de datos existentes; no cambiar formatos ni claves sin estrategia aprobada.
- [ ] Identificar las decisiones técnicas pendientes y presentarlas a Vale cuando impliquen elegir tecnología, proveedor, dependencia o modificar alcance.
- [ ] Definir criterios mínimos de pruebas y verificación por etapa, sin inventar herramientas ni instalar dependencias.
- [ ] Registrar cualquier ajuste documental necesario, sin modificar documentos fuera del alcance aprobado.
- [ ] Presentar el patrón completo a Vale y obtener su aprobación antes de aplicarlo en código.

**Criterio de salida:** patrón técnico coherente con las especificaciones vigentes, aprobado por Vale, compatible con la aplicación existente y sin decisiones tecnológicas no autorizadas. Esta etapa no incluye migrar módulos ni crear todavía la estructura de carpetas.

### Etapa 3 — Preparación de estructura mínima y punto de entrada

- [ ] Registrar ENTRADA específica de preparación.
- [ ] Diseñar el alcance mínimo de carpetas y archivos de arquitectura necesarios para iniciar la transición.
- [ ] Definir el punto de entrada y la composición inicial de la aplicación, manteniendo operativa la versión web.
- [ ] Preparar únicamente la estructura mínima aprobada; no crear implementaciones vacías o servicios genéricos sin propósito.
- [ ] Evitar mover o reescribir el código funcional de módulos en esta etapa.
- [ ] Verificar rutas, imports, carga inicial, navegación y funcionamiento web.
- [ ] Revisar que la estructura no introduzca dependencias, herramientas o proveedores nuevos.
- [ ] Revisar la vista previa de Netlify cuando corresponda.
- [ ] Registrar pruebas, resultados, limitaciones y SHA en SALIDA.

**Criterio de salida:** existe una estructura mínima y un punto de entrada funcional, la aplicación web continúa operativa y la preparación fue verificada. No se extrae ningún módulo antes de superar esta etapa.

### Etapa 4 — Migración individual de módulos

La migración se hará de uno en uno. Cada módulo tendrá su propio proceso ENTRADA/SALIDA, análisis detallado, plan aprobado por Vale, implementación incremental, pruebas y revisión visual. No se comienza el módulo siguiente hasta cerrar satisfactoriamente el anterior.

**Orden aprobado:**
1. Listas.
2. Notas.
3. Calendario.
4. Tareas, incluyendo el subsistema Compartidos dentro de Tareas.
5. Rutinas.
6. Chat.
7. Entretención.

**Checklist obligatorio por módulo:**
- [ ] Registrar ENTRADA específica del módulo.
- [ ] Revisar su especificación funcional vigente y el código actual completo que resulte relevante.
- [ ] Inventariar pantallas, componentes, estados, reglas, datos, persistencia, permisos, integraciones y flujos.
- [ ] Identificar dependencias entrantes/salientes y límites del módulo.
- [ ] Preparar un plan detallado de archivos y cambios por capa.
- [ ] Identificar riesgos de regresión, compatibilidad y preservación de datos.
- [ ] Presentar el plan a Vale y obtener aprobación antes de modificar código.
- [ ] Implementar en partes pequeñas, manteniendo la aplicación operativa.
- [ ] Separar interfaz, casos de uso, dominio, datos y contratos sin alterar reglas funcionales aprobadas.
- [ ] Mantener o adaptar integraciones mediante contratos y adaptadores acordados.
- [ ] Crear o actualizar pruebas del módulo sin añadir herramientas no autorizadas.
- [ ] Ejecutar pruebas pertinentes y registrar resultados reales; declarar expresamente las no ejecutadas.
- [ ] Verificar persistencia, datos preexistentes, estados, permisos y flujos.
- [ ] Verificar que otros módulos no hayan sufrido cambios involuntarios.
- [ ] Revisar interfaz y Deploy Preview cuando corresponda.
- [ ] Corregir regresiones y volver a probar.
- [ ] Actualizar documentación solo si el alcance lo autoriza y la implementación lo requiere.
- [ ] Registrar SALIDA con archivos, pruebas, resultados, pendientes y SHA.
- [ ] Esperar el cierre verificado antes de iniciar el módulo siguiente.

**Criterio de salida:** el módulo cumple las responsabilidades y estructura acordadas, conserva funcionalidades y datos, respeta contratos y supera las verificaciones aplicables. Si quedan pendientes, permanece parcial o bloqueado; no se declara completado.

**Fuera de la secuencia funcional por ahora:** Finanzas y Mapa permanecen en el inventario, pero no se migrarán hasta que Vale confirme sus alcances, reglas y especificaciones. Compartidos no es un módulo independiente. El plan de emergencia no es un módulo aprobado.

### Etapa 5 — Servicios compartidos e infraestructura

- [ ] Registrar ENTRADA del proceso transversal.
- [ ] Inventariar capacidades comunes que realmente hayan surgido de los módulos migrados.
- [ ] Revisar persistencia, identidad, seguridad, conectividad, sincronización, notificaciones, archivos y demás servicios pertinentes.
- [ ] Distinguir responsabilidades de EnOrden, adaptadores de proveedores y adaptadores de plataforma.
- [ ] Definir contratos estables antes de conectar implementaciones.
- [ ] Evitar diseñar servicios genéricos anticipadamente o duplicar capacidades existentes.
- [ ] Comprobar que los módulos no dependan directamente de SDK, APIs o detalles de proveedores.
- [ ] Migrar/adaptar capacidades mediante procesos acotados y aprobados.
- [ ] Verificar compatibilidad y ejecutar pruebas pertinentes.
- [ ] Registrar SALIDA con capacidades implementadas, pendientes y decisiones abiertas.

**Criterio de salida:** servicios compartidos con responsabilidades claras y contratos/adaptadores apropiados, sin acoplamientos evitables y con consumidores verificados.

### Etapa 6 — Integración y comunicación entre módulos

- [ ] Registrar ENTRADA de integración.
- [ ] Inventariar flujos que atraviesan más de un módulo.
- [ ] Verificar comunicación mediante contratos, sin imports de implementaciones internas ajenas.
- [ ] Revisar dependencias circulares y acoplamientos indebidos.
- [ ] Probar flujos integrados representativos.
- [ ] Verificar permisos, estados, errores y persistencia en los límites.
- [ ] Corregir incompatibilidades mediante cambios acotados y aprobados.
- [ ] Registrar SALIDA y flujos verificados o pendientes.

**Criterio de salida:** los flujos integrados acordados funcionan y respetan los límites de arquitectura.

### Etapa 7 — Pruebas generales y regresión

- [ ] Registrar ENTRADA de validación general.
- [ ] Revisar pruebas unitarias y de módulo.
- [ ] Ejecutar pruebas de contratos, integración y end-to-end disponibles y pertinentes.
- [ ] Revisar navegación y flujos principales.
- [ ] Verificar creación, lectura, edición y eliminación de información.
- [ ] Verificar persistencia y compatibilidad de datos existentes.
- [ ] Verificar preferencias, configuraciones, autenticación y permisos.
- [ ] Revisar comportamiento offline y recuperación de conectividad cuando esté implementado.
- [ ] Verificar que la versión web continúe funcionando.
- [ ] Registrar fallos, correcciones, pruebas repetidas y resultados reales.
- [ ] Registrar SALIDA con cobertura y limitaciones conocidas.

**Criterio de salida:** pruebas acordadas ejecutadas y aprobadas; toda prueba no disponible o pendiente queda identificada. No se declara cobertura total sin evidencia.
### Etapa 8 — Auditoría de arquitectura y documentación

- [ ] Registrar ENTRADA de auditoría.
- [ ] Verificar las seis capas de cada módulo.
- [ ] Verificar dirección de dependencias y ausencia de ciclos.
- [ ] Verificar contratos y adaptadores.
- [ ] Verificar aislamiento de proveedores y plataformas.
- [ ] Verificar ubicación y responsabilidad de servicios compartidos.
- [ ] Comparar documentación con implementación real.
- [ ] Registrar excepciones, deuda técnica y pendientes.
- [ ] Presentar resultados a Vale.
- [ ] Registrar SALIDA y conclusión.

**Criterio de salida:** auditoría basada en evidencia, desviaciones identificadas y conclusión revisada con Vale.

### Etapa 9 — Publicación y sincronización (solo con autorización expresa)

- [ ] Registrar ENTRADA de preparación de publicación.
- [ ] Confirmar alcance del PR y archivos incluidos.
- [ ] Revisar pruebas, cambios y Deploy Preview.- [ ] Presentar el resultado a Vale y esperar autorización expresa para integrar en `main`.- [ ] Solo si Vale autoriza, realizar el merge mediante el flujo aprobado.- [ ] Registrar SHA publicado.
- [ ] Seguir `ENORDEN_RULES.md` para evaluar y, si corresponde, sincronizar `EnOrden-Desarrollo` desde `main`.
- [ ] Si hay divergencias o cambios exclusivos, detenerse y pedir instrucciones.
- [ ] Verificar y registrar el resultado de la sincronización.
- [ ] Registrar SALIDA de publicación.

**Criterio de salida:** publicación y sincronización, si fueron autorizadas y procedían, verificadas y documentadas. Esta etapa no autoriza por sí misma a modificar `main`.

---

## 5. Ficha reutilizable por módulo
Copiar esta ficha para cada módulo del inventario. No asumir que un módulo está listo para migrarse antes de completar su diagnóstico y dependencias.

| Módulo | Estado inicial | Dependencias principales | Prioridad aprobada | Estado |
|---|---|---|---|---|
| Calendario | Por diagnosticar | Por identificar | Pendiente | Pendiente |
| Tareas | Por diagnosticar | Por identificar | Pendiente | Pendiente |
| Listas | Por diagnosticar | Por identificar | Pendiente | Pendiente |
| Rutinas | Por diagnosticar | Por identificar | Pendiente | Pendiente |
| Finanzas | Creación/implementación pendiente según documentación revisada | Por definir | Pendiente | Pendiente |
| Notas | Por diagnosticar | Por identificar | Pendiente | Pendiente |
| Entretención | Por diagnosticar | Por identificar | Pendiente | Pendiente |
| Mapa | Alcance y especificación por confirmar | Por identificar | Pendiente | Pendiente |
| Chat | Por diagnosticar | Por identificar | Pendiente | Pendiente |

**Nota:** Compartidos es una página dentro de Tareas y un subsistema de proyectos; no debe registrarse como módulo independiente. Plan de emergencia no se incorpora como módulo aprobado sin decisión expresa de Vale.

Para cada módulo, registrar:
- Diagnóstico y funcionalidades existentes.
- Dependencias entrantes y salientes.
- Inventario de datos y persistencia.
- Diseño de las seis capas.
- Procesos de entrada/salida asociados.
- Pruebas y resultados.
- Pendientes, riesgos y decisión de cierre.

---

## 6. Plantillas obligatorias de registro

### 6.1. Plantilla de ENTRADA

Copiar y completar antes de iniciar cada proceso:

```markdown
#### ENTRADA — [ID del proceso] — [Nombre breve]

- Fecha y hora:
- Etapa / módulo / área:
- Objetivo:
- Motivo:
- Alcance incluido:
- Fuera de alcance:
- Rama y SHA inicial:
- Archivos, carpetas, datos o servicios involucrados:
- Dependencias y requisitos previos:
- Estado inicial:
- Riesgos:
- Resultado esperado:
- Criterios de salida:
- Aprobación de Vale / referencia:
- Responsable o chat que inicia:
- Estado: EN CURSO
```

### 6.2. Plantilla de SALIDA

Copiar y completar al terminar, bloquear o interrumpir cada proceso:

```markdown
#### SALIDA — [ID del proceso] — [Nombre breve]

- Fecha y hora:
- Entrada relacionada:
- Estado final: COMPLETADO / PARCIAL / BLOQUEADO / INTERRUMPIDO
- Trabajo realizado:
- Archivos y recursos creados:
- Archivos y recursos modificados:
- Archivos y recursos movidos o eliminados:
- Pruebas ejecutadas y resultados:
- Pruebas no ejecutadas:
- Revisión visual / Deploy Preview:
- Problemas o desviaciones:
- Decisiones tomadas y por quién:
- Pendientes:
- Riesgos conocidos:
- Rama y SHA final:
- Siguiente paso concreto:
- Instrucciones para retomar:
```

### 6.3. Plantilla para ampliar el alcance

Si durante un proceso aparece trabajo adicional no contemplado:

```markdown
#### AMPLIACIÓN — [ID nuevo o relacionado]

- Fecha y hora:
- Proceso relacionado:
- Necesidad detectada:
- Nuevo alcance propuesto:
- Motivo y riesgos:
- ¿Requiere aprobación de Vale?:
- Decisión:
- Proceso de entrada relacionado:
```

No ejecutar el alcance adicional antes de registrarlo y obtener la aprobación que corresponda.

---

## 7. Historial cronológico de procesos

Agregar aquí todos los registros de ENTRADA, SALIDA, interrupción y ampliación en orden cronológico. No borrar entradas anteriores.

**Todavía no se ha iniciado la migración de código.** La creación de este documento no equivale a haber diagnosticado ni migrado módulos.

### Estado inicial de la bitácora

- Fecha de creación: 2026-11-30.
- Rama de trabajo: `EnOrden-Desarrollo`.
- SHA de referencia al crear esta bitácora: `443714b4383582093a9cef393929155e149943b1`.
- `main` permanece protegida y no se modifica.
- Diagnóstico del código: pendiente.
- Mapa y orden de migración: pendiente.
- Patrón técnico aprobado para implementación: pendiente.
- Migración de módulos: no iniciada.
- Pruebas de migración: no iniciadas.
- PR de migración: no creado.

---

## 8. Estado general y continuidad entre chats

Actualizar este bloque después de cada proceso relevante. Debe permitir que un chat nuevo continúe sin depender de recuerdos conversacionales.

- **Etapa actual:** Etapa 3 — preparación de estructura mínima y punto de entrada (pendiente de iniciar un proceso propio).
- **Proceso abierto:** Ninguno.
- **Último proceso cerrado:** MIG-0003 — Definición del patrón técnico de migración; patrón aprobado por Vale con límites expresos.
- **Última ENTRADA:** MIG-0003 — 2026-11-30.
- **Última SALIDA:** MIG-0003 — 2026-11-30; propuesta técnica aprobada, sin cambios de código ni instalación de dependencias.
- **Módulo en curso:** Ninguno.
- **Último SHA verificado:** se actualizará al abrir el siguiente proceso; MIG-0003 partió desde `33c73eba0fdcf70dc5cf689c211a755b14c79c9f`.
- **Estado de main:** protegida; SHA `7316c1098f2972481470bef18bc7b067c7cf7845`; no modificar sin autorización expresa.
- **Próxima acción:** preparar y presentar el plan acotado de Etapa 3; registrar ENTRADA propia y obtener aprobación específica antes de crear estructura o modificar archivos de aplicación.
- **Instrucción para el chat que retome:** leer primero `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md), `ARQUITECTURA_SPEC.md) y este documento completo. Revisar después las especificaciones pertinentes. Comprobar la rama y los SHA actuales. Continuar desde el estado y el último registro de esta bitácora; no asumir que un proceso está completo si falta su SALIDA. No modificar `main`.

---

## 9. Regla final

Esta bitácora es el registro operativo de la migración. Ante cualquier duda sobre qué se hizo, qué falta o qué debe hacerse a continuación, se debe consultar el historial y verificar el estado real del repositorio.

**La regla de entrada y salida prevalece durante todo el proceso: primero registrar, después trabajar; terminar o detener, registrar nuevamente.**


### ENTRADA — MIG-0001 — Diagnóstico del código actual

- Fecha y hora: 2026-11-30 (hora de inicio; zona horaria no registrada por la bitácora).
- Etapa / módulo / área: Etapa 0 — preparación y diagnóstico general del repositorio.
- Objetivo: inspeccionar la implementación real de EnOrden en la rama de desarrollo para documentar su estructura, módulos, dependencias, persistencia, integraciones, pruebas, funcionalidades y riesgos antes de proponer el orden de migración.
- Motivo: iniciar formalmente el diagnóstico autorizado por Vale.
- Alcance incluido: verificar rama y SHA; revisar estructura del repositorio y archivos fuente; identificar tecnologías, scripts, módulos, recursos, servicios, proveedores, plataformas, datos, dependencias y pruebas; contrastar implementación con las reglas y especificaciones vigentes; registrar hallazgos y dudas.
- Fuera de alcance: modificar código o configuración de la aplicación; instalar dependencias; cambiar documentación fuera de esta bitácora; crear PR; publicar o desplegar; fusionar o sincronizar ramas; modificar `main`; comenzar la migración de módulos.
- Rama y SHA inicial: `EnOrden-Desarrollo` — `7aad5c5ac499ada2b05d5c2b6e86498c5fcf295e`.
- Archivos, carpetas, datos o servicios involucrados: repositorio completo en modo lectura; `MIGRACION_CHECKLIST.md` únicamente para registrar esta entrada y su posterior salida.
- Dependencias y requisitos previos: autorización expresa de Vale recibida en esta conversación; reglas y documentos rectores ya revisados en el trabajo previo.
- Estado inicial: migración de código no iniciada; diagnóstico pendiente; sin proceso activo previo. SHA de `main` verificado al inicio: `7316c1098f2972481470bef18bc7b067c7cf7845`.
- Riesgos: repositorio extenso; archivos o funcionalidades no reflejados en las especificaciones; limitaciones de lectura del conector; no inferir ausencia de implementación a partir de búsquedas parciales.
- Resultado esperado: diagnóstico sustentado en archivos reales, con inventario de estructura y funcionalidades, mapa preliminar de dependencias, persistencia, integraciones y pruebas, además de riesgos, vacíos y preguntas pendientes.
- Criterios de salida: inspección suficiente del código real; hallazgos respaldados por rutas/archivos; pruebas existentes y comandos identificados sin ejecutarlos salvo que se autorice expresamente; límites y elementos no revisados declarados; ninguna modificación de código ni de `main`.
- Aprobación de Vale / referencia: autorización expresa: “Autorizado!” en esta conversación (2026-11-30).
- Responsable o chat que inicia: ChatGPT — inicio de Etapa 0.
- Estado: EN CURSO


#### SALIDA — MIG-0001 — Diagnóstico del código actual

- Fecha y hora: 2026-11-30.
- Entrada relacionada: ENTRADA — MIG-0001 — Diagnóstico del código actual.
- Estado final: COMPLETADO (diagnóstico estructural y funcional de alto nivel basado en el código real; no equivale a auditoría exhaustiva línea por línea ni a migración).
- Trabajo realizado:
  - Verificada la rama `EnOrden-Desarrollo`; SHA de código inspeccionado: `f91fb783362f3178932cb01e861128d462be8c10`.
  - Verificada `main`: `7316c1098f2972481470bef18bc7b067c7cf7845`. Comparación: desarrollo 11 commits adelante, 0 detrás; los cambios listados corresponden a documentación. `index.html` no aparece entre los archivos modificados respecto de `main`.
  - Inspeccionado el árbol completo del repositorio (respuesta no truncada). La aplicación está concentrada en `index.html` (493.822 caracteres, 4.025 líneas): CSS aprox. líneas 9–1025, estructura HTML líneas 1025–1070 y JavaScript líneas 1071–4022. No hay carpetas de módulos ni separación física por capas.
  - Inventariados nueve módulos declarados: Calendario, Tareas, Listas, Rutinas, Finanzas, Notas, Entretención, Mapa y Chat. Configuración y Notificaciones funcionan como áreas transversales. Compartidos está implementado dentro de Tareas.
  - Identificados puntos de integración principales: Tareas ↔ Calendario (eventos tarea); Rutinas ↔ Calendario (eventos rutina); Entretención ↔ Calendario (eventos Film); Notificaciones recibe avisos de varias áreas; Compartidos conserva subsistema y datos propios dentro de Tareas.
  - Identificada persistencia principalmente mediante `localStorage`, con claves separadas para tareas, productos/listas, eventos, rutinas, notas, proyectos compartidos, plantillas, perfil, preferencias, seguridad local, notificaciones, favoritos/caché de streaming y chat. No se encontraron IndexedDB ni service worker.
  - Identificada integración externa de Entretención mediante un único uso de `fetch` hacia `enorden-entertainment-api.en-orden-app.workers.dev`, imágenes TMDB y enlaces externos a servicios de streaming. El chat utiliza reconocimiento de voz del navegador cuando está disponible.
  - Revisadas las funciones y secciones principales de los módulos, el flujo de renderizado global y las declaraciones de persistencia. Se encontraron 452 declaraciones de funciones y 12 nombres de funciones declarados dos veces.
  - Detectadas discrepancias entre implementación y decisiones/documentación vigentes: el código aún contiene la estructura y funciones del Reloj Analógico (aparentemente sin llamadas desde otros puntos revisados); el Chat aún genera conversaciones asociadas a notas mediante `chatNoteId`, `chatPrepare` y `chatGetConversation`, pese a la decisión de que las notas no generen chats.
  - Confirmados vacíos funcionales/documentales visibles: Finanzas muestra una pantalla de acceso protegido y un aviso de que la planilla se construirá después; Mapa cae en la pantalla genérica de módulo pendiente; no se encontró `MAPA_SPEC.md` ni `FINANZAS_SPEC.md` en el árbol actual.
  - No se encontraron manifiestos de dependencias/build, directorios de pruebas ni archivos de configuración de test en el árbol inspeccionado. El repositorio visible contiene una aplicación HTML estática, documentación y la fuente tipográfica Caveat/licencia.
- Archivos y recursos creados: ninguno durante el diagnóstico.
- Archivos y recursos modificados: únicamente `MIGRACION_CHECKLIST.md` para registrar ENTRADA y SALIDA. No se modificó `index.html` ni otro archivo de la aplicación.- Archivos y recursos movidos o eliminados: ninguno.
- Pruebas ejecutadas y resultados: ninguna. Se realizó inspección estática del repositorio y del código fuente.
- Pruebas no ejecutadas: no hay suite ni scripts de pruebas identificables en el árbol; no se ejecutó la aplicación ni se verificó comportamiento en navegador.
- Revisión visual / Deploy Preview: no realizada; no era parte de este diagnóstico y no se creó PR.
- Problemas o desviaciones:
  - La arquitectura de seis capas está documentada como objetivo, pero no está implementada físicamente en el código actual.
  - El diagnóstico de dependencias y funcionalidades es de alto nivel; cada módulo requerirá análisis detallado de sus flujos, datos y casos límite antes de migrarlo.
  - El modelo local no proporciona sincronización multiusuario real. La propia especificación de Compartidos identifica la necesidad de backend para colaboración, permisos, invitaciones y vencimientos fiables.
  - Las declaraciones duplicadas de funciones deben analizarse antes de reorganizar código; no se modificaron ni se asumió que todas sean defectos funcionales.
- Decisiones tomadas y por quién: ninguna decisión funcional nueva. Se registraron discrepancias para revisión de Vale; no se corrigieron porque el alcance era diagnóstico.
- Pendientes:
  - Presentar y validar este diagnóstico con Vale.
  - En Etapa 1, elaborar el mapa detallado de dependencias y proponer el orden de migración para aprobación.
  - Antes de migrar cada módulo, hacer el inventario exhaustivo de pantallas, reglas, datos, persistencia, permisos, integraciones y pruebas de ese módulo.
  - Resolver con Vale las discrepancias de Chat/Notas y el código residual del Reloj Analógico cuando corresponda.
  - Confirmar el alcance de Mapa y la especificación de Finanzas.
  - Definir estrategia de preservación y transición de datos locales antes de cualquier cambio de persistencia.
- Riesgos conocidos: alta concentración de lógica y estado global en un único archivo; acoplamiento entre módulos mediante estado global y colecciones compartidas; persistencia local ligada al navegador/dispositivo; colaboración no sincronizada; falta de pruebas automatizadas identificables; discrepancias entre documentación y código.
- Rama y SHA final: `EnOrden-Desarrollo`; código inspeccionado en `f91fb783362f3178932cb01e861128d462be8c10`. El commit que agrega este registro de SALIDA es un cambio documental posterior.
- Siguiente paso concreto: presentar el diagnóstico a Vale y esperar su validación antes de abrir la Etapa 1.
- Instrucciones para retomar: no comenzar migración ni modificar código. Continuar con el mapa de dependencias y orden de migración únicamente después de la revisión/decisión de Vale. Mantener `main` intacta.


#### ENTRADA — MIG-0002 — Mapa de dependencias y propuesta de orden

- Fecha y hora: 2026-11-30 (hora local de inicio; hora exacta no registrada).
- Etapa / módulo / área: Etapa 1 — todos los módulos y áreas transversales de EnOrden.
- Objetivo: elaborar un mapa sustentado en el código actual de las dependencias funcionales, de datos, persistencia e infraestructura; identificar servicios compartidos, riesgos y prerrequisitos; proponer un orden de migración justificado.
- Motivo: preparar una secuencia segura de migración antes de definir el patrón técnico y migrar módulos.
- Alcance incluido: análisis estático en modo lectura de `index.html`, documentación rectora y especificaciones pertinentes; rastreo de funciones, estado global, claves de almacenamiento, eventos compartidos, integraciones, navegación y acoplamientos; clasificación de dependencias entrantes/salientes; propuesta de orden y preguntas que requieren decisión de Vale.
- Fuera de alcance: modificar código de la aplicación; modificar otras especificaciones o documentos funcionales; instalar dependencias; ejecutar migraciones o pruebas; crear PR; desplegar; fusionar o sincronizar ramas; modificar `main`; iniciar Etapa 2 o cualquier migración de módulo.
- Rama y SHA inicial: `EnOrden-Desarrollo` — `851108f3f713cf6941320d4c7afa07d5aa98b253`.
- Archivos, carpetas, datos o servicios involucrados: `index.html`, `MIGRACION_CHECKLIST.md` y especificaciones/documentos rectores existentes, todos en modo lectura salvo esta bitácora para registrar entrada y salida.
- Dependencias y requisitos previos: MIG-0001 cerrado; autorización expresa de Vale para iniciar Etapa 1 en esta conversación; reglas de migración vigentes.
- Estado inicial: diagnóstico estructural de alto nivel completado; mapa detallado y secuencia aún no elaborados. Rama `main` verificada en `7316c1098f2972481470bef18bc7b067c7cf7845`.
- Riesgos: acoplamientos indirectos por estado global, funciones duplicadas y colecciones compartidas; referencias dinámicas difíciles de detectar mediante análisis estático; documentación que describe arquitectura objetivo y puede no reflejar implementación; no confundir una llamada o dato compartido con una dependencia arquitectónica formal.
- Resultado esperado: mapa por módulo y área transversal, clasificación de dependencias y riesgos, identificación de prerrequisitos y propuesta razonada de orden de migración, con incertidumbres y decisiones pendientes explícitas.
- Criterios de salida: módulos y áreas transversales inventariados; dependencias funcionales y de datos principales rastreadas en código; servicios comunes identificados; complejidad/riesgos y prerrequisitos documentados; orden propuesto justificado; límites del análisis estático declarados; bitácora de salida añadida y verificada. No se requiere ni se permite cambiar código de la aplicación.
- Aprobación de Vale / referencia: autorización expresa: “Autorizado!” en esta conversación (2026-11-30).
- Responsable o chat que inicia: ChatGPT — inicio de Etapa 1.
- Estado: EN CURSO

#### SALIDA — MIG-0002 — Mapa de dependencias y propuesta de orden
- Fecha y hora: 2026-11-30 (hora local de cierre; hora exacta no registrada).- Entrada relacionada: ENTRADA — MIG-0002 — Mapa de dependencias y propuesta de orden.
- Estado final: COMPLETADO PARCIALMENTE — análisis y propuesta elaborados; presentación y aprobación de Vale pendientes. La Etapa 1 no se considera cerrada hasta validar el mapa y la secuencia.
- Trabajo realizado:
  - Reconfirmada la rama EnOrden-Desarrollo y revisado index.html completo (4.025 líneas) en modo lectura. Revisadas las especificaciones de Calendario, Tareas, Listas, Rutinas, Notas, Entretención, Chat, Configuración, Compartidos y los documentos rectores de arquitectura.
  - Confirmado el inventario de nueve módulos oficiales: Calendario, Tareas, Listas, Rutinas, Finanzas, Notas, Entretención, Mapa y Chat. Configuración y Notificaciones son áreas transversales; Compartidos es un subsistema dentro de Tareas, no un módulo.
  - Identificada la estructura transversal actual: un único archivo concentra navegación, renderizado, estado global, modales, idioma, temas, perfil/seguridad y lógica de módulos. La función render() despacha hacia los módulos y el contenedor/nav/FAB dependen del estado global.
  - Identificado un mecanismo de persistencia centralizado parcial: save() escribe conjuntamente tareas, productos/listas y eventos; saveRoutines() escribe rutinas y eventos. Otros módulos guardan directamente sus claves localStorage. Esto crea acoplamientos y riesgo de sobrescritura al separar responsabilidades.
  - Inventariadas las claves locales observadas: enorden_tasks, enorden_products, enorden_events, enorden_routines, enorden_event_countdowns, enorden_task_templates, enorden_shared_projects, enorden_shared_board_<projectId>, enorden_shared_project_prefs, enorden_notes_v1, enorden_notes_owner_id, enorden_entertainment_favorites, enorden_entertainment_streaming_cache_v1, enorden_chat_v1_messages, enorden_chat_v1_meta, enorden_notifications, enorden_notifications_opened, y preferencias/datos de perfil, idioma, tema, hogar y seguridad/Finanzas. El inventario se limita a llamadas localStorage visibles en el archivo inspeccionado.
  - Mapeadas las dependencias funcionales principales:
    - Tareas → Calendario: una tarea programada crea un evento event_task; la edición/fecha se sincroniza entre ambos; eliminar una tarea elimina su evento; eliminar el evento puede limpiar la programación de la tarea. Tareas también consume el conteo/filtro de próximos eventos de Calendario.
    - Rutinas → Calendario: la programación de rutinas genera/elimina eventos routine; el calendario los muestra, pero las alarmas de tareas de rutina se gestionan desde Rutinas.
    - Entretención → Calendario: programar un Film crea un evento film con sus datos y recordatorios; los avisos pasan por el procesador de alertas de Calendario.
    - Calendario → Notificaciones: procesa alertas de eventos y escribe en el centro común.
    - Rutinas → Notificaciones: crea avisos previos a activaciones programadas.
    - Chat → Notificaciones: el ciclo del chat genera un aviso local de vencimiento/renovación.
    - Inicio → Tareas, Listas y Calendario: el resumen consulta tareas pendientes, productos no comprados y próximos eventos.
    - Tareas → Compartidos (interno): proyectos, carpetas, tareas internas, pizarra, participantes, chat del proyecto y preferencias usan un modelo y persistencia diferenciados de tareas normales.
  - Identificadas capacidades transversales que deben definirse en Etapa 2: composición/navegación y ciclo de renderizado; persistencia local y futura sincronización; identidad/perfil y hogar/participantes; notificaciones/recordatorios/alarma; fecha/hora y Reloj Rueda; ventanas/modales/confirmaciones; preferencias de idioma/tema; adaptadores de plataforma para voz, temporizadores, notificaciones y enlaces.
  - Identificados módulos/áreas con bajo acoplamiento funcional actual: Listas (productos y secciones, almacenamiento local propio en enorden_products, aunque actualmente comparte save()); Notas (persistencia propia e identidad local de propietario; sin dependencia funcional válida con Chat según decisión vigente); Chat (datos propios y reconocimiento de voz del navegador, pero usa notificaciones); Entretención (catálogo/favoritos/caché propios y proveedor externo, con vínculo al Calendario).
  - Identificados riesgos/prerrequisitos relevantes:
    - La migración de events no puede tratarse como exclusiva de Calendario sin contratos de escritura/lectura para Tareas, Rutinas y Entretención.
    - La migración de save() y de los repositorios debe preservar claves, formatos, IDs, relaciones, plantillas, fechas y datos ya guardados; no se debe cambiar el formato ni mover datos sin estrategia de compatibilidad y respaldo.    - Notificaciones necesita un contrato transversal, pero cada módulo conserva la regla que decide cuándo emitirlas.
    - Identidad, perfil y hogar son hoy datos locales parcialmente simulados; no equivalen a autenticación/autorización multiusuario.
    - Compartidos tiene datos locales y UI de participantes/solicitudes; invitaciones, permisos y sincronización reales requieren backend, como indica su especificación.
    - Rutinas depende de temporizadores del navegador para alarmas activas; la ejecución fiable con aplicación cerrada requiere adaptador/infraestructura de plataforma todavía no implementada.
    - Entretención consulta directamente un endpoint intermediario y abre enlaces de plataforma desde el cliente; la abstracción del proveedor y los deep links deben quedar aislados.
    - El selector de hora y fecha, ventanas globales y estilos compartidos son componentes transversales: moverlos junto con un módulo podría afectar a otros.
    - Finanzas está reconocido pero no implementado como módulo funcional; Mapa está pendiente y carece de especificación identificada. No se recomienda migrarlos como si existiera una implementación completa.
    - Permanecen discrepancias de código ya registradas en MIG-0001: código residual del Reloj Analógico y flujos Chat asociados a notas, que contradicen decisiones documentales vigentes.
  - Preparada una propuesta de secuencia, sujeta a la aprobación de Vale:
    1. Etapa 2 primero: acordar el patrón técnico, límites del shell y contratos mínimos de persistencia, identidad, notificaciones, calendario/eventos, fecha/hora y plataforma. No iniciar migraciones de módulos antes de aprobarlo.
    2. Listas: primer módulo piloto por su alcance acotado; separar su repositorio de la función global save() y comprobar preservación de productos/secciones.
    3. Notas: módulo relativamente aislado, con propiedad/visibilidad local; aplicar decisión de no generar chats y preservar notas/papelera/corrección/posición/color.
    4. Calendario: migrar el núcleo de eventos y recurrencia una vez acordado el contrato de eventos, antes de trasladar los módulos que generan eventos.
    5. Tareas: después del contrato de Calendario; incluye tareas normales, jerarquías, asignaciones, plantillas y el subsistema Compartidos como ámbito separado dentro de Tareas.
    6. Rutinas: después de Calendario y del contrato de notificaciones/alarma; conservar programación, eventos, ejecución y posposiciones.
    7. Entretención: después de Calendario y del patrón de adaptador de proveedor; conservar catálogo, filtros, ruleta, favoritos, caché, disponibilidad y programación de Film.
    8. Chat: después de definir identidad y notificaciones; aislar persistencia/ciclos y voz del navegador. Mantenerlo independiente de Notas y del chat de proyecto de Compartidos.
    9. Finanzas y Mapa: mantener fuera de la secuencia de migración funcional hasta que Vale confirme alcance, reglas y especificaciones; Finanzas requiere definición de módulo y Mapa requiere definición funcional, aunque ambos permanezcan en el inventario.
    10. Integración/regresión: revisar todos los contratos y flujos cruzados después de migrar los módulos que los consumen.
  - Se deja constancia de que este orden es una propuesta basada en el código y documentos actuales, no una decisión aprobada ni una autorización para modificar módulos o elegir proveedores.
- Archivos y recursos creados: ninguno.
- Archivos y recursos modificados: únicamente MIGRACION_CHECKLIST.md para registrar la ENTRADA y esta SALIDA, además de actualizar el estado operativo y los checks de análisis de Etapa 1.
- Archivos y recursos movidos o eliminados: ninguno.
- Pruebas ejecutadas y resultados: ninguna; análisis estático de código y documentación en modo lectura.
- Pruebas no ejecutadas: no se ejecutó la aplicación, no se hicieron pruebas de navegador, no se validó comportamiento en Netlify ni se probaron flujos runtime.
- Revisión visual / Deploy Preview: no realizada; fuera del alcance de este proceso.
- Problemas o desviaciones:
  - Las dependencias están identificadas a nivel funcional/estático; la trazabilidad exhaustiva de todas las referencias, estados y casos límite deberá completarse en el análisis particular de cada módulo antes de migrarlo.
  - La secuencia propuesta requiere revisión de Vale; por ello Etapa 1 no se declara aprobada/cerrada.
- Decisiones tomadas y por quién: ninguna decisión funcional ni técnica nueva. La propuesta de orden queda pendiente de aprobación de Vale.
- Pendientes:
  - Presentar el mapa y la propuesta de orden a Vale.
  - Registrar sus correcciones, prioridades y aprobación o rechazo en una nueva anotación fechada; no borrar esta salida.
  - Tras aprobar Etapa 1, abrir MIG-0003 para Etapa 2 mediante una nueva ENTRADA, antes de cualquier trabajo de definición técnica adicional.
- Riesgos conocidos: acoplamiento por estado global y persistencia compartida; pérdida/corrupción de datos al separar repositorios; dependencias de eventos y notificaciones; capacidades nativas/segundo plano no disponibles en el prototipo web; falta de backend multiusuario; alcance pendiente de Finanzas y Mapa.
- Rama y SHA final: EnOrden-Desarrollo; SHA de referencia al cierre: 7d25e270c002bddbec5f8f53ac114260f1990921. main se mantiene en 7316c1098f2972481470bef18bc7b067c7cf7845.
- Siguiente paso concreto: presentar a Vale el mapa y el orden propuesto; esperar aprobación expresa antes de abrir Etapa 2.
- Instrucciones para retomar: no iniciar Etapa 2 ni migración de código hasta que Vale revise y apruebe el mapa/secuencia. Si Vale modifica el orden, registrar la decisión antes de iniciar MIG-0003. Mantener main intacta.

#### AMPLIACIÓN — APROBACIÓN DE SECUENCIA — MIG-0002

- Fecha: 2026-11-30.
- Proceso relacionado: MIG-0002 — Mapa de dependencias y propuesta de orden.
- Necesidad detectada: la revisión completa de `ARQUITECTURA_TECNICA_SPEC.md`, especialmente su sección 12, mostró que la secuencia propuesta inicialmente omitía una etapa explícita de preparación de estructura mínima y punto de entrada antes de extraer módulos.
- Nuevo alcance propuesto: ajustar la secuencia global para incorporar una etapa de definición técnica, una etapa de preparación de estructura/punto de entrada y, después, la migración individual de módulos; desplazar las etapas posteriores y mantener Finanzas y Mapa fuera de la secuencia funcional hasta definición de alcance.
- Motivo y riesgos: asegurar correspondencia con la arquitectura técnica y evitar extraer módulos antes de disponer de una base de composición y arranque verificada.
- ¿Requiere aprobación de Vale?: Sí.
- Decisión: APROBADA expresamente por Vale el 2026-11-30: “Si, ahora si aprobada!”. La secuencia vigente queda: Etapa 2 definición del patrón técnico; Etapa 3 estructura mínima y punto de entrada; Etapa 4 migración individual en el orden Listas, Notas, Calendario, Tareas + Compartidos, Rutinas, Chat y Entretención; Etapa 5 servicios compartidos; Etapa 6 integración; Etapa 7 pruebas generales; Etapa 8 auditoría; Etapa 9 publicación/sincronización solo con autorización expresa.
- Límites confirmados: no se autorizó modificar código, elegir tecnologías/proveedores, instalar dependencias, migrar módulos ni tocar `main`. La aprobación corresponde a la secuencia y al inicio de Etapa 2.
- Proceso de entrada relacionado: MIG-0003.

#### ENTRADA — MIG-0003 — Definición del patrón técnico de migración

- Fecha y hora: 2026-11-30 (hora local de inicio; hora exacta no registrada).
- Etapa / módulo / área: Etapa 2 — arquitectura técnica y patrón común de migración.
- Objetivo: definir un patrón técnico aplicable de manera consistente a los módulos y a las áreas transversales, alineado con `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md` y las reglas generales.
- Motivo: preparar criterios claros para la futura estructura mínima y la migración progresiva, evitando decisiones improvisadas o incompatibles con la arquitectura aprobada.
- Alcance incluido: análisis de las seis capas de módulo; responsabilidades de `app/`, `shared/`, `infrastructure/providers/`, `platform/` y `styles/`; dirección de dependencias y composición; compatibilidad progresiva con la aplicación web actual; preservación de datos y persistencia; pruebas y criterios de verificación; identificación de decisiones técnicas abiertas que requieran aprobación de Vale.
- Fuera de alcance: modificar código de la aplicación; crear carpetas o punto de entrada (corresponde a Etapa 3); extraer o migrar módulos; cambiar formatos o claves de datos; modificar especificaciones sin autorización; instalar dependencias o herramientas; elegir proveedores/servicios sin aprobación; crear PR, desplegar, fusionar o sincronizar ramas; modificar `main`.
- Rama y SHA inicial: `EnOrden-Desarrollo` — `33c73eba0fdcf70dc5cf689c211a755b14c79c9f`.
- Archivos, carpetas, datos o servicios involucrados: documentos rectores `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md` y especificaciones de módulos pertinentes, en modo lectura; únicamente esta bitácora se modifica para registrar el proceso.
- Dependencias y requisitos previos: MIG-0001 y MIG-0002 registrados; secuencia revisada contra la sección 12 de la arquitectura técnica; aprobación expresa de Vale para la secuencia corregida y apertura de Etapa 2.
- Estado inicial: diagnóstico de alto nivel y mapa de dependencias disponibles; arquitectura objetivo documentada; aplicación actual concentrada en `index.html`; no existe estructura modular física ni suite de pruebas identificada en el diagnóstico. No se ha iniciado migración de código.
- Riesgos: confundir arquitectura objetivo con implementación actual; sobre-diseñar contratos o servicios sin necesidad demostrada; introducir dependencias no autorizadas; romper compatibilidad web o datos existentes; convertir decisiones pendientes en supuestos.
- Resultado esperado: propuesta documentada del patrón técnico, responsabilidades por capa y áreas transversales, reglas de dependencias/composición, criterios de compatibilidad y preservación de datos, estrategia de pruebas y lista explícita de decisiones pendientes.
- Criterios de salida: patrón coherente con los documentos rectores; límites de capas y áreas transversales explicados; compatibilidad y preservación de datos contempladas; decisiones no resueltas identificadas; ausencia de elecciones tecnológicas o dependencias no autorizadas; propuesta presentada a Vale para aprobación. No se modifica código en esta etapa.
- Aprobación de Vale / referencia: aprobación expresa de la secuencia y autorización para abrir Etapa 2: “Si, ahora si aprobada!” (2026-11-30).
- Responsable o chat que inicia: ChatGPT — inicio de Etapa 2.
- Estado: EN CURSO

#### AMPLIACIÓN — APROBACIÓN DEL PATRÓN TÉCNICO Y LÍMITES DE AUTORIZACIÓN — MIG-0003

- Fecha: 2026-11-30.
- Proceso relacionado: MIG-0003 — Definición del patrón técnico de migración.
- Decisión: Vale aprobó expresamente la propuesta de base tecnológica: JavaScript modular mediante módulos ES nativos; HTML/CSS sin framework visual; Vite; npm; Vitest; composición manual desde `app/composition/`; estilos CSS modulares; contratos documentados con JSDoc y modelos independientes de tecnología.
- Aclaración expresa de Vale: “aprobar esta base tecnológica no significa autorizar una migración masiva ni cambios fuera del alcance acordado”.
- Interpretación vinculante del alcance: la aprobación fija una base tecnológica de referencia para el diseño progresivo. No autoriza una reescritura total de `index.html`, migraciones masivas, cambios fuera del alcance aprobado, modificaciones funcionales/visuales no solicitadas, alteraciones de datos, preferencias, configuraciones, recursos o integraciones, ni cambios en otros módulos.
- Autorizaciones que NO se conceden: instalar dependencias o herramientas; implementar Vite/npm/Vitest; crear o mover carpetas/archivos de aplicación; extraer módulos; modificar código; alterar formatos o claves de persistencia; cambiar proveedores/servicios; crear PR; desplegar; fusionar; sincronizar ramas; modificar `main`.
- Regla de ejecución: cada etapa y cada módulo conserva su propio proceso ENTRADA/SALIDA, alcance definido, análisis, plan y aprobación específica antes de cualquier modificación de código. La aprobación de una base tecnológica no sustituye ninguna de esas aprobaciones.
- Estado de datos y funcionalidades: se preservarán los comportamientos, datos, preferencias, configuraciones, recursos e integraciones existentes. No se simplificará ni eliminará funcionalidad para facilitar la migración.
- Rama protegida: solo `EnOrden-Desarrollo`; `main` permanece intacta y requiere autorización expresa independiente para cualquier acción.
- Estado: APROBADO como patrón de referencia, sujeto a los límites anteriores.

#### SALIDA — MIG-0003 — Definición del patrón técnico de migración

- Fecha: 2026-11-30.
- Resultado: propuesta del patrón técnico presentada y aprobada expresamente por Vale. Quedan fijadas la base tecnológica y las responsabilidades arquitectónicas descritas en la propuesta.
- Decisiones aprobadas: JavaScript modular; HTML/CSS sin framework visual; Vite; npm; Vitest; composición manual; CSS modular; JSDoc para contratos; separación de las seis capas de cada módulo y de las áreas transversales conforme a los documentos rectores.
- Límites confirmados: la aprobación no autoriza migración masiva ni cambios fuera del alcance acordado. No se autorizó instalar dependencias, crear estructura, modificar código, alterar datos, migrar módulos, publicar ni modificar `main`.
- Archivos modificados durante el proceso: únicamente `MIGRACION_CHECKLIST.md` para registrar aprobación, límites y cierre. No se modificaron archivos de aplicación ni especificaciones técnicas.
- Pruebas: no ejecutadas; no hubo cambios de código. No se afirma validación de build, ejecución ni comportamiento en navegador.
- Vista previa Netlify: no solicitada ni revisada en esta etapa, al no existir cambios de aplicación.
- Desviaciones: ninguna respecto del alcance aprobado.
- Pendientes: preparar propuesta detallada y acotada para Etapa 3; resolver cualquier elección técnica que surja sin asumir autorización de instalación o implementación.
- SHA de inicio: `33c73eba0fdcf70dc5cf689c211a755b14c79c9f`.
- SHA de salida: se verificará inmediatamente después del registro.
- Estado: COMPLETADO; patrón aprobado y proceso cerrado.
- Próximo paso: presentar el alcance y plan de Etapa 3. No comenzar modificaciones hasta registrar su ENTRADA y contar con autorización específica.



#### ENTRADA — MIG-0004 — Preparación de estructura mínima y punto de entrada

- Fecha: 2026-11-30 (hora local; hora exacta no registrada).
- Etapa / módulo / área: Etapa 3 — estructura mínima del proyecto y arranque web.
- Objetivo: preparar una estructura técnica mínima para iniciar la transición progresiva hacia módulos ES y Vite, manteniendo operativa la aplicación web actual y sin extraer ni migrar módulos.
- Motivo: disponer de un punto de entrada y una configuración de construcción verificables antes de comenzar la migración individual de módulos.
- Alcance incluido, expresamente aprobado por Vale el 2026-11-30: instalar Vite como dependencia de desarrollo mediante npm y crear la configuración mínima necesaria; preparar únicamente la estructura transversal mínima acordada (src/app/, src/shared/ui/, src/infrastructure/providers/, src/platform/web/ y src/styles/); crear el punto de entrada inicial de la aplicación; adaptar index.html solo en lo estrictamente necesario para conectar el arranque, sin trasladar ni reescribir el código funcional existente; incorporar package.json y el archivo de bloqueo generado por npm; crear vite.config.js; evaluar netlify.toml únicamente si la configuración de construcción de Netlify lo requiere para esta estructura. Ejecutar instalación y verificaciones técnicas correspondientes dentro de este alcance.
- Fuera de alcance: instalar Vitest u otras dependencias; crear carpetas internas de módulos; extraer, mover, dividir o reescribir el JavaScript actual; migrar funcionalidades; alterar pantallas, estilos, navegación, reglas de negocio, datos, claves o formatos de persistencia, preferencias, configuraciones, recursos o integraciones; cambiar proveedores; incorporar Capacitor u otras plataformas; modificar especificaciones fuera de lo estrictamente necesario y aprobado; crear PR, desplegar/publicar, fusionar, sincronizar ramas o modificar main.
- Rama y SHA inicial: EnOrden-Desarrollo — 2e3354ad666135ff959319627872ea5f20aaeeb9.
- Estado de main al inicio: 7316c1098f2972481470bef18bc7b067c7cf7845; comparación verificada: desarrollo 16 commits adelante y 0 detrás; diferencias existentes son documentación previamente registrada. main permanece protegida e intacta.
- Archivos, carpetas, datos o servicios potencialmente involucrados: index.html; nuevos package.json, archivo de bloqueo npm, vite.config.js; estructura mínima bajo src/; netlify.toml solo si se demuestra necesario; MIGRACION_CHECKLIST.md para la bitácora. No se prevé modificar datos persistidos ni servicios existentes.
- Dependencias y requisitos previos: MIG-0001, MIG-0002 y MIG-0003 cerrados; patrón técnico aprobado; alcance de Etapa 3 presentado y aprobado expresamente por Vale: “Aprobado” (2026-11-30). Se verificaron rama, SHA y comparación con main antes de abrir este proceso.
- Estado inicial: aplicación concentrada en index.html (~493.8 KB); no se identificó estructura modular física, manifiesto npm ni configuración Vite en el diagnóstico. La aplicación web actual debe seguir siendo el comportamiento de referencia.
- Riesgos: incompatibilidad entre el arranque actual y módulos ES; rutas relativas de recursos; dependencias de funciones globales, scripts inline y orden de inicialización; diferencias entre ejecución estática actual y servidor/build Vite; configuración Netlify incorrecta; regresiones funcionales si se mueve o modifica código fuera del mínimo indispensable.
- Resultado esperado: configuración mínima Vite/npm y estructura transversal inicial; arranque web funcional; código funcional actual preservado sin migración de módulos; instalación reproducible mediante archivo de bloqueo.
- Criterios de salida: instalación npm completada; build de Vite ejecutado y resultado registrado; arranque/servido local validado en la medida que permitan las herramientas disponibles; comprobación de que el HTML y los recursos necesarios se resuelven; inspección de diff para confirmar que no se migraron módulos ni se alteraron datos/reglas/funcionalidades; configuración Netlify solo si necesaria y documentada; cualquier prueba no disponible queda expresamente declarada como no ejecutada. Si el arranque requiere cambios funcionales, cambios fuera de alcance o decisiones no aprobadas, detener esa parte y registrar bloqueo en SALIDA.
- Aprobación de Vale / referencia: autorización específica para instalar Vite y configurar Vite/npm dentro de la Etapa 3, manteniendo todos los límites de la propuesta: “Aprobado” (2026-11-30).
- Responsable o chat que inicia: ChatGPT — continuación de migración EnOrden.
- Estado: EN CURSO.

#### SALIDA — MIG-0004 — Preparación de estructura mínima y punto de entrada

- Fecha: 2026-11-30.
- Estado: BLOQUEADO / interrumpido antes de modificar archivos de aplicación.
- Trabajo realizado realmente: se verificó la rama y el SHA inicial; se comparó EnOrden-Desarrollo con main; se registró la ENTRADA de MIG-0004; se inspeccionó el HTML actual y el árbol del repositorio para confirmar el punto de entrada y la ausencia de manifiestos/configuración existentes. Se comprobó que el entorno de ejecución no puede resolver github.com ni registry.npmjs.org (errores DNS EAI_AGAIN / Could not resolve host).
- Archivos modificados: únicamente MIGRACION_CHECKLIST.md, primero para registrar la ENTRADA y luego esta SALIDA. No se crearon ni modificaron package.json, package-lock.json, vite.config.js, netlify.toml, index.html ni archivos bajo src/.
- Instalación de dependencias: no realizada. La consulta de disponibilidad de Vite en el registro npm falló por falta de resolución DNS; no se inventó una versión ni se generó un package-lock manual.
- Pruebas ejecutadas y resultados: inspección estática del HTML y del árbol del repositorio; verificación de ramas y comparación GitHub. No se ejecutaron npm install, npm run build, servidor Vite ni pruebas de navegador porque no fue posible acceder al registro npm ni obtener una copia de trabajo del repositorio en el entorno local.
- Pruebas no ejecutadas: instalación npm; build Vite; arranque local; validación de rutas/recursos; regresión funcional; vista previa Netlify.
- Revisión visual / Deploy Preview: no realizada. No se creó PR ni se solicitó despliegue, conforme al alcance autorizado.
- Problema bloqueante: el entorno disponible no tiene conectividad DNS hacia GitHub ni npm registry y no cuenta con Vite instalado ni en caché. Sin poder recuperar el repositorio y las dependencias no es posible implementar y verificar responsablemente la configuración autorizada.
- Desviaciones: ninguna modificación de aplicación. Se detuvo el trabajo antes de crear archivos para evitar dejar una configuración incompleta o no verificable.
- Decisiones tomadas: ninguna decisión técnica nueva; no se eligió versión de Vite ni se alteró la estrategia de arranque.
- Pendientes para retomar: disponer de un entorno con acceso al repositorio y a registry.npmjs.org (por ejemplo, un entorno de desarrollo conectado), o que Vale proporcione una vía de trabajo autorizada con dependencias disponibles. Al retomar, abrir un nuevo proceso ENTRADA que haga referencia a MIG-0004 y verificar primero la rama/SHA; no reutilizar esta ENTRADA cerrada.
- Rama y SHA al cierre: EnOrden-Desarrollo; SHA de referencia antes de esta SALIDA: 6fa6b9f2016ad64cd46f545ea8ceaf3c276ed221. El SHA final del commit que registra esta SALIDA se verificará después de guardar.
- main: sin modificaciones; SHA comprobado al inicio: 7316c1098f2972481470bef18bc7b067c7cf7845.
- Siguiente paso concreto: detener Etapa 3 hasta contar con un entorno que permita instalar Vite y ejecutar las verificaciones. No iniciar la migración de Listas.
- Estado de MIG-0004: BLOQUEADO; entrada y salida registradas.

---

## Registro de cierre de sesión — 2026-11-30

#### SALIDA DE SESIÓN — Verificación de conectividad y alternativas para retomar MIG-0004

- Fecha: 2026-11-30.
- Tipo de registro: cierre de la sesión de revisión de alternativas. Esta anotación no abre ni cierra una nueva etapa de migración y no sustituye la ENTRADA/SALIDA formal que deberá registrarse antes de reanudar trabajo técnico.
- Contexto: MIG-0004 permanece BLOQUEADO, con su ENTRADA y SALIDA formal ya registradas. La sesión de hoy tuvo como objetivo comprobar el estado del repositorio y evaluar opciones para disponer de un entorno de ejecución sin exigir a Vale configuraciones adicionales ni generar costos.
- Trabajo realizado:
  - Se confirmó que la rama `EnOrden-Desarrollo` existe.
  - Se volvió a consultar la bitácora en la rama de desarrollo y se verificó que MIG-0004 sigue registrado como BLOQUEADO.
  - Se comparó `main` con `EnOrden-Desarrollo`: desarrollo aparece 18 commits adelante y 0 detrás. El SHA de `main` continúa en `7316c1098f2972481470bef18bc7b067c7cf7845`.
  - Se revisaron las capacidades disponibles del conector de GitHub: permite consultar y modificar recursos del repositorio, pero no ofrece terminal, shell, ejecución de npm ni control directo de Codespaces.
  - Se evaluaron Codespaces, GitHub Actions y Netlify como posibles alternativas. No se encontró una vía disponible en esta sesión que permita ejecutar la instalación/build directamente, sin configuración adicional de Vale y sin introducir cambios o posibles costos. No se creó ningún workflow ni archivo auxiliar.
  - Se acordó esperar hasta la siguiente sesión para volver a intentar la prueba de conectividad/ejecución antes de decidir otra alternativa.
- Verificaciones y límites:
  - La conectividad DNS del entorno de ejecución no se pudo volver a probar durante esta sesión: no hay una terminal o entorno de ejecución con acceso de red disponible en las herramientas actuales. El último resultado directo registrado sigue siendo el error `EAI_AGAIN` / `Could not resolve host` documentado en la SALIDA de MIG-0004.
  - La conectividad pública de GitHub sí fue comprobada mediante el conector. Esto no demuestra que el entorno de ejecución pueda resolver `registry.npmjs.org`.
  - No se volvió a ejecutar `npm view`, `npm install` ni ningún comando de Vite.
- Archivos y recursos modificados durante esta sesión: ninguno hasta este registro. Se modifica únicamente `MIGRACION_CHECKLIST.md` para dejar constancia de este cierre.
- Código, dependencias y configuración: sin cambios. No se instaló Vite ni ninguna otra dependencia; no se crearon archivos, workflows, carpetas ni configuraciones.
- Pruebas no ejecutadas: prueba DNS desde terminal; consulta al registro npm desde el entorno de ejecución; instalación npm; build Vite; servidor local; pruebas de navegador; revisión visual o Deploy Preview.
- PR / despliegue / merge: ninguno.
- Decisiones: mantener la migración pausada y volver a comprobar la disponibilidad del entorno en la próxima sesión. No se autoriza por esta anotación configurar Codespaces, crear workflows, añadir herramientas ni modificar archivos de aplicación.
- Pendientes: mañana, antes de reanudar MIG-0004, revisar las reglas y la bitácora, verificar nuevamente las ramas/SHA y comprobar si existe una vía real para probar GitHub y npm desde un entorno de ejecución. Si las herramientas disponibles no permiten hacer esa prueba, informarlo claramente y no afirmar que DNS está recuperado.
- Rama y referencia al cierre: `EnOrden-Desarrollo`; último SHA conocido antes de esta anotación: `f6506d3d989ec9a6dc850cc7f2fc31d30a6b1e43`. `main` permanece en `7316c1098f2972481470bef18bc7b067c7cf7845`.
- Siguiente paso concreto: iniciar la próxima sesión con una nueva verificación. Si se retoma el trabajo técnico de Etapa 3, abrir una nueva ENTRADA que haga referencia a MIG-0004; no reutilizar su ENTRADA ya cerrada.
- Estado de la sesión: CERRADA. MIG-0004 continúa BLOQUEADO hasta que se pueda ejecutar y verificar la preparación autorizada.

#### ENTRADA — MIG-0005 — Revalidación del entorno para retomar Etapa 3

- Fecha y hora: 2026-11-30, hora local de esta sesión.
- Etapa / módulo / área: Etapa 3 — preparación de estructura mínima y punto de entrada; verificación previa de disponibilidad del entorno.
- Objetivo: comprobar si el entorno de ejecución disponible permite resolver y acceder a GitHub y al registro npm, y confirmar el estado de las ramas antes de decidir si puede reanudarse el trabajo autorizado en MIG-0004.
- Motivo: MIG-0004 quedó bloqueado por errores DNS. En el cierre anterior se acordó volver a comprobar el entorno en la siguiente sesión antes de elegir otra alternativa.
- Alcance incluido: revisar las reglas rectoras, arquitectura y bitácora; verificar la existencia de `EnOrden-Desarrollo`; comparar `main` con desarrollo; probar resolución DNS y acceso HTTP desde el entorno de ejecución a `github.com` y `registry.npmjs.org`; registrar resultados y decidir si el bloqueo continúa.
- Fuera de alcance: instalar dependencias; ejecutar npm install; instalar o configurar Vite; crear o modificar archivos de aplicación; crear workflows o configurar Codespaces; cambiar código, datos, preferencias, configuraciones, recursos o integraciones; crear PR, desplegar, fusionar, sincronizar ramas o modificar `main`; iniciar la migración de Listas.
- Rama y SHA inicial: `EnOrden-Desarrollo` — `6fd4b957d98bfd756958849290311f551fa4eb0c` (último commit registrado al inicio de esta sesión). SHA de `main`: `7316c1098f2972481470bef18bc7b067c7cf7845`.
- Archivos, carpetas, datos o servicios involucrados: `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md` y `MIGRACION_CHECKLIST.md), en lectura; únicamente `MIGRACION_CHECKLIST.md) se actualizará para registrar esta entrada y su salida. No se prevé tocar archivos de aplicación.
- Dependencias y requisitos previos: MIG-0001, MIG-0002 y MIG-0003 cerrados; MIG-0004 bloqueado con ENTRADA/SALIDA registradas; aprobación previa de Vale para la preparación mínima de Etapa 3, sujeta a todos los límites documentados.
- Estado inicial: la rama `EnOrden-Desarrollo` existe; comparación inicial observada: 19 commits adelante y 0 detrás de `main`; `main) conserva SHA `7316c1098f2972481470bef18bc7b067c7cf7845`. No se ha realizado ninguna modificación de aplicación.
- Riesgos: confundir la conectividad del conector GitHub con la conectividad de red del entorno de ejecución; afirmar que npm está accesible sin una prueba directa desde ese entorno; alterar ramas o archivos fuera del alcance.
- Resultado esperado: evidencia clara de si GitHub y npm pueden resolverse y responder desde el entorno de ejecución; estado de ramas confirmado; decisión documentada sobre reanudar o mantener bloqueada Etapa 3.
- Criterios de salida: revisar documentos rectores; verificar rama y comparación; realizar las pruebas de red posibles y registrar sus resultados exactos; no instalar dependencias ni cambiar código; cerrar con SALIDA aunque el entorno siga bloqueado.
- Aprobación de Vale / referencia: solicitud de continuar y realizar la comprobación acordada en esta sesión, después de pedir el cierre de la sesión anterior y el reingreso para la prueba.
- Responsable o chat que inicia: ChatGPT — continuación de EnOrden.
- Estado: EN CURSO.

#### SALIDA — MIG-0005 — Revalidación del entorno para retomar Etapa 3

- Fecha y hora: 2026-11-30, hora local de esta sesión.
- Entrada relacionada: MIG-0005.
- Estado final: BLOQUEADO.
- Trabajo realizado:
  - Se revisaron nuevamente `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md) y `MIGRACION_CHECKLIST.md`. Se confirmó que la migración debe seguir siendo progresiva, con alcance específico aprobado, preservación del funcionamiento/datos y sin tocar `main`.
  - Se confirmó que `EnOrden-Desarrollo` existe.
  - Se compararon las ramas: `EnOrden-Desarrollo` está 20 commits adelante y 0 detrás de `main`. La comparación lista únicamente los nueve documentos ya modificados en el proceso de documentación; no aparecen archivos de aplicación en las diferencias.
  - Se confirmó que `main` permanece en `7316c1098f2972481470bef18bc7b067c7cf7845`.
  - Se probó desde el entorno de ejecución la resolución DNS y el acceso HTTP a `registry.npmjs.org` y `github.com).
- Archivos y recursos creados: ninguno.
- Archivos y recursos modificados: únicamente `MIGRACION_CHECKLIST.md` para registrar ENTRADA y SALIDA de MIG-0005.
- Archivos y recursos movidos o eliminados: ninguno.
- Pruebas ejecutadas y resultados:
  - `getent ahosts registry.npmjs.org`: sin direcciones; código de salida 2.
  - `curl -I https://registry.npmjs.org/vite` (límite 8 segundos): falló con `curl: (6) Could not resolve host: registry.npmjs.org`; código de salida 6.
  - `getent ahosts github.com`: sin direcciones; código de salida 2.
  - `curl -I https://github.com` (límite 8 segundos): falló con `curl: (6) Could not resolve host: github.com`; código de salida 6.
  - El conector GitHub sí pudo consultar el repositorio y sus documentos. Esta conectividad del conector no equivale a conectividad DNS del entorno de ejecución.
- Pruebas no ejecutadas: `npm view`, `npm install), build Vite, servidor local, pruebas de navegador, rutas/recursos, regresión funcional y Deploy Preview. No se ejecutaron porque el entorno no puede resolver los dominios necesarios.
- Revisión visual / Deploy Preview: no realizada.
- Problemas o desviaciones: el bloqueo DNS continúa en este entorno. No hay evidencia de que el problema se haya recuperado. La prueba de hoy confirma que el entorno de ejecución todavía no puede resolver ni GitHub ni npm.
- Decisiones tomadas y por quién: se mantiene bloqueada la implementación de Etapa 3 hasta disponer de una vía real de ejecución con acceso a GitHub y al registro npm. No se crea un workflow, no se configura Codespaces y no se incorpora ninguna herramienta o proveedor adicional.
- Pendientes:
  - Volver a evaluar una vía de ejecución cuando cambien las herramientas o la conectividad disponible.
  - Si se dispone de un entorno con conectividad, abrir una nueva ENTRADA que haga referencia a MIG-0004 y verificar nuevamente las ramas antes de implementar la preparación autorizada.
  - No iniciar la migración de Listas.
- Riesgos conocidos: intentar construir una configuración Vite sin poder instalar/verificar la dependencia ni probar el arranque dejaría una estructura no comprobada y podría comprometer la aplicación web.
- Rama y SHA final: `EnOrden-Desarrollo`; SHA del commit que registró esta SALIDA se verificará después de guardar. SHA de `main`: `7316c1098f2972481470bef18bc7b067c7cf7845`.
- Siguiente paso concreto: mantener Etapa 3 bloqueada. No hay una prueba adicional útil que pueda ejecutarse desde este mismo entorno mientras siga sin resolver los dominios.
- Instrucciones para retomar: no reutilizar MIG-0005. Al cambiar el entorno o disponer de una terminal conectada, abrir un nuevo proceso ENTRADA, revisar las reglas y la bitácora y probar la conectividad antes de instalar o modificar cualquier archivo.
- Aclaración de formato sobre la ENTRADA de MIG-0005: la referencia `MIGRACION_CHECKLIST.md)` contiene un paréntesis de cierre accidental; el archivo involucrado es `MIGRACION_CHECKLIST.md`. El paréntesis que aparece tras `main)` cierra la frase y no forma parte del nombre de la rama.
- Estado de MIG-0005: BLOQUEADO; ENTRADA y SALIDA registradas.

#### ACLARACIÓN — MIG-0005 — Correcciones de formato y SHA de cierre

- Fecha: 2026-11-30.
- Proceso relacionado: MIG-0005.
- Motivo: dejar precisiones de formato en el registro recién añadido, sin borrar ni sustituir su texto original.
- Correcciones de lectura:
  - En la ENTRADA, donde aparece `MIGRACION_CHECKLIST.md)`, debe leerse `MIGRACION_CHECKLIST.md`; el paréntesis final fue un error tipográfico.
  - En la SALIDA, donde aparecen `ARQUITECTURA_SPEC.md)`, `github.com)` y `npm install)`, los paréntesis finales son errores tipográficos de formato y no forman parte de los nombres o comandos.
  - La prueba de red se ejecutó después de registrar la ENTRADA de MIG-0005 y antes de su SALIDA.
- Verificación final posterior al registro de SALIDA:
  - Commit de cierre de MIG-0005: `2f756558a0392c0de4befe99b8f2bc3d203f6aa1`.
  - SHA de `main): `7316c1098f2972481470bef18bc7b067c7cf7845`.
  - Comparación final: `EnOrden-Desarrollo` está 21 commits adelante y 0 detrás de `main`.
  - Los archivos diferentes siguen siendo únicamente documentación; no aparecen archivos de aplicación en la comparación.
- Estado: aclaración añadida; no cambia el resultado BLOQUEADO de MIG-0005 ni amplía el alcance autorizado.

#### ACLARACIÓN DE FORMATO — SHA de main en MIG-0005

- Fecha: 2026-11-30.
- Proceso relacionado: MIG-0005.
- La línea anterior que contiene el SHA de main tiene un delimitador de código mal cerrado. Su lectura correcta es: SHA de main: 7316c1098f2972481470bef18bc7b067c7cf7845.
- Esta corrección es solo de formato; no altera los resultados ni el estado BLOQUEADO del proceso.


---

## 7. Acuerdos operativos y plan maestro aprobados por Vale — 2026-11-30

Este apartado registra los acuerdos aprobados expresamente por Vale en la sesión de planificación del 2026-11-30. Se agrega como anexo cronológico: no reemplaza ni altera los registros anteriores, las etapas formales ya descritas ni las autorizaciones específicas requeridas para cada proceso.

### 7.1. Punto 1 — Reglas generales de trabajo aprobadas

**Aprobación de Vale:** “Apruebo las reglas generales del Punto 1: autonomía técnica dentro del alcance aprobado y autorización por etapa, sin consultar cada pequeño cambio”.

Reglas obligatorias para todos los chats que participen en la migración:

1. **Autonomía técnica dentro del alcance aprobado.** El chat puede elegir y aplicar soluciones técnicas internas, reversibles y compatibles con las reglas, la arquitectura y el alcance de la etapa aprobada. Puede organizar archivos, resolver errores de implementación, corregir imports y dependencias, y agrupar tareas relacionadas sin pedir autorización por cada archivo o ajuste.
2. **Sin autonomía sobre decisiones de producto.** No puede cambiar funcionalidades, reglas de negocio, interfaz, diseño, flujos, permisos, datos, preferencias, configuraciones, integraciones ni comportamiento existente por iniciativa propia.
3. **Consulta solo cuando sea necesaria.** Debe evitar preguntas sobre decisiones ya documentadas. Consultará a Vale únicamente si aparece una decisión que le corresponde, una contradicción real, una ampliación de alcance, una elección de tecnología/proveedor/dependencia no autorizada, un cambio de persistencia o un riesgo que no pueda resolver dentro del alcance.
4. **Autorización por etapa.** Antes de implementar una etapa, el chat debe presentar su alcance concreto y obtener la aprobación de Vale. Una vez aprobado, puede ejecutar los cambios internos cubiertos por ese alcance sin solicitar microautorizaciones. La aprobación de una etapa no autoriza etapas posteriores ni cambios fuera de su alcance.
5. **Guía paso a paso en Codespaces.** El chat debe dirigir a Vale con instrucciones concretas, secuenciales y verificables: indicar dónde actuar, entregar el comando completo cuando corresponda, esperar el resultado, revisarlo y solo entonces dar el siguiente paso. No debe entregar tandas extensas de comandos que impidan detectar errores entre pasos.
6. **No avanzar a ciegas.** Debe detener la parte afectada si no puede verificar la rama/commit, encuentra cambios inesperados, contradicciones de especificación, riesgo de pérdida de datos, regresiones no explicadas o imposibilidad de comprobar un resultado. No puede afirmar que ejecutó pruebas, compiló, revisó visualmente o publicó algo si no lo hizo.
7. **Resolver obstáculos dentro del alcance.** Si el problema es técnico y puede resolverse sin alterar funcionalidades, arquitectura aprobada, datos, dependencias no autorizadas ni alcance, el chat debe resolverlo y documentarlo. Ejemplos: corregir imports, errores de sintaxis o ciclos de dependencias dentro de los límites aprobados.
8. **Escalar obstáculos que exigen decisión de Vale.** Si la solución exige cambiar formato/clave de almacenamiento, reglas funcionales, experiencia de usuario, proveedor, dependencia, tecnología o alcance, el chat detiene esa parte, explica opciones y riesgos de forma breve y solicita la decisión de Vale. No debe decidir por ella.
9. **Prioridad de trabajo.** La prioridad es completar la migración aprobada de forma eficiente y preservar la aplicación existente. No introducir funcionalidades nuevas, rediseños ni refactorizaciones ajenas a la etapa para aprovechar la migración.
10. **Integridad del repositorio.** Trabajar exclusivamente en `EnOrden-Desarrollo`. No modificar, fusionar, publicar, sincronizar ni escribir en `main` sin autorización expresa y específica de Vale. No hacer force-push ni descartar historial.

### 7.2. Punto 2 — Plan maestro de migración aprobado

**Aprobación de Vale:** aprobó el plan maestro y la regla de resolución de obstáculos descrita en este apartado.

La secuencia conserva el orden previamente aprobado y distingue las etapas formales de la bitácora de la agrupación práctica de chats que Vale utilizará para mantener conversaciones separadas.

#### A. Secuencia operativa de chats

Cada bloque será trabajado en un chat independiente, iniciado con el mensaje oficial que se preparará en el Punto 6 de la planificación:

1. **Migración 1 — Preparación de Vite y estructura.** Corresponde a la Etapa formal 3 de este documento. Instalar/configurar Vite dentro de la autorización ya concedida; preparar la estructura transversal y el punto de entrada mínimo; preservar el código funcional actual y comprobar que la aplicación web sigue operativa. No extraer módulos.
2. **Migración 2 — Listas y Notas.** Primer y segundo módulos de la Etapa formal 4. Migrar Listas y después Notas, cada uno con diagnóstico, plan, implementación incremental, pruebas y cierre propios. No comenzar Notas hasta cerrar Listas.
3. **Migración 3 — Calendario.** Tercer módulo de la Etapa formal 4. Preservar eventos, recordatorios, selector Reloj Rueda e integraciones con módulos consumidores.
4. **Migración 4 — Tareas y Compartidos.** Cuarto módulo de la Etapa formal 4. Compartidos se mantiene como subsistema dentro de Tareas, no como módulo independiente. Preservar proyectos, participantes, permisos, tableros, datos e integraciones.
5. **Migración 5 — Rutinas.** Quinto módulo de la Etapa formal 4. Preservar programación, eventos, alarmas y recordatorios, respetando las capacidades reales de la plataforma.
6. **Migración 6 — Chat.** Sexto módulo de la Etapa formal 4. Preservar las funciones vigentes que correspondan a su especificación y respetar la decisión aprobada de que las Notas no generan conversaciones asociadas.
7. **Migración 7 — Entretención.** Séptimo módulo de la Etapa formal 4. Preservar integración con TMDB, favoritos, caché, enlaces a plataformas e integración con Calendario.
8. **Migración 8 — Servicios compartidos e infraestructura.** Corresponde a la Etapa formal 5. Consolidar únicamente las capacidades comunes justificadas por las necesidades reales de los módulos.
9. **Migración 9 — Integración entre módulos.** Corresponde a la Etapa formal 6. Verificar contratos, flujos transversales, permisos, estados y persistencia.
10. **Migración 10 — Pruebas generales y regresión.** Corresponde a la Etapa formal 7.
11. **Migración 11 — Auditoría arquitectónica y documental.** Corresponde a la Etapa formal 8.
12. **Migración 12 — Publicación y sincronización.** Corresponde a la Etapa formal 9 y solo puede ejecutarse con autorización expresa de Vale. La existencia de este paso en el plan no autoriza PR, despliegue, merge, modificación de `main` ni sincronización por sí misma.

#### B. Reglas comunes para cada módulo

- Cada módulo debe tener análisis detallado de la implementación real, no solo de su especificación.
- El chat debe inventariar pantallas, componentes, estados, reglas, datos, persistencia, permisos, integraciones, flujos, dependencias y casos límite.
- Debe proponer un plan de archivos/capas y riesgos antes de implementar; Vale aprueba el alcance de esa etapa.
- La migración será incremental. No se permite reescribir toda la aplicación ni trasladar código en bloque sin verificación.
- Deben preservarse todas las funcionalidades, datos, claves y formatos de persistencia, preferencias, configuraciones, recursos, integraciones, permisos y comportamiento web.
- Cada módulo conserva las seis capas `ui/`, `application/`, `domain/`, `data/`, `contracts/` y `tests/`. La existencia de una carpeta no significa que una capa esté implementada; puede permanecer vacía si no tiene responsabilidad real todavía.
- No se comienza el módulo siguiente hasta que el actual tenga SALIDA, criterios verificados y cierre. Si queda bloqueado o parcial, debe declararse así y retomarse con una nueva ENTRADA.
- Cada etapa debe dejar el repositorio en un estado identificable y recuperable en GitHub, en la rama de desarrollo. No depender exclusivamente de archivos no guardados dentro de Codespaces.

#### C. Resolución de obstáculos aprobada

El chat resolverá por su cuenta los obstáculos técnicos que pueda solucionar sin alterar el alcance, comportamiento, arquitectura aprobada, datos, dependencias o decisiones de producto.

Debe detener únicamente la parte afectada y consultar a Vale cuando:
- exista una contradicción real entre reglas o especificaciones;
- la solución exija cambiar una regla funcional, interfaz, flujo o comportamiento;
- sea necesario alterar claves, formatos o estrategia de persistencia;
- se requiera incorporar una dependencia, framework, tecnología, proveedor o servicio no autorizado;
- el cambio afecte otros módulos fuera del alcance aprobado;
- exista riesgo de pérdida de datos o una regresión que no pueda resolverse con seguridad dentro del alcance.

No debe convertir detalles técnicos ordinarios en preguntas innecesarias ni ofrecer alternativas que no cambien la decisión requerida.

#### D. Etapas y módulos fuera del alcance actual

- Finanzas permanece fuera de la secuencia funcional hasta que Vale confirme su alcance y especificación.
- Mapa permanece fuera hasta confirmar alcance y especificación.
- Plan de emergencia no es un módulo aprobado.
- Compartidos pertenece a Tareas y no debe migrarse como módulo independiente.
- No se agregarán nuevas funcionalidades durante la migración, salvo autorización específica y registro de ampliación de alcance.

#### E. Estimación de planificación

La estimación conversada para la migración completa es preliminar: aproximadamente 50–80 horas de uso efectivo de Codespaces, sujeta a revisión después de la preparación de Vite y, especialmente, después del primer módulo migrado. No es garantía de duración ni criterio para declarar una etapa terminada. Se prioriza la corrección y preservación de EnOrden por encima de consumir toda la cuota mensual.

### 7.3. Estado de aprobación

- Punto 1 — Reglas generales de trabajo: **APROBADO por Vale el 2026-11-30**.
- Punto 2 — Plan maestro, agrupación de chats y resolución de obstáculos: **APROBADO por Vale el 2026-11-30**.
- Punto 3 — Protocolo de Codespaces y guía operativa paso a paso: **PENDIENTE de revisión y aprobación**.
- Puntos 4–6 — Bitácora/continuidad, control de calidad/seguridad y mensajes oficiales de inicio: **PENDIENTES de revisión y aprobación**.
- Estado general de la planificación: EN CURSO. No se inicia todavía una nueva ejecución de migración por este registro.
- Este acuerdo no abre una ENTRADA de implementación, no reanuda MIG-0004, no modifica código de aplicación, no instala dependencias y no autoriza crear el Codespace.
- Próximo paso: revisar con Vale el Punto 3 — Protocolo de Codespaces; después completar y aprobar los puntos restantes antes de comenzar la Migración 1.

---
## 8. Punto 3 — Protocolo operativo de GitHub Codespaces aprobado por Vale — 2026-11-30

**Aprobación de Vale:** “Aprobado” respecto del protocolo de Codespaces presentado en esta sesión.

Este apartado establece el procedimiento para preparar, abrir, utilizar, guardar y detener el único Codespace destinado a EnOrden. No constituye autorización para crear el entorno ahora mismo: primero deben completarse la planificación, la revisión de facturación/cuota y las verificaciones previas.

### 8.1. Condiciones económicas obligatorias

1. Utilizar un único Codespace personal de GitHub asociado al repositorio `ValaBorelli/Enorden` y a la rama `EnOrden-Desarrollo`.
2. Elegir máquina de 2 núcleos, siempre que la disponibilidad y la configuración de la cuenta lo permitan.
3. No registrar una tarjeta ni habilitar un método de pago para financiar consumo de Codespaces.
4. Antes de crear el entorno, revisar en GitHub Billing el plan de la cuenta, cuota incluida, consumo acumulado del ciclo, métodos de pago y límites/presupuestos aplicables.
5. Si existe un método de pago registrado o una configuración que pudiera permitir cargos, no crear ni reanudar el Codespace hasta comprobar que los cargos adicionales están bloqueados y que las condiciones de cero gasto pueden garantizarse. Si no puede garantizarse, detenerse y consultar a Vale.
6. No contratar planes, comprar cuotas, aumentar límites, cambiar el plan ni habilitar gasto adicional.
7. Revisar la cuota antes de cada periodo de trabajo y detener nuevas tareas de Codespaces cuando el margen disponible no permita completar un punto seguro de guardado y cierre.
8. La cuota de computación y la de almacenamiento son independientes. Detener el Codespace deja de consumir computación, pero el almacenamiento continúa contabilizándose mientras el entorno exista. Vigilar ambos consumos.
9. Si se agota una cuota y GitHub bloquea Codespaces, no intentar sortear el límite mediante máquinas adicionales, cuentas, métodos de pago o servicios de pago. Continuar únicamente las tareas que puedan hacerse de forma segura sin ejecución y dejar pruebas/validaciones pendientes claramente identificadas.

### 8.2. Preparación inicial — una sola vez

Antes de crear el Codespace:

- Revisar GitHub Billing y verificar cuota y condiciones de facturación.
- Revisar la configuración de Codespaces de la cuenta.
- Configurar el tiempo de inactividad predeterminado en 5 minutos, si esa opción está disponible en la cuenta.
- Confirmar que el repositorio y la rama `EnOrden-Desarrollo` existen y que `main` no será seleccionada.
- Confirmar la máquina de 2 núcleos.
- Crear un solo Codespace para este repositorio y rama, sin duplicados.
- No instalar extensiones, herramientas o dependencias no necesarias o no autorizadas.

La creación solo se realiza después de completar y registrar estas comprobaciones y de confirmar con Vale que las condiciones de costo cero están satisfechas.

### 8.3. Rutina de apertura por sesión

1. Consultar la bitácora y el cierre de la sesión anterior.
2. Revisar cuota disponible y consumo de almacenamiento.
3. Abrir la lista de Codespaces de GitHub y reanudar el Codespace existente de EnOrden; no crear otro si ya existe.
4. Esperar a que el editor esté disponible.
5. Abrir la terminal integrada.
6. Verificar rama actual, estado de Git y SHA/commit antes de ejecutar cambios.
7. Si la rama no es `EnOrden-Desarrollo`, hay cambios inesperados o el estado no coincide con la bitácora, detenerse antes de modificar archivos y resolver la discrepancia.
8. Confirmar que el trabajo de la sesión corresponde al alcance y aprobación registrados.

### 8.4. Guía durante el trabajo

- El chat guía a Vale paso a paso, con una acción o comando concreto por mensaje.
- Indicar siempre dónde realizar la acción (interfaz de GitHub, editor, terminal integrada o navegador de vista previa).
- Entregar comandos completos y listos para copiar, explicando brevemente su propósito y si modifican archivos.
- Esperar el resultado de cada comando y revisarlo antes de entregar el siguiente.
- No pedir a Vale que interprete errores técnicos: debe compartir el resultado y el chat debe analizarlo.
- No entregar bloques extensos de comandos encadenados que oculten errores intermedios.
- Mantener la máquina encendida solo mientras se realizan operaciones que realmente la necesitan. El análisis, la planificación y la conversación que puedan hacerse fuera de Codespaces se preparan antes o se continúan después de apagarlo.
- No ejecutar tareas largas o dejar procesos corriendo sin necesidad.
- No cambiar la máquina a más núcleos ni crear otro Codespace para acelerar el trabajo.
- El chat debe vigilar el consumo y avisar con anticipación cuando el margen disponible se reduzca.

### 8.5. Guardado, commits y puntos de control

Antes de cerrar una sesión o cuando se alcance un punto estable:

1. Revisar los cambios con Git y comprobar que solo afectan archivos dentro del alcance aprobado.
2. Ejecutar las verificaciones pertinentes al punto alcanzado.
3. Guardar todos los archivos.
4. Crear un commit descriptivo en `EnOrden-Desarrollo` cuando el conjunto de cambios sea coherente y recuperable.
5. Subirlo a GitHub y verificar que el commit aparece en la rama remota.
6. Registrar el SHA exacto y los archivos afectados en la bitácora.
7. Si hay trabajo incompleto, describirlo como parcial y señalar qué falta. No presentarlo como terminado.
8. Nunca subir secretos, tokens, credenciales, archivos de entorno con claves ni datos personales.
9. No hacer commit ni push a `main`; no hacer force-push ni descartar cambios ajenos.

Guardar en el editor no equivale a guardar en GitHub. Los cambios deben quedar confirmados en un commit remoto o, si eso no es posible, la sesión debe cerrarse como bloqueada/interrumpida con instrucciones explícitas para recuperar el trabajo sin perderlo.

### 8.6. Rutina obligatoria de apagado

Al finalizar cada sesión:

1. Detener los servidores de desarrollo, procesos de prueba o comandos que sigan ejecutándose, cuando corresponda.
2. Confirmar que los archivos están guardados.
3. Confirmar que los cambios aprobados están subidos a `EnOrden-Desarrollo`, o registrar de forma precisa por qué no fue posible.
4. Verificar el SHA remoto final y el estado de Git.
5. Registrar SALIDA de sesión/proceso en la bitácora, incluyendo cuota/consumo conocido, pruebas, pendientes, riesgos y siguiente acción.
6. En GitHub, abrir la lista de Codespaces.
7. Localizar el Codespace de EnOrden, abrir el menú de tres puntos y seleccionar **Stop codespace**.
8. Esperar y comprobar que el estado indique detenido.
9. No considerar que cerrar la pestaña, cerrar el navegador o apagar el dispositivo equivale a detener Codespaces.

El apagado automático de inactividad de 5 minutos es una protección adicional, no sustituye el apagado manual al terminar.

### 8.7. Interrupción, agotamiento de cuota o cambio de chat

Si el tiempo de computación o almacenamiento llega al límite, si el entorno se bloquea o si el chat está por terminar:

- Detener nuevos cambios y buscar primero un punto seguro de guardado.
- Si es posible, guardar, hacer commit y push de los cambios coherentes en `EnOrden-Desarrollo`.
- No dejar trabajo importante únicamente en el almacenamiento de Codespaces.
- Registrar SALIDA con estado PARCIAL, BLOQUEADO o INTERRUMPIDO según corresponda.
- Registrar el último SHA remoto confirmado, archivos modificados, pruebas ejecutadas/no ejecutadas, comandos pendientes y el siguiente paso exacto.
- Si quedan cambios locales sin subir, indicar con precisión su estado y no afirmar que están respaldados en GitHub. No eliminar el Codespace mientras esos cambios no estén recuperados o se haya confirmado que pueden descartarse con autorización de Vale.
- El siguiente chat debe revisar las reglas, la bitácora, la especificación del módulo y el SHA remoto antes de continuar.
- Abrir una nueva ENTRADA para reanudar cualquier proceso cerrado/interrumpido; no reutilizar una ENTRADA anterior ya cerrada.
- Si Codespaces está bloqueado por cuota, continuar solo con análisis, documentación o preparación que pueda realizarse mediante herramientas disponibles sin ejecución. No declarar verificadas pruebas que requieren el entorno.

### 8.8. Estado de aprobación

- Punto 3 — Protocolo de Codespaces: **APROBADO por Vale el 2026-11-30**.
- Punto 1 — Reglas generales: APROBADO.
- Punto 2 — Plan maestro: APROBADO.
- Punto 4 — Bitácora y continuidad entre chats: PENDIENTE de revisión y aprobación.
- Punto 5 — Control de calidad y seguridad: PENDIENTE de revisión y aprobación.
- Punto 6 — Mensajes oficiales de inicio para cada chat: PENDIENTE de revisión y aprobación.
- Estado general de la planificación: EN CURSO.
- No se ha creado ni iniciado un Codespace como consecuencia de este acuerdo. No se ha instalado Vite ni modificado código de aplicación.
- Próximo paso: revisar el Punto 4 — Bitácora y continuidad entre chats.


---

## 9. Punto 4 — Bitácora y continuidad entre chats aprobado por Vale — 2026-11-30

**Aprobación de Vale:** aprobó la estructura de bitácora y continuidad entre chats descrita en este apartado.

### 9.1. Fuente oficial de continuidad

1. `MIGRACION_CHECKLIST.md` es la fuente oficial, cronológica y verificable del estado de la migración.
2. La bitácora prevalece sobre resúmenes informales de conversaciones, recuerdos del chat o mensajes de continuidad que no coincidan con el repositorio.
3. Los registros son acumulativos: no se borran ni reemplazan entradas/salidas históricas para simplificar el documento.
4. Las decisiones aprobadas por Vale se registran y se reutilizan. No se le volverá a pedir que apruebe o repita una decisión vigente, salvo que exista una contradicción real o se proponga modificarla.

### 9.2. Obligaciones de cada chat nuevo

Antes de continuar cualquier trabajo, el chat debe:

- Leer `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, esta bitácora y la especificación funcional del módulo o área involucrada.
- Identificar la última ENTRADA y SALIDA pertinentes, las decisiones aprobadas y los pendientes.
- Verificar en GitHub el estado real de `EnOrden-Desarrollo`, su SHA actual y los archivos relevantes.
- Confirmar que el repositorio coincide con la bitácora antes de realizar cambios.
- Si existe una discrepancia, detener los cambios y reconciliar primero el estado real con el registro. No asumir que el trabajo de otro chat está completo por aparecer mencionado en una conversación.

La memoria o el resumen de un chat puede orientar la búsqueda, pero nunca sustituye la lectura y verificación de los documentos y del repositorio.

### 9.3. Ficha permanente de cada migración

Cada migración operativa tendrá una ficha identificable en la bitácora que indique, como mínimo:

- Identificador y nombre de la migración.
- Objetivo y resultado esperado.
- Alcance incluido y exclusiones explícitas.
- Requisitos previos y dependencias.
- Aprobación de Vale y referencia al acuerdo correspondiente.
- Módulos, capas, archivos y datos potencialmente involucrados.
- Riesgos y medidas de preservación.
- Pruebas y verificaciones requeridas.
- Criterios objetivos de cierre.
- Estado actual y enlaces a sus registros ENTRADA/SALIDA.

La ficha no reemplaza los registros cronológicos; los organiza y enlaza.

### 9.4. Registro de sesiones y continuidad

1. Cada sesión de trabajo deja un registro de avance/cierre vinculado al proceso de migración correspondiente.
2. Una migración puede abarcar varias sesiones. Mientras el proceso siga abierto, las sesiones se vinculan a su mismo ID y no se crean entradas duplicadas para el mismo proceso.
3. Si el proceso se cierra, bloquea o interrumpe, debe tener su SALIDA. Para retomarlo se crea una nueva ENTRADA que referencia el proceso anterior.
4. La Migración 2 — Listas y Notas tendrá cierres diferenciados para Listas y para Notas; Notas no comienza hasta que Listas tenga su cierre verificado.
5. Cada chat tiene un objetivo delimitado. No puede dar por realizadas tareas de otro chat sin comprobarlas en el repositorio y en la bitácora.

### 9.5. Paquete obligatorio de continuidad

Al terminar cada chat o sesión, el responsable debe entregar un paquete de continuidad breve, con:

- Migración y proceso/ID vigente.
- Estado: en curso, parcial, bloqueado, interrumpido o completado.
- Último SHA remoto confirmado y rama.
- Última tarea completada y evidencia.
- Trabajo pendiente, con el estado exacto.
- Pruebas ejecutadas, resultados y pruebas pendientes/no ejecutadas.
- Decisiones de Vale ya aprobadas que afectan la continuación.
- Decisiones que todavía requieren respuesta de Vale, si las hay.
- Siguiente acción concreta y, cuando corresponda, el comando exacto para comenzar.
- Riesgos, advertencias y discrepancias conocidas.
- Estado de Codespaces: creado/no creado, activo/detenido, y cualquier dato de cuota relevante que se haya verificado.

El paquete debe coincidir con la bitácora y el repositorio. No puede presentar como remoto/guardado un cambio que solo exista localmente en Codespaces.

### 9.6. Reglas para resolver discrepancias y evitar pérdida de contexto

- Si la bitácora y el repositorio no coinciden, detener cambios y verificar commits, archivos y registros antes de continuar.
- Si una tarea figura como completada pero no existe evidencia verificable, tratarla como pendiente de verificación; no marcarla completada por confianza en un resumen.
- Si una decisión ya fue aprobada y sigue vigente, aplicarla sin volver a consultar.
- Consultar a Vale solo cuando exista una decisión nueva que le corresponda, una contradicción real o una ampliación de alcance.
- Ningún chat puede saltarse pasos pendientes, cambiar el orden aprobado ni declarar completado el trabajo de otro chat sin verificación.

### 9.7. Estado de aprobación

- Punto 1 — Reglas generales de trabajo: **APROBADO por Vale el 2026-11-30**.
- Punto 2 — Plan maestro y resolución de obstáculos: **APROBADO por Vale el 2026-11-30**.
- Punto 3 — Protocolo de Codespaces: **APROBADO por Vale el 2026-11-30**.
- Punto 4 — Bitácora y continuidad entre chats: **APROBADO por Vale el 2026-11-30**.
- Punto 5 — Control de calidad y seguridad: **PENDIENTE de revisión y aprobación**.
- Punto 6 — Mensajes oficiales de inicio para cada chat: **PENDIENTE de revisión y aprobación**.
- Estado general de la planificación: EN CURSO.
- Este acuerdo no crea ni reanuda un Codespace, no abre una ENTRADA de implementación, no instala dependencias y no modifica código de aplicación.
- Próximo paso: revisar con Vale el Punto 5 — Control de calidad y seguridad.


---

## 10. Punto 5 — Control de calidad y seguridad aprobado por Vale — 2026-11-30

**Aprobación de Vale:** aprobó los controles de calidad, preservación, seguridad y verificación descritos en este apartado. Son obligatorios y se aplican durante cada migración, no solo en la auditoría final.

### 10.1. Preservación y control de cambios

1. Antes de modificar código, registrar el SHA inicial y revisar el estado de Git y la rama activa.
2. Antes de cada commit, inspeccionar el diff y comprobar que solo incluya archivos y cambios dentro del alcance aprobado.
3. No eliminar ni reemplazar código antiguo hasta verificar que la alternativa conserva todas sus funciones, relaciones y dependencias.
4. No cambiar claves o formatos de almacenamiento, ni borrar, reinicializar o transformar datos existentes sin estrategia específica aprobada por Vale.
5. Evitar utilizar datos personales reales en pruebas cuando puedan utilizarse datos ficticios equivalentes.
6. Conservar puntos de recuperación verificables en GitHub, en `EnOrden-Desarrollo`; no depender exclusivamente de cambios locales en Codespaces.

### 10.2. Pruebas funcionales por módulo

Las pruebas se definirán a partir de las funciones reales y del alcance aprobado para cada módulo. Según corresponda, comprobarán:

- Creación, lectura, edición y eliminación de información.
- Persistencia después de recargar o reabrir la aplicación.
- Estados, permisos, preferencias y configuraciones.
- Casos límite, campos vacíos, errores y operaciones repetidas.
- Integraciones y flujos con otros módulos.
- Comportamiento sin conexión y recuperación de conectividad cuando la función contemple uso offline.

Que una pantalla cargue no demuestra que el módulo funcione. Las pruebas deben comprobar los comportamientos y resultados relevantes, y registrar evidencia y resultados reales.

### 10.3. Seguridad

1. No exponer claves, tokens, credenciales ni secretos en código, repositorio, commits, registros o capturas compartidas.
2. Validar y tratar los datos ingresados por usuarios; prevenir inyección de contenido y ejecución de código no confiable.
3. Comprobar que cada operación respete los permisos y límites de acceso correspondientes.
4. Mantener diferenciadas la seguridad local del dispositivo y la autenticación/autorización del servidor.
5. No presentar un PIN local, almacenamiento local o controles visuales como si proporcionaran seguridad del servidor o autorización remota.
6. No incorporar servicios externos ni transmitir información personal a terceros sin autorización expresa.
7. Revisar especialmente los datos, participantes, invitaciones y permisos del subsistema Compartidos cuando se alcance su migración.
8. Si se detecta una exposición de secretos, acceso indebido o posible vulnerabilidad relevante, detener la parte afectada, evitar propagar el dato y documentar el incidente sin reproducir credenciales.

### 10.4. Verificación técnica y visual

- Revisar imports, dependencias, ciclos, errores de consola y carga de recursos.
- Ejecutar las pruebas disponibles y registrar cuáles no pudieron ejecutarse, con el motivo.
- Comprobar la aplicación web mediante Netlify Deploy Preview cuando corresponda y esté disponible.
- Revisar las pantallas afectadas en tamaños de escritorio y móvil.
- Comprobar navegación, botones, formularios, modales y flujos principales que puedan verse afectados.
- No instalar herramientas de prueba, dependencias, extensiones o servicios nuevos sin autorización de Vale.
- No declarar una revisión visual, prueba, compilación o validación como realizada si no se ejecutó realmente.

### 10.5. Criterios obligatorios para cerrar una migración

Un módulo o etapa solo puede declararse completado cuando:

1. Cumple el alcance aprobado y sus criterios de salida.
2. Conserva las funcionalidades, datos, persistencia, permisos, preferencias, configuraciones, recursos e integraciones que debía preservar.
3. Supera las pruebas aplicables que pueden ejecutarse en el entorno disponible.
4. No mantiene regresiones conocidas sin resolver que afecten el alcance o la seguridad.
5. Tiene revisión visual cuando corresponde.
6. Tiene documentadas las limitaciones, riesgos y pruebas pendientes o no ejecutadas.
7. Cuenta con SALIDA en la bitácora y un SHA verificable en la rama correcta.

Si una prueba no puede ejecutarse por una limitación del entorno, se registra como pendiente y no como aprobada. Un riesgo grave, una posible pérdida o corrupción de datos, una vulnerabilidad relevante o una regresión crítica impide cerrar la etapa hasta resolverla o acordar expresamente su tratamiento con Vale.

### 10.6. Control antes de avanzar al siguiente módulo

Antes de iniciar el siguiente módulo, verificar:

- Que el cierre del módulo actual está registrado y respaldado por evidencia.
- Que los cambios están guardados y confirmados en `EnOrden-Desarrollo`.
- Que el SHA remoto coincide con el registrado.
- Que el repositorio está en un estado recuperable y no hay cambios inesperados.
- Que no se modificó `main` ni se ejecutó una publicación o sincronización no autorizada.

### 10.7. Estado de aprobación

- Punto 1 — Reglas generales de trabajo: **APROBADO por Vale el 2026-11-30**.
- Punto 2 — Plan maestro y resolución de obstáculos: **APROBADO por Vale el 2026-11-30**.
- Punto 3 — Protocolo de Codespaces: **APROBADO por Vale el 2026-11-30**.
- Punto 4 — Bitácora y continuidad entre chats: **APROBADO por Vale el 2026-11-30**.
- Punto 5 — Control de calidad y seguridad: **APROBADO por Vale el 2026-11-30**.
- Punto 6 — Mensajes oficiales de inicio para cada chat: **PENDIENTE de revisión y aprobación**.
- Estado general de la planificación: EN CURSO.
- Esta aprobación no crea ni reanuda un Codespace, no abre una ENTRADA de implementación, no instala dependencias y no modifica código de aplicación.
- Próximo paso: revisar con Vale el Punto 6 — Mensajes oficiales de inicio para cada chat.


---

## 11. Punto 6 — Mensajes oficiales de inicio para cada chat — APROBADO por Vale — 2026-11-30

**Aprobación de Vale:** aprobó utilizar mensajes individuales para cada una de las 12 migraciones, construidos sobre reglas comunes. Cada mensaje es una instrucción de inicio independiente y copiable. No existe una autorización global: cada etapa mantiene su aprobación específica.

### 11.1. Secuencia y regla de uso

- Se utilizarán 12 mensajes diferentes, uno por chat/migración, no un único mensaje genérico.
- Cada mensaje incluye su objetivo, alcance, exclusiones y primera acción; además remite a las reglas comunes de este apartado y a los documentos oficiales.
- Los mensajes no reemplazan la aprobación de alcance de cada etapa ni autorizan por sí solos cambios de código.
- Los chats no pueden adelantar migraciones, asumir que un trabajo previo está terminado sin verificarlo ni modificar módulos fuera de su alcance.
- Los mensajes siguientes son las versiones oficiales de inicio. Copiar únicamente el mensaje correspondiente a la etapa que se va a iniciar.

### 11.2. Revisión previa de facturación y entorno de GitHub

Vale decidió que la revisión inicial de GitHub —facturación, cuota gratuita, almacenamiento, métodos de pago, límites de gasto y configuración para garantizar gasto cero— se realizará con el asistente en este chat de planificación, antes de abrir el primer chat de migración. El objetivo es llegar al primer chat con esta verificación resuelta y no mezclarla con la ejecución técnica.

El primer chat de migración deberá volver a comprobar la evidencia y el estado actual antes de crear o abrir Codespaces. Si la revisión no se realizó, está desactualizada o no permite garantizar gasto cero, no creará ni reabrirá Codespaces. En todos los casos, crear el Codespace requiere autorización expresa de Vale. No se añadirá método de pago ni se habilitará consumo pagado.

### 11.3. Mensajes oficiales

#### 12.1. Migración 1 — Preparación de Vite y estructura mínima

```text
Repositorio: `ValaBorelli/Enorden`. Trabaja exclusivamente en `EnOrden-Desarrollo`. No modifiques, fusiones, publiques ni sincronices `main` sin autorización expresa de Vale. Antes de actuar, lee `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md` y las especificaciones pertinentes. La bitácora es la fuente oficial de continuidad: verifica la última ENTRADA/SALIDA, los acuerdos aprobados, el SHA real y el estado del repositorio. Si bitácora y repositorio no coinciden, detente y reconcilia.

Respeta los acuerdos aprobados en las secciones 1 a 10 de esta bitácora: autonomía técnica solo dentro del alcance aprobado; no alteres reglas de negocio, UI, flujos, permisos, datos, preferencias, configuraciones, integraciones ni comportamiento existente por conveniencia técnica. No instales dependencias, herramientas, frameworks ni proveedores sin autorización. No cambies claves ni formatos de persistencia ni migres/borres datos sin estrategia aprobada. No hagas cambios fuera del alcance de esta migración. No fuerces pushes ni descartes historial.

Antes de implementar, realiza el diagnóstico y plan exigidos para esta migración y presenta el alcance, archivos previstos, riesgos, dependencias, pruebas y criterios de salida a Vale. Espera su aprobación específica para esta etapa antes de modificar código. Una vez aprobado el alcance, puedes resolver decisiones técnicas reversibles dentro de él sin pedir autorización por cada archivo. Si aparece una decisión de producto, ampliación de alcance, conflicto real, dependencia nueva, cambio de persistencia o riesgo relevante, detente y consulta a Vale.

Registra ENTRADA, avances y SALIDA en la bitácora según las reglas vigentes. En cada sesión guía a Vale paso a paso para Codespaces: una acción/comando por vez, indica dónde ejecutarlo, entrega el comando completo y espera el resultado antes de continuar. Nunca afirmes que ejecutaste pruebas, compilación, revisión visual o despliegue si no ocurrió. No cierres la etapa sin criterios de salida, evidencia, SHA verificable y paquete de continuidad.

Objetivo: ejecutar únicamente la preparación mínima del proyecto para Vite, conforme al alcance previamente aprobado por Vale para MIG-0004 y su revalidación documentada. El alcance aprobado contempla `package.json`, `vite.config.js`, `src/app/main.js`, carpetas base `src/shared/ui/`, `src/infrastructure/providers/`, `src/platform/web/`, `src/styles/`, adaptación estrictamente necesaria de `index.html`, lockfile y `netlify.toml` solo si se demuestra necesario. Instalar únicamente Vite; no instalar Vitest ni otras dependencias.

Exclusiones: no extraer módulos, no reescribir ni mover el monolito de `index.html`, no modificar funcionalidades, diseño, flujos, persistencia, proveedores ni integraciones; no cambiar datos ni claves; no abrir PR, desplegar, fusionar ni tocar `main`.

Primera acción: reconstruye el estado real desde la bitácora y el repositorio; verifica rama, SHA, estado Git y si el trabajo previo MIG-0004/MIG-0005 sigue bloqueado. Antes de crear o abrir un Codespace, comprueba si Vale ya realizó la revisión de facturación/cuota con el chat de planificación. Si no existe evidencia de que se verificó que el gasto será cero, no crees ni reabras Codespaces: informa qué falta y espera. Aunque la revisión previa esté hecha, no crees el Codespace hasta que Vale lo autorice expresamente. Si está autorizado, sigue el protocolo de la sección 8: uno solo, 2 cores, idle 5 min, exclusivamente esta rama, y detenerlo al finalizar cada sesión.

Luego presenta el plan de implementación acotado y espera confirmación de Vale antes de cualquier cambio de código. Tras la aprobación, prepara la estructura mínima, instala solo Vite si el entorno y la autorización de Codespaces lo permiten, verifica el funcionamiento web existente y registra con precisión lo que sí y no pudo probarse. No avances a extracción de Listas ni de ningún otro módulo: eso pertenece a migraciones posteriores.
```

#### 12.2. Migración 2 — Listas y luego Notas

```text
Repositorio: `ValaBorelli/Enorden`. Trabaja exclusivamente en `EnOrden-Desarrollo`. No modifiques, fusiones, publiques ni sincronices `main` sin autorización expresa de Vale. Antes de actuar, lee `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md` y las especificaciones pertinentes. La bitácora es la fuente oficial de continuidad: verifica la última ENTRADA/SALIDA, los acuerdos aprobados, el SHA real y el estado del repositorio. Si bitácora y repositorio no coinciden, detente y reconcilia.

Respeta los acuerdos aprobados en las secciones 1 a 10 de esta bitácora: autonomía técnica solo dentro del alcance aprobado; no alteres reglas de negocio, UI, flujos, permisos, datos, preferencias, configuraciones, integraciones ni comportamiento existente por conveniencia técnica. No instales dependencias, herramientas, frameworks ni proveedores sin autorización. No cambies claves ni formatos de persistencia ni migres/borres datos sin estrategia aprobada. No hagas cambios fuera del alcance de esta migración. No fuerces pushes ni descartes historial.

Antes de implementar, realiza el diagnóstico y plan exigidos para esta migración y presenta el alcance, archivos previstos, riesgos, dependencias, pruebas y criterios de salida a Vale. Espera su aprobación específica para esta etapa antes de modificar código. Una vez aprobado el alcance, puedes resolver decisiones técnicas reversibles dentro de él sin pedir autorización por cada archivo. Si aparece una decisión de producto, ampliación de alcance, conflicto real, dependencia nueva, cambio de persistencia o riesgo relevante, detente y consulta a Vale.

Registra ENTRADA, avances y SALIDA en la bitácora según las reglas vigentes. En cada sesión guía a Vale paso a paso para Codespaces: una acción/comando por vez, indica dónde ejecutarlo, entrega el comando completo y espera el resultado antes de continuar. Nunca afirmes que ejecutaste pruebas, compilación, revisión visual o despliegue si no ocurrió. No cierres la etapa sin criterios de salida, evidencia, SHA verificable y paquete de continuidad.

Objetivo: migrar primero el módulo Listas y cerrarlo completamente antes de iniciar Notas. Son dos subetapas dentro de esta migración: diagnóstico/plan/aprobación/implementación/pruebas/cierre de Listas; solo después, repetir el ciclo para Notas. No trabajes ambos módulos simultáneamente ni marques uno como completado por haber preparado el otro.

Primera acción: verificar que la Migración 1 está cerrada con SALIDA, SHA remoto y criterios cumplidos. Si no lo está, detente y comunica el bloqueo. Lee `LISTAS_SPEC.md` y `NOTAS_SPEC.md` además de los documentos obligatorios. Diagnostica cada módulo en su turno: pantallas, componentes, estado, reglas, datos, persistencia, permisos, preferencias, recursos, integraciones, flujos, dependencias y casos límite. Para Listas, identifica relaciones con Inicio y Tareas y cualquier persistencia compartida. Para Notas, identifica sus tipos y comportamientos actuales, respetando expresamente que ningún tipo de nota genera chat, conversación, comentarios ni comunicación asociada.

No alteres claves ni formatos de almacenamiento, datos existentes, experiencia visual ni reglas para facilitar la extracción. Conserva las seis capas del módulo. Presenta y espera aprobación específica para Listas; al cerrar Listas, presenta el diagnóstico y plan de Notas y espera aprobación específica para esa subetapa. No extraigas Calendario ni Tareas aunque detectes dependencias: documenta contratos y límites para las migraciones correspondientes.
```

#### 12.3. Migración 3 — Calendario

```text
Repositorio: `ValaBorelli/Enorden`. Trabaja exclusivamente en `EnOrden-Desarrollo`. No modifiques, fusiones, publiques ni sincronices `main` sin autorización expresa de Vale. Antes de actuar, lee `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md` y las especificaciones pertinentes. La bitácora es la fuente oficial de continuidad: verifica la última ENTRADA/SALIDA, los acuerdos aprobados, el SHA real y el estado del repositorio. Si bitácora y repositorio no coinciden, detente y reconcilia.

Respeta los acuerdos aprobados en las secciones 1 a 10 de esta bitácora: autonomía técnica solo dentro del alcance aprobado; no alteres reglas de negocio, UI, flujos, permisos, datos, preferencias, configuraciones, integraciones ni comportamiento existente por conveniencia técnica. No instales dependencias, herramientas, frameworks ni proveedores sin autorización. No cambies claves ni formatos de persistencia ni migres/borres datos sin estrategia aprobada. No hagas cambios fuera del alcance de esta migración. No fuerces pushes ni descartes historial.

Antes de implementar, realiza el diagnóstico y plan exigidos para esta migración y presenta el alcance, archivos previstos, riesgos, dependencias, pruebas y criterios de salida a Vale. Espera su aprobación específica para esta etapa antes de modificar código. Una vez aprobado el alcance, puedes resolver decisiones técnicas reversibles dentro de él sin pedir autorización por cada archivo. Si aparece una decisión de producto, ampliación de alcance, conflicto real, dependencia nueva, cambio de persistencia o riesgo relevante, detente y consulta a Vale.

Registra ENTRADA, avances y SALIDA en la bitácora según las reglas vigentes. En cada sesión guía a Vale paso a paso para Codespaces: una acción/comando por vez, indica dónde ejecutarlo, entrega el comando completo y espera el resultado antes de continuar. Nunca afirmes que ejecutaste pruebas, compilación, revisión visual o despliegue si no ocurrió. No cierres la etapa sin criterios de salida, evidencia, SHA verificable y paquete de continuidad.

Objetivo: migrar exclusivamente Calendario después del cierre verificable de Listas y Notas. Lee `CALENDARIO_SPEC.md` y reconstruye sus dependencias reales antes de proponer cambios.

Primera acción: verificar en bitácora y Git que Migración 2 está cerrada, con Listas y Notas aprobados por separado, SHA remoto y sin cambios pendientes. Diagnostica vistas, eventos, estados, reglas, edición/eliminación, fechas/horas, Reloj Rueda (único selector oficial), recordatorios, persistencia, permisos, preferencias, recursos y relaciones con Tareas, Rutinas y Entretención. Identifica con precisión cómo se representan y conservan los eventos de cada origen; no migres los eventos como si fueran propiedad exclusiva de Calendario.

Preserva claves, formatos, IDs, relaciones, zonas/criterios temporales, comportamiento y datos. No cambies contratos ni comportamiento de módulos relacionados; documenta los contratos necesarios y coordina su implementación con las migraciones de cada módulo. Presenta diagnóstico, arquitectura de archivos/capas, riesgos, pruebas y criterios de salida. Espera aprobación de Vale antes de modificar código. No migres Tareas, Rutinas ni Entretención en esta etapa.
```

#### 12.4. Migración 4 — Tareas + subsistema Compartidos

```text
Repositorio: `ValaBorelli/Enorden`. Trabaja exclusivamente en `EnOrden-Desarrollo`. No modifiques, fusiones, publiques ni sincronices `main` sin autorización expresa de Vale. Antes de actuar, lee `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md` y las especificaciones pertinentes. La bitácora es la fuente oficial de continuidad: verifica la última ENTRADA/SALIDA, los acuerdos aprobados, el SHA real y el estado del repositorio. Si bitácora y repositorio no coinciden, detente y reconcilia.

Respeta los acuerdos aprobados en las secciones 1 a 10 de esta bitácora: autonomía técnica solo dentro del alcance aprobado; no alteres reglas de negocio, UI, flujos, permisos, datos, preferencias, configuraciones, integraciones ni comportamiento existente por conveniencia técnica. No instales dependencias, herramientas, frameworks ni proveedores sin autorización. No cambies claves ni formatos de persistencia ni migres/borres datos sin estrategia aprobada. No hagas cambios fuera del alcance de esta migración. No fuerces pushes ni descartes historial.

Antes de implementar, realiza el diagnóstico y plan exigidos para esta migración y presenta el alcance, archivos previstos, riesgos, dependencias, pruebas y criterios de salida a Vale. Espera su aprobación específica para esta etapa antes de modificar código. Una vez aprobado el alcance, puedes resolver decisiones técnicas reversibles dentro de él sin pedir autorización por cada archivo. Si aparece una decisión de producto, ampliación de alcance, conflicto real, dependencia nueva, cambio de persistencia o riesgo relevante, detente y consulta a Vale.

Registra ENTRADA, avances y SALIDA en la bitácora según las reglas vigentes. En cada sesión guía a Vale paso a paso para Codespaces: una acción/comando por vez, indica dónde ejecutarlo, entrega el comando completo y espera el resultado antes de continuar. Nunca afirmes que ejecutaste pruebas, compilación, revisión visual o despliegue si no ocurrió. No cierres la etapa sin criterios de salida, evidencia, SHA verificable y paquete de continuidad.

Objetivo: migrar exclusivamente Tareas y su subsistema Compartidos. Compartidos es una página/subsistema dentro de Tareas, no un módulo independiente. Lee `TAREAS_SPEC.md` y `COMPARTIDO_SPEC.md`.

Primera acción: verificar el cierre de Migración 3 y su SHA. Diagnostica por separado tareas normales, programadas, terminadas, plantillas, asignaciones, ámbitos Familia/Personal, vistas y flujos; además diagnostica proyectos Compartidos, participantes, invitaciones, tableros, tareas internas, preferencias, permisos, expiración y cualquier chat propio del proyecto que esté especificado. Distingue estrictamente los datos y la persistencia de proyectos Compartidos de las tareas ordinarias. No integres proyectos con el Chat general ni conviertas Compartidos en módulo separado.

Identifica todas las relaciones con Calendario y Notificaciones, incluidas creación/actualización/eliminación de eventos de tareas, sin romper contratos. Conserva claves y formatos existentes, IDs, plantillas, datos y permisos. No simules sincronización real ni autenticación de servidor si no existe. Revisa especialmente seguridad, aislamiento entre proyectos, participantes y permisos; documenta dependencias de backend sin escoger proveedor ni implementarlo fuera de alcance.

Presenta plan y espera aprobación específica antes de cambios. No migres Rutinas ni Chat general en esta etapa.
```

#### 12.5. Migración 5 — Rutinas

```text
Repositorio: `ValaBorelli/Enorden`. Trabaja exclusivamente en `EnOrden-Desarrollo`. No modifiques, fusiones, publiques ni sincronices `main` sin autorización expresa de Vale. Antes de actuar, lee `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md` y las especificaciones pertinentes. La bitácora es la fuente oficial de continuidad: verifica la última ENTRADA/SALIDA, los acuerdos aprobados, el SHA real y el estado del repositorio. Si bitácora y repositorio no coinciden, detente y reconcilia.

Respeta los acuerdos aprobados en las secciones 1 a 10 de esta bitácora: autonomía técnica solo dentro del alcance aprobado; no alteres reglas de negocio, UI, flujos, permisos, datos, preferencias, configuraciones, integraciones ni comportamiento existente por conveniencia técnica. No instales dependencias, herramientas, frameworks ni proveedores sin autorización. No cambies claves ni formatos de persistencia ni migres/borres datos sin estrategia aprobada. No hagas cambios fuera del alcance de esta migración. No fuerces pushes ni descartes historial.

Antes de implementar, realiza el diagnóstico y plan exigidos para esta migración y presenta el alcance, archivos previstos, riesgos, dependencias, pruebas y criterios de salida a Vale. Espera su aprobación específica para esta etapa antes de modificar código. Una vez aprobado el alcance, puedes resolver decisiones técnicas reversibles dentro de él sin pedir autorización por cada archivo. Si aparece una decisión de producto, ampliación de alcance, conflicto real, dependencia nueva, cambio de persistencia o riesgo relevante, detente y consulta a Vale.

Registra ENTRADA, avances y SALIDA en la bitácora según las reglas vigentes. En cada sesión guía a Vale paso a paso para Codespaces: una acción/comando por vez, indica dónde ejecutarlo, entrega el comando completo y espera el resultado antes de continuar. Nunca afirmes que ejecutaste pruebas, compilación, revisión visual o despliegue si no ocurrió. No cierres la etapa sin criterios de salida, evidencia, SHA verificable y paquete de continuidad.

Objetivo: migrar exclusivamente Rutinas. Lee `RUTINAS_SPEC.md` y las especificaciones de Calendario/Notificaciones necesarias para comprender sus contratos.

Primera acción: verificar el cierre de Migración 4, incluida Tareas y el subsistema Compartidos, y confirmar SHA remoto. Diagnostica creación/edición/eliminación de rutinas, horarios, recurrencias, Reloj Rueda, estados, temporizadores, recordatorios, comportamiento con la app abierta/cerrada, persistencia, preferencias, permisos y eventos `routine` en Calendario. Identifica qué mecanismos actuales dependen del navegador y no prometas alarmas nativas ni ejecución fiable con la aplicación cerrada si no están implementadas.

Preserva claves, formatos, datos, reglas, relaciones e interfaz. No cambies el sistema de notificaciones ni el contrato de Calendario de manera unilateral; documenta las necesidades para las etapas de infraestructura e integración. Presenta diagnóstico, plan, riesgos, pruebas y criterios de salida y espera aprobación de Vale antes de editar código. No migres Chat ni Entretención.
```

#### 12.6. Migración 6 — Chat

```text
Repositorio: `ValaBorelli/Enorden`. Trabaja exclusivamente en `EnOrden-Desarrollo`. No modifiques, fusiones, publiques ni sincronices `main` sin autorización expresa de Vale. Antes de actuar, lee `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md` y las especificaciones pertinentes. La bitácora es la fuente oficial de continuidad: verifica la última ENTRADA/SALIDA, los acuerdos aprobados, el SHA real y el estado del repositorio. Si bitácora y repositorio no coinciden, detente y reconcilia.

Respeta los acuerdos aprobados en las secciones 1 a 10 de esta bitácora: autonomía técnica solo dentro del alcance aprobado; no alteres reglas de negocio, UI, flujos, permisos, datos, preferencias, configuraciones, integraciones ni comportamiento existente por conveniencia técnica. No instales dependencias, herramientas, frameworks ni proveedores sin autorización. No cambies claves ni formatos de persistencia ni migres/borres datos sin estrategia aprobada. No hagas cambios fuera del alcance de esta migración. No fuerces pushes ni descartes historial.

Antes de implementar, realiza el diagnóstico y plan exigidos para esta migración y presenta el alcance, archivos previstos, riesgos, dependencias, pruebas y criterios de salida a Vale. Espera su aprobación específica para esta etapa antes de modificar código. Una vez aprobado el alcance, puedes resolver decisiones técnicas reversibles dentro de él sin pedir autorización por cada archivo. Si aparece una decisión de producto, ampliación de alcance, conflicto real, dependencia nueva, cambio de persistencia o riesgo relevante, detente y consulta a Vale.

Registra ENTRADA, avances y SALIDA en la bitácora según las reglas vigentes. En cada sesión guía a Vale paso a paso para Codespaces: una acción/comando por vez, indica dónde ejecutarlo, entrega el comando completo y espera el resultado antes de continuar. Nunca afirmes que ejecutaste pruebas, compilación, revisión visual o despliegue si no ocurrió. No cierres la etapa sin criterios de salida, evidencia, SHA verificable y paquete de continuidad.

Objetivo: migrar exclusivamente el módulo Chat. Lee `CHAT_SPEC.md` y las reglas relacionadas con Notificaciones e identidad.

Primera acción: verificar el cierre de Migración 5 y SHA remoto. Diagnostica conversaciones, mensajes, estados, participantes, persistencia, metadatos, expiración/renovación, notificaciones, voz y compatibilidad del navegador. Comprueba el código real frente a la especificación vigente. Es obligatorio respetar la decisión de Vale: las notas personales o familiares no generan chat, conversación, comentarios ni comunicación asociada. La implementación antigua que vincula notas con Chat no puede conservarse como comportamiento válido si contradice esta decisión; analiza cómo eliminar esa asociación únicamente dentro del alcance aprobado, preservando el resto de Chat y sin borrar datos de forma insegura. Si resolverlo requiere una estrategia de datos o cambio fuera del alcance, detente y consulta.

No confundas almacenamiento local con mensajería multiusuario sincronizada ni afirmes que existe backend/autenticación real sin evidencia. Conserva funciones válidas, datos y notificaciones aplicables. Presenta diagnóstico y plan y espera aprobación antes de modificar código. No migres Entretención.
```

#### 12.7. Migración 7 — Entretención

```text
Repositorio: `ValaBorelli/Enorden`. Trabaja exclusivamente en `EnOrden-Desarrollo`. No modifiques, fusiones, publiques ni sincronices `main` sin autorización expresa de Vale. Antes de actuar, lee `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md` y las especificaciones pertinentes. La bitácora es la fuente oficial de continuidad: verifica la última ENTRADA/SALIDA, los acuerdos aprobados, el SHA real y el estado del repositorio. Si bitácora y repositorio no coinciden, detente y reconcilia.

Respeta los acuerdos aprobados en las secciones 1 a 10 de esta bitácora: autonomía técnica solo dentro del alcance aprobado; no alteres reglas de negocio, UI, flujos, permisos, datos, preferencias, configuraciones, integraciones ni comportamiento existente por conveniencia técnica. No instales dependencias, herramientas, frameworks ni proveedores sin autorización. No cambies claves ni formatos de persistencia ni migres/borres datos sin estrategia aprobada. No hagas cambios fuera del alcance de esta migración. No fuerces pushes ni descartes historial.

Antes de implementar, realiza el diagnóstico y plan exigidos para esta migración y presenta el alcance, archivos previstos, riesgos, dependencias, pruebas y criterios de salida a Vale. Espera su aprobación específica para esta etapa antes de modificar código. Una vez aprobado el alcance, puedes resolver decisiones técnicas reversibles dentro de él sin pedir autorización por cada archivo. Si aparece una decisión de producto, ampliación de alcance, conflicto real, dependencia nueva, cambio de persistencia o riesgo relevante, detente y consulta a Vale.

Registra ENTRADA, avances y SALIDA en la bitácora según las reglas vigentes. En cada sesión guía a Vale paso a paso para Codespaces: una acción/comando por vez, indica dónde ejecutarlo, entrega el comando completo y espera el resultado antes de continuar. Nunca afirmes que ejecutaste pruebas, compilación, revisión visual o despliegue si no ocurrió. No cierres la etapa sin criterios de salida, evidencia, SHA verificable y paquete de continuidad.

Objetivo: migrar exclusivamente Entretención. Lee `ENTRETENIMIENTO_SPEC.md` y las especificaciones de Calendario/Notificaciones que correspondan.

Primera acción: verificar cierre de Migración 6 y SHA remoto. Diagnostica catálogo, búsqueda, filtros, géneros, favoritos, caché, llamadas al endpoint existente, imágenes TMDB, enlaces externos a servicios de streaming, botones de apertura/derivación a tiendas si están dentro de la funcionalidad vigente, estados de carga/error, persistencia y creación de eventos `film` en Calendario. Identifica claramente las integraciones existentes, sus contratos, límites y datos transmitidos. No cambies de proveedor, endpoint, API, esquema, credenciales ni comportamiento de enlaces sin aprobación.

Preserva experiencia, activos, favoritos, caché, claves y formatos, integraciones y eventos. No agregues nuevas funciones ni rediseñes pantallas. Presenta diagnóstico, mapa de dependencias, plan por capas, riesgos, pruebas y criterios de salida. Espera aprobación específica antes de modificar código. No migres Finanzas ni Mapa; ambos siguen fuera del plan hasta que Vale apruebe sus especificaciones y alcance.
```

#### 12.8. Migración 8 — Servicios compartidos e infraestructura

```text
Repositorio: `ValaBorelli/Enorden`. Trabaja exclusivamente en `EnOrden-Desarrollo`. No modifiques, fusiones, publiques ni sincronices `main` sin autorización expresa de Vale. Antes de actuar, lee `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md` y las especificaciones pertinentes. La bitácora es la fuente oficial de continuidad: verifica la última ENTRADA/SALIDA, los acuerdos aprobados, el SHA real y el estado del repositorio. Si bitácora y repositorio no coinciden, detente y reconcilia.

Respeta los acuerdos aprobados en las secciones 1 a 10 de esta bitácora: autonomía técnica solo dentro del alcance aprobado; no alteres reglas de negocio, UI, flujos, permisos, datos, preferencias, configuraciones, integraciones ni comportamiento existente por conveniencia técnica. No instales dependencias, herramientas, frameworks ni proveedores sin autorización. No cambies claves ni formatos de persistencia ni migres/borres datos sin estrategia aprobada. No hagas cambios fuera del alcance de esta migración. No fuerces pushes ni descartes historial.

Antes de implementar, realiza el diagnóstico y plan exigidos para esta migración y presenta el alcance, archivos previstos, riesgos, dependencias, pruebas y criterios de salida a Vale. Espera su aprobación específica para esta etapa antes de modificar código. Una vez aprobado el alcance, puedes resolver decisiones técnicas reversibles dentro de él sin pedir autorización por cada archivo. Si aparece una decisión de producto, ampliación de alcance, conflicto real, dependencia nueva, cambio de persistencia o riesgo relevante, detente y consulta a Vale.

Registra ENTRADA, avances y SALIDA en la bitácora según las reglas vigentes. En cada sesión guía a Vale paso a paso para Codespaces: una acción/comando por vez, indica dónde ejecutarlo, entrega el comando completo y espera el resultado antes de continuar. Nunca afirmes que ejecutaste pruebas, compilación, revisión visual o despliegue si no ocurrió. No cierres la etapa sin criterios de salida, evidencia, SHA verificable y paquete de continuidad.

Objetivo: abordar únicamente los servicios compartidos e infraestructura que hayan demostrado ser necesarios después de migrar los módulos aprobados. Lee arquitectura y todas las especificaciones relevantes; revisa las salidas de las migraciones 1 a 7.

Primera acción: verificar que Entretención y todos los módulos previos tienen SALIDA y SHA remoto. Construye un inventario basado en necesidades reales y problemas observados: composición, persistencia local, identidad/perfil, notificaciones/recordatorios, fechas/horas, estilos/componentes compartidos, adaptadores de navegador y proveedores externos. Distingue lo que ya está resuelto dentro de módulos de lo que realmente necesita extracción o coordinación.

No anticipes servicios genéricos ni abstraigas por estética. No introduzcas backend, base de datos, sincronización, autenticación, cifrado, alarmas nativas, GPS, mapas offline, proveedores ni dependencias no aprobadas. No cambies claves o formatos de persistencia. Para cada servicio propuesto, explica consumidores, contrato, responsabilidad, estrategia de compatibilidad y pruebas. Presenta un plan acotado y espera aprobación de Vale antes de editar código.
```

#### 12.9. Migración 9 — Integración entre módulos

```text
Repositorio: `ValaBorelli/Enorden`. Trabaja exclusivamente en `EnOrden-Desarrollo`. No modifiques, fusiones, publiques ni sincronices `main` sin autorización expresa de Vale. Antes de actuar, lee `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md` y las especificaciones pertinentes. La bitácora es la fuente oficial de continuidad: verifica la última ENTRADA/SALIDA, los acuerdos aprobados, el SHA real y el estado del repositorio. Si bitácora y repositorio no coinciden, detente y reconcilia.

Respeta los acuerdos aprobados en las secciones 1 a 10 de esta bitácora: autonomía técnica solo dentro del alcance aprobado; no alteres reglas de negocio, UI, flujos, permisos, datos, preferencias, configuraciones, integraciones ni comportamiento existente por conveniencia técnica. No instales dependencias, herramientas, frameworks ni proveedores sin autorización. No cambies claves ni formatos de persistencia ni migres/borres datos sin estrategia aprobada. No hagas cambios fuera del alcance de esta migración. No fuerces pushes ni descartes historial.

Antes de implementar, realiza el diagnóstico y plan exigidos para esta migración y presenta el alcance, archivos previstos, riesgos, dependencias, pruebas y criterios de salida a Vale. Espera su aprobación específica para esta etapa antes de modificar código. Una vez aprobado el alcance, puedes resolver decisiones técnicas reversibles dentro de él sin pedir autorización por cada archivo. Si aparece una decisión de producto, ampliación de alcance, conflicto real, dependencia nueva, cambio de persistencia o riesgo relevante, detente y consulta a Vale.

Registra ENTRADA, avances y SALIDA en la bitácora según las reglas vigentes. En cada sesión guía a Vale paso a paso para Codespaces: una acción/comando por vez, indica dónde ejecutarlo, entrega el comando completo y espera el resultado antes de continuar. Nunca afirmes que ejecutaste pruebas, compilación, revisión visual o despliegue si no ocurrió. No cierres la etapa sin criterios de salida, evidencia, SHA verificable y paquete de continuidad.

Objetivo: verificar y completar la integración entre los módulos ya migrados, respetando los contratos aprobados. No es una oportunidad para añadir funciones o rehacer módulos.

Primera acción: verificar que Migración 8 está cerrada y revisar las SALIDAS de todos los módulos y servicios. Construye una matriz de flujos y dependencias reales: Tareas↔Calendario, Rutinas→Calendario, Entretención→Calendario, Calendario/otros módulos→Notificaciones, Inicio y sus lecturas, y los límites de Compartidos dentro de Tareas. Incluye identidad, preferencias, navegación, composición y persistencia donde corresponda.

Compara cada flujo con el comportamiento previo y las especificaciones. Identifica contratos faltantes, duplicaciones, ciclos, pérdidas de eventos, fallas de actualización/eliminación y estados inconsistentes. Presenta hallazgos y plan de corrección para aprobación antes de cambiar código. Corrige solo defectos de integración dentro del alcance aprobado; cualquier cambio de producto, UI, reglas, datos, proveedor o módulo fuera de alcance requiere consulta. Ejecuta pruebas cruzadas y documenta evidencia. No avances a regresión general hasta cerrar esta etapa.
```

#### 12.10. Migración 10 — Pruebas generales de regresión

```text
Repositorio: `ValaBorelli/Enorden`. Trabaja exclusivamente en `EnOrden-Desarrollo`. No modifiques, fusiones, publiques ni sincronices `main` sin autorización expresa de Vale. Antes de actuar, lee `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md` y las especificaciones pertinentes. La bitácora es la fuente oficial de continuidad: verifica la última ENTRADA/SALIDA, los acuerdos aprobados, el SHA real y el estado del repositorio. Si bitácora y repositorio no coinciden, detente y reconcilia.

Respeta los acuerdos aprobados en las secciones 1 a 10 de esta bitácora: autonomía técnica solo dentro del alcance aprobado; no alteres reglas de negocio, UI, flujos, permisos, datos, preferencias, configuraciones, integraciones ni comportamiento existente por conveniencia técnica. No instales dependencias, herramientas, frameworks ni proveedores sin autorización. No cambies claves ni formatos de persistencia ni migres/borres datos sin estrategia aprobada. No hagas cambios fuera del alcance de esta migración. No fuerces pushes ni descartes historial.

Antes de implementar, realiza el diagnóstico y plan exigidos para esta migración y presenta el alcance, archivos previstos, riesgos, dependencias, pruebas y criterios de salida a Vale. Espera su aprobación específica para esta etapa antes de modificar código. Una vez aprobado el alcance, puedes resolver decisiones técnicas reversibles dentro de él sin pedir autorización por cada archivo. Si aparece una decisión de producto, ampliación de alcance, conflicto real, dependencia nueva, cambio de persistencia o riesgo relevante, detente y consulta a Vale.

Registra ENTRADA, avances y SALIDA en la bitácora según las reglas vigentes. En cada sesión guía a Vale paso a paso para Codespaces: una acción/comando por vez, indica dónde ejecutarlo, entrega el comando completo y espera el resultado antes de continuar. Nunca afirmes que ejecutaste pruebas, compilación, revisión visual o despliegue si no ocurrió. No cierres la etapa sin criterios de salida, evidencia, SHA verificable y paquete de continuidad.

Objetivo: ejecutar una regresión amplia de la aplicación migrada sin incorporar funcionalidades ni rediseños.

Primera acción: verificar cierre de Integración y SHA remoto. Revisa criterios de calidad de la sección 10 y define una matriz de regresión basada en las especificaciones y los comportamientos originales. Incluye navegación y carga de módulos; CRUD y persistencia tras recarga; estados, permisos y preferencias; casos límite y errores; eventos cruzados; notificaciones; funcionamiento offline cuando corresponda; escritorio/móvil; accesibilidad operativa básica de controles; consola, recursos e imports.

Antes de ejecutar, presenta la matriz, datos de prueba, entorno disponible, límites y plan a Vale. No instales frameworks o dependencias de test sin autorización. Utiliza datos ficticios cuando sea posible y evita alterar datos reales. Registra cada caso con resultado, evidencia y limitación. Corrige solo defectos reproducibles dentro del alcance aprobado; si una corrección exige cambiar comportamiento o datos, detente y consulta. No declares pruebas no ejecutadas como aprobadas ni cierres con regresiones críticas abiertas.
```

#### 12.11. Migración 11 — Auditoría de arquitectura y documentación

```text
Repositorio: `ValaBorelli/Enorden`. Trabaja exclusivamente en `EnOrden-Desarrollo`. No modifiques, fusiones, publiques ni sincronices `main` sin autorización expresa de Vale. Antes de actuar, lee `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md` y las especificaciones pertinentes. La bitácora es la fuente oficial de continuidad: verifica la última ENTRADA/SALIDA, los acuerdos aprobados, el SHA real y el estado del repositorio. Si bitácora y repositorio no coinciden, detente y reconcilia.

Respeta los acuerdos aprobados en las secciones 1 a 10 de esta bitácora: autonomía técnica solo dentro del alcance aprobado; no alteres reglas de negocio, UI, flujos, permisos, datos, preferencias, configuraciones, integraciones ni comportamiento existente por conveniencia técnica. No instales dependencias, herramientas, frameworks ni proveedores sin autorización. No cambies claves ni formatos de persistencia ni migres/borres datos sin estrategia aprobada. No hagas cambios fuera del alcance de esta migración. No fuerces pushes ni descartes historial.

Antes de implementar, realiza el diagnóstico y plan exigidos para esta migración y presenta el alcance, archivos previstos, riesgos, dependencias, pruebas y criterios de salida a Vale. Espera su aprobación específica para esta etapa antes de modificar código. Una vez aprobado el alcance, puedes resolver decisiones técnicas reversibles dentro de él sin pedir autorización por cada archivo. Si aparece una decisión de producto, ampliación de alcance, conflicto real, dependencia nueva, cambio de persistencia o riesgo relevante, detente y consulta a Vale.

Registra ENTRADA, avances y SALIDA en la bitácora según las reglas vigentes. En cada sesión guía a Vale paso a paso para Codespaces: una acción/comando por vez, indica dónde ejecutarlo, entrega el comando completo y espera el resultado antes de continuar. Nunca afirmes que ejecutaste pruebas, compilación, revisión visual o despliegue si no ocurrió. No cierres la etapa sin criterios de salida, evidencia, SHA verificable y paquete de continuidad.

Objetivo: auditar la implementación final contra la arquitectura y las especificaciones, sin convertir la auditoría en una reescritura.

Primera acción: verificar cierre de regresión y SHA remoto. Revisa estructura y responsabilidades de capas, límites entre módulos, contratos, composición, imports, dependencias/ciclos, adaptadores de plataforma/proveedores, persistencia, seguridad, documentación y cobertura de las seis carpetas por módulo. Comprueba la diferencia entre arquitectura objetivo y realidad implementada; no declares que algo existe solo porque aparece en un documento o carpeta.

Contrasta comportamiento y documentación; identifica especificaciones obsoletas, decisiones pendientes, deuda técnica, dependencias reales y desviaciones justificadas. Presenta un informe priorizado: bloqueantes, riesgos, mejoras futuras y asuntos fuera de alcance. No hagas refactor masivo ni modifiques código/documentación automáticamente. Propón cambios concretos y solicita aprobación de Vale para cada conjunto de correcciones que exceda una errata inequívoca o el alcance de auditoría autorizado. Deja una SALIDA con evidencia y SHA.
```

#### 12.12. Migración 12 — Publicación y sincronización

```text
Repositorio: `ValaBorelli/Enorden`. Trabaja exclusivamente en `EnOrden-Desarrollo`. No modifiques, fusiones, publiques ni sincronices `main` sin autorización expresa de Vale. Antes de actuar, lee `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md` y las especificaciones pertinentes. La bitácora es la fuente oficial de continuidad: verifica la última ENTRADA/SALIDA, los acuerdos aprobados, el SHA real y el estado del repositorio. Si bitácora y repositorio no coinciden, detente y reconcilia.

Respeta los acuerdos aprobados en las secciones 1 a 10 de esta bitácora: autonomía técnica solo dentro del alcance aprobado; no alteres reglas de negocio, UI, flujos, permisos, datos, preferencias, configuraciones, integraciones ni comportamiento existente por conveniencia técnica. No instales dependencias, herramientas, frameworks ni proveedores sin autorización. No cambies claves ni formatos de persistencia ni migres/borres datos sin estrategia aprobada. No hagas cambios fuera del alcance de esta migración. No fuerces pushes ni descartes historial.

Antes de implementar, realiza el diagnóstico y plan exigidos para esta migración y presenta el alcance, archivos previstos, riesgos, dependencias, pruebas y criterios de salida a Vale. Espera su aprobación específica para esta etapa antes de modificar código. Una vez aprobado el alcance, puedes resolver decisiones técnicas reversibles dentro de él sin pedir autorización por cada archivo. Si aparece una decisión de producto, ampliación de alcance, conflicto real, dependencia nueva, cambio de persistencia o riesgo relevante, detente y consulta a Vale.

Registra ENTRADA, avances y SALIDA en la bitácora según las reglas vigentes. En cada sesión guía a Vale paso a paso para Codespaces: una acción/comando por vez, indica dónde ejecutarlo, entrega el comando completo y espera el resultado antes de continuar. Nunca afirmes que ejecutaste pruebas, compilación, revisión visual o despliegue si no ocurrió. No cierres la etapa sin criterios de salida, evidencia, SHA verificable y paquete de continuidad.

Objetivo: preparar y, solo si Vale lo autoriza expresamente, ejecutar el proceso de publicación/sincronización definido para la etapa final.

Primera acción: verificar que auditoría está cerrada, que todas las etapas anteriores tienen SALIDA, que la rama de desarrollo está limpia y recuperable, y que el SHA remoto coincide con la bitácora. Presenta estado de ramas, commits exclusivos, comparación con `main`, archivos afectados, pruebas, preview y riesgos. No presupongas que desarrollo debe fusionarse automáticamente ni que una diferencia es segura de descartar.

Esta etapa requiere autorización explícita y específica de Vale antes de crear/actualizar PR, fusionar, publicar, desplegar o sincronizar. La autorización para analizar o preparar no autoriza ejecutar. Nunca uses force push, nunca reescribas ni descartes historial, nunca sobrescribas cambios exclusivos de `main` o desarrollo. Si hay divergencia, commits exclusivos o conflicto, detente y explica opciones; no resuelvas por tu cuenta. No toques `main` sin esa autorización. Tras cualquier acción aprobada, verifica el resultado real, documenta SHA y estado de despliegue y entrega SALIDA.
```

### 11.4. Estado de aprobación y continuidad

- Punto 1 — Reglas generales de trabajo: **APROBADO por Vale el 2026-11-30**.
- Punto 2 — Plan maestro y resolución de obstáculos: **APROBADO por Vale el 2026-11-30**.
- Punto 3 — Protocolo de Codespaces: **APROBADO por Vale el 2026-11-30**.
- Punto 4 — Bitácora y continuidad entre chats: **APROBADO por Vale el 2026-11-30**.
- Punto 5 — Control de calidad y seguridad: **APROBADO por Vale el 2026-11-30**.
- Punto 6 — Mensajes oficiales de inicio para cada chat: **APROBADO por Vale el 2026-11-30**.
- Estado general de la planificación: PUNTOS 1 A 6 APROBADOS; queda pendiente la revisión inicial de facturación/cuota de GitHub antes de iniciar la primera migración.
- Esta aprobación no crea ni reanuda Codespaces, no instala dependencias, no abre una ENTRADA de implementación, no modifica código de aplicación y no autoriza cambios en `main`.
- Próximo paso: realizar con Vale la revisión de facturación, cuotas, almacenamiento y configuración de gasto cero de GitHub. Solo después, y con autorización expresa de Vale, podrá comenzar el chat de Migración 1.
