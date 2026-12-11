# FlowSync — Alcance del MVP

## El terreno que ya existe

- Hoy FlowSync solo gestiona cuentas. Un usuario puede registrarse con nombre opcional, email y contraseña, iniciar sesión y ver su perfil (iniciales, nombre, email y fecha de alta).
- También puede cerrar sesión, y la sesión se mantiene al recargar el navegador.
- No existe nada de tareas, equipos ni proyectos.
- La única entidad de negocio es el **Usuario**: nombre opcional, email único, contraseña cifrada y fechas de alta y de modificación. Aparte hay una **sesión de acceso** técnica por cada inicio de sesión.

## El interrogatorio

1. ¿Qué problema concreto queremos resolver: trabajo duplicado, bloqueos que nadie ve, falta de visibilidad o exceso de reuniones?
2. ¿Quién publica su estado y quién lo consulta? ¿De qué tamaño son los equipos y en cuántos husos horarios trabajan?
3. ¿Qué significa «saber en qué está cada uno»: una línea de estado por persona o tareas con dueño y estado?
4. ¿Qué significa «en tiempo real» en la práctica, y qué momento del día a día sustituye?
5. ¿Qué queda fuera del MVP sí o sí, y qué tendría que pasar para darlo por bueno?

Las cinco preguntas se respondieron con la ficha de hechos de producto. Los supuestos que siguen vigentes son:

- **SUPUESTO:** los estados son fijos (*Por hacer*, *En curso* y *Hecha*) y el equipo no puede configurarlos.
- **SUPUESTO:** una tarea está *libre* cuando no tiene responsable.
- **SUPUESTO:** para saber «qué se ha movido» basta con ver cuándo cambió por última vez cada tarea. No se guarda qué ha visto ya cada persona.
- **SUPUESTO:** cualquiera que se registre entra en el único espacio compartido, sin invitaciones ni aprobación.
- **SUPUESTO:** el criterio de éxito se valida observando la daily del caso de estudio, no con métricas dentro del producto.

## El alcance

### Problema

En los equipos remotos pequeños nadie ve el estado del equipo sin interrumpir a alguien. Por eso se pregunta «¿en qué estás?» por chat, y esa ronda ocupa la mitad de la daily. El coste real es el trabajo que se pisa: en un caso, dos personas tocaron el mismo módulo la misma semana y se perdieron dos días. La parte de bloqueos de la daily sigue existiendo y este MVP no la resuelve.

### Usuarios

Los compañeros de un equipo remoto de 3 a 10 personas, todos con los mismos permisos. Cada uno escribe su estado y lee el de los demás. Ni un lead ni un manager sacan valor de esto. El caso de estudio, que no es un cliente real, es un equipo de producto SaaS de 6 personas repartidas en 3 husos horarios. Hoy usa un gestor de tareas pesado y una daily de 15 minutos por videollamada. Solo hay un espacio compartido.

### Propuesta de valor

Es una lista de tareas compartida que hace a la vez de cola de trabajo de cada persona y de foto del equipo. Quien hace una tarea la reclama, la suelta o la da por terminada con un clic, y a cambio deja de recibir interrupciones. Quien abre la lista sabe, antes de empezar algo, qué está libre y quién está con qué. Al llegar por la mañana o al volver de una reunión, recarga la lista y ve qué se ha movido sin preguntar a nadie.

En este MVP, **«tiempo real» significa que la información está al día cada vez que abres o recargas la lista**. No incluye ver los cambios en pantalla sin refrescar, aunque la ficha lo definía así. **Quitar la fecha de vencimiento es un cambio consciente frente a la ficha**, que la incluía como campo de la tarea.

### Alcance

1. Una única lista de tareas del espacio, visible para cualquier usuario que haya iniciado sesión.
2. Crear una tarea escribiendo solo el título. Nace en *Por hacer* y sin responsable.
3. El estado se mueve con tres acciones desde la propia lista:
   - **«Me la quedo»** pasa la tarea a *En curso* y la pone a mi nombre.
   - **«La suelto»** la devuelve a *Por hacer* y le quita el responsable.
   - **«Terminada»** la pasa a *Hecha*.

   Así nunca hay una tarea *En curso* sin responsable.
4. Cualquiera puede soltar cualquier tarea, de modo que ninguna se queda atrapada. Nadie puede asignar una tarea a otra persona. Si alguien intenta quedarse con una tarea que ya tiene responsable, el sistema lo rechaza y le dice quién la tiene.
5. Filtrar la lista por estado.
6. Mostrar en cada tarea cuándo cambió por última vez.

