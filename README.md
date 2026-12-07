# Letty Balsa · Conversation Meeting Point — VOICE METHOD®

Plataforma web oficial de **Letty Balsa** (*Performance Coach for Global Leaders*), fundadora de **Conversation Meeting Point** y creadora del método propietario **VOICE METHOD®**.

> *"Fluency isn't learned. It's trained under pressure."*  
> *Strategic English Performance for International Decision-Makers.*

---

## Posicionamiento y Propuesta de Valor

Este sitio está diseñado como una vitrina editorial de alta autoridad (*quiet luxury*) para ejecutivos, empresarios, profesionales independientes, figuras públicas y asistentes ejecutivas con base previa en inglés (`B1+` o superior) que necesitan voz disponible, ritmo y presencia en escenarios reales bajo presión.

La arquitectura separa la experiencia en cinco rutas focalizadas para evitar la fricción de lectura extensa y orientar cada recorrido hacia la entrevista estratégica de admisión.

---

## Stack Tecnológico

- **Framework:** Next.js 16 (App Router, `cacheComponents: true`, Turbopack)
- **Lenguaje:** TypeScript 5 + React 19
- **Estilos:** Tailwind CSS v4 (`@theme inline`)
- **Animación e Iconografía:** Framer Motion + Lucide React
- **Tipografía:** `Montserrat` + `Cormorant Garamond` (cargadas vía `next/font/google`)

---

## Arquitectura Multi-Página

El layout raíz ([src/app/layout.tsx](src/app/layout.tsx)) envuelve todas las rutas con [AppShell](src/components/AppShell.tsx) y [AppShellContext](src/components/AppShellContext.tsx), compartiendo navegación global con estado activo (`Navbar`), `Footer` corporativo, cualificador de entrevista (`AdmissionModal`) y reproductor multimedia (`VideoModal`).

| Ruta | Propósito | Archivo |
| :--- | :--- | :--- |
| `/` | Portada ejecutiva compacta orientada a conversión rápida | [src/app/page.tsx](src/app/page.tsx) |
| `/metodo` | Explorador interactivo `VOICE METHOD®` (5 capas `V·O·I·C·E`, 3 niveles y filtro de perfil) | [src/app/metodo/page.tsx](src/app/metodo/page.tsx) |
| `/programas` | Portafolio completo (`Elite VOICE`, Paquetes 1:1, `Emergency Sessions`, `Executive Strategy Division`, `Voice Foundations`, `Fluency Kits`), *Engagement Terms* y FAQ | [src/app/programas/page.tsx](src/app/programas/page.tsx) |
| `/sobre-letty` | Trayectoria de Letty Balsa (+30 años), resultados verificables y testimonios en video | [src/app/sobre-letty/page.tsx](src/app/sobre-letty/page.tsx) |
| `/experiencias` | Encuentros presenciales *Invitation only* de Conversation Meeting Point y formato *Host Your Own* | [src/app/experiencias/page.tsx](src/app/experiencias/page.tsx) |

---

## Sistema de Diseño y Lineamientos de Marca

### Paleta Oficial
| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--brand-navy` | `#151B27` | Fondo principal oscuro y texto principal sobre claro |
| `--brand-navy-elevated` | `#1C2333` | Superficies elevadas y tarjetas sobre fondo oscuro |
| `--brand-gold` | `#B1884E` | Acentos editoriales, CTAs primarios, filetes `1px` y cursivas serif |
| `--brand-gold-hover` | `#C49B62` | Estado hover en botones y enlaces |
| `--brand-ivory` | `#F2EBDD` | Fondo claro alternado |
| `--brand-cream` | `#FAF4E8` | Superficies elevadas sobre marfil |
| `--brand-sand` | `#E2D9C5` | Bordes sutiles sobre fondo claro |
| `--brand-taupe` | `#8A8275` | Eyebrows secundarios y metadatos |
| `--brand-white` | `#FFFFFF` | Titulares y texto de alto contraste sobre `#151B27` |

### Coherencia Editorial
- **Tipografía:** `Montserrat` para estructura e interfaz; `Cormorant Garamond` en itálica dorada (`#B1884E`) para acentos editoriales en titulares.
- **Glosario de marca:** Se respetan estrictamente las grafías oficiales (`Letty Balsa`, `Conversation Meeting Point`, `VOICE METHOD®`, `Elite VOICE`, `Voice Foundations`, `Executive Performance Reset™`, `Emergency Sessions`, `Executive Strategy Division`, `Fluency Kits`) y el formato oficial de precios (`USD 1.200`, `USD 2.100`, `USD 3.000`, `USD 200 / h`, `USD 100`, `USD 1.000 / mes`, `USD 299`, `ARS 50.000`).

---

## Estructura del Proyecto

```text
web/
├── public/
│   ├── assets/
│   │   ├── images/          # Retratos editoriales y fotografía Riverside
│   │   └── logos/           # Logos e isotipos vectoriales oficiales SVG
│   └── media/               # Videos locales en desarrollo (excluidos de Git)
└── src/
    ├── app/                 # Rutas App Router, metadata SEO, robots.ts y sitemap.ts
    ├── components/
    │   ├── interactive/     # AdmissionModal (cualificador 3 pasos) y VideoModal
    │   ├── sections/        # Secciones editoriales de portada y subpáginas
    │   ├── ui/              # Primitivos: EditorialHeading, ArchitecturalFrame, BrandButton, SignatureMark
    │   ├── AppShell.tsx
    │   └── AppShellContext.tsx
    ├── data/
    │   ├── siteConfig.ts    # Identidad, navegación, SEO por ruta, contacto y media
    │   └── landingContent.ts# Copy maestro, programas, políticas y flujo de admisión
    └── lib/
        └── seo.ts           # Resolución de URL base canónica
```

---

## Instalación y Desarrollo Local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Comandos de Verificación

```bash
npx tsc --noEmit   # Verificación de tipos TypeScript
npm run lint       # Auditoría ESLint
npm run build      # Compilación y prerenderizado estático de producción
```

---

## Variables de Entorno y Despliegue

Copia `.env.example` a `.env.local` para desarrollo local o configura estas variables en tu plataforma de despliegue (por ejemplo, **Vercel** con Root Directory apuntando a `web`):

```env
# URL pública del sitio (para canonicals, Open Graph, robots.txt y sitemap.xml)
NEXT_PUBLIC_SITE_URL=https://lettybalsa.com

# Enlace directo de agenda externa (iClosed / Calendly).
# Si se deja vacío, AdmissionModal enruta a WhatsApp (+54 9 11 3019-1215) y correo.
NEXT_PUBLIC_BOOKING_URL=

# Enlaces compartidos de Google Drive ("Cualquier persona con el enlace puede ver"),
# YouTube, Vimeo o URL directa .mp4.
NEXT_PUBLIC_VSL_VIDEO_URL=
NEXT_PUBLIC_CHRISTIAN_VIDEO_URL=
NEXT_PUBLIC_MARCELA_VIDEO_URL=
```

### Notas sobre Videos en Producción
Los archivos `.mp4` de `public/media/` superan el límite de tamaño de GitHub (>100 MB), por lo que están excluidos en `.gitignore`. [VideoModal.tsx](src/components/interactive/VideoModal.tsx) detecta automáticamente enlaces compartidos de **Google Drive** (`/file/d/<ID>/view`) y los convierte a visor embebido (`/preview`), además de soportar enlaces de YouTube, Vimeo o archivos `.mp4` directos en CDN.
