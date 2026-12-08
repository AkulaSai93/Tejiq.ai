"use client";

import { useEffect, useRef } from "react";
import Eyebrow from "./Eyebrow";

// Words light up one by one as the section scrolls through the viewport.
const statement =
  "Tejiq.ai brings learning, placements, campus, customers and conversations into one AI-native suite, so your team spends less time switching tools and more time growing. From the first click on your website to the final certificate, every course, campaign, lead and call runs on one platform, one data layer and one intelligence that gets smarter every day.";

const words = statement.split(" ");


export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    // Progress is measured on the statement itself, not the whole section
    const section = headingRef.current;
    if (!section) return;

    const setAll = (fn: (i: number) => number) =>
      wordRefs.current.forEach((el, i) => {
        if (el) el.style.opacity = String(fn(i));
      });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAll(() => 1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the section top hits 85% of the viewport, 1 when its center reaches 60%
      const start = vh * 0.85;
      const end = vh * 0.6 - rect.height / 2;
      const atPageEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
      const p = atPageEnd ? 1 : Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const lit = p * words.length;
      setAll((i) => 0.14 + 0.86 * Math.min(1, Math.max(0, lit - i)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-30 flex items-start px-5 pb-14 pt-6 text-white md:px-10 md:pb-16 md:pt-10"
    >
      <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center text-center">
        <Eyebrow index="02">About Tejiq.ai</Eyebrow>

        <h2 ref={headingRef} className="mt-8 font-display text-[clamp(1.75rem,3.7vw,3.6rem)] font-light leading-[1.1] tracking-[-0.045em]">
          {words.map((w, i) => (
            <span
              key={i}
              ref={(el) => {
                wordRefs.current[i] = el;
              }}
              className="transition-opacity duration-300"
              style={{ opacity: 0.14 }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
