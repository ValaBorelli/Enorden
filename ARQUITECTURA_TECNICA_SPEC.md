# EnOrden — arquitectura técnica y organización del código

**Documento complementario:** define la estructura objetivo del código fuente, las responsabilidades de sus partes y las reglas de dependencia y comunicación.

**Documento rector:** `ENORDEN_RULES.md`.  
**Arquitectura funcional y requisitos generales:** `ARQUITECTURA_SPEC.md`.  
**Especificaciones funcionales:** los documentos `*_SPEC.md` de cada módulo.  
**Rama de documentación y desarrollo:** `EnOrden-Desarrollo`.

---

## 1. Propósito y alcance

Este documento establece cómo deberá organizarse internamente el código de EnOrden para que:

1. Los módulos sean independientes y mantenibles.
2. La interfaz esté separada de las reglas de funcionamiento.
3. Las reglas de negocio no dependan de una tecnología visual, un navegador o un sistema operativo.
4. Los servicios utilizados por varios módulos tengan responsabilidades centralizadas y contratos claros.
5. Los proveedores externos y las funciones nativas puedan reemplazarse sin reconstruir los módulos consumidores.
6. La aplicación pueda ofrecer versiones web, móvil y, posteriormente, de escritorio.
7. La preparación para funcionamiento offline y sincronización pueda incorporarse sin convertir cada módulo en una implementación aislada.
8. El código pueda probarse por partes y de forma integrada.

Este documento define una **estructura objetivo**. No afirma que dicha estructura ya exista ni autoriza por sí mismo a modificar, mover o reescribir código.

## 2. Relación con la documentación existente

Los documentos cumplen funciones diferentes y complementarias:

- `ENORDEN_RULES.md`: reglas generales obligatorias del proyecto, flujo de trabajo, independencia tecnológica y precedencia documental.
- `ARQUITECTURA_SPEC.md`: requisitos generales de EnOrden, capacidades esperadas, arquitectura offline-first, multiplataforma, seguridad, sincronización y decisiones pendientes.
- `NOMBRE_SPEC.md`: comportamiento, reglas de negocio, datos y necesidades particulares de cada módulo.
- `ARQUITECTURA_TECNICA_SPEC.md` (este documento): organización del código, responsabilidades internas, dirección de dependencias, contratos y estrategia de transición.

Este documento no reemplaza ni debilita los anteriores. Si se detecta una contradicción, se deberá aplicar el procedimiento de `ENORDEN_RULES.md`: identificarla y solicitar una definición antes de implementar la parte afectada.

## 3. Principios de organización

### 3.1. Separación de responsabilidades

Cada parte del código deberá tener una responsabilidad principal:

- **Interfaz:** presentar información y recibir interacciones.
- **Aplicación:** coordinar los casos de uso y los pasos necesarios para realizar una acción.
- **Dominio o lógica de negocio:** contener las reglas propias de EnOrden y decidir qué es válido según esas reglas.
- **Datos:** obtener, guardar y transformar la información del módulo.
- **Servicios compartidos:** ofrecer capacidades comunes mediante contratos estables.
- **Adaptadores de plataforma y proveedores:** conectar los contratos internos con APIs, SDK, sistemas operativos o servicios externos concretos.

No se deberá mezclar toda esta responsabilidad en una misma función o archivo cuando pueda separarse de forma clara.

### 3.2. Independencia de tecnología

La lógica de negocio y los modelos propios de EnOrden no deberán depender directamente de:

- Capacitor ni sus plugins.
- APIs exclusivas de un navegador.
- APIs nativas de Android o iOS.
- Un proveedor concreto de base de datos, almacenamiento o sincronización.
- Un servicio externo, SDK o formato de respuesta particular.
- Un framework visual o herramienta de construcción específica.

Las integraciones se realizarán mediante contratos internos y adaptadores reemplazables.

### 3.3. Propiedad de los datos

Cada módulo será responsable de sus propios conceptos, reglas y datos funcionales. Un servicio compartido podrá proporcionar mecanismos generales de almacenamiento, sincronización o seguridad, pero no se convertirá en propietario de las reglas particulares de todos los módulos.

### 3.4. Cambios acotados

Un cambio dentro de un módulo no deberá modificar el comportamiento de otros módulos. Los cambios en contratos compartidos, servicios globales o composición de la aplicación deberán identificarse como tales, revisar su impacto y mantenerse dentro del alcance expresamente autorizado.

## 4. Estructura de carpetas objetivo

La siguiente estructura es una propuesta de organización lógica. Los nombres y la ubicación definitiva podrán ajustarse al definir las herramientas de construcción, siempre que se conserven las responsabilidades y reglas de este documento.

