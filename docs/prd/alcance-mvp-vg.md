## Terreno existente
- La app permite registrar usuarios, iniciar sesión con token Bearer, ver el perfil y cerrar sesión, tanto en la API como en la web (`backend/start/routes.ts`, controladores de `backend/app/controllers/` y páginas de `frontend/src/pages/`).
- El modelo de datos incluye `User` y `AccessToken`; cada token pertenece a un usuario mediante `tokenable_id → users.id` y se elimina en cascada con él (`backend/app/models/user.ts` y migraciones de `backend/database/migrations/`).
- No hay gestión de tareas, equipos ni proyectos: faltan modelos, migraciones, rutas y pantallas para esos dominios.
- El resto es infraestructura o scaffolding: esquema y tipos generados ([schema.ts](../../backend/database/schema.ts), [tipos generados](../../backend/.adonisjs/)), sesión web configurada pero sin uso ([auth.ts](../../backend/config/auth.ts)), pruebas sin casos ([bootstrap.ts](../../backend/tests/bootstrap.ts)) y endpoint de demostración ([routes.ts](../../backend/start/routes.ts)).

## Preguntas para reducir incertidumbre

1. ¿Qué estados puede tener una tarea?
   - **Supuesto:** pendiente, en curso y finalizada. En curso indica que alguien está ejecutándola.

2. ¿Qué significa que una tarea esté libre?
   - **Supuesto:** una tarea sin responsable está libre y puede ser tomada o reasignada por cualquier usuario.

3. ¿Qué se considera “qué se ha movido”?
   - **Supuesto:** basta con consultar la lista actualizada, sin historial ni marcas de novedades por visita.

4. ¿Cómo se evita solapar trabajo sobre el mismo módulo?
   - **Supuesto:** los usuarios identifican el solapamiento leyendo el título y el responsable en la lista. El sistema no realiza detección automática.

5. ¿Quién puede entrar en el espacio compartido?
   - **Supuesto:** todo usuario registrado entra en el único espacio compartido; no existen equipos ni invitaciones.

## Problema

En los equipos remotos pequeños nadie ve en qué está cada uno sin interrumpir a alguien. Por eso existe la ronda de "¿en qué estás?" de la daily, que se come la mitad de sus 15 minutos, y las preguntas sueltas por chat a lo largo del día. Cuando esa información llega tarde, se pierde trabajo: en el caso de estudio, dos personas tocaron el mismo módulo la misma semana sin saberlo y perdieron dos días.

La parte de bloqueos de la daily sigue existiendo. Este MVP no la resuelve.

## Usuarios

- Los miembros de un equipo remoto de 3 a 10 personas, todos iguales y sin jerarquía. Cobran el valor los pares, no un lead.
- Caso de estudio (no es un cliente): un equipo de producto SaaS de 6 personas en 3 husos horarios, con un gestor de tareas pesado y una daily de 15 minutos por videollamada.
- No son nuestro usuario los equipos que necesitan sprints, estimaciones, épicas, backlog priorizado o informes hacia arriba.

## Propuesta de valor

Una lista compartida de tareas que permite consultar el estado del equipo de un vistazo y sirve de cola de trabajo para cada persona. Actualizarla cuesta dos clics, y quien lo hace cobra en el momento: decide qué coge y deja de recibir preguntas sobre cómo va. Sustituye al gestor de tareas en lugar de convivir con él.

Hipótesis del producto:

- **H1.** Si el estado del equipo se ve de un vistazo, el equipo cancela la ronda de "¿en qué estás?" y nadie pide que vuelva.
- **H2.** La gente mantiene el estado al día por sí misma si cuesta dos clics y la lista es su propia cola de trabajo. Es el riesgo n.º 1.
- **H3.** Ver qué tiene cada uno en curso evita empezar trabajo que otra persona ya está tocando.
- **H4 (aplazada).** Ver la lista actualizarse sin refrescar basta como señal ("vuelvo y veo qué se ha movido"), sin avisos que interrumpan. Esta hipótesis no se valida en el MVP porque la actualización automática queda fuera del alcance.

## Alcance

Una vertical fina, de punta a punta. Se apoya en el registro e inicio de sesión que ya existen.

1. **Crear una tarea en segundos.** Solo es obligatorio el título; el responsable y la fecha de vencimiento son opcionales.
2. **Una única lista compartida.** Todos los usuarios ven todas las tareas del espacio, con su título, responsable, estado y vencimiento. Las tareas vencidas se distinguen de un vistazo.
3. **Cambiar el estado o el responsable en dos clics** desde la propia lista. Los estados son fijos: pendiente, en curso y hecha. Cualquiera puede asignarse una tarea libre.
4. **Filtrar la lista por estado**, para centrarse en lo pendiente.

Supuestos de este alcance (la ficha de hechos no los cubre):

- Los estados son tres y no se pueden configurar; "en curso" es la señal de que alguien está con la tarea.
- Una tarea sin responsable está libre.
- Cualquier usuario registrado entra en el único espacio compartido, sin invitaciones. Se acepta porque es un caso de estudio.
- El solapamiento se evita leyendo la lista; no se detecta de forma automática.
- Las tareas hechas no se borran: se ocultan con el filtro.

