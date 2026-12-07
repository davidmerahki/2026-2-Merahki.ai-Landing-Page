import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/caso-colsubsidio-en";

// Colsubsidio with Uniandes case (Dec 6, 2026): tools for the Corporate Governance Program. Spanish twin: /es/case-studies/colsubsidio-uniandes-gobierno-corporativo.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
