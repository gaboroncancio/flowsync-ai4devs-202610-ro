# Prompts

Ejercicio 2 (recortar un MVP). Todos los prompts en una sola conversación de Claude Code, en orden.

**Interrupción:** la sesión se cerró el 4 de diciembre hacia las 4:12 p. m., después del Prompt 4. Se retomó el 11 de diciembre a la 1:34 p. m. con `claude --continue` (misma conversación). Reloj usado: unos 15 minutos en total (7 + 8).

---

## Prompt 1 — el terreno que ya existe (4 dic, 4:05 p. m.)

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (v2.1.332 el 4 de diciembre, v2.1.337 el 11 de diciembre)

````
Antes de especificar nada, necesito conocer el terreno. Revisa el proyecto (backend y frontend) y devuélveme:
1. Qué capacidades ya están construidas y funcionan hoy, contadas desde el punto de vista del usuario.
2. Cómo es el modelo de datos actual, explicado en lenguaje de producto: qué entidades existen y qué información guardan.
Respóndeme en un resumen de máximo 5 líneas. No propongas nada nuevo, no modifiques ningún archivo y no muestres código, tablas ni endpoints.
````

**Qué salió:** funcionó a la primera: resumen corto de lo que ya existe (solo gestión de cuenta; única entidad de negocio, el Usuario).

---

## Prompt 2 — el interrogatorio (4:06 p. m.)

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (v2.1.332 el 4 de diciembre, v2.1.337 el 11 de diciembre)

````
Ahora te paso la idea de producto, tal como me llegó:

«Quiero que FlowSync sea una herramienta para que los equipos remotos sepan en qué está trabajando cada uno sin tener que hacer reuniones de sincronización. Algo tipo tareas compartidas pero más en tiempo real y menos rollo que Jira.»

Antes de proponer nada, hazme las cinco preguntas que más reducirían la incertidumbre sobre el problema, los usuarios y el alcance de un MVP. Reglas:
- Una sola ronda de cinco preguntas, numeradas. No hagas más rondas.
- No bajes al modelo de datos, a los endpoints ni a la arquitectura.
- No propongas alcance todavía: solo pregunta.
````

**Qué salió:** cumplió las reglas: cinco preguntas en una sola ronda, sin bajar a datos ni endpoints.

---

## Prompt 3 — respuestas con la ficha de hechos (4:08 p. m.)

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (v2.1.332 el 4 de diciembre, v2.1.337 el 11 de diciembre)

````
Estas son las respuestas del producto, ya decididas. Úsalas tal cual:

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

Y lo que ya está decidido que queda fuera del MVP:
- Fuera del MVP: notificaciones push, integración con Slack, roles/permisos avanzados, analítica/reporting, comentarios en tareas.

Si alguna de tus preguntas no queda respondida con esto, decide tú y márcalo como SUPUESTO. Todavía no propongas el alcance: solo dime qué supuestos tomaste, en una lista corta.
````

**Qué salió:** declaró siete supuestos; dos de ellos (qué se ha movido y alta sin invitaciones) son los huecos a vigilar.

---

## Prompt 4 — el alcance en cinco bloques (4:10 p. m.)

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (v2.1.332 el 4 de diciembre, v2.1.337 el 11 de diciembre)

````
Con la ficha y tus supuestos, propón el alcance del MVP en cinco bloques: Problema, Usuarios, Propuesta de valor, Alcance y NO-alcance.
Reglas:
- Sé agresivo recortando: una vertical fina y usable de punta a punta.
- En Alcance, enumera cada cosa que entra como un punto numerado, para poder contarlas.
- En NO-alcance, cada exclusión con su porqué al lado: qué hipótesis del producto no ayuda a validar.
- Es un documento de producto: nada de modelo de datos, tablas, endpoints, arquitectura, casos de uso ni requisitos numerados.
- Que quepa en una pantalla larga.
- Todavía no escribas ningún archivo: muéstramelo aquí.
````

**Qué salió:** propuso 9 puntos de alcance y 12 exclusiones, pero el NO-alcance llegó en forma de tabla pese a la regla de no usar tablas.

---

## Prompt 5 — mi recorte y revisión de contradicciones (11 dic, 1:38 p. m.)

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (v2.1.332 el 4 de diciembre, v2.1.337 el 11 de diciembre)

````
Este es mi recorte sobre tu propuesta. Pasa de 9 puntos a 6.

Quedan dentro:
- 1. Lista única del espacio.
- 2. Crear una tarea solo con el título.
- 3. Cambiar el estado en dos clics.
- 4. Reducido: solo "me la quedo" y "la suelto" sobre uno mismo. Asignar tareas a otra persona queda fuera.
- 6. Filtrar por estado.
- 8. Mostrar cuándo cambió por última vez cada tarea.