## NO-alcance

Cada exclusión indica qué hipótesis no ayuda a validar o cuál contradice.

- **La lista se actualiza sola.** No se valida H4 en esta iteración; se aplaza hasta confirmar que las personas mantienen el estado al día (H2). Es el punto más caro de construir, necesita una conexión en tiempo real y pesa mucho en un MVP de "vertical fina".
- **Resumen de novedades "desde tu última visita", historial de cambios o feed de actividad.** H4 apuesta a que basta con la lista al día. Construir el resumen antes de comprobarlo daría por falsa H4 sin haberla probado. Entraría si los usuarios dicen que no saben qué se ha movido.
- **Notificaciones push, por email o dentro de la app.** Contradicen H4: la señal es "un resumen que espera", no un aviso que interrumpe. Además, reintroducen la interrupción que se quiere eliminar.
- **Integración con Slack.** No valida H2: lo que se prueba es que la lista sea el sitio donde se trabaja. Llevar el estado a Slack lo devuelve al canal que hoy genera el "¿en qué estás?".
- **Derivar el estado de Git, PRs, CI o calendario.** Se salta H2: lo que se quiere probar es si la persona lo teclea por sí misma. Además, es otro producto, con integraciones y OAuth de terceros.
- **Importar desde otro gestor o sincronizarse con él.** Contradice "sustituye, no convive". La doble actualización es justo lo que haría fallar H2.
- **Varios equipos, varios espacios o invitaciones.** H1 y H3 se validan dentro de un solo equipo. La separación entre equipos no aporta nada a esa prueba y queda como supuesto.
- **Roles y permisos.** Ninguna hipótesis depende de quién puede qué: en un equipo plano de pares, todos editan todo.
- **Presencia, "quién está conectado" o indicadores de actividad.** Se rechazan a propósito por ser vigilancia. El estado es de la tarea, no de la persona, y no hace falta para H3.
- **Comentarios en tareas, chat o colaboración simultánea.** H1 trata de ver el estado, no de conversar. Las conversaciones abrirían la parte de bloqueos, que este MVP no resuelve.
- **Marcar bloqueos o pedir ayuda.** La parte de bloqueos de la daily sigue existiendo y no forma parte de H1. Mezclarla impediría saber qué se ha validado.
- **Descripción, etiquetas, subtareas, adjuntos o campos personalizados.** Van contra H2, porque cada campo sube el coste de actualizar por encima de los dos clics. H3 se resuelve con el título.
- **Estados o flujos configurables.** Son el "rollo de Jira" que se quiere evitar y no aportan a ninguna hipótesis. Tres estados fijos bastan para saber quién está en qué.
- **Sprints, estimaciones, épicas, prioridades u orden del backlog.** Es una renuncia explícita: un equipo que los necesite no es nuestro usuario y no aporta nada a H1–H4.
- **Analítica, informes o métricas del equipo.** No hay reporte hacia arriba y quien cobra el valor son los pares. Medir el éxito (que se cancele la ronda) se hace observando al equipo, no con el producto.
- **Archivar o borrar tareas.** No valida nada que el filtro por estado no cubra ya. Entraría si la lista se vuelve ilegible durante la semana de prueba.
- **Editar el perfil, recuperar la contraseña, app móvil o modo sin conexión.** Ninguna hipótesis depende de ello, y la cuenta ya funciona tal como está.

## Parte B

- La IA propuso 5 propuestas dentro del alcance y yo dejé finalmente dentro 4.
- Excluí **La lista se actualiza sola** porque:
    *Es el punto más caro de construir, necesita una conexión en tiempo real, y eso pesa mucho en un MVP de "vertical fina".
    *Solo sirve para validar H4, que es la hipótesis menos importante. H1, H2 y H3 se pueden validar igual recargando la página: el estado del equipo se ve de un vistazo y la gente lo mantiene al día igual.
    *Primero hay que saber si la gente mantiene la lista al día (H2). Si no lo hace, da igual que se actualice sola. Por eso H4 puede esperar a una segunda iteración.
  Excluí **Presencia, "quién está conectado" o indicadores de actividad.** Es un seguimiento de personas, no valida la hipótesis de las H1–H4 porque mide actividad de las personas, no el estado de las tareas ni si se reducen las interrupciones.
  Excluí **Importar desde otro gestor o sincronizarse con él.** Contradice "sustituye, no convive". La doble actualización es justo lo que haría fallar H2.
    - La exclusión que menos tengo clara es **La lista se actualiza sola**. La incluiría si, durante la semana de prueba, aparecen casos en que dos personas cogen la misma tarea porque una de ellas tenía la lista desactualizada sin saberlo. Porque produciría la tensión entre mantener el MVP pequeño y barato y no estropear la validación de H3: si la lista no se actualiza sola, puede que H3 falle por un recorte nuestro y no porque la hipótesis sea falsa. Sería un falso negativo.