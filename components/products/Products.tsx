"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import { CmsVisual, CrmVisual, AgentVisual, PlacementVisual, CampusVisual } from "./visuals";
import SplitText from "@/components/SplitText";

/**
 * Light "sheet" section with a pinned card strip (desktop): each product card
 * starts small in the bottom-right corner of a flowing blue stage, grows to fill
 * the right half, then slides left to make room for the next one.
 * Phones and reduced-motion get a simple stacked list instead.
 */

type Showcase = {
  id: string;
  code: string;
  name: string;
  tag: string;
  body: string;
  points: string[];
  Visual: () => React.JSX.Element;
};

const showcase: Showcase[] = [
  {
    id: "wingrid",
    code: "CRM",
    name: "WinGrid",
    tag: "CRM",
    body: "Every lead from forms, calls and chat lands in one pipeline. AI scores and routes each one, and forecasts show what will close this month.",
    points: ["Unified pipeline", "AI lead scoring", "Revenue forecasts"],
    Visual: CrmVisual,
  },
  {
    id: "adya",
    code: "Voice",
    name: "Adya",
    tag: "Voice Calling",
    body: "Adya answers enquiries and calls leads back around the clock, in their language. It qualifies interest, books meetings and logs every call to WinGrid.",
    points: ["24/7 inbound and outbound", "12+ languages", "Logs straight to WinGrid"],
    Visual: AgentVisual,
  },
  {
    id: "training-placement",
    code: "LMS",
    name: "Training & Placement",
    tag: "LMS",
    body: "Get students job-ready and track every step to an offer. Run skill and aptitude tests, manage placement drives and share recruiter-ready profiles.",
    points: ["Skill and aptitude tests", "Placement drives", "Recruiter-ready profiles"],
    Visual: PlacementVisual,
  },
  {
    id: "campus-nexus",
    code: "LMS",
    name: "Campus Nexus",
    tag: "LMS",
    body: "Run the whole campus from one place. Timetables, attendance, fees and results stay in sync for students, faculty and parents.",
    points: ["Timetables and attendance", "Fees and results", "Student and parent portal"],
    Visual: CampusVisual,
  },
  {
    id: "cms",
    code: "LMS",
    name: "CMS",
    tag: "Content Management",
    body: "Build pages with a drag-and-drop editor your team will enjoy. Draft copy with AI, check SEO as you write and go live in seconds.",
    points: ["Drag-and-drop editor", "AI copy and SEO", "One-click publish"],
    Visual: CmsVisual,
  },
];

const N = showcase.length;

function DotArrow({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`grid h-[22px] w-[22px] place-items-center rounded-none transition-transform duration-500 group-hover:rotate-[-45deg] ${
        light ? "bg-white text-ink" : "bg-ink text-white"
      }`}
    >
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M2.5 6h7M6.5 3l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/* Flowing blue "silk" backdrop */
function Silk() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[#1b1f1d]">
      <div className="silk-blob absolute -left-[10%] -top-[30%] h-[90%] w-[70%] rounded-full bg-[#44946f] blur-[90px]" />
      <div className="silk-blob silk-b absolute -bottom-[35%] left-[25%] h-[85%] w-[60%] rounded-full bg-[#a0d3bb] opacity-70 blur-[100px]" />
      <div className="silk-blob silk-c absolute -right-[15%] top-[10%] h-[70%] w-[50%] rounded-full bg-[#39423e] blur-[80px]" />
      <div className="silk-blob silk-d absolute left-[5%] top-[45%] h-[40%] w-[35%] rounded-full bg-[#0d100f] opacity-80 blur-[70px]" />
      <div className="grain absolute inset-0" />
    </div>
  );
}

/* Product title: always exactly two lines (name, then "— tag").
   Each line stays on one line and the size shrinks with the card's width
   (container query units), so long names never wrap or spill out of the card. */
function Name({ text, tag, className = "", max = "3.75rem" }: { text: string; tag: string; className?: string; max?: string }) {
  return (
    <div className={`[container-type:inline-size] ${className}`}>
      <h3
        className="whitespace-nowrap font-display font-normal leading-[0.92] tracking-[-0.055em] text-[#3f4944]"
        style={{ fontSize: `min(${max}, 9.6cqw)` }}
      >
        {text}
        <br />
        <span className="text-[#3f4944]/45">— </span>
        {tag}
      </h3>
    </div>
  );
}

