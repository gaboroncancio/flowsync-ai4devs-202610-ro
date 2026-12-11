# Prompts

Aquí van **todos los prompts que lanzaste** para hacer el ejercicio, en el orden en que los
lanzaste, con el modelo y la herramienta de cada uno.

Esto no es papeleo. Lo que se revisa es **cómo pediste las cosas**, no solo lo que salió: un
resultado flojo con un prompt bueno y un resultado flojo con un prompt vago necesitan feedback
distinto, y sin este archivo no se distinguen.

## Cómo rellenarlo

- Un apartado `## Prompt N` por cada prompt.
- **Pega el prompt tal cual lo lanzaste**, dentro del bloque de código, aunque ocupe diez líneas
  y aunque tenga faltas. No lo reescribas para que quede bien: el que arreglaste mentalmente
  después no es el que lanzaste.
- Incluye también los que **no funcionaron**. Suelen ser los más útiles de leer.
- `Modelo` y `Herramienta` en todos. Si cambiaste de una a otra a mitad, se nota aquí.

Borra el ejemplo de abajo cuando escribas el primero.

---

## Prompt 1

**Modelo:** Opus 5.5 medium
**Herramienta:** Claude Code (terminal)

````
Explora el repositorio y dime, en un resumen de 3 a 5 líneas, qué capacidades ya están construidas y cómo es el modelo de datos actual. No propongas nada nuevo todavía.
````

**Qué salió:** funcionó a la primera. Resumen del terreno: ya existe la autenticación (registro, login, perfil, cierre de sesión), un frontend con tres pantallas y dos tablas de datos (usuarios y tokens). No existe nada del producto: ni equipos, ni proyectos, ni tareas, ni tests.

## Prompt 2

**Modelo:** Opus 5.5 medium
**Herramienta:** Claude Code (terminal)

````
Crea el archivo docs/prd/alcance-mvp-jm.md (y la carpeta si no existe) y escribe en él, como primera sección con el título "## 1. El terreno que ya existe", el resumen que acabas de darme, tal cual. No añadas nada más ni toques otros archivos.
````

**Qué salió:** creó el archivo docs/prd/alcance-mvp-jm.md con la sección 1.

## Prompt 3

**Modelo:** Opus 5.5 medium
**Herramienta:** Claude Code (terminal)

````
Quiero que FlowSync sea una herramienta para que los equipos remotos sepan en qué está trabajando cada uno sin tener que hacer reuniones de sincronización. Algo tipo tareas compartidas pero más en tiempo real y menos rollo que Jira.

Antes de proponer nada, hazme las cinco preguntas que más reducirían la incertidumbre sobre el problema, los usuarios y el alcance. Una sola ronda. No bajes al modelo de datos ni a los endpoints.
````

**Qué salió:** hizo cinco preguntas en una sola ronda, sin bajar al modelo de datos ni a los endpoints.

## Prompt 4

**Modelo:** Opus 5.5 medium
**Herramienta:** Claude Code (terminal)

````
Estas son las respuestas decididas del producto. Cubren tus cinco preguntas aunque estén formuladas distinto. No inventes nada fuera de esto: si algo no está cubierto, decide tú y márcalo como supuesto, y al final lista los supuestos que declaraste. No propongas todavía el alcance.

