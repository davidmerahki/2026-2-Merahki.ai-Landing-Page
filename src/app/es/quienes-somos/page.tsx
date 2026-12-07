import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/quienes-somos-es";

// Quiénes somos (6-dic-2026): merahki.ai y POK, cómo trabajamos y datos de la empresa. Gemela en inglés: /about.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