/* Scales its child down (never up) so a fixed-width mockup always fits the space it gets */
function FitBox({ width, children }: { width: number; children: React.ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const outer = outerRef.current!;
    const inner = innerRef.current!;
    const fit = () => {
      const s = Math.min(outer.clientWidth / inner.offsetWidth, outer.clientHeight / inner.offsetHeight, 1);
      inner.style.transform = `translate(-50%, -50%) scale(${s})`;
    };
    const ro = new ResizeObserver(fit);
    ro.observe(outer);
    ro.observe(inner);
    fit();
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={outerRef} className="relative h-full w-full">
      <div ref={innerRef} className="absolute left-1/2 top-1/2" style={{ width, transform: "translate(-50%, -50%)" }}>
        {children}
      </div>
    </div>
  );
}

function Mockup({ p }: { p: Showcase }) {
  return (
    <div className="w-full overflow-hidden shadow-[0_40px_80px_-40px_rgba(13,15,14,0.7)] [&>div]:rounded-none [&>div]:border-0">
      <p.Visual />
    </div>
  );
}

function ProductCard({ p, i, fit = false, compact = false }: { p: Showcase; i: number; fit?: boolean; compact?: boolean }) {
  return (
    <div className={`flex h-full flex-col rounded-none bg-white text-ink ${compact ? "p-5" : "p-6"} shadow-[0_30px_80px_-30px_rgba(13,15,14,0.6)] xl:p-8`}>
      <div className="flex items-start justify-between gap-6">
        <p className={`max-w-[340px] text-[13px] leading-[1.6] text-ink/65 ${compact ? "line-clamp-3" : ""}`}>{p.body}</p>
        <span className="text-[18px] leading-none text-flare">↗</span>
      </div>

      {/* the product itself, in the card's open middle */}
      {fit || compact ? (
        <div className={compact ? "my-4 h-[190px]" : "my-5 min-h-0 flex-1"}>
          <FitBox width={620}>
            <Mockup p={p} />
          </FitBox>
        </div>
      ) : (
        <div className="my-6">
          <Mockup p={p} />
        </div>
      )}

      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#3f4944]/55">
          {String(i + 1).padStart(2, "0")} <span className="mx-1.5 text-ink/20">/</span> {p.code}
        </p>
        <Name text={p.name} tag={p.tag} className={compact ? "mt-2" : "mt-3"} max={compact ? "1.9rem" : "3.75rem"} />
        <div className={`flex flex-wrap items-center justify-between gap-4 border-t border-ink/[0.08] pt-4 ${compact ? "mt-4" : "mt-5"}`}>
          <ul className={`flex flex-wrap gap-x-4 gap-y-1.5 text-[12.5px] text-ink/60 ${compact ? "hidden" : ""}`}>
            {p.points.map((pt) => (
              <li key={pt} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-flare" />
                {pt}
              </li>
            ))}
          </ul>
          <a
            href={`#enquire-${p.id}`}
            className="group flex items-center gap-2.5 rounded-none bg-ink py-1.5 pl-4 pr-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#323a36]"
          >
            Enquire now
            <DotArrow light />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // set up (and tear down) whenever the window crosses the breakpoint, not just on first load
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
      const half = () => stageRef.current!.offsetWidth / 2;
      const G = 1; // time to grow a card
      const M = 1; // time to slide the strip one slot left
      const step = G + M;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: runwayRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const t = self.progress * tl.duration();
            setActive(Math.min(N - 1, Math.floor((t + G * 0.5) / step)));
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });

      // strip starts with card 0 sitting in the right-hand slot
      tl.set(trackRef.current, { x: () => half() }, 0);
      cards.forEach((card, i) => gsap.set(card, { scale: 0.16, autoAlpha: i === 0 ? 1 : 0 }));

      cards.forEach((card, i) => {
        const t0 = i * step;
        // 1. card waits small in the bottom-right corner, then grows to fill the right slot
        if (i > 0) tl.to(card, { autoAlpha: 1, duration: 0.05 }, t0);
        tl.to(card, { scale: 1, duration: G, ease: "power2.inOut" }, t0);
        if (i === 0) tl.to(introRef.current, { opacity: 0.3, duration: G }, t0);
        // 2. the strip slides left so this card takes the left slot and frees the right one
        if (i < N - 1) {
          tl.to(trackRef.current, { x: () => -i * half(), duration: M, ease: "power2.inOut" }, t0 + G);
          if (i === 0) tl.to(introRef.current, { opacity: 0, x: -60, duration: M * 0.6 }, t0 + G);
        }
      });
    }, runwayRef);

      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="products" className="relative bg-ink px-2 py-2 md:px-3 md:py-3">
      {/* overflow-clip (not hidden) so the sticky stage inside still pins */}
      <div className="relative overflow-clip rounded-none bg-[#fbfaf8] text-ink">
        {/* ---------- Header ---------- */}
        <div className="mx-auto max-w-[1240px] px-5 pb-10 pt-16 md:px-10 md:pb-14 md:pt-24">
          <Reveal className="grid gap-8 text-center md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:text-left">
            <div className="flex flex-col items-center md:block">
              <Eyebrow index="03" light>
                The Products
              </Eyebrow>
              <SplitText
                className="mt-6 font-display text-[clamp(2.4rem,5.2vw,4.75rem)] font-normal leading-[0.98] tracking-[-0.05em]"
                parts={[["Every tool"], ["\n"], ["you need.", "text-ink/35"]]}
              />
            </div>
            <div className="flex flex-col items-center gap-5 md:items-end md:text-right">
              <p className="max-w-[340px] text-[14px] leading-relaxed text-ink/55">
                WinGrid, Adya and the LMS suite share one login and one data layer. Start with what you need and switch the rest on when you grow.
              </p>
              <a
                href="#enquire"
                data-magnetic
                className="group flex items-center gap-2.5 rounded-none bg-ink py-1.5 pl-5 pr-1.5 text-[13px] font-medium text-white transition-colors hover:bg-[#323a36]"
              >
                Book a demo
                <DotArrow light />
              </a>
            </div>
          </Reveal>
        </div>

        {/* ---------- Pinned card strip (desktop) ---------- */}
        <div ref={runwayRef} className="relative hidden md:block md:motion-reduce:hidden" style={{ height: `${(2 * N - 1) * 55 + 60}svh` }}>
          <div className="sticky top-0 h-[100svh] px-3 pb-3 pt-[80px]">
            <div ref={stageRef} className="relative h-full overflow-hidden">
              <Silk />

              {/* intro line the first card slides over */}
              <div ref={introRef} className="absolute bottom-12 left-12 max-w-[480px] text-white">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">One suite</p>
                <p className="mt-4 font-display text-[clamp(1.6rem,2.4vw,2.3rem)] font-light leading-[1.15] tracking-[-0.035em]">
                  One login, one data layer, one AI.{" "}
                  <span className="text-white/45">Five products that work as one.</span>
                </p>
              </div>

              {/* the strip: each card is half the stage wide */}
              <div ref={trackRef} className="absolute inset-0 flex will-change-transform">
                {showcase.map((p, i) => (
                  <div key={p.id} className="h-full w-1/2 shrink-0 p-3">
                    <div
                      ref={(el) => {
                        cardRefs.current[i] = el;
                      }}
                      className="h-full origin-bottom-right will-change-transform"
                    >
                      <ProductCard p={p} i={i} fit />
                    </div>
                  </div>
                ))}
              </div>

              {/* counter + progress */}
              <div className="pointer-events-none absolute left-1/2 top-0 z-10 flex -translate-x-1/2 items-center gap-3 bg-[#1b1f1d]/70 px-3 py-1.5 backdrop-blur">
                <span className="font-mono text-[10px] tracking-[0.14em] text-white/80">
                  {String(active + 1).padStart(2, "0")} <span className="text-white/40">/ {String(N).padStart(2, "0")}</span>
                </span>
                <span className="h-px w-20 overflow-hidden bg-white/20">
                  <span ref={barRef} className="block h-full origin-left scale-x-0 bg-white" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Stacked list (phones, tablets, reduced motion) ---------- */}
        {/* Phones (and reduced motion): one swipeable row instead of a tall stack */}
        <div className="px-3 pb-3 md:hidden md:motion-reduce:block">
          <div className="relative overflow-hidden">
            <Silk />
            <div
              className="relative flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-3 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              onScroll={(e) => {
                const el = e.currentTarget;
                const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1;
                setSlide(Math.min(N - 1, Math.round(el.scrollLeft / (w + 12))));
              }}
            >
              {showcase.map((p, i) => (
                <div key={p.id} className="w-[86%] max-w-[420px] shrink-0 snap-center">
                  <ProductCard p={p} i={i} compact />
                </div>
              ))}
            </div>
          </div>
          {/* position dots */}
          <div className="mt-4 flex items-center justify-center gap-1.5" aria-hidden>
            {showcase.map((p, i) => (
              <span key={p.id} className={`h-1.5 transition-all duration-300 ${i === slide ? "w-6 bg-ink" : "w-1.5 bg-ink/20"}`} />
            ))}
          </div>
        </div>

        <div className="h-10 lg:h-16" />
      </div>
    </section>
  );
}
