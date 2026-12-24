Plan de migración — EnOrden

## Documentos rectores y orden de lectura

Antes de iniciar una etapa o continuar el trabajo en un chat nuevo, consultar en este orden:

1. `ENORDEN_RULES.md`: reglas generales, límites y autorizaciones del proyecto.
2. `ARQUITECTURA_SPEC.md`: arquitectura objetivo, capas, contratos, dependencias, plataformas y requisitos transversales.
3. `PLAN_DE_MIGRACION.md`: método, secuencia, alcance y reglas de ejecución de la migración.
4. `INVENTARIO_PARA_MIGRACION.md`: elementos existentes que deben conservarse y verificarse.
5. `MIGRACION_CHECKLIST.md`: estado real, entradas, salidas, decisiones, pruebas y pendientes.
6. El SPEC funcional del módulo o área involucrada y cualquier documento de continuidad indicado por la Bitácora.

Cada documento tiene una responsabilidad propia. El Plan define cómo se ejecuta la migración; la Arquitectura define el destino técnico. No se deben copiar aquí sus reglas detalladas ni mantener versiones paralelas de ellas.

1. ¿Qué es EnOrden?

EnOrden es una aplicación de organización personal y del hogar.

Reúne herramientas para administrar actividades, tareas, rutinas, información, entretenimiento y otros aspectos de la vida cotidiana.

Contempla información personal y espacios compartidos entre integrantes de un hogar. También permite crear proyectos compartidos con otros usuarios de EnOrden que no necesariamente pertenecen al mismo hogar.

La aplicación debe conservar su identidad, funcionalidades y comportamientos durante la migración.

2. Objetivo y alcance de la migración

Transformar progresivamente la aplicación existente en una arquitectura modular, organizada e independiente de su implementación original.

El resultado debe ser una sola aplicación completa y funcional. La nueva arquitectura será la implementación principal al finalizar la migración; no se mantendrá el HTML original como una segunda aplicación paralela.

No se busca crear una aplicación nueva ni realizar una reescritura total. Se busca trasladar y reorganizar lo que ya existe, conservando sus funcionalidades y comportamientos. La aplicación web debe continuar funcionando durante el proceso.

Se debe migrar todo lo que actualmente exista, incluyendo funcionalidades completas o parciales, prototipos, reglas, estados, persistencia, conexiones, preferencias, configuraciones y recursos.

El detalle de los elementos que deben conservarse y migrarse está definido en "INVENTARIO\_PARA\_MIGRACION.md". Este Plan no reemplaza ni duplica ese inventario.

No se deben eliminar prototipos ni funcionalidades incompletas por el solo hecho de que todavía no estén terminadas. Tampoco se deben incorporar funcionalidades nuevas durante una migración; las mejoras o ampliaciones requieren autorización independiente.

La arquitectura debe quedar preparada para una futura integración con Capacitor y la evolución de EnOrden hacia dispositivos móviles, tablets, escritorio y web.

3. Arquitectura y organización técnica

La migración utiliza la base tecnológica aprobada:

- HTML y CSS.
- JavaScript modular.
- Vite y npm.
- Sin framework de interfaz.

Los módulos oficiales aplicarán las seis capas definidas en `ARQUITECTURA_SPEC.md`: `ui/`, `application/`, `domain/`, `data/`, `contracts/` y `tests/`.

La estructura objetivo completa, las responsabilidades de cada capa, los límites entre módulos, los contratos, la composición, los servicios compartidos, los adaptadores y los requisitos multiplataforma/offline-first se definen en `ARQUITECTURA_SPEC.md`. Este Plan no duplica esas reglas.

3.1. Independencia de la aplicación original

La implementación actual permanece como punto de partida y debe seguir funcionando durante la transición. Su reorganización será progresiva; no se hará una reescritura total ni se mantendrá el HTML original como una aplicación paralela al finalizar.

