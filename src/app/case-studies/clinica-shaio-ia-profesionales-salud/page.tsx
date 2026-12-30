import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/clinica-shaio-ia-profesionales-salud";

// Caso Clínica Shaio (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/clinica-shaio-ia-profesionales-salud.ts. Gemela: /es/case-studies/clinica-shaio-ia-profesionales-salud.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
