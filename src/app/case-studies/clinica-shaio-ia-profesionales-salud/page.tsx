import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/clinica-shaio-ia-profesionales-salud";

// Caso Clínica Shaio (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/clinica-shaio-ia-profesionales-salud.ts. Gemela: /es/case-studies/clinica-shaio-ia-profesionales-salud.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
