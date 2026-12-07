import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/course-virtualization-en";

// Course virtualization (redesign, Dec 6, 2026): B2B page for universities that sell to companies. Spanish twin: /es/virtualizacion-de-cursos.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
