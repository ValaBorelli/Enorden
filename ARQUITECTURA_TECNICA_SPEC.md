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
│   │   ├── tareas/
│   │   │   ├── ui/
│   │   │   ├── application/
│   │   │   ├── domain/
│   │   │   ├── data/
│   │   │   ├── contracts/
│   │   │   └── tests/
│   │   │
│   │   ├── rutinas/
│   │   ├── calendario/
│   │   ├── mapas/
│   │   ├── plan-emergencia/
│   │   ├── notas/
│   │   ├── listas/
│   │   ├── chat/
│   │   ├── compartido/
│   │   ├── entretencion/
│   │   └── configuracion/
│   │
│   ├── shared/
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

La presencia de una carpeta en esta propuesta no significa que la funcionalidad correspondiente ya esté implementada. Por ejemplo, que exista una carpeta `mapas/` en el diseño objetivo no significa que el módulo Mapas esté desarrollado.

## 5. Responsabilidades de las carpetas principales

### 5.1. `public/assets/`

Contendrá recursos estáticos que la aplicación necesite cargar: fuentes, imágenes, iconos y emojis.

Reglas:

- No deberá contener lógica de negocio.
- Los recursos deberán conservar sus licencias, atribuciones y procedencia documentadas cuando corresponda.
- Su ubicación final deberá ser compatible con la aplicación web y con el empaquetado móvil y de escritorio.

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

Su objetivo es evitar que cada módulo implemente por separado mecanismos comunes, sin convertir esta carpeta en un depósito de funciones sin dueño.

Responsabilidades previstas:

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

### 5.5. `src/platform/`

Contendrá las implementaciones específicas de cada entorno.

- `web/`: adaptadores para APIs del navegador y capacidades disponibles en la versión web.
- `android/`: adaptadores para funciones específicas de Android.
- `ios/`: adaptadores para funciones específicas de iOS.
- `desktop/`: adaptadores para una futura aplicación instalable de escritorio.

Estas carpetas implementarán contratos definidos por EnOrden. No contendrán reglas de negocio de los módulos.

Capacitor, si se utiliza, será una posible tecnología de implementación dentro de la plataforma correspondiente; no será una dependencia que los módulos deban importar directamente.

No se obliga a implementar las cuatro plataformas desde el inicio. Se incorporarán cuando exista una necesidad y una decisión técnica aprobada.

### 5.6. `src/styles/`

Contendrá estilos y recursos visuales globales realmente compartidos. Los estilos particulares de cada módulo deberán permanecer cerca de su interfaz cuando la herramienta elegida lo permita.

No deberá convertirse en un lugar para almacenar reglas funcionales ni estilos que alteren módulos fuera del alcance de un cambio autorizado.

### 5.7. `tests/`

Contendrá pruebas que necesiten verificar la integración entre varios módulos o el recorrido completo de la aplicación.

Las pruebas internas de cada módulo permanecerán en su propia carpeta `tests/`. Las pruebas de integración y de extremo a extremo se organizarán en la carpeta general.

La herramienta y estrategia definitiva de pruebas quedan pendientes de selección.

## 6. Responsabilidad de cada módulo

Los módulos existentes deberán migrar progresivamente a la estructura interna definida en la sección 5.3, de acuerdo con su alcance y sus especificaciones.

Inventario documental identificado en el repositorio al redactar este documento:

- Tareas — `TAREAS_SPEC.md`.
- Rutinas — `RUTINAS_SPEC.md`.
- Calendario — `CALENDARIO_SPEC.md`.
- Notas — `NOTAS_SPEC.md`.
- Listas — `LISTAS_SPEC.md`.
- Chat — `CHAT_SPEC.md`.
- Compartido — `COMPARTIDO_SPEC.md`.
- Entretención — `ENTRETENCION_SPEC.md`.
- Configuración — `CONFIGURACION_SPEC.md`.

Mapas y Plan de emergencia aparecen en la arquitectura general como capacidades previstas, pero no se identificó un SPEC independiente para cada uno en el inventario revisado. Su incorporación a la estructura de código deberá coordinarse con la definición de sus especificaciones.

Este inventario no altera el alcance ni el estado funcional de ningún módulo. La especificación particular de cada uno seguirá determinando sus reglas y funciones.

## 7. Reglas de comunicación y dependencias

### 7.1. Dirección general permitida

La dirección de dependencias deberá seguir este principio:

```text
INTERFAZ (UI)
     ↓
APLICACIÓN (casos de uso)
     ↓
DOMINIO (reglas de EnOrden)

APLICACIÓN ─────→ CONTRATOS
                       ↑
             DATOS / ADAPTADORES
                       ↑
            PLATAFORMA / PROVEEDORES

APP (composición)
  conecta módulos, contratos
  e implementaciones concretas
```

La representación es conceptual: los adaptadores implementan contratos que las capas internas conocen, pero las capas internas no importan las implementaciones concretas.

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

**Estado:** propuesta de arquitectura técnica para revisión y aprobación.

- La estructura descrita es el objetivo propuesto, no el estado actual del repositorio.
- Las responsabilidades y reglas de dependencia quedan sujetas a revisión de Vale antes de iniciar la reorganización.
- Las herramientas y decisiones enumeradas en la sección 13 permanecen pendientes.
- Este documento no autoriza por sí solo cambios de código, instalación de dependencias, incorporación de Capacitor, cambios de plataforma, modificaciones de módulos ni publicación en `main`.
- Cualquier implementación deberá realizarse en `EnOrden-Desarrollo`, siguiendo `ENORDEN_RULES.md` y el alcance expresamente aprobado.
