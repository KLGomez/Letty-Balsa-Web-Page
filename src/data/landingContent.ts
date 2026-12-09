export type VisualSurface = "navy" | "ivory";

/**
 * Texto de titular mixto: `accent` se renderiza en serif itálica dorada (#B1884E).
 */
export interface MixedHeadline {
  readonly prefix: string;
  readonly accent: string;
  readonly suffix: string;
}

export interface HeroSection {
  readonly id: "hero";
  readonly surface: VisualSurface;
  readonly eyebrow: string;
  readonly headline: MixedHeadline;
  readonly subheadline: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly anchorLine: string;
  readonly vslLabel: string;
}

export interface PageHeaderContent {
  readonly eyebrow: string;
  readonly headline: MixedHeadline;
  readonly subtitle: string;
}

export interface PageHeadersConfig {
  readonly metodo: PageHeaderContent;
  readonly programas: PageHeaderContent;
  readonly sobreLetty: PageHeaderContent;
  readonly experiencias: PageHeaderContent;
}

export interface HomePainCostBullet {
  readonly number: "01" | "02" | "03";
  readonly text: string;
}

export interface HomeMethodTeaserLayer {
  readonly letter: VoiceLayerLetter;
  readonly label: string;
  readonly summary: string;
}

export interface HomeProgramCoreCard {
  readonly id: string;
  readonly title: string;
  readonly investment: string;
  readonly summary: string;
  readonly ctaLabel: string;
  readonly href: string;
}

export interface HomeProgramComplementaryLink {
  readonly label: string;
  readonly href: string;
}

export interface HomeSummarySection {
  readonly painCost: {
    readonly surface: VisualSurface;
    readonly eyebrow: string;
    readonly headline: MixedHeadline;
    readonly lead: string;
    readonly costBullets: readonly HomePainCostBullet[];
    readonly ctaLabel: string;
    readonly ctaHref: string;
  };
  readonly methodTeaser: {
    readonly surface: VisualSurface;
    readonly eyebrow: string;
    readonly headline: string;
    readonly subheadline: string;
    readonly layers: readonly HomeMethodTeaserLayer[];
    readonly ctaLabel: string;
    readonly ctaHref: string;
  };
  readonly programsSummary: {
    readonly surface: VisualSurface;
    readonly eyebrow: string;
    readonly headline: MixedHeadline;
    readonly subheadline: string;
    readonly coreCards: readonly HomeProgramCoreCard[];
    readonly complementaryLabel: string;
    readonly complementaryLinks: readonly HomeProgramComplementaryLink[];
  };
  readonly authorityProof: {
    readonly surface: VisualSurface;
    readonly eyebrow: string;
    readonly experienceYears: string;
    readonly roleTitle: string;
    readonly headline: MixedHeadline;
    readonly summary: string;
    readonly ctaLabel: string;
    readonly ctaHref: string;
    readonly testimonialsEyebrow: string;
    readonly testimonialIds: readonly ("christian" | "marcela")[];
  };
}

export interface NeuroMechanismStep {
  readonly index: string;
  readonly title: string;
  readonly description: string;
}

export interface PainSection {
  readonly id: "dolor";
  readonly surface: VisualSurface;
  readonly eyebrow: string;
  readonly headline: MixedHeadline;
  readonly paragraphs: readonly string[];
  readonly neuroExplanationTitle: string;
  readonly neuroSteps: readonly NeuroMechanismStep[];
  readonly closingStatement: string;
}

export interface CostScenario {
  readonly index: string;
  readonly label: string;
  readonly detail: string;
}

export interface CostSection {
  readonly id: "costo";
  readonly surface: VisualSurface;
  readonly eyebrow: string;
  readonly headline: MixedHeadline;
  readonly subheadline: string;
  readonly scenarios: readonly CostScenario[];
  readonly closingStatement: string;
}

export type VoiceLayerLetter = "V" | "O" | "I" | "C" | "E";

export interface VoiceLayer {
  readonly letter: VoiceLayerLetter;
  readonly name: string;
  readonly title: string;
  readonly summary: string;
  readonly executiveDescription: string;
  readonly predominantStage: string;
  readonly featuredTechniques: readonly string[];
}

export interface InterventionLevel {
  readonly code: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly focuses: readonly string[];
}

export interface MethodSection {
  readonly id: "metodo";
  readonly surface: VisualSurface;
  readonly eyebrow: string;
  readonly methodName: string;
  readonly anchorQuote: string;
  readonly layersHeadline: MixedHeadline;
  readonly introParagraphs: readonly string[];
  readonly layers: readonly VoiceLayer[];
  readonly interventionTitle: string;
  readonly interventionSubtitle: string;
  readonly interventionLevels: readonly InterventionLevel[];
}

export interface BuyerPersona {
  readonly number: string;
  readonly title: string;
  readonly scenario: string;
  readonly anchorPhrase: string;
  readonly recommendedPath: string;
}

export interface DisqualifierItem {
  readonly statement: string;
  readonly explanation: string;
}

export interface AudienceSection {
  readonly id: "audiencia";
  readonly surface: VisualSurface;
  readonly eyebrow: string;
  readonly headline: MixedHeadline;
  readonly intro: string;
  readonly personas: readonly BuyerPersona[];
  readonly closingNote: string;
  readonly notFor: {
    readonly eyebrow: string;
    readonly headline: MixedHeadline;
    readonly subheadline: string;
    readonly items: readonly DisqualifierItem[];
  };
}

export interface EliteVoiceStage {
  readonly stage: string;
  readonly name: string;
  readonly timeframe: string;
  readonly focus: string;
}

export interface OneToOnePackage {
  readonly id: string;
  readonly name: string;
  readonly hours: number;
  readonly investment: string;
  readonly window: string;
  readonly paymentScheme: string;
  readonly idealFor: string;
  readonly ctaLabel: string;
  readonly featured: boolean;
}

export interface ProgramsSection {
  readonly id: "programas";
  readonly surface: VisualSurface;
  readonly eyebrow: string;
  readonly headline: MixedHeadline;
  readonly subheadline: string;
  readonly ctaLabel: string;
  readonly eliteVoice: {
    readonly id: string;
    readonly tier: string;
    readonly title: string;
    readonly subtitle: string;
    readonly investment: string;
    readonly paymentScheme: string;
    readonly duration: string;
    readonly prerequisite: string;
    readonly description: string;
    readonly ctaLabel: string;
    readonly stages: readonly EliteVoiceStage[];
    readonly finalPacks: readonly {
      readonly code: string;
      readonly officialName: string;
      readonly description: string;
    }[];
    readonly includes: readonly string[];
  };
  readonly oneToOnePackages: {
    readonly id: string;
    readonly title: string;
    readonly subtitle: string;
    readonly items: readonly OneToOnePackage[];
  };
  readonly emergencySessions: {
    readonly id: string;
    readonly tier: string;
    readonly title: string;
    readonly investment: string;
    readonly followUpInvestment: string;
    readonly bookingWindow: string;
    readonly paymentPolicy: string;
    readonly subtitle: string;
    readonly description: string;
    readonly includesProtocol: string;
    readonly highlights: readonly string[];
    readonly ctaLabel: string;
  };
  readonly executiveStrategyDivision: {
    readonly id: string;
    readonly tier: string;
    readonly title: string;
    readonly investment: string;
    readonly prerequisite: string;
    readonly anchorQuotes: readonly [string, string];
    readonly description: string;
    readonly workAreas: readonly string[];
    readonly ctaLabel: string;
  };
  readonly voiceFoundations: {
    readonly id: string;
    readonly tier: string;
    readonly title: string;
    readonly investment: string;
    readonly format: string;
    readonly targetLevel: string;
    readonly description: string;
    readonly highlights: readonly string[];
    readonly ctaLabel: string;
  };
  readonly fluencyKits: {
    readonly id: string;
    readonly tier: string;
    readonly title: string;
    readonly investment: string;
    readonly format: string;
    readonly description: string;
    readonly kitStructure: readonly string[];
    readonly industries: readonly string[];
    readonly ctaLabel: string;
  };
}

