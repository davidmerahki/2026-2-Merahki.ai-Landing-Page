import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/casos-en";

// Case studies (Dec 6, 2026): index of client cases by sector. Each case with its own page lives in src/content/casos. Spanish twin: /es/case-studies.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
