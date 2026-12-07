import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/bid-politicas-publicas-productividad";

// Caso BID (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/bid-politicas-publicas-productividad.ts. Gemela: /es/case-studies/bid-politicas-publicas-productividad.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
