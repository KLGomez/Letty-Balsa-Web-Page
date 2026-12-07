import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { siteConfig } from "@/data/siteConfig";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl = getSiteUrl();
const siteOrigin = siteUrl.origin;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: [
    "Letty Balsa",
    "Conversation Meeting Point",
    "VOICE METHOD",
    "Strategic English Performance",
    "Performance Coach for Global Leaders",
    "inglés ejecutivo bajo presión",
    "entrenamiento estratégico de fluidez en inglés",
    "comunicación ejecutiva en inglés",
    "inglés para directivos y empresarios",
    "Elite VOICE",
    "Emergency Sessions",
  ],
  authors: [{ name: siteConfig.founderName, url: siteOrigin }],
  creator: siteConfig.founderName,
  publisher: siteConfig.brandName,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.seo.locale,
    url: "/",
    siteName: siteConfig.brandName,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [
      {
        url: siteConfig.media.lettyPortrait,
        alt: `${siteConfig.founderName} — ${siteConfig.roleTitle}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [siteConfig.media.lettyPortrait],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteOrigin}/#letty-balsa`,
      name: siteConfig.founderName,
      jobTitle: siteConfig.roleTitle,
      description: siteConfig.seo.description,
      url: siteOrigin,
      image: `${siteOrigin}${siteConfig.media.lettyPortrait}`,
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.whatsappDisplay,
      sameAs: [siteConfig.contact.instagramUrl],
      worksFor: {
        "@id": `${siteOrigin}/#conversation-meeting-point`,
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteOrigin}/#conversation-meeting-point`,
      name: `${siteConfig.brandName} — ${siteConfig.methodName}`,
      alternateName: siteConfig.brandName,
      slogan: siteConfig.tagline,
      description: siteConfig.seo.description,
      url: siteOrigin,
      image: `${siteOrigin}${siteConfig.media.lettyPortrait}`,
      logo: `${siteOrigin}${siteConfig.media.logos.principalDorado}`,
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.whatsappDisplay,
      founder: {
        "@id": `${siteOrigin}/#letty-balsa`,
      },
      sameAs: [siteConfig.contact.instagramUrl],
      areaServed: ["AR", "LATAM", "US", "ES"],
      availableLanguage: ["es", "en"],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${montserrat.variable} ${cormorantGaramond.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-brand-navy text-brand-white font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