```text
EnOrden/
│
├── public/
│   └── assets/
│       ├── fonts/
│       ├── images/
│       ├── icons/
│       └── emojis/
│
├── src/
│   ├── app/
│   │   ├── bootstrap/
│   │   ├── navigation/
│   │   ├── composition/
│   │   └── configuration/
│   │
│   ├── modules/
│   │   ├── calendario/
│   │   ├── tareas/
│   │   ├── listas/
│   │   ├── rutinas/
│   │   ├── finanzas/
│   │   ├── notas/
│   │   ├── entretencion/
│   │   ├── mapa/
│   │   └── chat/
│   │       ├── ui/
│   │       ├── application/
│   │       ├── domain/
│   │       ├── data/
│   │       ├── contracts/
│   │       └── tests/
│   │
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
│   │
│   ├── infrastructure/
│   │   └── providers/
│   │
│   ├── platform/
│   │   ├── web/
│   │   ├── android/
│   │   ├── ios/
│   │   └── desktop/
│   │
│   └── styles/
│
├── tests/
│   ├── integration/
│   └── end-to-end/
│
├── documentation/
│
└── [archivos de configuración y construcción pendientes]
```

La estructura de carpetas de cada módulo será uniforme. Todos los módulos reconocidos en el inventario tendrán las mismas seis carpetas internas: `ui/`, `application/`, `domain/`, `data/`, `contracts/` y `tests/`. Si una capa todavía no necesita archivos, la carpeta se conservará vacía; no se eliminarán capas para hacer que los módulos pequeños tengan estructuras distintas.

La presencia de una carpeta en esta propuesta no significa que la funcionalidad correspondiente ya esté implementada. Finanzas está reconocido como parte del producto, pero su creación e implementación siguen pendientes. Mapa forma parte del inventario indicado por Vale; su alcance funcional y su especificación técnica deberán completarse antes de implementar sus capacidades. Plan de emergencia no se incorpora todavía a la estructura de módulos porque su creación continúa en evaluación.

## 5. Responsabilidades de las carpetas principales

### 5.1. `public/assets/`

Contendrá recursos estáticos que la aplicación necesite cargar: fuentes, imágenes, iconos y otros archivos visuales.

**Revisión del contenido actual de `assets/` (rama revisada):**

| Archivo actual | Uso identificado | Tratamiento |
|---|---|---|
| `assets/fonts/Caveat-Variable.ttf` | Fuente «EnOrden Pizarra», declarada mediante `@font-face` en `index.html`. | Conservar y migrar. |
| `assets/fonts/OFL.txt` | Licencia SIL Open Font License 1.1 de Caveat. | Conservar junto a la fuente. |

No se encontraron otros archivos dentro de `assets/` en la revisión realizada. Los emojis visibles se utilizan como caracteres Unicode y no como archivos de imagen locales. El logo de TMDB identificado en el código se carga desde una URL externa y no forma parte de esta carpeta.

Reglas:

- No deberá contener lógica de negocio.
- Los recursos deberán conservar sus licencias, atribuciones y procedencia documentadas cuando corresponda.
- No se eliminarán archivos de recursos por considerarlos innecesarios sin comprobar antes sus referencias.
- La migración física de `assets/` a `public/assets/` deberá realizarse cuando se defina la herramienta de construcción y se confirme cómo sirve los recursos estáticos.
- Antes de moverlos se deberán localizar todas sus referencias en el código y la documentación; después se actualizarán las rutas que correspondan y se comprobará que la fuente y los demás recursos sigan cargando en la web y en los empaquetados futuros.
- La ruta física dentro del repositorio y la URL pública no son necesariamente iguales. No se deberá cambiar una URL a `/public/assets/...` por asumir que esa será la ruta servida: se verificará el comportamiento de la herramienta de construcción elegida.
- La migración no autoriza borrar ni reemplazar recursos.

### 5.2. `src/app/`

Será el punto de entrada y composición de EnOrden.

Responsabilidades:

- Inicializar la aplicación.
- Registrar y conectar los módulos.
- Configurar la navegación global.
- Componer los servicios compartidos y sus implementaciones.
- Cargar la configuración general.
- Gestionar el ciclo de inicio y cierre de la aplicación.

No deberá contener las reglas internas de los módulos. Tampoco deberá convertirse en un lugar donde se acumulen funciones que no tengan una ubicación definida.

### 5.3. `src/modules/`

Contendrá los módulos funcionales de EnOrden. Cada módulo deberá ser autocontenido y seguir, cuando corresponda, la misma separación interna.

#### `ui/` — Interfaz

Contendrá pantallas, componentes visuales, controles, presentación de estados y adaptación de la interacción.

Puede:

