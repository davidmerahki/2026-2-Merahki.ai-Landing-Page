import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/agencia-atenea-todos-a-la-u";

// Caso Agencia Atenea (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/agencia-atenea-todos-a-la-u.ts. Gemela: /es/case-studies/agencia-atenea-todos-a-la-u.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
