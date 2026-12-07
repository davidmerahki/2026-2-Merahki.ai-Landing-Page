import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/lms-en";

// merahki.ai LMS (Dec 6, 2026): replaces the nine LMS feature pages. Spanish twin: /es/lms.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
