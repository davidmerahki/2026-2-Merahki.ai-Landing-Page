import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/rama-judicial-inteligencia-artificial";

// Caso Rama Judicial (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/rama-judicial-inteligencia-artificial.ts. Gemela: /es/case-studies/rama-judicial-inteligencia-artificial.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
