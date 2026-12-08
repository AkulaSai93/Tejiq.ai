"use client";

import { useState } from "react";

export default function EnquireForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="flex w-full max-w-[420px] items-center gap-2 rounded-[4px] border border-white/10 bg-white/[0.04] p-1.5 pl-4 backdrop-blur"
    >
      <input
        type="email"
        required
        placeholder="name@company.com"
        aria-label="Work email"
        className="min-w-0 flex-1 bg-transparent text-[14px] text-white placeholder:text-white/35 focus:outline-none"
      />
      <button
        type="submit"
        data-magnetic
        className="shrink-0 whitespace-nowrap rounded-[2px] bg-ember px-4 py-2.5 text-[13px] font-medium text-ink shadow-[0_0_30px_-4px_rgba(86,246,171,0.7)] transition-colors hover:bg-ember-soft hover:text-ink"
      >
        {sent ? "We'll be in touch" : "Enquire now"}
      </button>
    </form>
  );
}
