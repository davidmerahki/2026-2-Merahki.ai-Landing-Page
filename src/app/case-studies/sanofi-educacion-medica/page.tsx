import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/sanofi-educacion-medica";

// Caso Sanofi (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/sanofi-educacion-medica.ts. Gemela: /es/case-studies/sanofi-educacion-medica.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
