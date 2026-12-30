import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/astrazeneca-insuficiencia-cardiaca";

// Caso AstraZeneca (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/astrazeneca-insuficiencia-cardiaca.ts. Gemela: /es/case-studies/astrazeneca-insuficiencia-cardiaca.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
