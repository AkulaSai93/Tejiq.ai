// Premium floating product cards for the hero: glass shells, gradient edges,
// colour-tinted depth and small live details. All coded, no image assets.

type Accent = { rgb: string; hex: string };

const lilac: Accent = { rgb: "167,123,255", hex: "#82f8c1" };
const mint: Accent = { rgb: "61,220,151", hex: "#3ddc97" };
const amber: Accent = { rgb: "255,181,71", hex: "#ffb547" };
const blue: Accent = { rgb: "77,93,255", hex: "#56f6ab" };
const violet: Accent = { rgb: "139,92,255", hex: "#64f7b2" };

/* Glass shell: gradient hairline edge, tinted glow, top sheen, deep shadow */
function Glass({
  accent,
  className = "",
  glowAt = "50% 0%",
  children,
}: {
  accent: Accent;
  className?: string;
  glowAt?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative rounded-[10px] p-px"
      style={{
        background: `linear-gradient(155deg, rgba(255,255,255,0.32), rgba(255,255,255,0.05) 35%, rgba(255,255,255,0.02) 65%, rgba(${accent.rgb},0.55))`,
        boxShadow: `0 40px 80px -30px rgba(0,0,0,0.95), 0 20px 60px -30px rgba(${accent.rgb},0.45)`,
      }}
    >
      <div className={`relative overflow-hidden rounded-[9px] bg-[#0b0c0c] ${className}`}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(90% 70% at ${glowAt}, rgba(${accent.rgb},0.22), transparent 65%)` }}
        />
        <div aria-hidden className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}

const Kicker = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[7px] font-medium uppercase tracking-[0.16em] text-white/40">{children}</p>
);

/* ---------- LMS: live class ---------- */
export function PhoneCard() {
  const people = [
    { i: "AK", c: "#a1fad0" },
    { i: "SR", c: "#3ddc97" },
    { i: "MV", c: "#ffb547" },
    { i: "PJ", c: "#56f6ab" },
  ];
  const bars = [4, 7, 11, 6, 9, 5, 8];
  return (
    <Glass accent={lilac} className="w-[210px] p-3" glowAt="30% 0%">
      {/* header */}
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1 rounded-full bg-[#ff4d6d]/15 px-1.5 py-0.5 text-[6.5px] font-semibold uppercase tracking-wider text-[#ff8fa3]">
          <span className="h-1 w-1 animate-pulse rounded-full bg-[#ff4d6d]" /> Live
        </span>
        <span className="text-[6.5px] text-white/45">124 watching</span>
      </div>

      {/* video tile */}
      <div className="relative mt-2.5 h-[92px] overflow-hidden rounded-[7px] bg-gradient-to-br from-[#38413d] via-[#35986a] to-[#92f9c9]">
        <div className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-white/20 blur-xl" />
        {/* instructor, speaking */}
        <div className="absolute left-1/2 top-[44%] grid -translate-x-1/2 -translate-y-1/2 place-items-center">
          <span className="animate-ping-soft absolute h-10 w-10 rounded-full border border-white/50" />
          <span className="relative grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#ccfce6] to-[#a1fad0] text-[10px] font-semibold text-ink ring-2 ring-white/40">
            NK
          </span>
        </div>
        <div className="absolute inset-x-2 bottom-1.5 flex items-center justify-between">
          <span className="rounded-[3px] bg-black/35 px-1.5 py-0.5 text-[6.5px] text-white backdrop-blur">Neha · Instructor</span>
          <span className="flex h-3 items-end gap-[1.5px]">
            {bars.map((h, i) => (
              <span key={i} className="animate-wave w-[1.5px] rounded-full bg-white" style={{ height: h, animationDelay: `${i * 90}ms` }} />
            ))}
          </span>
        </div>
      </div>

      {/* session */}
      <p className="mt-2.5 text-[9px] font-medium leading-tight text-white">Build your first agent</p>
      <div className="mt-1.5 flex items-center gap-1.5">
        <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-[#82f8c1] to-[#ccfce6]" />
        </div>
        <span className="font-mono text-[6px] text-white/50">24:10</span>
      </div>

      {/* attendees + Q&A */}
      <div className="mt-2.5 flex items-center justify-between border-t border-white/[0.06] pt-2">
        <div className="flex items-center">
          <div className="flex -space-x-1.5">
            {people.map((p) => (
              <span
                key={p.i}
                className="grid h-[18px] w-[18px] place-items-center rounded-full text-[5.5px] font-semibold text-ink ring-2 ring-[#0b0c0c]"
                style={{ background: p.c }}
              >
                {p.i}
              </span>
            ))}
          </div>
          <span className="ml-1.5 text-[6.5px] text-white/45">+120</span>
        </div>
        <span className="rounded-full bg-[#82f8c1]/15 px-1.5 py-0.5 text-[6.5px] font-medium text-[#b9fbdc]">8 questions</span>
      </div>
    </Glass>
  );
}

/* ---------- AI calling agent: live voice orb ---------- */
export function AgentDeviceCard() {
  const bars = [5, 9, 14, 8, 16, 11, 18, 7, 13, 9, 15, 6];
  return (
    <Glass accent={mint} className="w-[170px] p-3" glowAt="50% 20%">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1 rounded-full bg-[#3ddc97]/15 px-1.5 py-0.5 text-[6.5px] font-medium text-[#3ddc97]">
          <span className="h-1 w-1 animate-pulse rounded-full bg-[#3ddc97]" /> On call
        </span>
        <span className="font-mono text-[7px] text-white/45">02:14</span>
      </div>

      {/* orb */}
      <div className="relative mx-auto mt-3 grid h-[66px] w-[66px] place-items-center">
        <span className="animate-ping-soft absolute inset-2 rounded-full border border-[#3ddc97]/40" />
        <span className="absolute inset-0 rounded-full border border-white/[0.06]" />
        <span
          className="animate-rotate-slow absolute inset-1.5 rounded-full opacity-80"
          style={{ background: "conic-gradient(from 0deg, #3ddc97, #56f6ab, #82f8c1, #3ddc97)", filter: "blur(6px)" }}
        />
        <span
          className="relative h-11 w-11 rounded-full"
          style={{
            background: "radial-gradient(circle at 35% 30%, #d9fff0, #3ddc97 35%, #0f5c46 80%)",
            boxShadow: "0 0 24px rgba(61,220,151,0.6), inset 0 -6px 12px rgba(0,0,0,0.35)",
          }}
        />
      </div>

      <p className="mt-2.5 text-center text-[9px] font-medium text-white">Adya</p>
      <p className="text-center text-[6.5px] text-white/40">Calling Priya · Hindi</p>

      <div className="mt-2 flex h-4 items-center justify-center gap-[2px]">
        {bars.map((b, i) => (
          <span
            key={i}
            className="animate-wave w-[2px] rounded-full bg-gradient-to-t from-[#3ddc97] to-white/80"
            style={{ height: b, animationDelay: `${i * 80}ms` }}
          />
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between rounded-[6px] border border-white/[0.07] bg-white/[0.03] px-2 py-1.5">
        <span className="text-[6.5px] text-white/70">Demo booked · Fri 4pm</span>
        <span className="text-[7px] text-[#3ddc97]">✓</span>
      </div>
    </Glass>
  );
}

/* ---------- CRM pipeline ---------- */
export function DashboardCard() {
  const stages = [
    { n: "New", v: 48, w: "100%" },
    { n: "Qualified", v: 31, w: "68%" },
    { n: "Proposal", v: 18, w: "42%" },
    { n: "Won", v: 12, w: "28%" },
  ];
  return (
    <Glass accent={amber} className="w-[230px] p-3.5" glowAt="85% 10%">
      <div className="flex items-start justify-between">
        <div>
          <Kicker>Pipeline value</Kicker>
          <p className="mt-0.5 text-[18px] font-light tracking-[-0.03em] text-white">
            ₹1.42<span className="text-white/40">Cr</span>
          </p>
        </div>
        <div className="flex -space-x-1.5">
          {["#ffb547", "#82f8c1", "#3ddc97"].map((c, i) => (
            <span
              key={c}
              className="grid h-5 w-5 place-items-center rounded-full text-[6px] font-semibold text-ink ring-2 ring-[#0b0c0c]"
              style={{ background: c }}
            >
              {"ASK"[i]}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 space-y-1.5">
        {stages.map((s, i) => (
          <div key={s.n} className="flex items-center gap-2">
            <span className="w-[42px] text-[6.5px] text-white/45">{s.n}</span>
            <div className="h-[6px] flex-1 overflow-hidden rounded-full bg-white/[0.05]">
              <div
                className="h-full rounded-full"
                style={{
                  width: s.w,
                  background:
                    i === 3
                      ? "linear-gradient(90deg,#ffb547,#ffd79a)"
                      : `linear-gradient(90deg, rgba(255,181,71,${0.25 + i * 0.12}), rgba(255,181,71,${0.45 + i * 0.12}))`,
                }}
              />
            </div>
            <span className="w-4 text-right font-mono text-[6.5px] text-white/60">{s.v}</span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2">
        <span className="text-[6.5px] text-white/45">AI score · Northwind Edu</span>
        <span className="rounded-full bg-[#ffb547]/15 px-1.5 py-0.5 text-[6.5px] font-medium text-[#ffb547]">92 hot</span>
      </div>
    </Glass>
  );
}

/* ---------- Revenue ---------- */
export function RevenueCard() {
  return (
    <Glass accent={blue} className="w-[250px] p-3.5" glowAt="50% 100%">
      <div className="flex items-start justify-between">
        <div>
          <Kicker>Revenue · this month</Kicker>
          <p className="mt-0.5 text-[24px] font-light leading-none tracking-[-0.04em] text-white">₹48.2L</p>
        </div>
        <span className="rounded-full bg-[#56f6ab]/20 px-2 py-0.5 text-[7px] font-medium text-[#aafbd5]">▲ 24%</span>
      </div>

      <div className="relative mt-3">
        <svg viewBox="0 0 220 70" className="h-[70px] w-full" fill="none">
          <defs>
            <linearGradient id="rev-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#56f6ab" stopOpacity="0.45" />
              <stop offset="1" stopColor="#56f6ab" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="rev-line" x1="0" x2="1">
              <stop offset="0" stopColor="#56f6ab" stopOpacity="0.4" />
              <stop offset="1" stopColor="#aafbd5" />
            </linearGradient>
          </defs>
          {[18, 36, 54].map((y) => (
            <line key={y} x1="0" x2="220" y1={y} y2={y} stroke="white" strokeOpacity="0.05" strokeDasharray="2 3" />
          ))}
          <path
            d="M0 58 C 20 54, 30 46, 50 48 S 80 40, 100 34 S 130 38, 150 26 S 185 18, 220 8 L220 70 L0 70 Z"
            fill="url(#rev-area)"
          />
          <path
            d="M0 58 C 20 54, 30 46, 50 48 S 80 40, 100 34 S 130 38, 150 26 S 185 18, 220 8"
            stroke="url(#rev-line)"
            strokeWidth="1.8"
          />
          <line x1="150" x2="150" y1="26" y2="70" stroke="#aafbd5" strokeOpacity="0.35" strokeDasharray="2 2" />
          <circle cx="150" cy="26" r="7" fill="#56f6ab" opacity="0.25" className="animate-ping-soft" style={{ transformOrigin: "150px 26px" }} />
          <circle cx="150" cy="26" r="3" fill="#fff" stroke="#56f6ab" strokeWidth="2" />
        </svg>
        <div className="absolute left-[54%] top-0 -translate-x-1/2 rounded-[4px] border border-white/10 bg-[#141615]/90 px-1.5 py-1 shadow-lg backdrop-blur">
          <p className="text-[5.5px] text-white/45">22 Nov</p>
          <p className="text-[8px] font-medium text-white">₹3.1L</p>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {[
          ["Leads", "5.9k"],
          ["Won", "412"],
          ["Avg deal", "₹11.7k"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[5px] bg-white/[0.04] px-1.5 py-1">
            <p className="text-[5.5px] text-white/40">{k}</p>
            <p className="text-[8px] text-white">{v}</p>
          </div>
        ))}
      </div>
    </Glass>
  );
}

/* ---------- LMS certificate ---------- */
export function CertificateCard() {
  return (
    <Glass accent={violet} className="w-[210px] p-3.5" glowAt="50% 35%">
      <div className="flex items-center justify-between">
        <Kicker>Credential</Kicker>
        <span className="flex items-center gap-1 rounded-full bg-[#64f7b2]/20 px-1.5 py-0.5 text-[6.5px] font-medium text-[#b9fbdc]">
          ✓ Verified
        </span>
      </div>

      {/* seal */}
      <div className="relative mx-auto mt-3 grid h-[74px] w-[74px] place-items-center">
        <span
          className="animate-rotate-slow absolute inset-0 rounded-full"
          style={{
            background:
              "repeating-conic-gradient(from 0deg, rgba(185,251,220,0.9) 0deg 2deg, transparent 2deg 10deg)",
            WebkitMask: "radial-gradient(circle, transparent 30px, #000 31px, #000 36px, transparent 37px)",
            mask: "radial-gradient(circle, transparent 30px, #000 31px, #000 36px, transparent 37px)",
          }}
        />
        <span
          className="relative grid h-[52px] w-[52px] place-items-center rounded-full"
          style={{
            background: "radial-gradient(circle at 35% 30%, #e1fdf0, #64f7b2 45%, #3c4440 95%)",
            boxShadow: "0 0 30px rgba(100,247,178,0.55), inset 0 -6px 12px rgba(0,0,0,0.35)",
          }}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white">
            <path d="M12 2 9.5 7.5 3.5 8.3l4.4 4.2-1.1 6L12 15.6l5.2 2.9-1.1-6 4.4-4.2-6-.8z" />
          </svg>
        </span>
      </div>

      <p className="mt-3 text-center text-[11px] font-medium text-white">Rahul Mehta</p>
      <p className="text-center text-[6.5px] text-white/45">AI Foundations · Cohort 14</p>

      <div className="mt-2.5 flex items-center justify-between rounded-[6px] border border-white/[0.07] bg-white/[0.03] px-2 py-1.5">
        <span className="font-mono text-[6px] text-white/40">ID NV-2026-0142</span>
        <span className="text-[6.5px] text-[#b9fbdc]">Share →</span>
      </div>
    </Glass>
  );
}
