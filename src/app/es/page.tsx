import { buildFaqJsonLd, buildMetadata } from "@/lib/seo/metadata";
import HomeUniversidades from "@/components/landing/universidades/HomeUniversidades";
import { HOME_FAQ } from "@/components/landing/universidades/home-faq";
import { HOME_HTML } from "@/components/landing/universidades/home-html";
import { conEcosistema } from "@/components/landing/universidades/home-ecosistema";

export const metadata = buildMetadata("home", "es");

export default function HomePageES() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(HOME_FAQ)) }}
      />
      <HomeUniversidades lang="es" html={conEcosistema(HOME_HTML, "es")} />
    </>
  );
}
