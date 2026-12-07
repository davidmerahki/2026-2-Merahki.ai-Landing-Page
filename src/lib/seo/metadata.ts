import type { Metadata } from "next";

type Language = "en" | "es";
type PageType = "feature" | "solution" | "home" | "resource" | "case-study";

type SeoEntry = {
  slug: string;
  /** Slug en español cuando no es el mismo del inglés (/companies ↔ /es/empresas). */
  slugEs?: string;
  type: PageType;
  audience?: string;
  en?: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogImageAlt: string;
  };
  es?: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogImageAlt: string;
  };
};

const BASE_URL = "https://merahki.ai";
const TWITTER_HANDLE = "@merahki_ai";

export const seoEntries: Record<string, SeoEntry> = {
  home: {
    slug: "",
    type: "home",
    en: {
      title: "Micro-credentials and online course development | merahki.ai",
      description: "merahki.ai designs micro-credentials by competencies, builds online courses with AI, runs your LMS and issues verifiable credentials with POK.",
      ogTitle: "Micro-credentials and online course development",
      ogDescription: "merahki.ai designs micro-credentials by competencies, builds online courses with AI, runs your LMS and issues verifiable credentials with POK.",
      ogImageAlt: "merahki.ai — Training programs for universities and companies",
    },
    es: {
      title: "Microcredenciales y virtualización de cursos | merahki.ai",
      description: "merahki.ai diseña microcredenciales por competencias, virtualiza cursos con IA, opera tu LMS y emite credenciales verificables con POK.",
      ogTitle: "Microcredenciales y virtualización de cursos",
      ogDescription: "merahki.ai diseña microcredenciales por competencias, virtualiza cursos con IA, opera tu LMS y emite credenciales verificables con POK.",
      ogImageAlt: "merahki.ai — Soluciones de formación para universidades",
    },
  },
  empresas: {
    slug: "companies",
    slugEs: "empresas",
    type: "home",
    audience: "empresas",
    en: {
      title: "Custom training for companies | merahki.ai",
      description: "merahki.ai designs training for your team, your customers and your partners, with weekly tracking and verifiable credentials from POK.",
      ogTitle: "merahki.ai for companies: custom training for your team, your customers and your partners",
      ogDescription: "Upskilling and reskilling, Customer Education, Partner Education and onboarding, with weekly tracking and verifiable credentials from POK.",
      ogImageAlt: "merahki.ai — Custom training for companies",
    },
    es: {
      title: "Formación a la medida para empresas | merahki.ai",
      description: "merahki.ai diseña la formación de tu equipo, tus clientes y tus aliados, con seguimiento cada semana y credenciales verificables con POK.",
      ogTitle: "merahki.ai para empresas: formación a la medida para tu equipo, tus clientes y tus aliados",
      ogDescription: "Upskilling y reskilling, Customer Education, Partner Education y onboarding, con seguimiento cada semana y credenciales verificables con POK.",
      ogImageAlt: "merahki.ai — Formación a la medida para empresas",
    },
  },
  gobiernos: {
    slug: "governments",
    slugEs: "gobiernos",
    type: "home",
    audience: "gobiernos",
    en: {
      title: "Training for public agencies | merahki.ai",
      description: "merahki.ai designs training for your public servants and the beneficiaries of your programs, with progress reports for the contract supervisor and verifiable credentials from POK.",
      ogTitle: "merahki.ai for governments: training for public servants and program beneficiaries with progress reports",
      ogDescription: "Institutional training plans, role-based and workforce training, a WhatsApp version and verifiable credentials from POK, with the university your agency contracts.",
      ogImageAlt: "merahki.ai — Training for public agencies",
    },
    es: {
      title: "Formación para entidades públicas | merahki.ai",
      description: "merahki.ai diseña la formación de tus servidores públicos y de los beneficiarios de tus programas, con informes de avance para el supervisor y credenciales verificables con POK.",
      ogTitle: "merahki.ai para gobiernos: formación de servidores públicos y beneficiarios con informes de avance",
      ogDescription: "Plan institucional de capacitación, formación por cargo y para el empleo, versión por WhatsApp y credenciales verificables con POK, con la universidad que contrata tu entidad.",
      ogImageAlt: "merahki.ai — Formación para entidades públicas",
    },
  },
  certification: {
    slug: "certification",
    type: "feature",
    en: {
      title: "Certification programs with verifiable credentials | merahki.ai",
      description: "Competency-based certification: assessment, levels and Open Badges 3.0 credentials issued with POK that any employer can verify.",
      ogTitle: "Certification programs with verifiable credentials",
      ogDescription: "Competency-based certification: assessment, levels and Open Badges 3.0 credentials issued with POK that any employer can verify.",
      ogImageAlt: "merahki.ai — Certification programs with verifiable badges",
    },
    es: {
      title: "Certificación con credenciales verificables | merahki.ai",
      description: "Certificación por competencias: evaluación, niveles e insignias Open Badges 3.0 emitidas con POK, verificables por cualquier empleador.",
      ogTitle: "Certificación con credenciales verificables",
      ogDescription: "Certificación por competencias: evaluación, niveles e insignias Open Badges 3.0 emitidas con POK, verificables por cualquier empleador.",
      ogImageAlt: "merahki.ai — Programas de certificación con insignias verificables",
    },
  },
  "customer-education": {
    slug: "customer-education",
    type: "solution",
    audience: "Customer Education and SaaS leaders",
    en: {
      title: "Customer education programs and academies | merahki.ai",
      description: "Customer academies, onboarding and certifications designed by competencies, with adoption, support ticket and renewal indicators.",
      ogTitle: "Customer education programs and academies",
      ogDescription: "Customer academies, onboarding and certifications designed by competencies, with adoption, support ticket and renewal indicators.",
      ogImageAlt: "merahki.ai — Customer Education for SaaS",
    },
    es: {
      title: "Customer education y formación de clientes | merahki.ai",
      description: "Academias de clientes, onboarding y certificaciones diseñadas por competencias, con indicadores de adopción, tickets y renovación.",
      ogTitle: "Customer education y formación de clientes",
      ogDescription: "Academias de clientes, onboarding y certificaciones diseñadas por competencias, con indicadores de adopción, tickets y renovación.",
      ogImageAlt: "merahki.ai — Customer Education para SaaS",
    },
  },
  "partner-academies": {
    slug: "partner-academies",
    type: "solution",
    audience: "Partner Education and channel leaders",
    en: {
      title: "Partner enablement academies | merahki.ai",
      description: "Partner academies that train and certify distributors and channels by partner tier, connected to your CRM and channel sales indicators.",
      ogTitle: "Partner enablement academies",
      ogDescription: "Partner academies that train and certify distributors and channels by partner tier, connected to your CRM and channel sales indicators.",
      ogImageAlt: "merahki.ai — Partner Academies and channel certification",
    },
    es: {
      title: "Academia de partners y formación de canales | merahki.ai",
      description: "Academias que forman y certifican a distribuidores y canales por nivel de socio, conectadas al CRM y a los indicadores de venta del canal.",
      ogTitle: "Academia de partners y formación de canales",
      ogDescription: "Academias que forman y certifican a distribuidores y canales por nivel de socio, conectadas al CRM y a los indicadores de venta del canal.",
      ogImageAlt: "merahki.ai — Partner Academies y certificación de canales",
    },
  },
  "training-certification": {
    slug: "training-certification",
    type: "solution",
    audience: "L&D and certification leaders",
    en: {
      title: "Corporate training and certification programs | merahki.ai",
      description: "Custom online courses, role-based learning paths, assessments and verifiable credentials for corporate training and corporate universities.",
      ogTitle: "Corporate training and certification programs",
      ogDescription: "Custom online courses, role-based learning paths, assessments and verifiable credentials for corporate training and corporate universities.",
      ogImageAlt: "merahki.ai — Training and certification programs",
    },
    es: {
      title: "Capacitación y certificación para empresas | merahki.ai",
      description: "Cursos virtuales a la medida, rutas por rol, evaluaciones y credenciales verificables para capacitación y universidades corporativas.",
      ogTitle: "Capacitación y certificación para empresas",
      ogDescription: "Cursos virtuales a la medida, rutas por rol, evaluaciones y credenciales verificables para capacitación y universidades corporativas.",
      ogImageAlt: "merahki.ai — Programas de training y certificación",
    },
  },
  "lifelong-learning": {
    slug: "lifelong-learning",
    type: "solution",
    audience: "Continuing education and university leaders",
    en: {
      title: "Lifelong Learning: continuing education for universities | merahki.ai",
      description: "Lifelong Learning by merahki.ai designs, produces and runs continuing education programs and micro-credentials that universities sell to companies.",
      ogTitle: "Lifelong Learning: continuing education programs universities sell to companies",
      ogDescription: "Branded micro-credentials, learning analytics, and verifiable badges — designed to turn alumni into a recurring revenue stream.",
      ogImageAlt: "merahki.ai — Continuing education and micro-credentials",
    },
    es: {
      title: "Lifelong Learning: educación continua para universidades | merahki.ai",
      description: "Lifelong Learning de merahki.ai diseña, produce y opera los programas de educación continua y las microcredenciales que tu universidad vende a empresas.",
      ogTitle: "Lifelong Learning: los programas de educación continua que tu universidad vende a empresas",
      ogDescription: "Microcredenciales con marca propia, learning analytics e insignias verificables — diseñadas para convertir egresados en ingreso recurrente.",
      ogImageAlt: "merahki.ai — Educación continua y microcredenciales",
    },
  },
  "growth-for-universities": {
    slug: "growth-for-universities",
    type: "solution",
    audience: "University rectors and continuing education leaders",
    en: {
      title: "Micro-credentials for universities | merahki.ai",
      description: "Branded micro-credentials for universities: stackable learning paths, verifiable credentials issued with POK and enrollment indicators.",
      ogTitle: "Micro-credentials for universities",
      ogDescription: "Branded micro-credentials for universities: stackable learning paths, verifiable credentials issued with POK and enrollment indicators.",
      ogImageAlt: "merahki.ai — Growth and revenue for universities",
    },
    es: {
      title: "Microcredenciales para universidades | merahki.ai",
      description: "Microcredenciales con la marca de tu universidad: rutas apilables alineadas al MNC, credenciales verificables con POK e indicadores de matrícula.",
      ogTitle: "Microcredenciales para universidades",
      ogDescription: "Microcredenciales con la marca de tu universidad: rutas apilables alineadas al MNC, credenciales verificables con POK e indicadores de matrícula.",
      ogImageAlt: "merahki.ai — Crecimiento e ingresos para universidades",
    },
  },
  "medical-education": {
    slug: "medical-education",
    type: "solution",
    audience: "Healthcare and life sciences education leaders",
    en: {
      title: "Continuing medical education online | merahki.ai",
      description: "Online CME for medical schools, societies and pharma: clinical cases, competency assessment, traceability and verifiable credentials.",
      ogTitle: "Continuing medical education online",
      ogDescription: "Online CME for medical schools, societies and pharma: clinical cases, competency assessment, traceability and verifiable credentials.",
      ogImageAlt: "merahki.ai — Medical and healthcare education",
    },
    es: {
      title: "Educación médica continua virtual | merahki.ai",
      description: "Educación médica continua virtual para facultades, sociedades científicas y farmacéuticas: casos clínicos, evaluación y trazabilidad.",
      ogTitle: "Educación médica continua virtual",
      ogDescription: "Educación médica continua virtual para facultades, sociedades científicas y farmacéuticas: casos clínicos, evaluación y trazabilidad.",
      ogImageAlt: "merahki.ai — Educación médica y healthcare",
    },
  },
  blog: {
    slug: "blog",
    type: "resource",
    en: {
      title: "Blog on micro-credentials and instructional design | merahki.ai",
      description: "Guides on micro-credentials, competency-based design, course development, verifiable credentials, the Kirkpatrick model and customer education.",
      ogTitle: "Blog on micro-credentials and instructional design",
      ogDescription: "Guides on micro-credentials, competency-based design, course development, verifiable credentials, the Kirkpatrick model and customer education.",
      ogImageAlt: "merahki.ai — Insights and articles",
    },
    es: {
      title: "Blog sobre microcredenciales y diseño instruccional | merahki.ai",
      description: "Guías sobre microcredenciales, diseño por competencias, MNC, CUOC, virtualización de cursos, credenciales verificables y customer education.",
      ogTitle: "Blog sobre microcredenciales y diseño instruccional",
      ogDescription: "Guías sobre microcredenciales, diseño por competencias, MNC, CUOC, virtualización de cursos, credenciales verificables y customer education.",
      ogImageAlt: "merahki.ai — Insights y artículos",
    },
  },
  reports: {
    slug: "reports",
    type: "resource",
    en: {
      title: "Strategy reports for education growth | merahki.ai",
      description: "Research and strategic reports on micro-credentials, continuing education, learning analytics, and Education-Led Growth.",
      ogTitle: "Strategy reports for education-led growth",
      ogDescription: "Research and strategic reports on micro-credentials, continuing education, learning analytics, and Education-Led Growth.",
      ogImageAlt: "merahki.ai — Strategy reports",
    },
    es: {
      title: "Reportes sobre crecimiento educativo | merahki.ai",
      description: "Investigación y reportes estratégicos sobre microcredenciales, educación continua, learning analytics y Education-Led Growth.",
      ogTitle: "Reportes estratégicos sobre crecimiento educativo",
      ogDescription: "Investigación y reportes estratégicos sobre microcredenciales, educación continua, learning analytics y Education-Led Growth.",
      ogImageAlt: "merahki.ai — Reportes estratégicos",
    },
  },
  "david-gonzalez": {
    slug: "david-gonzalez",
    type: "resource",
    audience: "Event organizers, press, partners, and anyone searching for David González",
    en: {
      title: "David González — Founder of merahki.ai & POK Country Manager",
      description:
        "David González is the founder of merahki.ai and Country Manager at POK (Proof of Knowledge). Since 2018 he has produced 20,000+ hours of online learning for Novartis, AstraZeneca, Sanofi, the IDB, and Universidad de los Andes across 7 Latin American countries. Official bio and press photo.",
      ogTitle: "David González — micro-credentials and verifiable learning in Latin America",
      ogDescription:
        "Founder of merahki.ai and POK Country Manager. 20,000+ hours of online learning produced since 2018. Official bio, speaking topics, and press photo.",
      ogImageAlt: "David González, founder of merahki.ai and POK Country Manager",
    },
    es: {
      title: "David González — Fundador de merahki.ai y Country Manager de POK",
      description:
        "David González es el fundador de merahki.ai y Country Manager de POK (Proof of Knowledge). Desde 2018 ha producido más de 20.000 horas de formación en línea para Novartis, AstraZeneca, Sanofi, el BID y la Universidad de los Andes en 7 países de Latinoamérica. Bio oficial y foto de prensa.",
      ogTitle: "David González — microcredenciales y aprendizaje verificable en Latinoamérica",
      ogDescription:
        "Fundador de merahki.ai y Country Manager de POK. Más de 20.000 horas de formación en línea producidas desde 2018. Bio oficial, temas de charla y foto de prensa.",
      ogImageAlt: "David González, fundador de merahki.ai y Country Manager de POK",
    },
  },
  "case-studies/uniandes-sanofi-microbiota": {
    slug: "case-studies/uniandes-sanofi-microbiota",
    type: "case-study",
    audience: "Medical education and university continuing education leaders",
    en: {
      title: "Uniandes × Sanofi CHC: Multinational Medical Education in 8 Weeks | Case Study | merahki.ai",
      description: "How merahki.ai orchestrated two certified medical education programs in 8 weeks for Universidad de los Andes and Sanofi CHC. 200+ allergists, 95+ digital badges and 8 LATAM countries.",
      ogTitle: "Uniandes × Sanofi CHC: medical education in 8 weeks",
      ogDescription: "Two clinical tracks, 200+ allergists, 95+ digital badges and 8 LATAM countries.",
      ogImageAlt: "Uniandes × Sanofi CHC microbiota case study by merahki.ai",
    },
    es: {
      title: "Uniandes × Sanofi CHC: educación médica multinacional en 8 semanas | Case Study | merahki.ai",
      description: "Cómo merahki.ai orquestó dos programas certificados de educación médica continua en 8 semanas para la Universidad de los Andes y Sanofi CHC. +200 alergólogos, 95+ insignias digitales y 8 países de Latinoamérica.",
      ogTitle: "Uniandes × Sanofi CHC: educación médica en 8 semanas",
      ogDescription: "Dos tracks clínicos, +200 alergólogos, 95+ insignias digitales y 8 países de Latinoamérica.",
      ogImageAlt: "Case study Uniandes × Sanofi CHC microbiota por merahki.ai",
    },
  },
};

