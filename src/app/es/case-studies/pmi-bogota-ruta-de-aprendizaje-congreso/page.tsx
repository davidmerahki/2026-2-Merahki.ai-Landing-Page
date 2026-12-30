import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/pmi-bogota-ruta-de-aprendizaje-congreso";

// Caso PMI Bogotá (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/pmi-bogota-ruta-de-aprendizaje-congreso.ts. Gemela: /case-studies/pmi-bogota-ruta-de-aprendizaje-congreso.
export const metadata = casoMetadata(caso, "es");

export default function Page() {
  return <CasoPage caso={caso} lang="es" />;
}
