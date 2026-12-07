export type SectionDividerTheme = "dark" | "light";

export interface SectionDividerProps {
  label: string;
  rightLabel?: string;
  theme?: SectionDividerTheme;
  className?: string;
}

export function SectionDivider({
  label,
  rightLabel = "LETTY BALSA",
  theme = "dark",
  className = "",
}: SectionDividerProps) {
  const leftTextColor =
    theme === "dark" ? "text-brand-gold" : "text-brand-navy/85";
  const rightTextColor =
    theme === "dark" ? "text-brand-taupe" : "text-brand-taupe";

  return (
    <div
      className={`w-full border-b border-brand-gold/40 pb-3 flex items-center justify-between gap-4 ${className}`.trim()}
    >
      <span
        className={`font-sans text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] ${leftTextColor}`}
      >
        {label}
      </span>

      <span
        className={`font-sans text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] shrink-0 ${rightTextColor}`}
      >
        {rightLabel}
      </span>
    </div>
  );
}
