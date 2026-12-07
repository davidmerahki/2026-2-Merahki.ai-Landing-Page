import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/partner-education-en";

// Partner Education (Dec 6, 2026): replaces "Partner Academies". Spanish twin: /es/partner-academies.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
