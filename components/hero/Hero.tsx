import SplitText from "@/components/SplitText";

// The 3D backdrop lives in HeroStage so it can stay pinned while the page scrolls.

const delay = (s: number) => ({ animationDelay: `${s}s` });

/* Arrow-in-a-dot used on the pill buttons */
export function DotArrow({ dark = true }: { dark?: boolean }) {
  return (
    <span
      className={`grid h-[18px] w-[18px] place-items-center rounded-none transition-transform duration-500 group-hover:rotate-[-45deg] ${
        dark ? "bg-ink text-white" : "bg-white text-ink"
      }`}
    >
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M2.5 6h7M6.5 3l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] text-white">
      <div className="relative mx-auto flex w-full max-w-[1240px] flex-col justify-between px-5 pb-10 pt-32 md:px-10 md:pb-14 md:pt-40">
        {/* phones: pushed down to sit just above the description, inside the lower sphere */}
        <div data-hero-copy className="max-md:mt-auto">
          <h1 className="sr-only">One platform for every workflow: WinGrid CRM, Adya voice calling and the Tejiq LMS suite.</h1>
          <div aria-hidden className="select-none font-display font-normal leading-[0.98] tracking-[-0.045em]">
            <SplitText as="p" mode="chars" immediate className="text-[clamp(2.35rem,7.4vw,7rem)] max-md:text-[11.6vw]" parts={[["One platform for"]]} />
            <SplitText as="p" mode="chars" immediate className="text-[clamp(2.35rem,7.4vw,7rem)] max-md:text-[11.6vw]" parts={[["every workflow."]]} />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-8 md:mt-24 md:flex-row md:items-end md:justify-between">
          <p className="animate-rise max-w-[420px] text-balance text-[14px] leading-relaxed text-white/60" style={delay(0.5)}>
            WinGrid CRM, Adya voice calling and a complete LMS, built as one intelligent suite for teams that want to grow faster.
          </p>

          <div className="animate-rise flex flex-wrap items-center gap-2.5" style={delay(0.6)}>
            <a
              href="#enquire"
              data-magnetic
              className="group flex h-10 items-center gap-2.5 rounded-none bg-white pl-5 pr-2.5 text-[13px] font-medium text-ink transition-colors hover:bg-ember-soft"
            >
              Book a demo
              <DotArrow />
            </a>
            <a
              href="#products"
              className="flex h-10 items-center rounded-none border border-white/10 bg-white/[0.06] px-5 text-[13px] text-white/85 backdrop-blur-md transition-colors hover:bg-white/[0.12] hover:text-white"
            >
              Explore products
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