Quedan fuera:
- 5. Editar y borrar: ninguna hipótesis depende de corregir una tarea; una mal creada se pasa a Hecha.
- 7. Marcar vencidas, y con ello la fecha de vencimiento: responde "¿vamos tarde?", una pregunta de control, no "qué está libre o quién toca qué".
- 9. Cambios sin refrescar: la señal es un resumen que espera; al llegar se recarga y se ve lo mismo. Primero hay que validar que la gente actualiza.

Antes de escribir nada, revisa mi recorte con lupa: ¿hay alguna contradicción entre lo que dejo dentro, lo que saco y la ficha o tus supuestos? Por ejemplo, algo que el documento prometa y que el alcance ya no permita cumplir. Responde en una lista corta, solo con contradicciones reales. No escribas ningún archivo todavía.
````

**Qué salió:** señaló seis contradicciones reales (tarea atrapada, En curso sin responsable, dos personas reclamando la misma tarea, tiempo real redefinido, fecha quitada, supuesto obsoleto). Tenía razón.

---

## Prompt 6 — resolver contradicciones y escribir el documento (1:40 p. m.)

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (v2.1.332 el 4 de diciembre, v2.1.337 el 11 de diciembre)

````
Tienes razón en las seis. Así las resuelvo:
- 1 y 2: acepto. Redefine "tiempo real" como "información al día cada vez que abres o recargas la lista" y deja escrito que quitar la fecha de vencimiento es un cambio consciente frente a la ficha. Reescribe la propuesta de valor.
- 3 y 4: el estado se mueve con tres acciones: "Me la quedo" (pasa a En curso y queda a mi nombre), "La suelto" (vuelve a Por hacer sin responsable) y "Terminada" (pasa a Hecha). Cualquiera puede soltar cualquier tarea. Así no hay tareas En curso sin responsable ni tareas atrapadas.
- 5: si alguien intenta quedarse con una tarea que ya tiene responsable, se rechaza y se le dice quién la tiene.
- 6: retira ese supuesto.

Ahora escribe el archivo docs/prd/alcance-mvp-drm.md (crea la carpeta si no existe) con este formato, en este orden:
1. "El terreno que ya existe": tu resumen inicial, en 3 a 5 líneas.
2. "El interrogatorio": tus cinco preguntas en una línea cada una, una línea diciendo que se respondieron con la ficha de hechos, y los supuestos que siguen vigentes.
3. "El alcance": Problema, Usuarios, Propuesta de valor, Alcance (los 6 puntos con las reglas de arriba) y NO-alcance (tus exclusiones más mis tres, cada una con su porqué al lado).

Reglas: nada de tablas, ni siquiera para el NO-alcance (usa una lista); nada de modelo de datos, endpoints ni arquitectura; el NO-alcance debe ocupar igual o más que el alcance; que quepa en una pantalla larga. No toques ningún otro archivo.

Al final, añade esta sección tal cual:

## Parte B

1. **Los dos números:** la IA propuso 9 cosas dentro del alcance; después de mi recorte quedaron 6.
2. **Tres cosas que dejé fuera y por qué:**
   - Editar y borrar tareas: no ayuda a validar ninguna hipótesis. Que la gente actualice el estado (riesgo #1) no depende de poder corregir una tarea; una mal creada se pasa a Hecha.
   - Fecha de vencimiento y tareas vencidas: responde "¿vamos tarde?", una pregunta de control y seguimiento. No ayuda a validar la hipótesis central: saber qué está libre y quién toca qué para no pisarse el trabajo.
   - Cambios sin refrescar: no ayuda a validar que la ronda de "¿en qué estás?" desaparezca, porque la señal es un resumen que se consulta al llegar y recargar da lo mismo. Antes de pagar el tiempo real hay que validar que la gente actualiza.
3. **La exclusión de la que menos seguro estoy:** los cambios sin refrescar. Se contradicen lo que pide la idea ("más en tiempo real", y la ficha lo define así) y lo que muestra el caso de uso (un resumen que espera). Entraría si en la semana de prueba dos personas se quedan con la misma tarea con minutos de diferencia, o si el equipo sigue preguntando por chat aunque la lista exista.

**Nota:** al revisar mi recorte, la IA señaló contradicciones y tenía razón: si solo el responsable podía soltar una tarea y no se podía editar, una tarea quedaba ocupada para siempre; y sin refresco automático, dos personas podían quedarse con la misma tarea. Lo corregí con la regla de las tres acciones y el rechazo al reclamar una tarea ya tomada.
````

**Qué salió:** escribió docs/prd/alcance-mvp-drm.md con 6 puntos de alcance y 16 exclusiones, sin tablas. Ofreció hacer commit en otra rama; no se aceptó.
