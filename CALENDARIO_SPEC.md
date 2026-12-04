# EnOrden — especificación funcional de Calendario

Estado: reglas funcionales acordadas para el módulo Calendario.
Rama de desarrollo: EnOrden-Desarrollo.
Este documento reúne las reglas específicas aprobadas para el módulo Calendario. No debe interpretarse como autorización para publicar en producción.

## 1. Apertura y posición inicial de las ventanas

- Cada nueva creación de evento debe abrirse desde el principio de la ventana, nunca desde la posición en la que quedó la creación anterior.

## 2. Confirmación de creación de eventos

- Cada vez que se cree y guarde correctamente un evento nuevo desde el módulo Calendario, debe mostrarse una ventana de confirmación.
- La ventana debe utilizar la estructura y el diseño base de la categoría `confirmation` del sistema general de ventanas de EnOrden.
- La confirmación debe aparecer únicamente después de que el evento se haya guardado correctamente.
- Esta regla aplica a la creación de eventos nuevos; editar un evento existente no debe mostrar el mensaje de creación.

## 3. Confirmación de edición de eventos

- Cada vez que se edite y guarde correctamente un evento existente desde el módulo Calendario, debe mostrarse una ventana de confirmación.
- La ventana debe utilizar la estructura y el diseño base de la categoría `confirmation` del sistema general de ventanas de EnOrden.
- La confirmación debe aparecer únicamente después de guardar correctamente los cambios.
- El mensaje debe indicar que el evento fue actualizado correctamente e incluir su nombre.
- Esta confirmación es independiente de la confirmación de creación y solo debe mostrarse al editar un evento existente.

## 4. Fechas de inicio y término

- Todo evento tendrá una fecha de inicio y una fecha de término.
- En eventos sin repetición, la fecha de término será igual a la fecha de inicio por defecto.
- En eventos sin repetición, el usuario podrá cambiar la fecha de término para representar un evento que dure varios días.
- En eventos recurrentes, la fecha de término representa el último día en que se permite generar ocurrencias; no es la duración de cada ocurrencia.
- Una fecha de término definida es inclusiva: si coincide con un día de repetición, esa ocurrencia también se genera.
- No se generan ocurrencias posteriores a la fecha de término.

### 4.1. Horas de inicio y término

- Los eventos que no sean de todo el día tendrán una hora de inicio y una hora de término.
- La hora de término se calculará por defecto como 60 minutos después de la hora de inicio.
- Si el cálculo supera la medianoche, la hora de término se mostrará con el horario del día siguiente (por ejemplo, inicio 23:30 y término 00:30).
- Si el usuario modifica la hora de inicio y no ha editado manualmente la hora de término, esta última se actualizará automáticamente para conservar la duración predeterminada de una hora.
- Si el usuario modifica manualmente la hora de término, EnOrden conservará esa elección y dejará de actualizarla automáticamente cuando cambie la hora de inicio.
- Al editar eventos antiguos que no tengan una hora de término guardada, se calculará inicialmente una hora después de la hora de inicio existente.
- Los eventos de todo el día no tendrán horas de inicio ni de término.
- La hora de término debe guardarse junto con el evento y mostrarse en la vista previa y en el detalle del evento.

## 5. Modalidades de repetición

- **No se repite:** una sola ocurrencia o un evento que abarca desde la fecha de inicio hasta la fecha de término seleccionada.
- **Diariamente:** se repite cada día y queda sin fecha de término por defecto.
- **Semanalmente:** se repite cada siete días, conservando el día de la semana de la fecha de inicio. Queda sin fecha de término por defecto.
- **Mensualmente:** se repite cada mes y queda sin fecha de término por defecto.
- **Anualmente:** se repite cada año y queda sin fecha de término por defecto.
- **Personalizado:** el usuario selecciona manualmente los días de la semana. EnOrden no sugiere ni selecciona días automáticamente.

## 6. Repetición personalizada y fecha de término predeterminada

- Al seleccionar repetición personalizada, el usuario debe seleccionar al menos un día de la semana.
- La fecha de término predeterminada será el último día seleccionado que tenga ocurrencia dentro de la primera semana del evento, contando desde la fecha de inicio.
- Si ninguno de los días seleccionados queda dentro del resto de esa primera semana, se utilizará la primera ocurrencia seleccionada de la semana siguiente.
- El usuario podrá modificar manualmente la fecha de término.
- Ejemplo: si el evento comienza un miércoles y se seleccionan lunes, miércoles y viernes, la fecha de término predeterminada será el viernes de esa misma semana. Las repeticiones posteriores seguirán los días seleccionados hasta la fecha de término inclusive.

