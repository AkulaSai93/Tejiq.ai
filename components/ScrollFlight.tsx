"use client";

import { useEffect } from "react";

/**
 * Scroll-driven hand-off between the hero and the Benefits section (desktop only).
 * Each hero card marked data-fly={n} travels, scales and lands on the Benefits
 * slot marked data-land={n}, then cross-fades into that card's own visual.
 */
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function ScrollFlight() {
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let flys: HTMLElement[] = [];
    let lands: HTMLElement[] = [];
    let fades: HTMLElement[] = [];
    let origins: { x: number; y: number; w: number; h: number }[] = [];
    let enabled = false;
    let raf = 0;

    const reset = () => {
      flys.forEach((el) => {
        el.style.transform = "";
        el.style.opacity = "";
        el.style.removeProperty("--tilt-k");
      });
      lands.forEach((el) => (el.style.opacity = ""));
      fades.forEach((el) => (el.style.opacity = ""));
    };

    const update = () => {
      raf = 0;
      if (!enabled) return;
      const y = window.scrollY;
      const vh = window.innerHeight;

      fades.forEach((el) => (el.style.opacity = String(1 - clamp(y / (vh * 0.25)))));

      // The flight finishes when the Benefits cards sit comfortably in view
      const first = lands[0]?.getBoundingClientRect();
      if (!first) return;
      const endY = Math.max(1, first.top + y - vh * 0.32);

      flys.forEach((el, i) => {
        const land = lands[i];
        const o = origins[i];
        if (!land || !o) return;
        const lr = land.getBoundingClientRect();
        const p = clamp((y / endY) * 1.12 - i * 0.03);
        const e = ease(p);

        const s1 = Math.min((lr.width * 0.86) / o.w, (lr.height * 0.86) / o.h, 1.35);
        const tx = lr.left + window.scrollX + (lr.width - o.w * s1) / 2;
        const ty = lr.top + y + (lr.height - o.h * s1) / 2;
        const s = 1 + (s1 - 1) * e;

        el.style.setProperty("--tilt-k", String(1 - e));
        el.style.transform = `translate3d(${(tx - o.x) * e}px, ${(ty - o.y) * e}px, 0) scale(${s})`;
        // Dim mid-flight (passing behind the About text), full on arrival, then hand off
        const dim = 1 - 0.5 * Math.sin(Math.PI * clamp(p / 0.85));
        el.style.opacity = String(p < 0.93 ? dim : 1 - (p - 0.93) / 0.07);
        land.style.opacity = String(clamp((p - 0.9) / 0.1));
      });
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const measure = () => {
      flys = [...document.querySelectorAll<HTMLElement>("[data-fly]")].sort(
        (a, b) => Number(a.dataset.fly) - Number(b.dataset.fly)
      );
      lands = [...document.querySelectorAll<HTMLElement>("[data-land]")].sort(
        (a, b) => Number(a.dataset.land) - Number(b.dataset.land)
      );
      fades = [...document.querySelectorAll<HTMLElement>("[data-fly-fade]")];

      reset();
      enabled = desktop.matches && !reduced.matches && flys.length > 0;
      if (!enabled) return;

      origins = flys.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height };
      });
      update();
    };

    measure();
    // Re-measure once the hero entrance animation and web font have settled
    const settle = window.setTimeout(measure, 2300);
    document.fonts?.ready.then(measure);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    desktop.addEventListener("change", measure);
    return () => {
      window.clearTimeout(settle);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      desktop.removeEventListener("change", measure);
      enabled = false;
      reset();
    };
  }, []);

  return null;
}
