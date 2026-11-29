# Arquitectura — especificación general de proveedores, fuentes, almacenamiento y actualizaciones

Estado: decisiones acordadas y pendientes identificados.  
Alcance: arquitectura transversal de EnOrden y especificaciones relacionadas con proveedores, fuentes, créditos, almacenamiento, caché, actualizaciones y preparación comercial.  
Rama de trabajo: `EnOrden-Desarrollo`.

Este documento conserva las especificaciones detalladas de arquitectura acordadas. Las reglas rectoras de toda la aplicación permanecen en `ENORDEN_RULES.md`; las reglas funcionales particulares permanecen en el SPEC del módulo correspondiente.

## 1. Arquitectura general de EnOrden

- Cada módulo tendrá su propia configuración, proveedores, fuentes de datos, caché y reglas de funcionamiento.
- Cambiar un proveedor en un módulo no debe alterar otros módulos, aunque compartan una fuente.
- Los proveedores deben poder reemplazarse sin reconstruir la interfaz ni la lógica del módulo.
- Los errores de un proveedor no deben detener el funcionamiento de otros módulos.
- Las credenciales de API deben mantenerse protegidas y nunca exponerse en el código público del navegador.
- La arquitectura debe permitir utilizar intermediarios o servicios de servidor para conectar proveedores externos.
- La aplicación debe prepararse técnicamente para una futura explotación comercial, sin asumir que eso concede autorización legal para monetizarla.

## 2. Fuentes y créditos

- En Configuración, debajo de Ayuda, existirá un desplegable llamado **Fuentes y créditos**.
- Cada nueva base de datos, API o proveedor externo deberá registrarse allí.
- La sección será centralizada: los módulos no tendrán que mantener sus propias copias de las atribuciones.
- Las atribuciones dependerán del proveedor configurado y de la procedencia real de los datos. Si se reemplaza un proveedor, deberán actualizarse las referencias correspondientes.
- Se distinguirán proveedores actuales y fuentes históricas.
- Se conservarán los créditos de fuentes anteriores mientras existan datos que dependan de ellas o sus condiciones exijan mantenerlos.
- No es necesario atribuir individualmente cada pequeño texto de una ficha si una atribución conjunta representa correctamente las fuentes involucradas.

### 2.1. Categorías y visibilidad

| Categoría | Visibilidad |
|---|---|
| Proveedores | Visible |
| Fuentes originales | Visible |
| Atribuciones | Visible |
| Licencias y condiciones (parte informativa) | Visible |
| Estado de conexión | Interna |
| Países y regiones configurados | Interna |
| Fechas de consulta | Interna |
| Procedencia detallada de cada dato | Interna |
| Historial de cambios | Interna |
| Credenciales API | Nunca visibles |

### 2.2. Atribuciones de Entretención

En la ficha de Entretención se mostrará:

**Disponibilidad informada por JustWatch a través de TMDB.**

La atribución de TMDB incluirá su logotipo oficial y el aviso:

> This product uses the TMDB API but is not endorsed or certified by TMDB.

La atribución de JustWatch identificará su participación en los datos de disponibilidad, sin presentarlo como fuente del catálogo, los pósteres o las sinopsis.

Las atribuciones aparecerán según la procedencia real de los datos, no solamente porque el módulo tenga esos proveedores configurados.

## 3. Almacenamiento mínimo necesario

Regla general:

> EnOrden almacenará únicamente los datos necesarios para el funcionamiento de sus módulos, la experiencia del usuario, la administración de caché, la trazabilidad de las fuentes y la conservación de información que el usuario haya decidido guardar.

Cada módulo definirá los datos concretos que necesita conservar en su propio SPEC.

### 3.1. Criterios de almacenamiento

- Conservar únicamente datos necesarios para el funcionamiento de los módulos, la experiencia del usuario, la administración de caché, la trazabilidad de fuentes y la información que el usuario decidió guardar.
- No conservar respuestas completas de API cuando solo se utiliza una parte.
- No conservar copias duplicadas.
- No conservar historiales de todas las consultas.
- No conservar fechas individuales de cada consulta exitosa como historial.
- No conservar datos sin utilidad funcional.
- No conservar versiones antiguas innecesarias.
- No conservar registros técnicos con información sensible innecesaria.

