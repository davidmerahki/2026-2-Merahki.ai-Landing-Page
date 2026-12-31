import type { CSSProperties } from "react";
import type { Bloque, Informe, Medio, Pagina } from "@/content/paginas/types";
import { AGENDAR } from "@/lib/agendar";
import { PRODUCTOS, RUTA, botonDemo, type Producto } from "@/content/ecosistema";
import { buildFaqJsonLd } from "@/lib/seo/metadata";
import HubSpotForm from "@/components/HubSpotForm";
import Animar from "./Animar";
import BarraAgendar from "./BarraAgendar";
import DemoLms from "./DemoLms";
import FiltroCasos from "./FiltroCasos";
import { MURO, POK_SVG, chipConLogo, conLogos, factor, logoMuro, logosHero, org, repartir } from "./logos";
import { paginaMetadata, servicioJsonLd } from "./pagina-seo";
import "./product-page.css";

export { paginaMetadata };

// Página de producto o de solución de merahki.ai (6-dic-2026). El contenido vive en src/content/paginas/<clave>-<es|en>.ts.
// Rediseño del mismo día: usa el sistema visual de los tres homes (sin tocarlos) y alterna bandas oscuras y claras
// para que cada bloque de StoryBrand se lea como un capítulo. Estilos en product-page.css, todos bajo .pp.

const T = {
  es: { agendar: "Agendar reunión de 30 minutos", cotizar: "Solicitar cotización a la medida", fuente: "Fuente", abrir: "Ver el caso", abrirCurso: "Abrir el curso" },
  en: { agendar: "Book a 30-minute meeting", cotizar: "Request a custom quote", fuente: "Source", abrir: "See the case", abrirCurso: "Open the course" },
};

type Lang = "es" | "en";

/** Texto con HTML simple del archivo de contenido (<strong>, <a>, <em>). */
export function Rt({ html, className, as: Tag = "p" }: { html: string; className?: string; as?: "p" | "span" | "li" | "div" }) {
  return <Tag className={className ? `rt ${className}` : "rt"} dangerouslySetInnerHTML={{ __html: conLogos(html) }} />;
}

/**
 * Logos de las organizaciones que nombra una pieza (regla de David, 6-dic-2026). Siluetas que el CSS pinta del color
 * de la banda. `alto` es el alto base en px; cada logo lo ajusta con su proporción para que todos pesen lo mismo.
 */
export function Logos({ claves, alto = 24, en = "ul", className }: { claves: string[]; alto?: number; en?: "ul" | "span"; className?: string }) {
  if (!claves.length) return null;
  const piezas = claves.map((c) => {
    const o = org(c);
    const logo = c === "pok"
      ? <span className="org-pok" role="img" aria-label="POK" dangerouslySetInnerHTML={{ __html: POK_SVG }} />
      // eslint-disable-next-line @next/next/no-img-element
      : <img src={o.src!} alt={o.nombre} title={o.nombre} loading="lazy" style={{ "--f": factor(o.r).toFixed(3) } as CSSProperties} />;
    return en === "ul" ? <li key={c}>{logo}</li> : <span key={c} className="org">{logo}</span>;
  });
  const props = { className: className ? `orgs ${className}` : "orgs", style: { "--lh": `${alto}px` } as CSSProperties };
  return en === "ul" ? <ul {...props}>{piezas}</ul> : <span {...props}>{piezas}</span>;
}

function Cabeza({ kicker, titulo, texto, centro, logos = [] }: { kicker?: string; titulo?: string; texto?: string; centro?: boolean; logos?: string[] }) {
  if (!kicker && !titulo && !texto) return null;
  return (
    <div className={centro ? "cabeza centro" : "cabeza"}>
      {kicker && <p className="kicker">{kicker}</p>}
      {titulo && <h2 className="h2">{titulo}</h2>}
      {texto && <Rt className="lead" html={texto} />}
      <Logos claves={logos} alto={28} className="orgs-cabeza" />
    </div>
  );
}