- Mostrar información recibida desde la capa de aplicación.
- Recibir acciones del usuario.
- Solicitar la ejecución de casos de uso.
- Presentar errores, estados de carga y resultados.

No puede:

- Implementar reglas de negocio complejas.
- Acceder directamente a la base de datos o al almacenamiento del dispositivo.
- Comunicarse directamente con APIs o SDK de proveedores.
- Programar por su cuenta alarmas nativas o tareas de sincronización.
- Modificar datos internos de otro módulo.

#### `application/` — Casos de uso

Coordinará las acciones que el usuario puede realizar dentro del módulo.

Ejemplos:

- Crear una tarea.
- Completar una rutina.
- Registrar un evento.
- Guardar una nota.
- Consultar elementos disponibles.

Responsabilidades:

- Recibir solicitudes de la interfaz.
- Coordinar las reglas del dominio.
- Solicitar lectura o escritura mediante contratos de datos.
- Solicitar servicios compartidos cuando corresponda.
- Devolver resultados y errores comprensibles para la interfaz.

No deberá depender de componentes visuales ni de implementaciones concretas de almacenamiento, proveedores o sistemas operativos.

#### `domain/` — Dominio y lógica de negocio

Contendrá las reglas propias del módulo: modelos, estados, validaciones, políticas y decisiones funcionales.

Ejemplos ilustrativos:

- Determinar si una tarea puede marcarse como terminada.
- Aplicar las reglas que distinguen una tarea Familiar de una Personal.
- Determinar cuándo una rutina corresponde ejecutarse.
- Validar las condiciones de un evento.
- Aplicar las reglas de funcionamiento de una plantilla.

La lógica deberá expresarse de forma independiente de la interfaz y de la plataforma. Cuando una regla dependa de una fecha, hora u otro dato externo, deberá recibir ese dato mediante parámetros o contratos, en lugar de consultar directamente el reloj, navegador o sistema operativo desde el dominio.

#### `data/` — Acceso y persistencia de datos

Contendrá las implementaciones que permiten leer, guardar, actualizar y eliminar los datos del módulo.

Responsabilidades:

- Implementar los contratos de repositorio definidos por el módulo.
- Convertir los modelos internos a los formatos de almacenamiento necesarios y viceversa.
- Consultar almacenamiento local o remoto a través de los adaptadores correspondientes.
- Gestionar la persistencia específica del módulo.
- Evitar que los detalles de una base de datos o proveedor se filtren hacia el dominio.

La ubicación física de los datos y la tecnología utilizada deberán definirse en la arquitectura técnica de almacenamiento, no quedar fijadas por conveniencia dentro de cada módulo.

#### `contracts/` — Contratos públicos del módulo

Definirá las interfaces mediante las cuales otras partes autorizadas podrán solicitar capacidades del módulo o intercambiar información con él.

Solo se expondrá lo necesario para la comunicación externa. Los detalles internos permanecerán privados.

#### `tests/` — Pruebas del módulo

Contendrá pruebas de las reglas del dominio, casos de uso y comportamiento de los adaptadores del módulo, según las herramientas que se definan.

### 5.4. `src/shared/`

Contendrá capacidades transversales utilizadas por más de un módulo.

La carpeta `ui/` contendrá componentes visuales reutilizables y neutrales respecto de las reglas de negocio de cada módulo, por ejemplo botones, modales, selectores, tarjetas y controles comunes. Los componentes visuales que expresen reglas o comportamientos exclusivos de un módulo permanecerán dentro de la interfaz de ese módulo.

Responsabilidades:

- `ui/`: componentes visuales reutilizables y neutrales respecto de las reglas de negocio.
- `contracts/`: interfaces comunes y contratos de servicios.
- `services/`: coordinación de capacidades compartidas que no pertenecen a un módulo concreto.
- `security/`: servicios generales de seguridad y acceso, sin sustituir las reglas de autorización del servidor.
- `synchronization/`: coordinación general de operaciones pendientes, reintentos y sincronización entre dispositivos.
- `storage/`: contratos y coordinación de almacenamiento común.
- `notifications/`: solicitud y administración de notificaciones y alarmas a través de adaptadores.
- `files/`: operaciones generales sobre archivos y recursos.
- `connectivity/`: estado de conexión y eventos de conectividad.
- `location/`: acceso general a capacidades de ubicación.
- `utilities/`: utilidades verdaderamente transversales, sin reglas particulares de módulos.

Reglas:

