## 1. El terreno que ya existe

- **Lo que ya funciona:** solo la autenticación. Puedes registrarte (`POST /auth/signup`), iniciar sesión, que te devuelve un token de acceso, ver tu perfil (`GET /account/profile`) y cerrar sesión. Todo cuelga de `/api/v1`, y el perfil y el logout exigen token.
- **Frontend:** tiene tres pantallas: login, registro y perfil. Usa rutas protegidas y públicas, guarda el token en `localStorage` y concentra todas las llamadas a la API en `lib/api.ts`.
- **Modelo de datos:** hay dos tablas. `users` tiene `id`, `email`, `fullName` (opcional), `password` (cifrada y nunca se devuelve), `createdAt` y `updatedAt`. `auth_access_tokens` guarda los tokens y se enlaza a cada usuario mediante `tokenableId`.
- **Lo que falta:** no existe nada del producto en sí. No hay equipos, proyectos ni tareas, y tampoco hay tests (`tests/unit` y `tests/functional` no existen).

## 2. El interrogatorio y los supuestos

- **Problema:** nadie en un equipo remoto pequeño ve en qué está cada uno sin interrumpir. Eso cuesta la mitad de la daily en la ronda de "¿en qué estás?" y provoca trabajo pisado (caso real: dos días perdidos en el mismo módulo).
- **Usuarios:** los compañeros entre sí, no un responsable. Equipos de 3 a 10 personas, roles planos, un único espacio compartido. Caso de estudio: 6 personas de SaaS en 3 husos horarios.
- **Decisión que cambia:** no empezar lo que otra persona ya está tocando y elegir lo siguiente sabiendo qué está libre.
- **Señal:** el estado es de la tarea, no de la persona (sin presencia). Lo escribe a mano quien la hace, en dos clics. Se ve sin recargar, como un resumen que espera, no como un aviso que interrumpe.
- **Sostenibilidad:** la lista es la cola de trabajo de quien escribe el estado. FlowSync sustituye al gestor de tareas, no convive con él.
- **Tarea mínima:** título, responsable, estado y fecha de vencimiento, sin otros campos obligatorios. La lista se filtra por estado.
- **Éxito:** en una semana, el equipo cancela la ronda de "¿en qué estás?" y nadie pide recuperarla. Riesgo #1: que el estado se quede desactualizado.
- **Fuera:** varios equipos, integraciones (Git/CI/calendario/Slack), presencia, chat, sprints, estimaciones, épicas, backlog, informes, push, roles avanzados y comentarios.

### Supuestos declarados

- **[S1] Estados fijos y cerrados:** *por hacer*, *en curso* y *hecha*. No son configurables, para que no haya flujos que montar. *En curso* es la señal de "ya lo está tocando alguien".
- **[S2] El responsable es opcional.** Una tarea sin responsable significa "libre para coger". Si no, la decisión "elegir lo que está libre" no tendría dónde apoyarse.
- **[S3] La fecha de vencimiento es opcional** y es un día, sin hora. Opcional porque no puede haber campos obligatorios más allá del título. Sin hora, para no meterse en problemas de husos horarios.
- **[S4] Todo usuario registrado entra en el espacio único compartido.** Como no existe la entidad "equipo", registrarse equivale a unirse. Por tanto el MVP lo usa un solo equipo por instalación.
- **[S5] Cualquiera puede editar cualquier tarea, incluido su responsable**, porque los roles son planos. Así alguien puede "coger" una tarea libre asignándosela a sí mismo.
- **[S6] "Qué se ha movido" se resuelve con la fecha de la última modificación visible** en cada tarea. No llevo un registro de "lo que has visto desde tu última visita" por persona: eso se acerca al seguimiento de actividad que hemos rechazado.
- **[S7] Las tareas no se archivan ni se borran de forma especial.** Las terminadas se quedan en *hecha* y el filtro por estado las oculta.
- **[S8] La interfaz está solo en castellano**, igual que la actual.

## 3. El alcance en cinco bloques

### Problema

En un equipo remoto pequeño nadie puede ver en qué está cada uno sin interrumpir a alguien. Eso tiene dos costes. El primero es la ronda de "¿en qué estás?", que se come la mitad de la daily y se repite por chat durante el día. El segundo es que se pisa trabajo: en el caso de estudio, dos personas tocaron el mismo módulo y se perdieron dos días porque una empezó sin que la otra lo supiera.

### Usuarios

Son compañeros de un mismo equipo remoto de 3 a 10 personas, con roles planos. La misma persona tiene dos papeles:

- **Quien hace el trabajo:** escribe el estado de sus tareas y usa la lista como su cola de trabajo.
- **Quien va a coger trabajo:** consulta la lista antes de empezar algo, para no pisar a nadie y elegir lo que está libre.

No hay usuario lead ni manager.

