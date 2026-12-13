# Diseño de la app

Cada app tiene su propio diseño y se define acá. No se impone uno común, y el agente no toca la
estética sin que el owner lo pida. Lo escrito abajo son hechos verificados en el código al 2026-12-13;
lo que no se pudo verificar está en «A confirmar por el owner».

## Material You

**Material You: a decidir**

- **sí**: la skill `material-you` aplica sus recomendaciones de Material 3 (tema desde una semilla, componentes, patrones). Es el único caso en que se usa.
- **no**: manda el diseño propio de este repo, descrito abajo. La skill no se instala.
- **a decidir**: se trata como «no» hasta que el owner decida; el valor se actualiza acá.

## Línea de diseño

Herramienta de una sola pantalla: arrastrar o pegar el JSON, limpiar y descargar. Un solo tema con acento
configurable (color semilla) y un botón flotante para cambiar tema y color.

## Tema y plataforma

| Aspecto | Decisión |
|---|---|
| Modo claro / oscuro | Ambos con selector (botón flotante abajo a la derecha, `FloatingThemeToggle`). Arranca en **oscuro**: `ThemeContext` usa `true` si no hay nada en `localStorage` (`theme-dark`). No sigue al sistema |
| Mobile o desktop primero | A confirmar (ver abajo). El código usa clases responsive (`md:`, `sm:`) sobre una columna centrada de ancho máximo `max-w-2xl` |
| Paleta y tokens | `src/index.css`: bloque `@theme` de Tailwind 4 con `--color-surface`, `--color-on-surface`, `--color-on-surface-variant`, `--color-primary`, `--color-on-primary`, `--color-primary-container`, `--color-on-primary-container` y `--color-outline` (valores oscuros) y un override `html:not(.dark)` para el claro. `src/context/ThemeContext.tsx` pisa `--color-primary`, `--color-primary-container` y `--color-on-primary-container` en `<html>` desde el color semilla |
| Color semilla | Por defecto `#3b82f6`; presets en `FloatingThemeToggle`: `#3b82f6`, `#ef4444`, `#10b981`, `#8b5cf6`, `#f59e0b`, `#ec4899`. Se guarda en `localStorage` (`theme-seed`) |
| Librería de componentes | Ninguna: componentes propios con clases de Tailwind 4 (`@tailwindcss/vite`, sin `tailwind.config`). Iconos de `lucide-react` |
| Navegación | Ninguna: una sola pantalla (`App.tsx`), sin router |

## Reglas propias

- Los nombres de los tokens (`surface`, `on-surface`, `primary-container`…) se parecen a los de Material 3, pero la app no usa ninguna librería de Material: los valores del tema los calcula `ThemeContext` mezclando la semilla con blanco o negro.
- `App.tsx` mezcla clases de tokens (`bg-primary`, `focus:ring-primary`) con colores fijos de Tailwind elegidos según `isDark` (`gray-*`, `red-*`).
- `ThemeContext` también fija `document.body.style.backgroundColor` y `color` a mano (`#030712`/`#f3f4f6` en oscuro, `#ffffff`/`#111827` en claro), distinto de `--color-surface`.
- No hay tipografía propia declarada: usa la fuente por defecto de Tailwind; `font-mono` en áreas de texto y resultados.

## A confirmar por el owner

- Si es mobile first o desktop first (no hay una decisión escrita).
- Si la diferencia entre el fondo del `body` (`#030712`) y `--color-surface` (`#0a0a0a`) es intencional.
- Si los colores fijos de `App.tsx` deben pasar a tokens o se dejan así.
- Material You: a decidir.
