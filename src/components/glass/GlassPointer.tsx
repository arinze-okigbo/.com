"use client";

import { useEffect } from "react";

/** Glass surfaces that react to the pointer. Nothing else ever does. */
export const GLASS_SURFACES =
  ".header-inner, .glass-photo, .min-card, .min-cta, .min-pay, .header-contact";
/** Surfaces that may also tilt (cards and photo frames only, 2deg max). */
const TILT_SURFACES = ".glass-photo, .min-card";
const MAX_TILT_DEG = 2;

/**
 * Tiny client island: one passive pointermove listener on the document,
 * rAF-throttled, writing --mx/--my (px, element-relative) and, for cards, an
 * axis-angle tilt (--tax/--tay/--taa) onto the single glass surface under a
 * fine pointer. CSS turns those into a translated highlight and `rotate`, so
 * only compositor properties animate. There is no global cursor.
 *
 * Off entirely for touch (no hover/fine pointer), reduced motion and reduced
 * transparency, where the surfaces simply stay in their static state.
 */
export function GlassPointer() {
  useEffect(() => {
    const mq = (q: string) => window.matchMedia(q).matches;
    if (
      typeof window.matchMedia !== "function" ||
      !mq("(hover: hover) and (pointer: fine)") ||
      mq("(prefers-reduced-motion: reduce)") ||
      mq("(prefers-reduced-transparency: reduce)")
    )
      return;

    let active: HTMLElement | null = null;
    let frame = 0;
    let lastX = 0;
    let lastY = 0;
    let lastTarget: EventTarget | null = null;

    const release = (el: HTMLElement | null) => {
      if (!el) return;
      el.removeAttribute("data-glass-hot");
      el.style.removeProperty("--taa");
    };

    const paint = () => {
      frame = 0;
      const t = lastTarget instanceof Element ? lastTarget : null;
      const el = t?.closest<HTMLElement>(GLASS_SURFACES) ?? null;
      if (el !== active) {
        release(active);
        active = el;
      }
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = lastX - r.left;
      const y = lastY - r.top;
      el.style.setProperty("--mx", `${x.toFixed(1)}px`);
      el.style.setProperty("--my", `${y.toFixed(1)}px`);
      el.setAttribute("data-glass-hot", "");
      if (el.matches(TILT_SURFACES)) {
        // Normalised -1..1 from the centre; rotate about an axis in the plane.
        const nx = (x / r.width) * 2 - 1;
        const ny = (y / r.height) * 2 - 1;
        const mag = Math.min(1, Math.hypot(nx, ny));
        el.style.setProperty("--tax", (-ny).toFixed(3));
        el.style.setProperty("--tay", nx.toFixed(3));
        el.style.setProperty("--taa", `${(mag * MAX_TILT_DEG).toFixed(2)}deg`);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      lastX = e.clientX;
      lastY = e.clientY;
      lastTarget = e.target;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      lastTarget = null;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      if (frame) cancelAnimationFrame(frame);
      release(active);
    };
  }, []);

  return null;
}