1. Un servicio compartido no deberá incorporar reglas funcionales exclusivas de un módulo.
2. Un servicio compartido no deberá importar ni depender de la implementación interna de un módulo.
3. Los módulos utilizarán los contratos compartidos, no el código interno de los adaptadores.
4. Una capacidad no deberá incorporarse a `shared/` solo porque pueda reutilizarse hipotéticamente. Debe existir una responsabilidad transversal real.
5. La implementación concreta de una función de plataforma o proveedor no deberá confundirse con el contrato general del servicio.

### 5.5. `src/infrastructure/providers/`

Contendrá adaptadores de proveedores externos y servicios de terceros, separados de los adaptadores de plataforma.

Ejemplos de proveedores que podrían requerir adaptadores:

- Catálogos y servicios de contenido, como TMDB.
- Proveedores de mapas y datos geográficos.
- Servicios de backend, bases de datos o almacenamiento remoto.
- Servicios externos de autenticación, cuando se decida utilizarlos.
- Otros servicios externos que se incorporen en el futuro.

Reglas:

- Cada adaptador implementará contratos internos definidos por EnOrden.
- El código de los módulos no importará directamente SDK, clientes ni formatos específicos del proveedor.
- Las credenciales y secretos no se expondrán en el cliente.
- La sustitución de un proveedor deberá concentrarse en su adaptador, configuración y migraciones necesarias.
- Los adaptadores de proveedores no se confundirán con los adaptadores de Android, iOS, web o escritorio.
- La carpeta no obliga a utilizar ningún proveedor específico.

### 5.6. `src/platform/`

Contendrá las implementaciones específicas de cada entorno.

### 5.6. `src/styles/`

Contendrá estilos y recursos visuales globales realmente compartidos. Los estilos particulares de cada módulo deberán permanecer cerca de su interfaz cuando la herramienta elegida lo permita.

No deberá convertirse en un lugar para almacenar reglas funcionales ni estilos que alteren módulos fuera del alcance de un cambio autorizado.

### 5.7. `tests/`

Contendrá pruebas que necesiten verificar la integración entre varios módulos o el recorrido completo de la aplicación.

Las pruebas internas de cada módulo permanecerán en su propia carpeta `tests/`. Las pruebas de integración y de extremo a extremo se organizarán en la carpeta general.

La herramienta y estrategia definitiva de pruebas quedan pendientes de selección.

## 6. Inventario y responsabilidad de los módulos

El inventario oficial de módulos de EnOrden, según la definición de Vale, es el siguiente:

| Módulo | Estado declarado | Documentación identificada |
|---|---|---|
| Calendario | Existe | `CALENDARIO_SPEC.md` |
| Tareas | Existe | `TAREAS_SPEC.md` |
| Listas | Existe | `LISTAS_SPEC.md` |
| Rutinas | Existe | `RUTINAS_SPEC.md` |
| Finanzas | Módulo reconocido; creación e implementación pendientes | No se identificó `FINANZAS_SPEC.md` |
| Notas | Existe | `NOTAS_SPEC.md` |
| Entretención | Existe | `ENTRETENCION_SPEC.md` |
| Mapa | Existe según el inventario del producto; su implementación funcional debe revisarse y documentarse | No se identificó `MAPA_SPEC.md` |
| Chat | Existe | `CHAT_SPEC.md` |

**Plan de emergencia:** está en evaluación y todavía no se ha decidido si se creará. Por lo tanto, no forma parte del inventario confirmado ni de la estructura obligatoria de módulos. Si se aprueba su creación, se incorporará con la misma estructura interna uniforme.

En el repositorio también existen `COMPARTIDO_SPEC.md` y `CONFIGURACION_SPEC.md`. Su existencia documental no los convierte automáticamente en módulos independientes del inventario oficial. Las capacidades de Compartido y Configuración deberán ubicarse según sus responsabilidades y los límites que definan sus especificaciones, sin agregarlos como módulos autónomos ni eliminarlos por esta decisión.

Todos los módulos confirmados deberán seguir exactamente la misma estructura interna definida en la sección 5.3: `ui/`, `application/`, `domain/`, `data/`, `contracts/` y `tests/`. Las carpetas se conservarán aunque alguna capa todavía no tenga implementación.

La existencia de un módulo en el inventario no significa que todas sus funciones estén terminadas. La especificación particular de cada módulo seguirá determinando sus reglas, funciones y estado de desarrollo.

## 7. Reglas de comunicación y dependencias

### 7.1. Qué es un contrato y quién lo define

Un contrato es un acuerdo explícito que describe una capacidad que una parte del sistema ofrece o necesita. Define qué operación se puede solicitar, qué datos recibe, qué resultado devuelve y qué errores puede comunicar. En código suele representarse mediante una interfaz o abstracción, sin incluir la implementación técnica.

