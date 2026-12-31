import type { Metadata } from "next";
import type { Lang } from "@/content/paginas/types";
import { armarCaso, rutaCaso, SECTORES, type CasoSpec } from "@/content/casos/armar";
import { BASE, paginaMetadata } from "@/components/producto/pagina-seo";

// Metadatos y datos estructurados de la página de caso (30-dic-2026): artículo con sus dos fechas, migas de pan e
// imagen para compartir propia. Las preguntas siguen saliendo como FAQPage desde CasoPage.

export const rutaCasos = (lang: Lang) => (lang === "es" ? "/es/case-studies" : "/case-studies");
export const imagenCaso = (slug: string, lang: Lang) => `/og/casos/${slug}-${lang}.png`;

export function casoMetadata(c: CasoSpec, lang: Lang): Metadata {
  const base = paginaMetadata(armarCaso(c, lang));
  const x = c[lang];
  const imagen = `${BASE}${imagenCaso(c.slug, lang)}`;
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: c.publicado,
      modifiedTime: c.actualizado ?? c.publicado,
      images: [{ url: imagen, width: 1200, height: 630, alt: x.titulo }],
    },
    twitter: { ...base.twitter, images: [imagen] },
  };
}

export function migasCaso(c: CasoSpec, lang: Lang) {
  const es = lang === "es";
  return [
    { name: es ? "Inicio" : "Home", href: es ? "/es" : "/" },
    { name: es ? "Casos" : "Case studies", href: rutaCasos(lang) },
    { name: c.cliente, href: rutaCaso(c.slug, lang) },
  ];
}

export function casoJsonLd(c: CasoSpec, lang: Lang) {
  const x = c[lang];
  const url = `${BASE}${rutaCaso(c.slug, lang)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: x.titulo,
        description: x.seo.description,
        articleSection: SECTORES[c.grupo][lang],
        about: { "@type": "Organization", name: c.cliente, ...(c.fuenteQuienEs && !c.sinSitioOficial ? { url: new URL(c.fuenteQuienEs).origin } : {}) },
        author: { "@id": `${BASE}/#organization` },
        publisher: { "@id": `${BASE}/#organization` },
        datePublished: c.publicado,
        dateModified: c.actualizado ?? c.publicado,
        image: `${BASE}${imagenCaso(c.slug, lang)}`,
        inLanguage: lang === "en" ? "en-US" : "es-CO",
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: migasCaso(c, lang).map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.name, item: `${BASE}${m.href}` })),
      },
    ],
  };
}
