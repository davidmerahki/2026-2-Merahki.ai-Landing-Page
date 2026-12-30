import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/sanofi-educacion-medica";

// Caso Sanofi (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/sanofi-educacion-medica.ts. Gemela: /case-studies/sanofi-educacion-medica.
export const metadata = casoMetadata(caso, "es");

export default function Page() {
  return <CasoPage caso={caso} lang="es" />;
}
