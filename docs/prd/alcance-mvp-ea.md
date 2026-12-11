# FlowSync: alcance del MVP

## 1. El terreno que ya existe

- FlowSync solo resuelve cuentas de usuario. Permite registrarse (y entrar ya con la sesión iniciada), iniciar sesión, ver tu perfil y cerrar sesión, tanto en la API como en la web.
- Todavía no hay tareas, ni equipos o espacios compartidos, ni nada que se actualice sin refrescar.
- Cada usuario es una cuenta suelta: nada conecta a unas personas con otras.
- No hay tests automatizados.

## 2. El interrogatorio

Las cinco preguntas que se hicieron antes de proponer nada:

1. ¿Qué pasa hoy, en concreto, cuando alguien necesita saber en qué está otra persona y no lo sabe, y qué cuesta?
2. ¿Quién consulta el estado y quién lo alimenta, y sacan los dos algo a cambio?
3. Para el usuario, ¿qué significan «más en tiempo real» y «menos rollo que Jira», y qué sobra exactamente de Jira?
4. ¿Cómo es un equipo (tamaño, husos horarios, una o varias organizaciones) y cómo se entra en él?
5. ¿Cómo sabremos en un par de meses si ha funcionado, y qué queda fuera aunque duela?

Se respondieron con la ficha de hechos del producto. Lo que la ficha no cubría se decidió con estos supuestos:

- **SUPUESTO:** el usuario ve tres estados: *Por hacer · En curso · Hecha*. No existe «Bloqueada».
- **SUPUESTO:** una tarea tiene como mucho un responsable.
- **SUPUESTO:** pedirse una tarea no cambia su estado; responsable y estado se manejan por separado.
- **SUPUESTO:** cualquiera puede soltar o cambiar de estado cualquier tarea (roles planos).
- **SUPUESTO:** las tareas hechas siguen en la lista y se ocultan con el filtro por estado.
- **SUPUESTO:** solo hay filtro por estado; no hay «mis tareas» ni filtro por responsable.
- **SUPUESTO:** una instalación es un equipo. Con el registro abierto, cualquiera que se registre entra en el espacio único. Se acepta para el caso de estudio.

## 3. El alcance

### Problema

En los equipos remotos pequeños nadie ve en qué está cada uno sin interrumpir a alguien. Tiene dos costes:

- La ronda de «¿en qué estás?» se come la mitad de una daily de 15 minutos, y durante el día se repite por chat.
- El trabajo se duplica sin que nadie lo vea. Caso real: dos personas tocaron el mismo módulo la misma semana porque una empezó sin que la otra lo supiera, y se perdieron dos días.

### Usuarios

- **Quién:** pares de un equipo remoto de 3 a 10 personas, con roles planos. No hay lead ni reporte hacia arriba.
- **Caso de estudio** (no es un cliente real): un equipo de producto SaaS de 6 personas en 3 husos horarios, que usa un gestor de tareas pesado y una daily de 15 minutos por videollamada.
- **Quién saca el valor:** quien va a coger trabajo, porque ve qué está libre y qué está cogido. Y quien está trabajando, porque la lista es su cola de trabajo y deja de recibir interrupciones preguntándole cómo va.

### Propuesta de valor

Ves de un vistazo quién está en qué y qué está libre, sin preguntar a nadie. Actualizarlo cuesta dos clics sobre la lista que ya tienes abierta para decidir qué coges.

La decisión que cambia: no empezar algo que otra persona ya está tocando, y coger lo siguiente sabiendo que está libre.

### Alcance (IN)

1. **Espacio único compartido.** Todo usuario registrado ve y edita la misma lista. Se reutilizan el registro y el login que ya existen.
2. **Crear una tarea escribiendo solo el título.** Nace libre y en *Por hacer*.
3. **Pedírmela y soltarla.** Con un clic me pongo como responsable de una tarea libre, o dejo de serlo. En la propia lista se ve si una tarea está libre o cogida, y por quién.
4. **Cambiar el estado con un clic:** *Por hacer → En curso → Hecha*.
5. **Fecha de vencimiento opcional**, con las tareas vencidas resaltadas en la lista.
   - **Tensión abierta:** el product partner propuso recortarla. Argumentaba que no sirve a la decisión central (qué está libre, quién está en qué), que tira hacia planificar y que choca con «sin campos obligatorios». Se mantiene porque la ficha pide ver de un vistazo qué se ha pasado de plazo. Al ser opcional, no frena la creación de tareas.
6. **Filtrar la lista por estado**, para centrarse en lo pendiente.
7. **Ver los cambios de los demás sin refrescar** mientras la lista está abierta. Es la definición de «tiempo real» de la ficha, y lo que separa el producto de una lista de tareas cualquiera.

### NO-alcance (OUT)

