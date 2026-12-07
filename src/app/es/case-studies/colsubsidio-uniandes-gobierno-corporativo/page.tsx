import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/caso-colsubsidio-es";

// Caso Colsubsidio con Uniandes (6-dic-2026): herramientas del Programa de Gobierno Corporativo. Gemela en inglés: /case-studies/colsubsidio-uniandes-gobierno-corporativo.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
