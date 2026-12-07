import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/hypnos-video-uso-cojin";

// Caso Hypnos (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/hypnos-video-uso-cojin.ts. Gemela: /es/case-studies/hypnos-video-uso-cojin.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
