import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/juntos-por-la-transparencia-integridad-publica";

// Caso Juntos por la Transparencia (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/juntos-por-la-transparencia-integridad-publica.ts. Gemela: /case-studies/juntos-por-la-transparencia-integridad-publica.
export const metadata = casoMetadata(caso, "es");

export default function Page() {
  return <CasoPage caso={caso} lang="es" />;
}
