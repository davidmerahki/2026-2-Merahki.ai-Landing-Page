import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/secretaria-cultura-bogota-cursos-virtuales";

// Caso Secretaría de Cultura, Recreación y Deporte (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/secretaria-cultura-bogota-cursos-virtuales.ts. Gemela: /es/case-studies/secretaria-cultura-bogota-cursos-virtuales.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