- Qué duele hoy: la daily de sincronización y el "¿en qué estás?" constante por Slack/chat. Nadie ve el estado del equipo sin interrumpir a alguien.
- Quién cobra el valor: los pares, no un lead. No hay reporte hacia arriba y a un manager le daría igual. Duele a los dos devs que descubren tarde que iban a lo mismo, y al que interrumpe a otro para preguntar.
- Episodio concreto: dos personas del equipo tocaron el mismo módulo la misma semana porque una empezó sin que la otra lo supiera. Dos días perdidos.
- Qué reunión desaparece (respuesta honesta, no la vendas de más): la daily NO desaparece entera. Desaparece la ronda de "¿en qué estás?", que hoy se come la mitad de los 15 minutos. La parte de bloqueos sigue, y este MVP no la resuelve.
- Usuarios / equipo: equipos remotos pequeños, 3–10 personas. Roles planos: en el MVP todos ven y editan lo mismo, sin jerarquía de permisos.
- Primer usuario concreto: equipo de 6 personas de producto SaaS, en 3 husos horarios, que hoy usa un gestor de tareas pesado y una daily de 15 minutos por videollamada. Es un CASO DE ESTUDIO, no un cliente real.
- Fronteras: un espacio único compartido, sin entidad "equipo". Varios equipos separados, o gente en más de uno, queda FUERA del MVP: se anota como supuesto en el PRD, no se construye.
- "Tiempo real" = ver los cambios de estado de las tareas sin refrescar ni preguntar. NO es chat, NO es videollamada, NO es colaboración simultánea sobre el mismo documento.
- Es frescura, no presencia: el estado es de la TAREA, no de la persona. Nada de "quién está conectado ahora" ni indicadores de actividad; eso es vigilancia y lo rechazamos a propósito.
- Forma de la señal: resumen que espera, no aviso que interrumpe. El caso es "llego por la mañana o vuelvo de una reunión y veo qué se ha movido". Sin notificaciones push.
- Qué decisión cambia: no empezar algo que otra persona ya está tocando, y elegir lo siguiente sabiendo qué está libre. Si la única respuesta fuera "sentirse informado", el tiempo real no valdría lo que cuesta.
- De dónde sale el estado: lo teclea la persona que hace la tarea, en segundos. Derivarlo de señales externas (Git/PRs, CI, calendario) está FUERA del MVP: es otro producto, con integraciones y OAuth de terceros.
- Por qué se sostiene: no porque sea más agradable, sino porque son dos clics sobre una lista ya abierta, sin campos obligatorios, sin decidir sprint ni estimación. Y quien lo escribe cobra en el momento: esa misma lista es su cola de trabajo, la mira para decidir qué coge, y de paso deja de recibir interrupciones preguntándole cómo va. Si el beneficio fuera solo para los demás, no lo escribiría.
- Si la información se queda vieja: el producto pierde el sentido, y lo asumo. Es el riesgo #1 a validar, no un detalle. La mitigación es que actualizar cueste dos clics, no obligar a nadie.
- Es donde se hace el trabajo, no donde se cuenta: sustituye al gestor de tareas, no convive con él. FlowSync crea las tareas, no lee las de otro sitio. Convivir exigiría doble actualización, que es como muere esta categoría.
- Renuncia explícita a sprints, estimaciones, épicas, backlog priorizado e informes. Un equipo que necesite eso no es nuestro usuario.
- "Menos rollo que Jira" = crear una tarea y cambiarle el estado en segundos, sin flujos de configuración ni campos obligatorios. Lo mínimo para saber quién está en qué.
- Qué necesita una tarea en el MVP: título, responsable, estado y fecha de vencimiento. La fecha, para ver de un vistazo qué se ha pasado de plazo.
- Cómo se consume la lista: filtrando por estado, para centrarse en lo pendiente.
- Éxito para el usuario: dejar de hacer la ronda de "¿en qué estás?" de la daily porque el estado del equipo se ve de un vistazo.
- Criterio a una semana de uso real: que el equipo cancele esa ronda y nadie pida que vuelva. Si la siguen haciendo igual, no funcionó.
- Cuánto construir: una vertical fina y usable de punta a punta, no el andamiaje amplio de un producto. Prefiero una capability terminada a tres a medias.

Y lo que ya está decidido que queda fuera del MVP, por si empujas funcionalidades:
- Fuera del MVP: notificaciones push, integración con Slack, roles/permisos avanzados, analítica/reporting, comentarios en tareas.
````

