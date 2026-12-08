import { brand } from "@/lib/site";

/**
 * Tejiq.ai lockup from the Figma logo system: the folded-T-with-open-book mark
 * beside the "Tejiq.ai" wordmark (Inter Medium, tight tracking).
 * `tone="dark"` is for dark backgrounds (white T, mint book),
 * `tone="light"` for light backgrounds (charcoal T, green book).
 */
export default function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <a href="#" className="group flex items-center gap-[7px]" aria-label={`${brand.name} home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={dark ? "/brand/tejiq-mark-dark-bg.svg" : "/brand/tejiq-mark-light-bg.svg"}
        alt=""
        width={120}
        height={111.429}
        className="h-[25px] w-auto transition-transform duration-500 group-hover:-translate-y-px"
      />
      <span
        className={`font-wordmark text-[24px] font-medium leading-none tracking-[-0.051em] ${
          dark ? "text-[#f8fffc]" : "text-[#1c211f]"
        }`}
      >
        Tejiq.ai
      </span>
    </a>
  );
}
