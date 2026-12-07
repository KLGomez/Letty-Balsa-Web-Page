export type SignatureMarkTheme = "gold" | "dark" | "light";
export type SignatureMarkSize = "sm" | "md" | "lg";
export type SignatureMarkAlign = "left" | "center" | "right";

export interface SignatureMarkProps {
  theme?: SignatureMarkTheme;
  size?: SignatureMarkSize;
  showSubtitle?: boolean;
  align?: SignatureMarkAlign;
  className?: string;
}

const THEME_COLOR_CLASSES: Record<SignatureMarkTheme, string> = {
  gold: "text-brand-gold",
  dark: "text-brand-navy",
  light: "text-brand-white",
};

const SUBTITLE_COLOR_CLASSES: Record<SignatureMarkTheme, string> = {
  gold: "text-brand-taupe",
  dark: "text-brand-navy/70",
  light: "text-brand-ivory/75",
};

const SIZE_SVG_CLASSES: Record<SignatureMarkSize, string> = {
  sm: "w-36 h-auto",
  md: "w-44 sm:w-48 h-auto",
  lg: "w-56 sm:w-64 h-auto",
};

const ALIGN_CLASSES: Record<SignatureMarkAlign, string> = {
  left: "items-start text-left",
  center: "items-center text-center",
  right: "items-end text-right",
};

export function SignatureMark({
  theme = "gold",
  size = "md",
  showSubtitle = true,
  align = "left",
  className = "",
}: SignatureMarkProps) {
  return (
    <div
      className={`inline-flex flex-col ${ALIGN_CLASSES[align]} ${className}`.trim()}
    >
      <svg
        viewBox="0 0 280 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Letty Balsa — VOICE METHOD®"
        className={`${SIZE_SVG_CLASSES[size]} ${THEME_COLOR_CLASSES[theme]}`}
      >
        {/* Calligraphic "Letty" */}
        <path
          d="M22 44 C15 44, 12 37, 17 27 C23 15, 34 8, 41 9 C45 10, 42 18, 33 29 C25 39, 17 47, 14 52 C19 49, 29 47, 42 47 C47 47, 52 45, 56 41"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M55 41 C61 38, 66 34, 65 31 C64 29, 59 31, 57 36 C55 41, 58 45, 64 44 C70 43, 76 36, 81 26 L75 43 C74 46, 78 46, 83 41 C88 35, 92 26, 95 19 L88 43 C87 46, 91 46, 96 41 C100 37, 102 33, 103 31 C101 37, 102 44, 107 43 C111 42, 114 37, 116 32 C115 39, 113 51, 106 58 C100 63, 94 61, 96 55 C98 49, 109 45, 121 41"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Crossbar for "tt" */}
        <path
          d="M72 28 C82 26, 94 24, 104 24"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />

        {/* Calligraphic "Balsa" */}
        <path
          d="M144 13 C140 24, 136 37, 133 48"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M135 20 C142 12, 158 10, 161 17 C163 23, 152 29, 141 30 C154 29, 166 33, 165 40 C164 47, 148 49, 134 46"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M170 40 C172 34, 178 30, 182 32 C185 34, 182 42, 176 44 C172 45, 170 42, 171 39 M183 33 C181 39, 182 44, 187 44 C193 43, 201 31, 206 16 C201 30, 197 41, 199 44 C202 46, 209 39, 214 32 C217 31, 219 34, 217 38 C215 42, 211 45, 209 44 M222 39 C225 34, 231 30, 235 32 C238 34, 235 42, 229 44 C225 45, 223 42, 224 39 M236 33 C234 40, 236 44, 244 43 C251 42, 260 39, 268 37"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showSubtitle && (
        <div className="mt-1.5 flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-px w-4 bg-brand-gold/60 shrink-0"
          />
          <span
            className={`font-sans text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.36em] ${SUBTITLE_COLOR_CLASSES[theme]}`}
          >
            VOICE METHOD<sup className="text-[7px] ml-0.5 tracking-normal">®</sup>
          </span>
        </div>
      )}
    </div>
  );
}