export function getPath(slug: string, lang: Language) {
  if (slug === "") return lang === "en" ? "/" : "/es";  // sin barra final: /es/ redirige (308)
  return lang === "en" ? `/${slug}` : `/es/${slug}`;
}

function getUrl(slug: string, lang: Language) {
  const path = getPath(slug, lang);
  return `${BASE_URL}${path === "/" ? "/" : path}`;
}

function getImage(slug: string, lang: Language) {
  const pageSlug = slug || "home";
  return `${BASE_URL}/og/${pageSlug}-${lang}.png`;
}

function getFallbackImage(lang: Language) {
  return `${BASE_URL}/og/og-default-${lang}.png`;
}

export function buildMetadata(key: keyof typeof seoEntries, lang: Language): Metadata {
  const entry = seoEntries[key];
  const content = entry[lang];
  const other = entry[lang === "en" ? "es" : "en"];

  if (!content) {
    throw new Error(`Missing SEO content for ${String(key)} in ${lang}`);
  }

  const slugDe = (l: Language) => (l === "es" ? entry.slugEs ?? entry.slug : entry.slug);
  const canonical = getUrl(slugDe(lang), lang);
  const image =
    entry.slug === "case-studies/uniandes-sanofi-microbiota"
      ? getFallbackImage(lang)
      : entry.slug === ""
        ? getImage("", lang)
        : getFallbackImage(lang);

  const languages = other
    ? {
        es: getUrl(slugDe("es"), "es"),
        "en-US": getUrl(entry.slug, "en"),
        "x-default": getUrl(entry.slug, "en"),
      }
    : undefined;

  return {
    // Los títulos de seoEntries ya incluyen la marca; `absolute` evita que el template
    // "%s | merahki.ai" del layout raíz la duplique ("... | merahki.ai | merahki.ai").
    title: { absolute: content.title },
    description: content.description,
    alternates: {
      canonical,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title: content.ogTitle,
      description: content.ogDescription,
      url: canonical,
      siteName: "merahki.ai",
      locale: lang === "en" ? "en_US" : "es_CO",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: content.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.ogTitle,
      description: content.ogDescription,
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function buildServiceJsonLd(key: keyof typeof seoEntries, lang: Language) {
  const entry = seoEntries[key];
  const content = entry[lang];

  if (!content) {
    throw new Error(`Missing SEO content for ${String(key)} in ${lang}`);
  }

  return {
    "@context": "https://schema.org",
    "@type": entry.type === "feature" ? "SoftwareApplication" : "Service",
    "@id": `${getUrl(entry.slug, lang)}#service`,
    name: content.title.replace(" | merahki.ai", ""),
    description: content.description,
    url: getUrl(entry.slug, lang),
    provider: { "@id": "https://merahki.ai/#organization" },
    ...(entry.type === "feature" ? { applicationCategory: "EducationalApplication" } : {}),
    ...(entry.audience ? { audience: { "@type": "Audience", audienceType: entry.audience } } : {}),
  };
}

export function buildArticleJsonLd(
  key: keyof typeof seoEntries,
  lang: Language,
  datePublished: string,
) {
  const entry = seoEntries[key];
  const content = entry[lang];

  if (!content) {
    throw new Error(`Missing SEO content for ${String(key)} in ${lang}`);
  }

  const image = getFallbackImage(lang);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${getUrl(entry.slug, lang)}#article`,
    headline: content.ogTitle,
    description: content.description,
    author: { "@id": "https://merahki.ai/#organization" },
    publisher: { "@id": "https://merahki.ai/#organization" },
    datePublished,
    image,
    inLanguage: lang === "en" ? "en-US" : "es-CO",
    mainEntityOfPage: getUrl(entry.slug, lang),
  };
}

export function buildFaqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export const pairedSeoRoutes = Object.values(seoEntries).filter((entry) => entry.en && entry.es);