export function Fuente({ lang, fuente, href }: { lang: Lang; fuente: string; href?: string }) {
  return (
    <p className="src">
      {T[lang].fuente}: {href ? <a href={href} target="_blank" rel="noopener">{fuente}</a> : fuente}
    </p>
  );
}

function VerMedio({ m }: { m: Medio }) {
  return (
    <figure className="medio">
      {m.tipo === "video" ? (
        <video autoPlay muted loop playsInline preload="none" poster={m.poster} aria-label={m.alt}>
          <source src={m.src} type="video/mp4" />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={m.src} alt={m.alt} loading="lazy" />
      )}
      {m.pie && <figcaption>{m.pie}</figcaption>}
    </figure>
  );
}

/** Tarjeta flotante del hero: un informe de ejemplo con barras que se llenan y números que cuentan al cargar. */
function InformeHero({ i }: { i: Informe }) {
  return (
    <aside className="informe" aria-label={i.titulo}>
      <p className="inf-k"><span className="inf-punto" aria-hidden="true" />{i.kicker}</p>
      <p className="inf-t">{i.titulo}</p>
      <ul>
        {i.filas.map((f, k) => (
          <li key={f.etiqueta} style={{ "--v": (f.valor / 100).toFixed(2), "--k": k } as CSSProperties}>
            <span className="inf-et">{f.etiqueta}</span>
            <b data-contar="">{f.texto}</b>
            <span className="inf-barra" aria-hidden="true"><i /></span>
          </li>
        ))}
      </ul>
      <p className="inf-pie">{i.pie}</p>
    </aside>
  );
}

/** Una imagen de logo con su ajuste por proporción. */
function LogoImg({ c }: { c: string }) {
  const o = logoMuro(c);
  if (!o?.src) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={o.src} alt={o.nombre} title={o.nombre} loading="lazy" style={{ "--f": factor(o.r).toFixed(3) } as CSSProperties} />;
}

const externo = (href: string) => /^https?:/.test(href);

function Puntos({ items, className = "puntos" }: { items: string[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((pt) => <Rt key={pt} as="li" html={pt} />)}
    </ul>
  );
}

/** Botón «Ver el demo»: abre el demo público si existe y, mientras tanto, la reunión para verlo (src/content/ecosistema.ts). */
function BotonDemo({ producto, lang }: { producto: Producto; lang: Lang }) {
  const b = botonDemo(producto, lang);
  return <a className="btn btn-g" href={b.href} target="_blank" rel="noopener" data-demo={producto}>{b.texto}</a>;
}

const cols = (n: number, max: 2 | 3 | 4 = 3) => `g${Math.min(max, n <= 2 ? 2 : n === 4 ? (max >= 4 ? 4 : 2) : 3)}`;

/**
 * Ritmo de bandas: después del hero oscuro, los bloques alternan claro y oscuro empezando por claro.
 * Las claras alternan lavanda y blanco. Las preguntas siempre van en claro porque el cierre es oscuro.
 * Una nota se pega a la banda anterior. Antes y después lleva el brillo centrado del home; los casos, el brillo a la izquierda.
 */
type Tono = { claro: boolean; clase: string; pegada: boolean };
function tonos(bloques: Bloque[]): Tono[] {
  const out: Tono[] = [];
  let claro = false;
  bloques.forEach((b, i) => {
    if ((b.t === "nota" || b.t === "filtro") && i > 0) {
      out.push({ claro: out[i - 1].claro, clase: "", pegada: true });
      return;
    }
    claro = !claro;
    out.push({ claro, clase: "", pegada: false });
  });
  const u = bloques.length - 1;
  if (u >= 0 && bloques[u].t === "preguntas") out[u].claro = true;
  // La banda de enlace es siempre oscura y con brillo: es la invitación más fuerte de la página.
  bloques.forEach((b, i) => { if (b.t === "enlace" || b.t === "ecosistema" || b.t === "lms") out[i].claro = false; });
  let k = 0;
  out.forEach((t, i) => {
    if (t.pegada) return;
    if (t.claro) {
      t.clase = k % 2 === 0 ? "" : "blanco";
      k++;
    } else {
      const bt = bloques[i].t;
      t.clase = bt === "tabla" || bt === "enlace" || bt === "ecosistema" || bt === "productos" || bt === "lms" ? "brillo" : bt === "casos" || bt === "recorrido" || bt === "ruta" ? "brillo-izq" : "";
    }
  });
  out.forEach((t, i) => {
    if (t.pegada) t.clase = out[i - 1].clase;
  });
  return out;
}