**Caso de estudio:** un equipo SaaS de 6 personas en 3 husos horarios que hoy usa un gestor pesado y una daily de 15 minutos.

### Propuesta de valor

Una sola lista compartida que es a la vez tu cola de trabajo y el estado del equipo. Crear una tarea o cambiarle el estado cuesta segundos, y los cambios de los demás aparecen sin recargar. Así sabes qué está cogido y qué está libre antes de empezar, sin preguntar a nadie y sin la ronda de la daily.

### Alcance

1. Crear una tarea; solo el título es obligatorio.
2. Una lista única de tareas.
3. Mostrar título, responsable (o "libre"), estado, fecha y última modificación.
4. Cambiar el estado en dos clics o menos.
5. Asignarse una tarea libre o cambiar su responsable.
6. Editar el título de una tarea por si hay un error; la fecha no se edita.
7. Filtrar por estado.
8. Reflejar los cambios de otras personas sin recargar.
9. Entrar con la cuenta existente; cualquier usuario ve y edita el espacio compartido.

### NO-alcance

1. **Resaltar tareas vencidas.** No ayuda a validar que el estado se mantiene al día, y la fecha ya se ve en la lista.
2. **Editar la fecha de vencimiento después de crear la tarea.** No ayuda a validar que el estado se mantiene al día, porque la fecha solo informa.
3. **Borrar o archivar tareas.** Una tarea terminada o creada por error se marca *hecha* y el filtro la oculta. Borrar abre preguntas (confirmación, deshacer, qué ve el resto) que no ayudan a saber quién está en qué.
4. **Descripción, etiquetas, prioridad y adjuntos.** Cada campo de más frena la creación y acerca la herramienta al "rollo de Jira". El título basta para saber quién está en qué.
5. **Más filtros y búsqueda.** Con 3 a 10 personas la lista se recorre de un vistazo, y el filtro decidido es por estado. Si el uso real demuestra que hace falta otro, se añade después.
6. **"Qué cambió desde tu última visita" e historial de cambios.** Exige registrar lo que ha visto cada persona, que se acerca a la vigilancia que rechazamos. La fecha de última modificación cubre "qué se ha movido".
7. **Presencia (quién está conectado).** El estado es de la tarea, no de la persona. Rechazado a propósito por ser vigilancia.
8. **Notificaciones push, correos e integración con Slack.** La señal es un resumen que espera, no un aviso que interrumpe. Además, Slack queda fuera por decisión.
9. **Derivar el estado desde Git, CI o el calendario.** Es otro producto, con integraciones y OAuth de terceros. Aquí el estado lo escribe la persona.
10. **Importar o sincronizar con otras herramientas.** FlowSync sustituye al gestor, no convive con él. Convivir obliga a actualizar dos sitios, y así muere esta categoría.
11. **Varios equipos e invitaciones.** Hay un espacio único y registrarse equivale a unirse [S4]. Separar equipos añade una entidad y permisos que el caso de estudio no necesita.
12. **Roles y permisos.** Los roles son planos por decisión. Cualquier jerarquía añade fricción y no cambia ninguna de las dos decisiones que buscamos.
13. **Comentarios.** Fuera por decisión, y además convierten la lista en un canal de conversación.
14. **Bloqueos y dependencias.** La parte de bloqueos de la daily sigue existiendo y este MVP no la resuelve. Vender lo contrario sería prometer de más.
15. **Sprints, estimaciones, épicas, subtareas y backlog.** Renuncia explícita: un equipo que necesite eso no es nuestro usuario.
16. **Informes y analítica.** No hay nadie a quien reportar, y nadie del equipo cobra ese valor.
17. **Recordatorios.** El riesgo de que el estado se quede desactualizado se mitiga haciendo barato actualizar, no presionando a nadie. Un recordatorio sería un aviso que interrumpe.
18. **App móvil, modo sin conexión y otros idiomas.** No cambian el criterio de éxito a una semana. La interfaz se queda en web y en castellano [S8].

## Parte B

1. **Números en crudo:** la IA propuso 10 cosas dentro del alcance; tras mi recorte quedaron 9.
2. **Tres cosas que dejé fuera y por qué:**
   - **Roles y permisos:** no ayuda a validar que el equipo mantiene el estado al día; esa hipótesis se prueba sin controlar quién toca qué.
   - **Notificaciones push, correos y Slack:** no ayuda a validar que la gente abre la herramienta por voluntad propia; si necesita recordatorios, la hipótesis no se cumple.
   - **Resaltar tareas vencidas:** no ayuda a validarlo; la fecha ya se ve en la lista, marcarla es comodidad.
3. **La exclusión de la que estoy menos seguro:** Resaltar la fecha me parece interesante pero para que sea una solución completa requiere de otras funcionalidades que estaran mas adelante
