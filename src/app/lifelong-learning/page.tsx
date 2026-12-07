import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/lifelong-learning-en";

// Lifelong Learning, B2B continuing education for universities (6-dic-2026). Spanish twin: /es/lifelong-learning.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
