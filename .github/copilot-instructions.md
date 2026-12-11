# Instrucciones para GitHub Copilot - aistudio-chat-cleaner

Las reglas de este repo viven en `AGENTS.md`: leelo entero antes de empezar.

Lo que más se rompe:

- Las tareas viven en GuarNote, con el `project_id` que declara `AGENTS.md`, pasado en cada llamada. Esta herramienta no tiene el MCP `guarnote`: no carga tareas, devuelve los pendientes en su respuesta.
- Los commits van en `dev`; `main` solo entra por PR que autoriza el owner. El PR se abre solo cuando el owner pide el merge y lo siguiente es mergearlo.
- No se crean `TODO.md` de pendientes ni `.agents/tasks/`.

## Contexto del proyecto

**Proyecto:** Optimizar JSON Chat AI Studio. Optimiza el historial de chat exportado de AI Studio en JSON: quita cadenas de pensamiento y archivos para reducir el tamaño, y deja solo lo esencial para la continuidad de la conversación.
**Stack:** React + Vite + TypeScript. Sin backend.
**Filosofía UI:** Desktop-First, reutilización sobre creación (DRY), feedback al usuario (loading, toasts, errores sin fallar en silencio) y separación estricta de capas.

Si una instrucción es ambigua o falta información crítica, preguntá antes de escribir código.

**Modo auditoría** (si piden una «auditoría» o «estado actual»): no modificar código; leer y reportar estrictamente lo que hay (archivos, lógica implementada).

## Marca de finalización

Al terminar CADA respuesta, ejecutá:

```powershell
echo "✅ Fin de la respuesta"
```
