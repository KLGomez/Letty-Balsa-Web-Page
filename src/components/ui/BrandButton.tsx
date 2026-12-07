import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type BrandButtonVariant =
  | "primary"
  | "outline-gold"
  | "outline-navy"
  | "ghost-ivory";

export type BrandButtonSize = "sm" | "md" | "lg";

export interface BrandButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  children: ReactNode;
  variant?: BrandButtonVariant;
  size?: BrandButtonSize;
  href?: string;
  target?: string;
  rel?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<BrandButtonVariant, string> = {
  primary:
    "bg-brand-gold text-brand-navy border-brand-gold hover:bg-brand-gold-hover hover:border-brand-gold-hover",
  "outline-gold":
    "bg-transparent text-brand-gold border-brand-gold hover:bg-brand-gold hover:text-brand-navy",
  "outline-navy":
    "bg-transparent text-brand-navy border-brand-navy hover:bg-brand-navy hover:text-brand-white",
  "ghost-ivory":
    "bg-transparent text-brand-ivory border-transparent hover:border-brand-gold/40 hover:text-brand-gold",
};

const SIZE_CLASSES: Record<BrandButtonSize, string> = {
  sm: "px-5 py-2.5 text-[11px]",
  md: "px-7 py-3.5 text-xs",
  lg: "px-9 py-4 text-xs sm:text-[13px]",
};

export function BrandButton({
  children,
  variant = "primary",
  size = "md",
  href,
  target,
  rel,
  icon,
  iconPosition = "right",
  fullWidth = false,
  className = "",
  type = "button",
  ...buttonProps
}: BrandButtonProps) {
  const baseClasses = [
    "inline-flex items-center justify-center gap-3",
    "border font-sans font-semibold uppercase tracking-[0.18em]",
    "transition-colors duration-300 cursor-pointer",
    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {icon && iconPosition === "left" && (
        <span className="shrink-0 inline-flex items-center">{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === "right" && (
        <span className="shrink-0 inline-flex items-center">{icon}</span>
      )}
    </>
  );

  if (href) {
    const isInternalRoute =
      href.startsWith("/") && !href.startsWith("//") && !target;
    const computedRel =
      rel ?? (target === "_blank" ? "noopener noreferrer" : undefined);

    if (isInternalRoute) {
      return (
        <Link href={href} className={baseClasses}>
          {content}
        </Link>
      );
    }

    return (
      <a href={href} target={target} rel={computedRel} className={baseClasses}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={baseClasses} {...buttonProps}>
      {content}
    </button>
  );
}
