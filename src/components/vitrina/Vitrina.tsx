import type { CSSProperties, ReactNode } from "react";
import type { Bloque, Imagen, Pagina } from "@/content/paginas/types";
import type { Etapa, Icono, Plataforma, Seccion, Tesela, Vitrina as V } from "@/content/vitrina/types";
import { AGENDAR } from "@/lib/agendar";
import { PRODUCTOS, RUTA, botonDemo, demoCompleto, demoWeb, type Producto } from "@/content/ecosistema";
import { COMPARACION, FILAS } from "@/content/vitrina/comparacion";
import { buildFaqJsonLd } from "@/lib/seo/metadata";
import HubSpotForm from "@/components/HubSpotForm";
import { servicioJsonLd } from "@/components/producto/pagina-seo";
import { POK_SVG, conLogos } from "@/components/producto/logos";
import { Ico } from "./iconos";
import Movimiento from "./Movimiento";
import "./vitrina.css";

// Versión oscura de la página del ecosistema y de las tres de producto (cuarta vuelta, David, 14-dic-2026):
// negro de verdad, subnavegación fija con «Agendar reunión», portada con video y botón de pausa, el demo que se revela en
// un portátil genérico al bajar, mosaico con las cifras del alcance, selector «¿Qué necesita tu institución?», el
// recorrido de Valeria fijo en pantalla, galería de pantallas y comparación de los productos.
// Los textos aprobados siguen en src/content/paginas/*.ts y lo nuevo en src/content/vitrina/*.ts.
// Nada de Apple: letra Inter, marcos dibujados en CSS, fotos y videos propios generados con IA (personas ficticias).
// Todo vive bajo .vt (vitrina.css). Movimiento.tsx hace el movimiento y respeta «reducir movimiento».

type Lang = "es" | "en";
// Orden del recorrido (David, 17-dic-2026), igual que la barra de los demos: el agente, la tienda, el LMS con el seguimiento y Vasari al final.
const ORDEN: Producto[] = ["tiziano", "durero", "forli", "vasari"];

const T = {
  es: {
    agendar: "Agendar reunión de 30 minutos", agendarCorto: "Agendar reunión", pausar: "Pausar el video", reproducir: "Reproducir el video", otraVez: "Ver el video otra vez", secciones: "secciones de la página",
    anterior: "Pantalla anterior", siguiente: "Pantalla siguiente",
    aqui: "Estás viendo este producto", fuente: "Fuente", cotizar: "Solicitar cotización a la medida", fotos: "Fotos ilustrativas con personas ficticias.",
    hoy: "Hoy", ecosistema: "Ecosistema merahki.ai",
    probarGuiado: "Probar el demo guiado", ejemplo: "Datos de ejemplo", probar: "Probar el demo aquí", demoCompleto: "Ver el demo completo", marco: (n: string) => `Demo interactivo de ${n}, con datos de ejemplo`,
  },
  en: {
    agendar: "Book a 30-minute meeting", agendarCorto: "Book a meeting", pausar: "Pause the video", reproducir: "Play the video", otraVez: "Watch the video again", secciones: "page sections",
    anterior: "Previous screen", siguiente: "Next screen",
    aqui: "You are viewing this product", fuente: "Source", cotizar: "Request a custom quote", fotos: "Illustrative photos of fictional people.",
    hoy: "Today", ecosistema: "merahki.ai ecosystem",
    probarGuiado: "Try the guided demo", ejemplo: "Sample data", probar: "Try the demo here", demoCompleto: "See the full demo (in Spanish)", marco: (n: string) => `Interactive ${n} demo with sample data`,
  },
};

/** Entrada de los tokens (.mp-entrada): párrafo gris con las frases clave en blanco. Envuelve la primera aparición de cada frase en <strong>. */
function marcar(html: string, frases: string[]): string {
  return frases.reduce((h, f) => (h.includes(f) && !h.includes(`<strong>${f}`) ? h.replace(f, `<strong>${f}</strong>`) : h), html);
}

/** Texto con HTML simple del archivo de contenido (<strong>, <a>, <em>). */
function Rt({ html, className, as: Tag = "p", rv }: { html: string; className?: string; as?: "p" | "span" | "li" | "div"; rv?: boolean }) {
  return <Tag className={className ? `rt ${className}` : "rt"} data-rv={rv ? "" : undefined} dangerouslySetInnerHTML={{ __html: conLogos(html) }} />;
}

function Cabeza({ kicker, titulo, texto, centro }: { kicker?: string; titulo?: string; texto?: string; centro?: boolean }) {
  if (!kicker && !titulo && !texto) return null;
  return (
    <div className={centro ? "vt-cabeza centro" : "vt-cabeza"}>
      {kicker && <p className="vt-kicker" data-rv="">{kicker}</p>}
      {titulo && <h2 className="vt-h2" data-rv="">{titulo}</h2>}
      {texto && <Rt className="vt-lead" html={texto} rv />}
    </div>
  );
}

