import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 7,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  // alasql (demo del proyecto SQL del catálogo) trae require("fs") y require("path") que solo corren en Node.
  turbopack: {
    resolveAlias: {
      fs: { browser: "./src/lib/modulo-vacio.js" },
      path: { browser: "./src/lib/modulo-vacio.js" },
    },
  },
  async redirects() {
    // Artículos que solo existen en español: su URL canónica es /es/blog/<slug>.
    // La ruta sin /es respondía con el texto en español dentro del sitio en inglés (24-nov-2026).
    const soloEs = ["guia-credenciales-digitales", "microcredenciales-nueva-arquitectura-aprendizaje", "que-hace-merahki", "reporte-2026-education-led-growth"].map((slug) => ({
      source: `/blog/${slug}`,
      destination: `/es/blog/${slug}`,
      permanent: true,
    }));
    // La solución «Marketing Your Courses» se retiró el 24-nov-2026 (David). Su tráfico va a la solución más cercana.
    const retiradas = [
      // Los casos de Query y TAO Química se retiraron el 30-dic-2026 (David). Su tráfico va a la página de Casos.
      ...["query-videos-de-producto", "tao-quimica-interactivo-procesos"].flatMap((slug) => [
        { source: `/case-studies/${slug}`, destination: "/case-studies", permanent: true },
        { source: `/es/case-studies/${slug}`, destination: "/es/case-studies", permanent: true },
      ]),
      { source: "/marketing-your-courses", destination: "/micro-credentials", permanent: true },
      { source: "/es/marketing-your-courses", destination: "/es/microcredenciales", permanent: true },
      // La página de microcredenciales pasó a una dirección con la palabra que la gente busca (28-dic-2026): 301 desde la anterior.
      { source: "/growth-for-universities", destination: "/micro-credentials", permanent: true },
      { source: "/es/growth-for-universities", destination: "/es/microcredenciales", permanent: true },
      // «Continuing Education» pasó a llamarse «Lifelong Learning» (David, 24-nov-2026): nueva URL y 301 desde la anterior.
      { source: "/continuing-education", destination: "/lifelong-learning", permanent: true },
      { source: "/es/continuing-education", destination: "/es/lifelong-learning", permanent: true },
    ];
    // Arquitectura del 6-dic-2026 (David): las nueve páginas de funciones se fusionan en «LMS merahki.ai»,
    // la metodología pasa a ser la página del merahki model, y Adopción de producto y Education-Led Growth
    // se fusionan con Customer Education. Ver «Sitio merahki.ai - Mapa de secciones y mensaje (2026-12-06)».
    const funciones = ["flexible-courses", "interactive-video", "live-sessions", "ai-assistant", "mobile-app-builder", "website-builder", "analytics-reports", "survey-builder", "integrations"];
    const fusionadas = [
      ...funciones.flatMap((slug) => [
        { source: `/${slug}`, destination: "/lms", permanent: true },
        { source: `/es/${slug}`, destination: "/es/lms", permanent: true },
      ]),
      { source: "/methodology", destination: "/merahki-model", permanent: true },
      { source: "/es/methodology", destination: "/es/merahki-model", permanent: true },
      { source: "/product-adoption", destination: "/customer-education", permanent: true },
      { source: "/es/product-adoption", destination: "/es/customer-education", permanent: true },
      { source: "/education-led-growth", destination: "/customer-education", permanent: true },
      // El caso viejo «Uniandes × Sanofi» se reemplazó el 6-dic-2026 por el caso Sanofi (solo el cliente final y cifras verificadas).
      { source: "/case-studies/uniandes-sanofi-microbiota", destination: "/case-studies/sanofi-educacion-medica", permanent: true },
      { source: "/es/case-studies/uniandes-sanofi-microbiota", destination: "/es/case-studies/sanofi-educacion-medica", permanent: true },
    ];
    return [...soloEs, ...retiradas, ...fusionadas];
  },
  async headers() {
    return [
      {
        // Videos: versionados por nombre de archivo (hero-bg-720) → cache inmutable.
        // Si se reemplaza un video, SIEMPRE cambiar el nombre del archivo.
        source: "/videos/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // Imágenes de public/: 1 día fresco + 1 semana stale-while-revalidate.
        // (Vercel servía max-age=0 → cada visita revalidaba todo.)
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // Deck del showroom: 1 hora fresco, se actualiza sin esperar deploys largos.
        source: "/decks/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
