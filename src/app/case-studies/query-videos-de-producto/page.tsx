import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/query-videos-de-producto";

// Caso Query (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/query-videos-de-producto.ts. Gemela: /es/case-studies/query-videos-de-producto.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
