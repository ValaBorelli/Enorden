# EnOrden — Arquitectura y organización técnica

**Documento de referencia arquitectónica:** define la arquitectura objetivo de EnOrden, la organización del código, las responsabilidades de sus capas, la comunicación entre módulos y los requisitos transversales de funcionamiento.

**Documento canónico:** `ARQUITECTURA_SPEC.md`. Esta versión reúne en un único documento las especificaciones generales y técnicas que antes estaban separadas. Es la única referencia arquitectónica vigente; no debe esperarse ni utilizarse un documento técnico de arquitectura separado.

**Estado:** especificación de arquitectura objetivo. Describe cómo deberá quedar construida EnOrden; no declara que todo esté implementado ni autoriza por sí sola cambios de código, instalaciones, incorporación de servicios o publicación.

---

## 1. Propósito y relación con los demás documentos

Esta especificación establece una arquitectura modular, por capas, desacoplada de tecnologías concretas y preparada para la evolución multiplataforma de EnOrden.

Cada documento cumple una función diferente y no debe sustituir ni duplicar a los demás:

- **`PLAN_DE_MIGRACION.md`:** define el objetivo, método, secuencia, límites y reglas para ejecutar la migración. Determina qué trabajo está autorizado en cada etapa.
- **Este documento (`ARQUITECTURA_SPEC.md`):** define la arquitectura objetivo y las reglas técnicas que debe respetar el resultado.
- **`INVENTARIO_PARA_MIGRACION.md`:** registra los elementos que existen en la aplicación actual y funciona como checklist de conservación y verificación. Es la referencia para saber qué debe migrarse; no debe confundirse con la estructura futura.
- **`MIGRACION_CHECKLIST.md`:** es la bitácora oficial. Registra el estado real, entradas, salidas, acuerdos, verificaciones, incidentes, pruebas y pendientes. No se debe deducir que algo está terminado si la bitácora y las verificaciones no lo demuestran.
- **Especificaciones funcionales `*_SPEC.md`:** definen las reglas, datos, funciones e interacciones particulares de cada módulo o área.
- **`ENORDEN_RULES.md`:** conserva las reglas generales rectoras del proyecto mientras siga vigente. Esta arquitectura desarrolla sus reglas técnicas; no las invalida. Cualquier contradicción debe resolverse según el procedimiento allí establecido y con Vale antes de implementar la parte afectada.

### 1.1. Autoridad y resolución de discrepancias

1. Las instrucciones expresas de Vale determinan el alcance autorizado de cada trabajo.
2. El Plan determina el proceso y los límites de la migración; este documento determina la arquitectura objetivo.
3. El Inventario determina qué elementos existentes deben conservarse y verificarse.
4. La Bitácora determina qué se hizo realmente, qué está cerrado y qué permanece pendiente.
5. Los SPEC de cada área determinan su comportamiento funcional, respetando las reglas generales y la arquitectura.
6. Si dos documentos discrepan, el chat debe identificar la contradicción, explicar qué parte afecta y detener únicamente esa parte hasta recibir una definición. No debe escoger una interpretación por su cuenta.

La arquitectura descrita aquí es el destino técnico, no un inventario del estado actual. Para conocer los archivos existentes, módulos ya migrados, recursos, persistencia, claves, conexiones y estado de avance, se deben consultar el Inventario y la Bitácora.

## 2. Principios arquitectónicos fundamentales

### 2.1. Modularidad e independencia

- EnOrden se organizará en módulos funcionales autocontenidos y servicios compartidos con responsabilidades transversales reales.
- Cada módulo será responsable de sus propias reglas, modelos, estado y datos funcionales.
- Los módulos se comunicarán mediante contratos públicos, eventos internos o coordinación de aplicación; no accederán directamente a implementaciones privadas de otros módulos.
- Un cambio interno de un módulo no deberá alterar otros módulos fuera de las interfaces documentadas.
- No se crearán dependencias circulares entre módulos ni entre capas.
- Compartir una capacidad técnica no significa compartir las reglas de negocio que pertenecen a cada módulo.

### 2.2. Independencia tecnológica y sustituibilidad

- EnOrden debe conservar el control de su arquitectura y no quedar estructuralmente atado a un proveedor, plataforma, servicio, infraestructura, framework o herramienta concreta.
- La lógica de negocio y los modelos internos no deberán depender de APIs, SDK, formatos, clientes ni particularidades de proveedores externos o sistemas operativos.
- Las integraciones se realizarán mediante contratos internos y adaptadores reemplazables.
- Los proveedores de una misma función deberán poder sustituirse sin reconstruir la interfaz ni la lógica de negocio de los módulos consumidores.
- Sustituir un proveedor puede exigir adaptar conectores, configuración, datos o validaciones; la independencia no significa que el cambio sea automático, sino que no obligue a reconstruir EnOrden ni a modificar módulos ajenos innecesariamente.
- Los fallos o cambios de un proveedor no deberán propagarse a módulos o servicios independientes.
- Antes de incorporar una dependencia externa se deberá evaluar cómo podría reemplazarse en el futuro.

### 2.3. Separación entre arquitectura y comportamiento

- La reorganización técnica no deberá modificar por accidente el diseño, las funcionalidades, las reglas ni la experiencia de usuario existentes.
- Las reglas funcionales pertenecen al SPEC del módulo correspondiente; la arquitectura define dónde y mediante qué límites se implementan.
- No se debe simplificar ni eliminar una interacción entre módulos para resolver un problema de dependencias.
- Ninguna decisión técnica pendiente debe completarse mediante suposiciones.

## 3. Arquitectura general y plataformas

EnOrden deberá funcionar como una aplicación coherente cuyo núcleo funcional sea independiente del entorno donde se ejecute.

### 3.1. Entornos previstos

