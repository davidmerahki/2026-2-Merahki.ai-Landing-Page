import ProductPage, { paginaMetadata } from "@/components/producto/ProductPage";
import { armarCaso } from "@/content/casos/armar";
import { caso } from "@/content/casos/abacos-fiducia-360";

// Caso Fundación Ábacos (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/abacos-fiducia-360.ts. Gemela: /es/case-studies/abacos-fiducia-360.
const pagina = armarCaso(caso, "en");
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <ProductPage p={pagina} />;
}