## 4. Reglas de caché de Entretención

Los períodos acordados son:

| Tipo de información | Duración |
|---|---:|
| Títulos y sinopsis | 1 mes |
| Pósteres e imágenes | 1 año |
| Disponibilidad de streaming | 1 semana |

Además:

- Los períodos serán configurables.
- Cada tipo de información tendrá su propio vencimiento.
- La caché de Entretención será independiente de la de otros módulos.
- Se respetarán las condiciones de almacenamiento de cada proveedor.
- Los datos vencidos deberán actualizarse antes de presentarse como vigentes.
- Si falla la actualización, se conservarán temporalmente los últimos datos válidos.
- No se informará al usuario que esos datos no pudieron verificarse recientemente.
- Una consulta fallida no renovará la referencia de última actualización exitosa.
- No se mostrarán fechas de consulta ni actualización en la ficha de resultados.
- Se conservará internamente la referencia de la última actualización exitosa de cada conjunto de datos, sin crear un historial.
- Los datos se organizarán independientemente por contenido, tipo de información y región cuando corresponda.
- Una consulta exitosa que no encuentre plataformas también renovará la referencia interna de caché de disponibilidad por una semana.

### 4.1. Reintentos

- Primer fallo: programar otro intento para 24 horas después.
- Si vuelve a fallar, programar el siguiente intento otras 24 horas después.
- Repetir hasta obtener una respuesta válida.
- Cuando tenga éxito, actualizar la información y eliminar el reintento pendiente.
- No conservar un historial de fallos, solamente la referencia necesaria para el próximo intento.
- Se desea que los reintentos puedan ejecutarse en segundo plano, aunque la aplicación esté cerrada. Esto dependerá de las capacidades de la infraestructura y del sistema operativo.
- Si no existe ejecución en segundo plano, al reactivarse el servicio se deberá ejecutar el reintento pendiente cuando ya hayan transcurrido las 24 horas.

## 5. Disponibilidad de películas y series en Entretención

- Se utilizará TMDB inicialmente para consultar la disponibilidad mediante su API.
- JustWatch será reconocido como fuente original de la información de disponibilidad.
- Se consultará la región correspondiente, inicialmente Chile.
- La sección «Dónde verla» permanecerá en la ficha del resultado.
- Las plataformas se mostrarán mediante sus nombres escritos, no mediante logotipos.
- La información se mostrará agrupada por modalidad cuando corresponda: suscripción, alquiler, compra, gratis y gratis con publicidad.
- Si existe una sola opción, se mostrará directamente sin crear una sección innecesaria.
- No se inventarán plataformas ni disponibilidad.
- Si una consulta falla y existen datos anteriores, se conservarán esos datos sin mostrar una alerta ni una fecha.
- Si falla y no existen datos anteriores, se informará que no fue posible obtener la disponibilidad.
- Si una consulta exitosa no encuentra plataformas, no se mostrarán opciones de plataformas ni se ofrecerá una consulta alternativa desde EnOrden.
- Una respuesta exitosa sin plataformas se considera una consulta exitosa y renueva la referencia interna de caché por una semana.

## 6. Plataformas y enlaces

### 6.1. Nombres y marcas

- Se podrán mostrar nombres como Netflix, Prime Video, HBO Max, Disney+, Apple TV, Mercado Play, TCL, Crunchyroll y otras plataformas.
- Se utilizarán para identificar dónde está disponible el contenido.
- EnOrden deberá presentarse como una aplicación independiente.
- No se insinuará una asociación, patrocinio o recomendación oficial sin autorización.
- No se utilizarán logotipos de streaming en la primera etapa.
- La arquitectura podrá admitir logotipos en el futuro si se confirma su autorización.

### 6.2. Primera etapa de enlaces

Cuando el usuario presione el nombre de una plataforma:

- EnOrden intentará abrir su aplicación y buscar el título seleccionado.
- Si no está instalada, intentará llevar al usuario a la tienda de aplicaciones con la búsqueda de esa plataforma.
- El usuario seleccionará el contenido dentro de la plataforma.

Los datos de cada servicio podrán incluir, cuando existan, enlaces universal/de aplicación, web y tienda. La interfaz podrá priorizar un enlace universal/de aplicación y utilizar el enlace de tienda como alternativa cuando el proveedor o el entorno permitan determinar que la aplicación no está disponible.

