# Recetas de transiciones

Convenciones:
- React: paquete `motion` (`npm i motion`, import desde `"motion/react"`). Si el proyecto ya usa `framer-motion`, la API es la misma con import desde `"framer-motion"`.
- `ease` en Motion se pasa como array de 4 números (equivalente a `cubic-bezier`).
- Next.js App Router: para transiciones entre rutas, envuelve `children` en un `template.tsx` (se remonta en cada navegación) o usa la View Transitions API.

```ts
// lib/motion.ts — tokens compartidos
export const dur = { fast: 0.15, base: 0.3, slow: 0.45 };
export const ease = {
  out: [0.22, 1, 0.36, 1],
  in: [0.4, 0, 1, 1],
  emphasized: [0.2, 0, 0, 1],
  inOut: [0.65, 0, 0.35, 1],
} as const;
export const spring = { type: "spring", stiffness: 300, damping: 30 } as const;
```

Patrón base para cambiar entre pantallas (lo usan 1, 2, 3, 4, 7, 10, 13, 14):

```tsx
"use client";
import { AnimatePresence, motion, type Variants } from "motion/react";

export function ScreenSwitch({ screenKey, variants, children }: {
  screenKey: string; variants: Variants; children: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={screenKey} variants={variants}
          initial="enter" animate="center" exit="exit" className="w-full">
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
```

---

## 1. Crossfade

```ts
const fade: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: dur.base, ease: ease.out } },
  exit: { opacity: 0, transition: { duration: dur.base * 0.6, ease: ease.in } },
};
```
View Transitions (sin JS de animación): `document.startViewTransition(() => updateDOM())` ya hace crossfade por defecto. En CSS: `::view-transition-old(root), ::view-transition-new(root) { animation-duration: 300ms; }`.

## 2. Push

```ts
// direction: 1 = adelante, -1 = atrás → pasar con `custom={direction}` en motion.div y AnimatePresence
const push: Variants = {
  enter: (d: number) => ({ x: `${d * 100}%` }),
  center: { x: 0, transition: { duration: 0.35, ease: ease.emphasized } },
  exit: (d: number) => ({ x: `${d * -100}%`, transition: { duration: 0.35, ease: ease.emphasized } }),
};
```

## 3. Cover (slide over)

La pantalla saliente no se mueve; solo se oscurece. La entrante va con `z-index` superior.
```ts
const cover: Variants = {
  enter: { x: "100%", zIndex: 2 },
  center: { x: 0, zIndex: 2, transition: { duration: 0.35, ease: ease.emphasized } },
  exit: { zIndex: 1, filter: "brightness(0.8)", transition: { duration: 0.35 } },
};
```

## 4. Reveal (uncover)

La entrante ya está debajo; la saliente se va.
```ts
const reveal: Variants = {
  enter: { zIndex: 1 },
  center: { zIndex: 1 },
  exit: { y: "100%", zIndex: 2, transition: { duration: dur.base, ease: ease.in } },
};
```

## 5. Shared element

Motion: mismo `layoutId` en ambas pantallas, dentro de un `LayoutGroup` o mismo árbol.
```tsx
// Lista
<motion.img layoutId={`photo-${item.id}`} src={item.src} className="h-16 w-16 rounded-lg" />
// Detalle
<motion.img layoutId={`photo-${item.id}`} src={item.src} className="h-64 w-full rounded-none"
  transition={{ duration: dur.slow, ease: ease.emphasized }} />
```
View Transitions (funciona entre rutas, también en Next.js con `next.config` `experimental.viewTransition` donde esté disponible — comprueba la doc local en `node_modules/next/dist/docs/`):
```css
.card-photo { view-transition-name: var(--vt-name); } /* nombre único por elemento, p. ej. photo-42 */
::view-transition-group(*) { animation-duration: 450ms; animation-timing-function: cubic-bezier(0.2, 0, 0, 1); }
```

## 6. Container transform

La card entera es el elemento compartido; el contenido interior hace fade.
```tsx
<motion.article layoutId={`card-${id}`} onClick={open} className="rounded-2xl bg-card p-4">…</motion.article>

<AnimatePresence>
  {openId && (
    <motion.article layoutId={`card-${openId}`} className="fixed inset-0 z-50 bg-card"
      transition={{ duration: 0.45, ease: ease.emphasized }}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.15 } }}>
        …contenido de detalle…
      </motion.div>
    </motion.article>
  )}
</AnimatePresence>
```
Pon `layout="position"` en textos hijos para que no se deformen durante el escalado.

## 7. Zoom

```ts
const zoom: Variants = {
  enter: { opacity: 0, scale: 0.92 },
  center: { opacity: 1, scale: 1, transition: { duration: dur.base, ease: ease.out } },
  exit: { opacity: 0, scale: 1.06, transition: { duration: dur.base * 0.7, ease: ease.in } },
};
```

## 8. Bottom sheet / modal

```tsx
<AnimatePresence>
  {open && (
    <>
      <motion.div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={close}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.div role="dialog" aria-modal="true"
        className="fixed inset-x-0 bottom-0 rounded-t-3xl bg-background p-6"
        initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
        transition={spring}
        drag="y" dragConstraints={{ top: 0 }} dragElastic={0.2}
        onDragEnd={(_, i) => { if (i.offset.y > 120 || i.velocity.y > 500) close(); }}>
        …
      </motion.div>
    </>
  )}
</AnimatePresence>
```
Con shadcn/ui ya existe `Drawer` (vaul) y `Sheet`: úsalos y ajusta solo la curva si el proyecto los tiene.

