# Instrucciones para agentes - aistudio-chat-cleaner

Las reglas de este repo viven en `AGENTS.md`: leelo entero antes de empezar.

Lo que más se rompe:

- Las tareas viven en GuarNote, con el `project_id` que declara `AGENTS.md`, pasado en cada llamada. Esta herramienta no tiene el MCP `guarnote`: no carga tareas, devuelve los pendientes en su respuesta.
- Los commits van en `dev`; `main` solo entra por PR que autoriza el owner. El PR se abre solo cuando el owner pide el merge y lo siguiente es mergearlo.
- No se crean `TODO.md` de pendientes ni `.agents/tasks/`.

El contexto del proyecto y su filosofía de UI (Desktop-First, DRY, feedback al usuario) están en `.github/copilot-instructions.md` y `AGENTS.md`.

Al terminar CADA respuesta, ejecutá `echo "✅ Fin de la respuesta"`.
