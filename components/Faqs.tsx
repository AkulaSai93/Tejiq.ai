"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";
import SplitText from "./SplitText";

const faqs = [
  {
    q: "What is Tejiq.ai?",
    a: "Tejiq.ai is one AI-native platform that brings WinGrid (CRM), Adya (voice calling) and our LMS suite of Training & Placement, Campus Nexus and CMS together, so learning, campus, leads and calls all run on one data layer.",
  },
  {
    q: "Can I use just one product?",
    a: "Yes. Start with the product you need most and add the others any time. Everything you add connects to the same data automatically.",
  },
  {
    q: "How long does setup take?",
    a: "Most teams go live within two weeks. Our onboarding team handles setup, data migration and training for you.",
  },
  {
    q: "Which languages does Adya speak?",
    a: "English, Hindi, Telugu, Tamil, Kannada, Marathi and more. It switches to the language your customer is most comfortable with.",
  },
  {
    q: "Does Tejiq.ai work with my existing tools?",
    a: "Yes. Tejiq.ai connects with WhatsApp, Gmail, Zoom, payment gateways, Sheets and more, and there is an open API for anything custom.",
  },
  {
    q: "Is my data secure?",
    a: "Your data is encrypted in transit and at rest, access is role-based, and every action is logged.",
  },
];

export default function Faqs() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faqs" className="relative bg-ink px-5 pb-10 pt-10 text-white md:px-10 md:pb-14 md:pt-14">
      <div className="mx-auto max-w-[860px]">
        <Reveal className="flex flex-col items-center text-center">
          <Eyebrow index="07">FAQs</Eyebrow>
          <SplitText className="mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.05] tracking-[-0.045em]" parts={[["Questions, answered."]]} />
        </Reveal>

        <div className="mt-10 md:mt-14">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 60} className="min-w-0">
                <div className={i < faqs.length - 1 ? "border-b border-line" : ""}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span
                      className={`text-[17px] tracking-[-0.01em] transition-colors md:text-[19px] ${
                        isOpen ? "text-white" : "text-white/70 group-hover:text-white"
                      }`}
                    >
                      {f.q}
                    </span>
                    <span
                      className={`relative grid h-8 w-8 shrink-0 place-items-center rounded-[4px] border transition-colors duration-300 ${
                        isOpen ? "border-ember bg-ember text-ink" : "border-white/20 text-white group-hover:border-white/50"
                      }`}
                    >
                      <span className="absolute h-px w-3 bg-current" />
                      <span className={`absolute h-3 w-px bg-current transition-transform duration-300 ${isOpen ? "scale-y-0" : ""}`} />
                    </span>
                  </button>
                  <div
                    id={`faq-${i}`}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p
                        className={`max-w-[680px] pb-6 text-[15px] leading-relaxed text-white/55 transition-opacity duration-500 ${
                          isOpen ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