Un enlace web normal no garantiza que se abra la aplicación instalada ni permite detectar por sí solo si está instalada. No se prometerá ese comportamiento hasta implementar y probar enlaces universales/deep links y fallback específicos para Android e iOS.

### 6.3. Segunda etapa

- Se podrán incorporar enlaces directos a películas o series específicas, cuando exista una dirección confiable y válida para la región correspondiente.
- Cada plataforma deberá probarse individualmente. No se asumirá que todas permiten los mismos enlaces ni que todos los dispositivos se comportan igual.

## 7. Reemplazo de proveedores

- Se utilizará una única base de datos activa para cada catálogo.
- Cuando se decida reemplazarla, se preparará y probará la nueva conexión antes de eliminar la anterior.
- Se evitará mezclar registros de dos catálogos distintos.
- El cambio completo eliminará del sistema activo la base anterior y su caché.
- Se avisará previamente a los usuarios de que la actualización podría afectar sus favoritos.
- Se intentará recuperar favoritos mediante correspondencias confiables.
- No se inventarán equivalencias cuando los identificadores no coincidan.
- La nueva base deberá funcionar con la misma estructura funcional que la anterior.

### 7.1. Pendiente sobre favoritos

La intención expresada es que, el día en que la actualización se haga para todos los usuarios de la app, idealmente se reemplace por completo.

Queda pendiente revisar, cuando llegue el momento de cambiar proveedores, cuánto tiempo se conservará una copia temporal de los favoritos para intentar recuperarlos durante la migración y cuándo se eliminará definitivamente esa copia.

## 8. Actualizaciones y usuarios de prueba

Estas reglas se aplican a futuras actualizaciones importantes de EnOrden, no solamente a cambios de proveedores.

- Habrá usuarios específicos de prueba.
- Las actualizaciones se probarán primero con ese grupo.
- Los usuarios de prueba recibirán notificaciones manuales indicando qué deben probar.
- Después de validar la actualización, los usuarios generales recibirán un aviso con al menos 24 horas de anticipación.
- La publicación general ocurrirá después de la aprobación.
- El sistema permitirá activar una versión para determinados usuarios sin que los demás la reciban accidentalmente.

### 8.1. Pendiente

Queda pendiente desarrollar el sistema de usuarios y grupos de publicación gradual.

## 9. Preparación comercial y condiciones legales

- EnOrden no será comercial por ahora.
- La arquitectura se preparará técnicamente para una futura versión comercial.
- Las condiciones, licencias, permisos, costos y contratos de cada proveedor deberán revisarse antes de monetizar.
- Tener una API gratuita no significa tener autorización comercial.
- La preparación técnica y la autorización legal serán estados independientes.
- Se revisarán los derechos de imágenes, marcas y enlaces antes de incorporar recursos gráficos o funcionalidades que los requieran.

## 10. Pendientes

1. **Reintentos en segundo plano:** escoger la infraestructura que realizará los reintentos cuando EnOrden no esté abierto. No basta con programar un temporizador dentro de la página.
2. **Usuarios y publicación gradual:** desarrollar el sistema de usuarios y grupos de publicación gradual.
3. **Favoritos al reemplazar el catálogo:** revisar cuánto tiempo se conservará una copia temporal de los favoritos para intentar recuperarlos durante la migración y cuándo se eliminará definitivamente esa copia. La intención expresada es reemplazar por completo el catálogo el día en que la actualización se haga para todos los usuarios.
4. **Autorizaciones comerciales y legales:** antes de monetizar, revisar las condiciones, licencias, permisos, costos y contratos de cada proveedor, además de los derechos de imágenes, marcas y enlaces que correspondan.

## 11. Relación con otros documentos

- Las reglas generales de EnOrden se registran en `ENORDEN_RULES.md`.
- Las reglas funcionales particulares de Entretención se registran en `ENTRETENCION_SPEC.md`.
- Este documento conserva las especificaciones de arquitectura transversal y los detalles compartidos de proveedores, fuentes, créditos, almacenamiento y actualizaciones.
- Los SPEC particulares deben respetar las reglas generales de `ENORDEN_RULES.md`.


