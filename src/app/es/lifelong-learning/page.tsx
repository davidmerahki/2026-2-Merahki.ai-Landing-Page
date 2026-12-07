import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/lifelong-learning-es";

// Lifelong Learning, educación continua B2B para universidades (6-dic-2026). Gemela en inglés: /lifelong-learning.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
