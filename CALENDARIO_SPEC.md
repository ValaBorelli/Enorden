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