Hipótesis del MVP: *si el estado del equipo se ve de un vistazo y actualizarlo cuesta dos clics, el equipo cancela la ronda de «¿en qué estás?» en una semana de uso real y nadie pide que vuelva.* Cada exclusión está aquí porque no ayuda a validarla.

- **Borrar tareas.** No ayuda a validar la hipótesis. Una tarea errónea se marca como *Hecha* y se oculta con el filtro.
- **Asignar tareas a otra persona.** La hipótesis depende de que cada uno se pida su trabajo. Repartir trabajo a otros es planificar, el terreno que se quiere dejar atrás.
- **«Qué ha cambiado desde mi última visita».** Para cancelar la ronda basta con ver el estado actual al abrir la lista. El resumen de cambios mejora la experiencia, pero no decide si la ronda desaparece.
- **«Actualizada hace X» en cada tarea.** El riesgo de que la información se quede vieja se observa en el caso de estudio, no hace falta un indicador para validarlo. Si se confirma, es la primera mitigación.
- **Editar el título, descripción y campos extra.** Cada campo frena el «crear en segundos», que es la condición de la hipótesis, y no añade información sobre quién está en qué.
- **Filtrar por responsable o «mis tareas».** Con 3 a 10 personas la lista completa se lee de un vistazo. No cambia el resultado de la prueba.
- **Estado «Bloqueada».** La parte de bloqueos se queda en la daily. La hipótesis solo afecta a la ronda de «¿en qué estás?».
- **Varios equipos o espacios, gente en más de uno, invitaciones.** El caso de estudio es un solo equipo. Validar con un espacio único no requiere nada de esto.
- **Roles y permisos.** Es un equipo de pares sin jerarquía. Los permisos no influyen en si el equipo se informa sin preguntar.
- **Notificaciones push e integración con Slack.** La señal buscada es un resumen que espera, no un aviso que interrumpe. Una notificación volvería a meter la interrupción que se quiere quitar.
- **Derivar el estado de Git, CI o calendario.** La hipótesis es que la persona lo teclea en segundos. Derivarlo es otro producto, con integraciones y OAuth de terceros.
- **Comentarios en tareas.** Convierten la lista en un canal de conversación. La hipótesis va de ver el estado, no de hablar de él, y el chat ya existe.
- **Sprints, estimaciones, épicas, backlog priorizado.** Es una renuncia explícita: un equipo que los necesite no es el usuario. No dicen nada sobre la ronda de la daily.
- **Analítica e informes.** Nadie reporta hacia arriba, así que nadie los consumiría. El éxito se mide observando si la ronda desaparece.
- **Presencia («quién está conectado») e indicadores de actividad.** Es vigilancia, rechazada a propósito. El estado es de la tarea, no de la persona.
- **Importar desde otro gestor.** FlowSync sustituye al gestor, no convive con él. Para validar basta con crear las tareas de una semana a mano.
- **Historial o auditoría de cambios.** No sirve a la decisión de qué coger. Con roles planos y un equipo pequeño se confía en los pares.

## Las tres líneas

1. **Los dos números.** La IA propuso 7 cosas dentro del alcance; después de mi recorte quedan 7. (Sale «borrar tareas», que añadió ella; vuelve la fecha de vencimiento, que ella había sacado.)
2. **Tres cosas que dejé fuera, y por qué.**
   - *Borrar tareas:* no ayuda a validar que el equipo cancela la ronda de «¿en qué estás?». Una tarea errónea se marca como hecha y se oculta con el filtro.
   - *Asignar tareas a otra persona:* la hipótesis depende de que cada uno se pida su trabajo; repartirlo a otros es planificar, justo lo que el producto deja atrás.
   - *«Actualizada hace X» en cada tarea:* el riesgo de que la información envejezca se observa en el caso de estudio; un indicador no ayuda a validar si la ronda desaparece, solo a mitigarlo si ya sabemos que pasa.
3. **La exclusión de la que menos segura estoy: «qué ha cambiado desde mi última visita».** Se contradicen dos cosas: la ficha define la señal como «resumen que espera: llego por la mañana y veo qué se ha movido», y a la vez pide una sola vertical fina. Lo barato (ver el estado actual al abrir) contra lo que de verdad sirve a un equipo en 3 husos horarios. Entraría si en la primera semana del caso de estudio la gente sigue preguntando por chat «¿qué se movió ayer?» aunque la lista esté al día.

📌 **Donde la IA tenía razón y era un fallo mío:** «espacio único compartido» + «registro abierto» significa que cualquiera que se registre entra en el equipo y ve todas sus tareas. No es una funcionalidad de más: es una consecuencia que mi planteamiento dejaba implícita. Queda escrita como supuesto, aceptada solo para el caso de estudio. También me discutió la fecha de vencimiento (no sirve a la decisión central y tira hacia planificar); la mantengo porque la ficha pide ver qué se ha pasado de plazo, y dejo la tensión escrita en el alcance.
