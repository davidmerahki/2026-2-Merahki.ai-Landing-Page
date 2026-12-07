import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/vasquez-kennedy-siete-cursos-virtuales";

// Caso Vásquez Kennedy (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/vasquez-kennedy-siete-cursos-virtuales.ts. Gemela: /es/case-studies/vasquez-kennedy-siete-cursos-virtuales.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
