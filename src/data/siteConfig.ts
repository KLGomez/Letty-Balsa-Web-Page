export interface SiteBrandIdentity {
  readonly brandName: string;
  readonly founderName: string;
  readonly methodName: string;
  readonly roleTitle: string;
  readonly positioningLine: string;
  readonly tagline: string;
  readonly experienceYearsLabel: string;
}

export interface SiteContactConfig {
  readonly instagramHandle: string;
  readonly instagramUrl: string;
  readonly email: string;
  readonly whatsappDisplay: string;
  readonly whatsappNumber: string;
  readonly bookingUrl: string;
}

export interface SiteMediaAssets {
  readonly vslVideo: string;
  readonly christianVideo: string;
  readonly marcelaVideo: string;
  readonly lettyHeroPortrait: string;
  readonly lettyPortrait: string;
  readonly riversidePhoto: string;
  readonly logos: {
    readonly principalDorado: string;
    readonly secundarioMarfil: string;
    readonly secundarioDorado: string;
    readonly secundarioAzul: string;
    readonly isotipoDorado: string;
  };
}

export interface SiteVisualTokens {
  readonly navy: "#151B27";
  readonly gold: "#B1884E";
  readonly ivory: "#F2EBDD";
}

export interface SiteNavItem {
  readonly label: string;
  readonly href: string;
}

export interface RouteSeoEntry {
  readonly title: string;
  readonly description: string;
  readonly canonical:
    | "/"
    | "/metodo"
    | "/programas"
    | "/sobre-letty"
    | "/experiencias";
}

export interface SiteRouteSeo {
  readonly home: RouteSeoEntry;
  readonly metodo: RouteSeoEntry;
  readonly programas: RouteSeoEntry;
  readonly sobreLetty: RouteSeoEntry;
  readonly experiencias: RouteSeoEntry;
}

export interface SiteConfig {
  readonly brandName: string;
  readonly founderName: string;
  readonly methodName: string;
  readonly roleTitle: string;
  readonly positioningLine: string;
  readonly tagline: string;
  readonly identity: SiteBrandIdentity;
  readonly contact: SiteContactConfig;
  readonly media: SiteMediaAssets;
  readonly palette: SiteVisualTokens;
  readonly navigation: readonly SiteNavItem[];
  readonly seo: {
    readonly title: string;
    readonly description: string;
    readonly locale: string;
  };
  readonly routeSeo: SiteRouteSeo;
}

export const siteConfig: SiteConfig = {
  brandName: "Conversation Meeting Point",
  founderName: "Letty Balsa",
  methodName: "VOICE METHOD®",
  roleTitle: "Performance Coach for Global Leaders",
  positioningLine: "Strategic English Performance for International Decision-Makers.",
  tagline: "Fluency isn't learned. It's trained under pressure.",

  identity: {
    brandName: "Conversation Meeting Point",
    founderName: "Letty Balsa",
    methodName: "VOICE METHOD®",
    roleTitle: "Performance Coach for Global Leaders",
    positioningLine: "Strategic English Performance for International Decision-Makers.",
    tagline: "Fluency isn't learned. It's trained under pressure.",
    experienceYearsLabel: "Más de 30 años",
  },

  contact: {
    instagramHandle: "@lettybalsa.voice",
    instagramUrl: "https://instagram.com/lettybalsa.voice",
    email: "leticiabalsa@hotmail.com",
    whatsappDisplay: "+54 9 11 3019-1215",
    whatsappNumber: "5491130191215",
    bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  },

  media: {
    vslVideo: process.env.NEXT_PUBLIC_VSL_VIDEO_URL || "/media/letty-vsl.mp4",
    christianVideo:
      process.env.NEXT_PUBLIC_CHRISTIAN_VIDEO_URL || "/media/christian-testimonio.mp4",
    marcelaVideo:
      process.env.NEXT_PUBLIC_MARCELA_VIDEO_URL || "/media/marcela-testimonio.mp4",
    lettyHeroPortrait: "/assets/images/letty-hero.jpg",
    lettyPortrait: "/assets/images/letty-editorial.jpg",
    riversidePhoto: "/assets/images/cmp-riverside.jpg",
    logos: {
      principalDorado: "/assets/logos/logo-principal-dorado.svg",
      secundarioMarfil: "/assets/logos/logo-secundario-marfil.svg",
      secundarioDorado: "/assets/logos/logo-secundario-dorado.svg",
      secundarioAzul: "/assets/logos/logo-secundario-azul.svg",
      isotipoDorado: "/assets/logos/isotipo-dorado.svg",
    },
  },

  palette: {
    navy: "#151B27",
    gold: "#B1884E",
    ivory: "#F2EBDD",
  },

  navigation: [
    { label: "El Método", href: "/metodo" },
    { label: "Programas", href: "/programas" },
    { label: "Letty Balsa", href: "/sobre-letty" },
    { label: "Experiencias", href: "/experiencias" },
  ],

  seo: {
    title: "Letty Balsa | Conversation Meeting Point — VOICE METHOD®",
    description:
      "Strategic English Performance for International Decision-Makers. Entrenamiento estratégico de fluidez en inglés bajo presión para líderes, ejecutivos y profesionales globales.",
    locale: "es_AR",
  },

  routeSeo: {
    home: {
      title: "Letty Balsa | Conversation Meeting Point — VOICE METHOD®",
      description:
        "Entrenamiento estratégico en inglés bajo presión para ejecutivos y líderes con base B1+. Strategic English Performance for International Decision-Makers.",
      canonical: "/",
    },
    metodo: {
      title: "VOICE METHOD® | El Método y Perfil Requerido — Letty Balsa",
      description:
        "Cinco capas en paralelo (Voice Activation, Organized Thinking, Interactive Listening, Confident Communication y Executive Execution) para profesionales con base B1+.",
      canonical: "/metodo",
    },
    programas: {
      title:
        "Programas y Condiciones | Letty Balsa — Conversation Meeting Point",
      description:
        "Elite VOICE — 30 días, Paquetes 1:1 personalizados, Emergency Sessions, Executive Strategy Division bajo NDA, Voice Foundations y Fluency Kits por industria.",
      canonical: "/programas",
    },
    sobreLetty: {
      title: "Sobre Letty Balsa | Trayectoria, Resultados y Testimonios",
      description:
        "Más de 30 años entrenando la voz ejecutiva en inglés de líderes, empresarios y profesionales globales. Resultados verificables y testimonios autorizados.",
      canonical: "/sobre-letty",
    },
    experiencias: {
      title: "Conversation Meeting Point Experiences | Veladas Invitation Only",
      description:
        "Encuentros presenciales curados de 6 a 8 personas en inglés bajo modalidad invitation only. Siete formatos y experiencia privada Host Your Own.",
      canonical: "/experiencias",
    },
  },
};

export function getWhatsAppUrl(prefilledMessage?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  if (!prefilledMessage) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(prefilledMessage)}`;
}
