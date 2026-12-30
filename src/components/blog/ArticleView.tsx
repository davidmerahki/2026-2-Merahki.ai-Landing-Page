import type { Metadata } from "next";
import Link from "next/link";
import BlogBackLink from "@/components/blog/BlogBackLink";
import BrujulaView from "@/components/blog/BrujulaView";
import BlogCard from "@/components/blog/BlogCard";
import type { Articulo, Bloque } from "@/content/blog/types";
import { BASE_URL, alterno, getArticulo, pathDe, urlDe } from "@/content/blog/registry";
import { AGENDAR, T, TEMAS, fecha, html, jsonLd, slugify } from "@/components/blog/comun";
import "./blog.css";

// Plantilla de los artículos escritos como datos (src/content/blog). Desde el 15-dic-2026 usa los design tokens oscuros de
// los productos (--mp-*, blog.css). Los artículos de la serie Brújula Académica tienen su propia vista (BrujulaView).

export function articleMetadata(a: Articulo): Metadata {
  const alt = alterno(a);
  const url = urlDe(a);
  const image = `${BASE_URL}/og/og-default-${a.lang}.png`;
  const languages: Record<string, string> = { [a.lang === "es" ? "es" : "en-US"]: url };
  const altUrl = a.servicio?.altPath ? BASE_URL + a.servicio.altPath : alt ? urlDe(alt) : undefined;
  if (altUrl) languages[a.lang === "es" ? "en-US" : "es"] = altUrl;
  languages["x-default"] = a.lang === "en" ? url : altUrl || url;
  return {
    title: { absolute: `${a.seoTitle} | merahki.ai` },
    description: a.description,
    keywords: a.keywords,
    authors: [{ name: "David González", url: `${BASE_URL}${a.lang === "es" ? "/es" : ""}/david-gonzalez` }],
    alternates: { canonical: url, languages },
    openGraph: {
      title: a.title, description: a.description, url, type: a.servicio ? "website" : "article", siteName: "merahki.ai",
      locale: a.lang === "es" ? "es_CO" : "en_US", publishedTime: a.published, modifiedTime: a.updated || a.published,
      authors: ["David González"], images: [{ url: image, width: 1200, height: 630, alt: a.title }],
    },
    twitter: { card: "summary_large_image", title: a.title, description: a.description, images: [image], site: "@davidmerahki" },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  };
}

function Cta({ a, text }: { a: Articulo; text?: string }) {
  const t = T[a.lang];
  const tema = a.tema ? TEMAS[a.tema][a.lang] : null;
  return (
    <aside className="ab-cta">
      <p className="ab-cta-t">{t.ctaTitle}</p>
      <p className="ab-cta-tx" dangerouslySetInnerHTML={{ __html: html(text || t.ctaText) }} />
      {tema && <p className="ab-cta-tx">{tema.antes} <a href={tema.href}>{tema.enlace}</a>.</p>}
      <div className="ab-cta-acciones">
        <a href={t.homeQuote} className="mp-btn">{t.ctaQuote}</a>
        <a href={AGENDAR[a.lang]} target="_blank" rel="noopener" className="mp-enlace">{t.ctaMeet} <span aria-hidden>›</span></a>
      </div>
    </aside>
  );
}

function BloqueView({ b, a }: { b: Bloque; a: Articulo }) {
  switch (b.t) {
    case "p":
      return <p dangerouslySetInnerHTML={{ __html: html(b.html) }} />;
    case "h2":
      return <h2 id={b.id || slugify(b.text)}>{b.text}</h2>;
    case "h3":
      return <h3>{b.text}</h3>;
    case "ul":
      return <ul>{b.items.map((i, k) => <li key={k} dangerouslySetInnerHTML={{ __html: html(i) }} />)}</ul>;
    case "ol":
      return <ol>{b.items.map((i, k) => <li key={k} dangerouslySetInnerHTML={{ __html: html(i) }} />)}</ol>;
    case "quote":
      return (
        <blockquote>
          <p>“{b.text}”</p>
          <cite>{b.href ? <a href={b.href} target="_blank" rel="noopener">{b.cite}</a> : b.cite}</cite>
        </blockquote>
      );
    case "stats":
      return (
        <div className="art-stats">
          {b.items.map((s, k) => (
            <figure key={k}>
              <strong>{s.value}</strong>
              <figcaption>
                {s.label}
                <span>{s.href ? <a href={s.href} target="_blank" rel="noopener">{s.source}</a> : s.source}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      );
    case "table":
      return (
        <div className="art-table">
          <table>
            {b.caption && <caption>{b.caption}</caption>}
            <thead><tr>{b.head.map((h, k) => <th key={k} scope="col">{h}</th>)}</tr></thead>
            <tbody>{b.rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j} dangerouslySetInnerHTML={{ __html: html(c) }} />)}</tr>)}</tbody>
          </table>
        </div>
      );
    case "callout":
      return (
        <div className="art-callout">
          {b.title && <p className="art-callout-t">{b.title}</p>}
          <p dangerouslySetInnerHTML={{ __html: html(b.html) }} />
        </div>
      );
    case "cta":
      return <Cta a={a} text={b.html} />;
    case "html":
      return <div dangerouslySetInnerHTML={{ __html: html(b.html) }} />;
  }
}

