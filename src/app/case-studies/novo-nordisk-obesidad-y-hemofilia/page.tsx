import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/novo-nordisk-obesidad-y-hemofilia";

// Caso Novo Nordisk (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/novo-nordisk-obesidad-y-hemofilia.ts. Gemela: /es/case-studies/novo-nordisk-obesidad-y-hemofilia.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
