import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/drc-emprendimiento-y-empleabilidad";

// Caso DRC (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/drc-emprendimiento-y-empleabilidad.ts. Gemela: /es/case-studies/drc-emprendimiento-y-empleabilidad.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