La arquitectura deberá permitir utilizar EnOrden desde:

- Navegadores web en computadores.
- Teléfonos Android.
- Teléfonos iOS.
- Tablets.
- Futuras aplicaciones instalables para computadores.

La experiencia y las funcionalidades principales deberán mantenerse consistentes entre plataformas, respetando las capacidades y restricciones de cada sistema operativo.

La versión web seguirá siendo una plataforma soportada durante y después de la migración. **Una PWA no es el objetivo del proyecto.** La dirección prevista contempla preparar la aplicación para una integración móvil con Capacitor y conservar la posibilidad de sustituir esa tecnología posteriormente. La incorporación efectiva de Capacitor, plugins o servicios nativos se realizará únicamente cuando corresponda y esté expresamente autorizada; no forma parte automática de cada etapa de migración.

### 3.2. Separación por responsabilidades de plataforma

Conceptualmente, la arquitectura se organiza en:

1. **EnOrden Core:** reglas, modelos, casos de uso y comportamiento propio de los módulos.
2. **Servicios y adaptadores:** almacenamiento, sincronización, seguridad, conectividad y capacidades compartidas o externas.
3. **Adaptadores de plataforma:** conectan los contratos internos con navegador, Capacitor, Android, iOS o futuras plataformas.
4. **Entornos de ejecución:** web, aplicaciones móviles y, en el futuro, escritorio.

La lógica central no dependerá de la tecnología de ejecución. Las implementaciones concretas podrán sustituirse sin reconstruir los módulos.

### 3.3. Independencia respecto de Capacitor

- Capacitor se contempla como puente inicial para conectar la aplicación con funciones nativas móviles.
- Ningún módulo deberá importar ni depender directamente de Capacitor o de sus plugins.
- Los módulos solicitarán capacidades del dispositivo mediante contratos o servicios propios de EnOrden.
- La implementación inicial de esos contratos podrá utilizar Capacitor; otra implementación podrá reemplazarla posteriormente.
- La arquitectura deberá permitir incorporar progresivamente funciones nativas específicas, por ejemplo en Kotlin para Android o Swift para iOS, sin trasladar detalles de plataforma al dominio.
- Las capacidades y restricciones de Android e iOS deberán evaluarse por separado. No se asumirá que ambos sistemas permiten exactamente las mismas operaciones.

## 4. Estructura técnica objetivo del proyecto

La estructura lógica prevista es la siguiente. Los nombres o ubicaciones físicas podrán ajustarse al cerrar decisiones de construcción, siempre que se mantengan las responsabilidades y límites aquí definidos.

```text
EnOrden/
├── index.html
├── public/
│   └── assets/
│       ├── fonts/
│       ├── images/
│       ├── icons/
│       └── emojis/
├── src/
│   ├── app/
│   │   ├── bootstrap/
│   │   ├── navigation/
│   │   ├── composition/
│   │   └── configuration/
│   ├── modules/
│   │   └── <modulo>/
│   │       ├── ui/
│   │       ├── application/
│   │       ├── domain/
│   │       ├── data/
│   │       ├── contracts/
│   │       └── tests/
│   ├── shared/
│   │   ├── ui/
│   │   ├── contracts/
│   │   ├── services/
│   │   ├── security/
│   │   ├── synchronization/
│   │   ├── storage/
│   │   ├── notifications/
│   │   ├── files/
│   │   ├── connectivity/
│   │   ├── location/
│   │   └── utilities/
│   ├── infrastructure/
│   │   └── providers/
│   ├── platform/
│   │   ├── web/
│   │   ├── android/
│   │   ├── ios/
│   │   └── desktop/
│   └── styles/
├── tests/
│   ├── integration/
│   └── end-to-end/
├── documentation/
└── archivos de configuración y construcción
```

Esta estructura es un objetivo lógico, no una afirmación sobre el estado actual del repositorio. El Inventario identifica qué carpetas y archivos existen hoy y cuáles faltan por migrar.

La base tecnológica definida para la migración actual es HTML, CSS y JavaScript modular, con Vite y npm, sin incorporar un framework de interfaz. Estas decisiones se mantienen conforme al Plan de migración; no deben reabrirse como si siguieran pendientes ni sustituirse por iniciativa del chat. La elección de herramientas adicionales, dependencias o tecnologías de plataforma requiere revisión y autorización según el alcance.

### 4.1. `index.html` y punto de entrada

- `index.html` podrá permanecer como punto de entrada web, pero no como contenedor permanente de la implementación completa.
- La estructura HTML deberá limitarse a lo necesario para iniciar y alojar la aplicación.
- Los estilos, estados, lógica y funcionalidades deberán trasladarse progresivamente a sus ubicaciones correspondientes.
- Durante la transición podrán mantenerse puentes temporales si son necesarios para conservar el funcionamiento; deberán eliminarse cuando sus responsabilidades estén migradas y verificadas.

### 4.2. `src/app/` — composición de la aplicación

Será responsable de inicializar y conectar EnOrden:

- Inicializar la aplicación y coordinar su ciclo de inicio y cierre.
- Registrar y conectar módulos.
- Configurar la navegación global.
- Componer servicios compartidos y enlazar contratos con implementaciones.
- Cargar configuración general.

No deberá contener reglas internas de los módulos ni convertirse en un depósito de funciones sin responsabilidad definida. La composición es el lugar autorizado para conocer contratos e implementaciones concretas y conectarlos.

### 4.3. `src/modules/` — módulos funcionales

Cada módulo confirmado tendrá exactamente la misma estructura interna de seis capas: `ui/`, `application/`, `domain/`, `data/`, `contracts/` y `tests/`.

La uniformidad se mantiene incluso en módulos pequeños. Si una capa todavía no necesita archivos, su carpeta se conservará vacía; no se eliminarán capas para crear excepciones. La existencia de una carpeta no significa que la función esté implementada.

