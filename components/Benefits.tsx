import Reveal from "./Reveal";
import Eyebrow from "@/components/Eyebrow";
import SplitText from "./SplitText";

/**
 * Benefits: the whole Tejiq.ai suite in one bento grid, one card per product.
 * Visuals are monochrome (white on dark) with the brand blue as the highlight.
 */

/* ---------------- Visuals ---------------- */

// WinGrid: a pipeline that narrows from leads to won deals
function PipelineVisual() {
  const stages = [
    { s: "Leads", n: "1,240", w: 100 },
    { s: "Qualified", n: "486", w: 72 },
    { s: "Demo booked", n: "212", w: 48 },
    { s: "Won", n: "96", w: 30, hot: true },
  ];
  return (
    <div className="flex w-full flex-col gap-2.5">
      {stages.map((st, i) => (
        <div key={st.s} className="grid grid-cols-[88px_1fr_44px] items-center gap-3">
          <span className="text-[12px] text-white/50">{st.s}</span>
          <div className="h-7 bg-white/[0.04]">
            <div
              className={`animate-bar-grow-x h-full ${st.hot ? "bg-ember" : "bg-ember/25"}`}
              style={{ width: `${st.w}%`, animationDelay: `${i * 120}ms` }}
            />
          </div>
          <span className={`text-right font-mono text-[11px] ${st.hot ? "text-ember-soft" : "text-white/45"}`}>{st.n}</span>
        </div>
      ))}
    </div>
  );
}