## 9. Stagger

```tsx
const list: Variants = { show: { transition: { staggerChildren: 0.04 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: dur.base, ease: ease.out } },
};
<motion.ul variants={list} initial="hidden" animate="show">
  {items.map((it) => <motion.li key={it.id} variants={item}>…</motion.li>)}
</motion.ul>
```
CSS puro: `li { animation: rise 300ms var(--ease-out) both; animation-delay: calc(var(--i) * 40ms); }` con `style="--i: n"` por ítem. Limita el stagger total a ~400 ms (para listas largas, solo los primeros 8–10 ítems).

## 10. Parallax

Capa de fondo al 50 % de la distancia del contenido.
```tsx
<motion.div className="absolute inset-0 bg-cover" style={{ backgroundImage: … }}
  initial={{ x: "50%" }} animate={{ x: 0 }} transition={{ duration: 0.45, ease: ease.emphasized }} />
<motion.div className="relative"
  initial={{ x: "100%" }} animate={{ x: 0 }} transition={{ duration: 0.45, ease: ease.emphasized }}>
  …contenido…
</motion.div>
```
La pantalla saliente: `exit={{ x: "-30%", opacity: 0.6 }}`.

## 11. Circular reveal

```ts
function circularReveal(el: HTMLElement, e: MouseEvent) {
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  const radius = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
  el.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
    { duration: 500, easing: "cubic-bezier(0.65, 0, 0.35, 1)" },
  );
}
```
Para cambio de tema claro/oscuro: envuélvelo en `document.startViewTransition()` y anima `::view-transition-new(root)` con ese `clip-path`.

## 12. Wipe

Una barra de color cruza; el cambio de contenido ocurre cuando cubre toda la pantalla.
```ts
async function wipe(overlay: HTMLElement, swap: () => void) {
  await overlay.animate({ transform: ["translateX(-100%)", "translateX(0)"] },
    { duration: 300, easing: "cubic-bezier(0.65,0,0.35,1)", fill: "forwards" }).finished;
  swap();
  await overlay.animate({ transform: ["translateX(0)", "translateX(100%)"] },
    { duration: 300, easing: "cubic-bezier(0.65,0,0.35,1)", fill: "forwards" }).finished;
}
```
Variante sin overlay: `clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)` en la pantalla entrante.

## 13. 3D flip

```tsx
<div style={{ perspective: 1000 }}>
  <motion.div animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.5, ease: ease.inOut }}
    style={{ transformStyle: "preserve-3d" }} className="relative">
    <div className="absolute inset-0 [backface-visibility:hidden]">Anverso</div>
    <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">Reverso</div>
  </motion.div>
</div>
```

## 14. Blur through

```ts
const blur: Variants = {
  enter: { opacity: 0, filter: "blur(12px)" },
  center: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.35, ease: ease.out } },
  exit: { opacity: 0, filter: "blur(12px)", transition: { duration: 0.25, ease: ease.in } },
};
```
`filter: blur` es caro en pantallas grandes: úsalo en zonas acotadas o en móvil con cuidado.

## 15. Skeleton → content

```css
.skeleton {
  background: linear-gradient(90deg, var(--muted) 25%, color-mix(in oklch, var(--muted), white 40%) 50%, var(--muted) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.2s linear infinite;
  border-radius: 8px;
}
@keyframes shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
```
```tsx
<AnimatePresence mode="wait">
  {isLoading
    ? <motion.div key="sk" exit={{ opacity: 0, transition: { duration: 0.15 } }}><SkeletonList /></motion.div>
    : <motion.div key="ct" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.2 } }}><List /></motion.div>}
</AnimatePresence>
```
El skeleton debe tener las mismas dimensiones que el contenido final (cero layout shift). Muéstralo solo si la carga supera ~300 ms. En Next.js, ponlo en `loading.tsx`.

## 16. Curtain (page overlay)

Next.js App Router: overlay en el layout + navegación programática.
```tsx
"use client";
import { useRouter } from "next/navigation";
import { animate } from "motion";

export function useCurtainNavigate(curtain: React.RefObject<HTMLDivElement | null>) {
  const router = useRouter();
  return async (href: string) => {
    const el = curtain.current; if (!el) return router.push(href);
    await animate(el, { y: ["100%", "0%"] }, { duration: 0.4, ease: ease.inOut });
    router.push(href);
    await new Promise((r) => setTimeout(r, 150)); // deja montar la nueva ruta
    await animate(el, { y: ["0%", "-100%"] }, { duration: 0.4, ease: ease.inOut });
  };
}
```
La cortina: `<div ref={curtain} className="pointer-events-none fixed inset-0 z-[100] translate-y-full bg-primary" />`.

---

## Reduced motion (obligatorio)

```tsx
import { MotionConfig } from "motion/react";
// En el layout raíz: respeta la preferencia del sistema en todas las animaciones de transform
<MotionConfig reducedMotion="user">{children}</MotionConfig>
```
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 150ms !important; animation-iteration-count: 1 !important; }
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
}
```
