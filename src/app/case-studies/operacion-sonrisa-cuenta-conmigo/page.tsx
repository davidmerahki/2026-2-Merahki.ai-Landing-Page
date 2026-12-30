import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/operacion-sonrisa-cuenta-conmigo";

// Caso Operación Sonrisa (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/operacion-sonrisa-cuenta-conmigo.ts. Gemela: /es/case-studies/operacion-sonrisa-cuenta-conmigo.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
