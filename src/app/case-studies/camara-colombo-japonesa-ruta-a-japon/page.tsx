import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/camara-colombo-japonesa-ruta-a-japon";

// Caso Cámara Colombo Japonesa (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/camara-colombo-japonesa-ruta-a-japon.ts. Gemela: /es/case-studies/camara-colombo-japonesa-ruta-a-japon.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
