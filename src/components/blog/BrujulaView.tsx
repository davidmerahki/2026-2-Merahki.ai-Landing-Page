import Link from "next/link";
import type { Articulo } from "@/content/blog/types";
import { getArticulo, pathDe } from "@/content/blog/registry";
import { AGENDAR, fecha, html, jsonLd } from "@/components/blog/comun";
import "./brujula.css";

// Vista de los artículos de Brújula Académica (15-dic-2026): el boletín quincenal que merahki.ai y POK publican para
// directivos de educación superior. Conserva el diseño con que salieron en HubSpot (brujula.css) y el trato de «usted»
// del boletín. El cuerpo es el HTML original con clases bj-* en vez de estilos en línea.

export const SUSCRIBIR_BRUJULA = "https://51381899.hs-sites.com/newsletter-pok-colombia-confirmar";

export function BrujulaCard({ a }: { a: Articulo }) {
  return (
    <Link href={pathDe(a)} className="bj-tarjeta">
      <p className="bj-tarjeta-k">{a.kicker}</p>
      <h3 className="bj-tarjeta-t">{a.title}</h3>
      <p className="bj-tarjeta-d">{a.description}</p>
      <p className="bj-tarjeta-pie">{a.readingMinutes} min de lectura</p>
    </Link>
  );
}

export default function BrujulaView({ a }: { a: Articulo }) {
  const otros = (a.related || []).map((s) => getArticulo("es", s)).filter((x): x is Articulo => !!x && x.serie === "brujula");
  const cuerpo = a.body.map((b) => (b.t === "html" || b.t === "p" ? b.html : "")).join("\n");
  return (
    <div className="bj" lang="es">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(a)) }} />
      <header className="bj-cab">
        <div className="bj-ancho">
          <nav aria-label="breadcrumb" className="bj-migas">
            <Link href="/es">Inicio</Link><span aria-hidden>/</span>
            <Link href="/es/blog">Blog</Link><span aria-hidden>/</span>
            <Link href="/es/blog#brujula-academica">Brújula Académica</Link>
          </nav>
          <p className="bj-serie">Brújula Académica · {a.kicker}</p>
          <h1>{a.title}</h1>
          <p className="bj-firma">
            Creado por merahki.ai en conjunto con <Link href="/es/david-gonzalez">David González</Link>, Country Manager de POK
            <br />
            <span><time dateTime={a.published}>{fecha(a.published, "es")}</time> · {a.readingMinutes} min de lectura</span>
          </p>
        </div>
      </header>

      <article className="bj-art">
        <div className="bj-ancho">
          <div className="bj-body" dangerouslySetInnerHTML={{ __html: html(cuerpo) }} />
        </div>
      </article>

      {otros.length > 0 && (
        <section className="bj-mas" aria-labelledby="bj-mas-t">
          <div className="bj-ancho">
            <h2 id="bj-mas-t" className="bj-mas-t">Otros {otros.length} artículos de Brújula Académica para directivos de educación superior</h2>
            <ul className="bj-grid">
              {otros.map((o) => <li key={o.slug}><BrujulaCard a={o} /></li>)}
            </ul>
          </div>
        </section>
      )}

      <section className="bj-cta" aria-labelledby="bj-cta-t">
        <div className="bj-ancho">
          <h2 id="bj-cta-t" className="bj-cta-t">merahki.ai diseña, virtualiza y certifica programas a la medida para universidades y empresas</h2>
          <p className="bj-cta-tx">Si su institución tiene un programa por diseñar o virtualizar, puede pedir una cotización o agendar una reunión de 30 minutos con el equipo.</p>
          <div className="bj-botones">
            <a href="/es#cotizacion" className="bj-btn bj-btn-1">Solicitar cotización a la medida</a>
            <a href={AGENDAR.es} target="_blank" rel="noopener" className="bj-btn bj-btn-2">Agendar reunión de 30 minutos</a>
            <a href={SUSCRIBIR_BRUJULA} target="_blank" rel="noopener" className="bj-btn bj-btn-2">Suscribirse a Brújula Académica</a>
          </div>
        </div>
      </section>
      <div className="bj-volver">
        <div className="bj-ancho"><Link href="/es/blog">← Volver al blog de merahki.ai</Link></div>
      </div>
    </div>
  );
}
