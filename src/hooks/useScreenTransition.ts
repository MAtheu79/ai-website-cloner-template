"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { duration, easing, prefersReducedMotion } from "@/lib/motion";

export type ScreenTransitionKind = "zoom" | "flip" | "circle" | "wipe";

export interface ScreenTransitionOptions {
  /** Play the mirrored version (going back). */
  reverse?: boolean;
  /** Circle origin in px, relative to the stage. Defaults to the stage centre. */
  origin?: { x: number; y: number };
  /** Wipe bar colour (any CSS colour). Defaults to the theme primary. */
  color?: string;
}

export interface ScreenTransition {
  /** Callback ref for the clipping frame (<TransitionStage> wires it up). */
  setStage: (el: HTMLDivElement | null) => void;
  /** Callback ref for the element holding the current screen. */
  setLive: (el: HTMLDivElement | null) => void;
  run: (
    kind: ScreenTransitionKind,
    update: () => void,
    options?: ScreenTransitionOptions,
  ) => Promise<void>;
}

/** Holds the DOM handles and runs transitions; one stable instance per hook call. */
class ScreenTransitionController implements ScreenTransition {
  private stage: HTMLDivElement | null = null;
  private live: HTMLDivElement | null = null;
  private cleanup: (() => void) | null = null;

  setStage = (el: HTMLDivElement | null) => {
    this.stage = el;
  };

  setLive = (el: HTMLDivElement | null) => {
    this.live = el;
  };

  run: ScreenTransition["run"] = async (kind, update, options = {}) => {
    this.cleanup?.();

    const stage = this.stage;
    const live = this.live;
    if (!stage || !live) {
      update();
      return;
    }

    const ghost = live.cloneNode(true) as HTMLDivElement;
    ghost.setAttribute("aria-hidden", "true");
    ghost.inert = true;
    Object.assign(ghost.style, { position: "absolute", inset: "0", pointerEvents: "none" });
    stage.appendChild(ghost);

    flushSync(update);

    const anims: Animation[] = [];
    let bar: HTMLDivElement | null = null;
    const done = () => {
      anims.forEach((a) => a.cancel());
      ghost.remove();
      bar?.remove();
      live.style.position = "";
      live.style.zIndex = "";
      if (this.cleanup === done) this.cleanup = null;
    };
    this.cleanup = done;

    const animate = (el: Element, kf: Keyframe[], opts: KeyframeAnimationOptions) => {
      const a = el.animate(kf, { fill: "both", ...opts });
      anims.push(a);
      return a.finished;
    };
    const dir = options.reverse ? -1 : 1;

    try {
      if (prefersReducedMotion()) {
        await animate(ghost, [{ opacity: 1 }, { opacity: 0 }], { duration: duration.fast });
      } else if (kind === "zoom") {
        await Promise.all([
          animate(
            ghost,
            [
              { opacity: 1, transform: "scale(1)" },
              { opacity: 0, transform: `scale(${options.reverse ? 0.92 : 1.06})` },
            ],
            { duration: 220, easing: easing.in },
          ),
          animate(
            live,
            [
              { opacity: 0, transform: `scale(${options.reverse ? 1.06 : 0.92})` },
              { opacity: 1, transform: "scale(1)" },
            ],
            { duration: duration.base, easing: easing.out },
          ),
        ]);
      } else if (kind === "flip") {
        const half = 250;
        await Promise.all([
          animate(
            ghost,
            [
              { transform: "perspective(1000px) rotateY(0deg)" },
              { transform: `perspective(1000px) rotateY(${90 * dir}deg)` },
            ],
            { duration: half, easing: easing.in },
          ),
          animate(
            live,
            [
              { transform: `perspective(1000px) rotateY(${-90 * dir}deg)` },
              { transform: "perspective(1000px) rotateY(0deg)" },
            ],
            { duration: half, delay: half, easing: easing.out },
          ),
        ]);
      } else if (kind === "circle") {
        stage.insertBefore(ghost, live);
        live.style.position = "relative";
        live.style.zIndex = "1";
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        const { x, y } = options.origin ?? { x: w / 2, y: h / 2 };
        const r = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
        await animate(
          live,
          [
            { clipPath: `circle(0px at ${x}px ${y}px)` },
            { clipPath: `circle(${r}px at ${x}px ${y}px)` },
          ],
          { duration: 520, easing: easing.inOut },
        );
      } else {
        bar = document.createElement("div");
        Object.assign(bar.style, {
          position: "absolute",
          inset: "0",
          zIndex: "2",
          pointerEvents: "none",
          background: options.color ?? "var(--primary)",
        });
        stage.appendChild(bar);
        await animate(
          bar,
          [{ transform: `translateX(${-101 * dir}%)` }, { transform: "translateX(0)" }],
          { duration: 300, easing: easing.inOut },
        );
        ghost.remove();
        await animate(
          bar,
          [{ transform: "translateX(0)" }, { transform: `translateX(${101 * dir}%)` }],
          { duration: 300, easing: easing.inOut },
        );
      }
    } catch {
      // Cancelled by a newer run; that run already cleaned up.
      return;
    }
    done();
  };
}

/**
 * Screen-to-screen transitions for content rendered inside <TransitionStage>.
 *
 * Before the update, the current screen is cloned as a static, inert snapshot;
 * the update is committed synchronously, and then the snapshot (old screen) and
 * the live element (new screen) are animated against each other. A new run
 * finishes any transition still in progress.
 */
export function useScreenTransition(): ScreenTransition {
  const [controller] = useState(() => new ScreenTransitionController());
  return controller;
}
