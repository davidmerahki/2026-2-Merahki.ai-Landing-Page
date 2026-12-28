// Piezas comunes de las plantillas del blog (ArticleView y BrujulaView): textos de la interfaz, datos estructurados,
// fechas y enlaces externos. Se movieron aquí desde ArticleView el 15-dic-2026 para que las dos vistas las compartan.
import type { Articulo } from "@/content/blog/types";
import { BASE_URL, urlDe } from "@/content/blog/registry";

export const MEETING = "https://meetings.hubspot.com/david5040?uuid=26d4db2a-ff58-48ff-be04-a74d169db651";

export const T = {
  es: {
    blog: "Blog", home: "Inicio", short: "Respuesta corta", toc: "En este artículo", faq: "Preguntas frecuentes",
    sources: "Fuentes", adapted: "Adaptación de", adaptedNote: "Este artículo adapta y comenta un texto publicado originalmente por",
    readOriginal: "Lee el original", min: "min de lectura", updated: "Actualizado", by: "Por",
    authorRole: "Fundador de merahki.ai y Country Manager de POK",
    ctaTitle: "¿Necesitas diseñar o virtualizar un programa a la medida?",
    ctaText: "merahki.ai diseña por competencias, virtualiza, opera y certifica programas para universidades y empresas.",
    ctaQuote: "Solicitar cotización a la medida", ctaMeet: "Agendar reunión de 30 minutos", related: "Sigue leyendo",
    homeQuote: "/es#cotizacion",
  },
  en: {
    blog: "Blog", home: "Home", short: "Short answer", toc: "In this article", faq: "Frequently asked questions",
    sources: "Sources", adapted: "Adapted from", adaptedNote: "This article adapts and comments on a text originally published by",
    readOriginal: "Read the original", min: "min read", updated: "Updated", by: "By",
    authorRole: "Founder of merahki.ai and POK Country Manager",
    ctaTitle: "Need a custom program designed or built online?",
    ctaText: "merahki.ai designs by competencies, builds online, runs and certifies programs for universities and companies.",
    ctaQuote: "Request a custom quote", ctaMeet: "Book a 30-minute meeting", related: "Keep reading",
    homeQuote: "/#cotizacion",
  },
} as const;

/** Páginas centrales por tema: cada artículo del tema las enlaza con el mismo texto, que es la búsqueda que la página quiere ganar. */
export const TEMAS = {
  microcredenciales: {
    es: { href: "/es/microcredenciales", antes: "Este artículo hace parte de nuestra guía de", enlace: "microcredenciales para universidades", termino: "Microcredencial" },
    en: { href: "/micro-credentials", antes: "This article is part of our guide to", enlace: "micro-credentials for universities", termino: "Micro-credential" },
  },
} as const;

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Enlaces externos con target y rel; los internos quedan igual. */
export function html(s: string) {
  return s.replace(/<a href="(https?:\/\/(?!merahki\.ai)[^"]+)"(?![^>]*target=)/g, '<a href="$1" target="_blank" rel="noopener"');
}

export const fecha = (iso: string, lang: "es" | "en") =>
  new Date(iso + "T12:00:00Z").toLocaleDateString(lang === "es" ? "es-CO" : "en-US", { year: "numeric", month: "long", day: "numeric" });

export function jsonLd(a: Articulo) {
  const t = T[a.lang];
  const url = urlDe(a);
  const blogUrl = `${BASE_URL}${a.lang === "es" ? "/es" : ""}/blog`;
  const plain = (s: string) => s.replace(/<[^>]+>/g, "");
  if (a.servicio) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": `${url}#service`,
          name: a.seoTitle,
          serviceType: a.servicio.serviceType,
          description: a.description,
          url,
          inLanguage: a.lang === "es" ? "es" : "en",
          provider: { "@id": `${BASE_URL}/#organization` },
          areaServed: ["CO", "MX", "PE", "CL", "EC", "AR", "US"],
          audience: { "@type": "Audience", audienceType: a.lang === "es" ? "Universidades, empresas y entidades públicas" : "Universities, companies and public entities" },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: t.home, item: `${BASE_URL}${a.lang === "es" ? "/es" : "/"}` },
            { "@type": "ListItem", position: 2, name: a.seoTitle, item: url },
          ],
        },
        ...(a.faq.length
          ? [{ "@type": "FAQPage", mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })) }]
          : []),
      ],
    };
  }
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: a.title,
        name: a.seoTitle,
        description: a.description,
        inLanguage: a.lang === "es" ? "es" : "en",
        datePublished: a.published,
        dateModified: a.updated || a.published,
        url,
        mainEntityOfPage: url,
        image: `${BASE_URL}/og/og-default-${a.lang}.png`,
        keywords: a.keywords.join(", "),
        articleSection: a.kicker,
        author: { "@type": "Person", "@id": `${BASE_URL}/david-gonzalez#person`, name: "David González", url: `${BASE_URL}/david-gonzalez`, jobTitle: t.authorRole },
        publisher: { "@id": `${BASE_URL}/#organization` },
        citation: a.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url, publisher: { "@type": "Organization", name: s.publisher } })),
        ...(a.adaptedFrom ? { isBasedOn: { "@type": "CreativeWork", name: a.adaptedFrom.title, url: a.adaptedFrom.url, publisher: { "@type": "Organization", name: a.adaptedFrom.publisher } } } : {}),
        ...(a.tema ? { about: { "@type": "DefinedTerm", "@id": `${BASE_URL}${TEMAS[a.tema][a.lang].href}#termino`, name: TEMAS[a.tema][a.lang].termino }, isPartOf: { "@type": "WebPage", "@id": `${BASE_URL}${TEMAS[a.tema][a.lang].href}`, url: `${BASE_URL}${TEMAS[a.tema][a.lang].href}` } } : {}),
        ...(a.serie === "brujula" ? { isPartOf: { "@type": "CreativeWorkSeries", name: "Brújula Académica", inLanguage: "es" } } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.home, item: `${BASE_URL}${a.lang === "es" ? "/es" : "/"}` },
          { "@type": "ListItem", position: 2, name: t.blog, item: blogUrl },
          { "@type": "ListItem", position: 3, name: a.title, item: url },
        ],
      },
      ...(a.faq.length
        ? [{ "@type": "FAQPage", mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })) }]
        : []),
    ],
  };
}
