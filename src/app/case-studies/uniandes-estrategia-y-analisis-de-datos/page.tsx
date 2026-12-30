import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/uniandes-estrategia-y-analisis-de-datos";

// Caso Universidad de los Andes (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/uniandes-estrategia-y-analisis-de-datos.ts. Gemela: /es/case-studies/uniandes-estrategia-y-analisis-de-datos.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
