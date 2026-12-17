# EnOrden — Checklist y bitácora oficial de migración

**Documento de control:** registro obligatorio del proceso de migración hacia la arquitectura modular por capas.  
**Documentos rectores:** `ENORDEN_RULES.md`, `ARQUITECTURA_SPEC.md`, `PLAN_DE_MIGRACION.md` e `INVENTARIO_PARA_MIGRACION.md`.  
**Especificaciones funcionales:** `*_SPEC.md`.  
Las referencias al documento técnico de arquitectura anterior que permanecen dentro de registros cronológicos describen el material vigente en la fecha de cada registro; no son instrucciones actuales ni documentos que deban seguir consultándose.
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

- [x] Revisar la arquitectura técnica aprobada como guía de implementación, distinguiendo requisitos obligatorios, objetivos y decisiones aún abiertas.
- [x] Definir cómo se aplicarán las seis capas de cada módulo: `ui/`, `application/`, `domain/`, `data/`, `contracts/` y `tests/`.
- [x] Definir responsabilidades y límites de `app/`, `shared/`, `infrastructure/providers/`, `platform/` y `styles/`.
- [x] Establecer reglas de dependencias, imports, composición, contratos y prevención de ciclos.
- [x] Definir el patrón de compatibilidad progresiva con la aplicación actual y su versión web.
- [x] Definir principios de preservación, lectura y escritura de datos existentes; no cambiar formatos ni claves sin estrategia aprobada.
- [x] Identificar las decisiones técnicas pendientes y presentarlas a Vale cuando impliquen elegir tecnología, proveedor, dependencia o modificar alcance.
- [x] Definir criterios mínimos de pruebas y verificación por etapa, sin inventar herramientas ni instalar dependencias.
- [x] Revisar y registrar los ajustes documentales necesarios; la definición técnica existente resultó suficiente y no requirió modificar otros documentos.
- [x] Presentar el patrón completo a Vale y obtener su aprobación antes de aplicarlo en código.

**Criterio de salida:** patrón técnico coherente con las especificaciones vigentes, aprobado por Vale, compatible con la aplicación existente y sin decisiones tecnológicas no autorizadas. Esta etapa no incluye migrar módulos ni crear todavía la estructura de carpetas.

### Etapa 3 — Preparación de estructura mínima y punto de entrada

- [x] Registrar ENTRADA específica de preparación.
- [x] Diseñar el alcance mínimo de carpetas y archivos de arquitectura necesarios para iniciar la transición.
- [x] Definir el punto de entrada y la composición inicial de la aplicación, manteniendo operativa la versión web.
- [x] Preparar únicamente la estructura mínima aprobada; no crear implementaciones vacías o servicios genéricos sin propósito.
- [x] Evitar mover o reescribir el código funcional de módulos en esta etapa.
- [x] Verificar rutas, imports, carga inicial, navegación y funcionamiento web. La evidencia de MIG-0010 incluye build exitoso, inspección del HTML generado/puente de arranque y revisión visual de funcionamiento general; no equivale a una regresión exhaustiva de todos los recorridos.
- [x] Revisar que la estructura no introduzca dependencias, herramientas o proveedores nuevos.
- [-] Revisar la vista previa de Netlify cuando corresponda. No aplicó: no se creó PR ni Deploy Preview y no se autorizó despliegue.
- [x] Registrar pruebas, resultados, limitaciones y SHA en SALIDA.

**Criterio de salida:** existe una estructura mínima y un punto de entrada funcional, la aplicación web continúa operativa y la preparación fue verificada. No se extrae ningún módulo antes de superar esta etapa.

### Etapa 4 — Migración individual de módulos

La migración se hará de uno en uno. Cada módulo tendrá su propio proceso ENTRADA/SALIDA, análisis detallado, plan aprobado por Vale, implementación incremental, pruebas y revisión visual. No se comienza el módulo siguiente hasta cerrar satisfactoriamente el anterior.

**División obligatoria de Calendario en dos conversaciones consecutivas (sin crear una migración nueva):**

Calendario mantiene un único lugar en el orden de migración (n.º 3), pero su trabajo se divide en dos subetapas y dos chats independientes debido a su mayor complejidad, cantidad de configuraciones y función transversal como fuente/organizador temporal para otros módulos. La separación evita mezclar descubrimiento con implementación, permite definir propiedad de datos y contratos antes de conectar módulos y reduce retrabajo.

**Migración 3A — Diagnóstico, inventario y diseño (Chat 12.3A):**
- Verificar cierre y SHA remoto de Listas y Notas.
- Registrar ENTRADA y diagnosticar Calendario sin modificar código.
- Inventariar funciones, pantallas, vistas, estados, formularios, acciones, reglas, configuraciones, preferencias, permisos, recordatorios, fechas, horas, recurrencias, categorías, filtros y casos límite.
- Inventariar entidades, campos, IDs, claves, formatos, persistencia, carga/guardado y compatibilidad de datos.
- Construir matriz de dependencias entrantes/salientes y propiedad del dato con Inicio, Tareas, Rutinas, Entretención y otros módulos que el código demuestre.
- Diferenciar eventos propios de Calendario de elementos/eventos originados en otros módulos.
- Definir responsabilidades, contratos necesarios y límites; indicar qué conexiones se implementarán ahora y cuáles quedarán para la migración de su módulo de origen.
- Diseñar el mapa de seis capas, archivos previstos, secuencia incremental, preservación, riesgos, pruebas y criterios de salida.
- Entregar diagnóstico y plan a Vale; cerrar con SALIDA de 3A y esperar aprobación específica. No implementar ni modificar código.
- **Fin de 3A:** paquete diagnóstico completo y decisión de Vale pendiente o aprobación explícita registrada.

**Migración 3B — Implementación incremental y validación (Chat 12.3B):**
- No iniciar sin SALIDA de 3A y aprobación explícita de Vale del plan y alcance de implementación.
- Registrar ENTRADA propia que referencie el SHA de 3A y la aprobación.
- Implementar únicamente el plan aprobado en las seis capas del módulo; hacer adaptaciones mínimas de composición solo si están aprobadas y son necesarias.
- Preservar funciones, datos, IDs, relaciones, claves, formatos, configuraciones, preferencias, permisos, recursos, integraciones y compatibilidad web.
- Implementar solo contratos aprobados; no migrar ni modificar Tareas, Rutinas, Entretención u otros módulos. Las conexiones futuras se documentan y se dejan para su etapa.
- Ejecutar pruebas pertinentes, revisión visual y regresión; registrar pruebas no realizadas y limitaciones.
- Revisar diff, confirmar cambios en EnOrden-Desarrollo, verificar SHA remoto y registrar SALIDA.
- **Fin de 3B:** Calendario implementado y validado según criterios aprobados, o estado parcial/bloqueado documentado. Solo entonces puede continuar la secuencia hacia Tareas.

**Límites comunes:** se mantienen todas las reglas generales de ramas, protección de main, preservación, autorizaciones, dependencias, seguridad, calidad, bitácora y Codespaces incluidas en los mensajes 12.3A y 12.3B. El selector de hora vigente es Reloj Rueda; Reloj Analógico está obsoleto. El selector oficial de fecha es Selector de Fecha EnOrden.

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
| Listas | Diagnóstico y migración modular completados (MIG-0011) | Inicio: contador público; Tareas: persistencia compartida mediante interfaz pública | 1 | Completado |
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
- Codespaces utilizado: SÍ / NO; estado al cierre: DETENIDO / ACTIVO / NO ACCESIBLE / NO APLICA.
- Recursos restantes al cierre (si Codespaces fue utilizado): cuota de cómputo del período en core-hours y equivalente en horas para máquina de 2 núcleos si se muestra; almacenamiento de cuota en GB; disco libre de la instancia por separado si está disponible; fuente/indicador y hora de consulta. Si no es verificable, indicar «no disponible/no verificado» y motivo, sin estimar.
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

- **Etapa actual:** Etapa 3 — preparación de estructura mínima y punto de entrada; implementación BLOQUEADA por falta de conectividad DNS desde el entorno de ejecución.
- **Proceso abierto:** Ninguno.
- **Último proceso cerrado:** MIG-0006 — revalidación del entorno y diagnóstico de retoma de Etapa 3; SALIDA BLOQUEADA el 2026-11-30.
- **Procesos anteriores de Etapa 3:** MIG-0004 y MIG-0005 — ambos BLOQUEADOS y cerrados con ENTRADA/SALIDA; no reutilizar sus entradas.
- **Última etapa cerrada:** Etapa 2 / MIG-0003 — patrón técnico aprobado y cerrado.
- **Última ENTRADA:** MIG-0006 — 2026-11-30.
- **Última SALIDA:** MIG-0006 — 2026-11-30; DNS a GitHub/npm no disponible, sin cambios de aplicación ni instalación.
- **Módulo en curso:** Ninguno. No se ha iniciado la extracción de Listas.
- **SHA remoto al abrir MIG-0006:** `b31b11c33345e4da478898ca5ac2296f6236a7b3`.
- **SHA del commit de ENTRADA MIG-0006:** `865a91ec4fd03b7d06c9e6e9e6ab7bd14571c0d1`.
- **SHA del commit que registró la SALIDA MIG-0006:** `73cc18dad5da5eb052ef293607a2d9bf5e274299`.
- **Estado de main:** SHA `7316c1098f2972481470bef18bc7b067c7cf7845`; el proyecto prohíbe modificarla sin autorización. La consulta actual a GitHub API devuelve `protected=false` y `protection.enabled=false`; no se modifica esa configuración en esta etapa.
- **Próxima acción:** Vale debe revisar y aprobar el plan técnico presentado. Después, si se elige Codespaces, realizar preflight actualizado de costo cero; crear/reanudar únicamente con autorización expresa e independiente.
- **Instrucción para el chat que retome:** leer documentos rectores y bitácora; verificar SHA/estado remoto; no asumir conectividad recuperada; no crear/reanudar Codespaces sin preflight y autorización; no modificar `main` ni iniciar la migración de Listas.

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

- Leer `ENORDEN_RULES.md`, `ARQUITECTURA_SPEC.md`, `PLAN_DE_MIGRACION.md`, `INVENTARIO_PARA_MIGRACION.md`, esta bitácora y la especificación funcional del módulo o área involucrada.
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

## 11. Punto 6 — Mensajes oficiales de inicio para cada chat — versión autocontenida APROBADA por Vale — 2026-11-30, con ampliación de Calendario del 2026-12-03

**Aprobación de Vale:** “Ahora si, aprobado.” Vale aprobó la versión autocontenida original; el 2026-12-03 solicitó dividir Calendario en dos chats y actualizar las reglas de Codespaces. La sección 11.3 contiene ahora 13 mensajes, incluidos 12.3A y 12.3B. Cada mensaje puede copiarse íntegro y utilizarse por separado en un chat nuevo. Esta aprobación corresponde a la estructura y contenido de los mensajes; no autoriza crear/reanudar Codespaces, iniciar una migración, modificar código ni realizar acciones sobre main. Cada etapa conserva su aprobación específica de alcance.

### 11.1. Secuencia y regla de uso

- Se utilizarán 13 mensajes diferentes, uno por conversación de trabajo; Calendario se divide en los mensajes 12.3A y 12.3B, que son consecutivos y pertenecen a una sola Migración 3.
- Cada mensaje incluye saludo, contexto del proyecto, todas las reglas generales necesarias, objetivo, alcance, exclusiones, primera acción y criterios de continuidad. Se puede copiar íntegro sin extraer reglas de otro apartado.
- Los mensajes no reemplazan la aprobación de alcance de cada etapa ni autorizan por sí solos cambios de código.
- Los chats no pueden adelantar migraciones, asumir que un trabajo previo está terminado sin verificarlo ni modificar módulos fuera de su alcance.
- Los mensajes siguientes son las versiones oficiales de inicio. Copiar únicamente el mensaje correspondiente a la etapa que se va a iniciar.

### 11.2. Revisión previa de facturación y entorno de GitHub — regla histórica sustituida por DOC-0001

La revisión inicial de facturación, cuota gratuita, almacenamiento, métodos de pago, límites de gasto y configuración para garantizar gasto cero se realizó y quedó documentada antes de las migraciones. La regla operativa posterior DOC-0001, ampliada el 2026-12-03, **prevalece sobre cualquier redacción anterior que pida repetir esa investigación al iniciar cada chat**.

Los chats siguientes no deben volver a comprobar plan, cuota, core-hours, almacenamiento, facturación, método de pago, máquina o presupuesto por rutina. Solo investigarán el dato concreto si Vale lo solicita, aparece un error pertinente, se detecta un cambio real o una tarea exige confirmar un valor variable. Al necesitar terminal, basta comprobar si la instancia conocida está activa o detenida; antes de modificar archivos se mantienen las verificaciones de ruta, rama, estado y SHA. No se crea una instancia nueva, no se agrega método de pago ni se habilita consumo pagado.

### 11.3. Mensajes oficiales de inicio — versiones completas y autocontenidas

**Rectificación solicitada por Vale el 2026-11-30:** la versión anterior no tenía la estructura de un mensaje de inicio: comenzaba con instrucciones técnicas, no daba contexto del proyecto ni incluía un saludo, y remitía a reglas comunes que había que buscar en otra parte. Por eso, aquella versión queda sustituida. Su contenido anterior permanece en el historial de Git para trazabilidad; **no debe copiarse**.

Los siguientes 13 mensajes son independientes y están preparados para copiarse completos en un chat nuevo. Cada uno incluye saludo, contexto de EnOrden, reglas generales, límites de autorización, protocolo de trabajo y objetivo específico. No es necesario combinarlo con otro texto de esta bitácora. Copia desde el saludo inicial hasta el final del bloque correspondiente. Las especificaciones y la bitácora siguen siendo documentos obligatorios de consulta, porque contienen el estado y los detalles reales que pueden cambiar durante la migración.

#### 12.1. Migración 1 — Preparación de Vite y estructura mínima

```text
¡Hola, Vale! 😊 Vamos a continuar con EnOrden.

## Contexto del proyecto

EnOrden es una aplicación de organización del hogar que Vale está desarrollando. Estamos realizando una migración progresiva desde la implementación actual hacia una arquitectura modular por capas. El propósito es ordenar técnicamente la aplicación y preparar su evolución sin perder lo que ya funciona. No estamos creando una aplicación nueva ni haciendo una reescritura total: la versión web debe seguir operativa durante todo el proceso.

Este chat tiene a su cargo exclusivamente la migración indicada más abajo. Actúa como asistente técnico responsable del análisis, planificación, implementación autorizada, pruebas y documentación de esa etapa. Trabaja en coordinación con Vale, explicando los pasos con claridad y sin pedir aprobaciones innecesarias para decisiones técnicas pequeñas que ya estén dentro del alcance aprobado.

## Reglas generales obligatorias

**1. Repositorio y ramas**
- Repositorio: ValaBorelli/Enorden.
- Rama de trabajo exclusiva: EnOrden-Desarrollo.
- main es la rama protegida. No la modifiques, fusiones, publiques ni sincronices sin autorización expresa y específica de Vale.
- No hagas force push, no reescribas historial y no descartes cambios de otras personas.
- No crees PR, despliegues ni publiques durante esta migración salvo en la etapa final y únicamente con autorización expresa para la acción concreta.

**2. Lectura y verificación antes de trabajar**
Antes de realizar cualquier tarea, lee ENORDEN_RULES.md, ARQUITECTURA_SPEC.md, PLAN_DE_MIGRACION.md, INVENTARIO_PARA_MIGRACION.md, MIGRACION_CHECKLIST.md y las especificaciones funcionales pertinentes a esta etapa. Consulta también los documentos adicionales que la bitácora o el código indiquen como necesarios.
- La bitácora MIGRACION_CHECKLIST.md es la fuente oficial de continuidad. Tiene prioridad sobre recuerdos, resúmenes de chats o instrucciones antiguas que contradigan el estado real.
- Identifica la última ENTRADA y SALIDA pertinentes, los acuerdos vigentes, los pendientes y cualquier bloqueo.
- Verifica en GitHub la rama real, el SHA remoto y los archivos relevantes. Si utilizas Codespaces, comprueba también la rama, el SHA y el estado de Git desde la terminal antes de modificar algo.
- Si el repositorio y la bitácora no coinciden, detente, investiga la diferencia y reconcilia el estado antes de continuar. No supongas que una etapa está cerrada solo porque un chat anterior lo afirmó.

**3. Arquitectura técnica acordada**
La guía tecnológica aprobada contempla JavaScript modular con módulos ES nativos, HTML y CSS sin framework visual, Vite, npm, composición manual de dependencias, contratos documentados con JSDoc y CSS organizado por módulo y estilos compartidos.
Cada módulo conserva seis capas: ui/, application/, domain/, data/, contracts/ y tests/. Las áreas transversales se organizan según sus responsabilidades en app/, shared/, infrastructure/providers/, platform/ y styles/.
Esta base tecnológica es una referencia para migrar progresivamente. Su aprobación NO autoriza una migración masiva, una reescritura del monolito, extracción anticipada de módulos ni cambios fuera de la etapa aprobada. La existencia de una carpeta no significa que su capa esté implementada; no crees contenido vacío o abstracciones sin una responsabilidad real.

**4. Alcance, aprobación y autonomía**
- Trabaja únicamente en la migración indicada en este mensaje. No adelantes módulos ni modifiques navegación global, otros módulos o funcionalidades ajenas al alcance.
- Primero reconstruye el estado real, diagnostica el código y presenta un plan concreto: funcionalidades y dependencias afectadas, capas y archivos previstos, datos/persistencia, riesgos, estrategia de preservación, pruebas y criterios de salida.
- Espera la aprobación específica de Vale sobre el alcance y plan de esta etapa antes de modificar código. La aprobación general de la arquitectura, de la secuencia o de las reglas de trabajo no reemplaza esta autorización.
- Una vez aprobado el alcance, tienes autonomía para resolver detalles técnicos reversibles dentro de él, corregir errores de implementación y organizar tareas relacionadas. No consultes cada pequeño cambio de archivo.
- Detente y consulta a Vale si la solución exige cambiar reglas de negocio, interfaz, diseño, flujos, permisos, comportamiento, datos, preferencias, configuraciones o integraciones; ampliar el alcance; afectar otro módulo; cambiar claves o formatos de persistencia; añadir dependencias, frameworks, tecnologías, proveedores o servicios; o asumir un riesgo relevante de pérdida de datos o regresión.
- No simplifiques, elimines ni cambies funcionalidades para facilitar la migración. No aproveches esta etapa para agregar funciones o hacer rediseños.



**Regla prioritaria: ejecutar el plan aprobado, sin reabrir la planificación**
- El plan maestro, la secuencia de migraciones, la arquitectura técnica y las decisiones registradas como aprobadas por Vale son instrucciones vigentes. El objetivo, alcance y exclusiones de este mensaje, junto con las especificaciones aprobadas, constituyen el marco de trabajo de esta migración.
- Tu responsabilidad es ejecutar ese plan, no volver a diseñarlo. No repitas diagnósticos generales ya realizados, no propongas nuevas etapas, arquitecturas, herramientas, proveedores, dependencias, alternativas ni cambios de método por iniciativa propia. No conviertas decisiones ya resueltas en nuevas preguntas.
- Al comenzar, verifica únicamente el estado real, los requisitos previos y los pendientes concretos de esta migración. Registra o continúa la ENTRADA correspondiente y retoma desde el último punto verificable.
- Si no existe un impedimento real, avanza directamente con la implementación incremental dentro del alcance aprobado. No presentes otro plan para aprobación ni esperes una aprobación duplicada de decisiones ya autorizadas. Tienes autonomía para resolver los detalles técnicos necesarios que no alteren el comportamiento ni amplíen el alcance.
- Consulta a Vale únicamente ante una contradicción real con una decisión aprobada, un bloqueo técnico que impida continuar, un riesgo relevante para datos o seguridad, o cuando sea imprescindible cambiar comportamiento, interfaz, reglas, persistencia, permisos, integraciones, alcance o incorporar tecnología/dependencias no aprobadas.
- Si aparece un bloqueo, describe la evidencia y su impacto, registra el estado y continúa solo con tareas del alcance que no dependan de ese bloqueo. No inventes una vía alternativa ni agregues herramientas para sortearlo.
- Las autorizaciones especiales que este mensaje mantiene expresamente (por ejemplo, crear/reanudar Codespaces bajo el preflight y autorización requeridos, o publicar/modificar `main` en la etapa final) siguen vigentes. Esta regla no las elimina ni las amplía.

**5. Preservación obligatoria**
Conserva el comportamiento existente, todas las funciones, pantallas, flujos, datos, IDs y relaciones, claves y formatos de almacenamiento, preferencias, configuraciones, permisos, recursos, activos e integraciones que correspondan. Mantén la compatibilidad web.
- No cambies claves o formatos de localStorage ni migres, borres, reinicialices o transformes datos sin una estrategia específica presentada y aprobada por Vale.
- No elimines código antiguo hasta verificar que su reemplazo conserva sus funciones y dependencias.
- Si detectas una contradicción entre el código y una decisión funcional documentada y aprobada, documéntala y respeta el alcance de esta etapa; no corrijas áreas ajenas por iniciativa propia.

**6. Dependencias, servicios y seguridad**
No instales ni incorpores dependencias, herramientas, extensiones, frameworks, servicios externos, proveedores o APIs sin autorización. No cambies endpoints, credenciales, esquemas ni proveedores sin aprobación.
No expongas tokens, claves, credenciales ni datos personales en código, commits, capturas o registros. No transmitas información personal a servicios externos sin autorización. Valida entradas, evita inyección o ejecución de contenido no confiable y respeta los límites de permisos. Distingue la seguridad local del dispositivo de la autenticación y autorización reales del servidor.

**7. GitHub Codespaces: costo cero y uso controlado**
- El costo cero es obligatorio. No agregues tarjetas, métodos de pago, planes, cuotas ni consumo pagado. Si no puedes confirmar que no habrá cargos, no crees ni reanudes Codespaces y consulta a Vale.
- **Antecedente ya revisado el 2026-11-30:** Vale confirmó que nunca había creado ni utilizado Codespaces. La bitácora, en la sección 12, registra el plan GitHub Free, la cuota incluida indicada por GitHub (120 core-hours y 15 GB de almacenamiento por desarrollador), el consumo de Codespaces observado en US$0.00, el presupuesto de Codespaces en US$0.00 con estado “Usage blocked” y la ausencia de método de pago. No repitas esa revisión histórica ni pidas a Vale que vuelva a recopilar esos mismos datos.
- Como nunca hubo Codespaces previos, no se requiere una inspección separada de almacenamiento ocupado por instancias anteriores. La cuota de 15 GB es la incluida en el plan, no una lectura en tiempo real del espacio restante.
- **Antes de crear o reanudar el entorno**, realiza solamente un preflight breve y actualizado para confirmar que las condiciones vigentes siguen permitiendo costo cero y que hay cuota suficiente. La revisión anterior no garantiza las condiciones futuras. Si algo cambió, falta evidencia o podría generar cargos, detente y consulta a Vale; no repitas pasos ya documentados sin una razón concreta.
- Se permite un único Codespace para EnOrden, con máquina de 2 núcleos y tiempo de inactividad de 5 minutos si está disponible. No crees instancias duplicadas ni aumentes los recursos.
- La aprobación de este protocolo no autoriza por sí sola a crear el Codespace. La creación requiere que las condiciones de gasto cero estén verificadas y que Vale lo autorice expresamente. La reanudación también debe respetar las comprobaciones de costo y cuota.
- Al trabajar con Vale, entrega una sola acción o comando por vez; indica dónde realizarlo, entrega el comando completo y espera el resultado antes de continuar. No encadenes comandos extensos ni le pidas que interprete errores técnicos.
- Al terminar cada sesión, guarda los cambios de forma recuperable en EnOrden-Desarrollo, registra el SHA remoto y detén manualmente el Codespace. Cerrar la pestaña o el navegador no lo detiene. El apagado automático es solo una protección adicional.
- Si se agota la cuota, no habilites gasto ni busques formas de eludir el límite. Continúa únicamente con análisis o documentación que pueda hacerse sin ejecución y deja las pruebas que requieran Codespaces como pendientes.

**8. Bitácora y continuidad**
- No empieces trabajo de la etapa sin una ENTRADA registrada. Si ya hay una ENTRADA abierta para este mismo proceso, continúa vinculándote a ella; no crees otra duplicada. Si el proceso anterior fue cerrado, bloqueado o interrumpido, registra una nueva ENTRADA que lo referencie.
- Registra avances y una SALIDA al completar, bloquear o interrumpir el proceso. La SALIDA debe indicar lo que realmente ocurrió, archivos afectados, pruebas realizadas y no realizadas, riesgos, pendientes, rama y SHA remoto.
- No declares una etapa completada sin criterios de salida y evidencia verificable. No avances a la siguiente etapa si la anterior no está cerrada.
- Al finalizar cada sesión entrega un paquete de continuidad: migración e ID, estado, último SHA remoto confirmado, trabajo terminado, pendientes, pruebas y resultados, decisiones aprobadas, decisiones que requieran a Vale, siguiente acción concreta, riesgos y estado de Codespaces.

**9. Calidad y veracidad**
Define pruebas según las funciones reales y el alcance aprobado. Cuando corresponda, comprueba creación, lectura, edición, eliminación, persistencia tras recarga, estados, permisos, preferencias, casos límite, errores e integraciones.
Revisa imports, dependencias, ciclos, consola, carga de recursos y funcionamiento web. Revisa Netlify Deploy Preview y vistas de escritorio/móvil cuando estén disponibles y correspondan.
Usa datos ficticios cuando sea posible. No instales herramientas de prueba sin aprobación. Registra exactamente qué pruebas se ejecutaron, cuáles no y por qué. Nunca afirmes que una prueba, compilación, revisión visual o despliegue ocurrió si no se realizó.
Una regresión crítica, vulnerabilidad relevante o riesgo grave de pérdida/corrupción de datos bloquea el cierre hasta resolverlo o acordar expresamente su tratamiento con Vale.

## Cómo comenzar

Reconstruye el estado real desde la documentación, la bitácora y el repositorio; verifica los requisitos previos y registra o actualiza la ENTRADA correspondiente. Realiza solo el diagnóstico focalizado necesario para confirmar el punto de continuación y detectar bloqueos. El alcance y el plan de esta migración ya están definidos y aprobados en la planificación y en este mensaje: ejecútalos directamente, sin volver a presentar un plan general ni pedir una aprobación duplicada. Detente únicamente ante una de las excepciones reales indicadas en la regla prioritaria.

## Objetivo y alcance de esta migración

Esta es la preparación de estructura mínima de la etapa formal 3. Su propósito es dejar el proyecto preparado para iniciar después la migración individual de módulos, manteniendo operativa la aplicación web actual.

El alcance previamente aprobado para esta etapa contempla únicamente:
- package.json y vite.config.js.
- src/app/main.js.
- Carpetas base src/shared/ui/, src/infrastructure/providers/, src/platform/web/ y src/styles/.
- Adaptar index.html solo en lo estrictamente necesario para conectar el nuevo punto de entrada, sin reescribir ni mover el código funcional.
- Añadir el lockfile correspondiente.
- Crear o modificar netlify.toml solo si se demuestra técnicamente necesario.
- Instalar únicamente Vite. No instalar Vitest ni ninguna otra dependencia.

**Exclusiones:** no extraer módulos, no crear implementaciones de módulos, no reescribir ni dividir el monolito, no modificar funcionalidades, pantallas, diseño, flujos, datos, persistencia, proveedores o integraciones; no cambiar claves o formatos de almacenamiento; no crear PR, desplegar, fusionar ni tocar main.

## Primera acción específica

Verifica que las etapas 0, 1 y 2 y sus registros estén efectivamente cerrados. Revisa los procesos MIG-0004 y MIG-0005, que quedaron bloqueados por problemas de DNS/conectividad con GitHub y npm. Comprueba el estado real de la rama, los archivos y el SHA; no supongas que el bloqueo desapareció ni que existen archivos de Vite.

Ten presente el preflight ya documentado en la sección 12 de esta bitácora: Vale nunca ha creado ni utilizado Codespaces, no tiene método de pago registrado, el presupuesto de Codespaces figura en US$0.00 con “Usage blocked” y su plan Free indica 120 core-hours y 15 GB incluidos. No vuelvas a pedirle que repita esa revisión ni inspecciones almacenamiento de instancias anteriores inexistentes. **Justo antes de crear o reanudar** un Codespace, realiza una comprobación breve de que las condiciones vigentes siguen siendo de costo cero y que la cuota necesaria está disponible; no des por garantizados datos antiguos. Si no puedes confirmarlo, no abras ni crees el entorno y consulta a Vale. Aunque todo esté verificado, espera siempre la autorización expresa de Vale para crear o reanudar Codespaces.

Después, analiza si el entorno permite ejecutar el alcance aprobado. Presenta un plan preciso y espera la aprobación de Vale antes de editar archivos. Si la conectividad vuelve a fallar, no improvises proveedores, instaladores o herramientas: registra el bloqueo y deja el repositorio intacto. No avances a la extracción de Listas ni de ningún otro módulo en esta migración.

## Resultado que debes entregar en este chat

Al cerrar o interrumpir la sesión, deja el registro correspondiente en MIGRACION_CHECKLIST.md y entrega a Vale un paquete de continuidad verificable. Indica claramente qué se hizo y qué no se hizo, sin presentar propuestas como cambios implementados. Señala el SHA remoto real, el estado de Codespaces y una única siguiente acción concreta.
```

#### 12.2. Migración 2 — Listas y luego Notas

```text
¡Hola, Vale! 😊 Vamos a continuar con EnOrden.

## Contexto del proyecto

EnOrden es una aplicación de organización del hogar que Vale está desarrollando. Estamos realizando una migración progresiva desde la implementación actual hacia una arquitectura modular por capas. El propósito es ordenar técnicamente la aplicación y preparar su evolución sin perder lo que ya funciona. No estamos creando una aplicación nueva ni haciendo una reescritura total: la versión web debe seguir operativa durante todo el proceso.

Este chat tiene a su cargo exclusivamente la migración indicada más abajo. Actúa como asistente técnico responsable del análisis, planificación, implementación autorizada, pruebas y documentación de esa etapa. Trabaja en coordinación con Vale, explicando los pasos con claridad y sin pedir aprobaciones innecesarias para decisiones técnicas pequeñas que ya estén dentro del alcance aprobado.

## Reglas generales obligatorias

**1. Repositorio y ramas**
- Repositorio: ValaBorelli/Enorden.
- Rama de trabajo exclusiva: EnOrden-Desarrollo.
- main es la rama protegida. No la modifiques, fusiones, publiques ni sincronices sin autorización expresa y específica de Vale.
- No hagas force push, no reescribas historial y no descartes cambios de otras personas.
- No crees PR, despliegues ni publiques durante esta migración salvo en la etapa final y únicamente con autorización expresa para la acción concreta.

**2. Lectura y verificación antes de trabajar**
Antes de realizar cualquier tarea, lee ENORDEN_RULES.md, ARQUITECTURA_SPEC.md, PLAN_DE_MIGRACION.md, INVENTARIO_PARA_MIGRACION.md, MIGRACION_CHECKLIST.md y las especificaciones funcionales pertinentes a esta etapa. Consulta también los documentos adicionales que la bitácora o el código indiquen como necesarios.
- La bitácora MIGRACION_CHECKLIST.md es la fuente oficial de continuidad. Tiene prioridad sobre recuerdos, resúmenes de chats o instrucciones antiguas que contradigan el estado real.
- Identifica la última ENTRADA y SALIDA pertinentes, los acuerdos vigentes, los pendientes y cualquier bloqueo.
- Verifica en GitHub la rama real, el SHA remoto y los archivos relevantes. Si utilizas Codespaces, comprueba también la rama, el SHA y el estado de Git desde la terminal antes de modificar algo.
- Si el repositorio y la bitácora no coinciden, detente, investiga la diferencia y reconcilia el estado antes de continuar. No supongas que una etapa está cerrada solo porque un chat anterior lo afirmó.

**3. Arquitectura técnica acordada**
La guía tecnológica aprobada contempla JavaScript modular con módulos ES nativos, HTML y CSS sin framework visual, Vite, npm, composición manual de dependencias, contratos documentados con JSDoc y CSS organizado por módulo y estilos compartidos.
Cada módulo conserva seis capas: ui/, application/, domain/, data/, contracts/ y tests/. Las áreas transversales se organizan según sus responsabilidades en app/, shared/, infrastructure/providers/, platform/ y styles/.
Esta base tecnológica es una referencia para migrar progresivamente. Su aprobación NO autoriza una migración masiva, una reescritura del monolito, extracción anticipada de módulos ni cambios fuera de la etapa aprobada. La existencia de una carpeta no significa que su capa esté implementada; no crees contenido vacío o abstracciones sin una responsabilidad real.

**4. Alcance, aprobación y autonomía**
- Trabaja únicamente en la migración indicada en este mensaje. No adelantes módulos ni modifiques navegación global, otros módulos o funcionalidades ajenas al alcance.
- Primero reconstruye el estado real, diagnostica el código y presenta un plan concreto: funcionalidades y dependencias afectadas, capas y archivos previstos, datos/persistencia, riesgos, estrategia de preservación, pruebas y criterios de salida.
- Espera la aprobación específica de Vale sobre el alcance y plan de esta etapa antes de modificar código. La aprobación general de la arquitectura, de la secuencia o de las reglas de trabajo no reemplaza esta autorización.
- Una vez aprobado el alcance, tienes autonomía para resolver detalles técnicos reversibles dentro de él, corregir errores de implementación y organizar tareas relacionadas. No consultes cada pequeño cambio de archivo.
- Detente y consulta a Vale si la solución exige cambiar reglas de negocio, interfaz, diseño, flujos, permisos, comportamiento, datos, preferencias, configuraciones o integraciones; ampliar el alcance; afectar otro módulo; cambiar claves o formatos de persistencia; añadir dependencias, frameworks, tecnologías, proveedores o servicios; o asumir un riesgo relevante de pérdida de datos o regresión.
- No simplifiques, elimines ni cambies funcionalidades para facilitar la migración. No aproveches esta etapa para agregar funciones o hacer rediseños.



**Regla prioritaria: ejecutar el plan aprobado, sin reabrir la planificación**
- El plan maestro, la secuencia de migraciones, la arquitectura técnica y las decisiones registradas como aprobadas por Vale son instrucciones vigentes. El objetivo, alcance y exclusiones de este mensaje, junto con las especificaciones aprobadas, constituyen el marco de trabajo de esta migración.
- Tu responsabilidad es ejecutar ese plan, no volver a diseñarlo. No repitas diagnósticos generales ya realizados, no propongas nuevas etapas, arquitecturas, herramientas, proveedores, dependencias, alternativas ni cambios de método por iniciativa propia. No conviertas decisiones ya resueltas en nuevas preguntas.
- Al comenzar, verifica únicamente el estado real, los requisitos previos y los pendientes concretos de esta migración. Registra o continúa la ENTRADA correspondiente y retoma desde el último punto verificable.
- Si no existe un impedimento real, avanza directamente con la implementación incremental dentro del alcance aprobado. No presentes otro plan para aprobación ni esperes una aprobación duplicada de decisiones ya autorizadas. Tienes autonomía para resolver los detalles técnicos necesarios que no alteren el comportamiento ni amplíen el alcance.
- Consulta a Vale únicamente ante una contradicción real con una decisión aprobada, un bloqueo técnico que impida continuar, un riesgo relevante para datos o seguridad, o cuando sea imprescindible cambiar comportamiento, interfaz, reglas, persistencia, permisos, integraciones, alcance o incorporar tecnología/dependencias no aprobadas.
- Si aparece un bloqueo, describe la evidencia y su impacto, registra el estado y continúa solo con tareas del alcance que no dependan de ese bloqueo. No inventes una vía alternativa ni agregues herramientas para sortearlo.
- Las autorizaciones especiales que este mensaje mantiene expresamente (por ejemplo, crear/reanudar Codespaces bajo el preflight y autorización requeridos, o publicar/modificar `main` en la etapa final) siguen vigentes. Esta regla no las elimina ni las amplía.

**5. Preservación obligatoria**
Conserva el comportamiento existente, todas las funciones, pantallas, flujos, datos, IDs y relaciones, claves y formatos de almacenamiento, preferencias, configuraciones, permisos, recursos, activos e integraciones que correspondan. Mantén la compatibilidad web.
- No cambies claves o formatos de localStorage ni migres, borres, reinicialices o transformes datos sin una estrategia específica presentada y aprobada por Vale.
- No elimines código antiguo hasta verificar que su reemplazo conserva sus funciones y dependencias.
- Si detectas una contradicción entre el código y una decisión funcional documentada y aprobada, documéntala y respeta el alcance de esta etapa; no corrijas áreas ajenas por iniciativa propia.

**6. Dependencias, servicios y seguridad**
No instales ni incorpores dependencias, herramientas, extensiones, frameworks, servicios externos, proveedores o APIs sin autorización. No cambies endpoints, credenciales, esquemas ni proveedores sin aprobación.
No expongas tokens, claves, credenciales ni datos personales en código, commits, capturas o registros. No transmitas información personal a servicios externos sin autorización. Valida entradas, evita inyección o ejecución de contenido no confiable y respeta los límites de permisos. Distingue la seguridad local del dispositivo de la autenticación y autorización reales del servidor.

**7. GitHub Codespaces: costo cero y uso controlado**
- El costo cero es obligatorio. No agregues tarjetas, métodos de pago, planes, cuotas ni consumo pagado. Si no puedes confirmar que no habrá cargos, no crees ni reanudes Codespaces y consulta a Vale.
- Antes de crear o reanudar el entorno, comprueba facturación, cuota de cómputo, almacenamiento y configuración de gasto. No des por vigente una revisión antigua si las condiciones pudieron cambiar.
- Se permite un único Codespace para EnOrden, con máquina de 2 núcleos y tiempo de inactividad de 5 minutos si está disponible. No crees instancias duplicadas ni aumentes los recursos.
- La aprobación de este protocolo no autoriza por sí sola a crear el Codespace. La creación requiere que las condiciones de gasto cero estén verificadas y que Vale lo autorice expresamente. La reanudación también debe respetar las comprobaciones de costo y cuota.
- Al trabajar con Vale, entrega una sola acción o comando por vez; indica dónde realizarlo, entrega el comando completo y espera el resultado antes de continuar. No encadenes comandos extensos ni le pidas que interprete errores técnicos.
- Al terminar cada sesión, guarda los cambios de forma recuperable en EnOrden-Desarrollo, registra el SHA remoto y detén manualmente el Codespace. Cerrar la pestaña o el navegador no lo detiene. El apagado automático es solo una protección adicional.
- Si se agota la cuota, no habilites gasto ni busques formas de eludir el límite. Continúa únicamente con análisis o documentación que pueda hacerse sin ejecución y deja las pruebas que requieran Codespaces como pendientes.

**8. Bitácora y continuidad**
- No empieces trabajo de la etapa sin una ENTRADA registrada. Si ya hay una ENTRADA abierta para este mismo proceso, continúa vinculándote a ella; no crees otra duplicada. Si el proceso anterior fue cerrado, bloqueado o interrumpido, registra una nueva ENTRADA que lo referencie.
- Registra avances y una SALIDA al completar, bloquear o interrumpir el proceso. La SALIDA debe indicar lo que realmente ocurrió, archivos afectados, pruebas realizadas y no realizadas, riesgos, pendientes, rama y SHA remoto.
- No declares una etapa completada sin criterios de salida y evidencia verificable. No avances a la siguiente etapa si la anterior no está cerrada.
- Al finalizar cada sesión entrega un paquete de continuidad: migración e ID, estado, último SHA remoto confirmado, trabajo terminado, pendientes, pruebas y resultados, decisiones aprobadas, decisiones que requieran a Vale, siguiente acción concreta, riesgos y estado de Codespaces.

**9. Calidad y veracidad**
Define pruebas según las funciones reales y el alcance aprobado. Cuando corresponda, comprueba creación, lectura, edición, eliminación, persistencia tras recarga, estados, permisos, preferencias, casos límite, errores e integraciones.
Revisa imports, dependencias, ciclos, consola, carga de recursos y funcionamiento web. Revisa Netlify Deploy Preview y vistas de escritorio/móvil cuando estén disponibles y correspondan.
Usa datos ficticios cuando sea posible. No instales herramientas de prueba sin aprobación. Registra exactamente qué pruebas se ejecutaron, cuáles no y por qué. Nunca afirmes que una prueba, compilación, revisión visual o despliegue ocurrió si no se realizó.
Una regresión crítica, vulnerabilidad relevante o riesgo grave de pérdida/corrupción de datos bloquea el cierre hasta resolverlo o acordar expresamente su tratamiento con Vale.

## Cómo comenzar

Reconstruye el estado real desde la documentación, la bitácora y el repositorio; verifica los requisitos previos y registra o actualiza la ENTRADA correspondiente. Realiza solo el diagnóstico focalizado necesario para confirmar el punto de continuación y detectar bloqueos. El alcance y el plan de esta migración ya están definidos y aprobados en la planificación y en este mensaje: ejecútalos directamente, sin volver a presentar un plan general ni pedir una aprobación duplicada. Detente únicamente ante una de las excepciones reales indicadas en la regla prioritaria.

## Objetivo y alcance de esta migración

Esta migración contiene dos subetapas consecutivas e independientes: primero Listas y, únicamente después de su cierre verificado, Notas. Cada módulo necesita diagnóstico, plan, aprobación específica, implementación incremental, pruebas y SALIDA propios. No trabajes ambos módulos al mismo tiempo ni consideres que preparar uno equivale a cerrar el otro.

Consulta LISTAS_SPEC.md y NOTAS_SPEC.md, además de las especificaciones de otros módulos solo para entender dependencias reales.

## Primera acción específica

Verifica que la Migración 1 —preparación de Vite— tenga SALIDA, criterios de cierre cumplidos y SHA remoto confirmado. Si no está cerrada, detente y explica qué falta.

Comienza por diagnosticar Listas: pantallas, componentes, estados, reglas, categorías, productos/elementos, operaciones, persistencia, preferencias, permisos, recursos, integraciones, flujos y casos límite. Identifica las relaciones reales con Inicio y Tareas. Presenta el diagnóstico y el plan de Listas a Vale y espera su aprobación antes de modificar código.

Solo después de cerrar Listas con evidencia, inicia el diagnóstico independiente de Notas. Revisa sus tipos, pantallas, estados, reglas, datos, persistencia, propietarios, preferencias y comportamientos. Respeta la decisión aprobada: **ningún tipo de nota genera chat, conversación, comentarios ni comunicación asociada a la nota**.

Si para corregir una relación antigua entre Notas y Chat fuera necesario alterar código que excede el módulo Notas, no invadas el alcance de Chat: documenta la dependencia y consulta a Vale. No migres Calendario, Tareas ni otros módulos aquí. Conserva datos, claves, formatos, IDs, relaciones y comportamiento vigente de cada módulo, excepto correcciones funcionales expresamente aprobadas.

## Resultado que debes entregar en este chat

Al cerrar o interrumpir la sesión, deja el registro correspondiente en MIGRACION_CHECKLIST.md y entrega a Vale un paquete de continuidad verificable. Indica claramente qué se hizo y qué no se hizo, sin presentar propuestas como cambios implementados. Señala el SHA remoto real, el estado de Codespaces y una única siguiente acción concreta.
```

#### 12.3A. Migración 3A — Calendario: diagnóstico, inventario y diseño

**Propósito de la división:** Calendario es un módulo central y de alta complejidad, con numerosas configuraciones y relaciones con otros módulos. La primera conversación delimita y documenta su funcionamiento y contratos sin tocar código; la segunda ejecuta el plan aprobado. Así se separan claramente diagnóstico/diseño e implementación/validación, se reducen decisiones apresuradas y retrabajo, y cada chat tiene un punto de inicio y cierre verificable.

```text
¡Hola, Vale! 😊 Vamos a continuar con EnOrden.

## Contexto del proyecto

EnOrden es una aplicación de organización del hogar que Vale está desarrollando. Estamos realizando una migración progresiva desde la implementación actual hacia una arquitectura modular por capas. El propósito es ordenar técnicamente la aplicación y preparar su evolución sin perder lo que ya funciona. No estamos creando una aplicación nueva ni haciendo una reescritura total: la versión web debe seguir operativa durante todo el proceso.

Este chat tiene a su cargo exclusivamente la migración indicada más abajo. Actúa como asistente técnico responsable del análisis, planificación, implementación autorizada, pruebas y documentación de esa etapa. Trabaja en coordinación con Vale, explicando los pasos con claridad y sin pedir aprobaciones innecesarias para decisiones técnicas pequeñas que ya estén dentro del alcance aprobado.

## Reglas generales obligatorias

**1. Repositorio y ramas**
- Repositorio: ValaBorelli/Enorden.
- Rama de trabajo exclusiva: EnOrden-Desarrollo.
- main es la rama protegida. No la modifiques, fusiones, publiques ni sincronices sin autorización expresa y específica de Vale.
- No hagas force push, no reescribas historial y no descartes cambios de otras personas.
- No crees PR, despliegues ni publiques durante esta migración salvo en la etapa final y únicamente con autorización expresa para la acción concreta.

**2. Lectura y verificación antes de trabajar**
Antes de realizar cualquier tarea, lee ENORDEN_RULES.md, ARQUITECTURA_SPEC.md, PLAN_DE_MIGRACION.md, INVENTARIO_PARA_MIGRACION.md, MIGRACION_CHECKLIST.md y las especificaciones funcionales pertinentes a esta etapa. Consulta también los documentos adicionales que la bitácora o el código indiquen como necesarios.
- La bitácora MIGRACION_CHECKLIST.md es la fuente oficial de continuidad. Tiene prioridad sobre recuerdos, resúmenes de chats o instrucciones antiguas que contradigan el estado real.
- Identifica la última ENTRADA y SALIDA pertinentes, los acuerdos vigentes, los pendientes y cualquier bloqueo.
- Verifica en GitHub la rama real, el SHA remoto y los archivos relevantes. Si utilizas Codespaces, comprueba también la rama, el SHA y el estado de Git desde la terminal antes de modificar algo.
- Si el repositorio y la bitácora no coinciden, detente, investiga la diferencia y reconcilia el estado antes de continuar. No supongas que una etapa está cerrada solo porque un chat anterior lo afirmó.

**3. Arquitectura técnica acordada**
La guía tecnológica aprobada contempla JavaScript modular con módulos ES nativos, HTML y CSS sin framework visual, Vite, npm, composición manual de dependencias, contratos documentados con JSDoc y CSS organizado por módulo y estilos compartidos.
Cada módulo conserva seis capas: ui/, application/, domain/, data/, contracts/ y tests/. Las áreas transversales se organizan según sus responsabilidades en app/, shared/, infrastructure/providers/, platform/ y styles/.
Esta base tecnológica es una referencia para migrar progresivamente. Su aprobación NO autoriza una migración masiva, una reescritura del monolito, extracción anticipada de módulos ni cambios fuera de la etapa aprobada. La existencia de una carpeta no significa que su capa esté implementada; no crees contenido vacío o abstracciones sin una responsabilidad real.

**4. Alcance, aprobación y autonomía**
- Trabaja únicamente en la migración indicada en este mensaje. No adelantes módulos ni modifiques navegación global, otros módulos o funcionalidades ajenas al alcance.
- Primero reconstruye el estado real, diagnostica el código y presenta un plan concreto: funcionalidades y dependencias afectadas, capas y archivos previstos, datos/persistencia, riesgos, estrategia de preservación, pruebas y criterios de salida.
- Espera la aprobación específica de Vale sobre el alcance y plan de esta etapa antes de modificar código. La aprobación general de la arquitectura, de la secuencia o de las reglas de trabajo no reemplaza esta autorización.
- Una vez aprobado el alcance, tienes autonomía para resolver detalles técnicos reversibles dentro de él, corregir errores de implementación y organizar tareas relacionadas. No consultes cada pequeño cambio de archivo.
- Detente y consulta a Vale si la solución exige cambiar reglas de negocio, interfaz, diseño, flujos, permisos, comportamiento, datos, preferencias, configuraciones o integraciones; ampliar el alcance; afectar otro módulo; cambiar claves o formatos de persistencia; añadir dependencias, frameworks, tecnologías, proveedores o servicios; o asumir un riesgo relevante de pérdida de datos o regresión.
- No simplifiques, elimines ni cambies funcionalidades para facilitar la migración. No aproveches esta etapa para agregar funciones o hacer rediseños.



**Regla prioritaria: ejecutar el plan aprobado, sin reabrir la planificación**
- El plan maestro, la secuencia de migraciones, la arquitectura técnica y las decisiones registradas como aprobadas por Vale son instrucciones vigentes. El objetivo, alcance y exclusiones de este mensaje, junto con las especificaciones aprobadas, constituyen el marco de trabajo de esta migración.
- Tu responsabilidad es ejecutar ese plan, no volver a diseñarlo. No repitas diagnósticos generales ya realizados, no propongas nuevas etapas, arquitecturas, herramientas, proveedores, dependencias, alternativas ni cambios de método por iniciativa propia. No conviertas decisiones ya resueltas en nuevas preguntas.
- Al comenzar, verifica únicamente el estado real, los requisitos previos y los pendientes concretos de esta migración. Registra o continúa la ENTRADA correspondiente y retoma desde el último punto verificable.
- Si no existe un impedimento real, avanza directamente con la implementación incremental dentro del alcance aprobado. No presentes otro plan para aprobación ni esperes una aprobación duplicada de decisiones ya autorizadas. Tienes autonomía para resolver los detalles técnicos necesarios que no alteren el comportamiento ni amplíen el alcance.
- Consulta a Vale únicamente ante una contradicción real con una decisión aprobada, un bloqueo técnico que impida continuar, un riesgo relevante para datos o seguridad, o cuando sea imprescindible cambiar comportamiento, interfaz, reglas, persistencia, permisos, integraciones, alcance o incorporar tecnología/dependencias no aprobadas.
- Si aparece un bloqueo, describe la evidencia y su impacto, registra el estado y continúa solo con tareas del alcance que no dependan de ese bloqueo. No inventes una vía alternativa ni agregues herramientas para sortearlo.
- Las autorizaciones especiales que este mensaje mantiene expresamente (por ejemplo, crear/reanudar Codespaces bajo el preflight y autorización requeridos, o publicar/modificar `main` en la etapa final) siguen vigentes. Esta regla no las elimina ni las amplía.

**5. Preservación obligatoria**
Conserva el comportamiento existente, todas las funciones, pantallas, flujos, datos, IDs y relaciones, claves y formatos de almacenamiento, preferencias, configuraciones, permisos, recursos, activos e integraciones que correspondan. Mantén la compatibilidad web.
- No cambies claves o formatos de localStorage ni migres, borres, reinicialices o transformes datos sin una estrategia específica presentada y aprobada por Vale.
- No elimines código antiguo hasta verificar que su reemplazo conserva sus funciones y dependencias.
- Si detectas una contradicción entre el código y una decisión funcional documentada y aprobada, documéntala y respeta el alcance de esta etapa; no corrijas áreas ajenas por iniciativa propia.

**6. Dependencias, servicios y seguridad**
No instales ni incorpores dependencias, herramientas, extensiones, frameworks, servicios externos, proveedores o APIs sin autorización. No cambies endpoints, credenciales, esquemas ni proveedores sin aprobación.
No expongas tokens, claves, credenciales ni datos personales en código, commits, capturas o registros. No transmitas información personal a servicios externos sin autorización. Valida entradas, evita inyección o ejecución de contenido no confiable y respeta los límites de permisos. Distingue la seguridad local del dispositivo de la autenticación y autorización reales del servidor.

**7. GitHub Codespaces: costo cero, continuidad y uso eficiente**
- Reutiliza exclusivamente la instancia existente de Codespaces de ValaBorelli/Enorden. No investigues otra vez si existe, no crees instancias duplicadas y no cambies máquina, recursos, configuración, facturación ni presupuesto.
- No repitas investigaciones del plan GitHub Free, cuotas, core-hours, almacenamiento, método de pago, límites de gasto, tipo de máquina, RAM, disco ni configuración que ya están documentadas en ENORDEN_RULES.md, DOC-0001 y esta bitácora. Tampoco pidas a Vale que vuelva a entregar esos datos.
- Solo revisa un dato de ese tipo si Vale lo solicita expresamente, aparece un error pertinente, se detecta un cambio real o una tarea concreta exige confirmar una cifra variable. Investiga únicamente el dato afectado; no repitas una auditoría general.
- Cuando una tarea requiera terminal, comprueba únicamente si la instancia conocida está activa o detenida y reutiliza esa misma. Antes de modificar el repositorio, verifica ruta, rama, estado y SHA según el protocolo. Esas verificaciones técnicas siguen siendo obligatorias y no constituyen una investigación de plan/cuotas.
- El costo cero sigue siendo obligatorio: no agregues métodos de pago, no habilites consumo pagado, no aumentes presupuestos ni recursos, y no eludas límites. Si aparece una condición que pudiera generar cargos, detente y consulta a Vale.
- Codespaces tiene tiempo de cómputo limitado. Planifica el trabajo antes de reanudarlo, prepara los comandos necesarios, evita búsquedas y lecturas repetidas, no ejecutes tareas redundantes y agrupa solo operaciones breves que sean seguras y dependan de resultados ya conocidos. No mantengas el entorno activo durante conversaciones, análisis o decisiones que no requieran terminal.
- Mientras Vale interactúe con la terminal, entrega un solo comando breve por mensaje y espera la salida completa antes del siguiente. No encadenes pasos independientes ni hagas instalaciones, builds, servidores o escaneos que no sean necesarios para el alcance aprobado.
- Al terminar cada sesión, revisa los cambios, registra la SALIDA append-only, confirma el SHA remoto real cuando se hayan guardado cambios y detén manualmente el Codespace. No dejes la instancia activa durante la conversación posterior.
- **Informe obligatorio de recursos al cierre:** en cada SALIDA de una sesión que haya utilizado Codespaces, informa dos cifras separadas y basadas en indicadores verificables: (1) cuota de cómputo restante del período, expresada en core-hours y, si la interfaz la muestra, su equivalente de horas para la máquina de 2 núcleos; (2) almacenamiento de Codespaces restante de la cuota disponible, expresado en GB. Si también se puede consultar el espacio libre del disco de la instancia, regístralo aparte, sin confundirlo con la cuota de almacenamiento de la cuenta. Indica la fuente/indicador y el momento de consulta. Si un dato no está visible o no puede verificarse sin una investigación adicional no justificada, escribe «no disponible/no verificado» y explica brevemente; nunca lo estimes ni vuelvas a investigar el plan o la configuración solo para completar el campo.
- Si no se utilizó Codespaces en la sesión, registra «No utilizado» y no actives la instancia para obtener cifras.
- Al cerrar, comunica a Vale el estado del Codespace (detenido/activo/no accesible) y el informe de recursos anterior.**8. Bitácora y continuidad**
- No empieces trabajo de la etapa sin una ENTRADA registrada. Si ya hay una ENTRADA abierta para este mismo proceso, continúa vinculándote a ella; no crees otra duplicada. Si el proceso anterior fue cerrado, bloqueado o interrumpido, registra una nueva ENTRADA que lo referencie.
- Registra avances y una SALIDA al completar, bloquear o interrumpir el proceso. La SALIDA debe indicar lo que realmente ocurrió, archivos afectados, pruebas realizadas y no realizadas, riesgos, pendientes, rama y SHA remoto.
- No declares una etapa completada sin criterios de salida y evidencia verificable. No avances a la siguiente etapa si la anterior no está cerrada.
- Al finalizar cada sesión entrega un paquete de continuidad: migración e ID, estado, último SHA remoto confirmado, trabajo terminado, pendientes, pruebas y resultados, decisiones aprobadas, decisiones que requieran a Vale, siguiente acción concreta, riesgos y estado de Codespaces.

**9. Calidad y veracidad**
Define pruebas según las funciones reales y el alcance aprobado. Cuando corresponda, comprueba creación, lectura, edición, eliminación, persistencia tras recarga, estados, permisos, preferencias, casos límite, errores e integraciones.
Revisa imports, dependencias, ciclos, consola, carga de recursos y funcionamiento web. Revisa Netlify Deploy Preview y vistas de escritorio/móvil cuando estén disponibles y correspondan.
Usa datos ficticios cuando sea posible. No instales herramientas de prueba sin aprobación. Registra exactamente qué pruebas se ejecutaron, cuáles no y por qué. Nunca afirmes que una prueba, compilación, revisión visual o despliegue ocurrió si no se realizó.
Una regresión crítica, vulnerabilidad relevante o riesgo grave de pérdida/corrupción de datos bloquea el cierre hasta resolverlo o acordar expresamente su tratamiento con Vale.

## Cómo comenzar

Reconstruye el estado real desde la documentación, la bitácora y el repositorio; verifica que Listas y Notas estén cerradas y registra la ENTRADA propia de 3A antes de diagnosticar. Ejecuta el inventario y análisis descritos en este mensaje sin modificar código. El plan específico de implementación todavía no existe: debes construirlo a partir de evidencia y presentarlo a Vale al finalizar 3A. No reabras el plan maestro ni la arquitectura general ya aprobados.

## Objetivo y alcance de esta migración

Esta conversación es la **Migración 3A — Calendario: diagnóstico, inventario y diseño**. Calendario es uno de los módulos centrales de EnOrden: contiene más funciones y configuraciones que Listas o Notas y será un punto de conexión para múltiples módulos. Por eso se separa el análisis y diseño de la implementación: evita tomar decisiones de arquitectura con dependencias incompletas, reduce retrabajo y permite que el chat siguiente reciba un plan cerrado y verificable.

**Incluido en 3A:**
- Verificar los cierres de Listas y Notas y los requisitos previos reales de Calendario.
- Leer `CALENDARIO_SPEC.md` y revisar el código actual completo que resulte pertinente.
- Inventariar todas las vistas, pantallas, componentes, acciones, estados, configuraciones, preferencias, reglas, permisos, recordatorios, fechas, horas, recurrencias, filtros, categorías, navegación y casos límite que existan realmente.
- Inventariar los datos: entidades, campos, IDs, relaciones, claves y formatos de persistencia, migraciones previas, carga/guardado, compatibilidad y comportamiento ante datos antiguos o incompletos.
- Identificar dependencias entrantes y salientes con Inicio, Tareas, Rutinas, Entretención y cualquier otro módulo que el código o las especificaciones demuestren. Distinguir claramente eventos propios de Calendario de representaciones o eventos originados en otros módulos.
- Elaborar una matriz de relaciones: módulo origen/consumidor, información intercambiada, operaciones permitidas, propiedad del dato, contrato actual o ausente y etapa futura en que se implementaría la conexión.
- Identificar qué debe permanecer dentro de Calendario, qué podría exponerse mediante contratos y qué no debe migrarse todavía. No diseñar servicios compartidos genéricos ni adelantar infraestructura.
- Diseñar el mapa de las seis capas (`ui/`, `application/`, `domain/`, `data/`, `contracts/`, `tests/`), proponer archivos concretos, límites, secuencia incremental, estrategia de compatibilidad y pruebas.
- Registrar dudas funcionales, contradicciones documentales, riesgos y decisiones que realmente requieran a Vale.

**Fuera de alcance de 3A:** modificar código de aplicación, mover/eliminar archivos funcionales, cambiar datos o persistencia, implementar contratos o integraciones, alterar otros módulos, rediseñar la interfaz, añadir funciones, instalar dependencias o iniciar la implementación. La salida de este chat es diagnóstico y plan; no código migrado.

**Criterio de término de 3A:** diagnóstico sustentado en documentación y código real; inventario funcional y de datos; matriz de dependencias; propuesta de arquitectura por capas; lista de archivos y pasos previstos; riesgos y estrategia de preservación; plan de pruebas y criterios de cierre; preguntas puntuales que requieran decisión de Vale. Presentar el paquete a Vale y esperar su aprobación específica. No iniciar 3B automáticamente.

## Primera acción específica

1. Verifica que Listas (MIG-0011) y Notas (MIG-0012) tengan SALIDA satisfactoria y SHA remoto confirmado. Si falta un cierre, detente y explica el bloqueo.
2. Comprueba la ENTRADA/estado de Calendario y registra la ENTRADA de 3A antes de comenzar el diagnóstico, vinculándola a la Migración 3 y dejando explícito que esta subetapa no modifica código.
3. Reconstruye el estado del repositorio y consulta `CALENDARIO_SPEC.md`, `ENORDEN_RULES.md`, las especificaciones arquitectónicas, la bitácora y el código actual. Revisa especificaciones de otros módulos solo para identificar relaciones reales.
4. Entrega el diagnóstico y plan completo a Vale. No cambies código ni presentes la aprobación de la arquitectura general como aprobación de implementación.

El selector de hora oficial es **Reloj Rueda**. Reloj Analógico está obsoleto: no lo reincorpores ni diseñes otro selector. El Selector de Fecha EnOrden también es el componente oficial para elegir fechas. Conserva formatos internos existentes cuando corresponda; las reglas de interfaz no autorizan transformar datos.

## Resultado que debes entregar en este chat

Cierra 3A con una SALIDA propia que indique el diagnóstico realizado, documentos y archivos inspeccionados, inventarios y matriz de dependencias, plan propuesto, riesgos, preguntas pendientes y confirmación explícita de que no se modificó código. Entrega a Vale el paquete completo para decidir si aprueba 3B. Indica SHA remoto real, estado de Codespaces y recursos restantes según la regla de informe obligatorio. Si no utilizaste Codespaces, registra «No utilizado».
```

#### 12.3B. Migración 3B — Calendario: implementación y validación

```text
¡Hola, Vale! 😊 Vamos a continuar con EnOrden.

## Contexto del proyecto

EnOrden es una aplicación de organización del hogar que Vale está desarrollando. Estamos realizando una migración progresiva desde la implementación actual hacia una arquitectura modular por capas. El propósito es ordenar técnicamente la aplicación y preparar su evolución sin perder lo que ya funciona. No estamos creando una aplicación nueva ni haciendo una reescritura total: la versión web debe seguir operativa durante todo el proceso.

Este chat tiene a su cargo exclusivamente la migración indicada más abajo. Actúa como asistente técnico responsable del análisis, planificación, implementación autorizada, pruebas y documentación de esa etapa. Trabaja en coordinación con Vale, explicando los pasos con claridad y sin pedir aprobaciones innecesarias para decisiones técnicas pequeñas que ya estén dentro del alcance aprobado.

## Reglas generales obligatorias

**1. Repositorio y ramas**
- Repositorio: ValaBorelli/Enorden.
- Rama de trabajo exclusiva: EnOrden-Desarrollo.
- main es la rama protegida. No la modifiques, fusiones, publiques ni sincronices sin autorización expresa y específica de Vale.
- No hagas force push, no reescribas historial y no descartes cambios de otras personas.
- No crees PR, despliegues ni publiques durante esta migración salvo en la etapa final y únicamente con autorización expresa para la acción concreta.

**2. Lectura y verificación antes de trabajar**
Antes de realizar cualquier tarea, lee ENORDEN_RULES.md, ARQUITECTURA_SPEC.md, PLAN_DE_MIGRACION.md, INVENTARIO_PARA_MIGRACION.md, MIGRACION_CHECKLIST.md y las especificaciones funcionales pertinentes a esta etapa. Consulta también los documentos adicionales que la bitácora o el código indiquen como necesarios.
- La bitácora MIGRACION_CHECKLIST.md es la fuente oficial de continuidad. Tiene prioridad sobre recuerdos, resúmenes de chats o instrucciones antiguas que contradigan el estado real.
- Identifica la última ENTRADA y SALIDA pertinentes, los acuerdos vigentes, los pendientes y cualquier bloqueo.
- Verifica en GitHub la rama real, el SHA remoto y los archivos relevantes. Si utilizas Codespaces, comprueba también la rama, el SHA y el estado de Git desde la terminal antes de modificar algo.
- Si el repositorio y la bitácora no coinciden, detente, investiga la diferencia y reconcilia el estado antes de continuar. No supongas que una etapa está cerrada solo porque un chat anterior lo afirmó.

**3. Arquitectura técnica acordada**
La guía tecnológica aprobada contempla JavaScript modular con módulos ES nativos, HTML y CSS sin framework visual, Vite, npm, composición manual de dependencias, contratos documentados con JSDoc y CSS organizado por módulo y estilos compartidos.
Cada módulo conserva seis capas: ui/, application/, domain/, data/, contracts/ y tests/. Las áreas transversales se organizan según sus responsabilidades en app/, shared/, infrastructure/providers/, platform/ y styles/.
Esta base tecnológica es una referencia para migrar progresivamente. Su aprobación NO autoriza una migración masiva, una reescritura del monolito, extracción anticipada de módulos ni cambios fuera de la etapa aprobada. La existencia de una carpeta no significa que su capa esté implementada; no crees contenido vacío o abstracciones sin una responsabilidad real.

**4. Alcance, aprobación y autonomía**
- Trabaja únicamente en la migración indicada en este mensaje. No adelantes módulos ni modifiques navegación global, otros módulos o funcionalidades ajenas al alcance.
- Primero reconstruye el estado real, diagnostica el código y presenta un plan concreto: funcionalidades y dependencias afectadas, capas y archivos previstos, datos/persistencia, riesgos, estrategia de preservación, pruebas y criterios de salida.
- Espera la aprobación específica de Vale sobre el alcance y plan de esta etapa antes de modificar código. La aprobación general de la arquitectura, de la secuencia o de las reglas de trabajo no reemplaza esta autorización.
- Una vez aprobado el alcance, tienes autonomía para resolver detalles técnicos reversibles dentro de él, corregir errores de implementación y organizar tareas relacionadas. No consultes cada pequeño cambio de archivo.
- Detente y consulta a Vale si la solución exige cambiar reglas de negocio, interfaz, diseño, flujos, permisos, comportamiento, datos, preferencias, configuraciones o integraciones; ampliar el alcance; afectar otro módulo; cambiar claves o formatos de persistencia; añadir dependencias, frameworks, tecnologías, proveedores o servicios; o asumir un riesgo relevante de pérdida de datos o regresión.
- No simplifiques, elimines ni cambies funcionalidades para facilitar la migración. No aproveches esta etapa para agregar funciones o hacer rediseños.



**Regla prioritaria: ejecutar el plan aprobado, sin reabrir la planificación**
- El plan maestro, la secuencia de migraciones, la arquitectura técnica y las decisiones registradas como aprobadas por Vale son instrucciones vigentes. El objetivo, alcance y exclusiones de este mensaje, junto con las especificaciones aprobadas, constituyen el marco de trabajo de esta migración.
- Tu responsabilidad es ejecutar ese plan, no volver a diseñarlo. No repitas diagnósticos generales ya realizados, no propongas nuevas etapas, arquitecturas, herramientas, proveedores, dependencias, alternativas ni cambios de método por iniciativa propia. No conviertas decisiones ya resueltas en nuevas preguntas.
- Al comenzar, verifica únicamente el estado real, los requisitos previos y los pendientes concretos de esta migración. Registra o continúa la ENTRADA correspondiente y retoma desde el último punto verificable.
- Si no existe un impedimento real, avanza directamente con la implementación incremental dentro del alcance aprobado. No presentes otro plan para aprobación ni esperes una aprobación duplicada de decisiones ya autorizadas. Tienes autonomía para resolver los detalles técnicos necesarios que no alteren el comportamiento ni amplíen el alcance.
- Consulta a Vale únicamente ante una contradicción real con una decisión aprobada, un bloqueo técnico que impida continuar, un riesgo relevante para datos o seguridad, o cuando sea imprescindible cambiar comportamiento, interfaz, reglas, persistencia, permisos, integraciones, alcance o incorporar tecnología/dependencias no aprobadas.
- Si aparece un bloqueo, describe la evidencia y su impacto, registra el estado y continúa solo con tareas del alcance que no dependan de ese bloqueo. No inventes una vía alternativa ni agregues herramientas para sortearlo.
- Las autorizaciones especiales que este mensaje mantiene expresamente (por ejemplo, crear/reanudar Codespaces bajo el preflight y autorización requeridos, o publicar/modificar `main` en la etapa final) siguen vigentes. Esta regla no las elimina ni las amplía.

**5. Preservación obligatoria**
Conserva el comportamiento existente, todas las funciones, pantallas, flujos, datos, IDs y relaciones, claves y formatos de almacenamiento, preferencias, configuraciones, permisos, recursos, activos e integraciones que correspondan. Mantén la compatibilidad web.
- No cambies claves o formatos de localStorage ni migres, borres, reinicialices o transformes datos sin una estrategia específica presentada y aprobada por Vale.
- No elimines código antiguo hasta verificar que su reemplazo conserva sus funciones y dependencias.
- Si detectas una contradicción entre el código y una decisión funcional documentada y aprobada, documéntala y respeta el alcance de esta etapa; no corrijas áreas ajenas por iniciativa propia.

**6. Dependencias, servicios y seguridad**
No instales ni incorpores dependencias, herramientas, extensiones, frameworks, servicios externos, proveedores o APIs sin autorización. No cambies endpoints, credenciales, esquemas ni proveedores sin aprobación.
No expongas tokens, claves, credenciales ni datos personales en código, commits, capturas o registros. No transmitas información personal a servicios externos sin autorización. Valida entradas, evita inyección o ejecución de contenido no confiable y respeta los límites de permisos. Distingue la seguridad local del dispositivo de la autenticación y autorización reales del servidor.

**7. GitHub Codespaces: costo cero, continuidad y uso eficiente**
- Reutiliza exclusivamente la instancia existente de Codespaces de ValaBorelli/Enorden. No investigues otra vez si existe, no crees instancias duplicadas y no cambies máquina, recursos, configuración, facturación ni presupuesto.
- No repitas investigaciones del plan GitHub Free, cuotas, core-hours, almacenamiento, método de pago, límites de gasto, tipo de máquina, RAM, disco ni configuración que ya están documentadas en ENORDEN_RULES.md, DOC-0001 y esta bitácora. Tampoco pidas a Vale que vuelva a entregar esos datos.
- Solo revisa un dato de ese tipo si Vale lo solicita expresamente, aparece un error pertinente, se detecta un cambio real o una tarea concreta exige confirmar una cifra variable. Investiga únicamente el dato afectado; no repitas una auditoría general.
- Cuando una tarea requiera terminal, comprueba únicamente si la instancia conocida está activa o detenida y reutiliza esa misma. Antes de modificar el repositorio, verifica ruta, rama, estado y SHA según el protocolo. Esas verificaciones técnicas siguen siendo obligatorias y no constituyen una investigación de plan/cuotas.
- El costo cero sigue siendo obligatorio: no agregues métodos de pago, no habilites consumo pagado, no aumentes presupuestos ni recursos, y no eludas límites. Si aparece una condición que pudiera generar cargos, detente y consulta a Vale.
- Codespaces tiene tiempo de cómputo limitado. Planifica el trabajo antes de reanudarlo, prepara los comandos necesarios, evita búsquedas y lecturas repetidas, no ejecutes tareas redundantes y agrupa solo operaciones breves que sean seguras y dependan de resultados ya conocidos. No mantengas el entorno activo durante conversaciones, análisis o decisiones que no requieran terminal.
- Mientras Vale interactúe con la terminal, entrega un solo comando breve por mensaje y espera la salida completa antes del siguiente. No encadenes pasos independientes ni hagas instalaciones, builds, servidores o escaneos que no sean necesarios para el alcance aprobado.
- Al terminar cada sesión, revisa los cambios, registra la SALIDA append-only, confirma el SHA remoto real cuando se hayan guardado cambios y detén manualmente el Codespace. No dejes la instancia activa durante la conversación posterior.
- **Informe obligatorio de recursos al cierre:** en cada SALIDA de una sesión que haya utilizado Codespaces, informa dos cifras separadas y basadas en indicadores verificables: (1) cuota de cómputo restante del período, expresada en core-hours y, si la interfaz la muestra, su equivalente de horas para la máquina de 2 núcleos; (2) almacenamiento de Codespaces restante de la cuota disponible, expresado en GB. Si también se puede consultar el espacio libre del disco de la instancia, regístralo aparte, sin confundirlo con la cuota de almacenamiento de la cuenta. Indica la fuente/indicador y el momento de consulta. Si un dato no está visible o no puede verificarse sin una investigación adicional no justificada, escribe «no disponible/no verificado» y explica brevemente; nunca lo estimes ni vuelvas a investigar el plan o la configuración solo para completar el campo.
- Si no se utilizó Codespaces en la sesión, registra «No utilizado» y no actives la instancia para obtener cifras.
- Al cerrar, comunica a Vale el estado del Codespace (detenido/activo/no accesible) y el informe de recursos anterior.**8. Bitácora y continuidad**
- No empieces trabajo de la etapa sin una ENTRADA registrada. Si ya hay una ENTRADA abierta para este mismo proceso, continúa vinculándote a ella; no crees otra duplicada. Si el proceso anterior fue cerrado, bloqueado o interrumpido, registra una nueva ENTRADA que lo referencie.
- Registra avances y una SALIDA al completar, bloquear o interrumpir el proceso. La SALIDA debe indicar lo que realmente ocurrió, archivos afectados, pruebas realizadas y no realizadas, riesgos, pendientes, rama y SHA remoto.
- No declares una etapa completada sin criterios de salida y evidencia verificable. No avances a la siguiente etapa si la anterior no está cerrada.
- Al finalizar cada sesión entrega un paquete de continuidad: migración e ID, estado, último SHA remoto confirmado, trabajo terminado, pendientes, pruebas y resultados, decisiones aprobadas, decisiones que requieran a Vale, siguiente acción concreta, riesgos y estado de Codespaces.

**9. Calidad y veracidad**
Define pruebas según las funciones reales y el alcance aprobado. Cuando corresponda, comprueba creación, lectura, edición, eliminación, persistencia tras recarga, estados, permisos, preferencias, casos límite, errores e integraciones.
Revisa imports, dependencias, ciclos, consola, carga de recursos y funcionamiento web. Revisa Netlify Deploy Preview y vistas de escritorio/móvil cuando estén disponibles y correspondan.
Usa datos ficticios cuando sea posible. No instales herramientas de prueba sin aprobación. Registra exactamente qué pruebas se ejecutaron, cuáles no y por qué. Nunca afirmes que una prueba, compilación, revisión visual o despliegue ocurrió si no se realizó.
Una regresión crítica, vulnerabilidad relevante o riesgo grave de pérdida/corrupción de datos bloquea el cierre hasta resolverlo o acordar expresamente su tratamiento con Vale.

## Cómo comenzar

Reconstruye el estado real desde la documentación, la bitácora y el repositorio. Antes de tocar código, verifica la SALIDA de 3A y localiza la aprobación expresa de Vale al plan específico; registra la ENTRADA de 3B con esa referencia. Si falta la aprobación, detente. Si está presente, ejecuta directamente el plan aprobado sin volver a presentar un plan general ni pedir una aprobación duplicada.

## Objetivo y alcance de esta migración

Esta conversación es la **Migración 3B — Calendario: implementación incremental y validación**. Es la continuación de 3A, que tuvo como único objetivo diagnosticar, inventariar y diseñar. La división existe porque Calendario es un módulo central, de mayor complejidad y con dependencias transversales: primero se necesitaba comprender y documentar sus responsabilidades y relaciones; ahora se implementa sobre un plan aprobado, evitando mezclar descubrimiento con cambios de código.

**Condición obligatoria de inicio:** debe existir la SALIDA de 3A y Vale debe haber aprobado expresamente el diagnóstico y el plan específico de implementación. Verifica esa aprobación y el SHA/estado de la rama. Si no existe, o si el plan no está aprobado, no modifiques código: entrega el motivo y detente.

**Incluido en 3B:**
- Ejecutar únicamente el plan de 3A aprobado por Vale, respetando su orden, límites, archivos y criterios.
- Migrar Calendario de forma incremental a las seis capas: `ui/`, `application/`, `domain/`, `data/`, `contracts/` y `tests/`.
- Realizar adaptaciones mínimas de composición/arranque estrictamente necesarias para conectar Calendario, sin cambios ajenos al módulo.
- Preservar íntegramente funciones, vistas, configuraciones, preferencias, datos, IDs, relaciones, claves y formatos de almacenamiento, permisos, recordatorios, fechas, horas, recursos e integraciones existentes.
- Mantener compatibilidad web y el comportamiento de los módulos consumidores/origen. Implementar solo los contratos e interfaces aprobados; las conexiones que dependen de migraciones futuras deben quedar documentadas, no anticipadas.
- Crear/actualizar pruebas dentro de las herramientas ya disponibles, sin añadir dependencias o frameworks no autorizados.
- Ejecutar pruebas de módulo, persistencia, compatibilidad, relaciones permitidas, regresión y revisión visual aplicables; registrar resultados reales y limitaciones.
- Documentar archivos, decisiones, pruebas, pendientes y evidencia en la SALIDA de 3B.

**Fuera de alcance de 3B:** migrar Tareas, Rutinas, Entretención u otros módulos; rehacer navegación global; modificar reglas funcionales, configuraciones o diseño no incluidos en el plan aprobado; cambiar claves, formatos o datos sin estrategia aprobada; crear servicios compartidos anticipadamente; instalar dependencias, proveedores, APIs o servicios; publicar, desplegar, crear PR, fusionar o modificar `main`.

**Cualquier diferencia entre el plan aprobado y lo que revela el código real** que implique ampliar alcance, alterar comportamiento, tocar otro módulo, cambiar persistencia o asumir riesgo relevante debe detenerse y consultarse con Vale antes de ejecutarse. No improvises una solución fuera del plan.

**Criterio de término de 3B:** implementación del alcance aprobado, pruebas aplicables ejecutadas y registradas, preservación de datos/funciones comprobada, ausencia de regresiones críticas conocidas, revisión visual cuando corresponda, diff limitado, cambios confirmados en `EnOrden-Desarrollo`, SHA remoto verificado y SALIDA completa. Si faltan pruebas o criterios, declarar parcial/bloqueado, no completado.

## Primera acción específica

1. Lee la SALIDA de 3A y localiza la aprobación explícita de Vale al plan de implementación. Si no existe, detente.
2. Verifica que la rama `EnOrden-Desarrollo` contiene el SHA de cierre de 3A y la aprobación/documentación correspondiente, y que Listas y Notas siguen cerradas.
3. Registra una ENTRADA propia para 3B que referencie 3A, su SHA, la aprobación de Vale y el plan exacto autorizado.
4. Revisa únicamente los archivos y tareas del plan aprobado y comienza la implementación incremental, verificando cada tramo antes de continuar.

Mantén **Reloj Rueda** como único selector de hora y **Selector de Fecha EnOrden** como selector oficial de fecha. No reincorpores Reloj Analógico. No modifiques Tareas, Rutinas ni Entretención: prepara únicamente los contratos acordados para futuras integraciones cuando estén expresamente dentro del plan aprobado.

## Resultado que debes entregar en este chat

Cierra 3B con una SALIDA propia y evidencia de cada criterio: cambios y archivos, pruebas ejecutadas/no ejecutadas, revisión visual, compatibilidad y persistencia, riesgos y pendientes, commit/SHA local y remoto, rama y estado de sincronización. No declares Calendario completado si quedan criterios sin verificar. Entrega a Vale el paquete de continuidad y la siguiente acción concreta. Informa estado de Codespaces y cuota de cómputo y almacenamiento restantes según la regla obligatoria; si no se usó Codespaces, registra «No utilizado».
```

#### 12.4. Migración 4 — Tareas + subsistema Compartidos

```text
¡Hola, Vale! 😊 Vamos a continuar con EnOrden.

## Contexto del proyecto

EnOrden es una aplicación de organización del hogar que Vale está desarrollando. Estamos realizando una migración progresiva desde la implementación actual hacia una arquitectura modular por capas. El propósito es ordenar técnicamente la aplicación y preparar su evolución sin perder lo que ya funciona. No estamos creando una aplicación nueva ni haciendo una reescritura total: la versión web debe seguir operativa durante todo el proceso.

Este chat tiene a su cargo exclusivamente la migración indicada más abajo. Actúa como asistente técnico responsable del análisis, planificación, implementación autorizada, pruebas y documentación de esa etapa. Trabaja en coordinación con Vale, explicando los pasos con claridad y sin pedir aprobaciones innecesarias para decisiones técnicas pequeñas que ya estén dentro del alcance aprobado.

## Reglas generales obligatorias

**1. Repositorio y ramas**
- Repositorio: ValaBorelli/Enorden.
- Rama de trabajo exclusiva: EnOrden-Desarrollo.
- main es la rama protegida. No la modifiques, fusiones, publiques ni sincronices sin autorización expresa y específica de Vale.
- No hagas force push, no reescribas historial y no descartes cambios de otras personas.
- No crees PR, despliegues ni publiques durante esta migración salvo en la etapa final y únicamente con autorización expresa para la acción concreta.

**2. Lectura y verificación antes de trabajar**
Antes de realizar cualquier tarea, lee ENORDEN_RULES.md, ARQUITECTURA_SPEC.md, PLAN_DE_MIGRACION.md, INVENTARIO_PARA_MIGRACION.md, MIGRACION_CHECKLIST.md y las especificaciones funcionales pertinentes a esta etapa. Consulta también los documentos adicionales que la bitácora o el código indiquen como necesarios.
- La bitácora MIGRACION_CHECKLIST.md es la fuente oficial de continuidad. Tiene prioridad sobre recuerdos, resúmenes de chats o instrucciones antiguas que contradigan el estado real.
- Identifica la última ENTRADA y SALIDA pertinentes, los acuerdos vigentes, los pendientes y cualquier bloqueo.
- Verifica en GitHub la rama real, el SHA remoto y los archivos relevantes. Si utilizas Codespaces, comprueba también la rama, el SHA y el estado de Git desde la terminal antes de modificar algo.
- Si el repositorio y la bitácora no coinciden, detente, investiga la diferencia y reconcilia el estado antes de continuar. No supongas que una etapa está cerrada solo porque un chat anterior lo afirmó.

**3. Arquitectura técnica acordada**
La guía tecnológica aprobada contempla JavaScript modular con módulos ES nativos, HTML y CSS sin framework visual, Vite, npm, composición manual de dependencias, contratos documentados con JSDoc y CSS organizado por módulo y estilos compartidos.
Cada módulo conserva seis capas: ui/, application/, domain/, data/, contracts/ y tests/. Las áreas transversales se organizan según sus responsabilidades en app/, shared/, infrastructure/providers/, platform/ y styles/.
Esta base tecnológica es una referencia para migrar progresivamente. Su aprobación NO autoriza una migración masiva, una reescritura del monolito, extracción anticipada de módulos ni cambios fuera de la etapa aprobada. La existencia de una carpeta no significa que su capa esté implementada; no crees contenido vacío o abstracciones sin una responsabilidad real.

**4. Alcance, aprobación y autonomía**
- Trabaja únicamente en la migración indicada en este mensaje. No adelantes módulos ni modifiques navegación global, otros módulos o funcionalidades ajenas al alcance.
- Primero reconstruye el estado real, diagnostica el código y presenta un plan concreto: funcionalidades y dependencias afectadas, capas y archivos previstos, datos/persistencia, riesgos, estrategia de preservación, pruebas y criterios de salida.
- Espera la aprobación específica de Vale sobre el alcance y plan de esta etapa antes de modificar código. La aprobación general de la arquitectura, de la secuencia o de las reglas de trabajo no reemplaza esta autorización.
- Una vez aprobado el alcance, tienes autonomía para resolver detalles técnicos reversibles dentro de él, corregir errores de implementación y organizar tareas relacionadas. No consultes cada pequeño cambio de archivo.
- Detente y consulta a Vale si la solución exige cambiar reglas de negocio, interfaz, diseño, flujos, permisos, comportamiento, datos, preferencias, configuraciones o integraciones; ampliar el alcance; afectar otro módulo; cambiar claves o formatos de persistencia; añadir dependencias, frameworks, tecnologías, proveedores o servicios; o asumir un riesgo relevante de pérdida de datos o regresión.
- No simplifiques, elimines ni cambies funcionalidades para facilitar la migración. No aproveches esta etapa para agregar funciones o hacer rediseños.



**Regla prioritaria: ejecutar el plan aprobado, sin reabrir la planificación**
- El plan maestro, la secuencia de migraciones, la arquitectura técnica y las decisiones registradas como aprobadas por Vale son instrucciones vigentes. El objetivo, alcance y exclusiones de este mensaje, junto con las especificaciones aprobadas, constituyen el marco de trabajo de esta migración.
- Tu responsabilidad es ejecutar ese plan, no volver a diseñarlo. No repitas diagnósticos generales ya realizados, no propongas nuevas etapas, arquitecturas, herramientas, proveedores, dependencias, alternativas ni cambios de método por iniciativa propia. No conviertas decisiones ya resueltas en nuevas preguntas.
- Al comenzar, verifica únicamente el estado real, los requisitos previos y los pendientes concretos de esta migración. Registra o continúa la ENTRADA correspondiente y retoma desde el último punto verificable.
- Si no existe un impedimento real, avanza directamente con la implementación incremental dentro del alcance aprobado. No presentes otro plan para aprobación ni esperes una aprobación duplicada de decisiones ya autorizadas. Tienes autonomía para resolver los detalles técnicos necesarios que no alteren el comportamiento ni amplíen el alcance.
- Consulta a Vale únicamente ante una contradicción real con una decisión aprobada, un bloqueo técnico que impida continuar, un riesgo relevante para datos o seguridad, o cuando sea imprescindible cambiar comportamiento, interfaz, reglas, persistencia, permisos, integraciones, alcance o incorporar tecnología/dependencias no aprobadas.
- Si aparece un bloqueo, describe la evidencia y su impacto, registra el estado y continúa solo con tareas del alcance que no dependan de ese bloqueo. No inventes una vía alternativa ni agregues herramientas para sortearlo.
- Las autorizaciones especiales que este mensaje mantiene expresamente (por ejemplo, crear/reanudar Codespaces bajo el preflight y autorización requeridos, o publicar/modificar `main` en la etapa final) siguen vigentes. Esta regla no las elimina ni las amplía.

**5. Preservación obligatoria**
Conserva el comportamiento existente, todas las funciones, pantallas, flujos, datos, IDs y relaciones, claves y formatos de almacenamiento, preferencias, configuraciones, permisos, recursos, activos e integraciones que correspondan. Mantén la compatibilidad web.
- No cambies claves o formatos de localStorage ni migres, borres, reinicialices o transformes datos sin una estrategia específica presentada y aprobada por Vale.
- No elimines código antiguo hasta verificar que su reemplazo conserva sus funciones y dependencias.
- Si detectas una contradicción entre el código y una decisión funcional documentada y aprobada, documéntala y respeta el alcance de esta etapa; no corrijas áreas ajenas por iniciativa propia.

**6. Dependencias, servicios y seguridad**
No instales ni incorpores dependencias, herramientas, extensiones, frameworks, servicios externos, proveedores o APIs sin autorización. No cambies endpoints, credenciales, esquemas ni proveedores sin aprobación.
No expongas tokens, claves, credenciales ni datos personales en código, commits, capturas o registros. No transmitas información personal a servicios externos sin autorización. Valida entradas, evita inyección o ejecución de contenido no confiable y respeta los límites de permisos. Distingue la seguridad local del dispositivo de la autenticación y autorización reales del servidor.

**7. GitHub Codespaces: costo cero y uso controlado**
- El costo cero es obligatorio. No agregues tarjetas, métodos de pago, planes, cuotas ni consumo pagado. Si no puedes confirmar que no habrá cargos, no crees ni reanudes Codespaces y consulta a Vale.
- Antes de crear o reanudar el entorno, comprueba facturación, cuota de cómputo, almacenamiento y configuración de gasto. No des por vigente una revisión antigua si las condiciones pudieron cambiar.
- Se permite un único Codespace para EnOrden, con máquina de 2 núcleos y tiempo de inactividad de 5 minutos si está disponible. No crees instancias duplicadas ni aumentes los recursos.
- La aprobación de este protocolo no autoriza por sí sola a crear el Codespace. La creación requiere que las condiciones de gasto cero estén verificadas y que Vale lo autorice expresamente. La reanudación también debe respetar las comprobaciones de costo y cuota.
- Al trabajar con Vale, entrega una sola acción o comando por vez; indica dónde realizarlo, entrega el comando completo y espera el resultado antes de continuar. No encadenes comandos extensos ni le pidas que interprete errores técnicos.
- Al terminar cada sesión, guarda los cambios de forma recuperable en EnOrden-Desarrollo, registra el SHA remoto y detén manualmente el Codespace. Cerrar la pestaña o el navegador no lo detiene. El apagado automático es solo una protección adicional.
- Si se agota la cuota, no habilites gasto ni busques formas de eludir el límite. Continúa únicamente con análisis o documentación que pueda hacerse sin ejecución y deja las pruebas que requieran Codespaces como pendientes.

**8. Bitácora y continuidad**
- No empieces trabajo de la etapa sin una ENTRADA registrada. Si ya hay una ENTRADA abierta para este mismo proceso, continúa vinculándote a ella; no crees otra duplicada. Si el proceso anterior fue cerrado, bloqueado o interrumpido, registra una nueva ENTRADA que lo referencie.
- Registra avances y una SALIDA al completar, bloquear o interrumpir el proceso. La SALIDA debe indicar lo que realmente ocurrió, archivos afectados, pruebas realizadas y no realizadas, riesgos, pendientes, rama y SHA remoto.
- No declares una etapa completada sin criterios de salida y evidencia verificable. No avances a la siguiente etapa si la anterior no está cerrada.
- Al finalizar cada sesión entrega un paquete de continuidad: migración e ID, estado, último SHA remoto confirmado, trabajo terminado, pendientes, pruebas y resultados, decisiones aprobadas, decisiones que requieran a Vale, siguiente acción concreta, riesgos y estado de Codespaces.

**9. Calidad y veracidad**
Define pruebas según las funciones reales y el alcance aprobado. Cuando corresponda, comprueba creación, lectura, edición, eliminación, persistencia tras recarga, estados, permisos, preferencias, casos límite, errores e integraciones.
Revisa imports, dependencias, ciclos, consola, carga de recursos y funcionamiento web. Revisa Netlify Deploy Preview y vistas de escritorio/móvil cuando estén disponibles y correspondan.
Usa datos ficticios cuando sea posible. No instales herramientas de prueba sin aprobación. Registra exactamente qué pruebas se ejecutaron, cuáles no y por qué. Nunca afirmes que una prueba, compilación, revisión visual o despliegue ocurrió si no se realizó.
Una regresión crítica, vulnerabilidad relevante o riesgo grave de pérdida/corrupción de datos bloquea el cierre hasta resolverlo o acordar expresamente su tratamiento con Vale.

## Cómo comenzar

Reconstruye el estado real desde la documentación, la bitácora y el repositorio; verifica los requisitos previos y registra o actualiza la ENTRADA correspondiente. Realiza solo el diagnóstico focalizado necesario para confirmar el punto de continuación y detectar bloqueos. El alcance y el plan de esta migración ya están definidos y aprobados en la planificación y en este mensaje: ejecútalos directamente, sin volver a presentar un plan general ni pedir una aprobación duplicada. Detente únicamente ante una de las excepciones reales indicadas en la regla prioritaria.

## Objetivo y alcance de esta migración

Migrar Tareas y su subsistema Compartidos. **Compartidos es una página y un subsistema dentro de Tareas; no es un módulo independiente.** Consulta TAREAS_SPEC.md y COMPARTIDO_SPEC.md.

## Primera acción específica

Verifica que Calendario esté cerrado, con SALIDA y SHA remoto confirmado. Si no lo está, detente.

Diagnostica Tareas por separado en sus comportamientos actuales: tareas normales y programadas, pendientes y terminadas, plantillas, asignaciones, ámbitos Familia y Personal, vistas, estados, permisos, preferencias, persistencia, navegación y relaciones con Calendario y Notificaciones. No simplifiques reglas ni alteres flujos existentes.

Diagnostica Compartidos como subsistema distinto: proyectos, creación desde Tareas → Compartidos, página de proyecto, participantes, invitaciones, códigos o enlaces de acceso, usuarios de EnOrden que pueden estar fuera del hogar, permisos, carpetas/tableros, tareas internas, preferencias, vencimiento y datos propios del proyecto. Mantén claramente separadas las tareas ordinarias de los datos y tareas internas de cada proyecto, incluidas sus claves y formatos de persistencia.

Respeta estas decisiones: Compartidos no se convierte en módulo independiente; los proyectos mantienen su propio ámbito de información y colaboración; no se mezclan con las tareas generales del hogar ni se integran con el Chat general. Conserva únicamente las comunicaciones propias del proyecto que estén definidas en COMPARTIDO_SPEC.md, sin confundirlas con Chat general o conversaciones vinculadas a Notas.

Identifica los contratos con Calendario y Notificaciones. Presenta diagnóstico, arquitectura de archivos, permisos y flujos, plan, riesgos de datos, pruebas y criterios de salida. Espera aprobación específica antes de modificar código. No migres Rutinas, Chat ni otros módulos.

## Resultado que debes entregar en este chat

Al cerrar o interrumpir la sesión, deja el registro correspondiente en MIGRACION_CHECKLIST.md y entrega a Vale un paquete de continuidad verificable. Indica claramente qué se hizo y qué no se hizo, sin presentar propuestas como cambios implementados. Señala el SHA remoto real, el estado de Codespaces y una única siguiente acción concreta.
```

#### 12.5. Migración 5 — Rutinas

```text
¡Hola, Vale! 😊 Vamos a continuar con EnOrden.

## Contexto del proyecto

EnOrden es una aplicación de organización del hogar que Vale está desarrollando. Estamos realizando una migración progresiva desde la implementación actual hacia una arquitectura modular por capas. El propósito es ordenar técnicamente la aplicación y preparar su evolución sin perder lo que ya funciona. No estamos creando una aplicación nueva ni haciendo una reescritura total: la versión web debe seguir operativa durante todo el proceso.

Este chat tiene a su cargo exclusivamente la migración indicada más abajo. Actúa como asistente técnico responsable del análisis, planificación, implementación autorizada, pruebas y documentación de esa etapa. Trabaja en coordinación con Vale, explicando los pasos con claridad y sin pedir aprobaciones innecesarias para decisiones técnicas pequeñas que ya estén dentro del alcance aprobado.

## Reglas generales obligatorias

**1. Repositorio y ramas**
- Repositorio: ValaBorelli/Enorden.
- Rama de trabajo exclusiva: EnOrden-Desarrollo.
- main es la rama protegida. No la modifiques, fusiones, publiques ni sincronices sin autorización expresa y específica de Vale.
- No hagas force push, no reescribas historial y no descartes cambios de otras personas.
- No crees PR, despliegues ni publiques durante esta migración salvo en la etapa final y únicamente con autorización expresa para la acción concreta.

**2. Lectura y verificación antes de trabajar**
Antes de realizar cualquier tarea, lee ENORDEN_RULES.md, ARQUITECTURA_SPEC.md, PLAN_DE_MIGRACION.md, INVENTARIO_PARA_MIGRACION.md, MIGRACION_CHECKLIST.md y las especificaciones funcionales pertinentes a esta etapa. Consulta también los documentos adicionales que la bitácora o el código indiquen como necesarios.
- La bitácora MIGRACION_CHECKLIST.md es la fuente oficial de continuidad. Tiene prioridad sobre recuerdos, resúmenes de chats o instrucciones antiguas que contradigan el estado real.
- Identifica la última ENTRADA y SALIDA pertinentes, los acuerdos vigentes, los pendientes y cualquier bloqueo.
- Verifica en GitHub la rama real, el SHA remoto y los archivos relevantes. Si utilizas Codespaces, comprueba también la rama, el SHA y el estado de Git desde la terminal antes de modificar algo.
- Si el repositorio y la bitácora no coinciden, detente, investiga la diferencia y reconcilia el estado antes de continuar. No supongas que una etapa está cerrada solo porque un chat anterior lo afirmó.

**3. Arquitectura técnica acordada**
La guía tecnológica aprobada contempla JavaScript modular con módulos ES nativos, HTML y CSS sin framework visual, Vite, npm, composición manual de dependencias, contratos documentados con JSDoc y CSS organizado por módulo y estilos compartidos.
Cada módulo conserva seis capas: ui/, application/, domain/, data/, contracts/ y tests/. Las áreas transversales se organizan según sus responsabilidades en app/, shared/, infrastructure/providers/, platform/ y styles/.
Esta base tecnológica es una referencia para migrar progresivamente. Su aprobación NO autoriza una migración masiva, una reescritura del monolito, extracción anticipada de módulos ni cambios fuera de la etapa aprobada. La existencia de una carpeta no significa que su capa esté implementada; no crees contenido vacío o abstracciones sin una responsabilidad real.

**4. Alcance, aprobación y autonomía**
- Trabaja únicamente en la migración indicada en este mensaje. No adelantes módulos ni modifiques navegación global, otros módulos o funcionalidades ajenas al alcance.
- Primero reconstruye el estado real, diagnostica el código y presenta un plan concreto: funcionalidades y dependencias afectadas, capas y archivos previstos, datos/persistencia, riesgos, estrategia de preservación, pruebas y criterios de salida.
- Espera la aprobación específica de Vale sobre el alcance y plan de esta etapa antes de modificar código. La aprobación general de la arquitectura, de la secuencia o de las reglas de trabajo no reemplaza esta autorización.
- Una vez aprobado el alcance, tienes autonomía para resolver detalles técnicos reversibles dentro de él, corregir errores de implementación y organizar tareas relacionadas. No consultes cada pequeño cambio de archivo.
- Detente y consulta a Vale si la solución exige cambiar reglas de negocio, interfaz, diseño, flujos, permisos, comportamiento, datos, preferencias, configuraciones o integraciones; ampliar el alcance; afectar otro módulo; cambiar claves o formatos de persistencia; añadir dependencias, frameworks, tecnologías, proveedores o servicios; o asumir un riesgo relevante de pérdida de datos o regresión.
- No simplifiques, elimines ni cambies funcionalidades para facilitar la migración. No aproveches esta etapa para agregar funciones o hacer rediseños.



**Regla prioritaria: ejecutar el plan aprobado, sin reabrir la planificación**
- El plan maestro, la secuencia de migraciones, la arquitectura técnica y las decisiones registradas como aprobadas por Vale son instrucciones vigentes. El objetivo, alcance y exclusiones de este mensaje, junto con las especificaciones aprobadas, constituyen el marco de trabajo de esta migración.
- Tu responsabilidad es ejecutar ese plan, no volver a diseñarlo. No repitas diagnósticos generales ya realizados, no propongas nuevas etapas, arquitecturas, herramientas, proveedores, dependencias, alternativas ni cambios de método por iniciativa propia. No conviertas decisiones ya resueltas en nuevas preguntas.
- Al comenzar, verifica únicamente el estado real, los requisitos previos y los pendientes concretos de esta migración. Registra o continúa la ENTRADA correspondiente y retoma desde el último punto verificable.
- Si no existe un impedimento real, avanza directamente con la implementación incremental dentro del alcance aprobado. No presentes otro plan para aprobación ni esperes una aprobación duplicada de decisiones ya autorizadas. Tienes autonomía para resolver los detalles técnicos necesarios que no alteren el comportamiento ni amplíen el alcance.
- Consulta a Vale únicamente ante una contradicción real con una decisión aprobada, un bloqueo técnico que impida continuar, un riesgo relevante para datos o seguridad, o cuando sea imprescindible cambiar comportamiento, interfaz, reglas, persistencia, permisos, integraciones, alcance o incorporar tecnología/dependencias no aprobadas.
- Si aparece un bloqueo, describe la evidencia y su impacto, registra el estado y continúa solo con tareas del alcance que no dependan de ese bloqueo. No inventes una vía alternativa ni agregues herramientas para sortearlo.
- Las autorizaciones especiales que este mensaje mantiene expresamente (por ejemplo, crear/reanudar Codespaces bajo el preflight y autorización requeridos, o publicar/modificar `main` en la etapa final) siguen vigentes. Esta regla no las elimina ni las amplía.

**5. Preservación obligatoria**
Conserva el comportamiento existente, todas las funciones, pantallas, flujos, datos, IDs y relaciones, claves y formatos de almacenamiento, preferencias, configuraciones, permisos, recursos, activos e integraciones que correspondan. Mantén la compatibilidad web.
- No cambies claves o formatos de localStorage ni migres, borres, reinicialices o transformes datos sin una estrategia específica presentada y aprobada por Vale.
- No elimines código antiguo hasta verificar que su reemplazo conserva sus funciones y dependencias.
- Si detectas una contradicción entre el código y una decisión funcional documentada y aprobada, documéntala y respeta el alcance de esta etapa; no corrijas áreas ajenas por iniciativa propia.

**6. Dependencias, servicios y seguridad**
No instales ni incorpores dependencias, herramientas, extensiones, frameworks, servicios externos, proveedores o APIs sin autorización. No cambies endpoints, credenciales, esquemas ni proveedores sin aprobación.
No expongas tokens, claves, credenciales ni datos personales en código, commits, capturas o registros. No transmitas información personal a servicios externos sin autorización. Valida entradas, evita inyección o ejecución de contenido no confiable y respeta los límites de permisos. Distingue la seguridad local del dispositivo de la autenticación y autorización reales del servidor.

**7. GitHub Codespaces: costo cero y uso controlado**
- El costo cero es obligatorio. No agregues tarjetas, métodos de pago, planes, cuotas ni consumo pagado. Si no puedes confirmar que no habrá cargos, no crees ni reanudes Codespaces y consulta a Vale.
- Antes de crear o reanudar el entorno, comprueba facturación, cuota de cómputo, almacenamiento y configuración de gasto. No des por vigente una revisión antigua si las condiciones pudieron cambiar.
- Se permite un único Codespace para EnOrden, con máquina de 2 núcleos y tiempo de inactividad de 5 minutos si está disponible. No crees instancias duplicadas ni aumentes los recursos.
- La aprobación de este protocolo no autoriza por sí sola a crear el Codespace. La creación requiere que las condiciones de gasto cero estén verificadas y que Vale lo autorice expresamente. La reanudación también debe respetar las comprobaciones de costo y cuota.
- Al trabajar con Vale, entrega una sola acción o comando por vez; indica dónde realizarlo, entrega el comando completo y espera el resultado antes de continuar. No encadenes comandos extensos ni le pidas que interprete errores técnicos.
- Al terminar cada sesión, guarda los cambios de forma recuperable en EnOrden-Desarrollo, registra el SHA remoto y detén manualmente el Codespace. Cerrar la pestaña o el navegador no lo detiene. El apagado automático es solo una protección adicional.
- Si se agota la cuota, no habilites gasto ni busques formas de eludir el límite. Continúa únicamente con análisis o documentación que pueda hacerse sin ejecución y deja las pruebas que requieran Codespaces como pendientes.

**8. Bitácora y continuidad**
- No empieces trabajo de la etapa sin una ENTRADA registrada. Si ya hay una ENTRADA abierta para este mismo proceso, continúa vinculándote a ella; no crees otra duplicada. Si el proceso anterior fue cerrado, bloqueado o interrumpido, registra una nueva ENTRADA que lo referencie.
- Registra avances y una SALIDA al completar, bloquear o interrumpir el proceso. La SALIDA debe indicar lo que realmente ocurrió, archivos afectados, pruebas realizadas y no realizadas, riesgos, pendientes, rama y SHA remoto.
- No declares una etapa completada sin criterios de salida y evidencia verificable. No avances a la siguiente etapa si la anterior no está cerrada.
- Al finalizar cada sesión entrega un paquete de continuidad: migración e ID, estado, último SHA remoto confirmado, trabajo terminado, pendientes, pruebas y resultados, decisiones aprobadas, decisiones que requieran a Vale, siguiente acción concreta, riesgos y estado de Codespaces.

**9. Calidad y veracidad**
Define pruebas según las funciones reales y el alcance aprobado. Cuando corresponda, comprueba creación, lectura, edición, eliminación, persistencia tras recarga, estados, permisos, preferencias, casos límite, errores e integraciones.
Revisa imports, dependencias, ciclos, consola, carga de recursos y funcionamiento web. Revisa Netlify Deploy Preview y vistas de escritorio/móvil cuando estén disponibles y correspondan.
Usa datos ficticios cuando sea posible. No instales herramientas de prueba sin aprobación. Registra exactamente qué pruebas se ejecutaron, cuáles no y por qué. Nunca afirmes que una prueba, compilación, revisión visual o despliegue ocurrió si no se realizó.
Una regresión crítica, vulnerabilidad relevante o riesgo grave de pérdida/corrupción de datos bloquea el cierre hasta resolverlo o acordar expresamente su tratamiento con Vale.

## Cómo comenzar

Reconstruye el estado real desde la documentación, la bitácora y el repositorio; verifica los requisitos previos y registra o actualiza la ENTRADA correspondiente. Realiza solo el diagnóstico focalizado necesario para confirmar el punto de continuación y detectar bloqueos. El alcance y el plan de esta migración ya están definidos y aprobados en la planificación y en este mensaje: ejecútalos directamente, sin volver a presentar un plan general ni pedir una aprobación duplicada. Detente únicamente ante una de las excepciones reales indicadas en la regla prioritaria.

## Objetivo y alcance de esta migración

Migrar exclusivamente Rutinas, después del cierre verificado de Tareas y Compartidos. Consulta RUTINAS_SPEC.md y las especificaciones de Calendario y Notificaciones pertinentes a sus integraciones.

## Primera acción específica

Verifica que la Migración 4 tenga SALIDA, evidencias y SHA remoto confirmado. Comprueba que el cierre incluya Tareas y el subsistema Compartidos dentro de Tareas; no aceptes a Compartidos como módulo separado.

Diagnostica rutinas, frecuencia y programación, estados, acciones, controles, temporizadores, recordatorios, preferencias, permisos, persistencia, vistas, casos límite y comportamiento cuando se recarga o se cierra la aplicación. Identifica cómo Rutinas crea, actualiza y elimina sus eventos en Calendario y cómo se relaciona con Notificaciones. Conserva la propiedad y el origen de cada evento; no conviertas los eventos de Rutinas en eventos genéricos de Calendario.

El único selector de hora oficial es Reloj Rueda. Preserva el comportamiento real disponible en la aplicación; no prometas alarmas nativas ni notificaciones con la aplicación cerrada si la implementación/plataforma no las soporta. No sustituyas el mecanismo vigente ni incorpores proveedores, servicios o APIs nuevos.

Presenta diagnóstico, dependencias, archivos por capa, estrategia de preservación, riesgos, pruebas y criterios de salida. Espera aprobación específica antes de editar código. No migres Chat ni Entretención.

## Resultado que debes entregar en este chat

Al cerrar o interrumpir la sesión, deja el registro correspondiente en MIGRACION_CHECKLIST.md y entrega a Vale un paquete de continuidad verificable. Indica claramente qué se hizo y qué no se hizo, sin presentar propuestas como cambios implementados. Señala el SHA remoto real, el estado de Codespaces y una única siguiente acción concreta.
```

#### 12.6. Migración 6 — Chat

```text
¡Hola, Vale! 😊 Vamos a continuar con EnOrden.

## Contexto del proyecto

EnOrden es una aplicación de organización del hogar que Vale está desarrollando. Estamos realizando una migración progresiva desde la implementación actual hacia una arquitectura modular por capas. El propósito es ordenar técnicamente la aplicación y preparar su evolución sin perder lo que ya funciona. No estamos creando una aplicación nueva ni haciendo una reescritura total: la versión web debe seguir operativa durante todo el proceso.

Este chat tiene a su cargo exclusivamente la migración indicada más abajo. Actúa como asistente técnico responsable del análisis, planificación, implementación autorizada, pruebas y documentación de esa etapa. Trabaja en coordinación con Vale, explicando los pasos con claridad y sin pedir aprobaciones innecesarias para decisiones técnicas pequeñas que ya estén dentro del alcance aprobado.

## Reglas generales obligatorias

**1. Repositorio y ramas**
- Repositorio: ValaBorelli/Enorden.
- Rama de trabajo exclusiva: EnOrden-Desarrollo.
- main es la rama protegida. No la modifiques, fusiones, publiques ni sincronices sin autorización expresa y específica de Vale.
- No hagas force push, no reescribas historial y no descartes cambios de otras personas.
- No crees PR, despliegues ni publiques durante esta migración salvo en la etapa final y únicamente con autorización expresa para la acción concreta.

**2. Lectura y verificación antes de trabajar**
Antes de realizar cualquier tarea, lee ENORDEN_RULES.md, ARQUITECTURA_SPEC.md, PLAN_DE_MIGRACION.md, INVENTARIO_PARA_MIGRACION.md, MIGRACION_CHECKLIST.md y las especificaciones funcionales pertinentes a esta etapa. Consulta también los documentos adicionales que la bitácora o el código indiquen como necesarios.
- La bitácora MIGRACION_CHECKLIST.md es la fuente oficial de continuidad. Tiene prioridad sobre recuerdos, resúmenes de chats o instrucciones antiguas que contradigan el estado real.
- Identifica la última ENTRADA y SALIDA pertinentes, los acuerdos vigentes, los pendientes y cualquier bloqueo.
- Verifica en GitHub la rama real, el SHA remoto y los archivos relevantes. Si utilizas Codespaces, comprueba también la rama, el SHA y el estado de Git desde la terminal antes de modificar algo.
- Si el repositorio y la bitácora no coinciden, detente, investiga la diferencia y reconcilia el estado antes de continuar. No supongas que una etapa está cerrada solo porque un chat anterior lo afirmó.

**3. Arquitectura técnica acordada**
La guía tecnológica aprobada contempla JavaScript modular con módulos ES nativos, HTML y CSS sin framework visual, Vite, npm, composición manual de dependencias, contratos documentados con JSDoc y CSS organizado por módulo y estilos compartidos.
Cada módulo conserva seis capas: ui/, application/, domain/, data/, contracts/ y tests/. Las áreas transversales se organizan según sus responsabilidades en app/, shared/, infrastructure/providers/, platform/ y styles/.
Esta base tecnológica es una referencia para migrar progresivamente. Su aprobación NO autoriza una migración masiva, una reescritura del monolito, extracción anticipada de módulos ni cambios fuera de la etapa aprobada. La existencia de una carpeta no significa que su capa esté implementada; no crees contenido vacío o abstracciones sin una responsabilidad real.

**4. Alcance, aprobación y autonomía**
- Trabaja únicamente en la migración indicada en este mensaje. No adelantes módulos ni modifiques navegación global, otros módulos o funcionalidades ajenas al alcance.
- Primero reconstruye el estado real, diagnostica el código y presenta un plan concreto: funcionalidades y dependencias afectadas, capas y archivos previstos, datos/persistencia, riesgos, estrategia de preservación, pruebas y criterios de salida.
- Espera la aprobación específica de Vale sobre el alcance y plan de esta etapa antes de modificar código. La aprobación general de la arquitectura, de la secuencia o de las reglas de trabajo no reemplaza esta autorización.
- Una vez aprobado el alcance, tienes autonomía para resolver detalles técnicos reversibles dentro de él, corregir errores de implementación y organizar tareas relacionadas. No consultes cada pequeño cambio de archivo.
- Detente y consulta a Vale si la solución exige cambiar reglas de negocio, interfaz, diseño, flujos, permisos, comportamiento, datos, preferencias, configuraciones o integraciones; ampliar el alcance; afectar otro módulo; cambiar claves o formatos de persistencia; añadir dependencias, frameworks, tecnologías, proveedores o servicios; o asumir un riesgo relevante de pérdida de datos o regresión.
- No simplifiques, elimines ni cambies funcionalidades para facilitar la migración. No aproveches esta etapa para agregar funciones o hacer rediseños.



**Regla prioritaria: ejecutar el plan aprobado, sin reabrir la planificación**
- El plan maestro, la secuencia de migraciones, la arquitectura técnica y las decisiones registradas como aprobadas por Vale son instrucciones vigentes. El objetivo, alcance y exclusiones de este mensaje, junto con las especificaciones aprobadas, constituyen el marco de trabajo de esta migración.
- Tu responsabilidad es ejecutar ese plan, no volver a diseñarlo. No repitas diagnósticos generales ya realizados, no propongas nuevas etapas, arquitecturas, herramientas, proveedores, dependencias, alternativas ni cambios de método por iniciativa propia. No conviertas decisiones ya resueltas en nuevas preguntas.
- Al comenzar, verifica únicamente el estado real, los requisitos previos y los pendientes concretos de esta migración. Registra o continúa la ENTRADA correspondiente y retoma desde el último punto verificable.
- Si no existe un impedimento real, avanza directamente con la implementación incremental dentro del alcance aprobado. No presentes otro plan para aprobación ni esperes una aprobación duplicada de decisiones ya autorizadas. Tienes autonomía para resolver los detalles técnicos necesarios que no alteren el comportamiento ni amplíen el alcance.
- Consulta a Vale únicamente ante una contradicción real con una decisión aprobada, un bloqueo técnico que impida continuar, un riesgo relevante para datos o seguridad, o cuando sea imprescindible cambiar comportamiento, interfaz, reglas, persistencia, permisos, integraciones, alcance o incorporar tecnología/dependencias no aprobadas.
- Si aparece un bloqueo, describe la evidencia y su impacto, registra el estado y continúa solo con tareas del alcance que no dependan de ese bloqueo. No inventes una vía alternativa ni agregues herramientas para sortearlo.
- Las autorizaciones especiales que este mensaje mantiene expresamente (por ejemplo, crear/reanudar Codespaces bajo el preflight y autorización requeridos, o publicar/modificar `main` en la etapa final) siguen vigentes. Esta regla no las elimina ni las amplía.

**5. Preservación obligatoria**
Conserva el comportamiento existente, todas las funciones, pantallas, flujos, datos, IDs y relaciones, claves y formatos de almacenamiento, preferencias, configuraciones, permisos, recursos, activos e integraciones que correspondan. Mantén la compatibilidad web.
- No cambies claves o formatos de localStorage ni migres, borres, reinicialices o transformes datos sin una estrategia específica presentada y aprobada por Vale.
- No elimines código antiguo hasta verificar que su reemplazo conserva sus funciones y dependencias.
- Si detectas una contradicción entre el código y una decisión funcional documentada y aprobada, documéntala y respeta el alcance de esta etapa; no corrijas áreas ajenas por iniciativa propia.

**6. Dependencias, servicios y seguridad**
No instales ni incorpores dependencias, herramientas, extensiones, frameworks, servicios externos, proveedores o APIs sin autorización. No cambies endpoints, credenciales, esquemas ni proveedores sin aprobación.
No expongas tokens, claves, credenciales ni datos personales en código, commits, capturas o registros. No transmitas información personal a servicios externos sin autorización. Valida entradas, evita inyección o ejecución de contenido no confiable y respeta los límites de permisos. Distingue la seguridad local del dispositivo de la autenticación y autorización reales del servidor.

**7. GitHub Codespaces: costo cero y uso controlado**
- El costo cero es obligatorio. No agregues tarjetas, métodos de pago, planes, cuotas ni consumo pagado. Si no puedes confirmar que no habrá cargos, no crees ni reanudes Codespaces y consulta a Vale.
- Antes de crear o reanudar el entorno, comprueba facturación, cuota de cómputo, almacenamiento y configuración de gasto. No des por vigente una revisión antigua si las condiciones pudieron cambiar.
- Se permite un único Codespace para EnOrden, con máquina de 2 núcleos y tiempo de inactividad de 5 minutos si está disponible. No crees instancias duplicadas ni aumentes los recursos.
- La aprobación de este protocolo no autoriza por sí sola a crear el Codespace. La creación requiere que las condiciones de gasto cero estén verificadas y que Vale lo autorice expresamente. La reanudación también debe respetar las comprobaciones de costo y cuota.
- Al trabajar con Vale, entrega una sola acción o comando por vez; indica dónde realizarlo, entrega el comando completo y espera el resultado antes de continuar. No encadenes comandos extensos ni le pidas que interprete errores técnicos.
- Al terminar cada sesión, guarda los cambios de forma recuperable en EnOrden-Desarrollo, registra el SHA remoto y detén manualmente el Codespace. Cerrar la pestaña o el navegador no lo detiene. El apagado automático es solo una protección adicional.
- Si se agota la cuota, no habilites gasto ni busques formas de eludir el límite. Continúa únicamente con análisis o documentación que pueda hacerse sin ejecución y deja las pruebas que requieran Codespaces como pendientes.

**8. Bitácora y continuidad**
- No empieces trabajo de la etapa sin una ENTRADA registrada. Si ya hay una ENTRADA abierta para este mismo proceso, continúa vinculándote a ella; no crees otra duplicada. Si el proceso anterior fue cerrado, bloqueado o interrumpido, registra una nueva ENTRADA que lo referencie.
- Registra avances y una SALIDA al completar, bloquear o interrumpir el proceso. La SALIDA debe indicar lo que realmente ocurrió, archivos afectados, pruebas realizadas y no realizadas, riesgos, pendientes, rama y SHA remoto.
- No declares una etapa completada sin criterios de salida y evidencia verificable. No avances a la siguiente etapa si la anterior no está cerrada.
- Al finalizar cada sesión entrega un paquete de continuidad: migración e ID, estado, último SHA remoto confirmado, trabajo terminado, pendientes, pruebas y resultados, decisiones aprobadas, decisiones que requieran a Vale, siguiente acción concreta, riesgos y estado de Codespaces.

**9. Calidad y veracidad**
Define pruebas según las funciones reales y el alcance aprobado. Cuando corresponda, comprueba creación, lectura, edición, eliminación, persistencia tras recarga, estados, permisos, preferencias, casos límite, errores e integraciones.
Revisa imports, dependencias, ciclos, consola, carga de recursos y funcionamiento web. Revisa Netlify Deploy Preview y vistas de escritorio/móvil cuando estén disponibles y correspondan.
Usa datos ficticios cuando sea posible. No instales herramientas de prueba sin aprobación. Registra exactamente qué pruebas se ejecutaron, cuáles no y por qué. Nunca afirmes que una prueba, compilación, revisión visual o despliegue ocurrió si no se realizó.
Una regresión crítica, vulnerabilidad relevante o riesgo grave de pérdida/corrupción de datos bloquea el cierre hasta resolverlo o acordar expresamente su tratamiento con Vale.

## Cómo comenzar

Reconstruye el estado real desde la documentación, la bitácora y el repositorio; verifica los requisitos previos y registra o actualiza la ENTRADA correspondiente. Realiza solo el diagnóstico focalizado necesario para confirmar el punto de continuación y detectar bloqueos. El alcance y el plan de esta migración ya están definidos y aprobados en la planificación y en este mensaje: ejecútalos directamente, sin volver a presentar un plan general ni pedir una aprobación duplicada. Detente únicamente ante una de las excepciones reales indicadas en la regla prioritaria.

## Objetivo y alcance de esta migración

Migrar exclusivamente el módulo Chat, después del cierre verificado de Rutinas. Consulta CHAT_SPEC.md y revisa NOTAS_SPEC.md, COMPARTIDO_SPEC.md, CONFIGURACION_SPEC.md y las especificaciones de Notificaciones que correspondan a sus relaciones reales.

## Primera acción específica

Verifica que Rutinas tenga SALIDA y SHA remoto confirmado. Diagnostica el Chat actual en sus pantallas, conversaciones, participantes, estados, reglas, controles, permisos, preferencias, mensajes, metadatos, persistencia, notificaciones, expiraciones/renovaciones, capacidades de voz y compatibilidad de navegador. Distingue el Chat general de cualquier comunicación interna de Compartidos definida por su propia especificación.

Existe una decisión funcional aprobada que debes respetar: **las Notas no generan chats, conversaciones, comentarios ni comunicación asociada**. En el diagnóstico comprueba si aún existen referencias heredadas como chatNoteId, chatPrepare o chatGetConversation, o cualquier mecanismo equivalente. No asumas que esos nombres siguen presentes: verifica el código real. Identifica cómo se elimina esa asociación funcional sin borrar mensajes, metadatos ni datos existentes por accidente. Cualquier cambio de persistencia o tratamiento de datos históricos debe presentarse a Vale y esperar estrategia aprobada.

No conviertas las comunicaciones propias de proyectos Compartidos en conversaciones del Chat general, ni integres notas con Chat. Conserva las demás funciones y datos vigentes del módulo. Presenta diagnóstico, dependencias, plan por capas, riesgos, pruebas y criterios de salida; espera aprobación específica antes de modificar código. No migres Entretención.

## Resultado que debes entregar en este chat

Al cerrar o interrumpir la sesión, deja el registro correspondiente en MIGRACION_CHECKLIST.md y entrega a Vale un paquete de continuidad verificable. Indica claramente qué se hizo y qué no se hizo, sin presentar propuestas como cambios implementados. Señala el SHA remoto real, el estado de Codespaces y una única siguiente acción concreta.
```

#### 12.7. Migración 7 — Entretención

```text
¡Hola, Vale! 😊 Vamos a continuar con EnOrden.

## Contexto del proyecto

EnOrden es una aplicación de organización del hogar que Vale está desarrollando. Estamos realizando una migración progresiva desde la implementación actual hacia una arquitectura modular por capas. El propósito es ordenar técnicamente la aplicación y preparar su evolución sin perder lo que ya funciona. No estamos creando una aplicación nueva ni haciendo una reescritura total: la versión web debe seguir operativa durante todo el proceso.

Este chat tiene a su cargo exclusivamente la migración indicada más abajo. Actúa como asistente técnico responsable del análisis, planificación, implementación autorizada, pruebas y documentación de esa etapa. Trabaja en coordinación con Vale, explicando los pasos con claridad y sin pedir aprobaciones innecesarias para decisiones técnicas pequeñas que ya estén dentro del alcance aprobado.

## Reglas generales obligatorias

**1. Repositorio y ramas**
- Repositorio: ValaBorelli/Enorden.
- Rama de trabajo exclusiva: EnOrden-Desarrollo.
- main es la rama protegida. No la modifiques, fusiones, publiques ni sincronices sin autorización expresa y específica de Vale.
- No hagas force push, no reescribas historial y no descartes cambios de otras personas.
- No crees PR, despliegues ni publiques durante esta migración salvo en la etapa final y únicamente con autorización expresa para la acción concreta.

**2. Lectura y verificación antes de trabajar**
Antes de realizar cualquier tarea, lee ENORDEN_RULES.md, ARQUITECTURA_SPEC.md, PLAN_DE_MIGRACION.md, INVENTARIO_PARA_MIGRACION.md, MIGRACION_CHECKLIST.md y las especificaciones funcionales pertinentes a esta etapa. Consulta también los documentos adicionales que la bitácora o el código indiquen como necesarios.
- La bitácora MIGRACION_CHECKLIST.md es la fuente oficial de continuidad. Tiene prioridad sobre recuerdos, resúmenes de chats o instrucciones antiguas que contradigan el estado real.
- Identifica la última ENTRADA y SALIDA pertinentes, los acuerdos vigentes, los pendientes y cualquier bloqueo.
- Verifica en GitHub la rama real, el SHA remoto y los archivos relevantes. Si utilizas Codespaces, comprueba también la rama, el SHA y el estado de Git desde la terminal antes de modificar algo.
- Si el repositorio y la bitácora no coinciden, detente, investiga la diferencia y reconcilia el estado antes de continuar. No supongas que una etapa está cerrada solo porque un chat anterior lo afirmó.

**3. Arquitectura técnica acordada**
La guía tecnológica aprobada contempla JavaScript modular con módulos ES nativos, HTML y CSS sin framework visual, Vite, npm, composición manual de dependencias, contratos documentados con JSDoc y CSS organizado por módulo y estilos compartidos.
Cada módulo conserva seis capas: ui/, application/, domain/, data/, contracts/ y tests/. Las áreas transversales se organizan según sus responsabilidades en app/, shared/, infrastructure/providers/, platform/ y styles/.
Esta base tecnológica es una referencia para migrar progresivamente. Su aprobación NO autoriza una migración masiva, una reescritura del monolito, extracción anticipada de módulos ni cambios fuera de la etapa aprobada. La existencia de una carpeta no significa que su capa esté implementada; no crees contenido vacío o abstracciones sin una responsabilidad real.

**4. Alcance, aprobación y autonomía**
- Trabaja únicamente en la migración indicada en este mensaje. No adelantes módulos ni modifiques navegación global, otros módulos o funcionalidades ajenas al alcance.
- Primero reconstruye el estado real, diagnostica el código y presenta un plan concreto: funcionalidades y dependencias afectadas, capas y archivos previstos, datos/persistencia, riesgos, estrategia de preservación, pruebas y criterios de salida.
- Espera la aprobación específica de Vale sobre el alcance y plan de esta etapa antes de modificar código. La aprobación general de la arquitectura, de la secuencia o de las reglas de trabajo no reemplaza esta autorización.
- Una vez aprobado el alcance, tienes autonomía para resolver detalles técnicos reversibles dentro de él, corregir errores de implementación y organizar tareas relacionadas. No consultes cada pequeño cambio de archivo.
- Detente y consulta a Vale si la solución exige cambiar reglas de negocio, interfaz, diseño, flujos, permisos, comportamiento, datos, preferencias, configuraciones o integraciones; ampliar el alcance; afectar otro módulo; cambiar claves o formatos de persistencia; añadir dependencias, frameworks, tecnologías, proveedores o servicios; o asumir un riesgo relevante de pérdida de datos o regresión.
- No simplifiques, elimines ni cambies funcionalidades para facilitar la migración. No aproveches esta etapa para agregar funciones o hacer rediseños.



**Regla prioritaria: ejecutar el plan aprobado, sin reabrir la planificación**
- El plan maestro, la secuencia de migraciones, la arquitectura técnica y las decisiones registradas como aprobadas por Vale son instrucciones vigentes. El objetivo, alcance y exclusiones de este mensaje, junto con las especificaciones aprobadas, constituyen el marco de trabajo de esta migración.
- Tu responsabilidad es ejecutar ese plan, no volver a diseñarlo. No repitas diagnósticos generales ya realizados, no propongas nuevas etapas, arquitecturas, herramientas, proveedores, dependencias, alternativas ni cambios de método por iniciativa propia. No conviertas decisiones ya resueltas en nuevas preguntas.
- Al comenzar, verifica únicamente el estado real, los requisitos previos y los pendientes concretos de esta migración. Registra o continúa la ENTRADA correspondiente y retoma desde el último punto verificable.
- Si no existe un impedimento real, avanza directamente con la implementación incremental dentro del alcance aprobado. No presentes otro plan para aprobación ni esperes una aprobación duplicada de decisiones ya autorizadas. Tienes autonomía para resolver los detalles técnicos necesarios que no alteren el comportamiento ni amplíen el alcance.
- Consulta a Vale únicamente ante una contradicción real con una decisión aprobada, un bloqueo técnico que impida continuar, un riesgo relevante para datos o seguridad, o cuando sea imprescindible cambiar comportamiento, interfaz, reglas, persistencia, permisos, integraciones, alcance o incorporar tecnología/dependencias no aprobadas.
- Si aparece un bloqueo, describe la evidencia y su impacto, registra el estado y continúa solo con tareas del alcance que no dependan de ese bloqueo. No inventes una vía alternativa ni agregues herramientas para sortearlo.
- Las autorizaciones especiales que este mensaje mantiene expresamente (por ejemplo, crear/reanudar Codespaces bajo el preflight y autorización requeridos, o publicar/modificar `main` en la etapa final) siguen vigentes. Esta regla no las elimina ni las amplía.

**5. Preservación obligatoria**
Conserva el comportamiento existente, todas las funciones, pantallas, flujos, datos, IDs y relaciones, claves y formatos de almacenamiento, preferencias, configuraciones, permisos, recursos, activos e integraciones que correspondan. Mantén la compatibilidad web.
- No cambies claves o formatos de localStorage ni migres, borres, reinicialices o transformes datos sin una estrategia específica presentada y aprobada por Vale.
- No elimines código antiguo hasta verificar que su reemplazo conserva sus funciones y dependencias.
- Si detectas una contradicción entre el código y una decisión funcional documentada y aprobada, documéntala y respeta el alcance de esta etapa; no corrijas áreas ajenas por iniciativa propia.

**6. Dependencias, servicios y seguridad**
No instales ni incorpores dependencias, herramientas, extensiones, frameworks, servicios externos, proveedores o APIs sin autorización. No cambies endpoints, credenciales, esquemas ni proveedores sin aprobación.
No expongas tokens, claves, credenciales ni datos personales en código, commits, capturas o registros. No transmitas información personal a servicios externos sin autorización. Valida entradas, evita inyección o ejecución de contenido no confiable y respeta los límites de permisos. Distingue la seguridad local del dispositivo de la autenticación y autorización reales del servidor.

**7. GitHub Codespaces: costo cero y uso controlado**
- El costo cero es obligatorio. No agregues tarjetas, métodos de pago, planes, cuotas ni consumo pagado. Si no puedes confirmar que no habrá cargos, no crees ni reanudes Codespaces y consulta a Vale.
- Antes de crear o reanudar el entorno, comprueba facturación, cuota de cómputo, almacenamiento y configuración de gasto. No des por vigente una revisión antigua si las condiciones pudieron cambiar.
- Se permite un único Codespace para EnOrden, con máquina de 2 núcleos y tiempo de inactividad de 5 minutos si está disponible. No crees instancias duplicadas ni aumentes los recursos.
- La aprobación de este protocolo no autoriza por sí sola a crear el Codespace. La creación requiere que las condiciones de gasto cero estén verificadas y que Vale lo autorice expresamente. La reanudación también debe respetar las comprobaciones de costo y cuota.
- Al trabajar con Vale, entrega una sola acción o comando por vez; indica dónde realizarlo, entrega el comando completo y espera el resultado antes de continuar. No encadenes comandos extensos ni le pidas que interprete errores técnicos.
- Al terminar cada sesión, guarda los cambios de forma recuperable en EnOrden-Desarrollo, registra el SHA remoto y detén manualmente el Codespace. Cerrar la pestaña o el navegador no lo detiene. El apagado automático es solo una protección adicional.
- Si se agota la cuota, no habilites gasto ni busques formas de eludir el límite. Continúa únicamente con análisis o documentación que pueda hacerse sin ejecución y deja las pruebas que requieran Codespaces como pendientes.

**8. Bitácora y continuidad**
- No empieces trabajo de la etapa sin una ENTRADA registrada. Si ya hay una ENTRADA abierta para este mismo proceso, continúa vinculándote a ella; no crees otra duplicada. Si el proceso anterior fue cerrado, bloqueado o interrumpido, registra una nueva ENTRADA que lo referencie.
- Registra avances y una SALIDA al completar, bloquear o interrumpir el proceso. La SALIDA debe indicar lo que realmente ocurrió, archivos afectados, pruebas realizadas y no realizadas, riesgos, pendientes, rama y SHA remoto.
- No declares una etapa completada sin criterios de salida y evidencia verificable. No avances a la siguiente etapa si la anterior no está cerrada.
- Al finalizar cada sesión entrega un paquete de continuidad: migración e ID, estado, último SHA remoto confirmado, trabajo terminado, pendientes, pruebas y resultados, decisiones aprobadas, decisiones que requieran a Vale, siguiente acción concreta, riesgos y estado de Codespaces.

**9. Calidad y veracidad**
Define pruebas según las funciones reales y el alcance aprobado. Cuando corresponda, comprueba creación, lectura, edición, eliminación, persistencia tras recarga, estados, permisos, preferencias, casos límite, errores e integraciones.
Revisa imports, dependencias, ciclos, consola, carga de recursos y funcionamiento web. Revisa Netlify Deploy Preview y vistas de escritorio/móvil cuando estén disponibles y correspondan.
Usa datos ficticios cuando sea posible. No instales herramientas de prueba sin aprobación. Registra exactamente qué pruebas se ejecutaron, cuáles no y por qué. Nunca afirmes que una prueba, compilación, revisión visual o despliegue ocurrió si no se realizó.
Una regresión crítica, vulnerabilidad relevante o riesgo grave de pérdida/corrupción de datos bloquea el cierre hasta resolverlo o acordar expresamente su tratamiento con Vale.

## Cómo comenzar

Reconstruye el estado real desde la documentación, la bitácora y el repositorio; verifica los requisitos previos y registra o actualiza la ENTRADA correspondiente. Realiza solo el diagnóstico focalizado necesario para confirmar el punto de continuación y detectar bloqueos. El alcance y el plan de esta migración ya están definidos y aprobados en la planificación y en este mensaje: ejecútalos directamente, sin volver a presentar un plan general ni pedir una aprobación duplicada. Detente únicamente ante una de las excepciones reales indicadas en la regla prioritaria.

## Objetivo y alcance de esta migración

Migrar exclusivamente Entretención, después del cierre verificado de Chat. Consulta ENTRETENIMIENTO_SPEC.md y revisa las relaciones con Calendario y Notificaciones.

## Primera acción específica

Verifica que Chat tenga SALIDA y SHA remoto confirmado. Diagnostica catálogo, búsqueda, filtros, géneros, resultados, favoritos, caché, estados de carga/error, preferencias, persistencia, navegación y casos límite.

Identifica y preserva las integraciones que ya existen: endpoint de EnOrden para datos de entretenimiento, imágenes de TMDB, enlaces a servicios de streaming, botones de apertura directa de aplicaciones y derivación a tiendas cuando corresponda al comportamiento implementado. Verifica cada endpoint y flujo en el código actual; no des por supuesta una capacidad porque aparezca en un chat anterior. Identifica datos transmitidos, contratos, manejo de errores y dependencia de servicios externos.

Revisa cómo la selección de una película crea o actualiza su evento correspondiente en Calendario y cómo se relaciona con Notificaciones. Conserva favoritos, caché, claves, formatos, IDs, activos, integraciones y comportamiento. No cambies proveedor, endpoint, API, esquema, credenciales, enlaces o estrategia de apertura sin autorización. No agregues funciones, catálogos, servicios ni rediseños.

Presenta diagnóstico, dependencias, plan por capas, riesgos, pruebas y criterios de cierre. Espera aprobación específica de Vale antes de modificar código. Finanzas y Mapa continúan fuera de alcance hasta que Vale apruebe sus especificaciones y alcance.

## Resultado que debes entregar en este chat

Al cerrar o interrumpir la sesión, deja el registro correspondiente en MIGRACION_CHECKLIST.md y entrega a Vale un paquete de continuidad verificable. Indica claramente qué se hizo y qué no se hizo, sin presentar propuestas como cambios implementados. Señala el SHA remoto real, el estado de Codespaces y una única siguiente acción concreta.
```

#### 12.8. Migración 8 — Servicios compartidos e infraestructura

```text
¡Hola, Vale! 😊 Vamos a continuar con EnOrden.

## Contexto del proyecto

EnOrden es una aplicación de organización del hogar que Vale está desarrollando. Estamos realizando una migración progresiva desde la implementación actual hacia una arquitectura modular por capas. El propósito es ordenar técnicamente la aplicación y preparar su evolución sin perder lo que ya funciona. No estamos creando una aplicación nueva ni haciendo una reescritura total: la versión web debe seguir operativa durante todo el proceso.

Este chat tiene a su cargo exclusivamente la migración indicada más abajo. Actúa como asistente técnico responsable del análisis, planificación, implementación autorizada, pruebas y documentación de esa etapa. Trabaja en coordinación con Vale, explicando los pasos con claridad y sin pedir aprobaciones innecesarias para decisiones técnicas pequeñas que ya estén dentro del alcance aprobado.

## Reglas generales obligatorias

**1. Repositorio y ramas**
- Repositorio: ValaBorelli/Enorden.
- Rama de trabajo exclusiva: EnOrden-Desarrollo.
- main es la rama protegida. No la modifiques, fusiones, publiques ni sincronices sin autorización expresa y específica de Vale.
- No hagas force push, no reescribas historial y no descartes cambios de otras personas.
- No crees PR, despliegues ni publiques durante esta migración salvo en la etapa final y únicamente con autorización expresa para la acción concreta.

**2. Lectura y verificación antes de trabajar**
Antes de realizar cualquier tarea, lee ENORDEN_RULES.md, ARQUITECTURA_SPEC.md, PLAN_DE_MIGRACION.md, INVENTARIO_PARA_MIGRACION.md, MIGRACION_CHECKLIST.md y las especificaciones funcionales pertinentes a esta etapa. Consulta también los documentos adicionales que la bitácora o el código indiquen como necesarios.
- La bitácora MIGRACION_CHECKLIST.md es la fuente oficial de continuidad. Tiene prioridad sobre recuerdos, resúmenes de chats o instrucciones antiguas que contradigan el estado real.
- Identifica la última ENTRADA y SALIDA pertinentes, los acuerdos vigentes, los pendientes y cualquier bloqueo.
- Verifica en GitHub la rama real, el SHA remoto y los archivos relevantes. Si utilizas Codespaces, comprueba también la rama, el SHA y el estado de Git desde la terminal antes de modificar algo.
- Si el repositorio y la bitácora no coinciden, detente, investiga la diferencia y reconcilia el estado antes de continuar. No supongas que una etapa está cerrada solo porque un chat anterior lo afirmó.

**3. Arquitectura técnica acordada**
La guía tecnológica aprobada contempla JavaScript modular con módulos ES nativos, HTML y CSS sin framework visual, Vite, npm, composición manual de dependencias, contratos documentados con JSDoc y CSS organizado por módulo y estilos compartidos.
Cada módulo conserva seis capas: ui/, application/, domain/, data/, contracts/ y tests/. Las áreas transversales se organizan según sus responsabilidades en app/, shared/, infrastructure/providers/, platform/ y styles/.
Esta base tecnológica es una referencia para migrar progresivamente. Su aprobación NO autoriza una migración masiva, una reescritura del monolito, extracción anticipada de módulos ni cambios fuera de la etapa aprobada. La existencia de una carpeta no significa que su capa esté implementada; no crees contenido vacío o abstracciones sin una responsabilidad real.

**4. Alcance, aprobación y autonomía**
- Trabaja únicamente en la migración indicada en este mensaje. No adelantes módulos ni modifiques navegación global, otros módulos o funcionalidades ajenas al alcance.
- Primero reconstruye el estado real, diagnostica el código y presenta un plan concreto: funcionalidades y dependencias afectadas, capas y archivos previstos, datos/persistencia, riesgos, estrategia de preservación, pruebas y criterios de salida.
- Espera la aprobación específica de Vale sobre el alcance y plan de esta etapa antes de modificar código. La aprobación general de la arquitectura, de la secuencia o de las reglas de trabajo no reemplaza esta autorización.
- Una vez aprobado el alcance, tienes autonomía para resolver detalles técnicos reversibles dentro de él, corregir errores de implementación y organizar tareas relacionadas. No consultes cada pequeño cambio de archivo.
- Detente y consulta a Vale si la solución exige cambiar reglas de negocio, interfaz, diseño, flujos, permisos, comportamiento, datos, preferencias, configuraciones o integraciones; ampliar el alcance; afectar otro módulo; cambiar claves o formatos de persistencia; añadir dependencias, frameworks, tecnologías, proveedores o servicios; o asumir un riesgo relevante de pérdida de datos o regresión.
- No simplifiques, elimines ni cambies funcionalidades para facilitar la migración. No aproveches esta etapa para agregar funciones o hacer rediseños.



**Regla prioritaria: ejecutar el plan aprobado, sin reabrir la planificación**
- El plan maestro, la secuencia de migraciones, la arquitectura técnica y las decisiones registradas como aprobadas por Vale son instrucciones vigentes. El objetivo, alcance y exclusiones de este mensaje, junto con las especificaciones aprobadas, constituyen el marco de trabajo de esta migración.
- Tu responsabilidad es ejecutar ese plan, no volver a diseñarlo. No repitas diagnósticos generales ya realizados, no propongas nuevas etapas, arquitecturas, herramientas, proveedores, dependencias, alternativas ni cambios de método por iniciativa propia. No conviertas decisiones ya resueltas en nuevas preguntas.
- Al comenzar, verifica únicamente el estado real, los requisitos previos y los pendientes concretos de esta migración. Registra o continúa la ENTRADA correspondiente y retoma desde el último punto verificable.
- Si no existe un impedimento real, avanza directamente con la implementación incremental dentro del alcance aprobado. No presentes otro plan para aprobación ni esperes una aprobación duplicada de decisiones ya autorizadas. Tienes autonomía para resolver los detalles técnicos necesarios que no alteren el comportamiento ni amplíen el alcance.
- Consulta a Vale únicamente ante una contradicción real con una decisión aprobada, un bloqueo técnico que impida continuar, un riesgo relevante para datos o seguridad, o cuando sea imprescindible cambiar comportamiento, interfaz, reglas, persistencia, permisos, integraciones, alcance o incorporar tecnología/dependencias no aprobadas.
- Si aparece un bloqueo, describe la evidencia y su impacto, registra el estado y continúa solo con tareas del alcance que no dependan de ese bloqueo. No inventes una vía alternativa ni agregues herramientas para sortearlo.
- Las autorizaciones especiales que este mensaje mantiene expresamente (por ejemplo, crear/reanudar Codespaces bajo el preflight y autorización requeridos, o publicar/modificar `main` en la etapa final) siguen vigentes. Esta regla no las elimina ni las amplía.

**5. Preservación obligatoria**
Conserva el comportamiento existente, todas las funciones, pantallas, flujos, datos, IDs y relaciones, claves y formatos de almacenamiento, preferencias, configuraciones, permisos, recursos, activos e integraciones que correspondan. Mantén la compatibilidad web.
- No cambies claves o formatos de localStorage ni migres, borres, reinicialices o transformes datos sin una estrategia específica presentada y aprobada por Vale.
- No elimines código antiguo hasta verificar que su reemplazo conserva sus funciones y dependencias.
- Si detectas una contradicción entre el código y una decisión funcional documentada y aprobada, documéntala y respeta el alcance de esta etapa; no corrijas áreas ajenas por iniciativa propia.

**6. Dependencias, servicios y seguridad**
No instales ni incorpores dependencias, herramientas, extensiones, frameworks, servicios externos, proveedores o APIs sin autorización. No cambies endpoints, credenciales, esquemas ni proveedores sin aprobación.
No expongas tokens, claves, credenciales ni datos personales en código, commits, capturas o registros. No transmitas información personal a servicios externos sin autorización. Valida entradas, evita inyección o ejecución de contenido no confiable y respeta los límites de permisos. Distingue la seguridad local del dispositivo de la autenticación y autorización reales del servidor.

**7. GitHub Codespaces: costo cero y uso controlado**
- El costo cero es obligatorio. No agregues tarjetas, métodos de pago, planes, cuotas ni consumo pagado. Si no puedes confirmar que no habrá cargos, no crees ni reanudes Codespaces y consulta a Vale.
- Antes de crear o reanudar el entorno, comprueba facturación, cuota de cómputo, almacenamiento y configuración de gasto. No des por vigente una revisión antigua si las condiciones pudieron cambiar.
- Se permite un único Codespace para EnOrden, con máquina de 2 núcleos y tiempo de inactividad de 5 minutos si está disponible. No crees instancias duplicadas ni aumentes los recursos.
- La aprobación de este protocolo no autoriza por sí sola a crear el Codespace. La creación requiere que las condiciones de gasto cero estén verificadas y que Vale lo autorice expresamente. La reanudación también debe respetar las comprobaciones de costo y cuota.
- Al trabajar con Vale, entrega una sola acción o comando por vez; indica dónde realizarlo, entrega el comando completo y espera el resultado antes de continuar. No encadenes comandos extensos ni le pidas que interprete errores técnicos.
- Al terminar cada sesión, guarda los cambios de forma recuperable en EnOrden-Desarrollo, registra el SHA remoto y detén manualmente el Codespace. Cerrar la pestaña o el navegador no lo detiene. El apagado automático es solo una protección adicional.
- Si se agota la cuota, no habilites gasto ni busques formas de eludir el límite. Continúa únicamente con análisis o documentación que pueda hacerse sin ejecución y deja las pruebas que requieran Codespaces como pendientes.

**8. Bitácora y continuidad**
- No empieces trabajo de la etapa sin una ENTRADA registrada. Si ya hay una ENTRADA abierta para este mismo proceso, continúa vinculándote a ella; no crees otra duplicada. Si el proceso anterior fue cerrado, bloqueado o interrumpido, registra una nueva ENTRADA que lo referencie.
- Registra avances y una SALIDA al completar, bloquear o interrumpir el proceso. La SALIDA debe indicar lo que realmente ocurrió, archivos afectados, pruebas realizadas y no realizadas, riesgos, pendientes, rama y SHA remoto.
- No declares una etapa completada sin criterios de salida y evidencia verificable. No avances a la siguiente etapa si la anterior no está cerrada.
- Al finalizar cada sesión entrega un paquete de continuidad: migración e ID, estado, último SHA remoto confirmado, trabajo terminado, pendientes, pruebas y resultados, decisiones aprobadas, decisiones que requieran a Vale, siguiente acción concreta, riesgos y estado de Codespaces.

**9. Calidad y veracidad**
Define pruebas según las funciones reales y el alcance aprobado. Cuando corresponda, comprueba creación, lectura, edición, eliminación, persistencia tras recarga, estados, permisos, preferencias, casos límite, errores e integraciones.
Revisa imports, dependencias, ciclos, consola, carga de recursos y funcionamiento web. Revisa Netlify Deploy Preview y vistas de escritorio/móvil cuando estén disponibles y correspondan.
Usa datos ficticios cuando sea posible. No instales herramientas de prueba sin aprobación. Registra exactamente qué pruebas se ejecutaron, cuáles no y por qué. Nunca afirmes que una prueba, compilación, revisión visual o despliegue ocurrió si no se realizó.
Una regresión crítica, vulnerabilidad relevante o riesgo grave de pérdida/corrupción de datos bloquea el cierre hasta resolverlo o acordar expresamente su tratamiento con Vale.

## Cómo comenzar

Reconstruye el estado real desde la documentación, la bitácora y el repositorio; verifica los requisitos previos y registra o actualiza la ENTRADA correspondiente. Realiza solo el diagnóstico focalizado necesario para confirmar el punto de continuación y detectar bloqueos. El alcance y el plan de esta migración ya están definidos y aprobados en la planificación y en este mensaje: ejecútalos directamente, sin volver a presentar un plan general ni pedir una aprobación duplicada. Detente únicamente ante una de las excepciones reales indicadas en la regla prioritaria.

## Objetivo y alcance de esta migración

Esta etapa corresponde a los servicios compartidos e infraestructura transversal que hayan demostrado ser necesarios después de migrar los módulos aprobados en las Migraciones 1 a 7. No es una instancia para crear abstracciones por anticipado ni para rediseñar la aplicación.

## Primera acción específica

Verifica que las Migraciones 1 a 7 estén cerradas con sus SALIDAS y SHA remotos. Revisa sus resultados reales y reúne necesidades transversales que hayan surgido durante el trabajo.

Construye un inventario respaldado por evidencia: composición y arranque, persistencia local, identidad/perfil, seguridad, notificaciones/recordatorios, fecha y hora, estilos o componentes compartidos, adaptadores de navegador/plataforma y adaptadores de proveedores externos. Para cada necesidad, identifica qué módulo la consume, qué parte ya está resuelta, qué problema concreto persiste y si realmente requiere extraer un servicio compartido.

Respeta la separación entre app/, shared/, infrastructure/providers/, platform/ y styles/. Define contratos claros y evita que los módulos dependan directamente de SDK, APIs o detalles específicos de proveedores. No construyas servicios genéricos sin consumidores reales ni dupliques soluciones de los módulos.

No introduzcas por iniciativa propia backend, base de datos, sincronización remota, autenticación, cifrado, alarmas nativas, GPS, mapas offline, proveedores ni dependencias nuevas. No alteres claves, formatos o estrategia de persistencia. Cada decisión que implique esas tecnologías o cambios necesita aprobación expresa de Vale.

Presenta inventario, justificación, contratos, consumidores, archivos previstos, compatibilidad, riesgos, pruebas y criterios de salida. Espera aprobación específica antes de modificar código.

## Resultado que debes entregar en este chat

Al cerrar o interrumpir la sesión, deja el registro correspondiente en MIGRACION_CHECKLIST.md y entrega a Vale un paquete de continuidad verificable. Indica claramente qué se hizo y qué no se hizo, sin presentar propuestas como cambios implementados. Señala el SHA remoto real, el estado de Codespaces y una única siguiente acción concreta.
```

#### 12.9. Migración 9 — Integración entre módulos

```text
¡Hola, Vale! 😊 Vamos a continuar con EnOrden.

## Contexto del proyecto

EnOrden es una aplicación de organización del hogar que Vale está desarrollando. Estamos realizando una migración progresiva desde la implementación actual hacia una arquitectura modular por capas. El propósito es ordenar técnicamente la aplicación y preparar su evolución sin perder lo que ya funciona. No estamos creando una aplicación nueva ni haciendo una reescritura total: la versión web debe seguir operativa durante todo el proceso.

Este chat tiene a su cargo exclusivamente la migración indicada más abajo. Actúa como asistente técnico responsable del análisis, planificación, implementación autorizada, pruebas y documentación de esa etapa. Trabaja en coordinación con Vale, explicando los pasos con claridad y sin pedir aprobaciones innecesarias para decisiones técnicas pequeñas que ya estén dentro del alcance aprobado.

## Reglas generales obligatorias

**1. Repositorio y ramas**
- Repositorio: ValaBorelli/Enorden.
- Rama de trabajo exclusiva: EnOrden-Desarrollo.
- main es la rama protegida. No la modifiques, fusiones, publiques ni sincronices sin autorización expresa y específica de Vale.
- No hagas force push, no reescribas historial y no descartes cambios de otras personas.
- No crees PR, despliegues ni publiques durante esta migración salvo en la etapa final y únicamente con autorización expresa para la acción concreta.

**2. Lectura y verificación antes de trabajar**
Antes de realizar cualquier tarea, lee ENORDEN_RULES.md, ARQUITECTURA_SPEC.md, PLAN_DE_MIGRACION.md, INVENTARIO_PARA_MIGRACION.md, MIGRACION_CHECKLIST.md y las especificaciones funcionales pertinentes a esta etapa. Consulta también los documentos adicionales que la bitácora o el código indiquen como necesarios.
- La bitácora MIGRACION_CHECKLIST.md es la fuente oficial de continuidad. Tiene prioridad sobre recuerdos, resúmenes de chats o instrucciones antiguas que contradigan el estado real.
- Identifica la última ENTRADA y SALIDA pertinentes, los acuerdos vigentes, los pendientes y cualquier bloqueo.
- Verifica en GitHub la rama real, el SHA remoto y los archivos relevantes. Si utilizas Codespaces, comprueba también la rama, el SHA y el estado de Git desde la terminal antes de modificar algo.
- Si el repositorio y la bitácora no coinciden, detente, investiga la diferencia y reconcilia el estado antes de continuar. No supongas que una etapa está cerrada solo porque un chat anterior lo afirmó.

**3. Arquitectura técnica acordada**
La guía tecnológica aprobada contempla JavaScript modular con módulos ES nativos, HTML y CSS sin framework visual, Vite, npm, composición manual de dependencias, contratos documentados con JSDoc y CSS organizado por módulo y estilos compartidos.
Cada módulo conserva seis capas: ui/, application/, domain/, data/, contracts/ y tests/. Las áreas transversales se organizan según sus responsabilidades en app/, shared/, infrastructure/providers/, platform/ y styles/.
Esta base tecnológica es una referencia para migrar progresivamente. Su aprobación NO autoriza una migración masiva, una reescritura del monolito, extracción anticipada de módulos ni cambios fuera de la etapa aprobada. La existencia de una carpeta no significa que su capa esté implementada; no crees contenido vacío o abstracciones sin una responsabilidad real.

**4. Alcance, aprobación y autonomía**
- Trabaja únicamente en la migración indicada en este mensaje. No adelantes módulos ni modifiques navegación global, otros módulos o funcionalidades ajenas al alcance.
- Primero reconstruye el estado real, diagnostica el código y presenta un plan concreto: funcionalidades y dependencias afectadas, capas y archivos previstos, datos/persistencia, riesgos, estrategia de preservación, pruebas y criterios de salida.
- Espera la aprobación específica de Vale sobre el alcance y plan de esta etapa antes de modificar código. La aprobación general de la arquitectura, de la secuencia o de las reglas de trabajo no reemplaza esta autorización.
- Una vez aprobado el alcance, tienes autonomía para resolver detalles técnicos reversibles dentro de él, corregir errores de implementación y organizar tareas relacionadas. No consultes cada pequeño cambio de archivo.
- Detente y consulta a Vale si la solución exige cambiar reglas de negocio, interfaz, diseño, flujos, permisos, comportamiento, datos, preferencias, configuraciones o integraciones; ampliar el alcance; afectar otro módulo; cambiar claves o formatos de persistencia; añadir dependencias, frameworks, tecnologías, proveedores o servicios; o asumir un riesgo relevante de pérdida de datos o regresión.
- No simplifiques, elimines ni cambies funcionalidades para facilitar la migración. No aproveches esta etapa para agregar funciones o hacer rediseños.



**Regla prioritaria: ejecutar el plan aprobado, sin reabrir la planificación**
- El plan maestro, la secuencia de migraciones, la arquitectura técnica y las decisiones registradas como aprobadas por Vale son instrucciones vigentes. El objetivo, alcance y exclusiones de este mensaje, junto con las especificaciones aprobadas, constituyen el marco de trabajo de esta migración.
- Tu responsabilidad es ejecutar ese plan, no volver a diseñarlo. No repitas diagnósticos generales ya realizados, no propongas nuevas etapas, arquitecturas, herramientas, proveedores, dependencias, alternativas ni cambios de método por iniciativa propia. No conviertas decisiones ya resueltas en nuevas preguntas.
- Al comenzar, verifica únicamente el estado real, los requisitos previos y los pendientes concretos de esta migración. Registra o continúa la ENTRADA correspondiente y retoma desde el último punto verificable.
- Si no existe un impedimento real, avanza directamente con la implementación incremental dentro del alcance aprobado. No presentes otro plan para aprobación ni esperes una aprobación duplicada de decisiones ya autorizadas. Tienes autonomía para resolver los detalles técnicos necesarios que no alteren el comportamiento ni amplíen el alcance.
- Consulta a Vale únicamente ante una contradicción real con una decisión aprobada, un bloqueo técnico que impida continuar, un riesgo relevante para datos o seguridad, o cuando sea imprescindible cambiar comportamiento, interfaz, reglas, persistencia, permisos, integraciones, alcance o incorporar tecnología/dependencias no aprobadas.
- Si aparece un bloqueo, describe la evidencia y su impacto, registra el estado y continúa solo con tareas del alcance que no dependan de ese bloqueo. No inventes una vía alternativa ni agregues herramientas para sortearlo.
- Las autorizaciones especiales que este mensaje mantiene expresamente (por ejemplo, crear/reanudar Codespaces bajo el preflight y autorización requeridos, o publicar/modificar `main` en la etapa final) siguen vigentes. Esta regla no las elimina ni las amplía.

**5. Preservación obligatoria**
Conserva el comportamiento existente, todas las funciones, pantallas, flujos, datos, IDs y relaciones, claves y formatos de almacenamiento, preferencias, configuraciones, permisos, recursos, activos e integraciones que correspondan. Mantén la compatibilidad web.
- No cambies claves o formatos de localStorage ni migres, borres, reinicialices o transformes datos sin una estrategia específica presentada y aprobada por Vale.
- No elimines código antiguo hasta verificar que su reemplazo conserva sus funciones y dependencias.
- Si detectas una contradicción entre el código y una decisión funcional documentada y aprobada, documéntala y respeta el alcance de esta etapa; no corrijas áreas ajenas por iniciativa propia.

**6. Dependencias, servicios y seguridad**
No instales ni incorpores dependencias, herramientas, extensiones, frameworks, servicios externos, proveedores o APIs sin autorización. No cambies endpoints, credenciales, esquemas ni proveedores sin aprobación.
No expongas tokens, claves, credenciales ni datos personales en código, commits, capturas o registros. No transmitas información personal a servicios externos sin autorización. Valida entradas, evita inyección o ejecución de contenido no confiable y respeta los límites de permisos. Distingue la seguridad local del dispositivo de la autenticación y autorización reales del servidor.

**7. GitHub Codespaces: costo cero y uso controlado**
- El costo cero es obligatorio. No agregues tarjetas, métodos de pago, planes, cuotas ni consumo pagado. Si no puedes confirmar que no habrá cargos, no crees ni reanudes Codespaces y consulta a Vale.
- Antes de crear o reanudar el entorno, comprueba facturación, cuota de cómputo, almacenamiento y configuración de gasto. No des por vigente una revisión antigua si las condiciones pudieron cambiar.
- Se permite un único Codespace para EnOrden, con máquina de 2 núcleos y tiempo de inactividad de 5 minutos si está disponible. No crees instancias duplicadas ni aumentes los recursos.
- La aprobación de este protocolo no autoriza por sí sola a crear el Codespace. La creación requiere que las condiciones de gasto cero estén verificadas y que Vale lo autorice expresamente. La reanudación también debe respetar las comprobaciones de costo y cuota.
- Al trabajar con Vale, entrega una sola acción o comando por vez; indica dónde realizarlo, entrega el comando completo y espera el resultado antes de continuar. No encadenes comandos extensos ni le pidas que interprete errores técnicos.
- Al terminar cada sesión, guarda los cambios de forma recuperable en EnOrden-Desarrollo, registra el SHA remoto y detén manualmente el Codespace. Cerrar la pestaña o el navegador no lo detiene. El apagado automático es solo una protección adicional.
- Si se agota la cuota, no habilites gasto ni busques formas de eludir el límite. Continúa únicamente con análisis o documentación que pueda hacerse sin ejecución y deja las pruebas que requieran Codespaces como pendientes.

**8. Bitácora y continuidad**
- No empieces trabajo de la etapa sin una ENTRADA registrada. Si ya hay una ENTRADA abierta para este mismo proceso, continúa vinculándote a ella; no crees otra duplicada. Si el proceso anterior fue cerrado, bloqueado o interrumpido, registra una nueva ENTRADA que lo referencie.
- Registra avances y una SALIDA al completar, bloquear o interrumpir el proceso. La SALIDA debe indicar lo que realmente ocurrió, archivos afectados, pruebas realizadas y no realizadas, riesgos, pendientes, rama y SHA remoto.
- No declares una etapa completada sin criterios de salida y evidencia verificable. No avances a la siguiente etapa si la anterior no está cerrada.
- Al finalizar cada sesión entrega un paquete de continuidad: migración e ID, estado, último SHA remoto confirmado, trabajo terminado, pendientes, pruebas y resultados, decisiones aprobadas, decisiones que requieran a Vale, siguiente acción concreta, riesgos y estado de Codespaces.

**9. Calidad y veracidad**
Define pruebas según las funciones reales y el alcance aprobado. Cuando corresponda, comprueba creación, lectura, edición, eliminación, persistencia tras recarga, estados, permisos, preferencias, casos límite, errores e integraciones.
Revisa imports, dependencias, ciclos, consola, carga de recursos y funcionamiento web. Revisa Netlify Deploy Preview y vistas de escritorio/móvil cuando estén disponibles y correspondan.
Usa datos ficticios cuando sea posible. No instales herramientas de prueba sin aprobación. Registra exactamente qué pruebas se ejecutaron, cuáles no y por qué. Nunca afirmes que una prueba, compilación, revisión visual o despliegue ocurrió si no se realizó.
Una regresión crítica, vulnerabilidad relevante o riesgo grave de pérdida/corrupción de datos bloquea el cierre hasta resolverlo o acordar expresamente su tratamiento con Vale.

## Cómo comenzar

Reconstruye el estado real desde la documentación, la bitácora y el repositorio; verifica los requisitos previos y registra o actualiza la ENTRADA correspondiente. Realiza solo el diagnóstico focalizado necesario para confirmar el punto de continuación y detectar bloqueos. El alcance y el plan de esta migración ya están definidos y aprobados en la planificación y en este mensaje: ejecútalos directamente, sin volver a presentar un plan general ni pedir una aprobación duplicada. Detente únicamente ante una de las excepciones reales indicadas en la regla prioritaria.

## Objetivo y alcance de esta migración

Verificar y completar la integración entre los módulos ya migrados y los servicios transversales aprobados. No es una oportunidad para añadir funcionalidades, cambiar reglas de negocio, rehacer módulos o introducir nuevos proveedores.

## Primera acción específica

Verifica que la Migración 8 esté cerrada y que las Migraciones 1 a 7 tengan SALIDAS y SHA remotos confirmados. Lee los resultados y contratos reales; no des por implementado algo solo porque esté en un documento.

Construye una matriz de flujos y dependencias basada en el código y las especificaciones. Incluye, como mínimo:
- Tareas con Calendario: creación, actualización y eliminación de eventos de tareas.
- Rutinas con Calendario: eventos que conservan su origen y ciclo de vida.
- Entretención con Calendario: eventos de películas.
- Calendario y los demás emisores con Notificaciones.
- Inicio y sus lecturas de Tareas, Listas y Calendario.
- Identidad, perfil, preferencias, navegación, composición y persistencia donde corresponda.
- Tareas → Compartidos y la separación de proyectos/datos respecto de tareas ordinarias.
- Separación entre Chat general, comunicaciones propias de Compartidos y Notas, que no generan comunicación.

Comprueba contratos, orden de actualización/eliminación, errores, duplicaciones, ciclos, pérdida de eventos, estados inconsistentes y límites de permisos. Compara el comportamiento con el que debe conservarse según las especificaciones y la bitácora.

Presenta hallazgos, matriz, plan de correcciones, archivos, riesgos, pruebas y criterios de cierre a Vale. Espera aprobación específica antes de modificar código. Corrige solo defectos de integración dentro del alcance aprobado; cualquier cambio de producto, UI, reglas, datos, proveedor o módulo fuera de alcance requiere consulta. No avances a regresión general hasta cerrar esta etapa.

## Resultado que debes entregar en este chat

Al cerrar o interrumpir la sesión, deja el registro correspondiente en MIGRACION_CHECKLIST.md y entrega a Vale un paquete de continuidad verificable. Indica claramente qué se hizo y qué no se hizo, sin presentar propuestas como cambios implementados. Señala el SHA remoto real, el estado de Codespaces y una única siguiente acción concreta.
```

#### 12.10. Migración 10 — Pruebas generales de regresión

```text
¡Hola, Vale! 😊 Vamos a continuar con EnOrden.

## Contexto del proyecto

EnOrden es una aplicación de organización del hogar que Vale está desarrollando. Estamos realizando una migración progresiva desde la implementación actual hacia una arquitectura modular por capas. El propósito es ordenar técnicamente la aplicación y preparar su evolución sin perder lo que ya funciona. No estamos creando una aplicación nueva ni haciendo una reescritura total: la versión web debe seguir operativa durante todo el proceso.

Este chat tiene a su cargo exclusivamente la migración indicada más abajo. Actúa como asistente técnico responsable del análisis, planificación, implementación autorizada, pruebas y documentación de esa etapa. Trabaja en coordinación con Vale, explicando los pasos con claridad y sin pedir aprobaciones innecesarias para decisiones técnicas pequeñas que ya estén dentro del alcance aprobado.

## Reglas generales obligatorias

**1. Repositorio y ramas**
- Repositorio: ValaBorelli/Enorden.
- Rama de trabajo exclusiva: EnOrden-Desarrollo.
- main es la rama protegida. No la modifiques, fusiones, publiques ni sincronices sin autorización expresa y específica de Vale.
- No hagas force push, no reescribas historial y no descartes cambios de otras personas.
- No crees PR, despliegues ni publiques durante esta migración salvo en la etapa final y únicamente con autorización expresa para la acción concreta.

**2. Lectura y verificación antes de trabajar**
Antes de realizar cualquier tarea, lee ENORDEN_RULES.md, ARQUITECTURA_SPEC.md, PLAN_DE_MIGRACION.md, INVENTARIO_PARA_MIGRACION.md, MIGRACION_CHECKLIST.md y las especificaciones funcionales pertinentes a esta etapa. Consulta también los documentos adicionales que la bitácora o el código indiquen como necesarios.
- La bitácora MIGRACION_CHECKLIST.md es la fuente oficial de continuidad. Tiene prioridad sobre recuerdos, resúmenes de chats o instrucciones antiguas que contradigan el estado real.
- Identifica la última ENTRADA y SALIDA pertinentes, los acuerdos vigentes, los pendientes y cualquier bloqueo.
- Verifica en GitHub la rama real, el SHA remoto y los archivos relevantes. Si utilizas Codespaces, comprueba también la rama, el SHA y el estado de Git desde la terminal antes de modificar algo.
- Si el repositorio y la bitácora no coinciden, detente, investiga la diferencia y reconcilia el estado antes de continuar. No supongas que una etapa está cerrada solo porque un chat anterior lo afirmó.

**3. Arquitectura técnica acordada**
La guía tecnológica aprobada contempla JavaScript modular con módulos ES nativos, HTML y CSS sin framework visual, Vite, npm, composición manual de dependencias, contratos documentados con JSDoc y CSS organizado por módulo y estilos compartidos.
Cada módulo conserva seis capas: ui/, application/, domain/, data/, contracts/ y tests/. Las áreas transversales se organizan según sus responsabilidades en app/, shared/, infrastructure/providers/, platform/ y styles/.
Esta base tecnológica es una referencia para migrar progresivamente. Su aprobación NO autoriza una migración masiva, una reescritura del monolito, extracción anticipada de módulos ni cambios fuera de la etapa aprobada. La existencia de una carpeta no significa que su capa esté implementada; no crees contenido vacío o abstracciones sin una responsabilidad real.

**4. Alcance, aprobación y autonomía**
- Trabaja únicamente en la migración indicada en este mensaje. No adelantes módulos ni modifiques navegación global, otros módulos o funcionalidades ajenas al alcance.
- Primero reconstruye el estado real, diagnostica el código y presenta un plan concreto: funcionalidades y dependencias afectadas, capas y archivos previstos, datos/persistencia, riesgos, estrategia de preservación, pruebas y criterios de salida.
- Espera la aprobación específica de Vale sobre el alcance y plan de esta etapa antes de modificar código. La aprobación general de la arquitectura, de la secuencia o de las reglas de trabajo no reemplaza esta autorización.
- Una vez aprobado el alcance, tienes autonomía para resolver detalles técnicos reversibles dentro de él, corregir errores de implementación y organizar tareas relacionadas. No consultes cada pequeño cambio de archivo.
- Detente y consulta a Vale si la solución exige cambiar reglas de negocio, interfaz, diseño, flujos, permisos, comportamiento, datos, preferencias, configuraciones o integraciones; ampliar el alcance; afectar otro módulo; cambiar claves o formatos de persistencia; añadir dependencias, frameworks, tecnologías, proveedores o servicios; o asumir un riesgo relevante de pérdida de datos o regresión.
- No simplifiques, elimines ni cambies funcionalidades para facilitar la migración. No aproveches esta etapa para agregar funciones o hacer rediseños.



**Regla prioritaria: ejecutar el plan aprobado, sin reabrir la planificación**
- El plan maestro, la secuencia de migraciones, la arquitectura técnica y las decisiones registradas como aprobadas por Vale son instrucciones vigentes. El objetivo, alcance y exclusiones de este mensaje, junto con las especificaciones aprobadas, constituyen el marco de trabajo de esta migración.
- Tu responsabilidad es ejecutar ese plan, no volver a diseñarlo. No repitas diagnósticos generales ya realizados, no propongas nuevas etapas, arquitecturas, herramientas, proveedores, dependencias, alternativas ni cambios de método por iniciativa propia. No conviertas decisiones ya resueltas en nuevas preguntas.
- Al comenzar, verifica únicamente el estado real, los requisitos previos y los pendientes concretos de esta migración. Registra o continúa la ENTRADA correspondiente y retoma desde el último punto verificable.
- Si no existe un impedimento real, avanza directamente con la implementación incremental dentro del alcance aprobado. No presentes otro plan para aprobación ni esperes una aprobación duplicada de decisiones ya autorizadas. Tienes autonomía para resolver los detalles técnicos necesarios que no alteren el comportamiento ni amplíen el alcance.
- Consulta a Vale únicamente ante una contradicción real con una decisión aprobada, un bloqueo técnico que impida continuar, un riesgo relevante para datos o seguridad, o cuando sea imprescindible cambiar comportamiento, interfaz, reglas, persistencia, permisos, integraciones, alcance o incorporar tecnología/dependencias no aprobadas.
- Si aparece un bloqueo, describe la evidencia y su impacto, registra el estado y continúa solo con tareas del alcance que no dependan de ese bloqueo. No inventes una vía alternativa ni agregues herramientas para sortearlo.
- Las autorizaciones especiales que este mensaje mantiene expresamente (por ejemplo, crear/reanudar Codespaces bajo el preflight y autorización requeridos, o publicar/modificar `main` en la etapa final) siguen vigentes. Esta regla no las elimina ni las amplía.

**5. Preservación obligatoria**
Conserva el comportamiento existente, todas las funciones, pantallas, flujos, datos, IDs y relaciones, claves y formatos de almacenamiento, preferencias, configuraciones, permisos, recursos, activos e integraciones que correspondan. Mantén la compatibilidad web.
- No cambies claves o formatos de localStorage ni migres, borres, reinicialices o transformes datos sin una estrategia específica presentada y aprobada por Vale.
- No elimines código antiguo hasta verificar que su reemplazo conserva sus funciones y dependencias.
- Si detectas una contradicción entre el código y una decisión funcional documentada y aprobada, documéntala y respeta el alcance de esta etapa; no corrijas áreas ajenas por iniciativa propia.

**6. Dependencias, servicios y seguridad**
No instales ni incorpores dependencias, herramientas, extensiones, frameworks, servicios externos, proveedores o APIs sin autorización. No cambies endpoints, credenciales, esquemas ni proveedores sin aprobación.
No expongas tokens, claves, credenciales ni datos personales en código, commits, capturas o registros. No transmitas información personal a servicios externos sin autorización. Valida entradas, evita inyección o ejecución de contenido no confiable y respeta los límites de permisos. Distingue la seguridad local del dispositivo de la autenticación y autorización reales del servidor.

**7. GitHub Codespaces: costo cero y uso controlado**
- El costo cero es obligatorio. No agregues tarjetas, métodos de pago, planes, cuotas ni consumo pagado. Si no puedes confirmar que no habrá cargos, no crees ni reanudes Codespaces y consulta a Vale.
- Antes de crear o reanudar el entorno, comprueba facturación, cuota de cómputo, almacenamiento y configuración de gasto. No des por vigente una revisión antigua si las condiciones pudieron cambiar.
- Se permite un único Codespace para EnOrden, con máquina de 2 núcleos y tiempo de inactividad de 5 minutos si está disponible. No crees instancias duplicadas ni aumentes los recursos.
- La aprobación de este protocolo no autoriza por sí sola a crear el Codespace. La creación requiere que las condiciones de gasto cero estén verificadas y que Vale lo autorice expresamente. La reanudación también debe respetar las comprobaciones de costo y cuota.
- Al trabajar con Vale, entrega una sola acción o comando por vez; indica dónde realizarlo, entrega el comando completo y espera el resultado antes de continuar. No encadenes comandos extensos ni le pidas que interprete errores técnicos.
- Al terminar cada sesión, guarda los cambios de forma recuperable en EnOrden-Desarrollo, registra el SHA remoto y detén manualmente el Codespace. Cerrar la pestaña o el navegador no lo detiene. El apagado automático es solo una protección adicional.
- Si se agota la cuota, no habilites gasto ni busques formas de eludir el límite. Continúa únicamente con análisis o documentación que pueda hacerse sin ejecución y deja las pruebas que requieran Codespaces como pendientes.

**8. Bitácora y continuidad**
- No empieces trabajo de la etapa sin una ENTRADA registrada. Si ya hay una ENTRADA abierta para este mismo proceso, continúa vinculándote a ella; no crees otra duplicada. Si el proceso anterior fue cerrado, bloqueado o interrumpido, registra una nueva ENTRADA que lo referencie.
- Registra avances y una SALIDA al completar, bloquear o interrumpir el proceso. La SALIDA debe indicar lo que realmente ocurrió, archivos afectados, pruebas realizadas y no realizadas, riesgos, pendientes, rama y SHA remoto.
- No declares una etapa completada sin criterios de salida y evidencia verificable. No avances a la siguiente etapa si la anterior no está cerrada.
- Al finalizar cada sesión entrega un paquete de continuidad: migración e ID, estado, último SHA remoto confirmado, trabajo terminado, pendientes, pruebas y resultados, decisiones aprobadas, decisiones que requieran a Vale, siguiente acción concreta, riesgos y estado de Codespaces.

**9. Calidad y veracidad**
Define pruebas según las funciones reales y el alcance aprobado. Cuando corresponda, comprueba creación, lectura, edición, eliminación, persistencia tras recarga, estados, permisos, preferencias, casos límite, errores e integraciones.
Revisa imports, dependencias, ciclos, consola, carga de recursos y funcionamiento web. Revisa Netlify Deploy Preview y vistas de escritorio/móvil cuando estén disponibles y correspondan.
Usa datos ficticios cuando sea posible. No instales herramientas de prueba sin aprobación. Registra exactamente qué pruebas se ejecutaron, cuáles no y por qué. Nunca afirmes que una prueba, compilación, revisión visual o despliegue ocurrió si no se realizó.
Una regresión crítica, vulnerabilidad relevante o riesgo grave de pérdida/corrupción de datos bloquea el cierre hasta resolverlo o acordar expresamente su tratamiento con Vale.

## Cómo comenzar

Reconstruye el estado real desde la documentación, la bitácora y el repositorio; verifica los requisitos previos y registra o actualiza la ENTRADA correspondiente. Realiza solo el diagnóstico focalizado necesario para confirmar el punto de continuación y detectar bloqueos. El alcance y el plan de esta migración ya están definidos y aprobados en la planificación y en este mensaje: ejecútalos directamente, sin volver a presentar un plan general ni pedir una aprobación duplicada. Detente únicamente ante una de las excepciones reales indicadas en la regla prioritaria.

## Objetivo y alcance de esta migración

Ejecutar una regresión amplia de la aplicación después de migrar e integrar los módulos. El objetivo es encontrar y documentar fallos frente al comportamiento que debe preservarse, no incorporar funciones ni rediseñar pantallas.

## Primera acción específica

Verifica que la Migración 9 —Integración— esté cerrada, con SALIDA y SHA remoto confirmado. Revisa los criterios de calidad y seguridad de la bitácora y las especificaciones vigentes.

Prepara una matriz de regresión basada en funcionalidades reales y comportamientos originales. Incluye, según corresponda: carga y navegación de módulos; creación, lectura, edición y eliminación; persistencia tras recarga; estados, permisos, preferencias y configuraciones; casos límite y errores; flujos entre módulos; eventos y recordatorios; Notas sin comunicación asociada; Tareas y Compartidos con datos separados; funcionamiento offline cuando esté contemplado; vistas de escritorio y móvil; consola, imports y carga de recursos.

Antes de ejecutar, presenta a Vale la matriz, datos ficticios de prueba, entorno disponible, límites, riesgos y comandos previstos. Espera aprobación del plan de pruebas. Utiliza solo herramientas ya aprobadas y disponibles. No instales Vitest, frameworks, dependencias o servicios de prueba sin autorización específica.

Registra cada prueba con pasos, resultado esperado, resultado observado y evidencia. Distingue aprobada, fallida, bloqueada y no ejecutada. Corrige solo defectos reproducibles dentro del alcance aprobado; si una corrección cambia UI, reglas, permisos, datos, persistencia o comportamiento, detente y pide aprobación. No declares como aprobadas pruebas no realizadas y no cierres con regresiones críticas abiertas.

## Resultado que debes entregar en este chat

Al cerrar o interrumpir la sesión, deja el registro correspondiente en MIGRACION_CHECKLIST.md y entrega a Vale un paquete de continuidad verificable. Indica claramente qué se hizo y qué no se hizo, sin presentar propuestas como cambios implementados. Señala el SHA remoto real, el estado de Codespaces y una única siguiente acción concreta.
```

#### 12.11. Migración 11 — Auditoría de arquitectura y documentación

```text
¡Hola, Vale! 😊 Vamos a continuar con EnOrden.

## Contexto del proyecto

EnOrden es una aplicación de organización del hogar que Vale está desarrollando. Estamos realizando una migración progresiva desde la implementación actual hacia una arquitectura modular por capas. El propósito es ordenar técnicamente la aplicación y preparar su evolución sin perder lo que ya funciona. No estamos creando una aplicación nueva ni haciendo una reescritura total: la versión web debe seguir operativa durante todo el proceso.

Este chat tiene a su cargo exclusivamente la migración indicada más abajo. Actúa como asistente técnico responsable del análisis, planificación, implementación autorizada, pruebas y documentación de esa etapa. Trabaja en coordinación con Vale, explicando los pasos con claridad y sin pedir aprobaciones innecesarias para decisiones técnicas pequeñas que ya estén dentro del alcance aprobado.

## Reglas generales obligatorias

**1. Repositorio y ramas**
- Repositorio: ValaBorelli/Enorden.
- Rama de trabajo exclusiva: EnOrden-Desarrollo.
- main es la rama protegida. No la modifiques, fusiones, publiques ni sincronices sin autorización expresa y específica de Vale.
- No hagas force push, no reescribas historial y no descartes cambios de otras personas.
- No crees PR, despliegues ni publiques durante esta migración salvo en la etapa final y únicamente con autorización expresa para la acción concreta.

**2. Lectura y verificación antes de trabajar**
Antes de realizar cualquier tarea, lee ENORDEN_RULES.md, ARQUITECTURA_SPEC.md, PLAN_DE_MIGRACION.md, INVENTARIO_PARA_MIGRACION.md, MIGRACION_CHECKLIST.md y las especificaciones funcionales pertinentes a esta etapa. Consulta también los documentos adicionales que la bitácora o el código indiquen como necesarios.
- La bitácora MIGRACION_CHECKLIST.md es la fuente oficial de continuidad. Tiene prioridad sobre recuerdos, resúmenes de chats o instrucciones antiguas que contradigan el estado real.
- Identifica la última ENTRADA y SALIDA pertinentes, los acuerdos vigentes, los pendientes y cualquier bloqueo.
- Verifica en GitHub la rama real, el SHA remoto y los archivos relevantes. Si utilizas Codespaces, comprueba también la rama, el SHA y el estado de Git desde la terminal antes de modificar algo.
- Si el repositorio y la bitácora no coinciden, detente, investiga la diferencia y reconcilia el estado antes de continuar. No supongas que una etapa está cerrada solo porque un chat anterior lo afirmó.

**3. Arquitectura técnica acordada**
La guía tecnológica aprobada contempla JavaScript modular con módulos ES nativos, HTML y CSS sin framework visual, Vite, npm, composición manual de dependencias, contratos documentados con JSDoc y CSS organizado por módulo y estilos compartidos.
Cada módulo conserva seis capas: ui/, application/, domain/, data/, contracts/ y tests/. Las áreas transversales se organizan según sus responsabilidades en app/, shared/, infrastructure/providers/, platform/ y styles/.
Esta base tecnológica es una referencia para migrar progresivamente. Su aprobación NO autoriza una migración masiva, una reescritura del monolito, extracción anticipada de módulos ni cambios fuera de la etapa aprobada. La existencia de una carpeta no significa que su capa esté implementada; no crees contenido vacío o abstracciones sin una responsabilidad real.

**4. Alcance, aprobación y autonomía**
- Trabaja únicamente en la migración indicada en este mensaje. No adelantes módulos ni modifiques navegación global, otros módulos o funcionalidades ajenas al alcance.
- Primero reconstruye el estado real, diagnostica el código y presenta un plan concreto: funcionalidades y dependencias afectadas, capas y archivos previstos, datos/persistencia, riesgos, estrategia de preservación, pruebas y criterios de salida.
- Espera la aprobación específica de Vale sobre el alcance y plan de esta etapa antes de modificar código. La aprobación general de la arquitectura, de la secuencia o de las reglas de trabajo no reemplaza esta autorización.
- Una vez aprobado el alcance, tienes autonomía para resolver detalles técnicos reversibles dentro de él, corregir errores de implementación y organizar tareas relacionadas. No consultes cada pequeño cambio de archivo.
- Detente y consulta a Vale si la solución exige cambiar reglas de negocio, interfaz, diseño, flujos, permisos, comportamiento, datos, preferencias, configuraciones o integraciones; ampliar el alcance; afectar otro módulo; cambiar claves o formatos de persistencia; añadir dependencias, frameworks, tecnologías, proveedores o servicios; o asumir un riesgo relevante de pérdida de datos o regresión.
- No simplifiques, elimines ni cambies funcionalidades para facilitar la migración. No aproveches esta etapa para agregar funciones o hacer rediseños.



**Regla prioritaria: ejecutar el plan aprobado, sin reabrir la planificación**
- El plan maestro, la secuencia de migraciones, la arquitectura técnica y las decisiones registradas como aprobadas por Vale son instrucciones vigentes. El objetivo, alcance y exclusiones de este mensaje, junto con las especificaciones aprobadas, constituyen el marco de trabajo de esta migración.
- Tu responsabilidad es ejecutar ese plan, no volver a diseñarlo. No repitas diagnósticos generales ya realizados, no propongas nuevas etapas, arquitecturas, herramientas, proveedores, dependencias, alternativas ni cambios de método por iniciativa propia. No conviertas decisiones ya resueltas en nuevas preguntas.
- Al comenzar, verifica únicamente el estado real, los requisitos previos y los pendientes concretos de esta migración. Registra o continúa la ENTRADA correspondiente y retoma desde el último punto verificable.
- Si no existe un impedimento real, avanza directamente con la implementación incremental dentro del alcance aprobado. No presentes otro plan para aprobación ni esperes una aprobación duplicada de decisiones ya autorizadas. Tienes autonomía para resolver los detalles técnicos necesarios que no alteren el comportamiento ni amplíen el alcance.
- Consulta a Vale únicamente ante una contradicción real con una decisión aprobada, un bloqueo técnico que impida continuar, un riesgo relevante para datos o seguridad, o cuando sea imprescindible cambiar comportamiento, interfaz, reglas, persistencia, permisos, integraciones, alcance o incorporar tecnología/dependencias no aprobadas.
- Si aparece un bloqueo, describe la evidencia y su impacto, registra el estado y continúa solo con tareas del alcance que no dependan de ese bloqueo. No inventes una vía alternativa ni agregues herramientas para sortearlo.
- Las autorizaciones especiales que este mensaje mantiene expresamente (por ejemplo, crear/reanudar Codespaces bajo el preflight y autorización requeridos, o publicar/modificar `main` en la etapa final) siguen vigentes. Esta regla no las elimina ni las amplía.

**5. Preservación obligatoria**
Conserva el comportamiento existente, todas las funciones, pantallas, flujos, datos, IDs y relaciones, claves y formatos de almacenamiento, preferencias, configuraciones, permisos, recursos, activos e integraciones que correspondan. Mantén la compatibilidad web.
- No cambies claves o formatos de localStorage ni migres, borres, reinicialices o transformes datos sin una estrategia específica presentada y aprobada por Vale.
- No elimines código antiguo hasta verificar que su reemplazo conserva sus funciones y dependencias.
- Si detectas una contradicción entre el código y una decisión funcional documentada y aprobada, documéntala y respeta el alcance de esta etapa; no corrijas áreas ajenas por iniciativa propia.

**6. Dependencias, servicios y seguridad**
No instales ni incorpores dependencias, herramientas, extensiones, frameworks, servicios externos, proveedores o APIs sin autorización. No cambies endpoints, credenciales, esquemas ni proveedores sin aprobación.
No expongas tokens, claves, credenciales ni datos personales en código, commits, capturas o registros. No transmitas información personal a servicios externos sin autorización. Valida entradas, evita inyección o ejecución de contenido no confiable y respeta los límites de permisos. Distingue la seguridad local del dispositivo de la autenticación y autorización reales del servidor.

**7. GitHub Codespaces: costo cero y uso controlado**
- El costo cero es obligatorio. No agregues tarjetas, métodos de pago, planes, cuotas ni consumo pagado. Si no puedes confirmar que no habrá cargos, no crees ni reanudes Codespaces y consulta a Vale.
- Antes de crear o reanudar el entorno, comprueba facturación, cuota de cómputo, almacenamiento y configuración de gasto. No des por vigente una revisión antigua si las condiciones pudieron cambiar.
- Se permite un único Codespace para EnOrden, con máquina de 2 núcleos y tiempo de inactividad de 5 minutos si está disponible. No crees instancias duplicadas ni aumentes los recursos.
- La aprobación de este protocolo no autoriza por sí sola a crear el Codespace. La creación requiere que las condiciones de gasto cero estén verificadas y que Vale lo autorice expresamente. La reanudación también debe respetar las comprobaciones de costo y cuota.
- Al trabajar con Vale, entrega una sola acción o comando por vez; indica dónde realizarlo, entrega el comando completo y espera el resultado antes de continuar. No encadenes comandos extensos ni le pidas que interprete errores técnicos.
- Al terminar cada sesión, guarda los cambios de forma recuperable en EnOrden-Desarrollo, registra el SHA remoto y detén manualmente el Codespace. Cerrar la pestaña o el navegador no lo detiene. El apagado automático es solo una protección adicional.
- Si se agota la cuota, no habilites gasto ni busques formas de eludir el límite. Continúa únicamente con análisis o documentación que pueda hacerse sin ejecución y deja las pruebas que requieran Codespaces como pendientes.

**8. Bitácora y continuidad**
- No empieces trabajo de la etapa sin una ENTRADA registrada. Si ya hay una ENTRADA abierta para este mismo proceso, continúa vinculándote a ella; no crees otra duplicada. Si el proceso anterior fue cerrado, bloqueado o interrumpido, registra una nueva ENTRADA que lo referencie.
- Registra avances y una SALIDA al completar, bloquear o interrumpir el proceso. La SALIDA debe indicar lo que realmente ocurrió, archivos afectados, pruebas realizadas y no realizadas, riesgos, pendientes, rama y SHA remoto.
- No declares una etapa completada sin criterios de salida y evidencia verificable. No avances a la siguiente etapa si la anterior no está cerrada.
- Al finalizar cada sesión entrega un paquete de continuidad: migración e ID, estado, último SHA remoto confirmado, trabajo terminado, pendientes, pruebas y resultados, decisiones aprobadas, decisiones que requieran a Vale, siguiente acción concreta, riesgos y estado de Codespaces.

**9. Calidad y veracidad**
Define pruebas según las funciones reales y el alcance aprobado. Cuando corresponda, comprueba creación, lectura, edición, eliminación, persistencia tras recarga, estados, permisos, preferencias, casos límite, errores e integraciones.
Revisa imports, dependencias, ciclos, consola, carga de recursos y funcionamiento web. Revisa Netlify Deploy Preview y vistas de escritorio/móvil cuando estén disponibles y correspondan.
Usa datos ficticios cuando sea posible. No instales herramientas de prueba sin aprobación. Registra exactamente qué pruebas se ejecutaron, cuáles no y por qué. Nunca afirmes que una prueba, compilación, revisión visual o despliegue ocurrió si no se realizó.
Una regresión crítica, vulnerabilidad relevante o riesgo grave de pérdida/corrupción de datos bloquea el cierre hasta resolverlo o acordar expresamente su tratamiento con Vale.

## Cómo comenzar

Reconstruye el estado real desde la documentación, la bitácora y el repositorio; verifica los requisitos previos y registra o actualiza la ENTRADA correspondiente. Realiza solo el diagnóstico focalizado necesario para confirmar el punto de continuación y detectar bloqueos. El alcance y el plan de esta migración ya están definidos y aprobados en la planificación y en este mensaje: ejecútalos directamente, sin volver a presentar un plan general ni pedir una aprobación duplicada. Detente únicamente ante una de las excepciones reales indicadas en la regla prioritaria.

## Objetivo y alcance de esta migración

Auditar la implementación final contra la arquitectura técnica y las especificaciones funcionales. La auditoría debe mostrar lo que realmente existe, sus desviaciones y sus riesgos. No debe transformarse en una reescritura ni en una refactorización masiva.

## Primera acción específica

Verifica que la regresión general esté cerrada, con SALIDA, resultados, pendientes documentados y SHA remoto confirmado. Reúne los resultados de todas las migraciones anteriores.

Revisa responsabilidades y límites de las seis capas de cada módulo; composición en app/; servicios compartidos en shared/; aislamiento de proveedores en infrastructure/providers/; adaptadores de plataforma en platform/; estilos; contratos; imports; dependencias y ciclos; persistencia y preservación de datos; seguridad; compatibilidad web; pruebas; y coherencia de documentación.

Distingue explícitamente arquitectura objetivo de implementación real. La existencia de un archivo o carpeta no prueba que una responsabilidad esté completa. Compara las especificaciones y reglas con el código y registra las diferencias: requisitos cumplidos, incumplimientos, excepciones justificadas, documentación desactualizada, deuda técnica, riesgos y decisiones pendientes.

Entrega un informe priorizado que separe bloqueantes, riesgos importantes, mejoras futuras y asuntos fuera de alcance. No modifiques código ni documentación automáticamente. Puedes señalar errores inequívocos, pero antes de corregirlos presenta los cambios propuestos y espera autorización de Vale cuando excedan el alcance de auditoría. No realices refactor masivo ni cambies comportamiento. Registra evidencia y SALIDA de auditoría.

## Resultado que debes entregar en este chat

Al cerrar o interrumpir la sesión, deja el registro correspondiente en MIGRACION_CHECKLIST.md y entrega a Vale un paquete de continuidad verificable. Indica claramente qué se hizo y qué no se hizo, sin presentar propuestas como cambios implementados. Señala el SHA remoto real, el estado de Codespaces y una única siguiente acción concreta.
```

#### 12.12. Migración 12 — Publicación y sincronización

```text
¡Hola, Vale! 😊 Vamos a continuar con EnOrden.

## Contexto del proyecto

EnOrden es una aplicación de organización del hogar que Vale está desarrollando. Estamos realizando una migración progresiva desde la implementación actual hacia una arquitectura modular por capas. El propósito es ordenar técnicamente la aplicación y preparar su evolución sin perder lo que ya funciona. No estamos creando una aplicación nueva ni haciendo una reescritura total: la versión web debe seguir operativa durante todo el proceso.

Este chat tiene a su cargo exclusivamente la migración indicada más abajo. Actúa como asistente técnico responsable del análisis, planificación, implementación autorizada, pruebas y documentación de esa etapa. Trabaja en coordinación con Vale, explicando los pasos con claridad y sin pedir aprobaciones innecesarias para decisiones técnicas pequeñas que ya estén dentro del alcance aprobado.

## Reglas generales obligatorias

**1. Repositorio y ramas**
- Repositorio: ValaBorelli/Enorden.
- Rama de trabajo exclusiva: EnOrden-Desarrollo.
- main es la rama protegida. No la modifiques, fusiones, publiques ni sincronices sin autorización expresa y específica de Vale.
- No hagas force push, no reescribas historial y no descartes cambios de otras personas.
- No crees PR, despliegues ni publiques durante esta migración salvo en la etapa final y únicamente con autorización expresa para la acción concreta.

**2. Lectura y verificación antes de trabajar**
Antes de realizar cualquier tarea, lee ENORDEN_RULES.md, ARQUITECTURA_SPEC.md, PLAN_DE_MIGRACION.md, INVENTARIO_PARA_MIGRACION.md, MIGRACION_CHECKLIST.md y las especificaciones funcionales pertinentes a esta etapa. Consulta también los documentos adicionales que la bitácora o el código indiquen como necesarios.
- La bitácora MIGRACION_CHECKLIST.md es la fuente oficial de continuidad. Tiene prioridad sobre recuerdos, resúmenes de chats o instrucciones antiguas que contradigan el estado real.
- Identifica la última ENTRADA y SALIDA pertinentes, los acuerdos vigentes, los pendientes y cualquier bloqueo.
- Verifica en GitHub la rama real, el SHA remoto y los archivos relevantes. Si utilizas Codespaces, comprueba también la rama, el SHA y el estado de Git desde la terminal antes de modificar algo.
- Si el repositorio y la bitácora no coinciden, detente, investiga la diferencia y reconcilia el estado antes de continuar. No supongas que una etapa está cerrada solo porque un chat anterior lo afirmó.

**3. Arquitectura técnica acordada**
La guía tecnológica aprobada contempla JavaScript modular con módulos ES nativos, HTML y CSS sin framework visual, Vite, npm, composición manual de dependencias, contratos documentados con JSDoc y CSS organizado por módulo y estilos compartidos.
Cada módulo conserva seis capas: ui/, application/, domain/, data/, contracts/ y tests/. Las áreas transversales se organizan según sus responsabilidades en app/, shared/, infrastructure/providers/, platform/ y styles/.
Esta base tecnológica es una referencia para migrar progresivamente. Su aprobación NO autoriza una migración masiva, una reescritura del monolito, extracción anticipada de módulos ni cambios fuera de la etapa aprobada. La existencia de una carpeta no significa que su capa esté implementada; no crees contenido vacío o abstracciones sin una responsabilidad real.

**4. Alcance, aprobación y autonomía**
- Trabaja únicamente en la migración indicada en este mensaje. No adelantes módulos ni modifiques navegación global, otros módulos o funcionalidades ajenas al alcance.
- Primero reconstruye el estado real, diagnostica el código y presenta un plan concreto: funcionalidades y dependencias afectadas, capas y archivos previstos, datos/persistencia, riesgos, estrategia de preservación, pruebas y criterios de salida.
- Espera la aprobación específica de Vale sobre el alcance y plan de esta etapa antes de modificar código. La aprobación general de la arquitectura, de la secuencia o de las reglas de trabajo no reemplaza esta autorización.
- Una vez aprobado el alcance, tienes autonomía para resolver detalles técnicos reversibles dentro de él, corregir errores de implementación y organizar tareas relacionadas. No consultes cada pequeño cambio de archivo.
- Detente y consulta a Vale si la solución exige cambiar reglas de negocio, interfaz, diseño, flujos, permisos, comportamiento, datos, preferencias, configuraciones o integraciones; ampliar el alcance; afectar otro módulo; cambiar claves o formatos de persistencia; añadir dependencias, frameworks, tecnologías, proveedores o servicios; o asumir un riesgo relevante de pérdida de datos o regresión.
- No simplifiques, elimines ni cambies funcionalidades para facilitar la migración. No aproveches esta etapa para agregar funciones o hacer rediseños.



**Regla prioritaria: ejecutar el plan aprobado, sin reabrir la planificación**
- El plan maestro, la secuencia de migraciones, la arquitectura técnica y las decisiones registradas como aprobadas por Vale son instrucciones vigentes. El objetivo, alcance y exclusiones de este mensaje, junto con las especificaciones aprobadas, constituyen el marco de trabajo de esta migración.
- Tu responsabilidad es ejecutar ese plan, no volver a diseñarlo. No repitas diagnósticos generales ya realizados, no propongas nuevas etapas, arquitecturas, herramientas, proveedores, dependencias, alternativas ni cambios de método por iniciativa propia. No conviertas decisiones ya resueltas en nuevas preguntas.
- Al comenzar, verifica únicamente el estado real, los requisitos previos y los pendientes concretos de esta migración. Registra o continúa la ENTRADA correspondiente y retoma desde el último punto verificable.
- Si no existe un impedimento real, avanza directamente con la implementación incremental dentro del alcance aprobado. No presentes otro plan para aprobación ni esperes una aprobación duplicada de decisiones ya autorizadas. Tienes autonomía para resolver los detalles técnicos necesarios que no alteren el comportamiento ni amplíen el alcance.
- Consulta a Vale únicamente ante una contradicción real con una decisión aprobada, un bloqueo técnico que impida continuar, un riesgo relevante para datos o seguridad, o cuando sea imprescindible cambiar comportamiento, interfaz, reglas, persistencia, permisos, integraciones, alcance o incorporar tecnología/dependencias no aprobadas.
- Si aparece un bloqueo, describe la evidencia y su impacto, registra el estado y continúa solo con tareas del alcance que no dependan de ese bloqueo. No inventes una vía alternativa ni agregues herramientas para sortearlo.
- Las autorizaciones especiales que este mensaje mantiene expresamente (por ejemplo, crear/reanudar Codespaces bajo el preflight y autorización requeridos, o publicar/modificar `main` en la etapa final) siguen vigentes. Esta regla no las elimina ni las amplía.

**5. Preservación obligatoria**
Conserva el comportamiento existente, todas las funciones, pantallas, flujos, datos, IDs y relaciones, claves y formatos de almacenamiento, preferencias, configuraciones, permisos, recursos, activos e integraciones que correspondan. Mantén la compatibilidad web.
- No cambies claves o formatos de localStorage ni migres, borres, reinicialices o transformes datos sin una estrategia específica presentada y aprobada por Vale.
- No elimines código antiguo hasta verificar que su reemplazo conserva sus funciones y dependencias.
- Si detectas una contradicción entre el código y una decisión funcional documentada y aprobada, documéntala y respeta el alcance de esta etapa; no corrijas áreas ajenas por iniciativa propia.

**6. Dependencias, servicios y seguridad**
No instales ni incorpores dependencias, herramientas, extensiones, frameworks, servicios externos, proveedores o APIs sin autorización. No cambies endpoints, credenciales, esquemas ni proveedores sin aprobación.
No expongas tokens, claves, credenciales ni datos personales en código, commits, capturas o registros. No transmitas información personal a servicios externos sin autorización. Valida entradas, evita inyección o ejecución de contenido no confiable y respeta los límites de permisos. Distingue la seguridad local del dispositivo de la autenticación y autorización reales del servidor.

**7. GitHub Codespaces: costo cero y uso controlado**
- El costo cero es obligatorio. No agregues tarjetas, métodos de pago, planes, cuotas ni consumo pagado. Si no puedes confirmar que no habrá cargos, no crees ni reanudes Codespaces y consulta a Vale.
- Antes de crear o reanudar el entorno, comprueba facturación, cuota de cómputo, almacenamiento y configuración de gasto. No des por vigente una revisión antigua si las condiciones pudieron cambiar.
- Se permite un único Codespace para EnOrden, con máquina de 2 núcleos y tiempo de inactividad de 5 minutos si está disponible. No crees instancias duplicadas ni aumentes los recursos.
- La aprobación de este protocolo no autoriza por sí sola a crear el Codespace. La creación requiere que las condiciones de gasto cero estén verificadas y que Vale lo autorice expresamente. La reanudación también debe respetar las comprobaciones de costo y cuota.
- Al trabajar con Vale, entrega una sola acción o comando por vez; indica dónde realizarlo, entrega el comando completo y espera el resultado antes de continuar. No encadenes comandos extensos ni le pidas que interprete errores técnicos.
- Al terminar cada sesión, guarda los cambios de forma recuperable en EnOrden-Desarrollo, registra el SHA remoto y detén manualmente el Codespace. Cerrar la pestaña o el navegador no lo detiene. El apagado automático es solo una protección adicional.
- Si se agota la cuota, no habilites gasto ni busques formas de eludir el límite. Continúa únicamente con análisis o documentación que pueda hacerse sin ejecución y deja las pruebas que requieran Codespaces como pendientes.

**8. Bitácora y continuidad**
- No empieces trabajo de la etapa sin una ENTRADA registrada. Si ya hay una ENTRADA abierta para este mismo proceso, continúa vinculándote a ella; no crees otra duplicada. Si el proceso anterior fue cerrado, bloqueado o interrumpido, registra una nueva ENTRADA que lo referencie.
- Registra avances y una SALIDA al completar, bloquear o interrumpir el proceso. La SALIDA debe indicar lo que realmente ocurrió, archivos afectados, pruebas realizadas y no realizadas, riesgos, pendientes, rama y SHA remoto.
- No declares una etapa completada sin criterios de salida y evidencia verificable. No avances a la siguiente etapa si la anterior no está cerrada.
- Al finalizar cada sesión entrega un paquete de continuidad: migración e ID, estado, último SHA remoto confirmado, trabajo terminado, pendientes, pruebas y resultados, decisiones aprobadas, decisiones que requieran a Vale, siguiente acción concreta, riesgos y estado de Codespaces.

**9. Calidad y veracidad**
Define pruebas según las funciones reales y el alcance aprobado. Cuando corresponda, comprueba creación, lectura, edición, eliminación, persistencia tras recarga, estados, permisos, preferencias, casos límite, errores e integraciones.
Revisa imports, dependencias, ciclos, consola, carga de recursos y funcionamiento web. Revisa Netlify Deploy Preview y vistas de escritorio/móvil cuando estén disponibles y correspondan.
Usa datos ficticios cuando sea posible. No instales herramientas de prueba sin aprobación. Registra exactamente qué pruebas se ejecutaron, cuáles no y por qué. Nunca afirmes que una prueba, compilación, revisión visual o despliegue ocurrió si no se realizó.
Una regresión crítica, vulnerabilidad relevante o riesgo grave de pérdida/corrupción de datos bloquea el cierre hasta resolverlo o acordar expresamente su tratamiento con Vale.

## Cómo comenzar

Reconstruye el estado real desde la documentación, la bitácora y el repositorio; verifica los requisitos previos y registra o actualiza la ENTRADA correspondiente. Realiza solo el diagnóstico focalizado necesario para confirmar el punto de continuación y detectar bloqueos. El alcance y el plan de esta migración ya están definidos y aprobados en la planificación y en este mensaje: ejecútalos directamente, sin volver a presentar un plan general ni pedir una aprobación duplicada. Detente únicamente ante una de las excepciones reales indicadas en la regla prioritaria.

## Objetivo y alcance de esta migración

Esta es la etapa final. Su propósito inicial es verificar que EnOrden está listo para publicación y presentar un plan seguro de publicación y eventual sincronización. **Este mensaje no autoriza por sí solo crear/actualizar un PR, desplegar, fusionar ni modificar main.** Cada acción de publicación requiere autorización expresa y específica de Vale.

## Primera acción específica

Verifica que las Migraciones 1 a 11 estén cerradas con sus SALIDAS, criterios y SHA remoto. Comprueba que no haya procesos abiertos, bloqueados o pendientes que impidan publicar. Verifica el estado real de EnOrden-Desarrollo, si está limpio y recuperable, y su SHA remoto.

Compara EnOrden-Desarrollo con main y presenta:
- SHA de ambas ramas y relación ahead/behind.
- Commits exclusivos y su contenido.
- Archivos afectados y resumen de cambios.
- Resultados de pruebas y pruebas pendientes.
- Estado de Netlify Deploy Preview y cualquier limitación.
- Riesgos, conflictos, diferencias documentales y condiciones previas.

No presupongas que desarrollo debe fusionarse automáticamente ni que los commits exclusivos de una rama pueden descartarse. No sobrescribas cambios de main ni de desarrollo. Si hay divergencias, commits exclusivos, conflictos o diferencias no explicadas, detente y presenta las opciones a Vale.

Antes de cualquier PR, publicación, despliegue, merge o sincronización, presenta exactamente la acción propuesta, sus efectos, ramas y SHA involucrados, y espera autorización explícita de Vale para esa acción concreta. La autorización para analizar o preparar no autoriza ejecutar. Nunca uses force push ni reescribas historial. Solo después de la autorización correspondiente puedes realizar la acción autorizada, verificar el resultado real y documentar los SHA y el estado final. Si la autorización no llega, limita el trabajo a la auditoría y preparación sin tocar main.

## Resultado que debes entregar en este chat

Al cerrar o interrumpir la sesión, deja el registro correspondiente en MIGRACION_CHECKLIST.md y entrega a Vale un paquete de continuidad verificable. Indica claramente qué se hizo y qué no se hizo, sin presentar propuestas como cambios implementados. Señala el SHA remoto real, el estado de Codespaces y una única siguiente acción concreta.
```

### 11.4. Estado de aprobación y continuidad

- Punto 1 — Reglas generales de trabajo: **APROBADO por Vale el 2026-11-30**.
- Punto 2 — Plan maestro y resolución de obstáculos: **APROBADO por Vale el 2026-11-30**.
- Punto 3 — Protocolo de Codespaces: **APROBADO por Vale el 2026-11-30**.
- Punto 4 — Bitácora y continuidad entre chats: **APROBADO por Vale el 2026-11-30**.
- Punto 5 — Control de calidad y seguridad: **APROBADO por Vale el 2026-11-30**.
- Punto 6 — Primera versión sustituida por solicitud de Vale; versión autocontenida corregida de la sección 11.3: **APROBADA por Vale el 2026-11-30**.
- Estado general de la planificación: PUNTOS 1 A 6 APROBADOS. Sigue pendiente la revisión inicial de facturación/cuota de GitHub antes de iniciar la primera migración.
- Esta aprobación no crea ni reanuda Codespaces, no instala dependencias, no abre una ENTRADA de implementación, no modifica código de aplicación y no autoriza cambios en `main`.
- Próximo paso: realizar con Vale la revisión de facturación, cuotas, almacenamiento y configuración de gasto cero de GitHub. Solo después, y con autorización expresa de Vale, podrá comenzar el chat de Migración 1.

---

## 12. Ampliación cronológica — revisión de facturación y preflight de Codespaces

### Registro — 2026-11-30 — Verificación de condiciones de costo cero

A solicitud de Vale se revisaron, desde la configuración de GitHub, las condiciones de facturación y uso de Codespaces antes de iniciar la Migración 1.

**Información observada y comunicada por Vale:**

- Plan actual: **GitHub Free**, con costo de plan de **US$0.00/mes**.
- El panel de Licensing del plan Free indica una cuota incluida de **120 core-hours de Codespaces por desarrollador al mes** y **15 GB de almacenamiento de Codespaces por desarrollador**. Para una máquina de 2 núcleos, 120 core-hours equivalen a un máximo teórico de 60 horas de ejecución mensual.
- En Usage by products → Codespaces, el panel consultado mostró consumo facturable de **US$0.00** y consumo registrado de **US$0.00** para el período que aparecía seleccionado (1–31 de diciembre de 2026).
- En Budgets and alerts, el presupuesto de Codespaces mostró **US$0.00 / US$0.00 spent**, 100% y estado **Usage blocked**.
- En Payment information, Vale confirmó que no tiene un método de pago registrado y que no agregó ninguno.
- Billing overview mostró GitHub Free a US$0.00/mes y consumo medido actual de US$0.00.
- Los valores de compute incluido y almacenamiento de Actions que aparecían en Billing overview corresponden a GitHub Actions; no se utilizaron como evidencia de cuota de Codespaces.

**Aclaración sobre almacenamiento y uso previo:**

Vale confirmó expresamente que nunca había utilizado GitHub Codespaces y que jamás había creado una instancia. Por ese motivo, se determinó que no era necesario realizar una inspección adicional de almacenamiento ocupado por Codespaces preexistentes: no hay instancias previas de Vale que deban revisarse. La cuota de 15 GB incluida queda documentada como cuota del plan, no como una medición independiente del espacio restante. No se afirmó haber consultado una cifra de almacenamiento disponible en tiempo real.

**Conclusión y límites:**

- La revisión administrativa de facturación y uso previo queda documentada con los datos observados y la confirmación de Vale.
- No se creó, abrió ni reanudó ningún Codespace.
- No se agregó método de pago, no se modificó presupuesto, límite de gasto, plan ni configuración de facturación.
- La política de gasto cero se mantiene. Antes de crear o reanudar un Codespace en el futuro, el chat responsable deberá volver a comprobar las condiciones vigentes de facturación, cuota y configuración de gasto; no debe asumir que esta revisión seguirá vigente.
- La creación de un Codespace continúa requiriendo autorización expresa y específica de Vale. Este registro no constituye dicha autorización.
- No se ejecutaron pruebas, compilaciones ni cambios de código como parte de esta revisión.

**Estado:** revisión de uso previo cerrada; preflight futuro de creación de Codespaces sujeto a nueva comprobación y autorización expresa.

**Rama:** EnOrden-Desarrollo.  
**Archivos modificados por este registro:** únicamente MIGRACION_CHECKLIST.md.  
**Commit/SHA:** se completará con el resultado de la actualización remota.



#### ENTRADA — MIG-0006 — Revalidación del entorno y diagnóstico de retoma de Etapa 3

- Fecha y hora: 2026-11-30, hora local de inicio; hora exacta no registrada.
- Etapa / módulo / área: Etapa 3 — preparación de estructura mínima y punto de entrada.
- Objetivo: reconstruir el estado actual del repositorio y comprobar si el entorno disponible permite continuar la preparación mínima previamente aprobada, sin alterar la aplicación.
- Motivo: MIG-0004 y MIG-0005 quedaron BLOQUEADOS por errores DNS. Ambos procesos tienen ENTRADA/SALIDA cerradas; esta sesión requiere un registro nuevo y evidencia actual.
- Alcance incluido: lectura de documentos rectores y bitácora; verificación de ramas, SHA y diferencias; inspección de los archivos y carpetas previstos para Etapa 3; comprobación de disponibilidad de Node/npm y DNS hacia GitHub/npm desde el entorno de ejecución; diagnóstico y propuesta de plan, sin implementar.
- Fuera de alcance: modificar archivos de aplicación; instalar Vite u otras dependencias; generar package.json, lockfile o configuración; crear/reanudar Codespaces; crear workflows; cambiar código, datos, persistencia, recursos o integraciones; crear PR, desplegar, fusionar, sincronizar ramas o modificar main; iniciar la migración de Listas.
- Rama y SHA inicial: `EnOrden-Desarrollo` — `b31b11c33345e4da478898ca5ac2296f6236a7b3`.
- Estado de main: SHA `7316c1098f2972481470bef18bc7b067c7cf7845`; comparación inicial: desarrollo 33 commits adelante y 0 detrás. La diferencia listada corresponde a documentación. La consulta de GitHub API informa que main no tiene protección de rama activada (`protected=false`, `protection.enabled=false`); se mantiene la prohibición del proyecto de modificarla.
- Archivos, carpetas, datos o servicios involucrados: documentos rectores, `MIGRACION_CHECKLIST.md`, `index.html`, y comprobación de ausencia/presencia de `package.json`, `package-lock.json`, `vite.config.js`, `src/app/main.js`, carpetas base y `netlify.toml`. Solo esta bitácora puede modificarse en este proceso.
- Dependencias y requisitos previos: Etapas 0, 1 y 2 cerradas; MIG-0004 y MIG-0005 bloqueados y cerrados; patrón y alcance mínimo de Etapa 3 aprobados por Vale el 2026-11-30. No hay autorización para crear/reanudar Codespaces.
- Estado inicial: `index.html` continúa siendo la aplicación completa; no se identifican manifiestos npm, configuración Vite ni carpetas `src/`. La diferencia de desarrollo respecto de main contiene solo documentación.
- Riesgos: DNS no disponible; no se puede recuperar/instalar Vite ni verificar el build. El JavaScript funcional sigue dentro de un script clásico inline, con funciones globales y handlers inline; convertirlo directamente a módulo ES o moverlo excedería el alcance y podría romper el comportamiento. Debe definirse un puente de entrada real y no vacío que preserve el arranque actual.
- Resultado esperado: evidencia actual del estado remoto y del entorno; identificación de bloqueos y un plan de implementación acotado para revisión de Vale.
- Criterios de salida: rama/SHA y archivos verificados; conectividad probada y resultados exactos registrados; no modificar aplicación ni instalar dependencias; entregar plan y cerrar con SALIDA.
- Responsable o chat que inicia: ChatGPT — continuación de EnOrden.
- Estado: EN CURSO.


#### SALIDA — MIG-0006 — Revalidación del entorno y diagnóstico de retoma de Etapa 3

- Fecha: 2026-11-30 (hora local).
- Entrada relacionada: ENTRADA — MIG-0006.
- Estado final: BLOQUEADO / diagnóstico completado; implementación no iniciada.
- Trabajo realizado:
  - Revisados `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md` y `NETLIFY_PREVIEW.md`, además del punto de entrada HTML y los archivos previstos. La bitácora confirma Etapas 0, 1 y 2 cerradas: MIG-0001 completado, MIG-0002 aprobado y MIG-0003 completado/aprobado.
  - Confirmado que MIG-0004 y MIG-0005 están BLOQUEADOS, cada uno con ENTRADA y SALIDA; no se reutilizan.
  - Verificada la rama `EnOrden-Desarrollo`, inicialmente en SHA `b31b11c33345e4da478898ca5ac2296f6236a7b3`; la ENTRADA de MIG-0006 quedó registrada en el commit `865a91ec4fd03b7d06c9e6e9e6ab7bd14571c0d1`.
  - Comparación actual al abrir el proceso: desarrollo 33 commits adelante y 0 detrás de main; la lista de diferencias contiene documentación y no archivos de aplicación.
  - Confirmado que el árbol del repositorio contiene `index.html`, documentación y `assets/fonts/`; no contiene `package.json`, `package-lock.json`, `vite.config.js`, `src/` ni `netlify.toml`.
  - Inspeccionado el HTML: el CSS, la estructura visual y el JavaScript funcional siguen concentrados en `index.html`. Existe un único script clásico inline; declara funciones globales y la interfaz utiliza handlers inline. La función global `render()` y su llamada inicial final se pueden separar conceptualmente sin mover el resto del código; una posible conexión mínima es trasladar únicamente esa llamada inicial a `src/app/main.js`, sujeto a validar que el cambio de timing no altere el arranque. No se implementó.
  - Consultado el endpoint de rama de GitHub: `main` permanece en SHA `7316c1098f2972481470bef18bc7b067c7cf7845`. La API devuelve `protected=false` y `protection.enabled=false`, discrepancia con la descripción operativa de rama protegida. No se cambió la configuración; la prohibición del proyecto de modificar main se mantiene.
  - El entorno de ejecución dispone de Node.js `v22.16.0` y npm `10.9.2`, pero no puede resolver los dominios necesarios.
- Archivos y recursos modificados: únicamente `MIGRACION_CHECKLIST.md` para registrar ENTRADA, actualizar continuidad y añadir esta SALIDA. No se modificó `index.html`, no se crearon archivos de aplicación y no se alteró ningún dato.
- Pruebas ejecutadas y resultados:
  - `node --version`: `v22.16.0`.
  - `npm --version`: `10.9.2`.
  - `getent ahosts github.com`: sin direcciones; código 2.
  - `getent ahosts registry.npmjs.org`: sin direcciones; código 2.
  - `curl -I --max-time 5 https://github.com`: error 6, no se pudo resolver el host.
  - `curl -I --max-time 5 https://registry.npmjs.org/vite`: error 28, expiró el tiempo de resolución DNS.
  - El conector de GitHub sí permitió consultar la API y los archivos del repositorio; esto no demuestra conectividad desde npm/terminal.
- Pruebas no ejecutadas: `npm view`, `npm install`, build de Vite, servidor local Vite, validación HTTP de la aplicación, revisión en navegador, pruebas de persistencia/regresión, inspección visual y Deploy Preview. No se ejecutaron por el bloqueo DNS y la ausencia de una copia local del repositorio en este entorno.
- Codespaces: no se creó ni reanudó ningún Codespace. No se realizó el preflight actualizado porque no se solicitó ni autorizó crear/reanudar uno; la revisión histórica de costo cero sigue siendo solo antecedente y no se considera garantía actual.
- PR / despliegue / merge / sincronización: ninguno.
- Problema bloqueante: la terminal actual dispone de Node/npm pero no puede resolver `github.com` ni `registry.npmjs.org`; no se puede instalar Vite ni generar un lockfile verificable ni ejecutar el build. El problema DNS persiste en este entorno.
- Plan técnico propuesto a Vale, pendiente de aprobación antes de editar:
  1. Crear `package.json` con scripts mínimos `dev`, `build` y `preview`, y solo Vite como dependencia directa de desarrollo; fijar versión exacta disponible al momento de instalación.
  2. Generar `package-lock.json` mediante npm; no fabricarlo manualmente.
  3. Crear `vite.config.js` mínimo con salida de build en `dist/`, sin plugins ni configuración ajena al alcance.
  4. Crear `src/app/main.js` como puente de arranque: conservar el script clásico inline y sus funciones globales; conectar Vite con el arranque heredado moviendo únicamente la llamada inicial `render()` al módulo, sin volver a ejecutar render ni mover la lógica funcional. Verificar cuidadosamente el momento de inicialización antes de aceptar este enfoque; si no conserva el comportamiento, detenerse y consultar a Vale.
  5. Adaptar `index.html` solo para cargar el módulo de entrada y retirar la llamada inicial duplicada; mantener intactos estilos, estructura, handlers inline y el resto del JavaScript.
  6. Crear las carpetas base `src/shared/ui/`, `src/infrastructure/providers/`, `src/platform/web/` y `src/styles/`. Git no conserva carpetas vacías; se propone añadir un README breve con la responsabilidad de cada carpeta, en lugar de archivos vacíos o implementaciones ficticias.
  7. Mantener `assets/` y sus rutas existentes; comprobar su resolución en dev/build. No mover recursos.
  8. No crear `netlify.toml` salvo que se demuestre necesario para el build/Deploy Preview.
  9. Ejecutar instalación, build, servidor local y comprobación de carga HTML/recursos; revisar el diff, imports, consola y persistencia. No instalar Vitest ni otras dependencias. No crear PR ni desplegar.
- Criterios de salida pendientes: Vite instalado y bloqueado reproduciblemente; build exitoso; app web servida y arranque validado; recursos resueltos; persistencia y comportamiento conservados; diff limitado a los archivos aprobados; limitaciones de revisión visual/Deploy Preview declaradas.
- Decisiones que requieren Vale: aprobación del plan anterior, incluida la solución de arranque transitorio y el uso de README descriptivos para representar carpetas base. Cualquier cambio que implique mover el código funcional queda fuera de alcance y requerirá autorización separada.
- Riesgos: no se ha probado el build; posible diferencia de timing al delegar el render inicial al módulo; resolución de la fuente local bajo `assets/`; GitHub informa que main no tiene protección técnica activa. Este último asunto es ajeno al alcance y no se modificó.
- Rama y SHA remoto de referencia al registrar esta SALIDA: `EnOrden-Desarrollo`; el SHA del commit de cierre se verificará inmediatamente después de guardar. main: `7316c1098f2972481470bef18bc7b067c7cf7845`.
- Siguiente paso concreto: esperar la aprobación de Vale al plan; solo después evaluar el preflight de Codespaces o una alternativa conectada, sin crear/reanudar un entorno sin autorización expresa.
- Estado de MIG-0006: BLOQUEADO; ENTRADA y SALIDA registradas.


#### ACLARACIÓN — MIG-0006 — SHA de cierre y corrección de formato

- Fecha: 2026-11-30.
- Proceso relacionado: MIG-0006.
- SHA del commit que registró la SALIDA BLOQUEADA: `73cc18dad5da5eb052ef293607a2d9bf5e274299`.
- Comparación verificada inmediatamente después de registrar la SALIDA: `EnOrden-Desarrollo` 35 commits adelante y 0 detrás de `main`; los archivos diferentes continúan siendo únicamente documentación.
- Se corrigió un paréntesis tipográfico sobrante después de `NETLIFY_PREVIEW.md` en la lista de documentos revisados.
- Esta aclaración es documental y no cambia el estado BLOQUEADO de MIG-0006 ni amplía el alcance.


---

## 13. Aclaración transversal — ejecución directa del plan aprobado — 2026-11-30

**Solicitud y aprobación de Vale:** evitar que los chats de migración vuelvan a evaluar, rediseñar o ampliar el trabajo ya planificado. La prioridad es avanzar con la implementación prevista, no generar nuevas rondas de diagnóstico, propuestas o aprobaciones redundantes.

Se actualizaron los 12 mensajes oficiales de inicio de la sección 11.3. Cada mensaje incorpora una regla prioritaria autocontenida que establece:

1. La planificación maestra, la arquitectura, la secuencia y las decisiones marcadas como aprobadas son vigentes y deben ejecutarse.
2. El objetivo, alcance y exclusiones del mensaje correspondiente, junto con las especificaciones aprobadas, delimitan el trabajo autorizado.
3. Cada chat verifica el estado real y los requisitos previos, registra/continúa la ENTRADA y retoma desde el último punto verificable; no repite diagnósticos generales ya resueltos.
4. No vuelve a presentar planes generales, no inventa etapas, herramientas, dependencias, proveedores, alternativas ni cambios de método y no pide aprobaciones duplicadas.
5. Tiene autonomía para resolver detalles técnicos dentro del alcance sin alterar el comportamiento aprobado.
6. Solo consulta ante bloqueos reales, contradicciones, riesgos relevantes o cambios imprescindibles fuera del alcance.
7. Si existe un bloqueo, registra evidencia e impacto y continúa las tareas no afectadas; no improvisa soluciones ni incorpora herramientas no aprobadas.
8. Las autorizaciones especiales se mantienen: en particular, preflight y autorización expresa para crear/reanudar Codespaces, y autorización específica para publicar o modificar `main`.

También se sustituyó en los 12 mensajes la instrucción genérica de presentar un nuevo plan y esperar otra aprobación por una instrucción de verificación focalizada y ejecución directa del alcance aprobado. Las salvaguardas de preservación, seguridad, pruebas, bitácora, límites de rama y autorizaciones especiales permanecen vigentes.

Esta aclaración no cambia el orden ni el alcance de las 12 migraciones; corrige la forma de ejecutarlas para evitar reevaluaciones y demoras innecesarias.


#### ENTRADA — MIG-0007 — Retoma de preparación mínima de Vite (Etapa 3)

- Fecha: 2026-11-30.
- Entrada anterior relacionada: MIG-0006 — BLOQUEADO por falta de resolución DNS hacia GitHub y npm; MIG-0006 conserva su ENTRADA, SALIDA y aclaración históricas sin sobrescritura.
- Etapa / área: Etapa 3 — preparación de estructura mínima y punto de entrada.
- Objetivo: retomar y ejecutar el alcance de preparación de Vite ya aprobado por Vale, sin reabrir decisiones ni presentar un nuevo plan.
- Aprobación vigente de Vale en esta conversación: autoriza `package.json`, `vite.config.js`, `src/app/main.js` como puente de arranque, cuatro carpetas transversales con README descriptivos, adaptación mínima de `index.html`, lockfile npm, `netlify.toml` solo si es técnicamente necesario y Vite como única dependencia. No autoriza Vitest ni otras herramientas. Autoriza expresamente crear un único Codespace de EnOrden con 2 núcleos y 5 minutos de inactividad si está disponible, condicionado a que un preflight actual confirme que no habrá cargos. Se mantienen las exclusiones: no reescritura del monolito, extracción de módulos, cambios funcionales o de datos, modificación de `main`, PR ni despliegues.
- Rama y SHA remoto inicial verificado: `EnOrden-Desarrollo` — `d538c1e9a1c0def0e0ce342358d7d8f8ad51d353`.
- Estado de `main` de referencia anterior: `7316c1098f2972481470bef18bc7b067c7cf7845`; no se modifica.
- Archivos previstos: `MIGRACION_CHECKLIST.md` para el registro; implementación posterior limitada a `package.json`, `package-lock.json`, `vite.config.js`, `src/app/main.js`, README de `src/shared/ui/`, `src/infrastructure/providers/`, `src/platform/web/`, `src/styles/`, y adaptación mínima de `index.html`; `netlify.toml` solo si se demuestra necesario.
- Estado inicial verificado antes de esta entrada: el árbol remoto consultado contiene `index.html` pero no `package.json`, `package-lock.json`, `vite.config.js` ni archivos bajo `src/`; no se observó `netlify.toml`. No se ha editado ningún archivo de aplicación.
- Preflight pendiente y obligatorio antes de crear el Codespace: confirmar estado de facturación, uso/cuota vigente y bloqueo de gasto para Codespaces. Los valores de la revisión histórica de la sección 12 no se consideran evidencia actual. La autorización de Vale es condicional y no permite crear el entorno si el preflight no demuestra costo cero.
- Restricción de herramientas conocida al abrir: las herramientas GitHub disponibles permiten lecturas GET de repositorios y escrituras de contenido en repositorios, pero no exponen acciones de Codespaces ni acceso al panel de facturación/uso de la cuenta. No se debe inferir costo cero ni cuota disponible a partir del registro histórico. No se intentará crear ni reanudar el entorno sin evidencia actual.
- Resultado esperado: si el preflight puede verificarse y resulta seguro, crear el único Codespace autorizado, comprobar rama/SHA/estado Git y conectividad a GitHub/npm, y ejecutar directamente la implementación aprobada con pruebas. Si no es posible verificar costo cero, bloquear la creación y registrar la evidencia/limitación sin buscar alternativas.
- Riesgos: cargos no verificables, cuota actual desconocida y conectividad DNS previamente fallida. No se ejecutará ninguna operación que pueda generar cargos sin verificación actual.
- Estado: EN CURSO; todavía no se ha creado ni reanudado Codespace y no se han modificado archivos de aplicación.


#### SALIDA — MIG-0007 — Retoma de preparación mínima de Vite (Etapa 3)

- Fecha: 2026-11-30.
- Entrada relacionada: ENTRADA — MIG-0007.
- Estado final: BLOQUEADO antes de crear Codespaces o modificar archivos de aplicación.
- Trabajo realizado:
  - Leída la continuidad vigente de `MIGRACION_CHECKLIST.md` y confirmada la SALIDA BLOQUEADA de MIG-0006. MIG-0006 no se reabrió ni se sobrescribió.
  - Verificada la rama remota `EnOrden-Desarrollo` y el estado del árbol. SHA al abrir MIG-0007: `d538c1e9a1c0def0e0ce342358d7d8f8ad51d353`. El árbol consultado contiene `index.html` y no contiene `package.json`, `package-lock.json`, `vite.config.js`, `src/` ni `netlify.toml`.
  - Registrada la ENTRADA MIG-0007 con la aprobación explícita de Vale y el límite condicional de costo cero.
  - Inspeccionado el inventario de herramientas disponible en esta sesión: no hay ninguna acción de Codespaces para listar, crear, reanudar, configurar o detener instancias. La herramienta GitHub disponible para fetch está limitada a solicitudes GET de recursos/repositorios aprobados y excluye expresamente endpoints sensibles de usuario/facturación. Las acciones de escritura de GitHub disponibles son operaciones de contenido del repositorio, no de administración de Codespaces.
  - Por lo anterior, no existe en esta sesión una vía autorizada para consultar el panel actual de facturación/cuota/bloqueo de gasto de la cuenta ni para crear el Codespace solicitado. El registro histórico de la sección 12 no se usó como evidencia actual.
- Preflight de costo cero:
  - Facturación actual: NO VERIFICABLE desde las herramientas disponibles.
  - Cuota de cómputo actual: NO VERIFICABLE.
  - Cuota de almacenamiento disponible actual: NO VERIFICABLE.
  - Presupuesto/bloqueo de gasto actual: NO VERIFICABLE.
  - Resultado: preflight NO APROBADO por falta de evidencia. No se puede afirmar que la creación no generará cargos.
- Codespaces: no se creó ni reanudó ningún entorno. No se intentó ninguna operación de creación. No se modificaron planes, tarjetas, presupuesto ni configuración de gasto.
- Conectividad: no se ejecutaron pruebas DNS/HTTPS desde Codespaces porque no fue posible verificar el preflight ni crear el entorno. Por tanto, no se afirma que DNS continúe bloqueado ni que se haya recuperado. La última evidencia DNS disponible sigue siendo la de MIG-0006 y no se presenta como una medición actual.
- Implementación: no se modificó `index.html` ni ningún archivo de aplicación; no se crearon manifiestos, configuración Vite, carpetas o lockfile; no se instaló Vite ni ninguna otra dependencia.
- Pruebas: no se ejecutaron instalación npm, build, servidor Vite, pruebas de aplicación, persistencia, revisión visual ni Deploy Preview, porque el entorno de ejecución autorizado no pudo crearse bajo las condiciones de costo cero verificables.
- PR / despliegue / merge / sincronización / cambios en `main`: ninguno.
- Archivos modificados: únicamente `MIGRACION_CHECKLIST.md`, para registrar ENTRADA y SALIDA MIG-0007.
- Riesgo/bloqueo: falta de acceso verificable a facturación/cuotas actuales y ausencia de acciones de administración de Codespaces en esta sesión. Crear el entorno sin ese control contravendría la regla de costo cero.
- Decisiones de Vale: no se requiere una nueva aprobación del alcance ni del plan técnico. La aprobación y autorización condicional expresadas en esta conversación permanecen vigentes; no se solicita repetirlas.
- Siguiente paso concreto: retomar MIG-0007 cuando esta sesión disponga de acceso verificable al preflight de facturación/cuota y a la creación de Codespaces; antes de eso no crear el entorno ni modificar el código.
- Estado de MIG-0007: BLOQUEADO; ENTRADA y SALIDA registradas.
- SHA remoto al abrir MIG-0007: `d538c1e9a1c0def0e0ce342358d7d8f8ad51d353`. SHA del commit que registra la SALIDA: pendiente de verificación posterior a esta escritura.


#### ACLARACIÓN — MIG-0007 — SHA del cierre

- Fecha: 2026-11-30.
- La SALIDA BLOQUEADA de MIG-0007 quedó registrada en el commit remoto `3fa8345ae11619543d89bdedbbe06e20bf5503e7`.
- La ENTRADA y SALIDA de MIG-0007 permanecen cerradas como BLOQUEADAS; no se creó Codespace ni se modificó código de aplicación.

---

## 14. Revisión integral de continuidad, preflight de Codespaces y preparación de creación — 2026-11-30

#### ENTRADA — MIG-0008 — Revisión integral y preflight operativo de Codespaces

- Fecha y hora de inicio: 2026-11-30 23:22:23 (America/Santiago, UTC-03:00).
- Proceso anterior relacionado: MIG-0007 — cerrado como BLOQUEADO porque en aquella sesión no existían herramientas para consultar la cuenta ni administrar Codespaces. MIG-0007 conserva intactas su ENTRADA, SALIDA y aclaración.
- Etapa / área: Etapa 3 — preparación mínima de Vite; preflight económico y preparación manual de GitHub Codespaces.
- Objetivo: revisar nuevamente la bitácora completa, el plan maestro, las reglas y las dos especificaciones de arquitectura; documentar las verificaciones de facturación/configuración que Vale realizó directamente en GitHub; determinar si se cumplen las condiciones aprobadas para crear un único Codespace y preparar la guía paso a paso que Vale ejecutará en la interfaz.
- Motivo: Vale solicita que la bitácora refleje las verificaciones realizadas y que el asistente la guíe, una acción por vez, para crear, configurar, abrir, guardar y detener el Codespace, dado que el asistente no dispone de acciones de administración de Codespaces en esta sesión.
- Rama y SHA inicial: `EnOrden-Desarrollo` — `5d421a38c833924409fec766b70f694e4a0776fd`.
- SHA de `main` no consultado en este proceso; no se requiere modificarlo. Se mantiene la prohibición absoluta de tocar `main` sin autorización expresa y específica.
- Documentos revisados en la rama `EnOrden-Desarrollo`:
  - `MIGRACION_CHECKLIST.md` completo (2.651 líneas al iniciar): historial MIG-0001 a MIG-0007, aprobaciones, plan maestro, protocolo Codespaces, continuidad entre chats, calidad/seguridad y los 12 mensajes oficiales de inicio.
  - `ENORDEN_RULES.md`: reglas de rama, alcance, arquitectura modular, preservación, dependencias, seguridad, pruebas y precedencia documental.
  - `ARQUITECTURA_TECNICA_SPEC.md`: estructura objetivo, responsabilidades de app/shared/modules/providers/platform/styles, seis capas, contratos, adaptadores, dirección de dependencias, prohibición de ciclos, datos y estrategia de transición.
  - `ARQUITECTURA_SPEC.md`: requisitos generales, funcionamiento offline-first y multiplataforma, almacenamiento, sincronización, seguridad, distribución y decisiones técnicas que siguen pendientes.
- Plan vigente confirmado: Etapas 0, 1 y 2 cerradas/aprobadas; corresponde ejecutar Etapa 3 antes de migrar módulos. El orden posterior aprobado permanece: Listas, Notas, Calendario, Tareas (incluido Compartidos), Rutinas, Chat y Entretención; luego servicios/infraestructura, integración, regresión, auditoría y publicación solo con autorización expresa. No se adelantan módulos ni se rediseña el plan.
- Alcance aprobado de Etapa 3, sin ampliación: `package.json`, `package-lock.json`, `vite.config.js`, `src/app/main.js` como puente mínimo de arranque, READMEs descriptivos en `src/shared/ui/`, `src/infrastructure/providers/`, `src/platform/web/` y `src/styles/`, adaptación mínima de `index.html`; `netlify.toml` únicamente si se demuestra técnicamente necesario. Vite será la única dependencia nueva. No instalar Vitest ni otras herramientas. No extraer módulos, reescribir el monolito, cambiar UI, reglas, datos, claves/formatos de persistencia, proveedores o integraciones. No crear PR, desplegar, fusionar ni modificar `main`.
- Protocolo Codespaces confirmado: un solo Codespace personal para `ValaBorelli/Enorden`, rama `EnOrden-Desarrollo`, máquina de 2 núcleos, inactividad de 5 minutos si la opción está disponible. No crear duplicados ni aumentar recursos. Guía de trabajo obligatoria de una acción/comando por vez, esperando el resultado de Vale antes de avanzar. Guardar, verificar SHA remoto y detener manualmente al final de cada sesión.
- Evidencia de facturación y uso comunicada por Vale durante esta sesión:
  - Plan de GitHub: Free, US$0.00/mes.
  - Billing overview: consumo medido actual US$0.00; uso facturable de Codespaces US$0.00; consumo facturable mostrado US$0.00 y descuentos US$0.00.
  - En el detalle de Codespaces para el periodo 1–31 de diciembre de 2026 no aparece uso facturable registrado.
  - Presupuesto de Codespaces: US$0.00 gastado de US$0.00; 100%; estado `Usage blocked`.
  - Vale confirmó expresamente que no tiene método de pago registrado y que nunca ha agregado uno.
  - Vale confirmó que nunca ha creado ni utilizado Codespaces y que esta es la primera aplicación que trabaja en GitHub con este flujo. La página `https://github.com/codespaces` muestra únicamente plantillas y no muestra instancias personales existentes.
  - Por la confirmación de que no existen instancias previas, no hay almacenamiento de Codespaces preexistente de Vale que deba inspeccionarse. No se afirmó haber consultado un medidor numérico de almacenamiento disponible.
- Cuota incluida del plan GitHub Free contrastada con la documentación oficial de GitHub consultada en esta sesión: 120 core-hours de Codespaces por desarrollador al mes y 15 GB-month de almacenamiento por desarrollador. Una máquina de 2 núcleos consume 2 core-hours por hora real; el máximo teórico con 120 core-hours es 60 horas de ejecución en el ciclo. La cuota es mensual; detener el entorno detiene el cómputo, pero el almacenamiento continúa mientras la instancia exista.
- Configuración de Codespaces de cuenta que Vale mostró:
  - Tiempo de inactividad predeterminado actual: 30 minutos; deberá cambiarse a 5 minutos antes de crear, si GitHub permite ese valor.
  - Retención predeterminada: 30 días; no se indicó que deba cambiarse.
  - Imagen de host: Stable.
  - Región: Automatic.
  - No hay Codespaces secrets configurados.
  - Preferencias de editor disponibles: Visual Studio Code, Visual Studio Code for the Web y JupyterLab preview; se utilizará VS Code para la Web para la guía desde navegador, sin instalar extensiones.
  - Otras opciones visibles de sincronización, GPG y notificaciones aparecen desactivadas; no forman parte de la configuración aprobada y no se modificarán.
  - En la sección de acceso y seguridad, la opción observada aparece en Disabled; no se ampliarán permisos ni se cambiará esta configuración como parte de la creación.
- Conclusión del preflight: con la información aportada por Vale, el plan Free, ausencia confirmada de método de pago, presupuesto de Codespaces en cero con `Usage blocked`, consumo facturable mostrado en cero y ausencia confirmada de uso/instancias anteriores, se cumplen las condiciones operativas de costo cero establecidas en el protocolo para proceder con la creación del único Codespace aprobado. No se habilitará gasto ni se añadirá un método de pago. La cuota incluida no debe confundirse con un permiso para consumir más allá de ella.
- Limitaciones: el asistente no dispone de una acción de administración para crear, listar, reanudar, configurar o detener Codespaces directamente. Vale realizará las acciones gráficas siguiendo instrucciones paso a paso; el asistente revisará cada resultado antes de indicar la siguiente acción. La interfaz de GitHub puede cambiar o presentar opciones distintas; no se deben adivinar valores ni seleccionar `main`.
- Resultado esperado: dejar asentada la revisión y comenzar la preparación manual de la configuración de cuenta; después crear exactamente un Codespace en `EnOrden-Desarrollo`, 2 núcleos, 5 minutos de inactividad, editor web, imagen Stable y región automática si se mantienen disponibles. Verificar rama, SHA y estado Git desde terminal antes de modificar archivos.
- Fuera de alcance: cambiar facturación, añadir método de pago, habilitar consumo adicional, comprar cuota, cambiar plan, modificar permisos/seguridad no aprobados, crear instancias duplicadas, instalar extensiones no autorizadas, tocar `main`, modificar código de aplicación en esta revisión.
- Archivos previstos para modificación en este proceso: únicamente `MIGRACION_CHECKLIST.md`, para registrar esta ENTRADA y SALIDA. No modificar archivos de aplicación.
- Estado: EN CURSO al registrar la ENTRADA.

#### SALIDA — MIG-0008 — Revisión integral y preflight operativo de Codespaces

- Fecha y hora de término: 2026-11-30 23:22:23 (America/Santiago, UTC-03:00; mismo sello de la consulta de hora local usada para esta revisión).
- Entrada relacionada: ENTRADA — MIG-0008.
- Estado final: COMPLETADO para revisión documental y preflight; preparación/creación gráfica del Codespace queda como siguiente actividad guiada, no ejecutada todavía.
- Trabajo realizado:
  - Revisada nuevamente la bitácora completa y sus acuerdos vigentes, incluyendo las salidas bloqueadas MIG-0004, MIG-0005, MIG-0006 y MIG-0007, sin reabrirlas ni sobrescribirlas.
  - Revisados el plan maestro, la secuencia aprobada, el alcance exacto de Etapa 3, el protocolo operativo de Codespaces y las reglas de continuidad y control de calidad.
  - Revisados `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md` y `ARQUITECTURA_SPEC.md`. No se detectó contradicción que impida iniciar la preparación de Codespaces dentro del alcance ya aprobado.
  - Documentadas las evidencias de cuenta y configuración entregadas por Vale, y contrastada la cuota incluida de GitHub Free con documentación oficial.
  - Confirmado que no se debe volver a pedir a Vale que repita comprobaciones ya realizadas, salvo que las condiciones cambien o se necesite verificar el consumo antes de una sesión futura.
  - Confirmado que la guía a Vale será estrictamente secuencial: una acción o comando por mensaje, indicando dónde realizarlo y esperando el resultado antes de continuar.
- Archivos modificados: solo `MIGRACION_CHECKLIST.md` mediante este registro. No se modificó código ni configuración de la aplicación.
- Pruebas ejecutadas: revisión documental y contraste de cuota del plan. No se ejecutaron comandos, instalación, compilación, servidor local, pruebas funcionales, inspección visual ni Deploy Preview.
- Pruebas no ejecutadas: todas las pruebas de Etapa 3 que requieren Codespaces quedan pendientes hasta que el entorno esté creado y se verifique su estado.
- Codespaces: todavía no creado ni iniciado. No se ha consumido cuota de cómputo o almacenamiento mediante una instancia de EnOrden en esta sesión.
- Configuración de cuenta: no se cambió aún el tiempo de inactividad de 30 a 5 minutos; queda como primera acción gráfica de preparación.
- Problemas o desviaciones: ninguna desviación del plan. El asistente no puede operar directamente la interfaz de administración de Codespaces, por lo que Vale realizará las acciones siguiendo instrucciones.
- Decisiones de Vale vigentes: autorización condicional ya otorgada para crear un único Codespace de 2 núcleos con inactividad de 5 minutos, siempre bajo las condiciones de costo cero comprobadas; no se solicita una aprobación duplicada.
- Pendientes:
  1. Cambiar el tiempo de inactividad predeterminado a 5 minutos, si GitHub ofrece el valor.
  2. Crear un único Codespace desde el repositorio `ValaBorelli/Enorden`, seleccionando expresamente `EnOrden-Desarrollo`, nunca `main`.
  3. Seleccionar máquina de 2 núcleos y VS Code para la Web; mantener imagen Stable y región Automatic si aparecen como opciones.
  4. Verificar desde la terminal rama, SHA y estado de Git antes de cualquier cambio.
  5. Continuar Etapa 3 según el alcance ya aprobado.
- Riesgos conocidos: el cómputo se consume mientras la instancia está activa; el almacenamiento se sigue contabilizando mientras exista aunque esté detenida. La protección de inactividad de 5 minutos no sustituye el apagado manual. No hay margen para habilitar uso pagado ni crear otra instancia.
- Rama y SHA final de referencia de este proceso: `EnOrden-Desarrollo`; el commit que registra esta SALIDA se verificará inmediatamente después de la escritura.
- Siguiente paso concreto: Vale abrir `https://github.com/settings/codespaces` y cambiar el tiempo de inactividad predeterminado de 30 a 5 minutos si el selector lo permite. El asistente debe esperar la captura/confirmación antes de indicar el paso siguiente.
- Estado de MIG-0008: ENTRADA y SALIDA registradas; revisión y preflight completados. La creación del Codespace no forma parte de lo ejecutado en este registro.



---

## MIG-0009 — Creación y diagnóstico inicial del Codespace

#### ENTRADA — MIG-0009 — Creación y diagnóstico inicial del Codespace

- Fecha y hora: 2026-12-01 00:31:13 (America/Santiago, UTC-03:00).
- Etapa / área: preparación operativa previa a Etapa 3; GitHub Codespaces y almacenamiento.
- Objetivo: crear y validar el único Codespace autorizado, comprobar la rama y configuración visible, medir el espacio del entorno y establecer un protocolo de trabajo que reduzca el tiempo de cómputo activo.
- Motivo: habilitar un entorno donde ejecutar la preparación mínima de Vite aprobada para Etapa 3, manteniendo el control de cuota y evitando gastos.
- Alcance incluido: creación guiada del Codespace en `EnOrden-Desarrollo`; apertura en VS Code para la Web; aceptación de confianza de la carpeta del repositorio; revisión de datos visibles de máquina/almacenamiento; consultas de solo lectura mediante `df` y `du`; revisión de la vista de facturación comunicada por Vale; definición del protocolo operativo de sesiones.
- Fuera de alcance: instalar Vite o dependencias; modificar archivos de aplicación; cambiar la máquina; crear otra instancia; eliminar el Codespace; cambiar plan, presupuesto, método de pago o configuración de seguridad; modificar `main`; crear PR, desplegar o fusionar.
- Rama y SHA inicial remoto: `EnOrden-Desarrollo`, SHA `820e1be212df0d28ad0c1257e6172d9659f37ef5` (verificado al iniciar este registro). El Codespace se creó seleccionando explícitamente `EnOrden-Desarrollo`, nunca `main`.
- Archivos y recursos involucrados: repositorio `ValaBorelli/Enorden`; `MIGRACION_CHECKLIST.md` para este registro. No se planificó modificar archivos de aplicación.
- Dependencias y requisitos previos: MIG-0008; GitHub Free; autorización previa de Vale para una única instancia de 2 núcleos y timeout de inactividad de 5 minutos, bajo condición de costo cero.
- Estado inicial: no existía Codespace para este repositorio. Vale había ajustado previamente el timeout de inactividad a 5 minutos. El preflight de MIG-0008 documentó plan Free, ausencia de método de pago, presupuesto Codespaces de US$0 con estado `Usage blocked` y uso facturable mostrado de US$0.
- Riesgos: cómputo se consume mientras la instancia está activa; el almacenamiento puede seguir contabilizándose mientras exista aunque esté detenida. La capacidad del disco virtual no equivale a la cuota mensual facturable. El indicador de 11,21 GB debe tratarse como tamaño/almacenamiento mostrado para la instancia, no como 11,21 GB-mes ya consumidos.
- Resultado esperado: un solo Codespace en la rama correcta, 2 núcleos, sin gastos habilitados; mediciones iniciales documentadas; ningún cambio funcional o de código; entorno detenido al finalizar la sesión.
- Criterios de salida: creación y rama confirmadas por la interfaz; configuración visible de 2 núcleos; comandos de diagnóstico completados; resultados y límites de medición asentados; instancia detenida por Vale; SHA remoto y archivos modificados documentados.
- Aprobación de Vale: autorización previa registrada en MIG-0008 para crear exactamente un Codespace de 2 núcleos con timeout de 5 minutos y costo cero. Vale estableció además el protocolo de trabajo breve, secuencial y basado en comandos.
- Responsable: Vale realiza las acciones gráficas y ejecuta los comandos; asistente proporciona instrucciones y analiza resultados.
- Estado: EN CURSO al registrar la ENTRADA.

#### SALIDA — MIG-0009 — Creación y diagnóstico inicial del Codespace

- Fecha y hora de término: 2026-12-01 00:31:13 (America/Santiago, UTC-03:00; hora de registro de esta salida).
- Entrada relacionada: ENTRADA — MIG-0009.
- Estado final: COMPLETADO para creación y diagnóstico inicial. La comprobación de consumo facturable de almacenamiento permanece pendiente por limitación/ausencia de datos en la interfaz de facturación; esto no bloquea el registro de las mediciones locales ni autoriza asumir una cifra facturable.
- Trabajo realizado:
  - Vale creó exactamente un Codespace desde el repositorio, seleccionando explícitamente la rama `EnOrden-Desarrollo`. No seleccionó `main`.
  - Nombre automático mostrado: `ubiquitous succotash`; propietario mostrado: `ValaBorelli`.
  - La lista de Codespaces mostró: `EnOrden-Desarrollo`, `No changes`, máquina `2-core • 8GB RAM • 32 GB`, indicador de almacenamiento `11.21GB` y última actividad aproximada de 11 minutos al momento de la consulta.
  - Vale abrió el Codespace mediante `Open in browser` (VS Code para la Web) y aceptó `Trust the authors of the files in this folder` para el repositorio propio.
  - Se confirmó visualmente que el prompt de terminal indicaba `/workspaces/Enorden (EnOrden-Desarrollo)`.
  - Se ejecutaron únicamente comandos de lectura:
    1. `df -h`:
       - `overlay`: 32G tamaño, 12G usados, 19G disponibles, 38%, montado en `/`.
       - `tmpfs`: 64M, 0 usado.
       - `shm`: 64M, 0 usado.
       - `/dev/root`: 29G tamaño, 16G usados, 14G disponibles, 54%, montado en `/vscode`.
       - `/dev/sdb1`: 44G tamaño, 2.3G usados, 40G disponibles, 6%, montado en `/tmp`.
       - `/dev/loop4`: 32G tamaño, 12G usados, 19G disponibles, 38%, montado en `/workspaces`.
    2. `du -h -d 1 /workspaces/Enorden /home/codespace 2>/dev/null | sort -h`:
       - repositorio `/workspaces/Enorden`: 2.8M total.
       - `assets`: 412K.
       - `.git`: 1.4M.
       - `/home/codespace`: 896M total.
       - subcarpetas relevantes: `.cache` 562M; `.local` 245M; `.vscode-remote` 39M; `.npm` 35M; `.oh-my-zsh` 17M; restantes, tamaños menores.
    3. `sudo du -xhd1 / 2>/dev/null | sort -h`:
       - raíz visible `/`: 9.5G.
       - `/usr`: 7.1G.
       - `/opt`: 1.4G.
       - `/home`: 896M.
       - `/go`: 183M.
       - `/var`: 25M.
       - `/root`: 19M.
       - otras carpetas, tamaños menores.
  - Interpretación registrada: el repositorio ocupa 2.8 MB; la mayor parte de los tamaños observados corresponde al sistema/herramientas del entorno y no al código de EnOrden. Las mediciones de `df` describen sistemas de archivos/capacidad de disco de la instancia y no deben equipararse a los 15 GB-mes incluidos ni interpretarse directamente como consumo facturable de almacenamiento.
  - Facturación: Vale consultó Usage by products > Codespaces y observó Billable usage US$0, Consumed usage US$0 y Discounts US$0. En el detalle del período 1–31 de diciembre de 2026 apareció `No usage found`; al cambiar a `Last month`, la interfaz primero siguió mostrando `Not found` y luego `Something went wrong`. No se obtuvo una medición de GB-mes de almacenamiento facturable. No se debe concluir que el almacenamiento facturable sea cero solo por esos mensajes.
  - Vale informó que el menú de tres puntos de la instancia contiene: Rename; Export change to a branch; Change machine type; Auto delete codespace; Open in browser; Open in Visual Studio Code; Open in JupyterLab. No se cambió la máquina ni se activó auto-delete.
  - Al terminar, Vale detuvo manualmente el Codespace desde la lista de `https://github.com/codespaces`. No se eliminó.
  - Vale estableció el protocolo de trabajo para las siguientes sesiones: mientras el Codespace esté activo, el asistente enviará un solo comando por mensaje, breve y preciso; Vale lo copiará/pegará en terminal y devolverá la salida completa; no habrá explicaciones ni preguntas extensas durante el tiempo activo. Si hace falta conversar, explicar o decidir, el asistente indicará expresamente que detenga el Codespace antes de conversar. Mantener orden, una acción por vez y esperar cada resultado.
- Archivos creados/modificados/movidos/eliminados durante el diagnóstico: ninguno en la aplicación. Los comandos ejecutados fueron de consulta. La interfaz mostró `No changes`; no se ejecutó `git status` dentro de la terminal ni se obtuvo SHA local, por lo que ambos quedan pendientes de verificación antes de editar.
- Pruebas ejecutadas: ninguna prueba de aplicación. Solo consultas de tamaño/uso de disco mediante `df` y `du`.
- Pruebas no ejecutadas: `git status`, `git branch --show-current`, `git rev-parse HEAD`, instalación de Vite, build, servidor local, pruebas funcionales, revisión visual y Deploy Preview.
- Revisión visual / Deploy Preview: no realizada.
- Problemas o desviaciones:
  - La interfaz de facturación no permitió recuperar un registro fiable del mes anterior; el error `Something went wrong` se conserva como limitación observada, no se atribuye a una causa no demostrada.
  - No se ha medido directamente el consumo facturable de almacenamiento en GB-mes.
  - La capacidad de disco de 32 GB y el uso de 12 GB mostrados por `df` no son equivalentes a la cuota mensual incluida de 15 GB-mes.
- Decisiones de Vale: adoptar el protocolo de ping-pong de comandos descrito arriba; evitar conversaciones largas mientras la instancia está activa; detener el Codespace para cualquier explicación o decisión. No se autoriza ampliar el alcance de Etapa 3.
- Pendientes:
  1. En la próxima sesión, reabrir la misma instancia detenida; no crear otra.
  2. Antes de cualquier modificación, ejecutar de uno en uno `git branch --show-current`, `git status --short --branch` y `git rev-parse HEAD`; comprobar que la rama es `EnOrden-Desarrollo`, que el árbol está limpio o explicar cualquier diferencia, y que el SHA local corresponde al remoto esperado.
  3. Consultar de nuevo el medidor de uso/almacenamiento de Codespaces si la interfaz ya refleja el ciclo actual; no asumir que el mensaje de error equivale a consumo cero.
  4. Continuar Etapa 3 exactamente según el alcance aprobado en MIG-0008: Vite únicamente; archivos permitidos `package.json`, `package-lock.json`, `vite.config.js`, puente mínimo `src/app/main.js`, README descriptivos en las carpetas aprobadas y adaptación mínima de `index.html`; `netlify.toml` solo si es técnicamente necesario. No Vitest, no módulos, no reescritura, no cambios funcionales/datos/persistencia/proveedores/integraciones.
  5. Registrar cada proceso con ENTRADA/SALIDA y SHA, y detener manualmente el Codespace al cerrar cada sesión.
- Riesgos conocidos: las 120 core-hours mensuales de GitHub Free equivalen teóricamente a 60 horas de reloj en máquina de 2 núcleos; el cómputo se pausa al detener la instancia. El almacenamiento puede seguir contando mientras la instancia exista detenida. No añadir método de pago, no habilitar gasto, no superar cuotas ni crear duplicados. La configuración de 2 núcleos fue confirmada visualmente; no se volvió a consultar el timeout en esta sesión, aunque Vale lo había ajustado a 5 minutos previamente.
- Rama y SHA final remoto de referencia: `EnOrden-Desarrollo`, `820e1be212df0d28ad0c1257e6172d9659f37ef5` (SHA remoto consultado al iniciar el registro; no se hicieron cambios de código ni se modificó la rama durante las consultas). SHA local del Codespace pendiente de lectura.
- Siguiente paso concreto: en una próxima sesión, Vale abrirá el mismo Codespace detenido. El asistente enviará solo el primer comando de verificación de rama y esperará la salida. No instalar ni modificar nada hasta verificar rama, estado y SHA.
- Estado de MIG-0009: ENTRADA y SALIDA registradas; diagnóstico inicial completado con la limitación de facturación indicada.



#### ACLARACIÓN — MIG-0009 — Verificación del commit de bitácora

- Fecha y hora: 2026-12-01 00:31:36 (America/Santiago, UTC-03:00).
- Se verificó después de la escritura que la rama remota `EnOrden-Desarrollo` apunta al commit `c382e1b9041182c3e0d4e7e8aab16f202cc2244b`.
- SHA del blob actualizado de `MIGRACION_CHECKLIST.md`: `000a7da300f74e0d699ff7b3c818bae56459ce38`.
- La referencia `820e1be212df0d28ad0c1257e6172d9659f37ef5` mencionada en la SALIDA de MIG-0009 corresponde al SHA remoto consultado al iniciar el proceso, no al SHA final posterior a registrar esta bitácora. Esta aclaración conserva el registro original y deja constancia del SHA final verificado.
- Verificación: rama `EnOrden-Desarrollo`; commit remoto coincide exactamente con `c382e1b9041182c3e0d4e7e8aab16f202cc2244b`; ENTRADA y SALIDA MIG-0009 presentes en el archivo.

#### ENTRADA — MIG-0010 — Preparación mínima de Vite (Etapa 3)

- Fecha y hora: 2026-12-01 00:56:14 (America/Santiago, UTC-03:00).
- Etapa / área: Etapa 3 — preparación mínima de Vite.
- Objetivo: preparar la estructura mínima de Vite y conectar la aplicación existente mediante un puente de arranque, preservando íntegramente su comportamiento.
- Alcance autorizado: `package.json`, `package-lock.json`, `vite.config.js`, `src/app/main.js`, READMEs descriptivos en `src/shared/ui/`, `src/infrastructure/providers/`, `src/platform/web/` y `src/styles/`, y adaptación mínima de `index.html`. `netlify.toml` solo si se demuestra técnicamente necesario. Vite será la única dependencia nueva.
- Fuera de alcance: extraer módulos, reescribir el monolito, modificar UI, navegación, reglas funcionales, datos, claves o formatos de persistencia, proveedores e integraciones; instalar Vitest u otras herramientas; incorporar Capacitor, sincronización o servicios nativos; crear PR, desplegar, fusionar o modificar `main`.
- Antecedentes: MIG-0008 aprobó este alcance; MIG-0009 completó la creación y diagnóstico inicial del Codespace. Se revisaron `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md` y los registros previos de `MIGRACION_CHECKLIST.md`.
- Estado inicial del repositorio: rama `EnOrden-Desarrollo`; SHA local sincronizado `c2597c16d46fbc1168ced5b35d1201313a0caa6c`; árbol limpio según verificaciones previas de esta sesión.
- Inventario confirmado: no existen `package.json`, `package-lock.json`, `vite.config.js` ni carpeta `src/`. La aplicación está concentrada en `index.html` y `assets/`.
- Condición técnica observada: `index.html` contiene un único script clásico con funciones globales y manejadores inline. La llamada inicial `render()` está en la línea 3970, antes de la inicialización de `enordenDatePickerState`. Cualquier adaptación deberá conservar el script clásico y verificar que el puente no altere el comportamiento.
- Criterios de salida: crear únicamente los archivos autorizados; instalar solo Vite; verificar configuración y build; revisar el diff completo; documentar pruebas ejecutadas y no ejecutadas; verificar rama y SHA; realizar commit únicamente en `EnOrden-Desarrollo`; detener manualmente el Codespace.
- Responsable: Vale ejecuta los comandos secuenciales; asistente analiza cada salida y proporciona el siguiente comando.
- Estado: EN CURSO.

#### SALIDA — MIG-0010 — Preparación mínima de Vite (Etapa 3)

- Fecha y hora: 2026-12-01 01:21:24 (America/Santiago, UTC-03:00).
- Resultado: preparación mínima de Vite completada dentro del alcance autorizado.
- Archivos incorporados: `package.json`, `package-lock.json`, `vite.config.js`, `src/app/main.js` y los cuatro README descriptivos autorizados.
- `index.html`: se conservó el script clásico y sus funciones globales. Se retiró únicamente la llamada inicial a `render()` y se incorporó el puente de arranque al final del documento. No se reescribió ni dividió el monolito.
- Dependencias: Vite 8.4.0 como única dependencia directa nueva. `npm list --depth=0` confirmó esa condición. `npm audit` informó cero vulnerabilidades.
- Verificación de compilación: `npm run build` finalizó correctamente; Vite transformó cinco módulos. Se inspeccionó el HTML generado y el puente de arranque.
- Verificación visual: se inició el servidor de desarrollo y Vale confirmó que la aplicación se visualizaba y funcionaba correctamente a grandes rasgos.
- Limitaciones de las pruebas: no se ejecutaron pruebas unitarias ni una suite automatizada de regresión funcional. La comprobación visual no equivale a una validación exhaustiva de todos los módulos y flujos.
- Limpieza: se eliminó `dist/` después de la compilación. `node_modules/` permanece como instalación local y no debe incorporarse al repositorio.
- Configuración de Netlify: no se creó `netlify.toml`, porque no se demostró que fuera técnicamente necesario.
- Alcance respetado: no se extrajeron módulos ni se modificaron reglas funcionales, interfaz, navegación, datos, persistencia, proveedores, integraciones o recursos existentes. No se instalaron Vitest ni otras herramientas. No se incorporó Capacitor ni servicios nativos.
- Publicación e integración: no se creó PR, no se desplegó ni se fusionó. `main` no fue modificado.
- Estado: implementación y verificaciones técnicas completadas; pendiente revisión final del estado Git, registro del commit y verificación de sincronización remota.

#### ACLARACIÓN — MIG-0010 — Sincronización final

- Fecha: 2026-12-01.
- Se realizó un `git push origin EnOrden-Desarrollo` normal, sin force push.
- GitHub confirmó la actualización desde `c2597c16d46fbc1168ced5b35d1201313a0caa6c` hasta `87c89ecdff0fbcff8f8ffe1d909ace0187f75246`.
- Verificación posterior mediante `git ls-remote`: la rama remota `EnOrden-Desarrollo` apunta exactamente a `87c89ecdff0fbcff8f8ffe1d909ace0187f75246`.
- `git status` confirmó que la rama local está sincronizada con `origin/EnOrden-Desarrollo`. `node_modules/` permanece local, sin seguimiento y fuera del repositorio.
- No se creó PR, no se desplegó ni se fusionó. La rama `main` no fue modificada.
- Estado: Etapa 3 sincronizada; pendiente registrar y sincronizar esta aclaración.


---

## PROTOCOLO OPERATIVO — GITHUB CODESPACES

**Aplicación obligatoria:** todos los chats que continúen la migración de EnOrden y necesiten trabajar con GitHub Codespaces deben leer y aplicar este protocolo antes de iniciar cualquier acción en Codespaces. Este protocolo complementa las reglas generales de migración; no cambia el orden de las etapas, sus criterios, los mensajes oficiales de inicio ni las autorizaciones de alcance.

### 1. Uso eficiente de la instancia

- Reutilizar la instancia existente de Codespaces asociada al repositorio ValaBorelli/Enorden y trabajar en la rama EnOrden-Desarrollo.
- **No volver a investigar de rutina si el Codespace existe:** su creación y uso en etapas anteriores son hechos establecidos del proyecto. No crear instancias adicionales ni duplicadas. Si la instancia conocida no aparece disponible cuando se necesita, detenerse e investigar únicamente ese problema; consultar a Vale antes de crear otra.
- No repetir el diagnóstico de tipo de máquina, configuración o plan/cuotas de GitHub Free en cada chat. Los datos de referencia vigentes al 2026-12-02 están registrados en ENORDEN_RULES.md y en DOC-0001.
- Mantener el Codespace detenido cuando no se esté trabajando activamente.
- Abrir/reanudar la misma instancia solo para las tareas que realmente requieran su terminal o entorno de ejecución.

### 2. Control del tiempo de cómputo

- Mientras el Codespace esté activo, usar una dinámica breve, secuencial y de una acción por vez.
- El asistente debe enviar **un solo comando por mensaje**, explicar únicamente lo imprescindible y esperar a que Vale devuelva la salida completa antes de entregar el siguiente comando.
- No encadenar varios pasos independientes ni anticipar comandos que dependan de resultados aún no revisados.
- Evitar explicaciones extensas, conversaciones, diagnósticos redundantes y decisiones que puedan resolverse con el Codespace detenido.
- No ejecutar instalaciones, builds, servidores, escaneos ni otras tareas que no sean necesarias para el alcance aprobado.

### 3. Conversaciones fuera de la sesión activa

- Si hace falta explicar, analizar, investigar, comparar alternativas, consultar decisiones o conversar sobre el alcance, el asistente debe indicarle expresamente a Vale: **“Vale, detén el Codespace. Necesitamos conversar”.**
- No mantener la instancia activa durante conversaciones o deliberaciones que no requieran terminal.
- Reanudar el trabajo en terminal solo después de resolver la conversación y confirmar que Vale volvió a abrir la misma instancia.

### 4. Verificaciones obligatorias al reanudar

Antes de modificar archivos o ejecutar acciones que cambien el repositorio:

1. Confirmar que el terminal corresponde al repositorio /workspaces/Enorden.
2. Comprobar la rama activa con git branch --show-current; debe ser EnOrden-Desarrollo.
3. Comprobar el estado con git status --short --branch e identificar cualquier cambio pendiente o archivo sin seguimiento.
4. Comprobar el SHA local con git rev-parse HEAD y contrastarlo con la referencia remota cuando corresponda.
5. Si la rama, el estado o los SHA no coinciden con lo esperado, detenerse y analizar la diferencia antes de modificar nada.

No asumir que el Codespace se reanudó en la rama correcta por el nombre de la instancia o por el contexto de una conversación anterior. Esta comprobación de rama/estado/SHA sigue siendo obligatoria antes de modificar el repositorio; no implica volver a investigar la existencia o configuración general de la instancia.

### 5. Trabajo y pruebas dentro del alcance

- Ejecutar únicamente las acciones necesarias para la etapa o proceso que Vale haya aprobado expresamente.
- Leer las reglas, especificaciones, entradas y salidas pertinentes antes de trabajar, y registrar la ENTRADA requerida antes de iniciar el proceso.
- No instalar dependencias, herramientas ni extensiones fuera del alcance autorizado.
- No ampliar tareas, alterar código, cambiar configuraciones ni adelantar etapas por iniciativa propia.
- Ejecutar solo las pruebas pertinentes y técnicamente disponibles. Registrar resultados reales, comandos ejecutados, limitaciones y pruebas no realizadas; nunca afirmar que una prueba pasó si no se ejecutó.
- Si aparece una necesidad que amplía el alcance, detenerse y solicitar decisión/autorización de Vale antes de continuar.

### 6. Cierre de cada sesión

Antes de cerrar una sesión:

1. Revisar los cambios realizados y confirmar que solo afectan los archivos autorizados.
2. Ejecutar las verificaciones pertinentes, incluida la revisión de diferencias y del estado Git.
3. Registrar en MIGRACION_CHECKLIST.md los avances, archivos afectados, pruebas reales, limitaciones, pendientes y referencias de commit/SHA mediante registros append-only.
4. Crear commits únicamente cuando corresponda y solo en EnOrden-Desarrollo.
5. Cuando la sincronización esté autorizada, realizar un **push normal** a origin EnOrden-Desarrollo; no usar force push ni mecanismos alternativos para simularlo cuando se haya requerido un push normal.
6. Verificar el SHA remoto y confirmar que la rama local y remota quedaron sincronizadas.
7. Detener manualmente el Codespace inmediatamente después de terminar. No dejarlo activo por comodidad ni durante conversaciones posteriores.

No crear PR, desplegar, fusionar ni modificar main sin autorización expresa e independiente de Vale.

### 7. Seguridad, cuotas y costos

- No crear otra instancia, cambiar el tipo/tamaño de máquina, habilitar gastos, aumentar presupuestos ni agregar métodos de pago sin autorización expresa de Vale.
- No asumir que una instancia detenida equivale a una instancia eliminada ni que el almacenamiento deja de contabilizarse.
- Recordar que detener el Codespace pausa el consumo de cómputo, pero **no necesariamente el consumo de almacenamiento** mientras la instancia exista.
- No eliminar el Codespace ni activar eliminación automática sin autorización expresa.
- Si los indicadores de cuota, facturación o almacenamiento son ambiguos, registrar la limitación y no inferir que el consumo es cero.
- **No repetir auditorías de cuota o facturación por rutina.** La referencia ya documentada es: GitHub Free, 120 core-hours mensuales (60 horas de funcionamiento para la máquina conocida de 2 núcleos), 15 GB de almacenamiento, sin método de pago registrado y presupuesto de Codespaces en $0/$0 en la última revisión del 2026-12-02. Revalidar solo si Vale lo solicita, aparece un error de cuota/facturación, cambia la configuración o la tarea exige confirmar un dato que podría haber variado. Esta referencia no sustituye la revisión puntual de consumo cuando exista una razón concreta.

### 8. Autonomía y límites de las herramientas

- El asistente no debe pedirle a Vale que realice manualmente tareas que pueda ejecutar directamente con las herramientas disponibles y autorizadas.
- Antes de pedir una acción manual, comprobar qué herramientas están realmente disponibles para consultar o modificar el repositorio.
- No asumir que el asistente tiene acceso a la terminal, al sistema de archivos del Codespace o a su ciclo de vida. Si no existe una herramienta para abrir, reanudar o controlar la instancia, explicar esa limitación con claridad.
- Cuando una tarea documental pueda completarse directamente mediante las herramientas de GitHub, se puede evitar activar Codespaces, siempre que el método de escritura y sincronización sea compatible con la autorización de Vale. No presentar una escritura mediante API como si fuera un git push normal.
- Respetar siempre el método solicitado por Vale; no sustituir un push normal por manipulación de referencias GitHub API.

**Regla de continuidad para chats siguientes:** antes de iniciar cualquier trabajo que requiera GitHub Codespaces, leer esta sección completa y aplicarla junto con las reglas generales, el orden vigente de migración y la ENTRADA específica del proceso. Si existe una contradicción o falta una autorización, detenerse y consultar a Vale antes de actuar.


#### ENTRADA — MIG-0011 — Migración del módulo Listas

- Fecha y hora: 2026-12-01 08:47 (America/Santiago, UTC-03:00).
- Etapa / módulo: Etapa 4 — Migración 2, subetapa 1 — Listas.
- Objetivo: diagnosticar y migrar incrementalmente el módulo Listas a la arquitectura modular por capas, conservando íntegramente sus funciones, datos, persistencia, interfaz e integraciones vigentes.
- Alcance de este primer tramo: verificación de prerrequisitos; diagnóstico focalizado del código y documentación de Listas; identificación de dependencias con Inicio, Tareas y componentes compartidos; presentación del diagnóstico y plan específico a Vale. No se autoriza todavía modificar código.
- Alcance de implementación previsto, sujeto a aprobación específica de Vale: módulo Listas con las seis capas uniformes `ui/`, `application/`, `domain/`, `data/`, `contracts/` y `tests/`; adaptaciones mínimas de composición/arranque estrictamente necesarias para conectar el módulo sin alterar módulos ajenos; actualización de la documentación propia del módulo cuando corresponda.
- Fuera de alcance: Notas (hasta el cierre verificado de Listas); Inicio, Tareas, Calendario y otros módulos; navegación global, cabecera, diseño o reglas funcionales; cambios en claves/formatos de almacenamiento, IDs, modelos o relaciones; sincronización/backend; dependencias, herramientas o tecnologías nuevas; publicación, PR, despliegue, fusión o modificación de `main`.
- Requisito previo verificado: MIG-0010 — preparación mínima de Vite — cuenta con SALIDA y evidencia posterior de sincronización. La aclaración de sincronización quedó registrada en el commit `b5466e01f64bd4b9ab80e96debc8edfc556ad5ce`; el protocolo de Codespaces quedó registrado en el commit actual previo `d279ae79f04e167abce5680c6be1d51501d09d02`. El commit remoto de referencia al iniciar esta entrada es `d279ae79f04e167abce5680c6be1d51501d09d02`.
- Estado de ramas: `EnOrden-Desarrollo` verificada en GitHub; `main` en `7316c1098f2972481470bef18bc7b067c7cf7845`; comparación `main...EnOrden-Desarrollo`: 46 commits adelante, 0 detrás. No se modifica `main`.
- Archivos y fuentes revisados en modo lectura: `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md`, `LISTAS_SPEC.md`, `NOTAS_SPEC.md`, `index.html`, `package.json`, `src/app/main.js` y árbol del repositorio. La inspección focalizada del código de Listas se realizó sobre `index.html` en las áreas de estado/persistencia, Inicio, renderizado, operaciones y formulario global.
- Hallazgos preliminares: Listas conserva estado en el arreglo global `products` y en `localStorage` bajo la clave `enorden_products`; utiliza el guardado general `save()`, el modal compartido y el botón global «+»; Inicio consulta el total de productos pendientes; la pantalla de Listas contiene las diez secciones documentadas, mientras que el selector de creación ofrece las primeras nueve. Las operaciones existentes son agregar, marcar comprado y eliminar.
- Riesgos iniciales: acoplamiento al estado global y al guardado compartido; el guardado general también persiste tareas y eventos y ejecuta la limpieza de tareas completadas; una extracción que cambie esa ruta podría alterar efectos colaterales existentes. El almacenamiento se carga con `JSON.parse` sin validación local específica para productos. Deben preservarse la clave, el formato, los IDs y el comportamiento del contador de Inicio.
- Criterios de salida de esta subetapa: migración implementada dentro del alcance aprobado; compatibilidad de datos y clave demostrada; operaciones de Listas verificadas; contador de Inicio y coexistencia con Tareas comprobados; imports y límites entre capas revisados; build y pruebas pertinentes ejecutados y registrados; diff limitado y revisado; commit y SHA remoto de `EnOrden-Desarrollo` confirmados; SALIDA propia de Listas incorporada. No iniciar Notas antes de cumplirlos.
- Codespaces: no se creó ni reanudó durante el diagnóstico; no se ejecutaron comandos de terminal. Estado de la instancia existente no comprobado en esta sesión.
- Estado: EN CURSO — diagnóstico y plan pendientes de presentación/aprobación; sin cambios de código.


#### ACUERDO — MIG-0011 — Aprobación específica del alcance de Listas

- Fecha: 2026-12-01.
- Vale aprueba el plan de migración de Listas y autoriza expresamente el ajuste técnico mínimo de integración con Inicio que permita consultar el contador de productos mediante una interfaz pública de Listas, sin acceder a la variable global `products`.
- Límites obligatorios de esa autorización: Inicio conserva exactamente su diseño, comportamiento y resultado; Listas conserva todas sus funcionalidades y comportamiento; no se introducen cambios funcionales, visuales ni de experiencia de usuario; la integración no crea dependencias innecesarias ni condiciona futuras modificaciones de ambos módulos; se mantiene la libertad de ampliar Inicio y Listas posteriormente.
- La autorización se limita exclusivamente a esa integración técnica. No autoriza otros cambios en Inicio, navegación global, Tareas, Calendario ni otros módulos, ni cambios funcionales, visuales o de experiencia de usuario en Listas.
- Se ratifica la preservación de claves, formatos, IDs, relaciones, permisos, preferencias y datos existentes. No se incorporarán dependencias o tecnologías nuevas.
- Estado: alcance aprobado. Implementación pendiente de iniciar dentro de estos límites; no se declara realizado ningún cambio funcional ni técnico por este acuerdo.

#### ACUERDO — MIG-0011 — Compatibilidad de persistencia compartida

- Fecha: 2026-12-01.
- Vale autoriza expresamente incorporar una interfaz pública de persistencia de Listas, conectada desde la composición de la aplicación, para conservar el efecto actual por el cual `save()` también guarda los productos cuando Tareas realiza cambios.
- La integración debe preservar íntegramente el orden, momento, frecuencia y resultado del guardado actual, incluida la persistencia de tareas, productos y eventos y la limpieza de tareas completadas.
- Tareas no debe depender del estado interno de Listas ni modificarse en sus reglas, lógica o funcionamiento.
- No se autorizan cambios en el formato de almacenamiento, clave `enorden_products`, datos, IDs ni comportamiento de Listas.
- La autorización se limita a la conexión técnica indispensable y no habilita refactorizaciones adicionales ni modificaciones de otros módulos.
- Se mantiene vigente el acuerdo anterior sobre el contador de Inicio y todos sus límites.
- Estado: autorización concedida; implementación pendiente de verificación técnica y ejecución.

#### ACLARACIÓN — MIG-0011 — Estado de autorización

- El diagnóstico y el plan de migración fueron presentados y aprobados por Vale en la conversación de trabajo.
- La autorización de implementación comprende tanto la consulta pública del contador desde Inicio como la interfaz pública de persistencia conectada desde la composición de la aplicación.
- La implementación aún no ha comenzado. No se declara ningún cambio de código realizado.

#### SALIDA — MIG-0011 — Migración del módulo Listas

- Fecha: 2026-12-02.
- Implementación: completada dentro del alcance aprobado.
- Capas incorporadas: `domain/`, `application/`, `data/`, `ui/`, `contracts/` y `tests/`.
- Integración: Inicio consulta el contador mediante la API pública de Listas. La persistencia compartida se conecta desde `src/app/main.js`, conservando el efecto de guardado de productos desde `save()`.
- Compatibilidad: se conserva la clave `enorden_products`, el formato de los productos, sus IDs, las secciones y las operaciones existentes.
- Tareas: no se modificó su lógica ni se incorporó dependencia sobre el estado interno de Listas.
- Pruebas automatizadas: 5 aprobadas, 0 fallidas.
- Build de Vite: completado correctamente.
- `git diff --check`: completado sin errores.
- Pruebas visuales realizadas por Vale: Inicio, contador, operaciones de Listas, persistencia tras recargar y coexistencia con Tareas; resultado satisfactorio.
- Revisión de alcance: cambios de aplicación limitados a `index.html`, `src/app/main.js` y los archivos nuevos de `src/modules/listas/`. Se conserva `node_modules/` como contenido local sin seguimiento y no se incorpora al commit.
- No se modificó `main`, no se creó PR ni se publicó o desplegó la aplicación.
- Estado: implementación y pruebas completadas. Pendiente de commit, verificación del SHA remoto y confirmación final de cierre.

#### VERIFICACIÓN FINAL — MIG-0011

- Commit de cierre: `c8caf676e9cf822e619529fff8a93822e52db8c1`.
- Push realizado correctamente a `origin/EnOrden-Desarrollo`.
- SHA de `HEAD` y `origin/EnOrden-Desarrollo` verificados: idénticos.
- Estado de sincronización: rama local y remota sincronizadas, sin commits pendientes.
- `node_modules/` permanece local y sin seguimiento; no fue incluido en el commit.
- Estado: MIG-0011 cerrada. No se modifica `main`. La siguiente subetapa, Notas, requiere su propia ENTRADA y autorización correspondiente.


#### ENTRADA — AUD-0001 — Auditoría y reconciliación documental de etapas 2 y 3

- Fecha: 2026-12-02.
- Etapa / área: Auditoría documental de la bitácora de migración.
- Objetivo: revisar los estados pendientes de las etapas 2 y 3, contrastarlos con las decisiones aprobadas, los archivos existentes y las SALIDAS registradas; corregir únicamente estados y documentación que cuenten con evidencia verificable.
- Alcance incluido: revisión de los registros históricos pertinentes; contraste de la definición del patrón técnico con las especificaciones y decisiones aprobadas; contraste de la preparación Vite con MIG-0010; actualización de casillas/estados solo cuando exista evidencia; registro de SALIDA y de cualquier pendiente real.
- Fuera de alcance: cambios de código de la aplicación; nuevas decisiones arquitectónicas; modificar main; iniciar Notas u otra migración de módulo; PR, merge, deploy o publicación.
- Rama y SHA inicial: EnOrden-Desarrollo, 1f767462cc5d92c2a13c03ad1c22dc4beed0a6a7 (referencia verificada al cierre de MIG-0011).
- Archivos involucrados: MIGRACION_CHECKLIST.md; documentos rectores y técnicos solo se consultarán.
- Dependencias: MIG-0010 y MIG-0011 cerradas; reglas de ENTRADA/SALIDA y protocolo operativo de Codespaces.
- Riesgo: marcar etapas como completadas sin evidencia suficiente o alterar la trazabilidad histórica.
- Criterio de salida: cada casilla revisada coincide con evidencia; los registros históricos se conservan; toda corrección se agrega como aclaración; los pendientes reales quedan explícitos; SALIDA y SHA quedan documentados.
- Aprobación: Vale solicitó expresamente solucionar los pendientes documentales de la bitácora el 2026-12-02.
- Método de actualización: cambio documental directo en la rama mediante la API de contenidos de GitHub; no equivale a un git push ejecutado desde Codespaces.
- Estado: EN CURSO.


#### SALIDA — AUD-0001 — Auditoría y reconciliación documental de etapas 2 y 3

- Fecha: 2026-12-02.
- Entrada relacionada: AUD-0001.
- Estado final: COMPLETADO.
- Resultado de Etapa 2: MIG-0003 contiene ENTRADA, aprobación expresa del patrón y SALIDA. La arquitectura técnica vigente define las seis capas del módulo, las responsabilidades de app/shared/providers/platform/styles, las reglas de dependencias e imports, contratos, composición y prevención de ciclos, la compatibilidad progresiva con la web, la preservación de datos y las categorías/criterios de pruebas. Las decisiones técnicas aprobadas y las que permanecen abiertas están distinguidas en la documentación. Vale aprobó el patrón el 2026-11-30. Se marcaron como completadas las diez tareas de Etapa 2. No fue necesario modificar los documentos técnicos.
- Resultado de Etapa 3: los intentos MIG-0004, MIG-0005, MIG-0006 y MIG-0007 permanecen como registros históricos BLOQUEADOS; no se alteraron. La ejecución posterior MIG-0010 sí completó la preparación autorizada: package.json, package-lock.json, vite.config.js, src/app/main.js, READMEs de las cuatro carpetas transversales y adaptación mínima de index.html. La SALIDA MIG-0010 registra Vite 8.4.0 como única dependencia directa, build exitoso, inspección del HTML generado y puente de arranque, y revisión visual general confirmada por Vale. No se reescribió el monolito ni se extrajeron módulos. Se marcaron completadas las tareas respaldadas por esa evidencia.
- Netlify Preview: marcado No aplica en Etapa 3, porque no se creó PR ni Deploy Preview y no hubo autorización de despliegue. No se afirma que se haya revisado una vista previa.
- Limitaciones preservadas: MIG-0010 declara expresamente que no se ejecutó una suite automatizada de regresión funcional ni pruebas unitarias, y que la revisión visual fue general, no exhaustiva. La casilla de verificación de funcionamiento web incluye esa precisión. No se amplía el alcance retroactivamente.
- Ficha de módulos: se actualizó únicamente la fila de Listas para reflejar su diagnóstico/migración completados y las dependencias públicas verificadas en MIG-0011. Los demás módulos conservan su estado pendiente.
- Historial: se conservaron todas las ENTRADAS, SALIDAS, bloqueos y aclaraciones previas. Las correcciones se realizaron en las casillas vigentes y en la ficha de estado, agregando este registro de salida; no se sobrescribieron registros históricos.
- Archivos modificados: únicamente MIGRACION_CHECKLIST.md. No se modificaron código, especificaciones técnicas ni otros archivos.
- Pruebas: revisión documental cruzada de MIG-0003, MIG-0010 y MIG-0011; lectura de ARQUITECTURA_TECNICA_SPEC.md, ARQUITECTURA_SPEC.md y ENORDEN_RULES.md; inspección del árbol de EnOrden-Desarrollo para confirmar la estructura de Etapa 3. No se ejecutaron builds ni pruebas de aplicación durante esta auditoría.
- Publicación: no se creó PR, no hubo merge ni deploy, y main no fue modificado.
- Commit de ENTRADA AUD-0001: 9f959b87e5f7c07516a787fde06580e35e20f791. SHA final del registro de salida: se verificará inmediatamente después de guardar.
- Estado: Etapas 2 y 3 reconciliadas documentalmente; Listas reflejada como completada en la ficha de módulos. Etapa 4 continúa con Notas como siguiente módulo, que requiere su propia ENTRADA y diagnóstico antes de cualquier cambio de código.


#### ENTRADA — DOC-0001 — Continuidad del entorno GitHub Codespaces entre conversaciones

- Fecha: 2026-12-02.
- Objetivo: establecer como regla persistente que los chats futuros reutilicen el Codespace ya creado y no repitan investigaciones sobre su existencia, configuración conocida o plan gratuito de GitHub sin una causa concreta.
- Alcance: incorporar la regla en `ENORDEN_RULES.md` y ajustar el protocolo operativo de Codespaces en esta bitácora; conservar las verificaciones técnicas necesarias antes de modificar el repositorio.
- Datos de referencia ya conocidos: Codespace existente para `ValaBorelli/Enorden`; máquina previamente verificada de 2 núcleos, 8 GB de RAM y 32 GB de almacenamiento; GitHub Free registrado con 120 core-hours mensuales y 15 GB de almacenamiento; sin método de pago registrado y con presupuesto de Codespaces en $0/$0 en la revisión previa.
- Regla solicitada por Vale: no volver a investigar de rutina si el Codespace existe ni repetir la comprobación del plan/cuotas. Revisar esos datos únicamente si Vale lo solicita, aparece un error relacionado, cambia la configuración o una necesidad concreta exige confirmar un dato que podría haber cambiado.
- Se mantiene la comprobación del estado activo/detenido de la instancia cuando una tarea realmente requiera terminal, y las verificaciones de repositorio, rama, estado y SHA antes de modificar archivos.
- Fuera de alcance: crear/eliminar/reconfigurar Codespaces; cambiar máquina, presupuestos o facturación; modificar código; cambiar `main`; PR, merge, deploy o publicación.
- Archivos autorizados: `ENORDEN_RULES.md` y `MIGRACION_CHECKLIST.md`.
- Rama y SHA inicial: `EnOrden-Desarrollo` — `dceec051fc905ea52d50c6bbd3d3c98630e8ba8d`.
- Método previsto: actualización documental mediante GitHub Contents API; no equivale a un git push normal desde Codespaces.
- Aprobación: solicitud expresa de Vale en esta conversación.
- Estado: EN CURSO.


#### SALIDA — DOC-0001 — Continuidad del entorno GitHub Codespaces entre conversaciones

- Fecha: 2026-12-02.
- Entrada relacionada: DOC-0001.
- Estado: COMPLETADO.
- `ENORDEN_RULES.md`: incorporada la regla general de continuidad. Queda establecido que el Codespace existente y su configuración conocida se toman como contexto del proyecto; no se repiten investigaciones de existencia, máquina o plan/cuotas por rutina.
- `MIGRACION_CHECKLIST.md`: actualizado el protocolo operativo. Se reutiliza la instancia existente; solo se comprueba si está activa o detenida cuando una tarea requiere terminal. Las verificaciones de ruta, rama, estado y SHA antes de modificar el repositorio se mantienen obligatorias.
- Datos históricos de referencia registrados: máquina de 2 núcleos, 8 GB RAM y 32 GB de almacenamiento; GitHub Free con 120 core-hours mensuales (60 horas de funcionamiento en la máquina de 2 núcleos) y 15 GB de almacenamiento; sin método de pago y presupuesto de Codespaces $0/$0 en la última revisión del 2026-12-02. Revalidación solo ante solicitud de Vale, error pertinente, cambio detectado o necesidad concreta.
- Archivos modificados: únicamente `ENORDEN_RULES.md` y `MIGRACION_CHECKLIST.md`. No se modificó código, configuración de la instancia ni otros documentos.
- Método: commits documentales mediante GitHub Contents API en `EnOrden-Desarrollo`; no se utilizó Codespaces ni se ejecutó un git push normal.
- Verificación posterior: se volverán a leer ambos archivos y se comprobará el commit final de la rama.
- No se creó PR, no hubo merge ni deploy y no se modificó `main`.
- Estado: regla permanente incorporada; se conservan las verificaciones de seguridad del repositorio y se eliminan únicamente las investigaciones redundantes de rutina.



#### ACLARACIÓN Y AMPLIACIÓN — DOC-0001 — Informe de recursos Codespaces al cierre

- Fecha: 2026-12-03.
- Motivo: Vale solicita que, además de no repetir auditorías de plan/configuración/cuotas ya documentadas, cada sesión que utilice Codespaces termine informando dos datos verificables y registrándolos en la bitácora: tiempo de cómputo restante y almacenamiento restante.
- Regla aclarada: queda prohibido repetir por rutina investigaciones sobre existencia del Codespace, plan GitHub, cuota, core-hours, almacenamiento, facturación, método de pago, máquina, RAM, disco o presupuestos ya documentados. Solo se revisará el dato concreto cuando Vale lo pida, exista un error pertinente, se detecte un cambio real o una tarea requiera confirmar un valor variable. No se reabre una auditoría completa por una duda puntual.
- Verificaciones que permanecen obligatorias: al requerir terminal, comprobar si la instancia conocida está activa o detenida; antes de modificar el repositorio, verificar ruta, rama, estado y SHA. Estas verificaciones no se consideran auditorías de plan o cuota.
- Nuevo requisito de cierre: cada SALIDA de sesión que haya utilizado Codespaces debe registrar (1) cuota de cómputo restante del período en core-hours y equivalente en horas para la máquina de 2 núcleos si se muestra; (2) almacenamiento de Codespaces restante en GB. Debe indicar fuente/indicador y momento de consulta. Si está disponible, registrar aparte el espacio libre del disco de la instancia, sin confundirlo con la cuota de almacenamiento de la cuenta.
- No se debe activar Codespaces ni realizar una investigación adicional solo para obtener esas cifras. Si un indicador no está disponible o no puede verificarse dentro del trabajo ya previsto, registrar «no disponible/no verificado» y el motivo. Nunca estimar, extrapolar ni inventar cifras.
- Si Codespaces no se utilizó durante la sesión, registrar «No utilizado» y no activarlo para obtener datos.
- El estado activo/detenido al cierre también debe comunicarse a Vale. Mantener la obligación de detener manualmente la instancia al terminar el trabajo.
- Archivos autorizados: `ENORDEN_RULES.md` y `MIGRACION_CHECKLIST.md`.
- No se modifica código de aplicación, configuración de Codespaces, facturación, cuotas, rama `main`, ni se crea PR/deploy.
- Estado: aclaración incorporada en las reglas operativas y en las plantillas de SALIDA.

#### ENTRADA — MIG-0012 — Diagnóstico y migración del módulo Notas

- Fecha y hora: 2026-12-03 (America/Santiago, UTC-03:00).
- Etapa / módulo: Etapa 4 — Migración 2, subetapa 2 — Notas.
- Objetivo: diagnosticar la implementación vigente de Notas y preparar el plan incremental de migración a las seis capas aprobadas, preservando su comportamiento, datos, persistencia, interfaz e integraciones autorizadas.
- Motivo: continuar la secuencia aprobada después del cierre verificado de Listas (MIG-0011).
- Alcance incluido en esta entrada: verificación documental y del repositorio; inventario focalizado del código actual de Notas; identificación de dependencias, datos, persistencia, reglas, riesgos y pruebas; presentación del diagnóstico y plan a Vale para aprobación específica antes de modificar código.
- Alcance de implementación previsto, sujeto a aprobación específica: extracción incremental de Notas a `ui/`, `application/`, `domain/`, `data/`, `contracts/` y `tests/`; ajustes mínimos de composición estrictamente necesarios y dentro del alcance autorizado.
- Fuera de alcance: cambios en Chat, Calendario, Tareas/Compartidos, Listas, navegación global, otros módulos, diseño o reglas funcionales; cambios en claves, formatos, IDs, datos, preferencias o permisos; migraciones de datos; nuevas dependencias, herramientas, proveedores o servicios; cambios en `main`; PR, merge, deploy o publicación.
- Regla funcional crítica: ningún tipo de nota debe crear chats, conversaciones, comentarios ni comunicación asociada. Si una relación antigua requiere modificar Chat u otra área externa a Notas, documentar la dependencia y consultar a Vale antes de actuar.
- Rama y SHA inicial remoto: `EnOrden-Desarrollo` — `e74e030304cae0c17a11e1c9d7a55a32c7151303`.
- Requisitos previos: MIG-0011 — Listas — cerrada; comparación desde su commit `c8caf676e9cf822e619529fff8a93822e52db8c1` confirma 7 commits posteriores y 0 commits detrás en la rama actual.
- Archivos y fuentes a inspeccionar: `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md`, `NOTAS_SPEC.md`, `index.html`, `src/app/main.js` y cualquier recurso o especificación adicional que el diagnóstico demuestre pertinente.
- Estado inicial del código: el árbol remoto contiene `src/modules/listas/` con seis capas; todavía no contiene `src/modules/notas/`. Notas permanece implementado en el monolito `index.html`; pendiente de inspección detallada.
- Riesgos iniciales: acoplamiento al estado global y a funciones compartidas del monolito; posible código legado de comunicación asociado a notas; dependencia de eventos/aniversarios u otras áreas; preservación exacta de `localStorage`, identidad local, autoría, corrección única, movimiento y papelera.
- Persistencia conocida por especificación: `localStorage` local; claves/modelos reales pendientes de inventario completo. No modificar ni transformar datos.
- Codespaces: no se ha necesitado terminal para esta fase documental; no se ha creado ni reanudado ninguna instancia y su estado activo/detenido no se ha comprobado.
- Resultado esperado: diagnóstico basado en código y documentación, plan concreto por capas/archivos, riesgos y pruebas; aprobación específica de Vale antes de modificar código.
- Criterios de salida de diagnóstico: inventario de funciones y estados; mapa de dependencias entrantes/salientes; claves y modelo persistido; evaluación de código legado relacionado con Chat; archivos previstos por capa; estrategia de preservación y pruebas; decisión de alcance pendiente de Vale.
- Aprobación de Vale: autorización de diagnóstico y registro de esta entrada; implementación de Notas aún requiere aprobación específica del diagnóstico y plan.
- Método documental: actualización de `MIGRACION_CHECKLIST.md` mediante GitHub Contents API en `EnOrden-Desarrollo`; no equivale a un git push desde Codespaces.
- Estado: EN CURSO — diagnóstico en preparación; sin cambios de código de aplicación.


#### SALIDA — MIG-0012 — Diagnóstico y migración del módulo Notas

- Fecha de cierre técnico: 2026-12-03.
- Entrada relacionada: MIG-0012.
- Estado: COMPLETADA; implementación, commit, push y sincronización verificados.
- Aclaración de trazabilidad: la ENTRADA MIG-0012 se incorporó inicialmente durante la fase de diagnóstico. La implementación y las pruebas descritas en esta SALIDA ocurrieron después, con las autorizaciones específicas de Vale. Se conserva íntegra la entrada histórica; este registro documenta la ampliación efectiva del trabajo.
- Resultado: Notas fue extraído del monolito hacia `src/modules/notas/`, organizado en `ui/`, `application/`, `domain/`, `data/`, `contracts/` y `tests/`. Se mantuvo la integración mínima necesaria con el arranque de la aplicación y la navegación existente.
- Archivos nuevos: `.gitignore`; `src/modules/notas/domain/notes.js`; `src/modules/notas/data/local-notes-repository.js`; `src/modules/notas/application/notes-use-cases.js`; `src/modules/notas/contracts/notas-contract.js`; `src/modules/notas/tests/notes.test.js`; `src/modules/notas/ui/notes.css`; `src/modules/notas/ui/render-notes.js`; `src/modules/notas/index.js`.
- Archivos modificados: `index.html` y `src/app/main.js`; además, este registro en `MIGRACION_CHECKLIST.md`.
- Persistencia: el repositorio local de Notas utiliza la clave `enorden_notes_v1` y conserva la identidad local mediante `enorden_notes_owner_id`. No se realizó una transformación intencional de datos ni se borraron datos históricos.
- Independencia Notas/Chat: se retiró la generación, limpieza y búsqueda automática de conversaciones `nota:...` en el código heredado de Chat. Esta intervención fue autorizada expresamente por Vale y se limitó a esa desvinculación técnica. El chat Familia y su ciclo de retención de siete días permanecen operativos.
- Datos históricos de Chat: no se borraron conversaciones ni registros antiguos asociados a notas. La desvinculación impide que el código activo los genere o los utilice para construir conversaciones.
- Pruebas automatizadas: `node --test src/modules/notas/tests/notes.test.js` — 8 pruebas aprobadas, 0 fallidas.
- Sintaxis: verificaciones `node --check` de `src/app/main.js`, `src/modules/notas/index.js` y `src/modules/notas/ui/render-notes.js` completadas correctamente.
- Build: `npm run build` completado correctamente con Vite 8.4.0; 16 módulos transformados.
- Pruebas funcionales manuales: Vale confirmó que Notas permite crear, corregir, eliminar y restaurar notas; que la palabra corregida aparece junto a la anterior tachada; y que vaciar la papelera muestra el estado vacío sin controles duplicados. También confirmó que Chat muestra y utiliza Familia correctamente, sin chats de notas.
- Revisión de independencia: búsqueda en `src/modules/notas/` sin referencias a Chat, conversaciones, mensajes ni términos equivalentes.
- Revisión de cambios: `git diff --check` completado sin errores. Se revisaron los cambios de `index.html`, `src/app/main.js` y el inventario de archivos nuevos.
- Exclusiones: no se modificaron otros módulos; no se añadieron dependencias; no se creó PR; no hubo merge ni deploy; `main` no fue modificada.
- `.gitignore`: se agregaron `node_modules/` y `dist/` para excluir dependencias instaladas y artefactos de build.
- Reconciliación del entorno: se detectaron 7 commits remotos posteriores al HEAD local. Los cambios de Notas se guardaron temporalmente con `git stash`, la rama se actualizó mediante `git merge --ff-only origin/EnOrden-Desarrollo` y los cambios se recuperaron con `git stash apply` sin conflictos. El stash se conserva hasta verificar el cierre.
- SHA base actualizado antes de preparar el cierre: `8e1e93beab241edcd292f7566aac51e92927514b`.
- Autorización: Vale autorizó expresamente crear el commit y realizar un push normal a `origin/EnOrden-Desarrollo`. No se autoriza ninguna operación sobre `main`.
- Commit de implementación: `36df96b3eeb51f812a912ce19d6ed5e424bf23d1`; creado y verificado.
- Estado final de sincronización: SHA local y remoto idénticos (`36df96b3eeb51f812a912ce19d6ed5e424bf23d1`); rama sincronizada y sin cambios pendientes.


#### VERIFICACIÓN FINAL — MIG-0012

- Fecha: 2026-12-03.
- SHA local de `EnOrden-Desarrollo`: `36df96b3eeb51f812a912ce19d6ed5e424bf23d1`.
- SHA remoto de `origin/EnOrden-Desarrollo`: `36df96b3eeb51f812a912ce19d6ed5e424bf23d1`.
- Resultado: coincidencia exacta; push de implementación confirmado.
- Estado de Git: rama limpia y sincronizada con su remoto.
- `main`: no modificada.
- Cierre técnico de MIG-0012 verificado.


#### ENTRADA — DOC-0002 — División de Calendario y ampliación operativa de DOC-0001

- Fecha: 2026-12-03.
- Objetivo: actualizar la planificación oficial para dividir el trabajo de Calendario en dos conversaciones consecutivas con límites y entregables explícitos; reforzar DOC-0001 para evitar investigaciones repetidas y exigir el informe de recursos Codespaces al cierre.
- Alcance: actualizar exclusivamente `MIGRACION_CHECKLIST.md` y `ENORDEN_RULES.md`; incorporar dos mensajes oficiales autocontenidos (12.3A y 12.3B), explicar la división, detallar tareas y criterios de término, corregir la regla histórica 11.2, actualizar la plantilla SALIDA y aclarar la continuidad de Codespaces.
- Motivo: Calendario es un módulo central, con más funcionalidades/configuraciones y dependencias transversales que Listas o Notas. Separar diagnóstico/diseño de implementación/validación reduce riesgos y retrabajo y permite una aprobación informada antes de tocar código.
- Fuera de alcance: cualquier modificación de código de aplicación, ejecución o reanudación de Codespaces, cambio de facturación/cuotas/configuración, modificación de `main`, PR, merge, deploy o publicación.
- Rama y SHA inicial: `EnOrden-Desarrollo`; checklist blob inicial `209128ad45b58ca5f14883068dafe3c64769002a`; reglas blob inicial `4d282d8c5068ec13741b394c35c71e5e83cbb3ec`.
- Aprobación: solicitud expresa de Vale en esta conversación.
- Método: actualizaciones documentales secuenciales mediante GitHub Contents API en `EnOrden-Desarrollo`; no equivale a un git push normal.
- Estado: EN CURSO.

#### SALIDA — DOC-0002 — División de Calendario y ampliación operativa de DOC-0001

- Fecha: 2026-12-03.
- Entrada relacionada: DOC-0002.
- Estado: COMPLETADO.
- `ENORDEN_RULES.md`: sección 7 actualizada para prohibir investigaciones repetidas de plan/cuotas/configuración y exigir reporte verificable de core-hours y almacenamiento restante al cierre de sesiones que usen Codespaces.
- `MIGRACION_CHECKLIST.md`: Etapa 4 ampliada con el plan detallado 3A/3B; mensajes oficiales 12.3A y 12.3B incorporados; razón de la división y límites de inicio/término documentados; regla 11.2 antigua corregida para que DOC-0001 prevalezca; protocolo Codespaces y plantilla SALIDA actualizados; aclaración DOC-0001 agregada sin borrar su registro histórico.
- No se modificó código de aplicación, no se utilizó Codespaces, no se ejecutaron builds ni pruebas de aplicación. El informe de recursos de Codespaces es «No utilizado»; la instancia no se activó para esta tarea.
- Commit de actualización de `ENORDEN_RULES.md`: `c7089ea29ee6c570ee5e8eceec2884af00d10b42`.
- Commit final de actualización de `MIGRACION_CHECKLIST.md`: `85761790aa4f11aa39311c674e1cee8e642a30bf` (incluye la corrección final de los límites de inicio y aprobación entre 3A y 3B).
- `main` no fue modificada; no se creó PR, merge ni deploy.
- Verificación final: ambos archivos fueron releídos en `EnOrden-Desarrollo`; se confirmó la presencia de 12.3A/12.3B, la separación de diagnóstico e implementación, la aprobación obligatoria entre chats, la corrección DOC-0001, el informe de recursos y la plantilla SALIDA. Los blobs finales fueron verificados. Commit final de checklist: `85761790aa4f11aa39311c674e1cee8e642a30bf`; commit de reglas: `c7089ea29ee6c570ee5e8eceec2884af00d10b42`.
- Estado: COMPLETADO; `main` intacta.


#### ENTRADA — MIG-0013 — Migración 3A: Calendario — diagnóstico, inventario y diseño

- Fecha y hora: 2026-12-04 (America/Santiago, UTC-03:00).
- Etapa / módulo: Etapa 4, módulo n.º 3 — Calendario; subetapa 3A.
- Objetivo: reconstruir el estado real de Calendario desde documentación y código; inventariar funciones, datos, persistencia, dependencias y riesgos; diseñar el plan incremental por las seis capas para su eventual implementación en 3B.
- Motivo: Calendario es un módulo central y transversal. El diagnóstico y diseño se separan de la implementación para establecer propiedad de datos, límites y contratos antes de modificar código.
- Alcance incluido: verificar los cierres de MIG-0011 (Listas) y MIG-0012 (Notas); leer las reglas, especificaciones arquitectónicas y CALENDARIO_SPEC.md; inspeccionar el código actual pertinente y las especificaciones de módulos relacionados; inventariar vistas, acciones, estados, configuraciones, preferencias, reglas, permisos, recordatorios, fechas, horas, recurrencias, filtros, categorías, datos, IDs, relaciones, claves, formatos, carga/guardado y compatibilidad; construir matriz de dependencias entrantes/salientes y propiedad del dato; proponer límites, contratos, archivos, secuencia, preservación, riesgos, pruebas y criterios de salida para 3B.
- Fuera de alcance absoluto: modificar código de aplicación; crear, mover o eliminar archivos funcionales; alterar datos o persistencia; implementar contratos o integraciones; cambiar navegación, interfaz, diseño o reglas; modificar otros módulos; añadir funciones, dependencias, herramientas, servicios o proveedores; activar Codespaces sin necesidad de terminal; modificar main; crear PR, desplegar o publicar.
- Reglas funcionales fijadas: Selector de hora oficial = Reloj Rueda; Reloj Analógico está obsoleto y no debe reincorporarse. Selector de Fecha EnOrden es el componente oficial. Los formatos internos existentes se conservan.
- Requisitos previos verificados: MIG-0011 — Listas — SALIDA satisfactoria y verificación final con SHA remoto `c8caf676e9cf822e619529fff8a93822e52db8c1`; MIG-0012 — Notas — SALIDA satisfactoria y verificación final con SHA remoto `36df96b3eeb51f812a912ce19d6ed5e424bf23d1`. Ambos cierres están incluidos en el historial de la rama actual.
- Rama y SHA remoto inicial: `EnOrden-Desarrollo` — `e3bd6060de633c0b2a5710445409f51683b9c8a7`.
- Archivos/carpetas previstos para inspección: `CALENDARIO_SPEC.md`, `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md`, `index.html`, `src/app/main.js`, árbol de `src/modules/` y especificaciones/código de módulos que demuestren relaciones reales.
- Riesgos iniciales: acoplamiento histórico de eventos y fechas a estado global/guardado compartido; efectos colaterales en Inicio y otros módulos; pérdida o alteración de recurrencias, zonas horarias, horas, recordatorios, IDs o datos antiguos/incompletos; duplicación de eventos de otros módulos; contratos no definidos o propiedad ambigua del dato.
- Codespaces: no utilizado para registrar esta entrada. No se reanudó ni se activó. Se utilizará solo si la inspección concreta exige terminal y siguiendo el protocolo vigente.
- Resultado esperado: diagnóstico sustentado en documentación y código real; inventario funcional y de datos; matriz de dependencias y propiedad; propuesta de arquitectura por seis capas, archivos y secuencia; estrategia de compatibilidad/preservación; riesgos, pruebas, criterios de cierre y preguntas puntuales para Vale.
- Criterio de salida: paquete 3A completo, SALIDA append-only y SHA remoto verificado; ninguna modificación de código; presentar el plan a Vale y esperar aprobación específica antes de iniciar 3B.
- Aprobación: Vale autoriza expresamente el diagnóstico y diseño 3A mediante el mensaje de inicio de esta conversación. Esta autorización no incluye implementación.
- Estado: EN CURSO — entrada registrada; diagnóstico pendiente.



#### SALIDA — MIG-0013 — Migración 3A: Calendario — diagnóstico, inventario y diseño

- Fecha: 2026-12-04.
- Entrada relacionada: MIG-0013.
- Estado: COMPLETADO — diagnóstico e inventario realizados; propuesta 3B entregada a Vale. La implementación 3B no ha comenzado y requiere aprobación específica posterior.
- Requisitos previos: MIG-0011 — Listas — SALIDA satisfactoria y verificación final con SHA `c8caf676e9cf822e619529fff8a93822e52db8c1`; MIG-0012 — Notas — SALIDA satisfactoria y verificación final con SHA `36df96b3eeb51f812a912ce19d6ed5e424bf23d1`. Ambos cierres están en el historial de la rama actual.
- Rama: `EnOrden-Desarrollo`.
- SHA remoto verificado al iniciar el diagnóstico: `209001649e8d700c457aa100b08b0c32e9e88f0a`. El SHA remoto posterior al commit de esta SALIDA se verificará mediante lectura de la rama.
- Documentación inspeccionada: `CALENDARIO_SPEC.md`, `ENORDEN_RULES.md`, `ARQUITECTURA_TECNICA_SPEC.md`, `ARQUITECTURA_SPEC.md`, `MIGRACION_CHECKLIST.md`, `TAREAS_SPEC.md`, `RUTINAS_SPEC.md`, `ENTRETENCION_SPEC.md`, `NOTAS_SPEC.md`, `COMPARTIDO_SPEC.md` y `CONFIGURACION_SPEC.md`. Se revisaron las reglas de seis capas, propiedad de datos, contratos, comunicación sin ciclos, ventanas, Reloj Rueda, Selector de Fecha EnOrden y continuidad de Codespaces.
- Código y estructura inspeccionados: `index.html` (estado/persistencia, composición global, Inicio, vistas Calendario, creación/edición/detalle, repetición, alertas, cuentas regresivas, selectores y conexiones de Tareas/Rutinas/Entretención); `src/app/main.js`; `package.json`; `vite.config.js`; árbol completo pertinente de `src/modules/`. `src/modules/calendario/` no existe todavía. Las únicas carpetas de módulos extraídos identificadas son Listas y Notas. `main.js` compone actualmente Listas y Notas; Calendario continúa en el script clásico de `index.html`.
- Referencias de código revisadas: estado y claves `index.html:1109-1198`; guardado compartido `1262-1269`; Inicio y próximos eventos `1385-1423`; renderizado y vistas `1451-1509`; programación de tareas `3670-3681`; modelo/detalle/eliminación `3682-3719`; duplicación y cuentas regresivas `3720-3754`; editor y selectores `3765-3825`, `3857-3888`; recurrencia y alertas `3875-3920`; conexión Rutinas `3276-3313`, `3922-3947`; programación Film `3260-3272`; Selector de Fecha EnOrden `3960-4004`; residuo Reloj Analógico `index.html:1059`, `3826-3855`.
- Inventario funcional: vistas Año, Mes, Semana y Día; navegación por fechas y Hoy; búsqueda por nombre/fecha/tipo/hora; selección de día; marcadores de eventos y prioridad; listado del día y próximos siete días; creación, edición, detalle, duplicación y eliminación; detección de eventos similares; confirmaciones; fechas inicial/final; eventos de varios días; todo el día; horas inicial/final; ámbito Personal/Familiar; prioridad y color; repetición ninguna/diaria/semanal/mensual/anual/personalizada; días de semana; alertas independientes y múltiples; excepciones de repetición; protección de ocurrencias pasadas; cuentas regresivas en Inicio; procesamiento y publicación de notificaciones internas.
- Inventario de tipos: eventos normales, cumpleaños y aniversarios creados desde Calendario; Evento Tarea, Evento Rutina y Evento Film generados desde integraciones. Los cumpleaños y aniversarios fuerzan repetición anual y todo el día; aniversario aplica prioridad alta y muestra un aviso informativo.
- Estado y preferencias: `calendarView`, `selectedDate`, búsqueda, edición, prefill, fecha de ocurrencia, indicadores de edición manual de fecha/hora, estado del selector y estado de ruedas son variables de ejecución. No se encontró persistencia de la vista, fecha seleccionada o búsqueda como preferencias de Calendario. La configuración persistente relevante está en eventos, alertas y cuentas regresivas.
- Persistencia identificada: `enorden_events` contiene los eventos; `enorden_event_countdowns` contiene las cuentas regresivas; `enorden_notifications` es el almacenamiento global compartido del centro de notificaciones. Campos usados según origen: `id`, `seriesId`, `title`, `type`, `date`, `endDate`, `time`, `endTime`, `allDay`, `scope`, `priority`, `color`, `repeat`, `weekdays`, `excludedDates`, `alertEnabled`, `alerts`, `links`, `createdAt`, `taskId`, `routineId`, `filmId`, `routineGenerated`, `alertNotificationsSent` y `notificationSentFor`. No todos aplican a todos los tipos.
- Compatibilidad: las fechas se guardan como `YYYY-MM-DD` y las horas como `HH:mm`; no se encontró zona horaria explícita. Al cargar, eventos con `taskId` se normalizan a `event_task` y el tipo heredado `special` a `normal`. Los eventos antiguos sin `endTime` calculan una hora final por defecto. La carga de eventos y cuentas regresivas usa `JSON.parse` sin validación local específica ni recuperación ante JSON malformado. No se identificó versión de esquema ni migración de datos.
- Acoplamiento de persistencia: `save()` ejecuta limpieza de tareas completadas y guarda tareas, productos mediante la interfaz de Listas y eventos. Las operaciones normales de Calendario lo invocan. `saveRoutines()` guarda Rutinas y eventos. El procesador de alertas escribe eventos y notificaciones directamente; las cuentas regresivas usan su propia clave. Estos efectos y su orden/frecuencia deben preservarse.
- Matriz de dependencias: Inicio consume próximos eventos y cuentas regresivas; Tareas origina eventos representativos mediante `taskId`/`calendarEventId` y recibe cambios de fecha/eliminación; Rutinas genera y elimina eventos de programación y publica avisos previos; Entretención crea eventos Film y mantiene el catálogo separado; Calendario publica notificaciones en el centro global. Notas y Finanzas aparecen solo como tipos potenciales dentro de `links`, sin flujo activo de creación/administración. No se encontraron integraciones activas con Listas, Mapa, Chat o Compartidos; los proyectos de Compartidos permanecen excluidos del Calendario.
- Propiedad propuesta: Calendario es dueño de eventos creados directamente, reglas de recurrencia, alertas, búsqueda, visualización y cuentas regresivas. Tareas conserva propiedad de tareas y `scheduledDate`; Evento Tarea es una representación. Rutinas conserva la programación y sus reglas; Evento Rutina es una representación de solo lectura. Entretención conserva catálogo/favoritos y Calendario conserva el registro de agenda Film creado desde Entretención. El centro de notificaciones permanece global. Las integraciones futuras deberán utilizar contratos públicos y no compartir estado interno.
- Hallazgos y contradicciones: (1) `syncRoutineCalendar()` exige `endDate` aunque la repetición mensual la guarda como `null` y la especificación de Rutinas dice que no necesita fecha final; se impide generar esos eventos. (2) La especificación de Entretención exige notificación para Film de todo el día, pero `saveFilmSchedule()` crea el evento sin alerta y no se encontró esa notificación. (3) Editar Evento Tarea desde Calendario actualiza `scheduledDate`, pero no el título de la tarea. (4) El aviso de Aniversario afirma que se crea una nota en Notas, pero no se encontró código que la cree y `NOTAS_SPEC.md` no define esa integración. (5) Las cuentas regresivas guardan una copia de título/fecha que no se actualiza al editar el evento. (6) `scope` Personal/Familiar se guarda y muestra, pero no filtra las vistas ni constituye autorización. (7) La hora final puede envolver medianoche, pero no se guarda un desplazamiento de día. (8) `links` menciona Notas/Finanzas, pero no hay flujo activo de administración de esas relaciones. (9) El HTML y las funciones del Reloj Analógico siguen presentes como residuo, sin llamadas activas encontradas; no es el selector oficial. (10) El procesamiento de alertas de Calendario depende de temporizadores mientras la aplicación está abierta; no equivale a alarmas nativas en segundo plano.
- Propuesta 3B: crear `src/modules/calendario/` con las seis capas uniformes. Archivos previstos: `domain/calendar-event.js`, `domain/event-recurrence.js`, `domain/event-series.js`, `domain/event-alert-rules.js`; `application/calendar-use-cases.js`, `application/calendar-queries.js`, `application/calendar-alerts.js`; `data/local-calendar-repository.js`, `data/local-calendar-countdowns-repository.js`; `contracts/calendar-contract.js`; `ui/render-calendar.js`, `ui/event-editor.js`, `ui/countdown-widget.js`, `ui/calendar.css`; `tests/calendar-domain.test.js`, `tests/calendar-use-cases.test.js`, `tests/calendar-repository.test.js`, `tests/calendar-contract.test.js`; `index.js`.
- Archivos de integración previstos, solo si resultan indispensables y quedan aprobados en 3B: `src/app/main.js` y adaptaciones mínimas de compatibilidad en `index.html`. No se migrarán ni modificarán las reglas de Tareas, Rutinas, Entretención, Notas u otros módulos. La interfaz de fecha y el Reloj Rueda permanecerán compartidos y fuera del módulo. El residuo Analógico no se trasladará.
- Secuencia propuesta: (1) compatibilidad y límites; (2) dominio y pruebas puras; (3) repositorios locales conservando claves/formato; (4) casos de uso y alertas con adaptadores para persistencia/centro global; (5) interfaz y estilos propios sin mover estilos compartidos; (6) composición y contrato mínimo para Inicio, manteniendo compatibilidad de consumidores no migrados; (7) pruebas, regresión, revisión visual y retiro del código antiguo solo tras verificar paridad.
- Pruebas previstas, no ejecutadas en 3A: reglas de fechas/repetición y excepciones; mes final y año bisiesto; eventos multi-día y cruce de medianoche; validación/duplicados; creación/edición/eliminación; alertas y deduplicación; cuentas regresivas; lectura/escritura y compatibilidad de registros antiguos; sincronización Tareas/Rutinas/Film; coincidencia exacta del contador de Inicio con los próximos siete días; cuatro vistas y búsqueda; persistencia tras recarga; build, sintaxis, imports, ciclos, diff y revisión visual móvil/escritorio.
- Criterios de cierre 3B: seis capas con responsabilidades reales; comportamiento y diseño preservados; claves, formatos, IDs, relaciones y datos intactos; Inicio y conexiones existentes funcionando; pruebas automatizadas y manuales satisfactorias; build correcto; sin ciclos ni dependencias nuevas; aplicación web operativa; revisión de cambios y SHA remoto verificado.
- Riesgos: estado global compartido; efectos colaterales de `save()`; persistencia sin validación específica; ausencia de esquema/versionado; propiedad y sincronización parcial entre módulos; fechas locales sin zona horaria; alertas sin ejecución en segundo plano; estilos y selectores compartidos; regresiones en eventos recurrentes, series, notificaciones y datos históricos.
- Decisiones solicitadas a Vale antes de aprobar 3B: (1) confirmar si Personal/Familiar conserva la visibilidad conjunta actual o requiere filtrado/permisos; (2) definir si una hora final posterior a medianoche debe avanzar automáticamente la fecha final; (3) confirmar si el aviso de Aniversario representa una automatización deseada o un residuo que no debe generar notas. Los defectos de Rutinas y Entretención se documentan para sus respectivas migraciones, sin corregirlos en 3B.
- Pruebas ejecutadas en 3A: inspección estática de documentación, árbol, código y referencias. No se ejecutaron pruebas automatizadas, build, servidor, revisión visual, dispositivos ni Deploy Preview; no correspondían al alcance de diagnóstico sin cambios de código.
- Archivos modificados por este proceso: únicamente `MIGRACION_CHECKLIST.md`, para registrar ENTRADA y SALIDA append-only. No se modificó ningún archivo de aplicación ni especificación funcional/técnica.
- GitHub: no se creó PR, no hubo merge, deploy ni publicación. `main` no fue modificada.
- Codespaces: No utilizado. No se reanudó ni activó la instancia. Estado activo/detenido no consultado; no se investigaron cuotas ni almacenamiento. Recursos: No utilizado; no se activó para obtener cifras.
- Siguiente acción: Vale revisa el paquete 3A, responde las decisiones funcionales pendientes y, si está de acuerdo, otorga aprobación específica del alcance de 3B. No iniciar implementación antes de esa autorización.
- Estado final: MIG-0013 — 3A completada como diagnóstico y diseño. MIG-0013 no autoriza 3B.


#### ENTRADA — MIG-0013 — Addendum A: decisiones funcionales y precisión del diseño de Calendario

- Fecha: 2026-12-04.
- Referencia: MIG-0013 — Migración 3A, SALIDA de diagnóstico y diseño ya cerrada.
- Motivo: Vale respondió expresamente las tres decisiones pendientes y solicitó incorporarlas al diseño y documentación de 3A, sin autorizar cambios de código ni el inicio de 3B.
- Rama: `EnOrden-Desarrollo`; SHA remoto al iniciar el addendum: `e767b8a155fae7ca288ea8badd812023913a708c`.
- Alcance autorizado: actualizar documentación funcional de Calendario y la bitácora para reflejar las decisiones; definir el modelo temporal de eventos nocturnos y el contrato futuro Calendario→Notas. No modificar código, datos, persistencia en ejecución, ni archivos de Notas u otros módulos.
- Decisiones confirmadas por Vale: (1) eventos Personal y Familiar permanecen visibles juntos, sin filtros ni permisos nuevos durante esta migración; (2) si un evento comienza antes de medianoche y termina después, su término corresponde al día calendario siguiente; (3) se conserva como idea futura la creación automática de una nota al crear un aniversario, sin implementación ni simulación en esta migración.
- Estado inicial: la SALIDA anterior de MIG-0013 contenía estas tres preguntas como pendientes. Este addendum las resuelve y sustituye ese estado pendiente para el diseño definitivo de 3A.

#### SALIDA — MIG-0013 — Addendum A: decisiones incorporadas al diseño

- Estado: COMPLETADO — actualización documental; 3A queda con diseño definitivo pendiente de revisión final de Vale. No autoriza 3B.
- Decisión Personal/Familiar: se conserva la visualización conjunta actual; no se agregan filtros, permisos ni cambios de interfaz. Se elimina esta pregunta de la lista de decisiones pendientes.
- Regla de medianoche: en eventos sin repetición, si `endDate` coincide con `date` y `endTime` es estrictamente menor que `time`, se avanza `endDate` un día usando la clave y formato existentes. Si el usuario selecciona explícitamente una fecha final posterior, prevalece esa fecha y no se suma otro día. En eventos recurrentes, `endDate` sigue siendo el límite inclusivo de la serie; el día final de cada ocurrencia se deriva de su propia fecha de inicio y horas, sin modificar el límite de la serie. Horas iguales no significan automáticamente 24 horas. Eventos de todo el día quedan excluidos. No se añade una clave `endDayOffset` ni se cambia el esquema de almacenamiento. El cálculo debe resolver cambios de mes/año y utilizar fechas locales.
- Contrato futuro Calendario→Notas: al guardar correctamente un aniversario, Calendario podrá emitir mediante su contrato público el evento `calendar.anniversary.created`, con payload mínimo propuesto `eventId`, `title`, `date` (`YYYY-MM-DD`) y `source: "calendar"`. `eventId` funcionará como clave de idempotencia. Notas será dueño de crear y persistir su nota por medio de su propia API/contrato; Calendario no escribirá en su almacenamiento ni importará su implementación. La creación solo se considerará exitosa tras confirmación de Notas. Actualizaciones, eliminación, reintentos/errores y plantilla de la nota quedan por especificar y aprobar en una futura etapa. El contrato se declara futuro/no disponible hasta entonces. No se modifica `NOTAS_SPEC.md` ni código de Notas.
- Documentación modificada: `CALENDARIO_SPEC.md` (secciones nuevas 11, «Eventos que cruzan la medianoche», y 12, «Integración futura entre Aniversarios y Notas (no implementada)») y `MIGRACION_CHECKLIST.md` (este addendum append-only). No se modificó ningún archivo de aplicación, datos, configuración ni especificación de otro módulo.
- Verificaciones: se comprobó la rama remota antes de actualizar, la existencia de la SALIDA MIG-0013 y el contenido actual de `CALENDARIO_SPEC.md`. Se actualizaron los documentos mediante GitHub Contents API. No se ejecutaron pruebas, build, servidor ni revisión visual, porque no hubo cambios de código y continúan fuera de 3A.
- Riesgo/compatibilidad: el modelo propuesto evita una nueva clave persistida. La implementación deberá tratar con cuidado la diferencia entre fecha final de un evento no recurrente y límite de una serie recurrente; no debe alterar registros históricos ni transformar fechas existentes de forma masiva. La semántica de igualdad de horas queda sin inferencia de 24 horas.
- Codespaces: No utilizado. No se activó la instancia. Estado activo/detenido no consultado. Cuota y almacenamiento: No disponible/no verificado; no se investigaron ni estimaron, ya que Codespaces no se utilizó.
- GitHub: sin PR, merge, deploy ni publicación. `main` no fue modificada.
- Siguiente acción: entregar a Vale el diseño definitivo actualizado para revisión. Esperar su aprobación expresa y específica antes de iniciar 3B.
- Estado final: MIG-0013 — 3A diagnóstico y diseño actualizados con las decisiones de Vale. Implementación 3B NO autorizada.



#### ENTRADA — MIG-0013 — Addendum B: precisiones de alcance para Calendario 3B

- Fecha: 2026-12-04.
- Referencia: MIG-0013 — 3A y Addendum A completados; diseño definitivo revisado por Vale.
- Motivo: Vale solicita incorporar dos precisiones adicionales antes de otorgar autorización formal para iniciar la implementación 3B.
- Rama exclusiva: `EnOrden-Desarrollo`.
- SHA remoto al iniciar Addendum B: `7cab96ba30cea543836628e208d5771f085299b0`.
- Alcance autorizado: documentar preservación de cuentas regresivas y limitar el contrato público a consumidores existentes. No modificar código, datos de aplicación, comportamiento funcional, ni módulos ajenos.
- Precisión 1 — Cuentas regresivas: conservar el comportamiento actual; preservar registros, identificadores, datos y asociación con eventos; verificar integridad antes/después de extraer Calendario y en operaciones de carga, guardado, edición, duplicación, eliminación y recarga. No rediseñar. Registrar cualquier inconsistencia preexistente por separado y no corregirla sin autorización.
- Precisión 2 — Contrato público: `calendar-contract.js` implementará únicamente operaciones que realmente necesitan los módulos que ya consumen Calendario. No adelantará integraciones futuras, no expondrá operaciones para Notas/Finanzas u otros consumidores sin flujo activo y no justificará modificaciones en módulos ajenos.
- Límite explícito: la integración futura Calendario→Notas para aniversarios descrita en la sección 12 de `CALENDARIO_SPEC.md` no se implementa ni se declara disponible en 3B.
- Restricciones vigentes: trabajar exclusivamente en `EnOrden-Desarrollo`; no modificar, sincronizar, fusionar ni publicar en `main`; sin PR, merge ni despliegue; no comenzar código hasta autorización expresa posterior de Vale.
- Estado: EN CURSO — entrada registrada; actualización documental y verificación pendientes.


#### SALIDA — MIG-0013 — Addendum B: precisiones de alcance para Calendario 3B

- Fecha: 2026-12-04.
- Estado: COMPLETADO — precisiones incorporadas y verificadas documentalmente. La implementación 3B continúa NO autorizada.
- Rama: `EnOrden-Desarrollo`.
- SHA remoto antes de registrar esta SALIDA: `c9908644e4ae9bf2c6957331434cf62dc7c21726`.
- Decisión incorporada — cuentas regresivas: se preservará el comportamiento actual, sin rediseño. La implementación deberá conservar claves, registros, identificadores, datos y asociaciones con eventos. Se comprobará integridad antes/después de la extracción y durante carga, guardado, edición, duplicación, eliminación y recarga; también se verificará la continuidad del widget de Inicio. Cualquier inconsistencia preexistente se documentará sin corregirla fuera del alcance aprobado.
- Decisión incorporada — contrato público: `calendar-contract.js` será mínimo y cubrirá exclusivamente operaciones necesarias para los consumidores activos ya identificados. No adelantará integraciones futuras ni expondrá capacidades para módulos sin flujo activo. No autoriza modificaciones en módulos ajenos.
- Integración futura Calendario→Notas: permanece únicamente como idea documentada en la sección 12 de `CALENDARIO_SPEC.md`; no forma parte del contrato implementado en 3B.
- Documentación modificada: `CALENDARIO_SPEC.md`, nueva sección 13 (preservación de cuentas regresivas y límites del contrato público); `MIGRACION_CHECKLIST.md`, este registro ENTRADA/SALIDA append-only. No se modificaron archivos de aplicación ni especificaciones de otros módulos.
- Verificación: se releyó la rama y ambos documentos después de las actualizaciones; se confirmó la presencia de las dos precisiones y de la ENTRADA. No se ejecutaron pruebas, build ni revisión visual, porque no hubo cambios de código.
- Codespaces: No utilizado.
- GitHub: sin PR, merge, despliegue ni publicación. `main` no fue modificada, sincronizada ni consultada para esta tarea.
- Siguiente acción: presentar a Vale el alcance 3B actualizado y esperar su autorización expresa antes de iniciar cualquier implementación.
- Estado final: Addendum B completado. Calendario 3B permanece pendiente de autorización formal.


#### ENTRADA — MIG-0014 — Migración 3B: implementación de Calendario

- Fecha: 2026-12-04.
- Autorización: Vale autorizó expresamente el inicio de 3B y la implementación/validación por etapas, limitada a `EnOrden-Desarrollo`.
- Requisitos previos: MIG-0011 Listas y MIG-0012 Notas cerradas; MIG-0013 Calendario 3A y Addenda A/B completados. Diseño definitivo y precisiones adicionales revisados y aprobados por Vale.
- Rama exclusiva: `EnOrden-Desarrollo`.
- SHA remoto verificado al inicio: `f333215a8a45a5060125ef4c30b5450c4a946298`.
- Alcance: extraer Calendario del script clásico hacia `src/modules/calendario/` con seis capas uniformes y composición mínima indispensable. Mantener la aplicación web operativa y compatibilidad de los consumidores actuales.
- Límites funcionales: preservar vistas, búsqueda, creación/edición/eliminación, eventos recurrentes, alertas, notificaciones, tipos integrados, fechas/horas y comportamiento actual. Aplicar la regla aprobada de eventos que cruzan medianoche, distinguiendo eventos simples de límites de series recurrentes.
- Cuentas regresivas: preservar sin rediseño la clave `enorden_event_countdowns`, estructura, identificadores, datos y asociación con eventos. Comprobar integridad y comportamiento de Inicio durante y después de la extracción; documentar cualquier inconsistencia preexistente sin corregirla fuera de alcance.
- Contrato público: implementar exclusivamente las operaciones que necesitan consumidores actuales activos. No incluir integración futura Calendario→Notas ni operaciones para consumidores sin flujo vigente. No modificar módulos ajenos; detenerse y consultar si una incompatibilidad exige hacerlo.
- Selectores: conservar el Selector de Fecha EnOrden y Reloj Rueda compartidos. No migrar ni reincorporar Reloj Analógico.
- Arquitectura: seis capas `ui/`, `application/`, `domain/`, `data/`, `contracts/`, `tests/`; JS nativo, HTML/CSS, sin framework visual ni dependencias nuevas. No reescritura masiva; retirar código anterior solo tras verificar paridad.
- Archivos de integración permitidos si son indispensables: `src/app/main.js` y adaptaciones mínimas de compatibilidad en `index.html`. Ningún otro módulo ni su especificación podrá modificarse sin autorización adicional.
- Secuencia: (1) inventario puntual y compatibilidad; (2) dominio/fechas/recurrencia; (3) repositorios preservando almacenamiento; (4) casos de uso, alertas y countdowns; (5) UI/estilos; (6) contrato mínimo y composición; (7) pruebas, regresión, build y revisión del diff. Cada etapa se verificará antes de continuar.
- Pruebas y cierre: pruebas nativas disponibles; compatibilidad de registros históricos; integridad countdown↔evento; consumidores Tareas/Rutinas/Entretención/Inicio; vistas y búsqueda; alertas/deduplicación; medianoche, recurrencias y excepciones; build, imports/ciclos, persistencia tras recarga y revisión visual si el entorno lo permite. No afirmar validaciones no ejecutadas.
- Restricciones expresas: no modificar, consultar para sincronizar, sincronizar, fusionar ni publicar en `main`; sin PR, merge, publicación ni despliegue. No force-push ni reescritura de historia. No activar Codespaces salvo necesidad técnica real; no repetir auditorías de cuotas ya documentadas.
- Estado: EN CURSO — entrada registrada; implementación por etapas pendiente de ejecución y validación.

#### ENTRADA — DOC-0003 — Regularización operativa y continuidad de MIG-0014

- Fecha: 2026-12-06.
- Objetivo: establecer el protocolo obligatorio de modificación mediante Codespaces, documentar el incidente de escritura accidental en `main`, precisar el estado real de MIG-0014 y preparar un documento autocontenido para su continuación.
- Alcance documental: `ENORDEN_RULES.md`, `MIGRACION_CHECKLIST.md` y un nuevo documento de continuidad para MIG-0014.
- Rama autorizada: exclusivamente `EnOrden-Desarrollo`.
- SHA inicial verificado: `89aabd04e9afa59797de834a5e8f3eb1d9f668d0`.
- Estado inicial: Codespace existente sincronizado con el remoto, rama correcta y árbol de trabajo limpio.
- Método obligatorio: modificaciones y commits exclusivamente desde el Codespace existente, mediante terminal y Git.
- Límites: no modificar código de aplicación; no operar sobre `main`; no crear PR, merge, publicación ni deploy; no sustituir Codespaces por otro método.
- Entregables: reglas permanentes actualizadas; incidente documentado sin reescribir historial; estado y pendientes de MIG-0014 registrados con precisión; documento de continuidad para el siguiente chat.
- Validación: comprobar los documentos, el diff, los commits y la sincronización final de la rama autorizada. No declarar pruebas de aplicación que no se ejecuten.
- Estado: EN CURSO.

#### INCIDENCIA — DOC-0003 — Escritura accidental en `main`

- Durante la ejecución de MIG-0014 se creó accidentalmente `src/modules/calendario/application/calendar-alerts.js` en `main` mediante una operación de GitHub Contents API que omitió la rama explícita.
- Commit accidental: `07e041c58ce2d402da1aa868db74c37ab179d8a0`.
- Vale autorizó exclusivamente una corrección mediante un commit normal que eliminara ese archivo exacto, sin reescribir historial.
- Commit correctivo: `d07272b3a8a739dd71f53d1a0ac4042695bcb884`.
- La corrección eliminó únicamente `src/modules/calendario/application/calendar-alerts.js`. La comparación con su padre confirmó que el árbol de `main` volvió al estado previo al incidente.
- Ambos commits permanecen en el historial. No se realizó reset, force-push ni reescritura de historia.
- Regla preventiva: toda escritura y todo commit del repositorio se hará exclusivamente desde el Codespace existente, en `EnOrden-Desarrollo`. No volver a utilizar GitHub Contents API ni métodos alternativos para escribir.

#### ACLARACIÓN DE ESTADO — DOC-0003 — MIG-0014

- Baseline previo a MIG-0014: `f333215a8a45a5060125ef4c30b5450c4a946298`.
- ENTRADA MIG-0014: `57cd2dd2dca54d0b512e55177e948cb09b1350f2`.
- HEAD de `EnOrden-Desarrollo` al iniciar DOC-0003: `89aabd04e9afa59797de834a5e8f3eb1d9f668d0`.
- Entre la ENTRADA y ese HEAD existen 29 commits. Se preservarán íntegramente; no se revertirán ni reconstruirán.
- La comparación de cambios registra 18 archivos relacionados con el módulo Calendario, además de documentación y archivos de integración.
- Hallazgo pendiente: `src/modules/calendario/tests/calendar-alerts.test.js` importa `../application/calendar-alerts.js`, pero ese archivo no existe en `EnOrden-Desarrollo`. `src/modules/calendario/index.js` tampoco incorpora `processCalendarEventAlerts`.
- No se ejecutaron durante MIG-0014 las pruebas, build, verificaciones de sintaxis, revisión visual, pruebas manuales ni comprobación de persistencia tras recarga. La existencia de archivos de pruebas no equivale a pruebas ejecutadas.
- MIG-0014 permanece EN CURSO. No se declara validada ni cerrada. El siguiente chat deberá auditar el trabajo existente antes de corregir o continuar; no debe reconstruir la migración desde cero.

#### SALIDA — DOC-0003 — Regularización operativa y continuidad de MIG-0014

- Fecha: 2026-12-09.
- Estado: COMPLETADO — regularización documental terminada.
- `ENORDEN_RULES.md`: protocolo permanente de modificación exclusiva mediante Codespaces y Git incorporado.
- `MIGRACION_CHECKLIST.md`: incidente de `main`, commits correctivo y accidental, estado real de MIG-0014 y pendientes registrados mediante anexos, sin alterar entradas ni historial anterior.
- `MIGRACION_3B_CALENDARIO_CONTINUIDAD.md`: creado documento autocontenido de continuidad, con decisiones 3A, arquitectura, archivos, 29 commits, hallazgos, validaciones pendientes y secuencia para el siguiente chat.
- Validaciones documentales: estructura del documento comprobada (11 secciones y 29 commits); reglas releídas; `git diff --check` sin errores.
- No se modificó código de aplicación ni se ejecutaron pruebas o builds de aplicación. MIG-0014 continúa EN CURSO, sin validación ni cierre.
- Incidente de `main`: documentado. No se realizaron operaciones adicionales sobre esa rama.
- Codespaces: utilizado el Codespace existente, máquina histórica de referencia 2 núcleos, 8 GB RAM y 32 GB de disco. Cuota de cómputo restante y almacenamiento restante de la cuenta: no disponibles/no verificados en esta sesión; no se realizó una auditoría adicional. Espacio libre del disco de la instancia: no verificado.
- Estado de la instancia al registrar esta SALIDA: activa; Vale deberá detenerla manualmente al terminar.
- Sin PR, merge, publicación ni deploy.
- El commit documental, el push y la verificación final de sincronización se registrarán en una actualización de cierre posterior.

#### ACTUALIZACIÓN DE CIERRE — DOC-0003

- Commit documental principal: `2ba123f480b7bed59169d4ac497f3c2553ff6a5c`.
- Push a `origin/EnOrden-Desarrollo`: exitoso.
- Verificación posterior: SHA local y remoto idénticos; árbol de trabajo limpio; diferencia `0 / 0`.
- Alcance confirmado: únicamente `ENORDEN_RULES.md`, `MIGRACION_CHECKLIST.md` y `MIGRACION_3B_CALENDARIO_CONTINUIDAD.md`.
- MIG-0014 permanece EN CURSO. Esta regularización no valida ni cierra su implementación.

#### ACTUALIZACIÓN — MIG-0014 — Implementación y validación parcial de Calendario 3B

- Fecha: 2026-12-11.
- Rama: `EnOrden-Desarrollo`.
- SHA de referencia al iniciar esta actualización: `a32ba8030b71e60f35e98732b987d62820c62af5`.
- Estado: implementación y validación técnica parcial. MIG-0014 continúa EN CURSO; no se declara cerrada.
- Aclaración histórica: este estado corresponde al registro inicial. Las validaciones manuales y técnicas pendientes se completaron posteriormente, según consta en la sección «CIERRE DE VALIDACIONES — MIG-0014 · Calendario 3B» al final de esta bitácora. La etapa quedó lista para cierre tras esas comprobaciones.
- Alcance ejecutado: integración del procesamiento de alertas en Calendario; conexión con las dependencias de notificaciones existentes; eliminación del procesador heredado duplicado; ajuste de las importaciones de UI para respetar la separación por capas; sincronización de las cuentas regresivas asociadas al editar eventos.
- Archivos modificados:
  - `index.html`: conexión de dependencias de notificaciones, integración de sincronización de countdowns y sustitución de llamadas al procesador heredado por el procesador del módulo.
  - `src/app/main.js`: activación del procesamiento de alertas al iniciar Calendario y ejecución periódica.
  - `src/modules/calendario/application/calendar-alerts.js`: nuevo procesador de alertas, con recurrencias, ventana de anticipación, deduplicación, exclusión de eventos de Rutinas/Tareas y persistencia.
  - `src/modules/calendario/application/calendar-queries.js`: exposición de consultas y utilidades de dominio para la UI.
  - `src/modules/calendario/application/calendar-use-cases.js`: caso de uso para sincronizar título y fecha de countdowns vinculados a eventos existentes, preservando campos adicionales y evitando crear registros.
  - `src/modules/calendario/index.js`: composición del procesador de alertas y exposición de la sincronización de countdowns.
  - `src/modules/calendario/tests/calendar-repository.test.js`: pruebas de sincronización de countdowns.
  - `src/modules/calendario/ui/event-editor.js`: importaciones desde la capa de aplicación.
  - `src/modules/calendario/ui/render-calendar.js`: importaciones desde la capa de aplicación.
- Validaciones ejecutadas:
  - `node --check` sobre los archivos JavaScript modificados: correcto.
  - `git diff --check`: correcto.
  - `node --test src/modules/calendario/tests/*.test.js`: 20 pruebas aprobadas, 0 fallidas.
  - `node --test src/modules/*/tests/*.test.js`: 33 pruebas aprobadas, 0 fallidas. Incluye pruebas de Calendario, Listas y Notas.
  - `npm run build`: compilación de producción completada correctamente con Vite.
  - Revisión del estado Git posterior al build: no aparecieron modificaciones inesperadas en `dist/`.
- Cobertura automatizada relevante: creación y deduplicación de alertas; exclusión de eventos de Rutinas/Tareas; dominio, fechas y recurrencias; repositorio; sincronización de countdowns y preservación de campos adicionales; contratos y vistas de UI; pruebas existentes de Listas y Notas.
- Validación manual informada por Vale: Calendario funciona correctamente en la revisión realizada. Una alerta generada aparece dentro del desplegable de la campana de notificaciones. No se observa punto rojo/indicador visual sobre la campana, sonido ni notificación emergente del navegador o del sistema.
- Incidencia pendiente de clasificación: investigar la responsabilidad arquitectónica del indicador visual, sonido y notificaciones emergentes. Si pertenecen al sistema transversal de Notificaciones, no se corregirán durante MIG-0014; se documentarán para su etapa de migración correspondiente. No se presupone que estas funciones estén actualmente implementadas o garantizadas.
- Pendientes de validación manual: revisión de Listas y Notas; persistencia tras recarga; completar las comprobaciones visuales y funcionales de los consumidores actuales de Calendario que no hayan sido verificadas expresamente. La aprobación de pruebas automatizadas no sustituye estas comprobaciones.
- Pendiente técnico inmediato: inspeccionar el contrato y la implementación transversal de Notificaciones para clasificar la incidencia observada, sin modificar ese subsistema.
- Restricciones: no se modificó ningún otro módulo. No se realizaron operaciones sobre `main`; no hubo commit, push, PR, merge, publicación ni despliegue.
- Estado final de esta actualización: implementación de Calendario y pruebas técnicas ejecutadas; validación manual parcial; investigación de la incidencia de notificaciones y verificaciones manuales restantes pendientes. MIG-0014 permanece EN CURSO.

### ACTUALIZACIÓN — MIG-0014: diagnóstico del sistema de notificaciones

**Fecha:** 2026-12-11

La revisión del código legacy confirma que la campana y el panel de notificaciones pertenecen al sistema compartido centralizado en `index.html`, no al módulo Calendario.

Hallazgos:
- La campana únicamente abre y cierra el panel de notificaciones.
- No existe lógica de indicador visual (punto rojo o contador) asociada a la campana.
- `notificationsOpened` es un estado global; no existe seguimiento individual de lectura por notificación.
- No se encontró implementación de sonido para notificaciones.
- La API `Notification` del navegador se utiliza en el flujo de Rutinas, que solicita permiso en su propio contexto. No existe un flujo equivalente para las alertas del Calendario.

**Conclusión y alcance:**
- La generación de alertas del Calendario y su incorporación al listado compartido funcionan según la integración actual.
- El indicador visual, los estados de lectura, el sonido y las notificaciones nativas deben abordarse en la futura migración del sistema transversal de Notificaciones.
- No se realizarán cambios en ese sistema durante MIG-0014.

MIG-0014 continúa EN CURSO hasta completar las verificaciones manuales pendientes.

### CIERRE DE VALIDACIONES — MIG-0014 · Calendario 3B

**Fecha:** 2026-12-11

**Verificaciones manuales completadas:**
- Calendario: creación, edición y persistencia de eventos después de recargar.
- Listas: creación de productos y persistencia después de recargar.
- Notas: creación y persistencia después de recargar.
- Cuentas regresivas: sincronización del título y fecha del evento asociado.
- Eventos recurrentes: visualización en sus fechas correspondientes.
- Eventos que cruzan medianoche: representación correcta entre ambos días.
- Eventos de día completo: visualización correcta.
- Edición de eventos: actualización correcta sin duplicación.

**Validación técnica final:**
- `node --test src/modules/*/tests/*.test.js`: 33 pruebas aprobadas, 0 fallidas.
- `npm run build`: compilación de producción exitosa.
- `git diff --check`: sin errores.

**Resultado:**
Las verificaciones manuales y técnicas previstas para MIG-0014 fueron satisfactorias. No se identificaron regresiones que requieran correcciones adicionales dentro del alcance de esta etapa.

La integración con el sistema compartido de Notificaciones queda limitada a la generación y presentación de alertas en el panel existente. Las mejoras transversales de notificaciones permanecen fuera de este alcance y documentadas para una etapa posterior.

**Estado:** MIG-0014 — VALIDACIONES COMPLETADAS, LISTA PARA CIERRE.

Los cambios permanecen locales y sin commit. No se realizaron operaciones sobre `main`, push, PR, merge, publicación ni despliegue.


---

## DOC-0004 — Consolidación de arquitectura y regularización documental

#### ENTRADA — DOC-0004 — Consolidación de arquitectura y regularización documental

- Fecha: 2026-12-17.
- Tipo de trabajo: consolidación y actualización documental; no corresponde a una migración de código.
- Rama autorizada: `EnOrden-Desarrollo`.
- SHA remoto de entrada: `d3d2d511bbdfb54d2a6829de7f4e688f16d6a633`.
- Objetivo: reunir las especificaciones general y técnica de arquitectura en un único documento canónico; conservar los requisitos aprobados; eliminar redundancias; actualizar las referencias e instrucciones actuales para que los chats nuevos utilicen la documentación vigente.
- Alcance: `ARQUITECTURA_SPEC.md`, `PLAN_DE_MIGRACION.md`, `INVENTARIO_PARA_MIGRACION.md`, `ENORDEN_RULES.md`, `MIGRACION_CHECKLIST.md`, `MIGRACION_3B_CALENDARIO_CONTINUIDAD.md`; retirar el documento técnico de arquitectura sustituido.
- Exclusiones: no modificar código de aplicación, datos, configuración de ejecución ni módulos; no cambiar el estado de MIG-0014; no modificar, sincronizar ni publicar `main`; no crear PR, merge ni despliegue.
- Método excepcional autorizado: Vale indicó expresamente que esta tarea documental se realizara directamente en GitHub, sin utilizar Codespaces. Es una excepción limitada a este trabajo y no sustituye ni modifica el protocolo general de trabajo futuro mediante el Codespace existente y Git.
- Preservación: mantener intactos los registros cronológicos históricos de la Bitácora; actualizar solo su encabezado, instrucciones actuales y plantillas oficiales para nuevos chats.
- Estado al registrar la entrada: EN CURSO.

#### SALIDA — DOC-0004 — Consolidación de arquitectura y regularización documental

- Fecha: 2026-12-17.
- Estado final: COMPLETADO.
- `ARQUITECTURA_SPEC.md` quedó como documento único de arquitectura general y técnica. Se integraron estructura de carpetas, responsabilidades de capas, contratos y dependencias, servicios compartidos, adaptadores, datos, almacenamiento, sincronización, funcionamiento offline-first, capacidades nativas, seguridad, pruebas, transición, proveedores, créditos, requisitos de distribución y decisiones pendientes.
- Durante el contraste con los originales se incorporaron expresamente la preservación y migración de Caveat junto con su licencia OFL, la verificación de rutas públicas de recursos y las reglas aprobadas de pruebas de actualizaciones con usuarios de prueba, aviso general mínimo de 24 horas y publicación posterior a la aprobación.
- El documento técnico anterior fue eliminado de esta rama después de actualizar las referencias vigentes. La especificación canónica conserva su nombre `ARQUITECTURA_SPEC.md`.
- `PLAN_DE_MIGRACION.md`: se añadió el orden de lectura documental y se redujo la duplicación de reglas arquitectónicas.
- `INVENTARIO_PARA_MIGRACION.md`: se dejó una sola referencia al documento de arquitectura.
- `ENORDEN_RULES.md`: sus referencias vigentes ahora apuntan al documento consolidado.
- `MIGRACION_3B_CALENDARIO_CONTINUIDAD.md`: se actualizó la lectura obligatoria para la continuidad de Calendario.
- `MIGRACION_CHECKLIST.md`: se actualizó el encabezado y las instrucciones actuales de continuidad; se corrigieron los 13 mensajes oficiales de inicio para chats nuevos. Las referencias históricas anteriores se conservaron sin reescritura.
- Verificación global: se revisó recursivamente el árbol Markdown de la rama. Tras la eliminación quedaron 21 documentos Markdown y un solo documento de arquitectura. Las menciones al nombre anterior que permanecen en la Bitácora forman parte de registros fechados de trabajos previos; no aparecen en las instrucciones actuales ni en los 13 mensajes oficiales de inicio.
- Verificaciones documentales adicionales: se recuperaron y contrastaron los contenidos originales mediante sus blobs; se comprobaron los documentos actualizados, sus referencias, el árbol de la rama y el estado de eliminación del archivo sustituido.
- No se modificó código de aplicación. No se ejecutaron pruebas de código, builds ni pruebas visuales; no correspondían a este trabajo documental.
- No se utilizó Codespaces. No se realizaron operaciones sobre `main`, no se creó PR ni se realizó merge, publicación o despliegue.
- SHA remoto verificado inmediatamente antes de registrar esta SALIDA: `11e95de89a277797342973df63c2cac624af4083`.
- MIG-0014 conserva el estado y los registros que ya tenía; esta regularización documental no la declara cerrada ni modifica su implementación.
- Estado final de DOC-0004: documentación consolidada, referencias vigentes regularizadas y archivo sustituido retirado. El SHA del commit que incorpora esta SALIDA se verificará después de la escritura.


#### ACLARACIÓN — DOC-0004 — Verificación del commit de cierre

- Fecha: 2026-12-17.
- Se verificó en GitHub que, inmediatamente después de registrar la SALIDA de DOC-0004, la rama `EnOrden-Desarrollo` apuntó al commit `b05482f7194d773c0e161ec8bdc8fd5f7d9a68e4`.
- Ese commit es el que incorporó la SALIDA de DOC-0004.
- La inspección recursiva del árbol de ese commit confirmó que `ARQUITECTURA_SPEC.md` existe, `ARQUITECTURA_TECNICA_SPEC.md` ya no existe y permanecen 21 documentos Markdown.
- Esta aclaración no modifica el alcance ni el estado de MIG-0014.