// Adya: a live call waveform
function VoiceVisual() {
  const wave = [0.25, 0.5, 0.8, 0.45, 0.9, 0.6, 1, 0.7, 0.4, 0.85, 0.55, 0.3, 0.75, 0.95, 0.5, 0.65, 0.35, 0.8, 0.6, 0.9, 0.45, 0.7, 0.3, 0.55];
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-[12px] text-white/70">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping-soft absolute inset-0 rounded-full bg-ember" />
            <span className="relative h-2 w-2 rounded-full bg-ember" />
          </span>
          Live call · Admissions
        </span>
        <span className="font-mono text-[11px] text-white/40">02:14</span>
      </div>
      <div className="mt-5 flex h-16 items-center gap-[4px]" aria-hidden>
        {wave.map((w, i) => (
          <span
            key={i}
            className={`animate-wave flex-1 ${i % 6 === 2 ? "bg-ember-soft" : "bg-ember/60"}`}
            style={{ height: `${w * 100}%`, animationDelay: `${(i % 7) * -0.15}s` }}
          />
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {["English", "हिन्दी", "తెలుగు", "தமிழ்", "ಕನ್ನಡ"].map((l, i) => (
          <span key={l} className="animate-tile-mono border px-2 py-0.5 text-[11px]" style={{ animationDelay: `${i}s` }}>
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

// Training & Placement: the journey from training to an offer
function JourneyVisual() {
  const steps = ["Train", "Assess", "Interview", "Placed"];
  return (
    <div className="w-full">
      <div className="relative flex items-center justify-between">
        <div className="absolute inset-x-2 top-1/2 h-px -translate-y-1/2 bg-white/15" />
        <div className="animate-bar-grow-x absolute left-2 right-2 top-1/2 h-px -translate-y-1/2 bg-ember" />
        {steps.map((s, i) => (
          <span
            key={s}
            className={`relative grid h-5 w-5 place-items-center border ${
              i === steps.length - 1 ? "border-ember bg-ember" : "border-white/60 bg-ink"
            }`}
          >
            {i === steps.length - 1 && (
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 text-ink" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2.5 6.2 5 8.5l4.5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </span>
        ))}
      </div>
      <div className="mt-2.5 flex justify-between text-[11px] text-white/45">
        {steps.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <div className="mt-6 flex items-end gap-2">
        <span className="font-display text-[40px] font-light leading-none tracking-[-0.05em]">86%</span>
        <span className="pb-1 text-[12px] text-white/45">students placed</span>
      </div>
    </div>
  );
}

// Campus Nexus: a month of attendance at a glance
function CampusVisual() {
  const cells = Array.from({ length: 28 }, (_, i) => i);
  const absent = new Set([3, 9, 17, 22]);
  const today = 19;
  return (
    <div className="mx-auto w-full max-w-[230px]">
      <div className="grid grid-cols-7 gap-1">
        {cells.map((c) => (
          <span
            key={c}
            className={`aspect-square ${
              c === today ? "animate-pulse bg-ember-soft" : absent.has(c) ? "border border-white/15" : c > today ? "bg-white/[0.05]" : "bg-ember/45"
            }`}
          />
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between text-[11px] text-white/45">
        <span>Attendance · this month</span>
        <span className="font-mono text-white/75">91%</span>
      </div>
    </div>
  );
}

// CMS: a page being built, with a publish button
function PageVisual() {
  return (
    <div className="relative w-full border border-white/10 bg-white/[0.02] p-3">
      <div className="flex items-center justify-between">
        <span className="h-1.5 w-12 bg-white/30" />
        <span className="animate-publish bg-ember px-2 py-0.5 text-[10px] font-medium text-ink">Publish</span>
      </div>
      <div className="mt-3 h-10 bg-ember/20" />
      <div className="mt-2 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="animate-block-in h-8 bg-white/[0.06]" style={{ animationDelay: `${i * 0.3}s` }} />
        ))}
      </div>
      <div className="mt-2 space-y-1.5">
        <span className="block h-1.5 w-4/5 bg-white/15" />
        <span className="block h-1.5 w-3/5 bg-white/10" />
      </div>
    </div>
  );
}

/* ---------------- Content ---------------- */

type Card = {
  product: string;
  group: string;
  title: string;
  body: string;
  Visual: () => React.JSX.Element;
  span: string;
};

const cards: Card[] = [
  {
    product: "WinGrid",
    group: "CRM",
    title: "Close more deals",
    body: "Every lead captured, scored and followed up, so nothing slips through.",
    Visual: PipelineVisual,
    span: "md:col-span-3",
  },
  {
    product: "Adya",
    group: "Voice Calling",
    title: "Never miss a call",
    body: "An AI voice agent that answers and calls back 24/7, in your customer's language.",
    Visual: VoiceVisual,
    span: "md:col-span-3",
  },
  {
    product: "Training & Placement",
    group: "LMS",
    title: "Get students hired",
    body: "Skill tests, drives and recruiter-ready profiles in one flow.",
    Visual: JourneyVisual,
    span: "md:col-span-2",
  },
  {
    product: "Campus Nexus",
    group: "LMS",
    title: "Run the whole campus",
    body: "Timetables, attendance, fees and results, always in sync.",
    Visual: CampusVisual,
    span: "md:col-span-2",
  },
  {
    product: "CMS",
    group: "LMS",
    title: "Publish in minutes",
    body: "Build and update pages with AI copy and built-in SEO.",
    Visual: PageVisual,
    span: "md:col-span-2",
  },
];

/* ---------------- Section ---------------- */

export default function Benefits() {
  return (
    <section id="benefits" className="relative bg-ink px-5 pb-12 pt-12 text-white md:px-10 md:pb-16 md:pt-16">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="flex flex-col items-center text-center">
          <Eyebrow index="04">The Benefits</Eyebrow>
          <SplitText
            className="mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.05] tracking-[-0.045em]"
            parts={[["What you get with Tejiq.ai."]]}
          />
          <p className="mt-4 max-w-[460px] text-[14px] leading-relaxed text-white/45">
            Five products, one platform. Each one pays off on its own, and together they share every lead, student and call.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-3 md:mt-14 md:grid-cols-6">
          {cards.map((c, i) => (
            <Reveal key={c.product} delay={(i % 3) * 90} className={`min-w-0 ${c.span}`}>
              <article className="group flex h-full flex-col border border-white/[0.08] bg-white/[0.025] p-6 transition-colors duration-500 hover:border-white/20 md:p-7">
                <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white/40">
                  <span className="h-1 w-1 bg-ember" />
                  {c.product}
                  <span className="text-white/20">/</span>
                  {c.group}
                </p>

                <div className="flex min-h-[170px] flex-1 items-center py-8">
                  <c.Visual />
                </div>

                <div className="border-t border-white/[0.08] pt-5">
                  <h3 className="font-display text-[21px] font-light tracking-[-0.03em]">{c.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/45">{c.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
