import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/abbott-gestion-para-medicos";

// Caso Abbott (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/abbott-gestion-para-medicos.ts. Gemela: /es/case-studies/abbott-gestion-para-medicos.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