La lista y el estado de los módulos existentes se consultan en el Inventario y en sus SPEC. Las distinciones de pertenencia deben conservarse:

- **Compartidos** es una página/subsistema dentro de Tareas, no un módulo independiente.
- El chat de proyectos de Compartidos es distinto del módulo Chat.
- Configuración y Notificaciones son capacidades generales de la aplicación, no módulos funcionales independientes por el solo hecho de tener documentación o pantallas propias.
- Plan de emergencia está en evaluación y no se considerará módulo aprobado hasta que Vale confirme su creación. Si se aprueba, deberá seguir la misma estructura uniforme.

#### `ui/` — interfaz

Contendrá pantallas, componentes visuales propios del módulo, controles, presentación de estados y adaptación de interacción.

Puede mostrar información recibida desde aplicación, recibir acciones del usuario, solicitar casos de uso y presentar errores, cargas y resultados.

No deberá implementar reglas de negocio complejas, acceder directamente a bases de datos o almacenamiento del dispositivo, comunicarse directamente con proveedores ni programar funciones nativas por su cuenta.

#### `application/` — casos de uso

Coordinará las acciones que el usuario puede realizar dentro del módulo. Recibirá solicitudes de la interfaz, coordinará las reglas del dominio, solicitará operaciones de datos mediante contratos y utilizará servicios compartidos cuando corresponda.

Devolverá resultados y errores comprensibles para la interfaz. No dependerá de componentes visuales ni de implementaciones concretas de almacenamiento, proveedores o sistemas operativos.

#### `domain/` — dominio y lógica de negocio

Contendrá los modelos, estados, validaciones, políticas y decisiones funcionales propias del módulo.

La lógica deberá ser independiente de la interfaz y de la plataforma. Cuando una regla dependa de una fecha, hora u otro dato externo, lo recibirá mediante parámetros o contratos; no consultará directamente el reloj, navegador o sistema operativo.

#### `data/` — acceso y persistencia de datos

Contendrá las implementaciones que permiten leer, guardar, actualizar y eliminar los datos del módulo.

Implementará los contratos de repositorio correspondientes, convertirá los modelos internos a los formatos de almacenamiento y viceversa, y ocultará los detalles de bases de datos o proveedores al dominio.

La tecnología y ubicación física del almacenamiento se definirán de forma transversal; no deberán quedar fijadas por conveniencia dentro de cada módulo.

#### `contracts/` — contratos públicos del módulo

Definirá las interfaces mediante las cuales otras partes autorizadas podrán solicitar capacidades del módulo o intercambiar información con él. Solo expondrá lo necesario; los detalles internos permanecerán privados.

#### `tests/` — pruebas del módulo

Contendrá pruebas de dominio, casos de uso y adaptadores del módulo, según las herramientas que se definan.

### 4.4. `src/shared/` — capacidades compartidas

Contendrá capacidades utilizadas por más de un módulo y con una responsabilidad transversal real:

- `ui/`: componentes visuales reutilizables y neutrales respecto de las reglas de negocio, como botones, modales, selectores, tarjetas y controles comunes.
- `contracts/`: contratos de servicios y capacidades comunes.
- `services/`: coordinación de capacidades transversales que no pertenecen a un módulo concreto.
- `security/`: servicios generales de seguridad y acceso, sin sustituir la autorización del servidor.
- `synchronization/`: coordinación de operaciones pendientes, reintentos y sincronización entre dispositivos.
- `storage/`: contratos y coordinación de almacenamiento común.
- `notifications/`: solicitudes y administración de notificaciones y alarmas mediante adaptadores.
- `files/`: operaciones generales sobre archivos y recursos.
- `connectivity/`: estado y eventos de conectividad.
- `location/`: acceso general a capacidades de ubicación.
- `utilities/`: utilidades realmente transversales, sin reglas particulares de módulos.

Reglas:

1. Un servicio compartido no incorporará reglas funcionales exclusivas de un módulo.
2. Un servicio compartido no importará ni dependerá de implementaciones internas de módulos.
3. Los módulos utilizarán contratos compartidos, no el código interno de los adaptadores.
4. Una capacidad no se incorporará a `shared/` solo por una posibilidad hipotética de reutilización: debe existir una necesidad transversal real.
5. El contrato general de un servicio y su implementación concreta de plataforma/proveedor permanecerán separados.

### 4.5. `src/infrastructure/providers/` — proveedores externos

Contendrá los adaptadores de proveedores externos y servicios de terceros, separados de los adaptadores de plataforma.

Puede incluir integraciones de catálogos, mapas, backend, bases de datos, almacenamiento remoto, autenticación externa u otros servicios que se decidan incorporar.

Cada adaptador implementará contratos internos de EnOrden. Los módulos no importarán directamente SDK, clientes, claves ni formatos propios del proveedor. La carpeta no obliga a utilizar un proveedor específico.

### 4.6. `src/platform/` — adaptadores de entorno

Contendrá implementaciones específicas de web, Android, iOS y, cuando corresponda, escritorio. Los adaptadores de plataforma implementarán contratos de EnOrden y encapsularán las APIs del navegador, Capacitor, plugins o sistemas operativos.

No contendrán reglas funcionales de módulos ni serán importados directamente por sus capas de dominio o interfaz.

### 4.7. Estilos, recursos y pruebas generales

