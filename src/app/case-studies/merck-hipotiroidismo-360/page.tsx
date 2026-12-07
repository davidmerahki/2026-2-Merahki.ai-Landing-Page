import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/merck-hipotiroidismo-360";

// Caso Merck (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/merck-hipotiroidismo-360.ts. Gemela: /es/case-studies/merck-hipotiroidismo-360.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
