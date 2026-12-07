import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/aflora-ciclo-de-gestion-de-proyectos";

// Caso Aflora (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/aflora-ciclo-de-gestion-de-proyectos.ts. Gemela: /es/case-studies/aflora-ciclo-de-gestion-de-proyectos.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
