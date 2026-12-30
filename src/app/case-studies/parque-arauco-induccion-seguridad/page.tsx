import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/parque-arauco-induccion-seguridad";

// Caso Parque Arauco (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/parque-arauco-induccion-seguridad.ts. Gemela: /es/case-studies/parque-arauco-induccion-seguridad.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
