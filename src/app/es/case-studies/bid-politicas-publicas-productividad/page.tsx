import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/bid-politicas-publicas-productividad";

// Caso BID (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/bid-politicas-publicas-productividad.ts. Gemela: /case-studies/bid-politicas-publicas-productividad.
export const metadata = casoMetadata(caso, "es");

export default function Page() {
  return <CasoPage caso={caso} lang="es" />;
}