## 7. Repetición mensual y anual: fechas inexistentes

- En repetición mensual, si el día original no existe en un mes, se utilizará el último día disponible de ese mes. Ejemplo: un evento del día 31 ocurrirá el 28 de febrero en un año no bisiesto.
- En repetición anual, si la fecha original no existe en un año, se utilizará el último día disponible de ese mes. Ejemplo: un evento del 29 de febrero ocurrirá el 28 de febrero en años no bisiestos.

## 8. Alertas de eventos

- El estado «Alerta» se guarda de forma independiente de la lista de avisos anticipados.
- Si la alerta está desactivada, no se generan notificaciones para el evento.
- Si está activada y existen uno o más avisos anticipados, se genera una notificación por cada aviso configurado.
- Si está activada y el usuario elimina todos los avisos anticipados, se mantiene activa y se genera una notificación exactamente a la hora de inicio del evento.
- La vista previa y el detalle distinguen entre alerta desactivada, avisos anticipados configurados y alerta al inicio del evento.
- Las notificaciones se registran en el centro de notificaciones de EnOrden, dentro del módulo Calendario.

## 9. Eliminación de eventos recurrentes

- Al eliminar una ocurrencia recurrente, EnOrden debe ofrecer únicamente dos alternativas:
  1. **Solo este evento:** elimina únicamente la ocurrencia seleccionada. Las demás ocurrencias de la misma serie se mantienen.
  2. **Este y todos los siguientes:** elimina la ocurrencia seleccionada y todas las ocurrencias posteriores de esa misma serie.
- La segunda alternativa debe conservar intactas todas las ocurrencias anteriores a la fecha seleccionada, incluso si ya ocurrieron.
- Las ocurrencias que ya ocurrieron no se pueden eliminar. Si el usuario intenta eliminar una ocurrencia pasada, EnOrden debe informarle que el historial se conserva y pedirle seleccionar una ocurrencia de hoy o futura.
- La eliminación solo afecta a la serie del evento seleccionado. No afecta a otros eventos aunque tengan el mismo nombre o fechas similares.
- La primera alternativa se implementa como una excepción de fecha para esa serie; no debe eliminar las demás ocurrencias.
- La segunda alternativa establece el límite de la serie antes de la fecha seleccionada. Si no existen ocurrencias anteriores, se elimina la serie completa.
- No se ofrece una opción para eliminar todas las ocurrencias pasadas y futuras en conjunto.

## 10. Conservación de información

- Las ocurrencias mantienen los datos del evento original.
- Las excepciones de eliminación pertenecen a la serie del evento y no deben afectar otras series.
- Modificar la fecha de término no cambia los días seleccionados para la repetición.
- Las ocurrencias anteriores a un corte de repetición deben permanecer visibles y conservarse.

## 11. Eventos que cruzan la medianoche

- La hora de término puede pertenecer al día calendario siguiente al de inicio. Por ejemplo, un evento que comienza a las 23:30 y termina a las 00:30 dura una hora y termina al día siguiente.
- En eventos sin repetición, cuando la fecha de término seleccionada coincide con la fecha de inicio y la hora de término es estrictamente anterior a la hora de inicio, EnOrden avanzará automáticamente la fecha de término un día. Se utilizará el campo `endDate` existente y se conservará el formato `YYYY-MM-DD`; no se añadirá un campo de persistencia de desplazamiento horario.
- Si el usuario selecciona expresamente una fecha de término posterior a la fecha de inicio, esa fecha explícita prevalece. No se sumará otro día por comparar las horas.
- En eventos recurrentes, `endDate` conserva exclusivamente su significado de límite inclusivo de la serie. No se modificará para representar la duración de una ocurrencia. Cada ocurrencia calcula su fecha efectiva de término a partir de su fecha de inicio y las horas: si `endTime` es estrictamente anterior a `time`, termina al día siguiente; de lo contrario, termina en su fecha de inicio, salvo que exista otra regla de duración explícita.
- La fecha efectiva de término calculada para una ocurrencia recurrente no modifica la fecha límite de la serie ni la fecha de inicio de la siguiente ocurrencia.
- Si las horas de inicio y término son iguales, no se presumirá una duración de 24 horas ni se avanzará la fecha automáticamente.
- Los eventos de todo el día no utilizan esta regla.
- Las vistas, detalles, vista previa, búsqueda por fecha, orden temporal y avisos deben utilizar la fecha efectiva de término, sin alterar la fecha de inicio ni el calendario al que pertenece la ocurrencia.
- Las operaciones de fecha deben utilizar el calendario local y resolver correctamente cambios de mes, año y año bisiesto.

