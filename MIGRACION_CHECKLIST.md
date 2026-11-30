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

Las etapas describen el recorrido global. El orden definitivo de los módulos y las tareas técnicas se confirmará después del diagnóstico. No se debe asumir que una etapa está completada solo porque se leyó o documentó.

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

**Criterio de salida:** existe un diagnóstico basado en el código real, con dependencias, riesgos, funcionalidades que preservar y vacíos conocidos. No se modifica código como parte del diagnóstico salvo autorización registrada.

### Etapa 1 — Mapa y orden de migración

- [x] Crear inventario de módulos y áreas transversales.
- [x] Registrar para cada módulo su estado actual, dependencias, complejidad y riesgos.
- [x] Identificar servicios compartidos y capacidades de infraestructura de las que depende cada módulo.
- [x] Proponer un orden de migración justificado por dependencias y riesgo.
- [x] Identificar tareas previas que deban resolverse antes de migrar módulos.
- [ ] Presentar el mapa y el orden propuesto a Vale.
- [ ] Registrar las decisiones y aprobaciones recibidas.

**Criterio de salida:** existe un mapa de migración aprobado, con secuencia, dependencias y condiciones para comenzar cada módulo. El orden puede revisarse si aparece nueva evidencia, dejando registro del motivo.

### Etapa 2 — Definición del patrón técnico de migración

- [ ] Acordar cómo se aplicarán las seis capas: `ui/`, `application/`, `domain/`, `data/`, `contracts/` y `tests/`.
- [ ] Definir criterios para ubicar código compartido en `app/`, `shared/`, `infrastructure/`, `platform/` y `styles/`.
- [ ] Definir convenciones de nombres, imports, contratos, errores y pruebas según las tecnologías ya existentes.
- [ ] Definir cómo se conectarán las implementaciones mediante la composición de la aplicación.
- [ ] Definir cómo se mantendrá la compatibilidad con la aplicación actual durante la transición.
- [ ] Identificar qué decisiones requieren completar o corregir documentación.
- [ ] Presentar el patrón a Vale antes de aplicarlo en código.

**Criterio de salida:** existe un patrón técnico claro y aprobado, compatible con las reglas del proyecto y sin introducir dependencias o herramientas nuevas no autorizadas.

### Etapa 3 — Migración individual de cada módulo

Repetir el siguiente checklist para **cada módulo**, sin marcarlo completado hasta verificar su funcionamiento y sus criterios de salida.

- [ ] Registrar ENTRADA específica del módulo.
- [ ] Revisar su especificación funcional vigente y el código actual completo que resulte relevante.
- [ ] Inventariar pantallas, componentes, estados, reglas, datos, persistencia, integraciones y flujos.
- [ ] Identificar dependencias entrantes y salientes y definir los límites del módulo.
- [ ] Preparar el plan detallado de archivos y cambios por capa.
- [ ] Identificar riesgos de regresión, compatibilidad y preservación de datos.
- [ ] Presentar el plan a Vale y obtener aprobación antes de modificar código.
- [ ] Implementar por partes pequeñas, manteniendo la aplicación operativa.
- [ ] Separar interfaz, casos de uso, dominio, datos y contratos sin alterar reglas funcionales aprobadas.
- [ ] Mantener o adaptar las integraciones mediante contratos y adaptadores.
- [ ] Crear o actualizar pruebas del módulo.
- [ ] Ejecutar pruebas pertinentes y registrar resultados reales.
- [ ] Verificar persistencia, estados, permisos y flujos existentes.
- [ ] Verificar que otros módulos no hayan sufrido cambios involuntarios.
- [ ] Revisar la interfaz y Deploy Preview cuando corresponda.
- [ ] Corregir regresiones detectadas y volver a probar.
- [ ] Actualizar documentación solo si el alcance lo autoriza y la implementación lo requiere.
- [ ] Registrar SALIDA del módulo con archivos, pruebas, resultados, pendientes y SHA.

**Criterio de salida:** el módulo cumple la estructura y responsabilidades acordadas, conserva sus funcionalidades y datos, respeta los contratos, y las pruebas y verificaciones aplicables están registradas. Si quedan pendientes, debe permanecer parcial o bloqueado, no completado.

### Etapa 4 — Servicios compartidos e infraestructura

- [ ] Registrar ENTRADA del proceso transversal.
- [ ] Inventariar capacidades comunes realmente compartidas.
- [ ] Revisar autenticación, seguridad, almacenamiento, persistencia, conectividad, sincronización, notificaciones, archivos y demás servicios que existan o estén aprobados.
- [ ] Distinguir responsabilidades de EnOrden, adaptadores de proveedores y adaptadores de plataforma.
- [ ] Definir contratos estables antes de conectar implementaciones.
- [ ] Comprobar que los módulos no dependan directamente de SDK, APIs o detalles de proveedores.
- [ ] Verificar que cada módulo conserve la propiedad de sus reglas y datos funcionales.
- [ ] Migrar o adaptar los servicios por alcance acotado y aprobado.
- [ ] Comprobar compatibilidad con los módulos que los consumen.
- [ ] Ejecutar pruebas pertinentes y registrar resultados.
- [ ] Registrar SALIDA, incluyendo capacidades no implementadas y decisiones pendientes.

**Criterio de salida:** los servicios compartidos tienen responsabilidades claras, contratos y adaptadores apropiados; los módulos consumidores funcionan y no se introdujeron acoplamientos evitables.