- `src/styles/` contendrá estilos globales y recursos visuales realmente compartidos. Los estilos particulares permanecerán cerca de la interfaz del módulo cuando la herramienta lo permita.
- Los recursos estáticos se organizarán en la ubicación definitiva que corresponda a la herramienta de construcción. No se asumirán rutas públicas a partir de la ruta física del archivo.
- Los recursos deberán conservar sus licencias, atribuciones y procedencia. No se eliminará ni reemplazará un recurso sin revisar sus referencias y verificar el reemplazo.
- En la revisión documentada del directorio actual `assets/` se identificaron `assets/fonts/Caveat-Variable.ttf`, fuente «EnOrden Pizarra», y `assets/fonts/OFL.txt`, su licencia SIL Open Font License 1.1. Ambos archivos deben conservarse y migrarse juntos. Esa revisión no autoriza a asumir que no puedan existir recursos nuevos en el futuro.
- Antes de mover recursos se deberán localizar todas sus referencias en el código y la documentación. Después se actualizarán las rutas que correspondan y se comprobará que sigan cargando en la aplicación web y en los futuros empaquetados.
- La ruta física dentro del repositorio y la URL pública no son necesariamente iguales. No se deberá construir una URL como `/public/assets/...` por asumir que esa será la ruta servida; se verificará el comportamiento de Vite y del entorno de ejecución.
- No se eliminarán ni reemplazarán recursos por considerarlos innecesarios sin comprobar sus referencias, licencias, atribuciones y procedencia.
- El logo de TMDB que se identificó en la revisión original se cargaba desde una URL externa; no formaba parte de la carpeta local `assets/`. Las atribuciones y condiciones de ese recurso se rigen por `ENTRETENCION_SPEC.md`.
- `tests/integration/` contendrá pruebas entre módulos, servicios y adaptadores; `tests/end-to-end/` contendrá pruebas de recorridos completos. Las pruebas internas de módulo permanecerán en su carpeta `tests/`.

## 5. Contratos, dependencias y comunicación

### 5.1. Definición y propiedad de los contratos

Un contrato describe una capacidad que una parte del sistema ofrece o necesita. Define la operación, los datos de entrada, el resultado y los errores comunicables, sin incluir la implementación técnica.

Reglas de propiedad:

1. El módulo consumidor define o declara el contrato de la capacidad que necesita, salvo que sea una capacidad realmente transversal cuyo contrato pertenezca a `shared/contracts/`.
2. Los contratos públicos de un módulo proveedor describen las capacidades que este permite utilizar a otros módulos.
3. Las implementaciones concretas no se colocan en el dominio ni en los contratos.
4. Los adaptadores de datos implementan los contratos de repositorio correspondientes.
5. Los adaptadores de plataforma implementan contratos de capacidades del entorno o sistema operativo.
6. Los adaptadores de proveedores implementan los contratos que aíslan APIs y SDK externos.
7. La composición de la aplicación conecta los contratos con sus implementaciones concretas.

Ejemplo: Tareas solicita guardar una tarea mediante su contrato de repositorio. El contrato no conoce la base de datos. Un adaptador implementa la persistencia elegida y la composición conecta ambas partes. Si cambia la tecnología de almacenamiento, se sustituye o adapta la implementación sin hacer que Tareas conozca los detalles nuevos.

### 5.2. Dirección de dependencias

```text
UI
 ↓
APPLICATION ─────→ DOMAIN
      │
      ├──────────→ CONTRATOS que necesita
      │                         ↑
      │                 ADAPTADORES concretos
      │                 (datos / plataforma /
      │                  proveedores)
      │
APP / COMPOSITION ROOT
conecta contratos con implementaciones
```

La representación es conceptual: las capas internas conocen contratos y modelos, no implementaciones concretas. Los adaptadores implementan contratos. La composición central conoce ambos lados y los conecta.

| Origen | Puede depender de | No debe depender directamente de |
|---|---|---|
| UI de un módulo | Casos de uso y modelos de presentación | Bases de datos, proveedores, APIs nativas o lógica interna de otros módulos |
| Aplicación de un módulo | Dominio, contratos propios y compartidos | Componentes visuales, SDK de proveedor o APIs del sistema operativo |
| Dominio de un módulo | Modelos y reglas propias; abstracciones puras | UI, almacenamiento concreto, red, Capacitor, navegador o sistema operativo |
| Datos de un módulo | Contratos del módulo y adaptadores de infraestructura | UI y detalles internos de otros módulos |
| Servicio compartido | Contratos comunes y otros servicios compartidos mediante interfaces | Implementaciones internas de módulos |
| Adaptador de plataforma | Contratos que implementa y APIs de su plataforma | Reglas de negocio de módulos |
| Adaptador de proveedor | Contratos internos y SDK/API del proveedor | UI y reglas de negocio de los módulos |
| Aplicación/composición | Interfaces públicas e implementaciones para conectarlas | Reglas de negocio duplicadas |

### 5.3. Comunicación entre módulos

Un módulo no importará archivos internos de otro ni manipulará directamente sus estados, repositorios o almacenamiento.

Cuando necesite información o una acción de otro módulo, utilizará una vía explícita y documentada:

1. Un contrato público del módulo proveedor, cuando se solicite una capacidad que este ofrece.
2. Un caso de uso o servicio de aplicación expuesto mediante ese contrato.
3. Eventos o notificaciones internas cuando se necesite comunicar un hecho sin acoplar directamente a los participantes.

Los contratos definirán operación, información intercambiada, resultado y errores. La elección de biblioteca, bus de eventos o protocolo queda pendiente de evaluación; no se presupone una tecnología concreta.

### 5.4. Dependencias circulares

Quedan prohibidas las dependencias circulares entre módulos y entre capas. Esto no prohíbe la comunicación ni autoriza a eliminar funcionalidades existentes.

