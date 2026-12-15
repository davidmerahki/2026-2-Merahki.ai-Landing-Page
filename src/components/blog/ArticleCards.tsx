import type { Lang } from "@/content/blog/types";
import { articulosDe, pathDe } from "@/content/blog/registry";
import BlogCard from "@/components/blog/BlogCard";

/** Tarjetas (<li>) de los artículos escritos como datos (src/content/blog), más nuevos primero.
 *  Los de Brújula Académica no van aquí: el índice los muestra en su propia banda. */
export default function ArticleCards({ lang }: { lang: Lang }) {
  const lista = articulosDe(lang).filter((a) => a.serie !== "brujula");
  if (!lista.length) return null;
  const mes = (iso: string) =>
    new Date(iso + "T12:00:00Z").toLocaleDateString(lang === "es" ? "es-CO" : "en-US", { year: "numeric", month: "long" });
  const adaptado = lang === "es" ? "Adaptado de" : "Adapted from";
  return (
    <>
      {lista.map((a) => (
        <li key={a.slug}>
          <BlogCard
            href={pathDe(a)}
            kicker={a.kicker}
            title={a.title}
            description={a.description}
            pie={a.adaptedFrom ? `${adaptado} ${a.adaptedFrom.publisher} · ${mes(a.published)}` : `David González · ${mes(a.published)}`}
          />
        </li>
      ))}
    </>
  );
}
