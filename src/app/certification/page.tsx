import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/pok-credentials-en";

// Verifiable credentials with POK (Dec 6, 2026): replaces "Certification at Scale". Spanish twin: /es/certification.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
