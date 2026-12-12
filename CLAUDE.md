# CLAUDE.md — FlowSync

## Qué es este proyecto
Monorepo con dos partes:
- `backend/`: API en AdonisJS 7. YA ESTÁ HECHA. Corre en http://localhost:3333
- `frontend/`: React 19 + Vite + TypeScript. Casi vacío. Corre en http://localhost:5173

## Reglas (obligatorias)
- Trabaja SOLO dentro de `frontend/`. NUNCA modifiques archivos de `backend/`: solo se leen.
- Los endpoints que existen están en `backend/start/routes.ts` (prefijo `/api/v1`). NO inventes endpoints.
- Antes de crear un formulario, lee el validador real en `backend/app/validators/` y aplica
  las MISMAS reglas en el frontend (campos obligatorios, largo mínimo y máximo).
- Para saber qué responde la API, lee el controlador en `backend/app/controllers/`.
- NO instales dependencias nuevas sin preguntarme antes.
- Un componente por archivo, en `frontend/src/components/`, con nombre en PascalCase (ej. `LoginForm.tsx`).
- No dejes `console.log` en el código.

## Reglas de interfaz
- Todos los textos de la interfaz en español.
- Cada campo con su `<label>` visible (no solo placeholder).
- Mensajes de error debajo del campo que falla, en lenguaje claro para el usuario.
- Muestra los tres estados: cargando (botón deshabilitado), error y éxito.
- Espaciados en múltiplos de 8px.

## Comandos
- `cd frontend && npm run lint`: revisa el código (oxlint)
- `cd frontend && npm run build`: comprueba que compila sin errores

## Antes de dar la tarea por terminada
Ejecuta `npm run lint` y `npm run build` dentro de `frontend/` y dime el resultado.
