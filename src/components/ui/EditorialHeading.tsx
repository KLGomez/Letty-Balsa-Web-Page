import type { ReactNode } from "react";

export type EditorialHeadingTheme = "dark" | "light";
export type EditorialHeadingAlign = "left" | "center" | "right";
export type EditorialHeadingLevel = "h1" | "h2" | "h3" | "h4";

export interface EditorialHeadingProps {
  eyebrow?: string;
  prefix: string;
  accent?: string;
  suffix?: string;
  subtitle?: ReactNode;
  theme?: EditorialHeadingTheme;
  align?: EditorialHeadingAlign;
  as?: EditorialHeadingLevel;
  className?: string;
  headingClassName?: string;
}

const ALIGN_CLASSES: Record<EditorialHeadingAlign, string> = {
  left: "text-left items-start",
  center: "text-center items-center",
  right: "text-right items-end",
};

const LEVEL_SIZE_CLASSES: Record<EditorialHeadingLevel, string> = {
  h1: "text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06]",
  h2: "text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1]",
  h3: "text-2xl sm:text-3xl leading-[1.15]",
  h4: "text-xl sm:text-2xl leading-[1.2]",
};

export function EditorialHeading({
  eyebrow,
  prefix,
  accent,
  suffix,
  subtitle,
  theme = "dark",
  align = "left",
  as: Tag = "h2",
  className = "",
  headingClassName = "",
}: EditorialHeadingProps) {
  const titleColor = theme === "dark" ? "text-brand-white" : "text-brand-navy";
  const subtitleColor =
    theme === "dark" ? "text-brand-ivory/80" : "text-brand-navy/75";

  return (
    <div className={`flex flex-col ${ALIGN_CLASSES[align]} ${className}`.trim()}>
      {eyebrow && (
        <div
          className={`mb-4 flex items-center gap-3 ${
            align === "center"
              ? "justify-center"
              : align === "right"
                ? "justify-end"
                : "justify-start"
          }`}
        >
          <span
            aria-hidden="true"
            className="h-px w-6 bg-brand-gold/70 shrink-0"
          />
          <span className="font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-brand-gold">
            {eyebrow}
          </span>
        </div>
      )}

      <Tag
        className={`font-sans font-bold tracking-[-0.02em] ${LEVEL_SIZE_CLASSES[Tag]} ${titleColor} ${headingClassName}`.trim()}
      >
        {prefix}
        {accent && (
          <>
            {" "}
            <span className="font-serif italic font-normal text-brand-gold text-[1.12em] tracking-normal">
              {accent}
            </span>
          </>
        )}
        {suffix && <> {suffix}</>}
      </Tag>

      {subtitle && (
        <p
          className={`mt-5 max-w-2xl font-sans text-base sm:text-lg font-light leading-relaxed ${subtitleColor}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
