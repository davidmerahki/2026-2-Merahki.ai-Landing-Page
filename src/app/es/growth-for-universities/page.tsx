import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/microcredenciales-es";

// Microcredenciales para universidades (6-dic-2026). Gemela en inglés: /growth-for-universities.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
