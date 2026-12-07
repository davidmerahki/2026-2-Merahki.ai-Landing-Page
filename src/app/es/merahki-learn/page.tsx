import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/merahki-learn-es";

// merahki learn (6-dic-2026): diseño y producción con agentes de IA y revisión humana. Gemela en inglés: /merahki-learn.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
