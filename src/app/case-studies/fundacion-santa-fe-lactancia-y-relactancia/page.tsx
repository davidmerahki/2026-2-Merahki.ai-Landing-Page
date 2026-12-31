import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/fundacion-santa-fe-lactancia-y-relactancia";

// Caso Fundación Santa Fe de Bogotá (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/fundacion-santa-fe-lactancia-y-relactancia.ts. Gemela: /es/case-studies/fundacion-santa-fe-lactancia-y-relactancia.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