- Los módulos no importarán archivos internos, estados, repositorios ni componentes privados de otros módulos.
- La comunicación utilizará contratos públicos documentados o mecanismos explícitos aprobados.
- Las operaciones que involucren varios módulos se coordinarán desde un caso de uso de aplicación o un orquestador de nivel aplicación, sin duplicar reglas de negocio.
- Los eventos internos podrán comunicar hechos sin crear dependencias directas entre emisor y receptor.
- La composición podrá conocer varios módulos para conectarlos, pero no duplicará sus reglas funcionales.
- Antes de reorganizar una interacción existente se identificará qué comportamiento produce y cómo se conservará. Si no existe una vía clara para mantenerlo sin ciclos, se detendrá esa parte y se solicitará definición.

La migración deberá revisar el grafo de dependencias para comprobar que no contiene ciclos.

## 6. Datos, almacenamiento y sincronización

### 6.1. Propiedad y minimización de datos

- Cada módulo define sus modelos funcionales y la información que necesita conservar.
- EnOrden almacenará únicamente datos necesarios para el funcionamiento, la experiencia del usuario, la administración de caché, la trazabilidad de fuentes y la información que el usuario decidió guardar.
- No se conservarán respuestas completas de APIs cuando solo se usa una parte, copias duplicadas, historiales innecesarios, datos sin utilidad funcional ni registros técnicos con información sensible innecesaria.
- Cada módulo definirá en su SPEC sus necesidades particulares de almacenamiento y caché.
- Los servicios compartidos podrán proporcionar mecanismos generales de almacenamiento y sincronización, pero no serán propietarios de las reglas funcionales de los módulos.

### 6.2. Almacenamiento local

La arquitectura deberá permitir que cada dispositivo conserve localmente los datos necesarios para el uso de EnOrden sin conexión.

- Los módulos deberán poder consultar sus datos locales sin depender de un servidor.
- Las modificaciones offline deberán guardarse localmente y quedar pendientes de sincronización.
- Las operaciones pendientes deberán poder recuperarse después de cerrar o reiniciar la aplicación.
- Los datos sensibles deberán protegerse mediante cifrado y mecanismos seguros de gestión de claves.
- El almacenamiento deberá contemplar archivos y recursos descargados, incluidos los mapas.
- Los datos locales deberán mantenerse coherentes con los datos sincronizados, sin perder acceso a la información local si la sincronización falla temporalmente.

### 6.3. Sistema central de sincronización

EnOrden deberá contar con un sistema común de sincronización que pueda ser utilizado por los módulos sin absorber sus reglas particulares.

- Cada módulo conserva sus datos, modelos y reglas, pero utiliza el sistema común para coordinar la sincronización.
- Los cambios realizados sin conexión se guardan localmente y quedan pendientes.
- Las operaciones se sincronizan automáticamente cuando se recupera la conexión y mediante una estrategia periódica aún por definir.
- La sincronización funciona entre dispositivos autorizados del mismo hogar o cuenta, de acuerdo con el modelo de acceso de EnOrden.
- Se deberán evitar operaciones duplicadas o registros repetidos al reintentar una sincronización.
- Se deberán contemplar cambios simultáneos desde distintos dispositivos y definir un mecanismo de resolución de conflictos.
- Los datos locales seguirán disponibles aunque falle temporalmente la sincronización.
- Cada módulo aportará las reglas necesarias para sincronizar correctamente sus datos. No se asumirá que todos comparten idénticas reglas de conflicto.

No se define todavía una base de datos, backend, motor, protocolo ni proveedor de sincronización.

### 6.4. Requisitos offline por módulo

Cada módulo deberá declarar formalmente:

- Qué información debe estar disponible sin conexión.
- Qué acciones podrá realizar el usuario offline.
- Qué información se almacenará localmente.
- Qué operaciones quedarán pendientes de sincronización.
- Qué funciones requieren necesariamente internet.
- Qué ocurrirá cuando existan modificaciones desde distintos dispositivos.

Requisitos ya expresados:

**Mapa**

1. El usuario deberá poder visualizar sin conexión el mapa descargado de la zona de su hogar.
2. Al configurar el hogar e instalar la aplicación, se contempla descargar automáticamente el mapa de esa zona y almacenarlo localmente.
3. La descarga inicial no deberá repetirse innecesariamente.
4. El usuario podrá descargar otras zonas cuando lo necesite.
5. Las actualizaciones de mapas se realizarán cuando exista conexión.
6. La aplicación permitirá administrar el almacenamiento ocupado por mapas descargados.
7. El GPS nativo podrá determinar la ubicación sin internet y situar al usuario sobre el mapa, siempre que los datos cartográficos estén descargados.
8. GPS y visualización cartográfica son capacidades distintas: la señal de GPS no reemplaza los datos del mapa.

**Rutinas**

1. Consultar, crear, editar, modificar, ejecutar y completar rutinas sin conexión.
2. Almacenar localmente las rutinas y sincronizarlas entre dispositivos del usuario.
3. Permitir crear una rutina en el teléfono y consultarla o modificarla posteriormente desde la web.
4. Incorporar en el teléfono los cambios recibidos desde otros dispositivos al recuperar conexión.
5. Registrar localmente las alarmas en el dispositivo donde deban sonar.
6. Las alarmas ya programadas deberán funcionar sin internet.
7. Los cambios sincronizados deberán actualizar las alarmas locales correspondientes.

**Calendario**

1. Consultar, crear, editar y eliminar eventos sin conexión.
2. Almacenar localmente los eventos.
3. Dejar los cambios pendientes de sincronización.
4. Sincronizar periódicamente cuando exista conexión y también al recuperarla después de un período offline.
5. Reflejar los cambios en los demás dispositivos autorizados.

**Tareas — alcance offline pendiente de confirmación expresa**

Se han propuesto consultar, crear, editar y completar tareas sin conexión, guardar los cambios localmente y sincronizarlos posteriormente. Estos puntos no deben tratarse como alcance definitivamente aprobado hasta que Vale lo confirme.

**Plan de emergencia — propuesta, no módulo aprobado**