function Img({ i, className, lazy = true, sizes }: { i: Imagen & { movil?: string; enfoque?: string }; className?: string; lazy?: boolean; sizes?: string }) {
  const srcSet = i.movil ? `${i.movil} 960w, ${i.src} 1920w` : undefined;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={i.src}
      srcSet={srcSet}
      sizes={srcSet ? sizes ?? "(max-width: 767px) 100vw, 50vw" : undefined}
      alt={i.alt}
      loading={lazy ? "lazy" : undefined}
      decoding="async"
      style={i.enfoque ? { objectPosition: i.enfoque } : undefined}
    />
  );
}

/** Portátil genérico dibujado en CSS: tapa con bisel y cámara, pantalla 16:10 y base. Sin marca. */
function Portatil({ img, lazy = true }: { img: Imagen; lazy?: boolean }) {
  return (
    <div className="vt-portatil">
      <div className="vt-tapa">
        <span className="vt-camara" aria-hidden="true" />
        <div className="vt-pantalla"><Img i={img} lazy={lazy} /></div>
      </div>
      <div className="vt-base" aria-hidden="true"><span /></div>
    </div>
  );
}

/** Celular genérico: bisel redondeado, sin muesca ni botones de ninguna marca. */
function Celular({ img, lazy = true }: { img: Imagen; lazy?: boolean }) {
  return (
    <div className="vt-celular">
      <div className="vt-cel-pantalla"><Img i={img} lazy={lazy} /></div>
    </div>
  );
}

function BotonDemo({ producto, lang, clase = "vt-btn vt-btn-2" }: { producto: Producto; lang: Lang; clase?: string }) {
  const b = botonDemo(producto, lang);
  return <a className={clase} href={b.href} target="_blank" rel="noopener" data-demo={producto}>{b.texto}</a>;
}

/* ── Bloques del archivo de contenido, en oscuro ─────────────────────────────────────────────────────────── */

function Declaracion({ b }: { b: Extract<Bloque, { t: "problema" }> }) {
  return (
    <>
      <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} />
      <ol className="vt-dec">
        {b.items.map((it, i) => (
          <li key={it.titulo} data-rv="">
            <span className="vt-dec-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <p className="vt-dec-t">{it.titulo}</p>
            <Rt className="vt-dec-x" html={it.texto} />
          </li>
        ))}
      </ol>
      {b.remate && <Rt className="vt-remate" html={b.remate} rv />}
    </>
  );
}

function AntesDespues({ b, lang }: { b: Extract<Bloque, { t: "tabla" }>; lang: Lang }) {
  const [hoy, con] = b.cabecera;
  return (
    <>
      <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} />
      <div className="vt-ad" role="table" aria-label={b.titulo}>
        <div className="vt-ad-fila vt-ad-cab" role="row">
          <span role="columnheader">{hoy ?? T[lang].hoy}</span>
          <span aria-hidden="true" />
          <span role="columnheader">{con}</span>
        </div>
        {b.filas.map((f) => (
          <div key={f[0]} className="vt-ad-fila" role="row" data-rv="">
            <Rt as="span" className="vt-ad-antes" html={f[0]} />
            <span className="vt-ad-flecha" aria-hidden="true">→</span>
            <Rt as="span" className="vt-ad-despues" html={f[1]} />
          </div>
        ))}
      </div>
      {b.nota && <Rt className="vt-pie" html={b.nota} />}
    </>
  );
}

