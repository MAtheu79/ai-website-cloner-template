---
name: screen-transitions
description: Catálogo de 16 transiciones de pantalla con nombre técnico, cuándo usar cada una, prompt listo y receta de código (Motion/Framer Motion, CSS, View Transitions API). Úsala al añadir o mejorar transiciones, animaciones entre pantallas/rutas, modales, sheets, listas animadas o estados de carga. Triggers: "transición", "cambio de pantalla", "animar la navegación", "que cambie bonito", "page transition", "screen transition", "shared element", "bottom sheet", "stagger", "skeleton", "/screen-transitions".
argument-hint: "[nombre-de-transición | descripción del efecto]"
user-invocable: true
---

# Screen Transitions

"Que cambie de pantalla bonito" no le dice nada a nadie. Cada transición tiene un nombre, una duración y una curva. Esta skill traduce una intención vaga a una transición concreta y la implementa.

## Cómo usar esta skill

1. **Identifica la intención** del usuario y mapéala a una transición del catálogo (tabla de abajo). Si pide algo vago ("bonito", "fluido", "con vida"), elige según la relación entre pantallas:
   - Misma jerarquía (tabs, pasos de un wizard) → **Fade** o **Push**
   - Ir a detalle de un elemento → **Shared element** o **Container transform**
   - Tarea temporal encima del contexto → **Bottom sheet / Modal** o **Cover**
   - Contenido que llega con retraso → **Skeleton → content** + **Stagger**
   - Momento de marca (onboarding, cambio de sección en landing) → **Circular reveal**, **Wipe**, **Curtain**
2. **Comprueba el stack** del proyecto (`package.json`): si hay `motion` o `framer-motion`, úsalo; si no, prefiere CSS + View Transitions API antes de añadir dependencias. Pregunta antes de instalar.
3. **Implementa** con la receta de `references/recipes.md` usando los tokens de tiempo de abajo.
4. **Verifica** las reglas de calidad (sección final) y `prefers-reduced-motion`.

## Catálogo

| # | Transición (EN / ES) | Familia | Cuándo usarla | Duración · curva | Prompt listo |
|---|---|---|---|---|---|
| 1 | **Crossfade** / Fundido cruzado | Fundido | Cambios sin relación espacial: tabs, estados | 200–300 ms · ease-out | "Crossfade de 300 ms entre pantallas, opacity 0→1, ease-out" |
| 2 | **Push** / Empuje lateral | Desplazamiento | Navegación jerárquica adelante/atrás | 300–350 ms · emphasized | "Push horizontal: la nueva pantalla entra desde la derecha y empuja a la anterior, 350 ms" |
| 3 | **Cover (slide over)** / Deslizar encima | Desplazamiento | Pantalla nueva sobre la actual sin perder contexto | 350 ms · emphasized | "La nueva pantalla se desliza encima de la actual, que se queda quieta y se oscurece un 20 %" |
| 4 | **Reveal (uncover)** / Descubrir | Desplazamiento | Cerrar algo y volver a lo que había debajo | 300 ms · ease-in | "La pantalla actual sale hacia abajo y deja ver la siguiente debajo" |
| 5 | **Shared element** / Elemento compartido | Espacial | Lista → detalle con la misma imagen/título | 400–450 ms · emphasized | "Shared element transition: la imagen de la card se transforma en el hero de la página de detalle" |
| 6 | **Container transform** / Transformar contenedor | Espacial | Una card o FAB se convierte en la pantalla completa | 400–500 ms · emphasized | "Container transform de Material: la card se expande hasta ocupar toda la pantalla" |
| 7 | **Zoom (scale)** / Escalado | Espacial | Entrar "dentro" de algo, abrir apps/secciones | 300 ms · ease-out | "Zoom-in: la nueva pantalla entra con scale 0.92→1 y fade" |
| 8 | **Bottom sheet / Modal** / Hoja inferior | Superposición | Tareas cortas, filtros, confirmaciones | spring (stiffness 300, damping 30) | "Bottom sheet que sube con spring (stiffness 300, damping 30) y fondo con blur" |
| 9 | **Stagger** / Escalonado | Coreografía | Listas y grids que aparecen | 40 ms entre ítems · ease-out | "Los elementos de la lista aparecen escalonados, 40 ms de delay entre cada uno, translateY 12px→0" |
| 10 | **Parallax** / Paralaje | Desplazamiento | Onboarding, carruseles con fondo | 450 ms · emphasized | "Transición con parallax: el fondo se mueve al 50 % de la velocidad del contenido" |
| 11 | **Circular reveal** / Revelado circular | Máscara | Cambio de tema, acción desde un botón concreto | 500 ms · ease-in-out | "Reveal circular con clip-path que se expande desde el punto del clic" |
| 12 | **Wipe** / Barrido | Máscara | Cambios de sección con carácter de marca | 600 ms · ease-in-out | "Wipe horizontal: una barra de color barre la pantalla y descubre la nueva" |
| 13 | **3D flip** / Giro 3D | Espacial | Anverso/reverso de una tarjeta, ajustes de un widget | 500 ms · ease-in-out | "Flip 3D en el eje Y, perspective 1000px, 500 ms" |
| 14 | **Blur through** / Desenfoque | Fundido | Cambios de contexto suaves, overlays | 350 ms · ease-out | "La pantalla saliente se desenfoca (blur 0→12px) mientras entra la nueva" |
| 15 | **Skeleton → content** / Esqueleto a contenido | Carga | Datos que tardan > 300 ms | shimmer 1.2 s loop · fade 200 ms | "Skeleton loading con shimmer que hace crossfade al contenido real" |
| 16 | **Curtain (page overlay)** / Cortina | Superposición | Cambio de ruta en webs editoriales/landing | 700–900 ms total · ease-in-out | "Cortina a pantalla completa que sube, cambia de ruta y vuelve a bajar (estilo Barba.js/GSAP)" |

