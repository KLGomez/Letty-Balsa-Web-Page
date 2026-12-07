import Link from "next/link";
import { EditorialHeading } from "@/components/ui";
import type { MixedHeadline } from "@/data/landingContent";

export interface PageHeaderAnchor {
  readonly label: string;
  readonly href: string;
}

export interface PageHeaderProps {
  readonly eyebrow: string;
  readonly headline: MixedHeadline;
  readonly subtitle: string;
  readonly anchors?: readonly PageHeaderAnchor[];
}

export function PageHeader({
  eyebrow,
  headline,
  subtitle,
  anchors,
}: PageHeaderProps) {
  return (
    <section className="bg-brand-navy text-brand-white pt-28 pb-12 sm:pt-32 sm:pb-16 border-b border-brand-gold/25">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <EditorialHeading
            as="h1"
            theme="dark"
            eyebrow={eyebrow}
            prefix={headline.prefix}
            accent={headline.accent}
            suffix={headline.suffix}
            subtitle={subtitle}
          />
        </div>

        {anchors && anchors.length > 0 && (
          <nav
            aria-label="Accesos rápidos de sección"
            className="mt-8 pt-6 border-t border-brand-gold/20 flex flex-wrap items-center gap-2.5"
          >
            {anchors.map((anchor) => (
              <Link
                key={anchor.href}
                href={anchor.href}
                className="border border-brand-gold/35 bg-brand-navy-elevated px-3.5 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-brand-ivory/85 hover:border-brand-gold hover:text-brand-gold transition-colors duration-300"
              >
                {anchor.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
