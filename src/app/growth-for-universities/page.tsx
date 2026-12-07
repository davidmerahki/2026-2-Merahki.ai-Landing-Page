import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/microcredentials-en";

// Micro-credentials for universities (6-dic-2026). Spanish twin: /es/growth-for-universities.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
