import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/casos-es";

// Casos (6-dic-2026): índice de los casos públicos del home, por sector. El caso detallado sigue en /es/case-studies/uniandes-sanofi-microbiota. Gemela en inglés: /case-studies.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