## Tokens de movimiento

Define estos tokens una vez (CSS variables o constantes TS) y no uses valores sueltos:

```css
:root {
  --dur-fast: 150ms;   /* micro-interacciones, hover, reduced motion */
  --dur-base: 300ms;   /* fade, push, zoom */
  --dur-slow: 450ms;   /* shared element, container transform */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);        /* entradas */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);             /* salidas */
  --ease-emphasized: cubic-bezier(0.2, 0, 0, 1);     /* movimiento espacial (Material 3) */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
}
```

Spring por defecto (Motion): `{ type: "spring", stiffness: 300, damping: 30 }`.

## Reglas de calidad (checklist)

- [ ] **Rápidas:** 200–400 ms para la mayoría. Más de 500 ms solo en momentos de marca (wipe, curtain).
- [ ] **Nunca `linear`** salvo en loops (shimmer, spinners). Ease-out al entrar, ease-in al salir.
- [ ] **Con propósito:** cada transición explica una relación espacial o de estado. Si solo decora, fuera.
- [ ] **Coherentes:** la misma acción usa siempre la misma transición; la navegación atrás invierte la de ida.
- [ ] **Solo `transform`, `opacity`, `clip-path` y `filter`** — nunca animar `width/height/top/left` (usa FLIP con transform).
- [ ] **Interrumpibles:** un segundo toque durante la animación no rompe el estado (AnimatePresence `mode="wait"` o cancelar la animación anterior).
- [ ] **`prefers-reduced-motion`:** sustituir por un fade de `--dur-fast`, nunca eliminar el feedback del todo.
- [ ] **Foco y accesibilidad:** al cambiar de pantalla, mover el foco al encabezado nuevo; modales con focus trap y `Esc`.
- [ ] **Sin layout shift** al terminar: el estado final coincide exactamente con el layout real.

Al terminar, informa al usuario qué transición elegiste, por qué, y los valores (duración, curva) para que pueda pedir ajustes por nombre.

## Kit ya implementado en este repo (úsalo antes de escribir código nuevo)

Las transiciones **espaciales** y de **máscara** existen como código listo, sin dependencias (Web Animations API + `flushSync`). Demo en `/transiciones`.

- `src/hooks/useMorph.ts` → **Shared element** y **Container transform**. Marca el elemento en ambos estados con el mismo `data-morph="<id>"` y llama `morph(id, () => setState(...))`. Los hijos con `data-morph-content` aparecen con fade al final.
- `src/hooks/useScreenTransition.ts` + `src/components/transitions/TransitionStage.tsx` → **Zoom**, **3D flip**, **Circular reveal** y **Wipe**. Envuelve la pantalla en `<TransitionStage transition={t}>` y llama `t.run("zoom" | "flip" | "circle" | "wipe", () => setState(...), { reverse, origin, color })`.
- `src/lib/motion.ts` → tokens `duration` / `easing` y `prefersReducedMotion()`.
- Ejemplos de uso de cada una: `src/components/transitions/TransitionsDemo.tsx`.

Limitación: `useScreenTransition` usa una copia estática (clon del DOM) de la pantalla saliente; vídeos, canvas o inputs en la pantalla vieja se ven congelados durante la transición.

## Recetas

Las implementaciones de las 16 (Motion para React, CSS puro y View Transitions API) están en [`references/recipes.md`](references/recipes.md). Léelo antes de escribir código.
