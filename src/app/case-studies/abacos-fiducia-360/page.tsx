import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/abacos-fiducia-360";

// Caso Fundación Ábacos (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/abacos-fiducia-360.ts. Gemela: /es/case-studies/abacos-fiducia-360.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
