import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/operacion-sonrisa-cuenta-conmigo";

// Caso Operación Sonrisa (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/operacion-sonrisa-cuenta-conmigo.ts. Gemela: /es/case-studies/operacion-sonrisa-cuenta-conmigo.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
