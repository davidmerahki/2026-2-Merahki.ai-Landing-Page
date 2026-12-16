import Vitrina from "@/components/vitrina/Vitrina";
import { paginaMetadata } from "@/components/producto/pagina-seo";
import { pagina } from "@/content/paginas/merahki-vasari-es";
import { vitrina } from "@/content/vitrina/vasari";

export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <Vitrina p={pagina} v={vitrina.es} />;
}
