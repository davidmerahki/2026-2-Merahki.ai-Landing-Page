import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/camara-colombo-japonesa-ruta-a-japon";

// Caso Cámara Colombo Japonesa (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/camara-colombo-japonesa-ruta-a-japon.ts. Gemela: /es/case-studies/camara-colombo-japonesa-ruta-a-japon.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
