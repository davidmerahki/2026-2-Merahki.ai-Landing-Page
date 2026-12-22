import PaginaAgendar from "@/components/landing/PaginaAgendar";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata("agendar", "en");

export default function Page() {
  return <PaginaAgendar lang="en" />;
}