### NO-alcance

- **Editar y borrar tareas.** Ninguna hipótesis depende de poder corregir una tarea; una mal creada se pasa a *Hecha*.
- **Fecha de vencimiento y tareas vencidas.** Responden a «¿vamos tarde?», que es una pregunta de control y no ayuda a saber qué está libre ni quién toca qué.
- **Ver los cambios sin refrescar.** La señal es un resumen que se consulta al llegar, y recargar da lo mismo. Primero hay que validar que la gente actualiza.
- **Asignar tareas a otra persona.** El estado lo declara quien hace el trabajo. Asignar a otros es repartir trabajo desde arriba, y no hay lead en este producto.
- **Notificaciones push y avisos.** La señal es un resumen que espera, no un aviso que interrumpe; avisar validaría lo contrario.
- **Integración con Slack.** La hipótesis es que la lista sustituye al «¿cómo vas?» por chat, y conectarse al chat lo mantendría vivo.
- **Estado derivado de Git, PRs, CI o calendario.** Lo que hay que validar es si la gente actualiza a mano cuando le cuesta un clic. Integrar sería otro producto, con OAuth de terceros.
- **Importar o sincronizar con otro gestor.** FlowSync sustituye al gestor, no convive con él. Mantener los dos obliga a actualizar dos veces y la información se queda vieja.
- **Presencia («quién está conectado») e indicadores de actividad.** El estado es de la tarea, no de la persona. Mostrar presencia sería vigilancia y no ayuda a decidir qué coger.
- **Comentarios en tareas.** Llevan a conversación, y lo que se valida es el estado, no la discusión. Los bloqueos tampoco entran en este MVP.
- **Varios equipos o espacios, y gente en más de uno.** Con un equipo basta para validar si se cancela la ronda de la daily. Queda anotado como supuesto.
- **Roles y permisos avanzados.** Con 3 a 10 personas al mismo nivel, una jerarquía no cambia ninguna decisión.
- **Sprints, estimaciones, épicas, backlog priorizado y estados configurables.** Son justo lo «pesado» de lo que huimos; un equipo que los necesite no es nuestro usuario.
- **Analítica, reporting e historial de cambios.** Nadie reporta hacia arriba, y el éxito se mide observando la daily.
- **Marca de «nuevo desde tu última visita».** Ver cuándo cambió cada tarea ya basta para saber qué se ha movido. Recordar lo que ha visto cada persona añade coste sin cambiar ninguna decisión.
- **Descripción, etiquetas y prioridad en la tarea.** Para saber quién está en qué basta el título. Cada campo de más frena la actualización.

**Criterio de éxito:** tras una semana de uso real, el equipo deja de hacer la ronda de «¿en qué estás?» en la daily y nadie pide que vuelva. **Riesgo principal:** que la información se quede vieja.

## Parte B

1. **Los dos números:** la IA propuso 9 cosas dentro del alcance; después de mi recorte quedaron 6.
2. **Tres cosas que dejé fuera y por qué:**
   - Editar y borrar tareas: no ayuda a validar ninguna hipótesis. Que la gente actualice el estado (riesgo #1) no depende de poder corregir una tarea; una mal creada se pasa a Hecha.
   - Fecha de vencimiento y tareas vencidas: responde "¿vamos tarde?", una pregunta de control y seguimiento. No ayuda a validar la hipótesis central: saber qué está libre y quién toca qué para no pisarse el trabajo.
   - Cambios sin refrescar: no ayuda a validar que la ronda de "¿en qué estás?" desaparezca, porque la señal es un resumen que se consulta al llegar y recargar da lo mismo. Antes de pagar el tiempo real hay que validar que la gente actualiza.
3. **La exclusión de la que menos seguro estoy:** los cambios sin refrescar. Se contradicen lo que pide la idea ("más en tiempo real", y la ficha lo define así) y lo que muestra el caso de uso (un resumen que espera). Entraría si en la semana de prueba dos personas se quedan con la misma tarea con minutos de diferencia, o si el equipo sigue preguntando por chat aunque la lista exista.

**Nota:** al revisar mi recorte, la IA señaló contradicciones y tenía razón: si solo el responsable podía soltar una tarea y no se podía editar, una tarea quedaba ocupada para siempre; y sin refresco automático, dos personas podían quedarse con la misma tarea. Lo corregí con la regla de las tres acciones y el rechazo al reclamar una tarea ya tomada.