## 12. Integración futura entre Aniversarios y Notas (no implementada)

- Se conserva como funcionalidad futura deseada que la creación y el guardado exitoso de un evento de tipo aniversario pueda solicitar a Notas la creación automática de una nota relacionada.
- Esta integración no forma parte de la implementación de la migración actual de Calendario. No se debe crear una nota, simular su creación, mostrar una confirmación de nota ni presentar la integración como existente.
- El futuro contrato será una comunicación unidireccional desde Calendario hacia la interfaz pública de Notas, después de que el aniversario se haya guardado correctamente. Calendario no escribirá directamente en la persistencia de Notas ni conocerá su estructura interna.
- Nombre propuesto del evento de integración: `calendar.anniversary.created`.
- Payload mínimo propuesto: `eventId` (identificador estable del aniversario en Calendario), `title` (nombre del aniversario), `date` (fecha del aniversario en formato local `YYYY-MM-DD`) y `source: "calendar"`. El identificador del evento será la clave de idempotencia para impedir que reintentos creen notas duplicadas.
- Notas será propietario de la nota generada: decidirá su identificador, contenido/plantilla, persistencia, edición y eliminación mediante su propia API/contrato. Calendario solo solicita la creación y no manipula registros de Notas.
- La operación futura deberá ser idempotente por `eventId`: guardar nuevamente o editar el mismo aniversario no debe crear una segunda nota. La creación de la nota solo se confirmará cuando Notas informe que la operación se completó.
- Esta definición cubre únicamente la solicitud inicial de creación. La sincronización de cambios posteriores del aniversario, su eliminación, la eliminación de la nota, el tratamiento de errores/reintentos y la plantilla/contenido de la nota quedan pendientes de especificación y aprobación funcional antes de implementar la integración.
- El contrato público de Calendario podrá declarar esta capacidad como futura/no disponible hasta que la etapa de integración con Notas sea autorizada. No se importará Notas desde el dominio de Calendario ni se creará una dependencia circular.


## 13. Límites de preservación y contrato público para la migración 3B

### 13.1. Cuentas regresivas: preservación e integridad

- La migración 3B debe conservar el comportamiento actual de las cuentas regresivas, sin rediseñar su funcionalidad ni introducir cambios de experiencia o reglas que no hayan sido aprobados.
- La extracción de Calendario debe preservar los registros existentes en `enorden_event_countdowns`, sus identificadores, los datos que actualmente utilizan y la asociación lógica con sus eventos.
- No se deben perder, duplicar, desvincular ni dejar inconsistentes las cuentas regresivas al cargar, guardar, editar, duplicar o eliminar eventos, ni al recargar la aplicación.
- Antes de retirar la implementación anterior, se debe verificar la integridad entre las cuentas regresivas y sus eventos asociados, incluyendo los casos de evento editado o eliminado conforme al comportamiento actual.
- Las pruebas de regresión deben comparar los datos de cuentas regresivas antes y después de la extracción, comprobar sus referencias a eventos y verificar que Inicio siga mostrando el mismo comportamiento actual.
- Cualquier inconsistencia preexistente detectada se documentará por separado. No se corregirá mediante un rediseño ni mediante cambios de alcance sin autorización expresa.

### 13.2. Alcance mínimo de `calendar-contract.js`

- `contracts/calendar-contract.js` expondrá únicamente las operaciones públicas que necesitan los módulos que ya consumen Calendario al comenzar 3B, según la matriz de dependencias verificada en el diagnóstico.
- El contrato debe cubrir solo las interacciones existentes necesarias para mantener la compatibilidad de esos consumidores; no será una API genérica ni una vía para anticipar integraciones futuras.
- No se agregarán métodos, eventos, tipos, payloads ni adaptadores para Notas, Finanzas u otros módulos que actualmente no tengan una integración activa con Calendario.
- La idea futura de creación automática de notas por aniversarios descrita en la sección 12 permanece fuera del contrato implementado en 3B. No se declarará como operación disponible ni se emitirán eventos simulados.
- La implementación del contrato no autoriza modificaciones en Tareas, Rutinas, Entretención, Notas, Finanzas ni ningún otro módulo ajeno al alcance aprobado. Si una incompatibilidad exige modificar un consumidor, se detendrá ese cambio y se solicitará autorización específica.
- El contrato será deliberadamente pequeño, documentado y compatible con los consumidores existentes; no se ampliará por conveniencia arquitectónica ni para preparar funcionalidades futuras.
