import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/colsubsidio-uniandes-gobierno-corporativo";

// Caso Colsubsidio (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/colsubsidio-uniandes-gobierno-corporativo.ts. Gemela: /es/case-studies/colsubsidio-uniandes-gobierno-corporativo.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
