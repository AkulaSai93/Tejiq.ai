/**
 * Footer: one solid brand-green panel.
 * A giant faded wordmark across the top, a faint grid behind everything,
 * four small link columns with the app icon on the right,
 * then socials and legal links along the bottom.
 */

const columns = [
  {
    title: "Products",
    links: [
      { t: "WinGrid · CRM", h: "#products" },
      { t: "Adya · Voice Calling", h: "#products" },
      { t: "Integrations", h: "#benefits" },
      { t: "Pricing", h: "#pricing" },
    ],
  },
  {
    title: "LMS Suite",
    links: [
      { t: "Training & Placement", h: "#products" },
      { t: "Campus Nexus", h: "#products" },
      { t: "CMS", h: "#products" },
    ],
  },
  {
    title: "Resources",
    links: [
      { t: "FAQs", h: "#faqs" },
      { t: "Book a demo", h: "#enquire" },
      { t: "Impact", h: "#impact" },
      { t: "Benefits", h: "#benefits" },
    ],
  },
  {
    title: "About us",
    links: [
      { t: "About Tejiq.ai", h: "#about" },
      { t: "Contact us", h: "#enquire" },
      { t: "Careers", h: "#careers" },
    ],
  },
];

/* Brand glyphs, drawn in currentColor so they follow the button's hover colour */
function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case "LinkedIn":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "YouTube":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
          <path
            fillRule="evenodd"
            d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
          <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zM17.61 20.64h2.04L6.49 3.24H4.3z" />
        </svg>
      );
  }
}

const socials = ["LinkedIn", "Instagram", "YouTube", "X"];

const legal = [
  { t: "Cookie Policy", h: "#cookies" },
  { t: "Privacy Policy", h: "#privacy" },
  { t: "Terms of Service", h: "#terms" },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#077a52] text-white">
      {/* faint grid, like a blueprint behind the content */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-position:-1px_-1px] [background-size:calc(100%/6)_120px]"
      />
      {/* soft light from the top left */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(70% 60% at 20% 0%, rgba(70,245,164,0.28), transparent 70%)" }}
      />

      {/* Giant wordmark, fading out as it reaches the links */}
      <p
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap px-2 pt-6 text-center font-display text-[30vw] font-bold uppercase leading-[0.8] tracking-[-0.03em] text-transparent md:pt-8"
        style={{
          backgroundImage: "linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.2) 55%, rgba(255,255,255,0) 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
      >
        Tejiq
      </p>

      <div className="mx-auto max-w-[1320px] px-6 pb-8 md:px-10 md:pb-10">
        {/* Link columns + app icon */}
        <div className="mt-6 flex flex-col gap-10 md:mt-8 md:flex-row md:items-start md:justify-between">
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 md:gap-x-16">
            {columns.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">{c.title}</p>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.t}>
                      <a
                        href={l.h}
                        className="text-[12px] font-medium uppercase tracking-[0.08em] text-white/85 transition-colors hover:text-white"
                      >
                        {l.t}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Standalone app icon from the logo system */}
          <a
            href="#"
            aria-label="Tejiq.ai home"
            className="grid h-24 w-24 shrink-0 place-items-center rounded-[24px] bg-[#1c1e1d] md:h-32 md:w-32 md:rounded-[32px] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/tejiq-mark-app.svg" alt="" width={55} height={51.0714} className="h-auto w-[60px] md:w-[80px]" />
          </a>
        </div>

        {/* Bottom row: socials left, legal right */}
        <div className="mt-14 flex flex-col gap-6 border-t border-white/15 pt-6 md:mt-20 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5">
            {socials.map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white hover:text-[#077a52]"
              >
                <SocialIcon name={s} />
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-10">
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {legal.map((l) => (
                <li key={l.t}>
                  <a
                    href={l.h}
                    className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/70 transition-colors hover:text-white"
                  >
                    {l.t}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-[11px] uppercase tracking-[0.12em] text-white/50">© Tejiq.ai 2026</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
