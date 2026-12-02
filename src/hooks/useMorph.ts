"use client";

import { useCallback, useRef } from "react";
import { flushSync } from "react-dom";
import { duration, easing, prefersReducedMotion } from "@/lib/motion";

interface Snapshot {
  rect: DOMRect;
  radius: number;
}

export interface MorphOptions {
  duration?: number;
  easing?: string;
  /** Delay (ms) before `[data-morph-content]` children of the target fade in. */
  contentDelay?: number;
}

const byId = (id: string) =>
  document.querySelector<HTMLElement>(`[data-morph="${CSS.escape(id)}"]`);

const radiusOf = (el: HTMLElement) =>
  parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;

/**
 * Shared element / container transform (FLIP).
 *
 * Mark the element in both states with the same `data-morph="<id>"`, then call
 * `morph(id, () => setState(...))`. The element that exists after the update
 * animates from where the old one was, using only transform + border-radius.
 * Children marked `data-morph-content` fade in once the shape has mostly settled.
 */
export function useMorph() {
  const running = useRef<Animation[]>([]);

  return useCallback(
    (id: string, update: () => void, options: MorphOptions = {}) => {
      running.current.forEach((a) => a.finish());
      running.current = [];

      const source = byId(id);
      const first: Snapshot | null = source
        ? { rect: source.getBoundingClientRect(), radius: radiusOf(source) }
        : null;

      flushSync(update);

      const target = byId(id);
      if (!first || !target || prefersReducedMotion()) return;

      const last = target.getBoundingClientRect();
      if (!last.width || !last.height) return;

      const dx = first.rect.left - last.left;
      const dy = first.rect.top - last.top;
      const sx = first.rect.width / last.width;
      const sy = first.rect.height / last.height;
      const dur = options.duration ?? duration.slow;

      running.current.push(
        target.animate(
          [
            {
              transformOrigin: "top left",
              transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
              borderRadius: `${first.radius / sx}px / ${first.radius / sy}px`,
            },
            {
              transformOrigin: "top left",
              transform: "none",
              borderRadius: `${radiusOf(target)}px`,
            },
          ],
          { duration: dur, easing: options.easing ?? easing.emphasized },
        ),
      );

      target.querySelectorAll<HTMLElement>("[data-morph-content]").forEach((el) => {
        running.current.push(
          el.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: duration.base,
            delay: options.contentDelay ?? dur * 0.45,
            easing: easing.out,
            fill: "backwards",
          }),
        );
      });
    },
    [],
  );
}
