// Section label: gradient-edged tag with a live dot, the name and the section number.
export default function Eyebrow({
  index,
  children,
  light = false,
}: {
  index: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <span
      className={`inline-flex rounded-[6px] p-px ${
        light
          ? "bg-[linear-gradient(135deg,rgba(5,6,6,0.35),rgba(5,6,6,0.06)_45%,rgba(86,246,171,0.7))]"
          : "bg-[linear-gradient(135deg,rgba(255,255,255,0.55),rgba(255,255,255,0.08)_45%,rgba(86,246,171,0.75))]"
      }`}
    >
      <span
        className={`flex items-center gap-3 rounded-[5px] py-2 pl-3.5 pr-3 ${
          light ? "bg-white text-ink" : "bg-ink text-white"
        }`}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping-soft absolute inset-0 rounded-full bg-ember" />
          <span className="relative h-2 w-2 rounded-full bg-ember" />
        </span>
        <span className="text-[14px] font-medium tracking-[-0.01em]">{children}</span>
        <span className={`h-3 w-px ${light ? "bg-ink/15" : "bg-white/15"}`} />
        <span className={`font-mono text-[11px] ${light ? "text-ink/45" : "text-white/40"}`}>{index}</span>
      </span>
    </span>
  );
}
