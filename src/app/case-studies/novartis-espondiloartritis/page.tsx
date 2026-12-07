import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/novartis-espondiloartritis";

// Caso Novartis (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/novartis-espondiloartritis.ts. Gemela: /es/case-studies/novartis-espondiloartritis.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
