import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/rama-judicial-inteligencia-artificial";

// Caso Rama Judicial (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/rama-judicial-inteligencia-artificial.ts. Gemela: /es/case-studies/rama-judicial-inteligencia-artificial.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
