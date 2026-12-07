import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/casos-es";

// Casos (6-dic-2026): índice de los casos de clientes, por sector. Cada caso con página propia vive en src/content/casos. Gemela en inglés: /case-studies.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