Se ha planteado permitir consultar el plan, la mochila y las instrucciones sin conexión, así como sincronizar después los cambios. La creación del módulo y el alcance de estas funciones siguen sujetos a definición expresa de Vale.

Los requisitos específicos de otros módulos deberán completarse en sus respectivos SPEC sin asumir que todos tienen idéntico alcance offline.

## 7. Funciones nativas y servicios del dispositivo

EnOrden deberá poder acceder, mediante contratos y adaptadores, a capacidades del dispositivo que sean necesarias para sus funciones. Entre ellas se contemplan:

- GPS y servicios de ubicación.
- Alarmas locales.
- Notificaciones locales.
- Tareas en segundo plano, dentro de las posibilidades de cada sistema operativo.
- Biometría y autenticación del dispositivo.
- Funciones de seguridad del sistema.
- Widgets del sistema operativo.
- Integraciones futuras con dispositivos y sistemas externos.

Reglas:

1. Los módulos no invocarán directamente APIs del sistema operativo ni plugins nativos.
2. Las capacidades se solicitarán mediante servicios o contratos propios de EnOrden y se ejecutarán mediante el adaptador de plataforma activo.
3. Los permisos del usuario y las restricciones del sistema operativo deberán respetarse.
4. No se asumirá que Android, iOS y web permiten las mismas operaciones, especialmente en segundo plano.
5. Las alarmas locales previamente programadas no deberán depender de que EnOrden permanezca permanentemente abierta, dentro de las capacidades reales de la plataforma.
6. Los módulos serán responsables de decidir cuándo necesitan una función; el servicio compartido será responsable de ejecutar la capacidad solicitada.

### 7.1. Eventos internos y notificaciones del sistema

Son conceptos diferentes:

- **Eventos internos:** comunican que ocurrió algo dentro de EnOrden para que otras partes reaccionen. No implican necesariamente mostrar un aviso al usuario ni usar funciones del sistema operativo.
- **Notificaciones y alarmas del sistema:** avisos visibles o programados mediante capacidades del dispositivo o plataforma, como notificaciones locales de Android o iOS.

Un evento interno podrá originar una notificación del sistema cuando las reglas del módulo y las preferencias y permisos del usuario lo determinen, pero ambos mecanismos no son equivalentes y tendrán contratos y responsabilidades diferenciados.

Ejemplo: Rutinas determina, según sus reglas, que debe programar una alarma; solicita la operación mediante el contrato de notificaciones; el servicio compartido coordina la solicitud; el adaptador de plataforma la ejecuta y devuelve el resultado.

El mismo principio se aplicará a ubicación, archivos, biometría, widgets y otras integraciones futuras.

## 8. Seguridad y límites de confianza

La seguridad local y la seguridad del servidor son capas distintas y complementarias.

### 8.1. Seguridad local

- Protege los datos almacenados en el dispositivo, claves locales, sesiones y acceso a capacidades del equipo.
- Los datos sensibles deberán cifrarse y las claves gestionarse mediante mecanismos seguros del dispositivo o de la infraestructura elegida.
- El acceso a almacenamiento sensible se realizará mediante mecanismos aprobados de seguridad y persistencia.

### 8.2. Seguridad del servidor

- Protege los datos y operaciones remotas mediante autenticación, autorización, validación de permisos y controles del lado del servidor.
- La autorización para acceder o modificar datos remotos deberá verificarse en el servidor; no bastará con ocultar botones o controles.
- La sincronización comprobará que el usuario tenga permiso para acceder o modificar la información.
- El funcionamiento offline no deberá habilitar acceso a información para la que el usuario no tenga autorización.

### 8.3. Reglas comunes

- Una protección local, PIN o biometría no reemplaza la autorización del servidor; la protección del servidor tampoco elimina la necesidad de proteger las copias locales.
- La interfaz no se considerará una frontera de seguridad.
- Las validaciones visuales deberán complementarse con validaciones de dominio y, cuando corresponda, de servidor.
- Las credenciales y secretos de proveedores externos nunca se expondrán en el código público del navegador.
- Las conexiones remotas utilizarán canales seguros.
- Los adaptadores validarán y limitarán los datos recibidos de APIs, archivos, plataformas y proveedores.
- Los módulos no accederán a información de otros módulos o usuarios fuera de los permisos establecidos.
- Los mecanismos concretos de autenticación, autorización, cifrado y gestión de claves siguen sujetos a decisiones técnicas pendientes.

## 9. Proveedores, fuentes, créditos y reemplazos

### 9.1. Aislamiento y fallos

- Cada módulo mantiene independientes su configuración, proveedores, fuentes, caché y reglas, aunque comparta una fuente externa con otro módulo.
- Cambiar un proveedor en un módulo no deberá alterar otros módulos.
- Los errores de un proveedor no deberán detener el funcionamiento de módulos independientes.
- Las credenciales se mantendrán protegidas y fuera del cliente público.
- Cuando corresponda, las conexiones externas utilizarán un intermediario o servicio de servidor seguro.

### 9.2. Reemplazo de proveedores y catálogos

- Para cada catálogo deberá existir una única fuente/base de datos activa como referencia funcional.
- Antes de retirar un proveedor se preparará y probará la conexión sustituta.
- No se mezclarán registros de catálogos distintos de manera que se confundan sus identificadores o procedencias.
- La nueva fuente deberá adaptarse a los modelos y contratos internos de EnOrden y conservar la misma estructura funcional que esperan los módulos consumidores.
- Los datos personales relacionados, como favoritos, deberán conservarse o recuperarse mediante correspondencias confiables cuando sea posible.
- No se inventarán equivalencias entre identificadores de proveedores.
- Si un reemplazo puede afectar favoritos u otros datos del usuario, se deberá comunicar previamente el impacto y definir una estrategia de conservación/recuperación.
- La duración de copias temporales y el momento de eliminación definitiva deberán definirse antes de la sustitución correspondiente.
- Tras validar el reemplazo y completar la migración de los datos necesarios, la fuente y caché anteriores se retirarán del sistema activo para evitar mantener catálogos mezclados o referencias obsoletas.
- Los detalles de cada integración y sus reglas particulares pertenecen al SPEC del módulo respectivo.

