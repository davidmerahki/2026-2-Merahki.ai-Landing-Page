import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/customer-education-en";

// Customer Education (Dec 6, 2026): absorbs Product adoption and Education-Led Growth. Spanish twin: /es/customer-education.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
