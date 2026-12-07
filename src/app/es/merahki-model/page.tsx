import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/merahki-model-es";

// merahki model (6-dic-2026): reemplaza /es/methodology. Gemela en inglés: /merahki-model.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