function Contenido({ b, lang }: { b: Bloque; lang: Lang }) {
  // Cada organización sale una vez por bloque, junto a la pieza que la nombra primero (ver repartir en logos.ts).
  const r = repartir(b);
  const pz = (i: number) => r.piezas[i] ?? [];
  switch (b.t) {
    case "problema":
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} logos={r.cabeza} />
          <ul className={`grid ${cols(b.items.length, 4)}`}>
            {b.items.map((it, i) => (
              <li key={it.titulo} className="card barra">
                {it.dato && <p className="dato">{it.dato}</p>}
                <h3>{it.titulo}</h3>
                <Rt className="tx" html={it.texto} />
                <Logos claves={pz(i)} className="orgs-card" />
                {it.fuente && <Fuente lang={lang} fuente={it.fuente} href={it.href} />}
              </li>
            ))}
          </ul>
          {b.remate && <Rt className="remate" html={b.remate} />}
        </>
      );
    case "audiencias":
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} logos={r.cabeza} />
          <ul className={`grid ${cols(b.items.length, 4)}`}>
            {b.items.map((it, i) => (
              <li key={it.titulo} className="card">
                <h3>{it.titulo}</h3>
                <Rt className="tx" html={it.texto} />
                <Logos claves={pz(i)} className="orgs-card" />
              </li>
            ))}
          </ul>
        </>
      );
    case "funciones": {
      const g = b.columnas ? `g${b.columnas}` : cols(b.items.length, 4);
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} logos={r.cabeza} />
          <ul className={`grid ${g}`}>
            {b.items.map((it, i) => (
              <li key={it.titulo} className="card">
                {it.etiqueta && <span className="tag">{it.etiqueta}</span>}
                <h3>{it.titulo}</h3>
                <Rt className="tx" html={it.texto} />
                {it.puntos && <Puntos items={it.puntos} />}
                <Logos claves={pz(i)} className="orgs-card" />
              </li>
            ))}
          </ul>
        </>
      );
    }
    case "fila": {
      const texto = (
        <div className="fila-txt">
          {b.kicker && <p className="kicker">{b.kicker}</p>}
          <h2 className="h2">{b.titulo}</h2>
          <Rt className="lead" html={b.texto} />
          {b.puntos && b.medio && <Puntos items={b.puntos} />}
          <Logos claves={r.cabeza} alto={28} className="orgs-fila" />
          {b.demo && <div className="btns fila-btns"><BotonDemo producto={b.demo} lang={lang} /></div>}
        </div>
      );
      if (b.medio) {
        return (
          <div className={b.invertir ? "fila inv" : "fila"}>
            {texto}
            <VerMedio m={b.medio} />
          </div>
        );
      }
      if (b.puntos) {
        return (
          <div className="fila sin-medio">
            {texto}
            <div className="fila-panel"><Puntos items={b.puntos} /></div>
          </div>
        );
      }
      return <div className="fila solo">{texto}</div>;
    }
    case "pasos":
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} logos={r.cabeza} />
          <ol className={`pasos n${b.items.length}`}>
            {b.items.map((it, i) => (
              <li key={it.titulo} className="paso">
                <span className="n" aria-hidden="true">{it.numero ?? i + 1}</span>
                {it.nivel && <span className="nivel">{it.nivel}</span>}
                <h3>{it.titulo}</h3>
                <Rt className="tx" html={it.texto} />
                <Logos claves={pz(i)} alto={22} className="orgs-paso" />
              </li>
            ))}
          </ol>
        </>
      );
    case "cifras":
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} logos={r.cabeza} />
          <ul className={`cifras n${b.items.length === 6 ? 3 : Math.min(4, b.items.length)}`}>
            {b.items.map((it, i) => (
              <li key={it.etiqueta} className="cifra">
                <b>{it.valor}</b>
                <span className="et">{it.etiqueta}</span>
                <Logos claves={pz(i)} alto={22} className="orgs-cifra" />
                <Fuente lang={lang} fuente={it.fuente} href={it.href} />
              </li>
            ))}
          </ul>
        </>
      );
    case "tabla":
      // Dos columnas = antes y después: filas con flecha. Tres o más = tabla de detalle que en celular se vuelve tarjetas.
      if (b.cabecera.length === 2) {
        const [antes, despues] = b.cabecera;
        return (
          <>
            <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} centro logos={r.cabeza} />
            <div className="ad-wrap">
              <div className="ad-head" aria-hidden="true"><span>{antes}</span><span /><span>{despues}</span></div>
              <ul className="ad">
                {b.filas.map((f, i) => (
                  <li key={i}>
                    <p className="a"><span className="lbl">{antes}</span><Rt as="span" html={f[0]} /></p>
                    <span className="flecha" aria-hidden="true">→</span>
                    <p className="d"><span className="lbl">{despues}</span><Rt as="span" html={f[1] ?? ""} /><Logos claves={pz(i)} alto={20} en="span" className="orgs-fila-tabla" /></p>
                  </li>
                ))}
              </ul>
              {b.nota && <Rt className="nota-tabla" html={b.nota} />}
            </div>
          </>
        );
      }
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} logos={r.cabeza} />
          <div className="tabla-wrap">
            <table className="tabla" role="table">
              <thead role="rowgroup">
                <tr role="row">
                  {b.cabecera.map((c) => <th key={c} scope="col" role="columnheader">{c}</th>)}
                </tr>
              </thead>
              <tbody role="rowgroup">
                {b.filas.map((f, i) => (
                  <tr key={i} role="row">
                    {f.map((c, j) => j === 0
                      ? <th key={j} scope="row" role="rowheader" className="rt" dangerouslySetInnerHTML={{ __html: conLogos(c) }} />
                      // La marca {pok} de la primera columna ya es el logo: no se repite al final de la fila.
                      : j === f.length - 1 && pz(i).some((x) => x !== "pok" || !f[0].includes("{pok}"))
                        ? <td key={j} role="cell" data-label={b.cabecera[j]}><Rt as="span" html={c} /><Logos claves={pz(i).filter((x) => x !== "pok" || !f[0].includes("{pok}"))} alto={20} en="span" className="orgs-fila-tabla" /></td>
                        : <td key={j} role="cell" data-label={b.cabecera[j]} className="rt" dangerouslySetInnerHTML={{ __html: conLogos(c) }} />)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.nota && <Rt className="nota-tabla" html={b.nota} />}
        </>
      );
    case "casos":
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} logos={r.cabeza} />
          <ul className={`grid ${cols(b.items.length, 3)}`}>
            {b.items.map((it, i) => (
              <li key={it.cliente + it.contexto} className="caso" data-sector={it.filtro?.sector} data-audiencias={it.filtro?.audiencias?.join(" ")} data-servicios={it.filtro?.servicios?.join(" ")}>
                <Logos claves={pz(i)} alto={30} className="orgs-caso" />
                <p className="ctx">{it.contexto}</p>
                <h3>{it.cliente}</h3>
                <Rt className="tx" html={it.texto} />
                {it.href && <a className="ir" href={it.href}>{it.enlace ?? T[lang].abrir} <span aria-hidden="true">→</span></a>}
              </li>
            ))}
          </ul>
        </>
      );
    case "filtro":
      return <FiltroCasos lang={lang} opciones={b.opciones} />;
    case "nota":
      return (
        <div className="nota">
          {b.titulo && <h3>{b.titulo}</h3>}
          <Rt html={b.html} />
          <Logos claves={r.cabeza} className="orgs-nota" />
        </div>
      );
    case "capacidades":
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} logos={r.cabeza} />
          <ol className={`caps n${b.items.length}`}>
            {b.items.map((it, i) => (
              <li key={it.titulo} className="cap">
                <figure className="cap-foto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.imagen.src} alt={it.imagen.alt} loading="lazy" width={960} height={720} />
                  <span className="cap-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                </figure>
                <div className="cap-txt">
                  <h3>{it.titulo}</h3>
                  <Rt className="tx" html={it.texto} />
                  <Logos claves={pz(i)} alto={22} className="orgs-card" />
                </div>
              </li>
            ))}
          </ol>
        </>
      );
    case "recorrido":
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} logos={r.cabeza} />
          <div className="reco">
            <div className="reco-marco" aria-hidden="true">
              <div className="reco-pantalla">
                {b.items.map((it, i) => (
                  <video key={it.titulo} className={i === 0 ? "on" : undefined} muted loop playsInline preload={i === 0 ? "metadata" : "none"} poster={it.video.poster}>
                    <source src={it.video.src} type="video/mp4" />
                  </video>
                ))}
              </div>
              <span className="reco-barra"><i /></span>
              {b.pie && <p className="reco-pie">{b.pie}</p>}
            </div>
            <ol className="reco-pasos">
              {b.items.map((it, i) => (
                <li key={it.titulo} className={i === 0 ? "reco-paso on" : "reco-paso"}>
                  <span className="reco-fase">{it.fase}</span>
                  <h3>{it.titulo}</h3>
                  <Rt className="tx" html={it.texto} />
                  <Logos claves={pz(i)} alto={22} className="orgs-paso" />
                  <figure className="reco-movil">
                    <video muted loop playsInline preload="none" poster={it.video.poster} aria-label={it.video.alt}>
                      <source src={it.video.src} type="video/mp4" />
                    </video>
                  </figure>
                </li>
              ))}
            </ol>
          </div>
        </>
      );
    case "ecosistema":
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} centro logos={r.cabeza} />
          <div className="eco">
            <div className="eco-col eco-serv">
              <p className="eco-et">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="eco-merahki" src="/home-universidades/img/merahki.webp" alt="merahki.ai" width={600} height={100} />
                <span>{b.servicios.etiqueta}</span>
              </p>
              <ol>
                {b.servicios.items.map((it, i) => (
                  <li key={it.titulo}>
                    <span className="eco-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <div><h3>{it.titulo}</h3><p>{it.texto}</p></div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="eco-flujo" aria-hidden="true"><span className="eco-linea"><i /><i /><i /></span></div>
            <div className="eco-col eco-suite">
              <p className="eco-et">
                <span className="org-pok eco-pok" role="img" aria-label="POK" dangerouslySetInnerHTML={{ __html: POK_SVG }} />
                <span>{b.suite.etiqueta}</span>
              </p>
              <ul>
                {b.suite.items.map((it) => (
                  <li key={it.nombre} className="eco-prod">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {it.imagen && <img src={it.imagen.src} alt={it.imagen.alt} loading="lazy" />}
                    <div><h3>{it.nombre}</h3><p>{it.texto}</p></div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      );
    case "ruta": {
      const completa = !b.activos?.length;
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} logos={r.cabeza} />
          <ol className={completa ? "ruta completa" : "ruta"}>
            {RUTA[lang].map((paso, i) => {
              const on = completa || b.activos!.includes(i + 1);
              return (
                <li key={paso.titulo} className={on ? "ruta-paso on" : "ruta-paso"}>
                  <span className="ruta-n" aria-hidden="true">{i + 1}</span>
                  <h3>{paso.titulo}</h3>
                  <p className="tx">{paso.texto}</p>
                  <p className="ruta-piezas">
                    {paso.piezas.map((z) => (
                      <a key={z.nombre} href={z.href}>
                        {z.nombre === "POK"
                          ? <span className="org-pok" role="img" aria-label="POK" dangerouslySetInnerHTML={{ __html: POK_SVG }} />
                          : z.nombre}
                      </a>
                    ))}
                  </p>
                </li>
              );
            })}
          </ol>
        </>
      );
    }
    case "productos": {
      const fichas = b.productos.map((x) => (typeof x === "string" ? PRODUCTOS[lang][x] : x));
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} logos={r.cabeza} />
          <ul className={`grid ${cols(fichas.length, 3)}`}>
            {fichas.map((f) => {
              return (
                <li key={f.nombre} className="prod">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.imagen.src} alt={f.imagen.alt} loading="lazy" width={960} height={600} />
                  <div className="prod-txt">
                    <p className="prod-que"><b>{f.nombre}</b> · {f.que}</p>
                    <h3>{f.promesa}</h3>
                    <p className="tx">{f.texto}</p>
                    <a className="ir" href={f.href}>{f.enlace} <span aria-hidden="true">→</span></a>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      );
    }
    case "muro": {
      const claves = b.claves.length ? b.claves : MURO.map((o) => o.clave);
      const fila = (oculta: boolean) => (
        <ul className="muro-fila" aria-hidden={oculta || undefined}>
          {claves.map((c) => <li key={c}><LogoImg c={c} /></li>)}
        </ul>
      );
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} centro />
          <div className="muro" style={{ "--lh": "34px", "--n": claves.length } as CSSProperties}>
            {fila(false)}
            {fila(true)}
          </div>
        </>
      );
    }
    case "enlace": {
      const ext = externo(b.boton.href);
      return (
        <div className="enlace">
          <div className="enlace-txt">
            {b.kicker && <p className="kicker">{b.kicker}</p>}
            <h2 className="h2">{b.titulo}</h2>
            {b.texto && <Rt className="lead" html={b.texto} />}
            <Logos claves={r.cabeza} alto={30} className="orgs-fila" />
          </div>
          <a className="btn btn-p btn-xl" href={b.boton.href} {...(ext ? { target: "_blank", rel: "noopener" } : {})}>
            {b.boton.texto} <span aria-hidden="true">{ext ? "↗" : "→"}</span>
          </a>
        </div>
      );
    }
    case "cursos":
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} logos={r.cabeza} />
          <ul className="grid g3">
            {b.items.map((c) => (
              <li key={c.titulo} className="prod curso">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.imagen.src} alt={c.imagen.alt} loading="lazy" width={960} height={540} />
                <div className="prod-txt">
                  <p className="prod-que"><b>{c.area}</b> · {c.duracion}</p>
                  <h3>{c.titulo}</h3>
                  <p className="tx">{c.texto}</p>
                  {c.href && <a className="ir" href={c.href} target="_blank" rel="noopener">{T[lang].abrirCurso}<span className="sr-only">: {c.titulo}</span> <span aria-hidden="true">→</span></a>}
                </div>
              </li>
            ))}
          </ul>
          <div className="lms-cierre">
            <a className="btn btn-p" href={b.boton.href} target="_blank" rel="noopener">{b.boton.texto}</a>
            {b.pie && <p className="src">{b.pie}</p>}
          </div>
        </>
      );
    case "lms":
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} centro />
          <DemoLms lang={lang} />
          <div className="lms-cierre">
            <a className="btn btn-p" href={AGENDAR[lang]} target="_blank" rel="noopener">{T[lang].agendar}</a>
            {b.pie && <p className="src">{b.pie}</p>}
          </div>
        </>
      );
    case "preguntas":
      return (
        <>
          <Cabeza kicker={b.kicker} titulo={b.titulo} logos={r.cabeza} />
          <div className="faq">
            {b.items.map((it, i) => (
              <details key={it.q}>
                <summary>{it.q}</summary>
                <p>{it.a}</p>
                <Logos claves={pz(i)} alto={22} className="orgs-faq" />
              </details>
            ))}
          </div>
        </>
      );
  }
}

