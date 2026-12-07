import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/merahki-learn-en";

// merahki learn en inglés (6-dic-2026): diseño y producción con agentes de IA y revisión humana. Gemela en español: /es/merahki-learn.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
