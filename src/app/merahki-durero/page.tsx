import Vitrina from "@/components/vitrina/Vitrina";
import { paginaMetadata } from "@/components/producto/pagina-seo";
import { pagina } from "@/content/paginas/merahki-durero-en";
import { vitrina } from "@/content/vitrina/durero";

// Versión oscura (cuarta vuelta del ecosistema, 14-dic-2026).
export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <Vitrina p={pagina} v={vitrina.en} />;
}
