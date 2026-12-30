import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/hypnos-video-uso-cojin";

// Caso Hypnos (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/hypnos-video-uso-cojin.ts. Gemela: /es/case-studies/hypnos-video-uso-cojin.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
