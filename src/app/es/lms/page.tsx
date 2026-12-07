import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/lms-es";

// LMS merahki.ai (6-dic-2026): reemplaza las nueve páginas de funciones del LMS. Gemela en inglés: /lms.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
