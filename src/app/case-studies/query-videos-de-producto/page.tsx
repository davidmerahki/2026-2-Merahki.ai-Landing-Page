import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/query-videos-de-producto";

// Caso Query (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/query-videos-de-producto.ts. Gemela: /es/case-studies/query-videos-de-producto.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
