import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/merck-hipotiroidismo-360";

// Caso Merck (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/merck-hipotiroidismo-360.ts. Gemela: /es/case-studies/merck-hipotiroidismo-360.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
