import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/novo-nordisk-obesidad-y-hemofilia";

// Caso Novo Nordisk (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/novo-nordisk-obesidad-y-hemofilia.ts. Gemela: /es/case-studies/novo-nordisk-obesidad-y-hemofilia.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
