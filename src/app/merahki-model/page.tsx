import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/merahki-model-en";

// merahki model en inglés (6-dic-2026): reemplaza /methodology. Gemela en español: /es/merahki-model.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