export interface ResultOutcome {
  readonly index: string;
  readonly title: string;
  readonly description: string;
}

export interface ResultsSection {
  readonly id: "resultados";
  readonly surface: VisualSurface;
  readonly eyebrow: string;
  readonly headline: MixedHeadline;
  readonly subheadline: string;
  readonly outcomes: readonly ResultOutcome[];
  readonly closingInsight: string;
}

export interface AboutSection {
  readonly id: "sobre-letty";
  readonly surface: VisualSurface;
  readonly eyebrow: string;
  readonly name: string;
  readonly roleTitle: string;
  readonly headline: MixedHeadline;
  readonly experienceYears: string;
  readonly paragraphs: readonly string[];
  readonly pillars: readonly {
    readonly title: string;
    readonly detail: string;
  }[];
  readonly anchorQuotes: readonly [string, string];
}

export interface VideoTestimonial {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly videoKey: "christian" | "marcela";
  readonly hasVerifiedQuote: boolean;
  readonly quote?: string;
  readonly description: string;
}

export interface TestimonialsSection {
  readonly id: "testimonios";
  readonly surface: VisualSurface;
  readonly eyebrow: string;
  readonly headline: MixedHeadline;
  readonly subheadline: string;
  readonly items: readonly VideoTestimonial[];
  readonly confidentialityNote: string;
}

export interface ExperienceFormat {
  readonly name: string;
  readonly moment: string;
  readonly setting: string;
  readonly summary: string;
}

export interface ExperiencesSection {
  readonly id: "experiencias";
  readonly surface: VisualSurface;
  readonly eyebrow: string;
  readonly headline: MixedHeadline;
  readonly subheadline: string;
  readonly description: string;
  readonly investment: string;
  readonly accessModel: string;
  readonly groupParameters: string;
  readonly formats: readonly ExperienceFormat[];
  readonly hostYourOwn: {
    readonly badge: string;
    readonly title: string;
    readonly description: string;
  };
  readonly ctaLabel: string;
}