La estrategia arquitectónica para extraer responsabilidades y conservar la compatibilidad está definida en la sección 12 de `ARQUITECTURA_SPEC.md`. No se eliminará código original hasta comprobar que el reemplazo conserva sus funciones, datos, conexiones y comportamientos.

4. Organización funcional y componentes compartidos

La aplicación debe conservar una separación clara entre los módulos funcionales y los sistemas generales que prestan servicios a distintas partes de ella.

Notificaciones y Configuración son sistemas relacionados con la aplicación general, no módulos funcionales independientes.

Los elementos utilizados por más de un área deben identificarse y organizarse como componentes o servicios compartidos cuando corresponda.

Se debe evitar duplicar componentes que cumplen una misma función. Sin embargo, las implementaciones específicas de cada módulo pueden mantenerse separadas cuando sus responsabilidades o comportamientos sean distintos.

Consideraciones sobre los límites entre áreas:

- Compartidos pertenece a Tareas; no es un módulo independiente.
- El chat de proyectos Compartidos es distinto del módulo Chat.
- Notas no debe crear chats.

Los módulos que ya cuentan con una implementación migrada no deben rehacerse desde cero. Se debe completar su independencia de la implementación original, conservando lo que ya funciona.

5. Dependencias y método de trabajo

El orden de migración debe considerar las dependencias reales entre módulos, servicios y componentes compartidos.

La regla principal es:

Migrar cada elemento con las dependencias necesarias para que pueda funcionar correctamente e independientemente.

Para cada proceso se debe:

1. Identificar las dependencias del elemento que se va a migrar.
2. Revisar si esas dependencias ya están migradas y son autónomas.
3. Determinar qué elementos todavía dependen de la implementación original.
4. Migrar o extraer los componentes compartidos necesarios.
5. Integrar el elemento con la arquitectura existente.
6. Verificar su funcionamiento y conexiones.
7. Registrar la entrada y salida del proceso en la bitácora.

No se debe posponer toda la infraestructura compartida hasta terminar los módulos. Tampoco se debe adelantar trabajo de otras áreas si no es necesario para el alcance aprobado.

La secuencia concreta se definirá progresivamente considerando las dependencias y el estado real de la migración.

5.1. Reglas permanentes

1. Conservar las funcionalidades, datos, configuraciones y comportamientos existentes.

2. No realizar reescrituras totales ni cambios de alcance no autorizados.

3. Mantener la aplicación web operativa.

4. Respetar las especificaciones funcionales y técnicas vigentes.

5. No modificar otros módulos fuera del alcance aprobado.

6. No inventar funcionalidades ni declarar implementaciones inexistentes.

7. Mantener separadas las responsabilidades de los módulos y evitar duplicaciones innecesarias.

8. No eliminar código original sin verificar su reemplazo.

9. Preservar la compatibilidad de datos, formatos, claves, permisos y preferencias.

10. Verificar las conexiones entre módulos después de cada integración.

11. No declarar pruebas ejecutadas si no se realizaron.

12. Registrar problemas, riesgos y pendientes. Ningún proceso debe cerrarse sin verificar sus resultados y documentar su salida.

13. Reglas de trabajo con GitHub y Codespaces

El repositorio oficial es "ValaBorelli/Enorden".

La única rama autorizada para trabajar en la migración es "EnOrden-Desarrollo".

Todas las modificaciones de código y documentación, así como los commits, deben realizarse exclusivamente desde el terminal del Codespace existente utilizando Git.

No se permite modificar el repositorio mediante API de contenidos de GitHub, edición directa desde su página web ni otros entornos de desarrollo.

Si no se dispone de acceso al Codespace existente, se debe detener el proceso y comunicarlo.

No se deben crear nuevos Codespaces ni modificar presupuestos, máquinas o configuraciones de facturación.

6.1. Protección de main

La rama "main" no debe modificarse, sincronizarse, publicarse ni recibir merges sin autorización explícita de Vale para cada acción.