### 9.3. Fuentes y créditos

En Configuración, dentro de Ayuda, existirá una sección centralizada denominada **Fuentes y créditos**. Cada base de datos, API o proveedor externo utilizado deberá registrarse allí; los módulos no mantendrán copias independientes de las atribuciones.

Las atribuciones dependerán de la procedencia real de los datos y deberán actualizarse al cambiar proveedores. Se distinguirán proveedores actuales y fuentes históricas. Los créditos anteriores se conservarán mientras existan datos que dependan de esas fuentes o sus condiciones así lo exijan.

La sección podrá mostrar:

- Proveedores.
- Fuentes originales.
- Atribuciones.
- Información de licencias y condiciones.

Se mantendrán como información interna:

- Estado de conexión.
- Países y regiones configurados.
- Fechas de consulta.
- Procedencia detallada de cada dato.
- Historial técnico de cambios.

Las credenciales de API nunca serán visibles.

No es necesario atribuir individualmente cada pequeño texto si una atribución conjunta representa correctamente las fuentes involucradas. Los créditos de TMDB y JustWatch, así como el texto, logotipo y condiciones aplicables a Entretención, se rigen por `ENTRETENCION_SPEC.md`; no se duplican aquí.

### 9.4. Caché y actualización de datos externos

- La caché será limitada, temporal y separada de los datos personales.
- Cada módulo será responsable de los datos externos que necesita y de sus reglas de actualización.
- Las cachés de distintos módulos permanecerán independientes, incluso si consultan al mismo proveedor.
- Se respetarán las condiciones de almacenamiento de cada proveedor.
- Los datos vencidos no deberán presentarse como vigentes sin la actualización que corresponda.
- Cuando una actualización falle, la política del módulo determinará si se conservan temporalmente los últimos datos válidos y cómo se presentan.
- Se conservarán solo las referencias técnicas necesarias; no se generarán historiales de consultas sin utilidad funcional.

Los períodos, reintentos y presentación de caché de Entretención están definidos en `ENTRETENCION_SPEC.md` y no deben duplicarse ni reinterpretarse en esta arquitectura.

### 9.5. Actualizaciones y preparación comercial

- Las actualizaciones importantes se probarán primero con un grupo específico de usuarios de prueba.
- Los usuarios de prueba recibirán notificaciones manuales indicando qué deben revisar.
- Después de validar la actualización, los usuarios generales recibirán un aviso con al menos 24 horas de anticipación.
- La publicación general ocurrirá después de la aprobación.
- El sistema deberá permitir activar una versión para determinados usuarios sin que los demás la reciban accidentalmente.
- La administración de usuarios y grupos para la publicación gradual todavía debe desarrollarse. La arquitectura contempla esa capacidad, pero no significa que el sistema ya esté implementado ni autoriza por sí sola su construcción o publicación.
- EnOrden no será comercial por ahora, aunque la arquitectura deberá evitar decisiones que impidan una futura versión comercial.
- La preparación técnica no equivale a autorización legal para monetizar.
- Antes de monetizar deberán revisarse términos, licencias, permisos, atribuciones, costos y contratos de cada proveedor, además de derechos de imágenes, marcas y enlaces.
- Una API gratuita no implica autorización para uso comercial.

## 10. Distribución e instalación

La arquitectura deberá permitir:

1. Mantener una versión accesible desde la web.
2. Instalar aplicaciones móviles sin que la publicación en una tienda sea obligatoria desde el primer momento.
3. Evaluar la distribución directa de un APK en Android y disponer de un mecanismo seguro de actualización para instalaciones fuera de tiendas.
4. Evaluar las alternativas de distribución para iOS conforme a las reglas y restricciones de Apple.
5. Incorporar posteriormente versiones de Google Play y App Store.
6. Permitir en el futuro una aplicación instalable para computadores.

No se debe prometer una modalidad de distribución ni una capacidad de actualización hasta revisar las condiciones técnicas y de cada plataforma.

## 11. Pruebas y criterios de aceptación arquitectónica

La separación no se considerará lograda solo porque el código esté distribuido en varios archivos o carpetas.

Se contemplan cuatro niveles complementarios:

- **Unitarias:** verifican reglas de dominio y casos de uso de forma aislada.
- **De contratos:** verifican que los adaptadores respeten entradas, salidas y errores establecidos por los contratos.
- **De integración:** verifican que módulos, servicios y adaptadores funcionen correctamente al conectarse.
- **De extremo a extremo:** verifican recorridos relevantes desde la interfaz hasta el resultado observable.

Deberá poder verificarse que:

1. Las reglas de negocio principales pueden probarse sin renderizar pantallas.
2. Los casos de uso pueden probarse sin depender de una base de datos real o sistema operativo específico.
3. Los módulos no importan archivos internos de otros módulos.
4. Los módulos no importan directamente Capacitor, plugins, SDK de proveedores ni APIs nativas.
5. Los adaptadores pueden sustituirse por implementaciones de prueba sin reescribir el dominio.
6. Los servicios compartidos no contienen reglas funcionales exclusivas de un módulo.
7. Las operaciones de datos pasan por los contratos definidos.
8. Los cambios de un módulo no alteran otros fuera de las interfaces documentadas.
9. La aplicación web conserva su comportamiento durante la transición.
10. Las pruebas realizadas se registran distinguiendo pruebas automáticas, revisión manual, revisión visual y pruebas en dispositivos reales.
11. Las pruebas de contratos detectan implementaciones que no respetan sus contratos.
12. Las pruebas de integración cubren comunicaciones entre módulos y servicios compartidos.
13. Las pruebas de migración verifican que los datos preexistentes sigan disponibles y mantengan su significado.