---

# Anexo: arquitectura offline-first y multiplataforma

Este anexo incorpora la propuesta de arquitectura offline-first y multiplataforma conversada con Vale. Se conserva la distinción entre requisitos definidos, propuestas que todavía deben confirmarse y decisiones técnicas pendientes. Su incorporación no significa que estas funciones ya estén implementadas en el código.

## 12. Arquitectura offline-first y multiplataforma

### 12.1. Visión general de la arquitectura

1. EnOrden deberá diseñarse desde el principio como una aplicación *offline-first*.
2. La aplicación no deberá depender de una conexión permanente a internet para ofrecer sus funciones principales.
3. Los módulos deberán poder funcionar de manera independiente de la conexión, según las capacidades offline que se definan para cada uno.
4. Los datos deberán almacenarse localmente en los dispositivos para permitir su utilización sin conexión.
5. Cuando exista conexión a internet, EnOrden deberá sincronizar automáticamente los datos entre los dispositivos autorizados.
6. La arquitectura deberá permitir utilizar EnOrden desde:
   - Teléfonos Android.
   - Teléfonos iOS.
   - Tablets.
   - Computadores mediante navegador web.
   - Futuras aplicaciones instalables para computadores.
7. La experiencia y las funcionalidades principales deberán mantenerse consistentes entre plataformas, considerando las limitaciones particulares de cada sistema operativo.

### 12.2. Funcionamiento sin conexión por módulo

Cada módulo deberá declarar formalmente:

- Qué información debe estar disponible sin conexión.
- Qué acciones podrá realizar el usuario offline.
- Qué información deberá almacenarse localmente.
- Qué operaciones deberán quedar pendientes de sincronización.
- Qué funciones requieren necesariamente internet.
- Qué ocurre cuando existen modificaciones realizadas desde distintos dispositivos.

#### 12.2.1. Mapas

Requisitos:

1. El usuario deberá poder utilizar el módulo Mapas sin conexión a internet.
2. Al configurar su hogar e instalar la aplicación, EnOrden deberá descargar automáticamente el mapa correspondiente a la zona geográfica del hogar.
3. El mapa descargado deberá almacenarse localmente en el dispositivo.
4. El usuario deberá poder visualizar el mapa sin conexión.
5. El módulo deberá utilizar el GPS nativo del dispositivo móvil para determinar la ubicación del usuario.
6. El GPS deberá poder situar al usuario sobre el mapa descargado sin necesitar internet.
7. La descarga inicial de la zona del hogar no deberá repetirse innecesariamente.
8. El usuario podrá descargar otras zonas geográficas cuando lo necesite.
9. Las actualizaciones de mapas deberán realizarse cuando exista conexión.
10. La aplicación deberá permitir administrar el almacenamiento ocupado por los mapas descargados.

Consideración técnica: la ubicación GPS y la visualización del mapa son funciones distintas. El GPS puede determinar la posición sin internet, mientras que la representación visual dependerá de que los datos cartográficos estén descargados previamente.

#### 12.2.2. Rutinas

Requisitos:

1. El módulo deberá funcionar sin conexión a internet.
2. Todas las rutinas deberán poder almacenarse localmente.
3. El usuario podrá consultar sus rutinas sin conexión.
4. Podrá crear nuevas rutinas sin conexión.
5. Podrá editar y modificar rutinas sin conexión.
6. Podrá ejecutar y completar rutinas sin conexión.
7. Las rutinas deberán sincronizarse entre los dispositivos del usuario.
8. El usuario podrá crear una rutina desde el teléfono y posteriormente consultarla o modificarla desde el computador mediante la página web.
9. Las modificaciones realizadas desde otros dispositivos deberán llegar al teléfono cuando vuelva a conectarse.
10. Las alarmas de las rutinas deberán registrarse localmente en el dispositivo donde deban sonar.
11. Las alarmas previamente programadas deberán funcionar sin internet.
12. Los cambios recibidos desde otros dispositivos deberán actualizar las alarmas locales correspondientes.

Ejemplo de funcionamiento:

