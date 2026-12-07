import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/virtualizacion-es";

// Virtualización de cursos (rediseño del 6-dic-2026): página B2B para universidades que venden a empresas, con foto,
// informe animado, capacidades, el recorrido de las siete fases en video y el muro de clientes. Gemela: /course-virtualization.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
