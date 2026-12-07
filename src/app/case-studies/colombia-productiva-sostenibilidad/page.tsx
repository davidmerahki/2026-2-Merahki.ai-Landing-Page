import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/colombia-productiva-sostenibilidad";

// Caso Colombia Productiva (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/colombia-productiva-sostenibilidad.ts. Gemela: /es/case-studies/colombia-productiva-sostenibilidad.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