- El usuario crea una rutina desde su teléfono.
- Programa una alarma para las 08:00.
- La rutina queda almacenada en el teléfono y sincronizada con EnOrden.
- Desde el computador modifica la alarma para las 09:00.
- Cuando el teléfono recibe la actualización, modifica la alarma local.
- La alarma seguirá funcionando aunque el teléfono no tenga conexión a internet.

#### 12.2.3. Calendario

Requisitos:

1. El calendario deberá funcionar sin conexión.
2. Los eventos deberán almacenarse localmente.
3. El usuario podrá consultar eventos sin internet.
4. Podrá crear eventos sin internet.
5. Podrá editar y modificar eventos sin internet.
6. Podrá eliminar eventos sin internet.
7. Los cambios deberán quedar pendientes de sincronización.
8. La aplicación deberá sincronizar los cambios periódicamente cuando exista conexión.
9. También deberá sincronizar cuando se recupere la conexión después de un período offline.
10. Los cambios deberán reflejarse en los demás dispositivos autorizados.

#### 12.2.4. Tareas

Requisitos propuestos a partir de la definición general offline-first; alcance pendiente de confirmación expresa:

1. Consultar tareas sin conexión.
2. Crear tareas sin conexión.
3. Editar tareas sin conexión.
4. Marcar tareas como terminadas sin conexión.
5. Guardar los cambios localmente.
6. Sincronizar posteriormente con los demás dispositivos.

#### 12.2.5. Plan de emergencia

Requisitos propuestos a partir de la definición general offline-first; alcance pendiente de confirmación expresa:

1. Consultar la información del plan sin conexión.
2. Consultar la mochila de emergencia y sus elementos.
3. Acceder a las instrucciones del plan de acción.
4. Ejecutar las instrucciones almacenadas localmente.
5. Sincronizar posteriormente los cambios realizados.

Los puntos 12.2.4 y 12.2.5 son una aplicación de los principios generales, pero todavía debe confirmarse expresamente el alcance de cada función.

### 12.3. Sistema central de sincronización

1. EnOrden deberá contar con un sistema centralizado de sincronización que pueda ser utilizado por todos los módulos.
2. Cada módulo conservará sus propios datos y reglas, pero utilizará el sistema común para sincronizar la información.
3. Los cambios realizados sin conexión deberán guardarse localmente.
4. Las operaciones pendientes deberán sincronizarse automáticamente cuando el dispositivo recupere conexión.
5. La sincronización deberá funcionar entre los dispositivos autorizados de un mismo hogar o cuenta, según el modelo de acceso de EnOrden.
6. El sistema deberá contemplar sincronización periódica cuando exista conexión.
7. También deberá intentar sincronizar al recuperar conexión.
8. Deberá evitar duplicar operaciones o generar registros repetidos cuando una sincronización se reintente.
9. Deberá contemplar modificaciones simultáneas desde diferentes dispositivos.
10. Se deberá implementar un sistema de resolución de conflictos para evitar que los cambios de un dispositivo sobrescriban incorrectamente los de otro.
11. Los datos locales deberán seguir disponibles aunque la sincronización falle temporalmente.

### 12.4. Sistema de almacenamiento local

1. Cada dispositivo deberá disponer de almacenamiento local para los datos necesarios de EnOrden.
2. Los módulos deberán poder consultar sus datos locales sin depender de servidores.
3. El almacenamiento deberá permitir guardar modificaciones pendientes de sincronización.
4. La información sensible deberá protegerse mediante mecanismos de cifrado y gestión segura de claves.
5. Los datos locales deberán mantenerse coherentes con los datos sincronizados.
6. Deberán existir mecanismos para recuperar operaciones pendientes después de cerrar o reiniciar la aplicación.
7. El almacenamiento deberá contemplar el espacio ocupado por archivos y recursos descargados, como los mapas.

### 12.5. Integración con funciones nativas del dispositivo

EnOrden deberá poder utilizar funciones propias de los sistemas operativos móviles, entre ellas:

1. GPS y servicios de ubicación.
2. Alarmas locales.
3. Notificaciones locales.
4. Ejecución de tareas en segundo plano, dentro de los límites de cada sistema operativo.
5. Biometría y autenticación del dispositivo.
6. Acceso a funciones de seguridad del sistema.
7. Widgets del sistema operativo.
8. Integraciones futuras con dispositivos y sistemas externos.

Reglas:

