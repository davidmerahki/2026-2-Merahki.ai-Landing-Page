import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/customer-education-es";

// Customer Education (6-dic-2026): absorbe Adopción de producto y Education-Led Growth. Gemela en inglés: /customer-education.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
