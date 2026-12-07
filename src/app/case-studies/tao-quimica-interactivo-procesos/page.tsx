import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/tao-quimica-interactivo-procesos";

// Caso TAO Química (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/tao-quimica-interactivo-procesos.ts. Gemela: /es/case-studies/tao-quimica-interactivo-procesos.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