### Etapa 5 — Integración y comunicación entre módulos

- [ ] Registrar ENTRADA de integración.
- [ ] Inventariar los flujos que atraviesan más de un módulo.
- [ ] Verificar que la comunicación use contratos definidos y no imports de implementaciones internas ajenas.
- [ ] Revisar dependencias circulares o acoplamientos indebidos.
- [ ] Probar flujos integrados representativos.
- [ ] Verificar permisos, estados, errores y persistencia en los límites entre módulos.
- [ ] Corregir incompatibilidades mediante cambios acotados y aprobados.
- [ ] Registrar SALIDA y los flujos verificados o pendientes.

**Criterio de salida:** los flujos integrados acordados funcionan y respetan los límites de arquitectura.

### Etapa 6 — Pruebas generales y regresión

- [ ] Registrar ENTRADA de validación general.
- [ ] Revisar pruebas unitarias y de módulo.
- [ ] Ejecutar pruebas de contratos e integración.
- [ ] Ejecutar pruebas end-to-end disponibles y pertinentes.
- [ ] Revisar navegación y flujos principales.
- [ ] Verificar creación, lectura, edición y eliminación de información.
- [ ] Verificar persistencia y compatibilidad de datos existentes.
- [ ] Verificar preferencias, configuraciones, autenticación y permisos.
- [ ] Revisar comportamiento offline y recuperación de conectividad cuando esté implementado.
- [ ] Verificar que la versión web continúe funcionando.
- [ ] Registrar fallos, correcciones, pruebas repetidas y resultados.
- [ ] Registrar SALIDA con cobertura real y limitaciones conocidas.

**Criterio de salida:** se ejecutaron y aprobaron las pruebas acordadas; cualquier prueba no disponible o pendiente queda identificada explícitamente. No se declara cobertura total si no existe evidencia.

### Etapa 7 — Auditoría de arquitectura y documentación

- [ ] Registrar ENTRADA de auditoría.
- [ ] Verificar las seis capas de cada módulo.
- [ ] Verificar dirección de dependencias y ausencia de ciclos.
- [ ] Verificar contratos y adaptadores.
- [ ] Verificar aislamiento de proveedores y plataformas.
- [ ] Verificar ubicación y responsabilidad de servicios compartidos.
- [ ] Comparar documentación con la implementación real.
- [ ] Registrar excepciones, deuda técnica y pendientes.
- [ ] Presentar resultados a Vale.
- [ ] Registrar SALIDA y conclusión de auditoría.

**Criterio de salida:** existe una auditoría basada en evidencia, con desviaciones identificadas y una conclusión aprobada. Las excepciones no se ocultan ni se consideran resueltas por omisión.

### Etapa 8 — Publicación y sincronización (solo con autorización expresa)

- [ ] Registrar ENTRADA de preparación de publicación.
- [ ] Confirmar alcance del PR y archivos incluidos.
- [ ] Revisar pruebas, cambios y Deploy Preview.
- [ ] Presentar el resultado a Vale y esperar autorización expresa para integrar en `main`.
- [ ] Si Vale autoriza, realizar el merge mediante el flujo aprobado.
- [ ] Registrar SHA publicado.
- [ ] Seguir el procedimiento de `ENORDEN_RULES.md` para evaluar y, si corresponde, sincronizar `EnOrden-Desarrollo` desde `main`.
- [ ] Si hay divergencias o cambios exclusivos, detenerse y pedir instrucciones.
- [ ] Verificar y registrar el resultado de la sincronización.
- [ ] Registrar SALIDA de publicación.

**Criterio de salida:** la publicación y la sincronización, si fueron autorizadas y procedían, están verificadas y documentadas. Esta etapa no autoriza por sí misma a modificar `main`.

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

- **Etapa actual:** Etapa 1 — mapa y propuesta de orden elaborados; pendientes de revisión y aprobación de Vale.
- **Proceso abierto:** Ninguno.
- **Último proceso cerrado:** MIG-0002 — Mapa de dependencias y propuesta de orden (análisis completado parcialmente; pendiente aprobación de Vale).
- **Última ENTRADA:** MIG-0002 — 2026-11-30.
- **Última SALIDA:** MIG-0002 — 2026-11-30 (parcial; mapa y propuesta listos, aprobación pendiente).
- **Módulo en curso:** Ninguno.
- **Último SHA verificado:** `7d25e270c002bddbec5f8f53ac114260f1990921` al cierre de MIG-0002.
- **Estado de main:** protegida; no modificar sin autorización expresa.
- **Próxima acción:** presentar a Vale el mapa y el orden propuesto; registrar sus decisiones antes de iniciar Etapa 2.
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
- Archivos y recursos modificados: únicamente `MIGRACION_CHECKLIST.md` para registrar ENTRADA y SALIDA. No se modificó `index.html` ni otro archivo de la aplicación.
- Archivos y recursos movidos o eliminados: ninguno.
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

- Fecha y hora: 2026-11-30 (hora local de cierre; hora exacta no registrada).
- Entrada relacionada: ENTRADA — MIG-0002 — Mapa de dependencias y propuesta de orden.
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
    - La migración de save() y de los repositorios debe preservar claves, formatos, IDs, relaciones, plantillas, fechas y datos ya guardados; no se debe cambiar el formato ni mover datos sin estrategia de compatibilidad y respaldo.
    - Notificaciones necesita un contrato transversal, pero cada módulo conserva la regla que decide cuándo emitirlas.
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
