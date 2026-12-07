import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/about-en";

// About (Dec 6, 2026): merahki.ai and POK, how we work and company details. Spanish twin: /es/quienes-somos.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
