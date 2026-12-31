import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/uniandes-riesgo-cardiovascular";

// Caso Universidad de los Andes (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/uniandes-riesgo-cardiovascular.ts. Gemela: /es/case-studies/uniandes-riesgo-cardiovascular.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
