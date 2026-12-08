"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Pinned scroll scene: a giant line of text slides right-to-left while media tiles
 * and glossy 3D cubes rise past at different speeds (near = fast and sharp,
 * far = slow and soft), giving depth.
 */

type Item = {
  kind: "tile" | "cube";
  left: string; // % of the stage
  top: string;
  size: number; // px width (tile) or edge (cube)
  speed: number; // parallax strength, higher = nearer
  front?: boolean; // render in front of the text
  blur?: number;
  spin?: number; // cube spin seconds
  art?: number; // which tile artwork
};

const items: Item[] = [
  { kind: "tile", left: "3%", top: "28%", size: 150, speed: 1.1, art: 0 },
  { kind: "tile", left: "22%", top: "6%", size: 140, speed: 0.7, art: 1, blur: 1 },
  { kind: "cube", left: "35%", top: "30%", size: 90, speed: 1.3, spin: 16 },
  { kind: "cube", left: "13%", top: "62%", size: 50, speed: 0.5, blur: 2, spin: 12 },
  { kind: "tile", left: "8%", top: "92%", size: 190, speed: 1.4, art: 2, front: true },
  { kind: "cube", left: "20%", top: "86%", size: 46, speed: 0.6, blur: 3, spin: 10 },
  { kind: "tile", left: "84%", top: "14%", size: 190, speed: 0.9, art: 3 },
  { kind: "tile", left: "67%", top: "52%", size: 160, speed: 1.6, art: 4, front: true },
  { kind: "cube", left: "80%", top: "56%", size: 110, speed: 1.8, front: true, spin: 18 },
  { kind: "cube", left: "60%", top: "72%", size: 26, speed: 0.4, blur: 1, spin: 8 },
  { kind: "tile", left: "88%", top: "84%", size: 170, speed: 1.2, art: 5 },
  { kind: "tile", left: "48%", top: "4%", size: 120, speed: 0.55, art: 6, blur: 2 },
];

/* Coded "photo" artwork: moody gradients with a product detail, in brand colours */
const arts = [
  { bg: "radial-gradient(120% 80% at 30% 20%, #e8fef4, #9ffad0 35%, #2e7654 80%)", label: "LMS", glyph: "▶" },
  { bg: "linear-gradient(160deg, #1b1f1d, #2f855d 45%, #92f9c9 70%, #262c29)", label: "Campus", glyph: "●" },
  { bg: "radial-gradient(90% 90% at 70% 30%, #ff9ed1, #64f7b2 45%, #202523 85%)", label: "Adya", glyph: "◉" },
  { bg: "linear-gradient(180deg, #dbfded, #b4fbda 40%, #a9fad4 70%, #e7fef3)", label: "Placements", glyph: "✦" },
  { bg: "radial-gradient(100% 80% at 30% 70%, #ffffff, #dae5e0 35%, #5c7368 75%, #111)", label: "CMS", glyph: "▦" },
  { bg: "linear-gradient(140deg, #2f3633, #ff3d8b 45%, #56f6ab 75%, #151917)", label: "WinGrid", glyph: "↗" },
  { bg: "linear-gradient(200deg, #0d2a26, #3ddc97 50%, #0b1514)", label: "Insights", glyph: "▲" },
];

function Tile({ art, size }: { art: number; size: number }) {
  const a = arts[art % arts.length];
  return (
    <div
      className="relative overflow-hidden rounded-[6px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]"
      style={{ width: size, height: size * 1.3, background: a.bg }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_30%_15%,rgba(255,255,255,0.35),transparent_70%)]" />
      <span className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 text-[28px] text-white/80 mix-blend-overlay">
        {a.glyph}
      </span>
      <span className="absolute bottom-2 left-2 rounded-[3px] bg-black/30 px-1.5 py-0.5 text-[9px] font-medium text-white/90 backdrop-blur">
        {a.label}
      </span>
    </div>
  );
}

function Cube({ size, spin }: { size: number; spin: number }) {
  return (
    <div style={{ perspective: 600 }}>
      <div className="cube" style={{ "--s": `${size}px`, "--spin": `${spin}s` } as React.CSSProperties}>
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

export default function ScrollMarquee() {
  const wrapRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wrap = wrapRef.current;
    const text = textRef.current;
    if (!wrap || !text) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: wrap, start: "top top", end: "bottom bottom", scrub: 1 },
      });
      // Text slides from off the right edge to past the left edge, drifting up a little
      tl.fromTo(
        text,
        { x: () => window.innerWidth * 0.75, y: 60 },
        { x: () => -(text.scrollWidth - window.innerWidth * 0.25), y: -30 },
        0
      );
      // Each item rises at its own speed
      const k = window.innerWidth < 768 ? 0.4 : 1;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const s = items[i].speed * k;
        tl.fromTo(el, { y: 680 * s }, { y: -110 * s }, 0);
      });
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrapRef} aria-label="Tejiq.ai in motion" className="relative h-[150vh] bg-ink md:h-[200vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* items behind the text */}
        {items.map((it, i) =>
          it.front ? null : (
            <div
              key={i}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="absolute origin-top-left will-change-transform max-md:scale-[0.55]"
              style={{ left: it.left, top: it.top, filter: it.blur ? `blur(${it.blur}px)` : undefined, opacity: it.blur ? 0.75 : 1 }}
            >
              {it.kind === "tile" ? <Tile art={it.art ?? 0} size={it.size} /> : <Cube size={it.size} spin={it.spin ?? 14} />}
            </div>
          )
        )}

        {/* giant sliding line */}
        <div className="absolute inset-x-0 top-1/2 z-10 -translate-y-1/2">
          <p
            ref={textRef}
            className="w-max whitespace-nowrap font-display text-[clamp(4rem,12vw,11rem)] font-medium leading-none tracking-[-0.05em] text-white will-change-transform"
          >
            Tejiq.ai Train, Place, Sell &amp; Call
          </p>
        </div>

        {/* items in front of the text */}
        {items.map((it, i) =>
          it.front ? (
            <div
              key={i}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="absolute z-20 origin-top-left will-change-transform max-md:scale-[0.55]"
              style={{ left: it.left, top: it.top }}
            >
              {it.kind === "tile" ? <Tile art={it.art ?? 0} size={it.size} /> : <Cube size={it.size} spin={it.spin ?? 14} />}
            </div>
          ) : null
        )}
      </div>
    </section>
  );
}
