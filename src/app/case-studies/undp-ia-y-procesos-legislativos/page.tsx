import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/undp-ia-y-procesos-legislativos";

// Caso UNDP (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/undp-ia-y-procesos-legislativos.ts. Gemela: /es/case-studies/undp-ia-y-procesos-legislativos.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