Ejemplo: Tareas necesita guardar y consultar tareas. Tareas define el contrato del repositorio que necesita, pero no decide si los datos se guardan en una base local, en un servidor o en ambos. Un adaptador de datos implementa ese contrato y se encarga de la tecnología concreta.

Reglas de propiedad:

1. El módulo consumidor define o declara el contrato de la capacidad que necesita, salvo que sea una capacidad verdaderamente transversal cuyo contrato pertenezca a `shared/contracts/`.
2. Los contratos públicos de un módulo proveedor describen las capacidades que ese módulo permite utilizar a otros módulos.
3. Las implementaciones concretas no se colocan en el dominio ni en los contratos.
4. Los adaptadores de datos implementan los contratos de repositorio que correspondan.
5. Los adaptadores de plataforma implementan los contratos de capacidades del sistema operativo o del entorno.
6. Los adaptadores de proveedores implementan los contratos que aíslan APIs y SDK externos.
7. La composición de la aplicación conecta los contratos con sus implementaciones concretas.

### 7.1.1. Ejemplo de funcionamiento

1. Tareas solicita guardar una tarea mediante el contrato de repositorio que necesita.
2. El contrato define la operación y su resultado, pero no conoce la base de datos.
3. Un adaptador de datos implementa ese contrato y decide cómo persistir la información.
4. La composición de la aplicación conecta Tareas con el adaptador elegido.
5. Si en el futuro cambia la tecnología de almacenamiento, se sustituye o adapta la implementación sin hacer que Tareas conozca los detalles nuevos.

La misma regla se aplica a servicios nativos y proveedores externos: el módulo solicita una capacidad mediante un contrato; el adaptador concreto ejecuta la operación en la plataforma o proveedor elegido.

### 7.1.2. Dirección general permitida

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

La representación es conceptual. Las capas internas conocen contratos y modelos, no las implementaciones concretas. Los adaptadores implementan esos contratos. La composición central es el lugar autorizado para conocer ambos lados y conectarlos.

### 7.2. Dependencias permitidas

| Origen | Puede depender de | No debe depender directamente de |
|---|---|---|
| UI de un módulo | Casos de uso y modelos de presentación | Base de datos, proveedor, APIs nativas o lógica interna de otro módulo |
| Aplicación de un módulo | Dominio, contratos propios y contratos compartidos | Componentes visuales, SDK de proveedor o APIs del sistema operativo |
| Dominio de un módulo | Modelos y reglas propias; abstracciones puras necesarias | UI, almacenamiento concreto, red, Capacitor, navegador o sistema operativo |
| Datos de un módulo | Contratos del módulo y adaptadores de infraestructura | UI y detalles internos de otros módulos |
| Servicio compartido | Contratos comunes y otros servicios compartidos mediante interfaces | Implementaciones internas de módulos |
| Adaptador de plataforma | Contratos que implementa y APIs de su plataforma | Reglas de negocio de módulos |
| Adaptador de proveedor | Contratos internos y SDK/API del proveedor | UI y reglas de negocio de los módulos |
| App / composición | Interfaces públicas de módulos y servicios; implementaciones para conectarlas | Reglas de negocio duplicadas |

### 7.3. Comunicación entre módulos

Un módulo no deberá importar archivos internos de otro módulo ni manipular directamente sus estados o almacenamiento.

Cuando un módulo necesite información o una acción de otro, deberá utilizar una vía explícita y documentada:

1. Un contrato público del módulo proveedor, si se trata de una capacidad que este ofrece.
2. Un caso de uso o servicio de aplicación expuesto mediante ese contrato.
3. Un mecanismo de eventos o notificaciones internas, si se necesita comunicar un hecho sin acoplar directamente a los participantes.

La elección del mecanismo concreto queda pendiente de evaluación técnica. No se establece todavía una biblioteca, bus de eventos ni protocolo específico.

Los contratos deberán definir, como mínimo, qué operación se solicita, qué información se intercambia, qué resultado se espera y qué errores pueden producirse.

### 7.4. Servicios compartidos y módulos

Los módulos podrán solicitar servicios compartidos a través de sus contratos. No deberán crear implementaciones paralelas de un mismo servicio común ni acceder directamente a sus detalles internos.

Un servicio compartido tampoco podrá imponer reglas funcionales particulares a todos los módulos. Por ejemplo, el servicio de notificaciones puede programar una alarma, pero la regla que determina cuándo una rutina necesita una alarma pertenece a Rutinas.

### 7.5. Proveedores externos

Toda integración con un proveedor deberá estar detrás de un adaptador y un contrato interno.

Los módulos no deberán importar directamente SDK, claves, formatos o clientes de proveedores. La sustitución de un proveedor deberá concentrarse en el adaptador, configuración y migraciones que correspondan, sin reconstruir los módulos consumidores.