- Estas funciones deberán poder utilizarse sin que todos los módulos tengan que conocer los detalles técnicos del sistema operativo.
- La arquitectura deberá contar con servicios y adaptadores que permitan solicitar estas funciones.
- Las funciones que requieran permisos deberán respetar los permisos y las restricciones de cada sistema operativo.
- No se deberá asumir que Android e iOS permiten exactamente las mismas operaciones en segundo plano.
- EnOrden no deberá depender de que la aplicación permanezca permanentemente abierta para ejecutar alarmas locales previamente programadas.

### 12.6. Independencia tecnológica y posibilidad de reemplazar Capacitor

Principio arquitectónico acordado:

1. Capacitor podrá utilizarse inicialmente como puente entre la aplicación web y las funciones nativas del dispositivo.
2. Ningún módulo deberá depender directamente de Capacitor.
3. La lógica de negocio de EnOrden deberá permanecer independiente del framework utilizado para ejecutar la aplicación.
4. Las funciones nativas deberán solicitarse mediante interfaces o servicios propios de EnOrden.
5. Capacitor será inicialmente una implementación de esos servicios, no el propietario de la lógica del sistema.
6. La arquitectura deberá permitir reemplazar Capacitor por otra tecnología sin tener que reconstruir todos los módulos.
7. Si en el futuro se decide desarrollar funciones directamente en Kotlin para Android o Swift para iOS, deberá ser posible incorporarlas progresivamente.
8. La sustitución de una tecnología no deberá obligar a modificar las reglas de negocio de los módulos.
9. La elección de Capacitor no deberá impedir una futura transición hacia aplicaciones completamente nativas.

### 12.7. Separación de las capas de EnOrden

La arquitectura deberá separar responsabilidades:

**ENORDEN CORE**

Contendrá las reglas, la lógica y el comportamiento de los módulos.

**SERVICIOS Y ADAPTADORES**

Permitirán utilizar almacenamiento, sincronización y funciones del dispositivo.

**APLICACIÓN MÓVIL**

Utilizará los servicios nativos mediante la tecnología elegida inicialmente.

**APLICACIÓN WEB**

Permitirá acceder a EnOrden desde un navegador.

**APLICACIÓN DE ESCRITORIO**

Podrá incorporarse posteriormente sin modificar la lógica central.

Reglas:

1. La comunicación entre las capas deberá realizarse mediante interfaces definidas, evitando dependencias innecesarias.
2. La lógica central deberá mantenerse independiente de las tecnologías específicas de cada plataforma.
3. Las implementaciones de los servicios podrán cambiar sin alterar las reglas de negocio de los módulos.

Representación conceptual:

```text
ENORDEN CORE
(Reglas de negocio · Módulos · Lógica · Permisos)
                    ↕
SERVICIOS Y ADAPTADORES
(Almacenamiento · Sincronización · GPS · Alarmas · Seguridad)
                    ↕
       ┌────────────┼────────────┐
       │            │            │
     MÓVIL          WEB       ESCRITORIO
  Capacitor     Navegador    Implementación
 inicialmente                  futura
```

### 12.8. Seguridad y protección de datos

1. La protección de datos deberá formar parte de la arquitectura desde el principio.
2. Los datos sensibles almacenados localmente deberán cifrarse.
3. La comunicación con los servicios remotos deberá utilizar conexiones seguras.
4. La autenticación y autorización deberán mantenerse independientemente de la tecnología móvil.
5. Las claves y credenciales deberán gestionarse mediante mecanismos seguros del dispositivo o del servidor.
6. La sincronización deberá verificar que el usuario tenga autorización para acceder o modificar los datos.
7. El funcionamiento offline no deberá permitir el acceso a información para la que el usuario no tenga autorización.

### 12.9. Distribución e instalación

1. EnOrden deberá conservar una versión accesible desde la web.
2. Deberá poder instalarse en dispositivos móviles sin que la publicación en una tienda de aplicaciones sea obligatoria desde el primer momento.
3. En Android deberá contemplarse la posibilidad de distribuir directamente un instalador APK.
4. Se deberá diseñar un mecanismo seguro de actualización para las instalaciones distribuidas fuera de las tiendas.
5. En iOS se deberán evaluar las alternativas de distribución permitidas por Apple, considerando sus restricciones.
6. La arquitectura deberá permitir incorporar posteriormente versiones publicadas en Google Play y App Store.
7. También deberá permitir desarrollar versiones instalables para computadores.

