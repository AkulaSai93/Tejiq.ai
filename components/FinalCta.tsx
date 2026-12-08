import Reveal from "./Reveal";
import SplitText from "./SplitText";

// Full-width closing call to action: green light rays from the top, a light green glow along the bottom.
const beams = [
  { x: 14, w: 120, r: 22, a: 0.18 },
  { x: 26, w: 70, r: 14, a: 0.22 },
  { x: 36, w: 140, r: 9, a: 0.2 },
  { x: 45, w: 60, r: 4, a: 0.38 },
  { x: 50, w: 110, r: 0, a: 0.28 },
  { x: 56, w: 70, r: -4, a: 0.42 },
  { x: 64, w: 130, r: -9, a: 0.22 },
  { x: 74, w: 60, r: -14, a: 0.3 },
  { x: 86, w: 140, r: -22, a: 0.16 },
];

export default function FinalCta() {
  return (
    <section id="enquire" className="relative isolate overflow-hidden bg-ink text-white">
      {/* Base wash: green at the top, deeper in the middle, light green again at the bottom */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, #2c875d 0%, #33473f 30%, #233b31 55%, #2f7a57 82%, #56c98f 100%)",
        }}
      />

      {/* Light rays: separate soft beams of varied width, angle and strength */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div data-parallax="50" className="animate-rays-shimmer absolute inset-0">
          {beams.map((b, i) => (
            <span
              key={i}
              className="absolute top-[-5%] h-[85%] origin-top"
              style={{
                left: `${b.x}%`,
                width: b.w,
                transform: `translateX(-50%) rotate(${b.r}deg)`,
                background: `linear-gradient(180deg, rgba(155,250,206,${b.a}) 0%, rgba(127,248,192,${b.a * 0.45}) 40%, transparent 85%)`,
                filter: "blur(26px)",
              }}
            />
          ))}
        </div>
        {/* bright source glow along the top edge */}
        <div
          className="absolute left-1/2 top-0 h-[55%] w-[80%] -translate-x-1/2"
          style={{ background: "radial-gradient(50% 55% at 50% 0%, rgba(117,248,187,0.45), transparent 70%)" }}
        />
        {/* light green glow rising from the bottom edge */}
        <div
          className="absolute bottom-0 left-1/2 h-[60%] w-[110%] -translate-x-1/2"
          style={{ background: "radial-gradient(50% 60% at 50% 100%, rgba(117,248,187,0.5), transparent 75%)" }}
        />
      </div>

      <Reveal className="relative mx-auto flex max-w-[900px] flex-col items-center justify-center px-5 pb-16 pt-24 text-center md:pb-20 md:pt-32">
        <SplitText className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-normal leading-[1.08] tracking-[-0.04em]" parts={[["One platform.\nSmarter growth."]]} />
        <p className="mt-6 max-w-[560px] text-[16px] leading-relaxed text-white/60 md:text-[17px]">
          Tejiq.ai brings learning, placements, customers and calls together with AI that works around the clock.
        </p>
        <a
          data-magnetic
          href="#enquire-form"
          className="group mt-10 inline-flex items-center gap-2 rounded-[6px] bg-white px-6 py-3.5 text-[15px] font-medium text-ink shadow-[0_10px_40px_-10px_rgba(146,249,201,0.7)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_50px_-10px_rgba(146,249,201,0.9)]"
        >
          Enquire now
          <svg viewBox="0 0 16 16" className="h-4 w-4 fill-none stroke-current transition-transform group-hover:translate-x-0.5" strokeWidth="1.8">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
      </Reveal>
    </section>
  );
}
