import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/uniandes-estrategia-y-analisis-de-datos";

// Caso Universidad de los Andes (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/uniandes-estrategia-y-analisis-de-datos.ts. Gemela: /es/case-studies/uniandes-estrategia-y-analisis-de-datos.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
