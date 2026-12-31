import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/alcaldia-de-cali-escuela-de-buen-gobierno";

// Caso Alcaldía de Cali (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/alcaldia-de-cali-escuela-de-buen-gobierno.ts. Gemela: /es/case-studies/alcaldia-de-cali-escuela-de-buen-gobierno.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
