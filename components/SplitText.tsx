// Renders text split into masked words (or characters) that Motion animates in with GSAP.
// Usage: <SplitText as="h2" parts={[["What you get "], ["with Tejiq.ai.", "text-white/40"]]} />

type Part = [text: string, className?: string];

export default function SplitText({
  parts,
  as: Tag = "h2",
  className = "",
  mode = "words",
  immediate = false,
}: {
  parts: Part[];
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  mode?: "words" | "chars";
  /** animate on load instead of when scrolled into view */
  immediate?: boolean;
}) {
  const label = parts.map((p) => p[0]).join("");
  return (
    <Tag className={className} data-split={mode} data-split-now={immediate ? "" : undefined} aria-label={label}>
      {parts.map(([text, cls], pi) => (
        <span key={pi} className={cls} aria-hidden>
          {text.split(/(\s+)/).map((token, wi) => {
            if (/^\s+$/.test(token)) return token === "\n" ? <br key={wi} /> : " ";
            if (!token) return null;
            return (
              <span key={wi} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
                {mode === "chars" ? (
                  token.split("").map((ch, ci) => (
                    <span key={ci} className="split-in inline-block will-change-transform">
                      {ch}
                    </span>
                  ))
                ) : (
                  <span className="split-in inline-block will-change-transform">{token}</span>
                )}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
