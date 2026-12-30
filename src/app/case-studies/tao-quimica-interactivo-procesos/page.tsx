import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/tao-quimica-interactivo-procesos";

// Caso TAO Química (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/tao-quimica-interactivo-procesos.ts. Gemela: /es/case-studies/tao-quimica-interactivo-procesos.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
