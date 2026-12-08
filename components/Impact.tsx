"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";
import SplitText from "./SplitText";

const stats = [
  { to: 98, decimals: 0, suffix: "%", title: "Leads followed up", body: "Every enquiry gets a reply." },
  { to: 40, decimals: 0, suffix: " hrs", title: "Saved per week", body: "Less manual work for your team." },
  { to: 3.2, decimals: 1, suffix: "x", title: "Faster enrolments", body: "From first call to first class." },
  { to: 150, decimals: 0, suffix: "+", title: "Teams on Tejiq.ai", body: "Growing on one platform." },
];

// Counts up from 0 once the number scrolls into view
function CountUp({ to, decimals, suffix }: { to: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setValue(to * eased);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toFixed(decimals)}
      <span className="text-white/40">{suffix}</span>
    </span>
  );
}

export default function Impact() {
  return (
    <section id="impact" className="relative bg-ink px-5 pb-16 pt-10 text-white md:px-10 md:pb-24 md:pt-14">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="flex flex-col items-center text-center">
          <Eyebrow index="05">Our Impact</Eyebrow>
          <SplitText className="mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.05] tracking-[-0.045em]" parts={[["Measurable impact."]]} />
          <p className="mt-4 max-w-md text-[15px] text-white/45">Real results from teams that run on Tejiq.ai.</p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.title} delay={i * 100} className="min-w-0">
              <div className="group relative flex h-full min-h-[240px] flex-col items-center justify-between overflow-hidden rounded-[4px] border border-line bg-ink-2 p-7 text-center transition-colors duration-500 hover:border-ember/50">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "radial-gradient(70% 60% at 50% 0%, rgba(86,246,171,0.18), transparent 70%)" }}
                />
                <p className="relative font-display text-[clamp(3rem,5vw,4.5rem)] font-light leading-none tracking-[-0.05em]">
                  <CountUp to={s.to} decimals={s.decimals} suffix={s.suffix} />
                </p>
                <div className="relative mt-10">
                  <h3 className="font-display text-[20px] font-light tracking-[-0.03em]">{s.title}</h3>
                  <p className="mt-1.5 text-[13px] text-white/45">{s.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
