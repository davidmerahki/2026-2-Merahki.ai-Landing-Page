import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/undp-ia-y-procesos-legislativos";

// Caso UNDP (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/undp-ia-y-procesos-legislativos.ts. Gemela: /es/case-studies/undp-ia-y-procesos-legislativos.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