**Qué salió:** respondió con el resumen del interrogatorio y los supuestos S1 a S8.

## Prompt 5

**Modelo:** Opus 5.5 medium
**Herramienta:** Claude Code (terminal)

````
Añade al final de docs/prd/alcance-mvp-jm.md una sección con el título "## 2. El interrogatorio y los supuestos". Escribe primero un resumen de las respuestas decididas en un máximo de 8 líneas, y después la lista completa de supuestos [S1] a [S8], tal cual la declaraste. No cambies la sección 1 ni toques otros archivos. No propongas todavía el alcance.
````

**Qué salió:** añadió la sección 2 al archivo sin tocar la sección 1.

## Prompt 6

**Modelo:** Opus 5.5 medium
**Herramienta:** Claude Code (terminal)

````
Ahora sí: propón el alcance del MVP de FlowSync en cinco bloques: problema, usuarios, propuesta de valor, alcance y NO-alcance. Sé agresivo recortando y justifica cada exclusión del NO-alcance con el porqué. En el bloque de alcance, lista las cosas que entran como una lista NUMERADA, una por línea, para que se puedan contar. Sin tablas de datos, sin endpoints, sin arquitectura. No lo guardes en ningún archivo todavía: respóndeme aquí.
````

**Qué salió:** propuso 10 cosas dentro del alcance y 16 exclusiones con su porqué, sin guardarlo en el archivo.

## Prompt 7

**Modelo:** Opus 5.5 medium
**Herramienta:** Claude Code (terminal)

````
Añade al final de docs/prd/alcance-mvp-jm.md una sección con el título "## 3. El alcance en cinco bloques", con estos cinco bloques en este orden: problema, usuarios, propuesta de valor, alcance y NO-alcance. Usa el problema, los usuarios y la propuesta de valor que propusiste antes, sin cambiarlos.

El bloque de alcance es una lista numerada con SOLO estas 9 cosas, con esta redacción:
1. Crear una tarea; solo el título es obligatorio.
2. Una lista única de tareas.
3. Mostrar título, responsable (o "libre"), estado, fecha y última modificación.
4. Cambiar el estado en dos clics o menos.
5. Asignarse una tarea libre o cambiar su responsable.
6. Editar el título de una tarea por si hay un error; la fecha no se edita.
7. Filtrar por estado.
8. Reflejar los cambios de otras personas sin recargar.
9. Entrar con la cuenta existente; cualquier usuario ve y edita el espacio compartido.

El bloque de NO-alcance tiene estas 18 exclusiones, cada una con su porqué en una frase. Los porqués de las 16 de tu propuesta anterior déjalos como los justificaste. Para las dos primeras escribe el porqué con estas ideas: (a) resaltar tareas vencidas no ayuda a validar que el estado se mantiene al día, la fecha ya se ve; (b) editar la fecha después de crear la tarea no ayuda a validarlo, la fecha solo informa.
1. Resaltar tareas vencidas.
2. Editar la fecha de vencimiento después de crear la tarea.
3. Borrar o archivar tareas.
4. Descripción, etiquetas, prioridad y adjuntos.
5. Más filtros y búsqueda.
6. "Qué cambió desde tu última visita" e historial de cambios.
7. Presencia (quién está conectado).
8. Notificaciones push, correos e integración con Slack.
9. Derivar el estado desde Git, CI o el calendario.
10. Importar o sincronizar con otras herramientas.
11. Varios equipos e invitaciones.
12. Roles y permisos.
13. Comentarios.
14. Bloqueos y dependencias.
15. Sprints, estimaciones, épicas, subtareas y backlog.
16. Informes y analítica.
17. Recordatorios.
18. App móvil, modo sin conexión y otros idiomas.
````

**Qué salió:** añadió la sección 3 con las 9 cosas del alcance y las 18 exclusiones, con su porqué. Mantuvo los porqués largos de su propuesta anterior en lugar de condensarlos.