export interface EngagementTermBlock {
  readonly number: string;
  readonly title: string;
  readonly summary: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface TermsAndFaqSection {
  readonly id: "condiciones";
  readonly surface: VisualSurface;
  readonly eyebrow: string;
  readonly headline: MixedHeadline;
  readonly subheadline: string;
  readonly engagementTermsTitle: string;
  readonly engagementTerms: readonly EngagementTermBlock[];
  readonly faqTitle: string;
  readonly faqs: readonly FaqItem[];
}

export type AdmissionProfileId =
  | "empresario"
  | "ejecutivo"
  | "profesional"
  | "artista"
  | "social"
  | "asistente";

export type AdmissionLevelId = "A2_B1" | "B1_PLUS" | "B2_C1";

export type AdmissionUrgencyId =
  | "INMEDIATA_14D"
  | "INTENSIVA_30D"
  | "SOSTENIDA_AGENDA"
  | "INDUSTRIA_O_EXPERIENCIA";

export interface AdmissionOption<T extends string> {
  readonly id: T;
  readonly label: string;
  readonly detail: string;
}

export interface AdmissionRecommendation {
  readonly programId: string;
  readonly programName: string;
  readonly investment: string;
  readonly timeframe: string;
  readonly rationale: string;
  readonly nextStepCta: string;
  readonly secondaryOption?: string;
}

export interface AdmissionFlowConfig {
  readonly eyebrow: string;
  readonly headline: MixedHeadline;
  readonly subheadline: string;
  readonly steps: readonly [string, string, string];
  readonly profiles: readonly AdmissionOption<AdmissionProfileId>[];
  readonly levels: readonly AdmissionOption<AdmissionLevelId>[];
  readonly urgencies: readonly AdmissionOption<AdmissionUrgencyId>[];
  readonly recommendations: Readonly<
    Record<
      AdmissionLevelId,
      Readonly<Record<AdmissionUrgencyId, AdmissionRecommendation>>
    >
  >;
}

export interface FinalCtaSection {
  readonly id: "entrevista";
  readonly surface: VisualSurface;
  readonly eyebrow: string;
  readonly headline: MixedHeadline;
  readonly body: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly leadMagnetNote: string;
}

export interface FooterSection {
  readonly surface: VisualSurface;
  readonly lockup: string;
  readonly roleTitle: string;
  readonly positioningLine: string;
  readonly tagline: string;
  readonly copyright: string;
  readonly legalLinks: readonly {
    readonly label: string;
    readonly href: string;
  }[];
}

export interface LandingContent {
  readonly hero: HeroSection;
  readonly pageHeaders: PageHeadersConfig;
  readonly homeSummary: HomeSummarySection;
  readonly pain: PainSection;
  readonly cost: CostSection;
  readonly method: MethodSection;
  readonly audience: AudienceSection;
  readonly programs: ProgramsSection;
  readonly results: ResultsSection;
  readonly about: AboutSection;
  readonly testimonials: TestimonialsSection;
  readonly experiences: ExperiencesSection;
  readonly termsAndFaq: TermsAndFaqSection;
  readonly admissionFlow: AdmissionFlowConfig;
  readonly finalCta: FinalCtaSection;
  readonly footer: FooterSection;
}

export const landingContent: LandingContent = {
  hero: {
    id: "hero",
    surface: "navy",
    eyebrow: "CONVERSATION MEETING POINT · VOICE METHOD®",
    headline: {
      prefix: "Tu inglés tiene que estar",
      accent: "a la altura",
      suffix: "de tu carrera.",
    },
    subheadline:
      "Entrenamiento estratégico para ejecutivos y líderes que ya tienen base en inglés y necesitan voz disponible bajo presión.",
    primaryCta: "Pedir entrevista estratégica",
    secondaryCta: "Ver presentación del método",
    anchorLine: "Fluency isn't learned. It's trained under pressure.",
    vslLabel: "Presentación oficial · VOICE METHOD®",
  },

  pageHeaders: {
    metodo: {
      eyebrow: "CONVERSATION MEETING POINT · VOICE METHOD®",
      headline: {
        prefix: "Cómo se entrena",
        accent: "la voz disponible",
        suffix: "bajo presión.",
      },
      subtitle:
        "Cinco capas simultáneas, tres niveles de intervención y el perfil lingüístico B1+ necesario para sostener autoridad oral en escenarios globales.",
    },
    programas: {
      eyebrow: "ARQUITECTURA DE ENTRENAMIENTO",
      headline: {
        prefix: "Programas,",
        accent: "modalidades",
        suffix: "y condiciones claras.",
      },
      subtitle:
        "Cada formato aplica VOICE METHOD® según tu nivel confirmado en diagnóstico y el horizonte real de tus decisiones internacionales.",
    },
    sobreLetty: {
      eyebrow: "Letty Balsa · Performance Coach for Global Leaders",
      headline: {
        prefix: "Más de 30 años devolviendo",
        accent: "la voz ejecutiva",
        suffix: "en inglés.",
      },
      subtitle:
        "Trayectoria boutique 1:1, resultados verificables y testimonios autorizados de líderes que ya entrenaron bajo presión real.",
    },
    experiencias: {
      eyebrow: "CONVERSATION MEETING POINT EXPERIENCES",
      headline: {
        prefix: "Veladas reales donde",
        accent: "la conversación aparece sola.",
        suffix: "",
      },
      subtitle:
        "Encuentros presenciales invitation only de 6 a 8 personas en Buenos Aires y zona norte, junto a la modalidad privada Host Your Own.",
    },
  },

  homeSummary: {
    painCost: {
      surface: "ivory",
      eyebrow: "EL PROBLEMA REAL",
      headline: {
        prefix: "Lo que más duele no es no saber inglés.",
        accent: "Es no parecer quien sos.",
        suffix: "",
      },
      lead: "Bajo presión social, el sistema nervioso cierra la voz antes de articular la primera frase. No falta vocabulario: falla el acceso en el momento decisivo.",
      costBullets: [
        {
          number: "01",
          text: "Reuniones y directorios donde cedés posición por falta de ritmo oral.",
        },
        {
          number: "02",
          text: "Negociaciones cerradas en peores condiciones que en español.",
        },
        {
          number: "03",
          text: "Entrevistas internacionales donde tu autoridad queda diluida.",
        },
      ],
      ctaLabel: "Explorar cómo actúa VOICE METHOD®",
      ctaHref: "/metodo",
    },
    methodTeaser: {
      surface: "navy",
      eyebrow: "EL MÉTODO PROPIETARIO",
      headline: "VOICE METHOD®",
      subheadline:
        "Cinco capas entrenadas en paralelo para transformar inglés pasivo en ejecución oral disponible.",
      layers: [
        {
          letter: "V",
          label: "V — Voice Activation",
          summary: "Activación vocal, respiración, presencia y ritmo aplicado.",
        },
        {
          letter: "O",
          label: "O — Organized Thinking",
          summary: "Claridad estructural, chunking y thought architecture.",
        },
        {
          letter: "I",
          label: "I — Interactive Listening",
          summary: "Escucha activa ante velocidad nativa sin traducción mental.",
        },
        {
          letter: "C",
          label: "C — Confident Communication",
          summary: "Regulación bajo presión, autoridad e identidad propia.",
        },
        {
          letter: "E",
          label: "E — Executive Execution",
          summary: "Desempeño real en reuniones, negociaciones y Q&A.",
        },
      ],
      ctaLabel: "Conocer las 5 capas y el perfil requerido",
      ctaHref: "/metodo",
    },
    programsSummary: {
      surface: "ivory",
      eyebrow: "ARQUITECTURA DE ENTRENAMIENTO",
      headline: {
        prefix: "Caminos diseñados para",
        accent: "tu momento ejecutivo.",
        suffix: "",
      },
      subheadline:
        "Cada línea aplica VOICE METHOD® según tu nivel confirmado, urgencia y agenda.",
      coreCards: [
        {
          id: "elite-voice",
          title: "Elite VOICE — 30 días",
          investment: "30 días · 1:1",
          summary:
            "Inmersión intensiva 1:1 con 30 packs diarios, 4 Stages, Pack 29 (CV) y Pack 30 (Personal Pitch).",
          ctaLabel: "Ver programa",
          href: "/programas#elite-voice",
        },
        {
          id: "paquetes-1-a-1",
          title: "Paquetes 1:1 Personalizados",
          investment: "10 · 20 · 30 h",
          summary:
            "Bloques personalizados de 10, 20 o 30 horas con agenda flexible a 30, 40 o 70 días.",
          ctaLabel: "Comparar paquetes",
          href: "/programas#paquetes-1-a-1",
        },
        {
          id: "emergency-sessions",
          title: "Emergency Sessions",
          investment: "Hasta 48 h",
          summary:
            "Intervención de 60 minutos hasta 48 h antes de un evento crítico. Incluye Executive Performance Reset™.",
          ctaLabel: "Ver protocolo",
          href: "/programas#emergency-sessions",
        },
        {
          id: "executive-strategy-division",
          title: "Executive Strategy Division",
          investment: "A medida · NDA",
          summary:
            "Diseño de narrativa, defensa ante board y gestión de crisis bajo NDA (nivel B2/C1).",
          ctaLabel: "Consultar línea",
          href: "/programas#executive-strategy-division",
        },
      ],
      complementaryLabel: "Líneas complementarias",
      complementaryLinks: [
        {
          label: "Voice Foundations (A2 → B1 · Grupos reducidos)",
          href: "/programas#voice-foundations",
        },
        {
          label: "Fluency Kits por industria (Material digital)",
          href: "/programas#fluency-kits",
        },
        {
          label: "Conversation Meeting Point Experiences (Invitation only)",
          href: "/experiencias",
        },
      ],
    },
    authorityProof: {
      surface: "navy",
      eyebrow: "TRAYECTORIA Y EVIDENCIA",
      experienceYears: "Más de 30 años",
      roleTitle: "Performance Coach for Global Leaders",
      headline: {
        prefix: "Más de 30 años entrenando",
        accent: "la voz ejecutiva.",
        suffix: "",
      },
      summary:
        "Fundadora de Conversation Meeting Point y creadora de VOICE METHOD®. Práctica boutique 1:1 que integra neurociencia aplicada, activación vocal y criterio ejecutivo.",
      ctaLabel: "Conocer trayectoria y resultados",
      ctaHref: "/sobre-letty",
      testimonialsEyebrow: "TESTIMONIOS EN VIDEO AUTORIZADOS",
      testimonialIds: ["christian", "marcela"],
    },
  },

  pain: {
    id: "dolor",
    surface: "ivory",
    eyebrow: "EL BLOQUEO BAJO PRESIÓN",
    headline: {
      prefix: "Lo que más duele no es no saber inglés.",
      accent: "Es no parecer quien sos.",
      suffix: "",
    },
    paragraphs: [
      "En español sostenés posiciones y mostrás criterio. En inglés te volvés dubitativo: el sistema nervioso interpreta la presión social como amenaza y cierra la voz antes de articular.",
      "No es falta de conocimiento: falla el acceso en ese instante exacto. Hasta trabajar esa capa neurofisiológica, ninguna instrucción tradicional resuelve el bloqueo.",
    ],
    neuroExplanationTitle: "Mecanismo del bloqueo bajo presión",
    neuroSteps: [
      {
        index: "01",
        title: "Lectura de amenaza social",
        description:
          "En reuniones decisivas o entrevistas ante pares globales, el sistema nervioso entra en estado defensivo.",
      },
      {
        index: "02",
        title: "Cierre vocal y físico",
        description:
          "La respiración se acorta, la garganta se tensa y la voz pierde proyección antes de la primera frase.",
      },
      {
        index: "03",
        title: "Interrupción del acceso",
        description:
          "El vocabulario que ya dominás queda bloqueado, reaparece la traducción mental y se apaga tu identidad profesional.",
      },
    ],
    closingStatement:
      "El bloqueo no es una falla intelectual. Es una respuesta neurofisiológica que se entrena.",
  },

  cost: {
    id: "costo",
    surface: "navy",
    eyebrow: "COSTO DE NO RESOLVERLO",
    headline: {
      prefix: "Lo que se pierde cuando",
      accent: "el inglés bloquea.",
      suffix: "",
    },
    subheadline:
      "Las oportunidades no avisan. Aparecen y se evalúan en el momento.",
    scenarios: [
      {
        index: "01",
        label: "Posiciones sin defensa",
        detail: "Una reunión donde no defendiste lo que tenías que defender.",
      },
      {
        index: "02",
        label: "Acuerdos desfavorables",
        detail: "Una negociación cerrada en peores condiciones que en español.",
      },
      {
        index: "03",
        label: "Identidad diluida",
        detail: "Una entrevista internacional donde no sonaste como vos.",
      },
      {
        index: "04",
        label: "Crecimiento postergado",
        detail: "Un ascenso que pasó al siguiente.",
      },
      {
        index: "05",
        label: "Oportunidades perdidas",
        detail: "Un cliente extranjero que eligió otro proveedor.",
      },
    ],
    closingStatement:
      "Cada una de estas instancias tiene un costo real, calculable. Resolver el bloqueo cuesta menos que cualquiera de ellas.",
  },

  method: {
    id: "metodo",
    surface: "ivory",
    eyebrow: "EL MÉTODO PROPIETARIO",
    methodName: "VOICE METHOD®",
    anchorQuote: "Fluency isn't learned. It's trained under pressure.",
    layersHeadline: {
      prefix: "Cómo se entrena",
      accent: "la voz disponible.",
      suffix: "",
    },
    introParagraphs: [
      "VOICE METHOD® entrena cinco capas en paralelo para profesionales con base B1+ que necesitan ejecutar con autoridad bajo presión real.",
    ],
    layers: [
      {
        letter: "V",
        name: "Voice Activation",
        title: "V — Voice Activation",
        summary:
          "Activación vocal, respiración, presencia, ritmo y pronunciación aplicada.",
        executiveDescription:
          "Prepara el instrumento físico antes de exigirle ejecución. Sin cuerpo ni respiración disponibles, el idioma no emerge.",
        predominantStage: "Stage 1 · VOICE UNLOCK y activación transversal",
        featuredTechniques: [
          "Voice Warm-Up",
          "Pronunciation Reset",
          "Rhythm & Pause",
          "Connected Speech",
          "Minimal Pairs",
          "Shadowing",
        ],
      },
      {
        letter: "O",
        name: "Organized Thinking",
        title: "O — Organized Thinking",
        summary:
          "Estructuras de respuesta, claridad mental, chunking y thought architecture.",
        executiveDescription:
          "Ordena el pensamiento para responder con claridad estructural bajo presión, sin construir cada frase palabra por palabra.",
        predominantStage: "Stage 1 · VOICE UNLOCK y Stage 2 · VOICE MASTERY",
        featuredTechniques: [
          "Chunking",
          "Thought Architecture",
          "Storytelling Loops",
          "Execution Framework™",
        ],
      },
      {
        letter: "I",
        name: "Interactive Listening",
        title: "I — Interactive Listening",
        summary:
          "Escucha activa, comprensión bajo velocidad nativa y respuesta inmediata.",
        executiveDescription:
          "Entrena el oído para captar intención, acentos diversos y velocidad real, eliminando la latencia de la traducción mental.",
        predominantStage: "Stage 2 · VOICE MASTERY y práctica continua",
        featuredTechniques: [
          "Listen & Respond",
          "Shadowing",
          "Recording Review",
        ],
      },
      {
        letter: "C",
        name: "Confident Communication",
        title: "C — Confident Communication",
        summary:
          "Manejo emocional, autoridad, regulación del sistema nervioso y presencia bajo presión.",
        executiveDescription:
          "Sostiene tu autoridad, criterio e identidad propia en conversaciones complejas, disensos y entornos de alta exposición.",
        predominantStage: "Stage 3 · VOICE PERFORMANCE y eje transversal",
        featuredTechniques: [
          "Emotional Shadowing",
          "Emotional Anchoring",
          "Paraphrasing Survival",
          "Professional Small Talk",
          "Strategic Reframing",
        ],
      },
      {
        letter: "E",
        name: "Executive Execution",
        title: "E — Executive Execution",
        summary:
          "Aplicación real en reuniones, presentaciones, negociaciones, Q&A y eventos internacionales.",
        executiveDescription:
          "Lleva todo lo entrenado al terreno real de decisión. Convierte la fluidez disponible en desempeño ejecutivo verificable.",
        predominantStage:
          "Stage 4 · VOICE ELEVATION, Pack 29, Pack 30 y Emergency Sessions",
        featuredTechniques: [
          "Executive Performance Reset™",
          "Q&A Simulation",
          "Pressure Response Training",
          "Role-play under pressure",
          "Executive Pitch Training",
        ],
      },
    ],
    interventionTitle: "Tres niveles simultáneos de intervención",
    interventionSubtitle:
      "Cada sesión y cada pack integran el trabajo cognitivo, lingüístico y neuroemocional al mismo tiempo.",
    interventionLevels: [
      {
        code: "Nivel I",
        title: "Nivel I · Cognitivo",
        subtitle: "Arquitectura mental y decisión discursiva",
        description:
          "Organiza ideas antes de hablar mediante chunking, Thought Architecture, Storytelling Loops y el marco Execution Framework™ (Context → Position → Support).",
        focuses: [
          "Claridad estructural bajo tiempo limitado",
          "Eliminación de traducción mental palabra por palabra",
          "Construcción de narrativa ejecutiva",
        ],
      },
      {
        code: "Nivel II",
        title: "Nivel II · Lingüístico",
        subtitle: "Precisión aplicada y circuito auditivo-motor",
        description:
          "Ajusta sonidos críticos, ritmo, connected speech, minimal pairs y vocabulario sectorial sobre frases reales de tu agenda profesional.",
        focuses: [
          "Pronunciación de alta autoridad (Pronunciation Reset)",
          "Escucha activa ante velocidad y acentos nativos",
          "Repertorio de frases ancla reales",
        ],
      },
      {
        code: "Nivel III",
        title: "Nivel III · Neuroemocional",
        subtitle: "Regulación bajo presión e identidad vocal",
        description:
          "Desactiva la respuesta de amenaza social mediante respiración operativa, activación somática, Emotional Anchoring y Executive Performance Reset™.",
        focuses: [
          "Regulación del sistema nervioso previo a la exposición",
          "Sostenimiento de presencia en Q&A y negociaciones",
          "Recuperación de tu identidad profesional en inglés",
        ],
      },
    ],
  },

  audience: {
    id: "audiencia",
    surface: "navy",
    eyebrow: "PARA QUIÉN ES",
    headline: {
      prefix: "Diseñado para ejecutar,",
      accent: "no para aprobar.",
      suffix: "",
    },
    intro:
      "Para profesionales con base B1+ confirmada en diagnóstico que necesitan ejecutar con autoridad en escenarios reales.",
    personas: [
      {
        number: "01",
        title: "Empresario / Emprendedor Global",
        scenario:
          "Negocia con socios o inversores globales y su inglés no refleja la solidez de su compañía.",
        anchorPhrase: "¿Cuánto te cuesta tu inglés actual?",
        recommendedPath:
          "Paquetes 1:1 · Emergency Sessions · Executive Strategy Division",
      },
      {
        number: "02",
        title: "Ejecutivo / Senior Manager",
        scenario:
          "Reporta a casa matriz en entornos IT, finanzas u operaciones y pierde visibilidad en rondas de Q&A.",
        anchorPhrase:
          "Pasar de oyente silencioso a referente visible en tu industria.",
        recommendedPath: "Elite VOICE — 30 días · Paquetes 1:1 (20 o 30 h)",
      },
      {
        number: "03",
        title: "Profesional Independiente Premium",
        scenario:
          "Médicos, abogados, consultores o brokers que necesitan defender honorarios y explicar procesos complejos.",
        anchorPhrase: "Tu expertise en español tiene que existir también en inglés.",
        recommendedPath:
          "Paquetes 1:1 · Fluency Kits · Emergency Sessions",
      },
      {
        number: "04",
        title: "Artista / Figura Pública",
        scenario:
          "Actores, cantantes y comunicadores que pierden autenticidad y presencia ante prensa extranjera o castings.",
        anchorPhrase: "Tu voz artística también tiene que existir en inglés.",
        recommendedPath:
          "Paquetes 1:1 · Emotional Shadowing · Emergency Sessions",
      },
      {
        number: "05",
        title: "Esposa / Alto Contexto Social",
        scenario:
          "Personas con agenda cosmopolita y viajes frecuentes que quedan en silencio cuando cambia el idioma.",
        anchorPhrase: "Tu mundo también tiene que estar disponible en inglés.",
        recommendedPath:
          "Paquetes 1:1 · Conversation Meeting Point Experiences",
      },
      {
        number: "06",
        title: "Asistente Ejecutiva",
        scenario:
          "Executive Assistants de C-level que coordinan agendas globales y necesitan intervenir oralmente con credibilidad.",
        anchorPhrase: "La voz que te lleva al próximo puesto se entrena.",
        recommendedPath: "Paquete 10 h · Emergency Sessions",
      },
    ],
    closingNote:
      "Si tu profesión no figura aquí pero necesitás ejecutar en inglés bajo presión, este entrenamiento también es para vos.",
    notFor: {
      eyebrow: "HONESTIDAD OPERATIVA",
      headline: {
        prefix: "Para quién",
        accent: "no es.",
        suffix: "",
      },
      subheadline:
        "Este entrenamiento no es para todos. Y eso protege la calidad de lo que entrega.",
      items: [
        {
          statement: "No es para personas sin base lingüística previa.",
          explanation:
            "Exige B1+ confirmado. Para nivel A2 hacia B1 existe el programa preparatorio Voice Foundations.",
        },
        {
          statement: "No es para quien busca entretenimiento sin compromiso.",
          explanation:
            "Requiere práctica diaria, envío previo de grabaciones y disposición a entrenar lo que cuesta.",
        },
        {
          statement: "No es para quien prioriza la alternativa más económica.",
          explanation:
            "La inversión refleja una práctica boutique 1:1 con acompañamiento directo de Letty Balsa.",
        },
        {
          statement: "No es para quien exige perfección absoluta.",
          explanation:
            "La meta no es perfección gramatical, sino voz disponible con autoridad bajo presión real.",
        },
      ],
    },
  },

  programs: {
    id: "programas",
    surface: "ivory",
    eyebrow: "PROGRAMAS Y LÍNEAS DE SERVICIO",
    headline: {
      prefix: "Caminos diseñados para",
      accent: "una misma transformación.",
      suffix: "",
    },
    subheadline:
      "Todo el portafolio aplica VOICE METHOD® con distinta intensidad y ventana temporal según tu nivel y urgencia real.",
    ctaLabel: "Solicitar entrevista de admisión",
    eliteVoice: {
      id: "elite-voice",
      tier: "HIGH TICKET · PROGRAMA INSIGNIA",
      title: "Elite VOICE — 30 días",
      subtitle:
        "Treinta días intensivos para desbloquear fluidez, autoridad y ejecución oral en inglés.",
      investment: "Bajo admisión",
      paymentScheme:
        "Propuesta personalizada tras diagnóstico · Esquema 50 / 50",
      duration: "30 días intensivos",
      prerequisite: "Nivel mínimo B1+ confirmado en diagnóstico previo",
      description:
        "Programa intensivo insignia de Conversation Meeting Point. Integra 30 packs digitales diarios, sesiones 1:1 con Letty Balsa y dos entregables ejecutivos finales.",
      ctaLabel: "Postular a Elite VOICE",
      stages: [
        {
          stage: "Stage 1",
          name: "VOICE UNLOCK",
          timeframe: "Semana 1",
          focus:
            "Desbloqueo de voz, activación respiratoria y contacto sostenido con inglés hablado.",
        },
        {
          stage: "Stage 2",
          name: "VOICE MASTERY",
          timeframe: "Semana 2",
          focus:
            "Pronunciación aplicada, ritmo, connected speech, minimal pairs y escucha activa.",
        },
        {
          stage: "Stage 3",
          name: "VOICE PERFORMANCE",
          timeframe: "Semana 3",
          focus:
            "Ejecución bajo presión en reuniones, storytelling loops y role-plays realistas.",
        },
        {
          stage: "Stage 4",
          name: "VOICE ELEVATION",
          timeframe: "Semana 4",
          focus:
            "Precisión, autoridad internacional y consolidación de comunicación ejecutiva.",
        },
      ],
      finalPacks: [
        {
          code: "Pack 29",
          officialName: "CV in English – Rewrite your career voice",
          description:
            "Reescritura estratégica de tu trayectoria y narrativa de carrera en inglés.",
        },
        {
          code: "Pack 30",
          officialName: "Personal Pitch – Record your Executive Introduction",
          description:
            "Construcción, ensayo vocal y grabación final de tu presentación ejecutiva.",
        },
      ],
      includes: [
        "30 packs digitales diarios accesibles desde teléfono o computadora",
        "Sesiones en vivo 1:1 con Letty Balsa",
        "Grabaciones numeradas (Recording_01, Recording_02...) enviadas al menos 2 horas antes de cada sesión",
        "Documento técnico de apoyo adaptado a tu industria",
      ],
    },
    oneToOnePackages: {
      id: "paquetes-1-a-1",
      title: "Paquetes 1:1 Personalizados",
      subtitle:
        "Personalización total con agenda flexible adaptada a compromisos ejecutivos.",
      items: [
        {
          id: "paquete-10h",
          name: "Paquete 10 horas",
          hours: 10,
          investment: "Bajo admisión",
          window: "Ventana de 30 días",
          paymentScheme: "Propuesta en entrevista · Esquema 50 / 50",
          idealFor:
            "Objetivo puntual: preparación de entrevista o desbloqueo inicial (capas V y O).",
          ctaLabel: "Elegir Paquete 10 h",
          featured: false,
        },
        {
          id: "paquete-20h",
          name: "Paquete 20 horas",
          hours: 20,
          investment: "Bajo admisión",
          window: "Ventana de 40 días",
          paymentScheme: "Propuesta en entrevista · Esquema 50 / 50",
          idealFor:
            "Transformación sostenida: recorre V-O-I-C en profundidad y aplica la capa E en tus escenarios reales.",
          ctaLabel: "Elegir Paquete 20 h",
          featured: true,
        },
        {
          id: "paquete-30h",
          name: "Paquete 30 horas",
          hours: 30,
          investment: "Bajo admisión",
          window: "Ventana de 70 días",
          paymentScheme: "Propuesta en entrevista · Esquema 50 / 50",
          idealFor:
            "Transformación integral de las cinco capas V-O-I-C-E para líderes con múltiples instancias críticas.",
          ctaLabel: "Elegir Paquete 30 h",
          featured: false,
        },
      ],
    },
    emergencySessions: {
      id: "emergency-sessions",
      tier: "HIGH TICKET · URGENCIA ESTRATÉGICA",
      title: "Emergency Sessions",
      investment: "60 minutos",
      followUpInvestment: "Seguimiento disponible",
      bookingWindow: "Reservable hasta 48 horas antes del evento",
      paymentPolicy: "Pago anticipado obligatorio · Valor vigente confirmado al reservar",
      subtitle:
        "Intervención de alta precisión para eventos críticos inminentes.",
      description:
        "Activación neurocomunicacional de 60 minutos para reuniones, entrevistas o negociaciones en menos de 14 días, centrada en tu escenario inmediato.",
      includesProtocol:
        "Incluye el protocolo propietario Executive Performance Reset™ para el día del evento.",
      highlights: [
        "Sesión 1:1 de 60 minutos con Letty Balsa",
        "Sesiones de seguimiento pre o post evento vinculadas al mismo caso",
        "Frases ancla, simulación real y protocolo de ejecución personal",
      ],
      ctaLabel: "Reservar Emergency Session",
    },
    executiveStrategyDivision: {
      id: "executive-strategy-division",
      tier: "ULTRA PREMIUM · LÍNEA ESTRATÉGICA",
      title: "Executive Strategy Division",
      investment: "A medida",
      prerequisite: "Nivel mínimo B2/C1 · Confidencialidad absoluta y NDA",
      anchorQuotes: [
        "Design decisions. Don't rehearse conversations.",
        "Focus on the business, not the English.",
      ],
      description:
        "Unidad confidencial para máxima exposición institucional: diseñamos narrativa de poder, ordenamos decisiones críticas y preparamos defensa ejecutiva bajo NDA.",
      workAreas: [
        "Narrativa de poder y posicionamiento ejecutivo",
        "Negociaciones críticas y defensa ante board o inversores",
        "Preparación de preguntas hostiles y riesgo comunicacional",
        "Gestión de crisis y relaciones institucionales globales",
      ],
      ctaLabel: "Solicitar propuesta con NDA",
    },
    voiceFoundations: {
      id: "voice-foundations",
      tier: "PROGRAMA PREPARATORIO · GRUPOS REDUCIDOS",
      title: "Voice Foundations",
      investment: "Mensual · Admisión previa",
      format: "Grupos reducidos de 5 a 6 personas · 2 encuentros por semana",
      targetLevel: "Niveles A2 → B1",
      description:
        "Programa grupal preparatorio para construir base oral funcional, activación vocal y estructura mental antes de ingresar a Elite VOICE o a un paquete 1:1.",
      highlights: [
        "Grupos curados por nivel y afinidad profesional",
        "Pago mensual anticipado por persona sin permanencia forzosa",
        "Materiales digitales accesibles desde teléfono o computadora",
      ],
      ctaLabel: "Consultar próximos grupos",
    },
    fluencyKits: {
      id: "fluency-kits",
      tier: "MATERIAL ESPECIALIZADO POR INDUSTRIA",
      title: "Fluency Kits",
      investment: "Entrega digital",
      format: "Producto digital por industria · Acceso inmediato",
      description:
        "Material especializado íntegramente en inglés para dominar vocabulario técnico en conversación oral real, no en lectura pasiva.",
      kitStructure: [
        "Resumen ejecutivo del dominio profesional en inglés",
        "20 términos clave con definiciones y dos ejemplos reales por término",
        "Ejercicios aplicados con answer key y práctica de conversación",
      ],
      industries: [
        "Oftalmología",
        "Medicina",
        "Derecho de Propiedad Intelectual",
        "IT / AI / Programación",
        "Economía y Finanzas",
        "Oil & Gas",
        "Travel, Hoteles y Aeropuertos",
        "Business Brokerage",
        "Política y Public Affairs",
        "Negociaciones Inmobiliarias",
      ],
      ctaLabel: "Adquirir Fluency Kit",
    },
  },

  results: {
    id: "resultados",
    surface: "navy",
    eyebrow: "RESULTADOS ESPERADOS",
    headline: {
      prefix: "English stops being a limitation.",
      accent: "It becomes an execution tool.",
      suffix: "",
    },
    subheadline: "Qué cambia al finalizar el entrenamiento.",
    outcomes: [
      {
        index: "01",
        title: "Conversaciones sostenidas sin bloqueo",
        description:
          "Capacidad real de sostener reuniones, negociaciones y entrevistas sin colapso emocional ni pausas paralizantes.",
      },
      {
        index: "02",
        title: "Arquitectura y repertorio propio",
        description:
          "Frases ancla, estructuras de respuesta (Execution Framework™) y protocolos aplicables a tu agenda concreta.",
      },
      {
        index: "03",
        title: "Pronunciación y ritmo de autoridad",
        description:
          "Corrección de sonidos críticos, connected speech y pausas estratégicas al servicio de tu jerarquía.",
      },
      {
        index: "04",
        title: "Comprensión auditiva acelerada",
        description:
          "Procesamiento ágil ante acentos diversos y velocidad nativa en llamadas internacionales.",
      },
      {
        index: "05",
        title: "Presencia en vivo y Q&A",
        description:
          "Estabilidad discursiva frente a preguntas inesperadas, interrupciones y evaluaciones de alto impacto.",
      },
      {
        index: "06",
        title: "Entregables ejecutivos tangibles",
        description:
          "En Elite VOICE: tu CV reescrito (Pack 29 · CV in English – Rewrite your career voice) y tu Personal Pitch grabado (Pack 30 · Personal Pitch – Record your Executive Introduction).",
      },
    ],
    closingInsight:
      "Lo decisivo: volver a reconocerte en tu propia voz también cuando hablás en inglés.",
  },

  about: {
    id: "sobre-letty",
    surface: "ivory",
    eyebrow: "Sobre Letty Balsa",
    name: "Letty Balsa",
    roleTitle: "Performance Coach for Global Leaders",
    headline: {
      prefix: "Más de 30 años devolviendo",
      accent: "la voz ejecutiva",
      suffix: "en inglés.",
    },
    experienceYears: "Más de 30 años",
    paragraphs: [
      "Fundadora de Conversation Meeting Point y creadora de VOICE METHOD®. Con más de 30 años de trayectoria entrenando a ejecutivos, empresarios, médicos, abogados y artistas para que su inglés esté a la altura de su carrera.",
      "Integra neurociencia aplicada, entrenamiento vocal y comunicación estratégica en una práctica boutique 1:1 diseñada para ejecución medible bajo presión.",
    ],
    pillars: [
      {
        title: "Neurociencia Aplicada",
        detail:
          "Regulación del sistema nervioso, memoria emocional y circuito auditivo-motor.",
      },
      {
        title: "Entrenamiento Vocal y Somático",
        detail:
          "Voz, postura y respiración como base física indispensable antes de la estructura.",
      },
      {
        title: "Práctica Boutique 1:1",
        detail:
          "Materiales vivos diseñados sobre tu agenda real, interlocutores y decisiones críticas.",
      },
    ],
    anchorQuotes: [
      "Strategic English Performance for International Decision-Makers.",
      "Fluency isn't learned. It's trained under pressure.",
    ],
  },

  testimonials: {
    id: "testimonios",
    surface: "navy",
    eyebrow: "TESTIMONIOS VERIFICADOS",
    headline: {
      prefix: "Lo que dicen quienes",
      accent: "ya entrenaron.",
      suffix: "",
    },
    subheadline:
      "Testimonios reales en video con autorización expresa de sus protagonistas.",
    items: [
      {
        id: "christian",
        name: "Christian",
        role: "IT Manager",
        videoKey: "christian",
        hasVerifiedQuote: true,
        quote:
          "La palabra correcta es entrenar. Para las personas que no tenemos tiempo de estar estudiando en casa todos los días, hacer de esto un entrenamiento varias veces por semana nos desbloquea la cabeza y nos ayuda a perder el miedo a hablar en público.",
        description:
          "Testimonio en video sobre el impacto del entrenamiento frecuente en su seguridad oral y exposición profesional.",
      },
      {
        id: "marcela",
        name: "Marcela",
        role: "Participante de Conversation Meeting Point",
        videoKey: "marcela",
        hasVerifiedQuote: false,
        description:
          "Testimonio en video sobre su experiencia entrenando fluidez oral en entornos reales junto a Letty Balsa.",
      },
    ],
    confidentialityNote:
      "Confidencialidad reforzada por defecto: con ejecutivos C-level, empresarios y figuras públicas la reserva es condición operativa. Ningún nombre o grabación se difunde sin autorización escrita.",
  },

  experiences: {
    id: "experiencias",
    surface: "ivory",
    eyebrow: "CONVERSATION MEETING POINT EXPERIENCES",
    headline: {
      prefix: "Más allá del entrenamiento individual:",
      accent: "veladas reales",
      suffix: "en inglés.",
    },
    subheadline:
      "No estás practicando inglés. Estás viviendo una situación real en la que la conversación aparece sola.",
    description:
      "Encuentros presenciales curados —invitation only— donde el inglés se convierte en el vehículo natural para conversar con personas afines en entornos elegidos.",
    investment: "Por invitación",
    accessModel: "Invitation only · Curaduría humana de invitados",
    groupParameters:
      "Grupos íntimos de 6 a 8 personas (mínimo 4, máximo 10) · Nivel mínimo B1+",
    formats: [
      {
        name: "Riverside Coffee Edition",
        moment: "Sábado o domingo · 10:00 a 12:00",
        setting: "Café de especialidad frente al río",
        summary:
          "Luz natural, mesa cuidada y disparadores sobre arte, viajes y lecturas.",
      },
      {
        name: "Breakfast Session",
        moment: "Día de semana · 8:30 a 10:00",
        setting: "Hotel boutique o residencia privada",
        summary:
          "Desayuno ejecutivo de 90 minutos sobre actualidad económica y liderazgo.",
      },
      {
        name: "Wine Tasting",
        moment: "Viernes o sábado · 18:00 a 21:00",
        setting: "Bodega boutique o vinoteca con sommelier",
        summary:
          "Cata guiada con vocabulario sensorial en inglés y conversación distendida.",
      },
      {
        name: "High Tea",
        moment: "Sábado por la tarde · 16:00 a 18:30",
        setting: "Hotel de alta gama o casa privada",
        summary:
          "Estética editorial, literatura, cine y conversación cultural curada.",
      },
      {
        name: "Theater Night",
        moment: "Viernes o sábado · 19:00 a 23:30",
        setting: "Función en inglés y cena posterior",
        summary:
          "Briefing previo a la obra y mesa de debrief en restaurante cercano.",
      },
      {
        name: "Boating Session",
        moment: "Sábado · Jornada de 11:00 a 17:00",
        setting: "Club náutico privado con almuerzo a bordo",
        summary:
          "Conversación en cubierta y networking íntimo de alto perfil.",
      },
      {
        name: "Travel Conversation",
        moment: "2 a 4 semanas antes del viaje",
        setting: "Presencial u online previo al destino",
        summary:
          "Activación práctica por destino: aeropuertos, hoteles, cultura y emergencias.",
      },
    ],
    hostYourOwn: {
      badge: "MODALIDAD PRIVADA",
      title: "Host Your Own",
      description:
        "Diseñamos una edición privada en tu residencia o club para tu círculo cercano, con curaduría integral, mini-pack previo y moderación de Letty Balsa.",
    },
    ctaLabel: "Solicitar invitación a un encuentro",
  },

  termsAndFaq: {
    id: "condiciones",
    surface: "navy",
    eyebrow: "CONDICIONES OPERATIVAS & FAQ",
    headline: {
      prefix: "Claridad como parte",
      accent: "del producto.",
      suffix: "",
    },
    subheadline:
      "Reglas explícitas desde el inicio para proteger tu agenda, tu inversión y la continuidad neurológica del entrenamiento.",
    engagementTermsTitle: "Engagement Terms · Condiciones de trabajo",
    engagementTerms: [
      {
        number: "01",
        title: "Planificación y agenda 24h",
        summary:
          "La agenda se bloquea contra pago confirmado. Reprogramaciones sin cargo con al menos 24 horas de aviso dentro de la ventana vigente; cancelaciones tardías se computan como utilizadas.",
      },
      {
        number: "02",
        title: "Ventana de compromiso 30 / 40 / 70 días",
        summary:
          "Paquete 10 h (30 días), Paquete 20 h (40 días), Paquete 30 h (70 días) y Elite VOICE (30 días intensivos). Pasada la ventana, las horas no utilizadas vencen para preservar la continuidad.",
      },
      {
        number: "03",
        title: "Esquema 50% / 50% y honorarios claros",
        summary:
          "Los honorarios vigentes se informan por escrito tras la entrevista estratégica. En Elite VOICE y paquetes 1:1 se abona 50% al confirmar y 50% antes de cerrar la primera semana; las demás líneas requieren pago anticipado.",
      },
      {
        number: "04",
        title: "Confidencialidad y NDA",
        summary:
          "Reserva absoluta por defecto para ejecutivos C-level y figuras públicas, con firma de NDA y alta de proveedor en propuestas corporativas.",
      },
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
      {
        question: "¿Cuál es el nivel mínimo para ingresar?",
        answer:
          "Elite VOICE, paquetes 1:1, Emergency Sessions y Conversation Meeting Point Experiences exigen nivel mínimo B1+ confirmado en diagnóstico. Para nivel A2 hacia B1 está disponible Voice Foundations.",
      },
      {
        question: "¿Cuánto tiempo necesito dedicar por semana?",
        answer:
          "En Elite VOICE se recomiendan entre 30 y 60 minutos diarios para packs y grabaciones, además de las sesiones en vivo. En los paquetes 1:1 el ritmo se adapta a tu agenda dentro de 30, 40 o 70 días.",
      },
      {
        question: "¿El entrenamiento es online o presencial?",
        answer:
          "Las sesiones 1:1 son online (Zoom, Google Meet o plataforma preferida) con participantes en Argentina, América Latina, Estados Unidos y Europa. Las experiencias presenciales se realizan en Buenos Aires y zona norte.",
      },
      {
        question: "¿Cómo se informan los honorarios y se realizan los pagos?",
        answer:
          "Los valores vigentes se presentan en propuesta escrita tras la entrevista estratégica o al solicitar invitación. Se aceptan transferencia bancaria internacional, transferencia local al tipo de cambio del día, PayPal y facturación local o invoice internacional para empresas.",
      },
      {
        question: "¿Qué ocurre si debo reprogramar una sesión?",
        answer:
          "Podés reprogramar sin cargo avisando por WhatsApp o email con al menos 24 horas de anticipación dentro de la ventana de tu programa. Con menos de 24 horas, la sesión se considera utilizada.",
      },
      {
        question: "¿Hay reembolsos una vez iniciado el proceso?",
        answer:
          "Al tratarse de un servicio personalizado con agenda bloqueada y materiales a medida, los pagos no son reembolsables iniciada la primera sesión. Ante fuerza mayor justificada se evalúa crédito posterior.",
      },
    ],
  },

  admissionFlow: {
    eyebrow: "CUALIFICADOR ESTRATÉGICO · 3 PASOS",
    headline: {
      prefix: "Identificá tu camino ",
      accent: "en 60 segundos.",
      suffix: "",
    },
    subheadline:
      "Respondé estas tres variables operativas para conocer qué línea de Conversation Meeting Point responde mejor a tu situación actual antes de la entrevista.",
    steps: [
      "01 · Tu perfil",
      "02 · Tu nivel actual",
      "03 · Tu horizonte de urgencia",
    ],
    profiles: [
      {
        id: "empresario",
        label: "Empresario / Emprendedor Global",
        detail: "Expansión, negociaciones, socios o inversores internacionales.",
      },
      {
        id: "ejecutivo",
        label: "Ejecutivo / Senior Manager",
        detail: "Reportes a casa matriz, directorios, IT/AI o Q&A en vivo.",
      },
      {
        id: "profesional",
        label: "Profesional Independiente Premium",
        detail: "Médico, abogado, consultor, broker o especialista técnico.",
      },
      {
        id: "artista",
        label: "Artista / Figura Pública",
        detail: "Castings, prensa internacional, giras y presencia escénica.",
      },
      {
        id: "social",
        label: "Alto Contexto Social / Viajes",
        detail: "Vida cultural internacional, residencias y viajes frecuentes.",
      },
      {
        id: "asistente",
        label: "Asistente Ejecutiva",
        detail: "Coordinación global, entrevistas y soporte a C-level.",
      },
    ],
    levels: [
      {
        id: "A2_B1",
        label: "A2 → B1 (Base elemental o intermedia baja)",
        detail:
          "Comprendo ideas simples, pero todavía necesito construir estructura oral funcional.",
      },
      {
        id: "B1_PLUS",
        label: "B1+ (Base funcional con bloqueo bajo presión)",
        detail:
          "Leo y entiendo inglés, pero al hablar en instancias reales me trabo o pierdo autoridad.",
      },
      {
        id: "B2_C1",
        label: "B2 / C1 (Intermedio alto o avanzado)",
        detail:
          "Sostengo conversaciones, pero necesito precisión estratégica, presencia ejecutiva y control en escenarios críticos.",
      },
    ],
    urgencies: [
      {
        id: "INMEDIATA_14D",
        label: "Evento crítico en menos de 14 días",
        detail:
          "Reunión decisiva, entrevista, pitch, negociación o viaje inminente.",
      },
      {
        id: "INTENSIVA_30D",
        label: "Transformación intensiva en 30 días",
        detail:
          "Disponibilidad para entrenar a diario y lograr un salto medible.",
      },
      {
        id: "SOSTENIDA_AGENDA",
        label: "Proceso sostenido con agenda flexible (40 a 70 días)",
        detail: "Entrenamiento 1:1 adaptado a viajes y compromisos ejecutivos.",
      },
      {
        id: "INDUSTRIA_O_EXPERIENCIA",
        label: "Vocabulario de industria o entorno social real",
        detail: "Material sectorial específico o encuentros curados en vivo.",
      },
    ],
    recommendations: {
      A2_B1: {
        INMEDIATA_14D: {
          programId: "voice-foundations",
          programName: "Voice Foundations + Preparación Puntual",
          investment: "Mensual · Admisión previa",
          timeframe: "2 encuentros por semana · Grupos de 5 a 6 personas",
          rationale:
            "Antes de someterte a entrenamiento intensivo bajo presión, necesitás construir una base oral sólida desde A2 hacia B1 con activación vocal y estructura guiada.",
          nextStepCta: "Solicitar entrevista de nivelación",
          secondaryOption:
            "Complemento sugerido: Fluency Kit específico de tu industria.",
        },
        INTENSIVA_30D: {
          programId: "voice-foundations",
          programName: "Voice Foundations",
          investment: "Mensual · Admisión previa",
          timeframe: "Mensual renovable · 2 encuentros por semana",
          rationale:
            "Elite VOICE exige nivel B1+ confirmado por integridad técnica. Voice Foundations construye en grupos reducidos la base necesaria para dar el salto al entrenamiento intensivo.",
          nextStepCta: "Solicitar entrevista de admisión",
        },
        SOSTENIDA_AGENDA: {
          programId: "voice-foundations",
          programName: "Voice Foundations",
          investment: "Mensual · Admisión previa",
          timeframe: "Mensual renovable · Grupos curados",
          rationale:
            "Te permite activar la voz, incorporar vocabulario profesional esencial y eliminar el miedo inicial antes de pasar a un formato 1:1.",
          nextStepCta: "Consultar próximos grupos",
        },
        INDUSTRIA_O_EXPERIENCIA: {
          programId: "fluency-kits",
          programName: "Fluency Kits + Voice Foundations",
          investment: "Digital + Grupos curados",
          timeframe: "Entrega digital + encuentros grupales",
          rationale:
            "Combiná terminología real de tu industria con un grupo preparatorio curado por nivel para ganar fluidez funcional sin frustración.",
          nextStepCta: "Solicitar diagnóstico de nivel",
        },
      },
      B1_PLUS: {
        INMEDIATA_14D: {
          programId: "emergency-sessions",
          programName: "Emergency Sessions",
          investment: "Sesión 60 minutos",
          timeframe: "Hasta 48 h antes del evento · Seguimiento disponible",
          rationale:
            "Tu prioridad es ejecutar con presencia el evento de los próximos días. Activamos voz, simulamos el escenario real y te llevás el protocolo Executive Performance Reset™.",
          nextStepCta: "Reservar Emergency Session",
          secondaryOption:
            "Después del evento, podés continuar con un Paquete de 10 o 20 horas.",
        },
        INTENSIVA_30D: {
          programId: "elite-voice",
          programName: "Elite VOICE — 30 días",
          investment: "Bajo admisión",
          timeframe: "30 días intensivos · 4 Stages + Pack 29 y Pack 30",
          rationale:
            "Ya tenés la base lingüística (B1+). En 30 días de entrenamiento diario con las cinco capas V-O-I-C-E transformás el inglés pasivo en voz disponible y cerrás con CV y Personal Pitch.",
          nextStepCta: "Postular a Elite VOICE — 30 días",
        },
        SOSTENIDA_AGENDA: {
          programId: "paquete-20h",
          programName: "Paquete 20 horas (o Paquete 10 horas)",
          investment: "Bajo admisión",
          timeframe: "Ventana de 40 días · Esquema 50 / 50",
          rationale:
            "Si tu agenda ejecutiva requiere flexibilidad sin perder continuidad neurológica, 20 horas 1:1 con Letty Balsa te permiten trabajar V-O-I-C en profundidad y ejecutar en E.",
          nextStepCta: "Evaluar Paquete 20 horas en entrevista",
          secondaryOption:
            "Para un objetivo acotado de entrada: Paquete 10 horas (ventana de 30 días).",
        },
        INDUSTRIA_O_EXPERIENCIA: {
          programId: "fluency-kits-experiences",
          programName: "Fluency Kits o Conversation Meeting Point Experiences",
          investment: "Digital / Por invitación",
          timeframe: "Entrega digital / Veladas presenciales invitation only",
          rationale:
            "Podés incorporar vocabulario oral exacto de tu sector o vivir el inglés en una mesa curada de 6 a 8 personas antes de iniciar un paquete 1:1.",
          nextStepCta: "Consultar disponibilidad",
        },
      },
      B2_C1: {
        INMEDIATA_14D: {
          programId: "emergency-or-esd",
          programName: "Emergency Sessions / Executive Strategy Division",
          investment: "A medida · Prioridad",
          timeframe: "Intervención inmediata · Confidencialidad absoluta",
          rationale:
            "Con base B2/C1, el foco no está en el idioma sino en la estrategia bajo presión: Q&A Simulation, manejo de objeciones, framing y Executive Performance Reset™.",
          nextStepCta: "Solicitar evaluación prioritaria",
        },
        INTENSIVA_30D: {
          programId: "elite-voice",
          programName: "Elite VOICE — 30 días",
          investment: "Bajo admisión",
          timeframe: "30 días intensivos · Foco en Stage 3 & Stage 4",
          rationale:
            "Acelerá hacia precisión ejecutiva, autoridad en reuniones globales, Pack 29 (CV in English) y Pack 30 (Personal Pitch grabado).",
          nextStepCta: "Pedir entrevista estratégica",
        },
        SOSTENIDA_AGENDA: {
          programId: "paquete-30h-or-esd",
          programName: "Paquete 30 horas / Executive Strategy Division",
          investment: "Bajo admisión / A medida",
          timeframe: "Ventana de 70 días · Propuesta bespoke con NDA",
          rationale:
            "Para decisiones de alto impacto, negociaciones internacionales o liderazgo regional sostenido, trabajamos las cinco capas al máximo nivel o diseñamos la estrategia comunicacional a medida.",
          nextStepCta: "Agendar diagnóstico estratégico",
        },
        INDUSTRIA_O_EXPERIENCIA: {
          programId: "conversation-meeting-point-experiences",
          programName: "Conversation Meeting Point Experiences + Fluency Kits",
          investment: "Por invitación / Digital",
          timeframe: "Ediciones curadas · Presencial / Digital",
          rationale:
            "Mantené tu inglés activo en entornos de alto nivel (Wine Tasting, Breakfast Session, High Tea) o dominá el registro oral exacto de tu próximo escenario sectorial.",
          nextStepCta: "Solicitar invitación",
        },
      },
    },
  },

  finalCta: {
    id: "entrevista",
    surface: "navy",
    eyebrow: "PRÓXIMO PASO",
    headline: {
      prefix: "Tu próxima conversación importante en inglés.",
      accent: "¿Vas a llegar improvisando o entrenado?",
      suffix: "",
    },
    body: "El primer paso es una entrevista estratégica de 30 minutos con Letty Balsa. Sin costo, sin presión, para evaluar tu escenario y definir el formato exacto.",
    primaryCta: "Pedir entrevista estratégica",
    secondaryCta: "Escribir por WhatsApp",
    leadMagnetNote:
      "¿Tenés una reunión crítica próxima? Consultá por el protocolo Emergency Document™ y su Execution Framework™.",
  },

  footer: {
    surface: "navy",
    lockup: "Letty Balsa  |  Conversation Meeting Point  |  VOICE METHOD®",
    roleTitle: "Performance Coach for Global Leaders",
    positioningLine:
      "Strategic English Performance for International Decision-Makers.",
    tagline: "Fluency isn't learned. It's trained under pressure.",
    copyright:
      "© 2026 Letty Balsa · Conversation Meeting Point. Todos los derechos reservados.",
    legalLinks: [
      { label: "Condiciones de servicio", href: "/programas#condiciones" },
      {
        label: "Política de confidencialidad",
        href: "/programas#condiciones",
      },
    ],
  },
};
