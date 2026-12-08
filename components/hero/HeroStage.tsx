"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Pinned 3D backdrop shared by the hero and the About statement.
 * As the page scrolls the scene stays put while:
 *  - the glossy sphere glides down and left, the planet arc swings round
 *  - fluted glass bends both shapes harder and harder (SVG displacement)
 *  - the navy wash lifts into a lighter steel blue
 *  - the hero copy drifts away and the next section rises over the scene
 */

const RING_MASK =
  "radial-gradient(circle closest-side, transparent calc(100% - 2.5px), #000 calc(100% - 1px), #000 100%, transparent 100%)";

// One flute of the displacement map: red ramps 0→255 across, green stays neutral
const FLUTE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='32' height='10' preserveAspectRatio='none'><defs><linearGradient id='g'><stop offset='0' stop-color='rgb(0,128,0)'/><stop offset='1' stop-color='rgb(255,128,0)'/></linearGradient></defs><rect width='32' height='10' fill='url(#g)'/></svg>"
  );

function Sphere() {
  return (
    <div className="relative aspect-square w-full">
      <div className="absolute -inset-[12%] rounded-full bg-[radial-gradient(circle_at_70%_30%,rgba(127,248,192,0.18),transparent_60%)] blur-2xl" />
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 72% 22%, rgba(193,252,224,0.55) 0%, rgba(96,195,148,0.25) 9%, transparent 24%)," +
            "radial-gradient(circle at 50% 55%, #1b201e 0%, #101312 55%, #080a09 100%)",
          boxShadow:
            "inset -14px 18px 40px -6px rgba(155,250,206,0.45), inset 30px -40px 80px rgba(0,0,0,0.85), 0 60px 120px -40px rgba(0,0,0,0.9)",
        }}
      />
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "conic-gradient(from 40deg, transparent 0deg, rgba(203,252,229,0.9) 80deg, transparent 170deg, transparent 360deg)",
          WebkitMask: RING_MASK,
          mask: RING_MASK,
        }}
      />
    </div>
  );
}

function PlanetArc() {
  return (
    <div className="relative aspect-square w-full">
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle at 60% 60%, #0c0e0d 40%, #151917 75%, #282f2c 100%)",
          boxShadow:
            "inset 18px 22px 30px -10px rgba(174,251,215,0.55), inset 50px 70px 120px -30px rgba(88,223,160,0.35), -30px -30px 120px -40px rgba(117,248,187,0.45)",
        }}
      />
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "conic-gradient(from 250deg, transparent 0deg, rgba(227,254,241,0.95) 60deg, rgba(146,249,201,0.5) 95deg, transparent 140deg)",
          WebkitMask: RING_MASK,
          mask: RING_MASK,
        }}
      />
    </div>
  );
}

const STRIPES =
  "repeating-linear-gradient(90deg, rgba(255,255,255,0) 0px, rgba(255,255,255,0.05) 7px, rgba(0,0,0,0.28) 15px, rgba(255,255,255,0) 16px)";

export default function HeroStage({ children }: { children: React.ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const shapesRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  const planetRef = useRef<HTMLDivElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);
  const liftRef = useRef<HTMLDivElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const shapes = shapesRef.current!;
    const disp = dispRef.current!;
    const bend = { v: 0 };
    const maxBend = window.innerWidth < 768 ? 28 : 55;

    // Only run the (costly) filter while there is something to bend
    const applyBend = () => {
      disp.setAttribute("scale", bend.v.toFixed(1));
      shapes.style.filter = bend.v > 0.5 ? "url(#hero-flutes)" : "none";
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: stageRef.current, start: "top top", end: "bottom bottom", scrub: 0.8 },
      });

      tl.to(sphereRef.current, { xPercent: -95, yPercent: 120, scale: 1.3, duration: 0.6, ease: "power1.inOut" }, 0)
        .to(planetRef.current, { rotate: -22, xPercent: -14, yPercent: -12, duration: 0.6, ease: "power1.inOut" }, 0)
        .to(bend, { v: maxBend, duration: 0.45, onUpdate: applyBend }, 0.05)
        .to(glassRef.current, { opacity: 0.9, duration: 0.4 }, 0.05)
        .to(liftRef.current, { opacity: 1, duration: 0.5 }, 0.1);

      // Hero copy eases away as the scene takes over
      gsap.to("[data-hero-copy]", {
        opacity: 0,
        y: -60,
        ease: "none",
        scrollTrigger: { trigger: stageRef.current, start: "top top", end: "+=55%", scrub: 0.6 },
      });
    }, stageRef);

    return () => {
      ctx.revert();
      shapes.style.filter = "none";
    };
  }, []);

  return (
    <div ref={stageRef} className="relative">
      {/* Fluted-glass refraction filter */}
      <svg aria-hidden className="absolute h-0 w-0">
        <filter id="hero-flutes" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage href={FLUTE} x="0" y="0" width="32" height="10" preserveAspectRatio="none" result="flute" />
          <feTile in="flute" result="tiles" />
          <feDisplacementMap ref={dispRef} in="SourceGraphic" in2="tiles" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      {/* ---------- Pinned scene ---------- */}
      <div aria-hidden className="pointer-events-none sticky top-0 z-0 -mb-[100svh] h-[100svh] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_20%_0%,#282f2c_0%,#161a18_45%,#0c0e0d_100%)]" />

        {/* lighter steel-blue wash that rises with scroll */}
        <div
          ref={liftRef}
          className="absolute inset-0 opacity-0"
          style={{ background: "radial-gradient(110% 90% at 35% 55%, #4f9876 0%, #2f6f51 40%, #2a302d 75%, #1b1f1d 100%)" }}
        />

        <div className="animate-fade absolute -left-[10%] -top-[20%] h-[80%] w-[55%] rotate-[24deg] rounded-[50%] bg-[linear-gradient(90deg,transparent,rgba(98,247,177,0.28)_45%,rgba(174,251,215,0.3)_55%,transparent)] blur-[50px]" />

        {/* shapes: this layer gets bent by the flutes */}
        <div ref={shapesRef} className="absolute inset-0">
          <div
            className="animate-rise absolute -top-[14vw] right-[2vw] w-[36vw] min-w-[260px] max-w-[560px] md:-top-[10vw]"
            style={{ animationDelay: "0.2s" }}
          >
            <div ref={sphereRef}>
              <div className="animate-float" style={{ animationDuration: "9s" }}>
                <div data-depth="0.6">
                  <Sphere />
                </div>
              </div>
            </div>
          </div>

          <div
            className="animate-rise absolute -bottom-[58vw] -right-[36vw] w-[95vw] min-w-[620px] md:-bottom-[62vw] md:-right-[30vw]"
            style={{ animationDelay: "0.35s" }}
          >
            <div ref={planetRef}>
              <div data-depth="0.25">
                <PlanetArc />
              </div>
            </div>
          </div>
        </div>

        {/* ribbed glass: left panel at rest, spreads over everything on scroll */}
        <div
          className="absolute inset-y-0 left-0 w-[62%] opacity-70"
          style={{
            background: STRIPES,
            WebkitMask: "linear-gradient(90deg, #000 0%, #000 45%, transparent 100%), linear-gradient(180deg, #000 0%, transparent 85%)",
            WebkitMaskComposite: "source-in",
            maskImage: "linear-gradient(90deg, #000 0%, #000 45%, transparent 100%), linear-gradient(180deg, #000 0%, transparent 85%)",
            maskComposite: "intersect",
          }}
        />
        <div ref={glassRef} className="absolute inset-0 opacity-0" style={{ background: STRIPES }} />
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}
