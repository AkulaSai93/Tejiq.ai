"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Site-wide motion layer (GSAP + ScrollTrigger + Lenis), driven by data attributes:
 *  - [data-split]        masked word / character reveals (see SplitText)
 *  - [data-parallax="n"] scroll parallax, moves n px either side of centre
 *  - [data-magnetic]     element leans toward the cursor
 *  - [data-depth="n"]    hero cards drift with the mouse, n = strength
 *  - [data-stagger]      children rise in one after another on scroll
 * Plus Lenis smooth scrolling and a scroll progress bar.
 */
export default function Motion() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(".split-in", { yPercent: 0, opacity: 1, rotate: 0 });
      return;
    }

    /* ---------- Smooth scroll ---------- */
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Smooth in-page anchor links
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      const target = id === "#" ? 0 : document.querySelector<HTMLElement>(id);
      if (target === null) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -70, duration: 1.4 });
    };
    document.addEventListener("click", onClick);

    const ctx = gsap.context(() => {
      /* ---------- Split text reveals ---------- */
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const chars = el.dataset.split === "chars";
        const now = el.hasAttribute("data-split-now");
        gsap.fromTo(
          el.querySelectorAll(".split-in"),
          { yPercent: 115, rotate: chars ? 10 : 4, opacity: 0 },
          {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            duration: chars ? 1.1 : 1,
            ease: "power4.out",
            stagger: chars ? 0.022 : 0.055,
            delay: now ? 0.15 : 0,
            scrollTrigger: now ? undefined : { trigger: el, start: "top 88%" },
          }
        );
      });

      /* ---------- Staggered children ---------- */
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
        gsap.from(el.children, {
          y: 70,
          opacity: 0,
          scale: 0.96,
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      /* ---------- Scroll parallax ---------- */
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const n = Number(el.dataset.parallax) || 60;
        gsap.fromTo(
          el,
          { y: n },
          { y: -n, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });

      /* ---------- Progress bar ---------- */
      if (barRef.current) {
        gsap.fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } }
        );
      }
    });

    /* ---------- Magnetic buttons ---------- */
    const magnets = gsap.utils.toArray<HTMLElement>("[data-magnetic]").map((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.4);
      };
      const leave = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
      };
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      return () => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      };
    });

    /* ---------- Hero mouse depth ---------- */
    const depthEls = gsap.utils.toArray<HTMLElement>("[data-depth]").map((el) => ({
      d: Number(el.dataset.depth) || 1,
      x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
    }));
    const onMouse = (e: MouseEvent) => {
      if (window.scrollY > window.innerHeight) return;
      const mx = e.clientX / window.innerWidth - 0.5;
      const my = e.clientY / window.innerHeight - 0.5;
      depthEls.forEach((o) => {
        o.x(mx * 30 * o.d);
        o.y(my * 24 * o.d);
      });
    };
    window.addEventListener("mousemove", onMouse);

    // Layout can shift once fonts land
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      ctx.revert();
      magnets.forEach((off) => off());
      window.removeEventListener("mousemove", onMouse);
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-ember via-ember-soft to-white"
    />
  );
}