Esta regla complementa y desarrolla el principio de independencia tecnológica de `ENORDEN_RULES.md`.

### 7.6. Prohibición de dependencias circulares

Quedan prohibidas las dependencias circulares entre módulos y entre capas.

Una dependencia circular ocurre cuando un módulo necesita directamente a otro y, a su vez, ese segundo módulo necesita directamente al primero, formando un ciclo. También se considera circular una cadena de dependencias que termina regresando al módulo de origen.

Esta prohibición **no significa que se prohíba la comunicación ni que se deban eliminar funcionalidades existentes**. Las operaciones que hoy conectan módulos deberán conservarse mediante contratos públicos, eventos internos o coordinación desde la capa de aplicación/composición, según corresponda.

Reglas:

- Un módulo no importará archivos internos, estados, repositorios ni componentes privados de otro módulo.
- La comunicación entre módulos utilizará únicamente contratos públicos documentados o mecanismos explícitos aprobados.
- Cuando una operación involucre varios módulos, la coordinación se realizará desde un caso de uso de aplicación o desde un orquestador de nivel aplicación, sin trasladar las reglas de negocio de un módulo al otro.
- Los módulos no deberán llamarse mutuamente de manera que creen ciclos.
- Los eventos internos podrán comunicar que ocurrió algo sin convertir al emisor y al receptor en dependencias directas.
- La composición de la aplicación podrá conocer varios módulos para conectarlos, pero no deberá duplicar sus reglas funcionales.

Antes de reorganizar una interacción existente entre módulos, se deberá identificar qué comportamiento produce y cómo se conservará bajo la nueva estructura. Si no existe una vía clara para mantenerlo sin ciclo, se detendrá esa parte y se definirá la solución antes de implementarla.

La migración deberá incluir una revisión de dependencias para verificar que el grafo resultante no contenga ciclos.

## 8. Responsabilidades sobre datos y sincronización

1. Cada módulo define sus modelos funcionales y qué información necesita conservar.
2. Cada módulo expone los contratos necesarios para consultar o modificar sus datos.
3. Los adaptadores de datos implementan la persistencia sin filtrar detalles técnicos al dominio.
4. El servicio compartido de sincronización coordina el transporte y procesamiento general de operaciones pendientes.
5. Cada módulo deberá aportar la información y reglas específicas que sean necesarias para sincronizar correctamente sus propios datos.
6. La sincronización no deberá asumir que todos los módulos tienen idénticas reglas de conflicto.
7. Las operaciones pendientes deberán poder recuperarse después de cerrar o reiniciar la aplicación, según los requisitos offline-first de `ARQUITECTURA_SPEC.md`.
8. El almacenamiento local, cifrado, colas, reintentos, identificadores, resolución de conflictos y backend requieren decisiones técnicas específicas antes de implementarse.

No se define en este documento una base de datos, motor de sincronización, protocolo remoto ni proveedor.

## 9. Manejo de funciones del dispositivo

### 9.1. Eventos internos y notificaciones del sistema

Se distinguirán dos conceptos:

- **Eventos internos de la aplicación:** comunican que ocurrió algo dentro de EnOrden para que otras partes de la aplicación puedan reaccionar. No implican necesariamente mostrar una alerta al usuario ni utilizar funciones del sistema operativo.
- **Notificaciones y alarmas del sistema:** son avisos visibles o programados mediante las capacidades del dispositivo o plataforma, por ejemplo una notificación local de Android o iOS.

Un evento interno podrá originar una notificación del sistema cuando las reglas del módulo y las preferencias/permisos del usuario lo determinen, pero ambos mecanismos no son equivalentes y deberán tener contratos y responsabilidades diferenciados.

Los módulos no deberán invocar directamente funciones del sistema operativo.

Ejemplo conceptual:

- Rutinas determina, mediante sus reglas, que corresponde programar una alarma.
- Rutinas solicita la operación a través del contrato de notificaciones.
- El servicio compartido coordina la solicitud.
- El adaptador activo de la plataforma realiza la operación mediante las capacidades disponibles.
- El resultado se devuelve mediante el contrato definido.

El mismo principio se aplicará a ubicación, archivos, biometría, widgets y otras integraciones futuras.

Las diferencias y limitaciones entre web, Android, iOS y escritorio deberán resolverse en sus adaptadores y documentarse. No se deberá prometer que todas las plataformas ofrecen capacidades idénticas.

## 10. Seguridad y límites de confianza

La seguridad local del dispositivo y la seguridad del servidor son capas distintas y complementarias:

- **Seguridad local:** protege los datos almacenados en el dispositivo, las claves locales, las sesiones y el acceso a las capacidades del equipo. Se implementará mediante los mecanismos de almacenamiento seguro y protección de claves que se seleccionen.
- **Seguridad del servidor:** protege los datos y operaciones remotas mediante autenticación, autorización, validación de permisos y controles del lado del servidor. Nunca se confiará exclusivamente en validaciones realizadas por la interfaz o por el dispositivo.

Una protección local, PIN o biometría no reemplaza la autorización del servidor. Del mismo modo, que los datos estén protegidos en el servidor no elimina la necesidad de proteger las copias locales.

- La interfaz no será considerada una frontera de seguridad.
- Las validaciones visuales deberán complementarse con validaciones de dominio y, cuando corresponda, validaciones en el servidor.
- La autorización para acceder o modificar datos remotos deberá verificarse en el servidor; no bastará con ocultar botones o controles.
- Las claves y credenciales de proveedores no deberán exponerse en el código público del navegador.
- El acceso a almacenamiento sensible deberá realizarse mediante los mecanismos aprobados de seguridad y persistencia.
- Los adaptadores deberán limitar y validar los datos que reciben de APIs, archivos, plataformas y proveedores.
- Los módulos no deberán poder acceder a información de otro módulo o usuario fuera de los permisos establecidos.
- Los detalles concretos de autenticación, autorización, cifrado y gestión de claves quedan sujetos a las decisiones de seguridad pendientes en `ARQUITECTURA_SPEC.md`.

## 11. Pruebas y criterios de aceptación de la estructura

La separación no se considerará lograda solo porque el código esté distribuido en varios archivos.

Se contemplarán, como mínimo, las siguientes categorías:

- **Pruebas unitarias:** verifican reglas de dominio y casos de uso de forma aislada.
- **Pruebas de contratos:** verifican que cada adaptador respete las entradas, salidas y errores establecidos por el contrato que implementa.
- **Pruebas de integración:** verifican que módulos, servicios y adaptadores funcionen correctamente al conectarse.
- **Pruebas de extremo a extremo:** verifican recorridos relevantes desde la interfaz hasta el resultado observable.

Deberá poder verificarse que:

1. Las reglas de negocio principales pueden probarse sin renderizar pantallas.
2. Los casos de uso pueden probarse sin depender de una base de datos real o un sistema operativo específico.
3. Los módulos no importan archivos internos de otros módulos.
4. Los módulos no importan directamente Capacitor, plugins, SDK de proveedores ni APIs nativas.
5. Los adaptadores pueden sustituirse por implementaciones de prueba sin reescribir el dominio.
6. Los servicios compartidos no contienen reglas funcionales exclusivas de un módulo.
7. Las operaciones de datos pasan por los contratos definidos.
8. Los cambios de un módulo no alteran otros módulos fuera de las interfaces documentadas.
9. La aplicación web conserva su comportamiento durante la transición.
10. Las pruebas y verificaciones realizadas quedan registradas, distinguiendo pruebas automáticas, revisión manual y pruebas en dispositivos reales.
11. Las pruebas de contratos detectan implementaciones que no respetan sus contratos.
12. Las pruebas de integración cubren las comunicaciones entre módulos y los servicios compartidos.
13. Las pruebas de migración verifican que los datos preexistentes sigan disponibles y mantengan su significado.

Las herramientas, cobertura mínima y automatización de estas pruebas se definirán posteriormente.

## 12. Estrategia de transición desde la estructura actual

La aplicación actual concentra gran parte de su implementación en `index.html`. La transición deberá ser gradual, verificable y reversible en la medida de lo posible.

Orden de trabajo propuesto:

1. Confirmar y aprobar esta arquitectura técnica.
2. Definir las decisiones pendientes que condicionan la estructura de construcción y ejecución.
3. Preparar la estructura mínima del proyecto y el punto de entrada, conservando la versión web.
4. Identificar y extraer un módulo por vez, respetando su SPEC y su comportamiento vigente.
5. Separar la interfaz, los casos de uso, el dominio y el acceso a datos dentro del módulo trabajado.
6. Introducir contratos compartidos solo cuando exista una necesidad transversal concreta.
7. Sustituir gradualmente accesos directos a almacenamiento, navegador o proveedores por contratos y adaptadores.
8. Incorporar pruebas para cada módulo extraído y pruebas de integración.
9. Verificar la aplicación y su Deploy Preview después de cada etapa.
10. Continuar con el siguiente módulo únicamente cuando el anterior haya superado las verificaciones acordadas.

Reglas de transición:

- No reescribir toda la aplicación de una sola vez.
- No cambiar el diseño o comportamiento funcional como efecto colateral de la reorganización.
- No modificar módulos ajenos al alcance de cada etapa.
- No eliminar el funcionamiento web existente.
- No perder datos, configuraciones, preferencias, archivos ni información de usuarios durante la migración.
- Antes de cambiar el formato o ubicación de datos, definir y probar una estrategia de migración y recuperación.
- Comprobar que las interacciones entre módulos continúen funcionando después de eliminar dependencias circulares.
- No introducir Capacitor ni dependencias móviles como parte automática de esta etapa.
- No declarar migrado un módulo si solo se movieron sus archivos y las dependencias siguen acopladas.
- Si una separación exige cambiar una regla funcional, detener esa parte y solicitar definición.
- Mantener cambios pequeños, revisables y con posibilidad de identificar qué módulo o capa originó un problema.

## 13. Decisiones técnicas pendientes

Este documento define responsabilidades y límites, pero no selecciona herramientas concretas. Antes de iniciar la reorganización del código deberán investigarse y decidirse, según corresponda:

1. Lenguaje y sistema de módulos del código fuente.
2. Framework o estrategia de interfaz, si se considera necesario.
3. Herramienta de construcción y empaquetado.
4. Gestor de paquetes y política de dependencias.
5. Estrategia de estilos y recursos.
6. Herramienta de pruebas unitarias, integración y extremo a extremo.
7. Mecanismo de inyección y composición de dependencias.
8. Convenciones para contratos, errores y eventos entre módulos.
9. Tecnología de almacenamiento local y remoto.
10. Estrategia de autenticación, autorización y seguridad.
11. Motor y protocolo de sincronización.
12. Adaptadores de navegador, Capacitor y futuras plataformas nativas.
13. Gestión de configuración por entorno y protección de secretos.
14. Organización definitiva de recursos estáticos y documentación.

La elección deberá respetar los principios de independencia tecnológica y sustituibilidad de proveedores establecidos en `ENORDEN_RULES.md`.

## 14. Estado del documento

**Estado:** arquitectura técnica objetivo revisada y decisiones estructurales incorporadas.

Decisiones acordadas:

- Todos los módulos confirmados tendrán exactamente la misma estructura interna: `ui/`, `application/`, `domain/`, `data/`, `contracts/` y `tests/`.
- Los contratos separarán las necesidades de los módulos de las implementaciones técnicas concretas.
- Los adaptadores de plataforma estarán separados de los adaptadores de proveedores externos.
- Las dependencias circulares quedan prohibidas. La comunicación funcional entre módulos deberá conservarse mediante contratos, eventos internos o coordinación de aplicación, sin acceso a implementaciones internas.
- Existirá una carpeta de componentes visuales compartidos en `src/shared/ui/`.
- La migración de recursos deberá conservar los archivos útiles y sus licencias; la revisión actual identificó la fuente Caveat y su licencia como los únicos archivos de `assets/`.
- Se diferenciarán eventos internos de notificaciones del sistema.
- Se mantendrán separadas la seguridad local y la seguridad del servidor.
- Se incorporarán pruebas unitarias, de contratos, integración y extremo a extremo.
- La migración deberá preservar las funcionalidades, interacciones y datos existentes.

Pendientes técnicos:

- Las herramientas y decisiones enumeradas en la sección 13 permanecen pendientes.
- La creación e implementación del módulo Finanzas permanece pendiente.
- La especificación y el alcance funcional del módulo Mapa deberán completarse.
- La creación del Plan de emergencia sigue en evaluación.
- La ubicación definitiva de las capacidades descritas en `COMPARTIDO_SPEC.md` y `CONFIGURACION_SPEC.md` deberá respetar el inventario oficial y sus responsabilidades.

La estructura descrita es el objetivo aprobado, no el estado actual del repositorio. Este documento no autoriza por sí solo cambios de código, instalación de dependencias, incorporación de Capacitor, cambios de plataforma, modificaciones de módulos ni publicación en `main`.

Cualquier implementación deberá realizarse en `EnOrden-Desarrollo`, siguiendo `ENORDEN_RULES.md` y el alcance expresamente aprobado.

**Estado:** propuesta de arquitectura técnica para revisión y aprobación.

- La estructura descrita es el objetivo propuesto, no el estado actual del repositorio.
- Las responsabilidades y reglas de dependencia quedan sujetas a revisión de Vale antes de iniciar la reorganización.
- Las herramientas y decisiones enumeradas en la sección 13 permanecen pendientes.
- Este documento no autoriza por sí solo cambios de código, instalación de dependencias, incorporación de Capacitor, cambios de plataforma, modificaciones de módulos ni publicación en `main`.
- Cualquier implementación deberá realizarse en `EnOrden-Desarrollo`, siguiendo `ENORDEN_RULES.md` y el alcance expresamente aprobado.
