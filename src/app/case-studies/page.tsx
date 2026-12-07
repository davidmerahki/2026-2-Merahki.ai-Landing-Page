import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/casos-en";

// Case studies (Dec 6, 2026): index of the public cases on the home, by sector. The detailed case stays at /case-studies/uniandes-sanofi-microbiota. Spanish twin: /es/case-studies.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