export default function ArticleView({ a }: { a: Articulo }) {
  if (a.serie === "brujula") return <BrujulaView a={a} />;
  const t = T[a.lang];
  const toc = a.body.filter((b): b is Extract<Bloque, { t: "h2" }> => b.t === "h2");
  const related = (a.related || []).map((s) => getArticulo(a.lang, s)).filter((x): x is Articulo => !!x);
  const hasCta = a.body.some((b) => b.t === "cta");
  const autor = a.lang === "es" ? "/es/david-gonzalez" : "/david-gonzalez";
  return (
    <div className="ab" lang={a.lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(a)) }} />
      <header className="ab-cab">
        <nav aria-label="breadcrumb" className="ab-migas">
          <Link href={a.lang === "es" ? "/es" : "/"}>{t.home}</Link>
          {!a.servicio && (<><span aria-hidden>/</span><Link href={a.lang === "es" ? "/es/blog" : "/blog"}>{t.blog}</Link></>)}
        </nav>
        <p className="ab-kicker">{a.kicker}</p>
        <h1 className="ab-titulo">{a.title}</h1>
        <p className="ab-entrada">{a.description}</p>
        {!a.servicio && (
          <div className="ab-firma">
            <div className="ab-avatar" aria-hidden>DG</div>
            <div>
              <p>{t.by} <Link href={autor}>David González</Link></p>
              <p>
                <time dateTime={a.published}>{fecha(a.published, a.lang)}</time>
                {a.updated && a.updated !== a.published && <> · {t.updated} <time dateTime={a.updated}>{fecha(a.updated, a.lang)}</time></>}
                {" "}· {a.readingMinutes} {t.min}
              </p>
            </div>
          </div>
        )}
        {a.adaptedFrom && (
          <p className="ab-adaptado">
            {t.adapted} <a href={a.adaptedFrom.url} target="_blank" rel="noopener">«{a.adaptedFrom.title}»</a>, {a.adaptedFrom.publisher}.
          </p>
        )}
      </header>

      <div className="ab-grid">
        <article className="ab-col">
          <div className="ab-resumen">
            <p className="ab-resumen-t">{t.short}</p>
            <ul>
              {a.summary.map((s, k) => <li key={k} dangerouslySetInnerHTML={{ __html: html(s) }} />)}
            </ul>
          </div>

          <div className="art-body">
            {a.body.map((b, k) => <BloqueView key={k} b={b} a={a} />)}
          </div>

          {!hasCta && <Cta a={a} />}

          {a.faq.length > 0 && (
            <section className="ab-sec" aria-labelledby="faq">
              <h2 id="faq" className="ab-sec-t">{t.faq}</h2>
              <div className="ab-faq">
                {a.faq.map((f, k) => (
                  <details key={k} open={k === 0}>
                    <summary>{f.q}</summary>
                    <p dangerouslySetInnerHTML={{ __html: html(f.a) }} />
                  </details>
                ))}
              </div>
            </section>
          )}

          {(a.sources.length > 0 || a.adaptedFrom) && (
            <section className="ab-sec ab-fuentes" aria-labelledby="fuentes">
              <h2 id="fuentes" className="ab-sec-t">{t.sources}</h2>
              {a.adaptedFrom && (
                <p className="ab-fuentes-nota">
                  {t.adaptedNote} {a.adaptedFrom.publisher}: <a href={a.adaptedFrom.url} target="_blank" rel="noopener">{a.adaptedFrom.title}</a>{a.adaptedFrom.date ? ` (${a.adaptedFrom.date})` : ""}. {t.readOriginal} →
                </p>
              )}
              <ol>
                {a.sources.map((s, k) => (
                  <li key={k}>
                    <a href={s.url} target="_blank" rel="noopener">{s.title}</a>, {s.publisher}{s.date ? `, ${s.date}` : ""}{s.note ? `. ${s.note}` : ""}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {!a.servicio && (
            <div className="ab-autor">
              <div className="ab-avatar" aria-hidden>DG</div>
              <div>
                <p className="ab-autor-n"><Link href={autor}>David González</Link></p>
                <p>{t.authorRole}.</p>
              </div>
            </div>
          )}

          {related.length > 0 && (
            <section className="ab-sec" aria-labelledby="relacionados">
              <h2 id="relacionados" className="ab-sec-t">{t.related}</h2>
              <ul className="ab-rel">
                {related.map((r) => (
                  <li key={r.slug}>
                    <BlogCard href={pathDe(r)} kicker={r.kicker} title={r.title} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {!a.servicio && <div className="ab-volver"><BlogBackLink /></div>}
        </article>

        {toc.length > 2 && (
          <aside className="ab-lado">
            <nav aria-label={t.toc} className="ab-indice">
              <p className="ab-indice-t">{t.toc}</p>
              <ol>
                {toc.map((h, k) => <li key={k}><a href={`#${h.id || slugify(h.text)}`}>{h.text}</a></li>)}
              </ol>
            </nav>
          </aside>
        )}
      </div>
    </div>
  );
}
