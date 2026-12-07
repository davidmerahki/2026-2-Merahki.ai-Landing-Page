import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/formacion-equipo-es";

// Formación del equipo (6-dic-2026): reemplaza «Training & Certification». Gemela en inglés: /training-certification.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
