import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/colombia-productiva-sostenibilidad";

// Caso Colombia Productiva (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/colombia-productiva-sostenibilidad.ts. Gemela: /es/case-studies/colombia-productiva-sostenibilidad.
export const metadata = casoMetadata(caso, "en");

export default function Page() {
  return <CasoPage caso={caso} lang="en" />;
}
