import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/partner-education-es";

// Partner Education (6-dic-2026): reemplaza «Partner Academies». Gemela en inglés: /partner-academies.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
