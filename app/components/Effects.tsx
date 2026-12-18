"use client";

import { useEffect } from "react";

/**
 * Small page-wide interaction layer (no React re-renders):
 *  - `[data-inview]` elements get `data-shown` the first time they scroll into view.
 *  - `.spot` cards get a soft light that follows the pointer (--mx / --my).
 */
export default function Effects() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          (e.target as HTMLElement).dataset.shown = "true";
          io.unobserve(e.target);
        });
      },
      { threshold: 0.35 },
    );
    document.querySelectorAll("[data-inview]").forEach((el) => io.observe(el));

    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => io.disconnect();

    let frame = 0;
    let lastEvent: PointerEvent | null = null;
    const apply = () => {
      frame = 0;
      const e = lastEvent;
      if (!e) return;
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      lastEvent = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
}