function Funciones({ b, iconos = [] }: { b: Extract<Bloque, { t: "funciones" }>; iconos?: Icono[] }) {
  return (
    <>
      <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} />
      <ul className={`vt-func c${Math.min(4, b.columnas ?? 4)}`}>
        {b.items.map((it, i) => (
          <li key={it.titulo} className="vt-tarjeta" data-rv="">
            {iconos[i] && <span className="vt-func-ico"><Ico n={iconos[i]} /></span>}
            {it.etiqueta && <span className="vt-etiqueta">{it.etiqueta}</span>}
            <h3>{it.titulo}</h3>
            <Rt className="vt-tx" html={it.texto} />
            {it.puntos && (
              <ul className="vt-puntos">
                {it.puntos.map((pt) => <Rt key={pt} as="li" html={pt} />)}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

function Nota({ b }: { b: Extract<Bloque, { t: "nota" }> }) {
  return (
    <div className="vt-nota" data-rv="">
      {b.titulo && <h3>{b.titulo}</h3>}
      <Rt html={b.html} />
    </div>
  );
}

function Ruta({ b, lang }: { b: Extract<Bloque, { t: "ruta" }>; lang: Lang }) {
  const completa = !b.activos?.length;
  return (
    <>
      <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} />
      <ol className={completa ? "vt-ruta completa" : "vt-ruta"}>
        {RUTA[lang].map((paso, i) => {
          const on = completa || b.activos!.includes(i + 1);
          return (
            <li key={paso.titulo} className={on ? "on" : undefined} data-rv="">
              <span className="vt-ruta-n" aria-hidden="true">{i + 1}</span>
              <h3>{paso.titulo}</h3>
              <p className="vt-tx">{paso.texto}</p>
              <p className="vt-ruta-piezas">
                {paso.piezas.map((z) => (
                  <a key={z.nombre} href={z.href}>
                    {z.nombre === "POK" ? <span className="vt-pok" role="img" aria-label="POK" dangerouslySetInnerHTML={{ __html: POK_SVG }} /> : z.nombre}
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

function Pasos({ b }: { b: Extract<Bloque, { t: "pasos" }> }) {
  return (
    <div data-escena="" className="vt-pasos-escena">
      <Cabeza kicker={b.kicker} titulo={b.titulo} texto={b.texto} />
      <div className="vt-linea" aria-hidden="true"><i /></div>
      <ol className={b.items.length === 4 ? "vt-pasos c4" : "vt-pasos"}>
        {b.items.map((it, i) => (
          <li key={it.titulo} data-rv="">
            <p className="vt-pasos-n">{it.nivel ?? it.numero ?? String(i + 1)}</p>
            <h3>{it.titulo}</h3>
            <Rt className="vt-tx" html={it.texto} />
          </li>
        ))}
      </ol>
    </div>
  );
}

function Cifras({ b, lang }: { b: Extract<Bloque, { t: "cifras" }>; lang: Lang }) {
  return (
    <>
      <Cabeza kicker={b.kicker} titulo={b.titulo} />
      <ul className="vt-cifras">
        {b.items.map((it, i) => (
          <li key={it.etiqueta} data-rv="">
            {/* Un solo degradado por sección: la primera cifra. */}
            <p className={i === 0 ? "vt-grande vt-grad" : "vt-grande"}><span aria-hidden="true" data-contar="">{it.valor}</span><span className="sr-only">{it.valor}</span></p>
            <p className="vt-tx">{it.etiqueta}</p>
            <p className="vt-fuente">
              {T[lang].fuente}: {it.href ? <a href={it.href} target={/^https?:/.test(it.href) ? "_blank" : undefined} rel="noopener">{it.fuente}</a> : it.fuente}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

function Preguntas({ b }: { b: Extract<Bloque, { t: "preguntas" }> }) {
  return (
    <div className="vt-faq-grid">
      <Cabeza kicker={b.kicker} titulo={b.titulo} />
      <div className="vt-faq">
        {b.items.map((it) => (
          <details key={it.q} data-rv="">
            <summary><span>{it.q}</span><i aria-hidden="true" /></summary>
            <p>{it.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

/* ── Secciones nuevas de la versión oscura ───────────────────────────────────────────────────────────────── */

function Revelar({ s, fila, lang }: { s: Extract<Seccion, { t: "revelar" }>; fila?: Extract<Bloque, { t: "fila" }>; lang: Lang }) {
  return (
    <>
      <div className="vt-wrap">
        <Cabeza kicker={fila?.kicker} titulo={fila?.titulo} texto={fila?.texto} />
      </div>
      <div className="vt-escena" data-escena="">
        <div className="vt-escena-fija">
          <div className={s.celular ? "vt-dispositivos con-celular" : "vt-dispositivos"}>
            <Portatil img={s.pantalla} />
            {s.celular && <Celular img={s.celular} />}
          </div>
        </div>
      </div>
      <div className="vt-wrap">
        <div className="vt-revelar-pie">
          {fila?.puntos && (
            <ul className="vt-revelar-puntos">
              {fila.puntos.map((pt) => <Rt key={pt} as="li" html={pt} rv />)}
            </ul>
          )}
          <div className="vt-revelar-cta" data-rv="">
            {fila?.demo && <BotonDemo producto={fila.demo} lang={lang} />}
            {s.pie && <p className="vt-pie">{s.pie}</p>}
          </div>
        </div>
      </div>
    </>
  );
}

/**
 * Demo sencillo (sexta vuelta): la captura hace de póster en un portátil y, en pantallas chicas, en un celular. El botón es
 * un enlace al demo en ?modo=web: sin JavaScript abre otra pestaña, y con JavaScript Movimiento.tsx carga ahí mismo el
 * iframe, a su tamaño de diseño (1024 × 640 o 375 × 667) y escalado al marco. Nada se descarga hasta el clic.
 */
function Probar({ s, producto, propia, lang }: { s: Extract<Seccion, { t: "probar" }>; producto?: Producto; propia?: Plataforma; lang: Lang }) {
  const web = propia ? propia.url : producto ? demoWeb(producto, lang) : null;
  const completo = propia ? propia.url : producto ? demoCompleto(producto) : null;
  if (!web || !completo) return null;
  // Con plataforma propia los rótulos salen de la vitrina de la página, no de los del demo.
  const t = propia ? { probar: propia.probar, demoCompleto: propia.abrir } : T[lang];
  const titulo = propia ? propia.marco : T[lang].marco(PRODUCTOS[lang][producto!].nombre);
  const boton = <a className="vt-btn vt-btn-1 vt-probar-btn" href={web} target="_blank" rel="noopener" data-probar-btn="">{t.probar}</a>;
  return (
    <>
      <Cabeza kicker={s.kicker} titulo={s.titulo} texto={s.texto} />
      {s.pasos && (
        <ol className={`vt-probar-pasos n${s.pasos.length}`}>
          {s.pasos.map((x, i) => (
            <li key={x.titulo} data-rv="">
              <span className="vt-probar-n" aria-hidden="true">{i + 1}</span>
              <p className="vt-tx">
                <b>{x.titulo}.</b>{" "}
                {x.textoMovil ? <><span className="solo-pc">{x.texto}</span><span className="solo-cel">{x.textoMovil}</span></> : x.texto}
              </p>
            </li>
          ))}
        </ol>
      )}
      <div className="vt-probar" data-probar={web} data-producto={producto ?? "mantegna"} data-titulo={titulo} data-rv="">
        <div className="vt-probar-pc">
          <div className="vt-portatil">
            <div className="vt-tapa">
              <span className="vt-camara" aria-hidden="true" />
              <div className="vt-pantalla vt-probar-marco" data-base="1024x640"><Img i={s.pantalla} />{boton}</div>
            </div>
            <div className="vt-base" aria-hidden="true"><span /></div>
          </div>
        </div>
        <div className="vt-probar-cel">
          <div className="vt-celular">
            <div className="vt-cel-pantalla vt-probar-marco" data-base="375x667"><Img i={s.celular} />{boton}</div>
          </div>
        </div>
      </div>
      <div className="vt-probar-pie" data-rv="">
        <a className="vt-btn vt-btn-1" href={AGENDAR[lang]} target="_blank" rel="noopener">{T[lang].agendar}</a>
        <a className="vt-enlace" href={completo} target="_blank" rel="noopener">{t.demoCompleto} <span aria-hidden="true">›</span></a>
        {s.pie && <p className="vt-pie">{s.pie}</p>}
      </div>
    </>
  );
}

function Mosaico({ s, lang }: { s: Extract<Seccion, { t: "mosaico" }>; lang: Lang }) {
  const hayFotos = s.items.some((it) => it.t === "foto");
  const primera = s.items.findIndex((it) => it.t === "cifra"); // la única cifra con degradado
  const tesela = (it: Tesela, i: number): ReactNode => {
    switch (it.t) {
      case "cifra":
        return (
          <li key={i} className="vt-tesela vt-t-cifra" data-rv="">
            <Ico n={it.icono} />
            <p className={i === primera ? "vt-grande vt-grad" : "vt-grande"}><span aria-hidden="true" data-contar="">{it.valor}</span><span className="sr-only">{it.valor}</span></p>
            <p className="vt-tx">{it.texto}</p>
          </li>
        );
      case "texto":
        return (
          <li key={i} className="vt-tesela vt-t-texto" data-rv="">
            <Ico n={it.icono} />
            <h3>{it.titulo}</h3>
            <p className="vt-tx">{it.texto}</p>
          </li>
        );
      case "foto":
        return (
          <li key={i} className={it.grande ? "vt-tesela vt-t-foto grande" : "vt-tesela vt-t-foto"} data-rv="">
            <Img i={it.img} sizes="(max-width: 767px) 100vw, 50vw" />
            <div className="vt-t-foto-txt">
              <h3>{it.titulo}</h3>
              {it.texto && <p>{it.texto}</p>}
            </div>
          </li>
        );
    }
  };
  return (
    <>
      <Cabeza kicker={s.kicker} titulo={s.titulo} texto={s.texto} />
      <ul className="vt-mosaico">{s.items.map(tesela)}</ul>
      {(s.pie || hayFotos) && <p className="vt-pie">{[s.pie, hayFotos ? T[lang].fotos : ""].filter(Boolean).join(" ")}</p>}
    </>
  );
}

function Selector({ s, lang }: { s: Extract<Seccion, { t: "selector" }>; lang: Lang }) {
  const id = s.id ?? "selector";
  return (
    <>
      <Cabeza kicker={s.kicker} titulo={s.titulo} texto={s.texto} centro />
      <div className="vt-selector" data-selector="">
        <div className="vt-seg" role="tablist" aria-label={s.kicker} data-rv="">
          {s.opciones.map((o, i) => (
            <button key={o.etiqueta} type="button" role="tab" id={`${id}-tab-${i}`} aria-controls={`${id}-panel-${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>
              {o.etiqueta}
            </button>
          ))}
        </div>
        {s.opciones.map((o, i) => {
          const f = PRODUCTOS[lang][o.producto];
          return (
            <div key={o.etiqueta} className={i === 0 ? "vt-sel-panel on" : "vt-sel-panel"} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} tabIndex={0}>
              <div className="vt-sel-txt">
                <p className="vt-sel-prod"><span className="vt-punto" aria-hidden="true" />{f.nombre} · {f.que}</p>
                <h3>{o.titulo}</h3>
                <Rt className="vt-tx" html={o.texto} />
                <ul className="vt-sel-cambios">
                  {o.cambios.map((c) => (
                    <li key={c.antes}>
                      <span className="vt-sel-antes">{c.antes}</span>
                      <span className="vt-sel-despues">{c.despues}</span>
                    </li>
                  ))}
                </ul>
                <p className="vt-sel-enlaces">
                  <a className="vt-enlace" href={f.href}>{f.enlace} <span aria-hidden="true">›</span></a>
                  {demoCompleto(o.producto) && <a className="vt-enlace" href={demoCompleto(o.producto)!} target="_blank" rel="noopener">{T[lang].demoCompleto} <span aria-hidden="true">›</span></a>}
                </p>
              </div>
              <div className="vt-sel-medio"><Portatil img={o.pantalla} /></div>
            </div>
          );
        })}
        {s.pie && <p className="vt-pie">{s.pie}</p>}
      </div>
    </>
  );
}

function MedioEtapa({ m }: { m: Etapa["medio"] }) {
  if (m.foto) return <div className="vt-hist-foto"><Img i={m} sizes="(max-width: 1023px) 100vw, 55vw" /></div>;
  if (m.celular) return <Celular img={m} />;
  return <div className="vt-hist-pantalla"><Img i={m} /></div>;
}

function Historia({ s }: { s: Extract<Seccion, { t: "historia" }> }) {
  return (
    <>
      <Cabeza kicker={s.kicker} titulo={s.titulo} texto={s.texto} />
      <div className="vt-historia" data-historia="">
        <ol className="vt-hist-pasos">
          {s.etapas.map((e, i) => (
            <li key={e.titulo} className={i === 0 ? "vt-hist-paso on" : "vt-hist-paso"}>
              <p className="vt-hist-n"><span>{i + 1}</span>{e.paso}</p>
              <h3>{e.titulo}</h3>
              <Rt className="vt-tx" html={e.texto} />
              {e.piezas.length > 0 && (
                <p className="vt-hist-piezas">
                  {e.piezas.map((z) => (
                    <a key={z.nombre} href={z.href}>
                      {z.nombre === "POK" ? <span className="vt-pok" role="img" aria-label="POK" dangerouslySetInnerHTML={{ __html: POK_SVG }} /> : z.nombre}
                    </a>
                  ))}
                </p>
              )}
              <div className="vt-hist-movil"><MedioEtapa m={e.medio} /></div>
            </li>
          ))}
        </ol>
        <div className="vt-hist-marco" aria-hidden="true">
          <div className="vt-hist-capas">
            {s.etapas.map((e, i) => (
              <div key={e.titulo} className={i === 0 ? "vt-hist-capa on" : "vt-hist-capa"}><MedioEtapa m={e.medio} /></div>
            ))}
          </div>
          <ol className="vt-hist-puntos">{s.etapas.map((e, i) => <li key={e.titulo} className={i === 0 ? "on" : undefined} />)}</ol>
        </div>
      </div>
      <p className="vt-pie">{s.pie}</p>
    </>
  );
}

function Galeria({ s, lang }: { s: Extract<Seccion, { t: "galeria" }>; lang: Lang }) {
  return (
    <>
      <div className="vt-wrap"><Cabeza kicker={s.kicker} titulo={s.titulo} texto={s.texto} /></div>
      <div className="vt-galeria" data-galeria="">
        <ul className="vt-gal-pista" tabIndex={0} aria-label={s.titulo}>
          {s.items.map((it) => (
            <li key={it.img.src} className={it.img.celular ? "vt-gal-item cel" : "vt-gal-item"}>
              <figure>
                <div className="vt-gal-marco"><Img i={it.img} /></div>
                <figcaption><b>{it.titulo}.</b> {it.texto}</figcaption>
                {it.enlace && <a className="vt-enlace" href={it.enlace.href} {...(/^https?:/.test(it.enlace.href) ? { target: "_blank", rel: "noopener" } : {})}>{it.enlace.texto} <span aria-hidden="true">›</span></a>}
              </figure>
            </li>
          ))}
        </ul>
        <div className="vt-wrap vt-gal-pie">
          <p className="vt-pie">{s.pie ?? ""}</p>
          <div className="vt-gal-ctrl">
            <button type="button" data-gal="-1" aria-label={T[lang].anterior}><span aria-hidden="true">‹</span></button>
            <button type="button" data-gal="1" aria-label={T[lang].siguiente}><span aria-hidden="true">›</span></button>
          </div>
        </div>
      </div>
    </>
  );
}

function Comparacion({ s, lang }: { s: Extract<Seccion, { t: "comparacion" }>; lang: Lang }) {
  return (
    <>
      <Cabeza kicker={s.kicker} titulo={s.titulo} texto={s.texto} centro />
      <div className="vt-comp" tabIndex={0} aria-label={s.titulo}>
        {ORDEN.map((k) => {
          const f = PRODUCTOS[lang][k];
          const c = COMPARACION[lang][k];
          const actual = s.actual === k;
          return (
            <article key={k} className={actual ? "vt-comp-col actual" : "vt-comp-col"} data-rv="">
              <div className="vt-comp-img"><Img i={c.pantalla} /></div>
              <p className="vt-comp-que">{f.que}</p>
              <h3>{f.nombre}</h3>
              <dl>
                {FILAS[lang].map((fila) => (
                  <div key={fila.clave}>
                    <dt>{fila.etiqueta}</dt>
                    <dd className={fila.clave === "produccion" ? "vt-comp-dato" : undefined}>{fila.clave === "hace" ? f.texto : c[fila.clave]}</dd>
                  </div>
                ))}
              </dl>
              <div className="vt-comp-pie">
                {actual ? <p className="vt-comp-aqui">{T[lang].aqui}</p> : <a className="vt-enlace" href={f.href}>{f.enlace} <span aria-hidden="true">›</span></a>}
                {demoCompleto(k) && <a className="vt-enlace" href={demoCompleto(k)!} target="_blank" rel="noopener">{T[lang].demoCompleto} <span aria-hidden="true">›</span></a>}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

/* ── Página ──────────────────────────────────────────────────────────────────────────────────────────────── */

/** Busca el bloque n de un tipo en el archivo de contenido. */
function bloque<K extends Bloque["t"]>(p: Pagina, tipo: K, n = 0): Extract<Bloque, { t: K }> | undefined {
  return p.bloques.filter((b) => b.t === tipo)[n] as Extract<Bloque, { t: K }> | undefined;
}

function Contenido({ s, p, lang, producto, propia }: { s: Seccion; p: Pagina; lang: Lang; producto?: Producto; propia?: Plataforma }): ReactNode {
  switch (s.t) {
    case "bloque": {
      const b = bloque(p, s.tipo, s.n);
      if (!b) return null;
      switch (b.t) {
        case "problema": return <Declaracion b={b} />;
        case "tabla": return <AntesDespues b={b} lang={lang} />;
        case "funciones": return <Funciones b={b} iconos={s.iconos} />;
        case "nota": return <Nota b={b} />;
        case "ruta": return <Ruta b={b} lang={lang} />;
        case "pasos": return <Pasos b={b} />;
        case "cifras": return <Cifras b={b} lang={lang} />;
        case "preguntas": return <Preguntas b={b} />;
        default: return null;
      }
    }
    case "revelar": return <Revelar s={s} fila={bloque(p, "fila", s.n)} lang={lang} />;
    case "mosaico": return <Mosaico s={s} lang={lang} />;
    case "selector": return <Selector s={s} lang={lang} />;
    case "historia": return <Historia s={s} />;
    case "galeria": return <Galeria s={s} lang={lang} />;
    case "comparacion": return <Comparacion s={s} lang={lang} />;
    case "probar": return <Probar s={s} producto={producto} propia={propia} lang={lang} />;
  }
}

/** id de la sección: el de la vitrina, o el del bloque del archivo de contenido. */
function idDe(s: Seccion, p: Pagina): string | undefined {
  if (s.id) return s.id;
  if (s.t === "bloque") return bloque(p, s.tipo, s.n)?.id;
  if (s.t === "revelar") return bloque(p, "fila", s.n)?.id;
  return undefined;
}

/** Secciones que van a todo lo ancho (la escena y la galería manejan su propio contenedor). */
const ANCHO: Seccion["t"][] = ["revelar", "galeria"];

export default function Vitrina({ p: original, v: base }: { p: Pagina; v: V }) {
  // Las frases de «resaltar» van en blanco en las entradas (portada y cabezas de sección). Las notas no se tocan.
  const r = base.resaltar ?? [];
  const p: Pagina = {
    ...original,
    hero: { ...original.hero, subtitulo: marcar(original.hero.subtitulo, r) },
    bloques: original.bloques.map((b) => (b.t !== "nota" && "texto" in b && typeof b.texto === "string" ? { ...b, texto: marcar(b.texto, r) } : b)) as Bloque[],
  };
  // Sin demo en línea (DEMO_URL en null) no se pinta el demo sencillo, y «El demo» de la subnavegación lleva al portátil (#demo).
  const enLinea = base.plataforma ? !!base.plataforma.url : !!(base.producto && demoWeb(base.producto, original.lang));
  const probar = base.orden.find((s) => s.t === "probar")?.id;
  const v: V = {
    ...base,
    subnav: base.plataforma && !enLinea ? base.subnav.filter((l) => l.href !== `#${probar}`) : base.subnav.map((l) => (!enLinea && probar && l.href === `#${probar}` ? { ...l, href: "#demo" } : l)),
    orden: base.orden
      .filter((s) => s.t !== "probar" || enLinea)

      .map((s) => ("texto" in s && typeof s.texto === "string" ? { ...s, texto: marcar(s.texto, r) } : s)) as Seccion[],
  };
  const lang = p.lang;
  const t = T[lang];
  const faq = original.bloques.flatMap((b) => (b.t === "preguntas" ? b.items : []));
  const servicio = servicioJsonLd(original);
  const pantalla = v.portada.pantalla;
  // Con demo guiado en la página, el segundo botón de la portada baja a él. Sin demo en línea, sigue el botón del archivo de contenido.
  const segundo = probar && base.producto && enLinea
    ? <a className="vt-btn vt-btn-2" href={`#${probar}`}>{t.probarGuiado}</a>
    : p.hero.demo
    ? <BotonDemo producto={p.hero.demo} lang={lang} />
    : p.hero.transicion
    ? <a className="vt-btn vt-btn-2" href={p.hero.transicion.href}>{p.hero.transicion.texto}</a>
    : null;
  // Las notas se pegan a la sección anterior: comparten fondo y van sin el espacio de arriba.
  let alterno = false;
  const fondos = v.orden.map((s) => {
    const nota = s.t === "bloque" && s.tipo === "nota";
    if (!nota) alterno = !alterno;
    return { alt: !alterno, pegada: nota };
  });

  return (
    <div lang={lang} className="vt mp" data-tema="oscuro" id="vt-inicio">
      {faq.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faq.map((f) => ({ question: f.q, answer: f.a })))) }} />
      )}
      {servicio && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicio) }} />}

      <nav className="vt-subnav" aria-label={`${v.nombre}: ${t.secciones}`} data-subnav="">
        <div className="vt-wrap vt-subnav-in">
          <a className="vt-subnav-nombre" href="#vt-inicio">{v.nombre}</a>
          <ul className="vt-subnav-links">
            {v.subnav.map((l) => <li key={l.href}><a href={l.href}>{l.texto}</a></li>)}
          </ul>
          <a className="vt-pildora" href={AGENDAR[lang]} target="_blank" rel="noopener" aria-label={t.agendar}>{t.agendarCorto}</a>
        </div>
      </nav>

      {v.portada.reproductor ? (
        <section className="vt-portada vt-portada-rep" aria-labelledby="vt-h1">
          <div className="vt-wrap vt-rep-grid">
            <div className="vt-rep-cab">
              <p className="vt-nombre"><span className="vt-punto" aria-hidden="true" />{p.hero.kicker}</p>
              <h1 id="vt-h1">{p.hero.titulo}</h1>
            </div>
            <div className="vt-rep-medio" data-rep={v.portada.reproductor.completo} data-producto={v.producto ?? "mantegna"}>
              <video className="vt-rep-video" muted loop playsInline preload="none" poster={v.portada.reproductor.poster} aria-label={v.portada.reproductor.descripcion} data-portada="">
                <source src={v.portada.video} type="video/mp4" />
              </video>
              {v.portada.reproductor.completo && (
                <button type="button" className="vt-rep-sonido" data-rep-btn="">
                  <span className="vt-rep-ico" aria-hidden="true" />{v.portada.reproductor.boton}
                </button>
              )}
              <button type="button" className="vt-pausa" data-pausa="" data-estado="pausa" aria-label={t.reproducir} hidden
                data-txt-pausar={t.pausar} data-txt-reproducir={t.reproducir}>
                <span className="vt-pausa-ico" aria-hidden="true" />
              </button>
              {/* Aparece al terminar el video con sonido (Movimiento.tsx). */}
              <div className="vt-rep-fin" data-rep-fin="" hidden>
                <a className="vt-btn vt-btn-1" href={AGENDAR[lang]} target="_blank" rel="noopener">{t.agendar}</a>
                <button type="button" className="vt-btn vt-btn-2" data-rep-otra="">{t.otraVez}</button>
              </div>
            </div>
            <div className="vt-rep-resto">
              <Rt className="vt-sub" html={p.hero.subtitulo} />
              <div className="vt-btns" id="pp-cta">
                <a className="vt-btn vt-btn-1" href={AGENDAR[lang]} target="_blank" rel="noopener">{t.agendar}</a>
                {segundo}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className={pantalla ? "vt-portada con-pantalla" : "vt-portada"} aria-labelledby="vt-h1">
          <div className={v.portada.corrimiento ? "vt-portada-medio vt-corrida" : "vt-portada-medio"} style={{ "--enfoque": v.portada.enfoque ?? "50% 50%", ...(v.portada.corrimiento ? { "--corrimiento": v.portada.corrimiento } : {}) } as CSSProperties}>
            <picture>
              <source media="(max-width: 767px)" srcSet={v.portada.fotoMovil} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="vt-poster" src={v.portada.foto} alt={v.portada.alt} fetchPriority="high" />
            </picture>
            <video className="vt-video" muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} data-portada="">
              <source src={v.portada.video} type="video/mp4" />
            </video>
            <button type="button" className="vt-pausa" data-pausa="" data-estado="pausa" aria-label={t.reproducir} hidden
              data-txt-pausar={t.pausar} data-txt-reproducir={t.reproducir}>
              <span className="vt-pausa-ico" aria-hidden="true" />
            </button>
          </div>
          <div className="vt-wrap vt-portada-txt">
            <div className="vt-portada-col">
              <p className="vt-nombre"><span className="vt-punto" aria-hidden="true" />{p.hero.kicker}</p>
              {/* Los títulos de más de 135 caracteres pasan de «seccion» (56 px) a «bloque» (48 px) para quedar en cuatro líneas o menos. */}
              <h1 id="vt-h1" className={p.hero.titulo.length > 135 ? "vt-h1-largo" : undefined}>{p.hero.titulo.split(/(e-commerce|micro-credentials)/).map((x, i) => (x === "e-commerce" || x === "micro-credentials" ? <span key={i} className="nw">{x}</span> : x))}</h1>
              <Rt className="vt-sub" html={p.hero.subtitulo} />
              {p.hero.puntos && <ul className="vt-portada-puntos">{p.hero.puntos.map((pt) => <Rt key={pt} as="li" html={pt} />)}</ul>}
              <div className="vt-btns" id="pp-cta">
                <a className="vt-btn vt-btn-1" href={AGENDAR[lang]} target="_blank" rel="noopener">{t.agendar}</a>
                {segundo}
              </div>
            </div>
            {pantalla && (
              <figure className={pantalla.celular ? "vt-portada-pantalla cel" : "vt-portada-pantalla"}>
                {pantalla.celular ? <Celular img={pantalla} /> : <div className="vt-hist-pantalla"><Img i={pantalla} /></div>}
                <figcaption className="vt-pie">{t.ejemplo}</figcaption>
              </figure>
            )}
          </div>
        </section>
      )}

      {v.orden.map((s, i) => {
        const f = fondos[i];
        const clases = ["vt-sec", `vt-s-${s.t === "bloque" ? s.tipo : s.t}`, f.alt ? "alt" : "", f.pegada ? "pegada" : ""].filter(Boolean).join(" ");
        const ancho = ANCHO.includes(s.t);
        return (
          <section key={i} id={idDe(s, p)} className={clases}>
            {ancho ? <Contenido s={s} p={p} lang={lang} producto={v.producto} propia={v.plataforma} /> : <div className="vt-wrap"><Contenido s={s} p={p} lang={lang} producto={v.producto} propia={v.plataforma} /></div>}
          </section>
        );
      })}

      <section id="contact" className="vt-sec vt-cierre">
        <div className={v.soloReunion ? "vt-wrap vt-cierre-grid solo" : "vt-wrap vt-cierre-grid"}>
          <div>
            <p className="vt-kicker" data-rv="">{p.cierre.kicker}</p>
            <h2 className="vt-h2" data-rv="">{p.cierre.titulo}</h2>
            <p className="vt-lead" data-rv="">{p.cierre.texto}</p>
            {p.cierre.confianza && (
              <ul className="vt-confianza">
                {p.cierre.confianza.map((c) => (
                  <li key={c.title} data-rv=""><b>{c.title}</b><span>{c.desc}</span></li>
                ))}
              </ul>
            )}
            <div className="vt-btns">
              <a className="vt-btn vt-btn-1" href={AGENDAR[lang]} target="_blank" rel="noopener">{t.agendar}</a>
            </div>
          </div>
          {!v.soloReunion && (
            <div className="vt-formulario" data-tema="claro">
              <h3>{t.cotizar}</h3>
              <HubSpotForm />
            </div>
          )}
        </div>
      </section>

      <Movimiento />
    </div>
  );
}
