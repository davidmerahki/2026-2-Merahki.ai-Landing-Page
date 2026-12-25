import Vitrina from "@/components/vitrina/Vitrina";
import { paginaMetadata } from "@/components/producto/pagina-seo";
import { pagina } from "@/content/paginas/merahki-mantegna-en";
import { vitrina } from "@/content/vitrina/mantegna";

export const metadata = paginaMetadata(pagina);

export default function Page() {
  return <Vitrina p={pagina} v={vitrina.en} />;
}
