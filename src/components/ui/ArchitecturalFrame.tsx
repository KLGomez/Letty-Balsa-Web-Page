import type { ReactNode } from "react";

export type ArchitecturalFrameTheme = "dark" | "light";
export type ArchitecturalFrameSize = "sm" | "md" | "lg";
export type ArchitecturalFramePadding = "none" | "sm" | "md" | "lg";

export interface ArchitecturalFrameProps {
  children: ReactNode;
  theme?: ArchitecturalFrameTheme;
  elevated?: boolean;
  cornerSize?: ArchitecturalFrameSize;
  padding?: ArchitecturalFramePadding;
  className?: string;
}

const CORNER_SIZE_CLASSES: Record<ArchitecturalFrameSize, string> = {
  sm: "w-3 h-3",
  md: "w-4 h-4 sm:w-5 sm:h-5",
  lg: "w-6 h-6 sm:w-8 sm:h-8",
};

const PADDING_CLASSES: Record<ArchitecturalFramePadding, string> = {
  none: "",
  sm: "p-5 sm:p-6",
  md: "p-6 sm:p-8 lg:p-10",
  lg: "p-8 sm:p-10 lg:p-12",
};

export function ArchitecturalFrame({
  children,
  theme = "dark",
  elevated = true,
  cornerSize = "md",
  padding = "md",
  className = "",
}: ArchitecturalFrameProps) {
  const surfaceClasses =
    theme === "dark"
      ? `${elevated ? "bg-brand-navy-elevated" : "bg-transparent"} border-brand-gold/20 text-brand-white`
      : `${elevated ? "bg-brand-cream" : "bg-transparent"} border-brand-sand text-brand-navy`;

  const cornerDim = CORNER_SIZE_CLASSES[cornerSize];

  return (
    <div
      className={`relative border ${surfaceClasses} ${PADDING_CLASSES[padding]} ${className}`.trim()}
    >
      {/* Top-left architectural L corner */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-px -left-px ${cornerDim} border-t border-l border-brand-gold`}
      />
      {/* Top-right architectural L corner */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-px -right-px ${cornerDim} border-t border-r border-brand-gold`}
      />
      {/* Bottom-left architectural L corner */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-px -left-px ${cornerDim} border-b border-l border-brand-gold`}
      />
      {/* Bottom-right architectural L corner */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-px -right-px ${cornerDim} border-b border-r border-brand-gold`}
      />

      {children}
    </div>
  );
}
