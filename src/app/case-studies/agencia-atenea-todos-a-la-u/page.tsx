import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/agencia-atenea-todos-a-la-u";

// Caso Agencia Atenea (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/agencia-atenea-todos-a-la-u.ts. Gemela: /es/case-studies/agencia-atenea-todos-a-la-u.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
