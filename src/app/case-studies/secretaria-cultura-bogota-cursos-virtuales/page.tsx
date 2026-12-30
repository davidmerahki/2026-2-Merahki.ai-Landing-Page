import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/secretaria-cultura-bogota-cursos-virtuales";

// Caso Secretaría de Cultura de Bogotá (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/secretaria-cultura-bogota-cursos-virtuales.ts. Gemela: /es/case-studies/secretaria-cultura-bogota-cursos-virtuales.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
