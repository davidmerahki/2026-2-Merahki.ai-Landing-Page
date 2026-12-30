import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/vasquez-kennedy-siete-cursos-virtuales";

// Caso Vásquez Kennedy (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/vasquez-kennedy-siete-cursos-virtuales.ts. Gemela: /es/case-studies/vasquez-kennedy-siete-cursos-virtuales.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