### 12.10. Puntos que requieren investigación técnica

Los siguientes puntos todavía no tienen una decisión técnica definitiva:

| Tema | Qué debemos determinar |
|---|---|
| Base de datos local | Tecnología y estructura de almacenamiento |
| Sincronización | Motor, frecuencia, reintentos y conflictos |
| Servidor | Qué servicios necesitamos y cuáles no |
| Mapas offline | Proveedor, formato, licencias y descarga de zonas |
| GPS | Integración y funcionamiento en segundo plano |
| Alarmas | Implementación nativa en Android e iOS |
| Seguridad | Cifrado local, claves y autenticación |
| Escritorio | Tecnología para una futura aplicación instalable |
| Capacitor | Plugins existentes y posibles reemplazos |
| Actualizaciones | Distribución y actualización de aplicaciones |

### 12.11. Principios rectores de la arquitectura offline-first

1. EnOrden debe seguir funcionando aunque no exista internet.
2. Los datos del usuario no deben depender exclusivamente de un servidor.
3. La sincronización debe ser automática y confiable.
4. Las alarmas locales deben funcionar sin conexión.
5. Los módulos deben conservar su independencia.
6. Las funciones nativas deben estar desacopladas de los módulos.
7. Capacitor no debe convertirse en una dependencia estructural.
8. La arquitectura debe permitir incorporar nuevas tecnologías sin reconstruir toda la aplicación.
9. La seguridad debe contemplarse desde el diseño.
10. Las limitaciones de cada sistema operativo deben respetarse sin prometer funciones imposibles.

### 12.12. Decisiones y aclaraciones pendientes

Estos puntos deben permanecer pendientes hasta que Vale los defina. No se deben completar mediante suposiciones.

#### 12.12.1. Otros módulos offline

Definir qué otros módulos deben funcionar sin internet, además de Mapas, Rutinas, Calendario, Tareas y Plan de emergencia.

Alternativas planteadas para revisar:

- Todos los módulos que sea técnicamente posible.
- Solo los módulos que se definan expresamente.
- Revisarlos uno por uno.

#### 12.12.2. Frecuencia y estrategia de sincronización

Definir cómo deberá sincronizarse la información.

Alternativas planteadas para revisar:

- Al recuperar internet y periódicamente.
- Continuamente mientras haya conexión, además de al recuperar internet.
- Que el sistema determine la mejor frecuencia.

#### 12.12.3. Descarga inicial del mapa

Definir si la descarga del mapa inicial será obligatoria.

Alternativas planteadas para revisar:

- Obligatoria para completar la configuración.
- Automática, pero permitir continuar si falla.
- Preguntar al usuario antes de descargar.

#### 12.12.4. Resolución de cambios simultáneos

Definir cómo resolver cambios realizados desde distintos dispositivos sobre un mismo elemento.

Alternativas planteadas para revisar:

- Resolver automáticamente cuando sea seguro y preguntar cuando exista conflicto real.
- Siempre conservar la última modificación.
- Preguntar siempre al usuario.

#### 12.12.5. Futura aplicación de escritorio

Definir qué se espera de la futura aplicación instalable para computadores, además de la página web.

Alternativas planteadas para revisar:

- Una aplicación instalable con funciones similares a la web.
- Una aplicación de escritorio con integraciones propias del sistema.
- Dejarlo sin definir por ahora.

#### 12.12.6. Alcance offline de Tareas y Plan de emergencia

Confirmar expresamente el alcance de las funciones offline enumeradas en las secciones 12.2.4 y 12.2.5.

#### 12.12.7. Decisiones técnicas

Resolver los temas de investigación enumerados en la sección 12.10 antes de seleccionar e implementar tecnologías concretas.

---

**Estado de este anexo:** incorporado como especificación de arquitectura para revisión. Los requisitos descritos se conservan como definición arquitectónica; los elementos identificados como propuestas o pendientes no se consideran decisiones técnicas cerradas. Su incorporación documental no autoriza por sí sola cambios de código ni implementación de funcionalidades.
