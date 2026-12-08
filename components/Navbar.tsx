"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { DotArrow } from "./hero/Hero";
import { navLinks } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Section currently in view (scroll-spy) and the link being hovered
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Scroll-spy: highlight the link for the section in the middle of the screen
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const clearAtTop = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive(null);
    };
    window.addEventListener("scroll", clearAtTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", clearAtTop);
    };
  }, []);

  // Glide the highlight to the hovered link, else the active one
  const target = hover ?? active;
  useEffect(() => {
    const list = listRef.current;
    if (!list || !target) return setPill(null);
    const a = list.querySelector<HTMLAnchorElement>(`a[href="${target}"]`);
    if (!a) return setPill(null);
    // Measure after the active dot has expanded, relative to the bar itself
    const measure = () => {
      const lr = list.getBoundingClientRect();
      const r = a.getBoundingClientRect();
      setPill({ left: r.left - lr.left, width: r.width });
    };
    measure();
    const t = window.setTimeout(measure, 320);
    return () => window.clearTimeout(t);
  }, [target, active]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? "border-b border-line bg-ink/75 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="relative mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-[72px] md:px-10">
        <Logo />

        <ul
          ref={listRef}
          onMouseLeave={() => setHover(null)}
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 p-1 lg:flex"
        >
          {/* gliding highlight */}
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-1 top-1 rounded-none bg-white/[0.08] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              left: pill?.left ?? 0,
              width: pill?.width ?? 0,
              opacity: pill ? 1 : 0,
            }}
          />
          {navLinks.map((l) => {
            const on = target === l.href;
            return (
              <li key={l.label} className="relative">
                <a
                  href={l.href}
                  onMouseEnter={() => setHover(l.href)}
                  aria-current={active === l.href ? "true" : undefined}
                  className={`relative flex items-center gap-2 px-4 py-1.5 text-[13px] transition-colors duration-300 ${
                    on ? "text-white" : "text-white/55 hover:text-white"
                  }`}
                >
                  <span
                    className={`h-1 w-1 rounded-full bg-ember transition-all duration-300 ${
                      active === l.href ? "scale-100 opacity-100" : "-ml-3 scale-0 opacity-0"
                    }`}
                  />
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <a href="#signin" className="px-4 py-2 text-[13px] text-white/60 transition-colors hover:text-white">
            Sign in
          </a>
          <a
            href="#enquire"
            data-magnetic
            className="group flex items-center gap-2.5 rounded-none bg-white py-1.5 pl-4 pr-1.5 text-[13px] font-medium text-ink transition-colors hover:bg-ember-soft"
          >
            Book a demo
            <DotArrow />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="relative grid h-10 w-10 place-items-center rounded-none border border-line lg:hidden"
        >
          <span
            className={`absolute h-px w-4 bg-white transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`}
          />
          <span
            className={`absolute h-px w-4 bg-white transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`}
          />
        </button>
      </nav>

      <div
        className={`grid overflow-hidden transition-[grid-template-rows] duration-500 lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <ul className="flex flex-col px-5 pb-6 pt-2">
            {navLinks.map((l) => (
              <li key={l.label} className="border-b border-line">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-2xl tracking-tight text-white/85"
                >
                  {l.label}
                  <span className="text-white/30">↗</span>
                </a>
              </li>
            ))}
            <li className="mt-6 flex gap-3">
              <a href="#signin" className="flex-1 rounded-none border border-line py-3 text-center text-sm">
                Sign in
              </a>
              <a href="#enquire" className="flex-1 rounded-none bg-white py-3 text-center text-sm font-medium text-ink">
                Book a demo
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