La herramienta de pruebas, cobertura mínima y automatización quedan sujetas a decisiones técnicas y autorizaciones posteriores. La Bitácora registra qué pruebas se ejecutaron realmente; no se declarará una prueba realizada si no se ejecutó.

## 12. Reglas arquitectónicas para la transición desde la implementación actual

La implementación actual concentra buena parte del HTML, CSS y JavaScript en `index.html`, mientras que algunos módulos ya cuentan con una separación modular. El Inventario y la Bitácora describen el estado exacto y los avances comprobados.

La transición deberá cumplir estas reglas:

1. La migración será progresiva, incremental y verificable; no se reescribirá toda la aplicación de una sola vez.
2. La nueva arquitectura será la implementación principal al finalizar; no se mantendrá el HTML original como una segunda aplicación paralela.
3. La aplicación web deberá seguir funcionando durante el proceso.
4. Antes de mover código se identificarán sus responsabilidades, consumidores, datos que modifica y comportamientos que dependen de él.
5. Se preservarán funcionalidades completas o parciales, prototipos, reglas, estados, persistencia, conexiones, preferencias, configuraciones y recursos existentes, según el Inventario.
6. No se eliminará código original hasta verificar que su reemplazo funciona, cubre sus responsabilidades y no conserva dependencias ocultas con el legado.
7. La migración de datos, formatos, claves, almacenamiento, recursos y rutas deberá contar con una estrategia de conservación, validación y recuperación antes de ejecutarse.
8. Las interacciones entre módulos deberán conservarse después de reorganizar sus dependencias.
9. No se cambiará el diseño o comportamiento funcional como efecto secundario de una reorganización técnica.
10. No se modificarán módulos ajenos al alcance de una etapa.
11. No se incorporará Capacitor, plugins móviles ni servicios nativos automáticamente como parte de la migración modular.
12. No se considerará migrado un módulo si solo se movieron sus archivos y todavía depende de variables globales, funciones o implementaciones privadas del legado.
13. Un módulo solo podrá considerarse arquitectónicamente migrado cuando respete los límites entre capas y módulos, conserve su comportamiento aprobado y haya superado las verificaciones pertinentes.
14. Si una separación exige cambiar una regla funcional o una decisión pendiente, se detendrá esa parte y se solicitará definición.
15. Los cambios deberán ser acotados, revisables y trazables para identificar qué módulo o capa originó un problema.

El Plan de migración determina el orden, las etapas y las autorizaciones. El Inventario indica qué elementos revisar. La Bitácora documenta entradas, salidas y evidencia de cada proceso. Esta sección no reemplaza esos documentos.

## 13. Decisiones técnicas pendientes

La arquitectura define responsabilidades y límites, pero no selecciona por anticipado herramientas o proveedores cuando aún no existe una decisión aprobada.

Permanecen pendientes de investigación o definición, según corresponda:

1. Tecnología y estructura del almacenamiento local y remoto.
2. Necesidades y arquitectura de servidor/backend.
3. Motor, protocolo, frecuencia, reintentos e idempotencia de sincronización.
4. Estrategia para detectar y resolver cambios simultáneos y conflictos entre dispositivos.
5. Autenticación, autorización, cifrado, protección de claves y recuperación.
6. Adaptadores concretos de web, Capacitor, Android e iOS; plugins disponibles y alternativas nativas.
7. Ejecución en segundo plano y límites reales de cada sistema operativo.
8. Proveedor, formato, licencias, descarga y actualización de mapas offline.
9. Integración nativa de GPS, alarmas, notificaciones, biometría y widgets.
10. Estrategia y tecnología de una futura aplicación instalable de escritorio.
11. Convenciones detalladas para representar errores, nombrar eventos y evolucionar contratos entre módulos. La composición de dependencias será manual, conforme a la decisión ya acordada.
12. Ubicación definitiva de recursos estáticos, rutas de carga y configuración por entorno. Los estilos se organizarán por módulo y mediante recursos compartidos, conforme a la base ya acordada.
13. Herramientas de pruebas, cobertura y automatización, respetando las decisiones y restricciones vigentes del proyecto.
14. Alcance offline de otros módulos, además de los ya definidos.
15. Confirmación del alcance offline de Tareas y del eventual Plan de emergencia.
16. Si la descarga inicial del mapa del hogar será obligatoria, automática con posibilidad de continuar si falla, o solicitada al usuario.
17. Frecuencia y política de sincronización: al recuperar conexión, periódica, continua u otra estrategia técnicamente adecuada.
18. Política de resolución de conflictos: resolución automática cuando sea segura y consulta cuando corresponda, última modificación u otra regla que Vale defina.
19. Sistema de administración de usuarios y grupos para probar actualizaciones, limitar su activación a grupos específicos y gestionar la publicación general. Las reglas de prueba y el aviso previo de 24 horas ya están definidos; falta desarrollar el sistema que los haga operativos.

Estas decisiones no deberán resolverse mediante suposiciones durante una migración. Cuando alguna sea necesaria para una etapa concreta, se documentará el problema y se solicitará definición antes de implementar.

---

**Principio rector:** EnOrden debe conservar todo lo que existe, reorganizarse progresivamente como una aplicación modular y mantener sus capacidades independientes de la implementación original, de los proveedores y de las plataformas concretas. Su arquitectura debe permitir evolucionar hacia web, móvil y escritorio, con funcionamiento offline-first y sincronización, sin perder los datos, las funcionalidades ni las interacciones que forman parte del producto.
