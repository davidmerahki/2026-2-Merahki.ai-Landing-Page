import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/aflora-ciclo-de-gestion-de-proyectos";

// Caso Aflora (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/aflora-ciclo-de-gestion-de-proyectos.ts. Gemela: /es/case-studies/aflora-ciclo-de-gestion-de-proyectos.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
