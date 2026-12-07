import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/astrazeneca-insuficiencia-cardiaca";

// Caso AstraZeneca (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/astrazeneca-insuficiencia-cardiaca.ts. Gemela: /es/case-studies/astrazeneca-insuficiencia-cardiaca.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
