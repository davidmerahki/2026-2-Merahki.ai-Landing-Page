import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/drc-emprendimiento-y-empleabilidad";

// Caso DRC (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/drc-emprendimiento-y-empleabilidad.ts. Gemela: /es/case-studies/drc-emprendimiento-y-empleabilidad.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
