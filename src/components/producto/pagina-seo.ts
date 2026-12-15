import type { Metadata } from "next";
import type { Pagina } from "@/content/paginas/types";

// Metadatos y datos estructurados de las páginas de producto (salieron de ProductPage.tsx el 14-dic-2026 para que
// la versión oscura del ecosistema, Vitrina.tsx, los use sin cargar los estilos de ProductPage).

export const BASE = "https://merahki.ai";

export function paginaMetadata(p: Pagina): Metadata {
  const url = `${BASE}${p.path}`;
  const alt = `${BASE}${p.altPath}`;
  const es = p.lang === "es" ? url : alt;
  const en = p.lang === "en" ? url : alt;
  return {
    title: { absolute: p.seo.title },
    description: p.seo.description,
    alternates: { canonical: url, languages: { es, "en-US": en, "x-default": en } },
    openGraph: {
      title: p.seo.title,
      description: p.seo.description,
      url,
      siteName: "merahki.ai",
      locale: p.lang === "en" ? "en_US" : "es_CO",
      type: "website",
      images: [{ url: `${BASE}/og/og-default-${p.lang}.png`, width: 1200, height: 630, alt: p.seo.title }],
    },
    twitter: { card: "summary_large_image", title: p.seo.title, description: p.seo.description, images: [`${BASE}/og/og-default-${p.lang}.png`] },
    robots: { index: true, follow: true },
  };
}

/** schema.org/Service y migas de las páginas de producto del ecosistema, con el mismo formato de las páginas de servicio del blog. */
export function servicioJsonLd(p: Pagina) {
  if (!p.servicio) return null;
  const url = `${BASE}${p.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: p.servicio.nombre,
        serviceType: p.servicio.tipo,
        description: p.seo.description,
        url,
        provider: { "@id": `${BASE}/#organization` },
        audience: { "@type": "Audience", audienceType: p.servicio.audiencia },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: p.lang === "es" ? "Inicio" : "Home", item: `${BASE}${p.lang === "es" ? "/es" : "/"}` },
          { "@type": "ListItem", position: 2, name: p.lang === "es" ? "Ecosistema" : "Ecosystem", item: `${BASE}${p.lang === "es" ? "/es/ecosistema" : "/ecosystem"}` },
          { "@type": "ListItem", position: 3, name: p.servicio.nombre, item: url },
        ],
      },
    ],
  };
}

