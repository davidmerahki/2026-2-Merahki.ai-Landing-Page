import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/credenciales-pok-es";

// Credenciales verificables con POK (6-dic-2026): reemplaza «Certification at Scale». Gemela en inglés: /certification.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