export default function ProductPage({ p }: { p: Pagina }) {
  const t = T[p.lang];
  const faq = p.bloques.flatMap((b) => (b.t === "preguntas" ? b.items : []));
  const ritmo = tonos(p.bloques);
  const heroLogos = logosHero(p).claves;
  const servicio = servicioJsonLd(p);
  return (
    <div lang={p.lang} className="pp">
      {faq.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faq.map((f) => ({ question: f.q, answer: f.a })))) }} />
      )}

      {servicio && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicio) }} />}

      <section className={p.hero.fondo ? "hero con-fondo" : p.hero.demo ? "hero titulo-largo" : "hero"}>
        {p.hero.fondo && (
          <div className="hero-fondo">
            <picture>
              {p.hero.fondo.srcMovil && <source media="(max-width: 1023px)" srcSet={p.hero.fondo.srcMovil} />}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.hero.fondo.src} alt={p.hero.fondo.alt} {...({ fetchpriority: "high" } as Record<string, string>)} style={p.hero.fondo.posicion ? { objectPosition: p.hero.fondo.posicion } : undefined} />
            </picture>
          </div>
        )}
        <div className={`wrap hero-grid${p.hero.medio || p.hero.informe ? " con-medio" : ""}`}>
          <div className="hero-texto">
            <p className="kicker">{p.hero.kicker}</p>
            {/* «e-commerce» no se parte en el guion. */}
            <h1>{p.hero.titulo.split(/(e-commerce)/).map((t, i) => (t === "e-commerce" ? <span key={i} style={{ whiteSpace: "nowrap" }}>{t}</span> : t))}</h1>
            <Rt className="hero-sub" html={p.hero.subtitulo} />
            {p.hero.puntos && (
              <ul className="chips">
                {p.hero.puntos.map((pt) => {
                  const html = chipConLogo(pt);
                  return <li key={pt} className={html === pt ? "rt" : "rt con-logo"} dangerouslySetInnerHTML={{ __html: html }} />;
                })}
              </ul>
            )}
            <div className="btns" id="pp-cta">
              <a className="btn btn-p" href={AGENDAR[p.lang]} target="_blank" rel="noopener">{t.agendar}</a>
              {p.hero.demo
                ? <BotonDemo producto={p.hero.demo} lang={p.lang} />
                : p.hero.transicion
                ? <a className="btn btn-g" href={p.hero.transicion.href}>{p.hero.transicion.texto}</a>
                : <a className="btn btn-g" href="#contact">{t.cotizar}</a>}
            </div>
            <Logos claves={heroLogos} alto={28} className="orgs-hero" />
          </div>
          {p.hero.medio && <VerMedio m={p.hero.medio} />}
          {p.hero.informe && <InformeHero i={p.hero.informe} />}
        </div>
      </section>

      {p.bloques.map((b, i) => {
        const tono = ritmo[i];
        const clases = ["banda", tono.claro ? "claro" : "", tono.clase, tono.pegada ? "pegada" : ""].filter(Boolean).join(" ");
        return (
          <section key={i} id={b.id} className={clases}>
            <div className="wrap">
              <Contenido b={b} lang={p.lang} />
            </div>
          </section>
        );
      })}

      <section id="contact" className="cierre">
        <div className="wrap cierre-grid">
          <div>
            <p className="kicker">{p.cierre.kicker}</p>
            <h2 className="h2">{p.cierre.titulo}</h2>
            <p className="lead">{p.cierre.texto}</p>
            {p.cierre.confianza && (
              <ul className="confianza">
                {p.cierre.confianza.map((c) => (
                  <li key={c.title}>
                    <span className="ic" aria-hidden="true" />
                    <div><b>{c.title}</b><span>{c.desc}</span></div>
                  </li>
                ))}
              </ul>
            )}
            <div className="btns">
              <a className="btn btn-p" href={AGENDAR[p.lang]} target="_blank" rel="noopener">{t.agendar}</a>
            </div>
          </div>
          <div className="formulario">
            <h3>{t.cotizar}</h3>
            <HubSpotForm />
          </div>
        </div>
      </section>

      <BarraAgendar href={AGENDAR[p.lang]} texto={t.agendar} />
      <Animar />
    </div>
  );
}
