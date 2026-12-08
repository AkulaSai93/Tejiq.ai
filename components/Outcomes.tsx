"use client";

import { useEffect, useRef } from "react";
import Eyebrow from "./Eyebrow";
import SplitText from "./SplitText";

// Sticky section: three cards deal in one by one as the visitor scrolls through it.
const cards = [
  {
    arc: ["More", "Revenue"],
    title: "More revenue",
    body: "Capture, score and follow up every lead so more enquiries turn into customers.",
  },
  {
    arc: ["Zero", "Busywork"],
    title: "Zero busywork",
    body: "Reminders, grading and reports run on autopilot while your team does real work.",
  },
  {
    arc: ["Happier", "Learners"],
    title: "Happier learners",
    body: "Personal learning paths, live cohorts and certificates that keep people engaged.",
  },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/* Title set on two concentric arcs */
function ArcTitle({ id, lines }: { id: string; lines: string[] }) {
  return (
    <svg viewBox="0 0 338 145" className="w-full overflow-visible" aria-hidden>
      <defs>
        <path id={`${id}-0`} d="M 35.8 114.3 A 170 170 0 0 1 302.2 114.3" />
        <path id={`${id}-1`} d="M 68.7 140.4 A 128 128 0 0 1 269.3 140.4" />
      </defs>
      {lines.map((l, i) => (
        <text key={l} className="fill-white font-bold uppercase" style={{ fontSize: 44, letterSpacing: "-0.02em" }}>
          <textPath href={`#${id}-${i}`} startOffset="50%" textAnchor="middle">
            {l}
          </textPath>
        </text>
      ))}
    </svg>
  );
}

export default function Outcomes() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const paint = (i: number, t: number) => {
      const el = cardRefs.current[i];
      if (!el) return;
      const e = easeOut(t);
      el.style.opacity = String(e);
      el.style.transform = `translateY(${60 * (1 - e)}px) scale(${0.96 + 0.04 * e})`;
      el.style.filter = `blur(${8 * (1 - e)}px)`;
    };

    const update = () => {
      raf = 0;
      if (!desktop.matches || reduced.matches) {
        cardRefs.current.forEach((el) => {
          if (el) el.style.opacity = el.style.transform = el.style.filter = "";
        });
        return;
      }
      const r = section.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight);
      const p = clamp(-r.top / span);
      // Card 1 lands first, then 2, then 3
      cards.forEach((_, i) => paint(i, clamp((p - i * 0.3 + 0.05) / 0.2)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    desktop.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      desktop.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} id="outcomes" className="relative bg-ink text-white md:h-[220vh]">
      <div className="flex flex-col justify-center gap-[clamp(1.5rem,4vh,2.75rem)] overflow-hidden px-5 pb-16 pt-6 md:sticky md:top-0 md:h-screen md:px-10 md:py-0 md:pt-[60px]">
        {/* Header */}
        <header className="mx-auto flex max-w-[980px] flex-col items-center text-center">
          <Eyebrow index="06">The Outcomes</Eyebrow>
          <SplitText className="mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.05] tracking-[-0.045em]" parts={[["One platform, three outcomes."]]} />
        </header>

        {/* Cards */}
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 justify-items-center gap-6 md:grid-cols-3">
          {cards.map((c, i) => (
            <div key={c.title} className="w-full max-w-[min(360px,calc((100svh-330px)*0.85))] max-md:max-w-[360px]">
              <div
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="sheen-card group relative mx-auto aspect-[0.85] w-full rounded-[6px] p-px will-change-transform"
              >
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[5px] bg-[#0b0b0c] py-10 text-center">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ backgroundImage: "radial-gradient(80% 55% at 50% 0%, rgba(170,251,213,0.16), transparent 72%)" }}
                  />
                  <div className="relative px-2">
                    <ArcTitle id={`outcome-${i}`} lines={c.arc} />
                  </div>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-[52%] -translate-y-1/2 text-[130px] font-medium leading-none text-white/10"
                  >
                    {i + 1}
                  </span>
                  <div className="relative px-[10%]">
                    <h3 className="sr-only">{c.title}</h3>
                    <p className="text-[16px] font-medium leading-[1.45] text-white/75">{c.body}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA bar */}
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="flex flex-col items-center gap-5 border-t border-line pt-6 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <h3 className="font-display text-[20px] font-medium leading-tight tracking-[-0.02em]">
                Ready to see Tejiq.ai in action?
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-white/55">
                Book a demo on your own data and see all three outcomes on one platform.
              </p>
              <p className="mt-1 text-[13px] font-medium text-white/40">
                4 products <span>·</span> 1 data layer <span>·</span> AI built in
              </p>
            </div>
            <a href="#enquire" data-magnetic className="group relative inline-flex shrink-0 rounded-[6px]">
              <span className="relative z-[2] inline-flex items-center gap-2 whitespace-nowrap rounded-[5px] bg-ember px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors group-hover:bg-[#46e79c]">
                Enquire now
                <svg viewBox="0 0 16 16" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