La autorización para una acción no implica autorización para otras.

Después de una publicación en "main" expresamente aprobada, se debe verificar que "main" y "EnOrden-Desarrollo" queden sincronizadas.

No realizar operaciones de reset, force push ni acciones destructivas sin autorización específica.

6.2. Protocolo durante una sesión de Codespaces

Antes de realizar modificaciones se debe verificar el repositorio, la rama activa, el estado del árbol de trabajo y el SHA actual.

Durante una sesión activa:

- Enviar un comando por mensaje y esperar su resultado antes de continuar.
- Mantener las instrucciones breves y claras.
- Evitar operaciones innecesarias y revisiones repetitivas de recursos ya conocidos.
- No instalar dependencias ni herramientas sin autorización.

Vale ejecuta los comandos en el Codespace y devuelve sus resultados. Si es necesario detener la ejecución para conversar, investigar o tomar decisiones, se debe indicarlo expresamente.

7. Bitácora y continuidad de la migración

La bitácora es el registro del estado real de la migración. Debe conservar la historia de los procesos, decisiones, avances, incidentes, pruebas, verificaciones y pendientes.

Cada proceso debe contar con una entrada y una salida documentadas.

La entrada establece:

- Identificador del proceso.
- Objetivo y alcance autorizado.
- Estado inicial.
- Dependencias.
- Riesgos conocidos.

La salida registra:

- Resultado.
- Archivos afectados y cambios realizados.
- Pruebas ejecutadas y sus resultados.
- SHA final.
- Problemas, riesgos y pendientes.
- Próximo paso sugerido.

Un proceso puede quedar completado, parcial, bloqueado o pendiente de validación. No se debe declarar completado si faltan verificaciones o documentación necesarias.

7.1. Inicio de un nuevo chat de migración

Todo chat nuevo que participe en la migración debe revisar los documentos en este orden:

1. Plan de migración: conocer el objetivo, la arquitectura y las reglas permanentes.
2. Inventario para migración: identificar el conjunto de elementos existentes y revisar cuáles corresponden a la etapa asignada.
3. Bitácora: conocer el estado real, los procesos anteriores y el trabajo pendiente.
4. Especificaciones relacionadas: consultar los documentos funcionales y técnicos correspondientes al trabajo asignado.

Antes de comenzar, debe identificar qué se ha realizado, qué está formalmente cerrado y qué continúa pendiente, además de reconocer las decisiones, dependencias, problemas y restricciones que afectan el trabajo.

El chat no debe decidir unilateralmente qué etapa ejecutar ni ampliar el alcance autorizado. Debe esperar las instrucciones específicas de Vale antes de comenzar.

Si encuentra contradicciones o información insuficiente que pueda afectar el trabajo, debe comunicarlo antes de avanzar.

Este Plan entrega el contexto general y las reglas permanentes. El Inventario identifica qué elementos deben revisarse durante la migración. La Bitácora entrega el historial y el estado actual. Las especificaciones detallan el funcionamiento esperado de cada área. Las instrucciones de Vale establecen el trabajo concreto que debe realizarse.

8. Autoridad y vigencia del plan

Este documento establece la organización general y las reglas permanentes de la migración.

Las especificaciones funcionales y técnicas vigentes son la referencia para los detalles de cada módulo. El Inventario es la referencia del conjunto de elementos que deben revisarse. La Bitácora es la referencia para el avance real. Las instrucciones específicas de Vale determinan el alcance de cada trabajo.

Cualquier modificación de la organización general debe ser revisada y aprobada por Vale antes de aplicarse.

Este Plan no autoriza por sí mismo modificaciones del repositorio, publicaciones en "main" ni cambios de alcance.

***

Principio general: EnOrden debe conservar todo lo que existe, reorganizarse progresivamente en una arquitectura modular y terminar como una única aplicación completa, independiente de su implementación original y preparada para su evolución futura.
