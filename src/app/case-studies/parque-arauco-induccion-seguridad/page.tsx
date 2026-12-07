import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/parque-arauco-induccion-seguridad";

// Caso Parque Arauco (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/parque-arauco-induccion-seguridad.ts. Gemela: /es/case-studies/parque-arauco-induccion-seguridad.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
