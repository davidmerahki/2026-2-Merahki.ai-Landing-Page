import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { pagina } from "@/content/paginas/team-training-en";

// Team training (Dec 6, 2026): replaces "Training & Certification". Spanish twin: /es/training-certification.
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
