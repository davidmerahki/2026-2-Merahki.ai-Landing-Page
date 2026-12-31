import type { CSSProperties } from "react";
import type { Lang } from "@/content/paginas/types";
import { AGENDAR } from "@/lib/agendar";
import { CASOS } from "@/content/casos";
import { armarCaso, rutaCaso, NIVELES, ORDEN_NIVEL, SECTORES, SERVICIOS, type CasoSpec } from "@/content/casos/armar";
import { tarjetasCatalogo } from "@/content/casos/catalogo";
import { buildFaqJsonLd } from "@/lib/seo/metadata";
import HubSpotForm from "@/components/HubSpotForm";
import Animar from "@/components/producto/Animar";
import BarraAgendar from "@/components/producto/BarraAgendar";
import { Fuente, Logos, Rt } from "@/components/producto/ProductPage";
import { chipConLogo, detectar } from "@/components/producto/logos";
import { casoJsonLd, migasCaso } from "./caso-seo";
import "@/components/producto/product-page.css";
import "./caso.css";

// Página de un caso de cliente (30-dic-2026, playbook de casos). Reemplaza a ProductPage en los casos: los resultados
// suben a la portada con su nivel y su fuente, el relato va a dos tercios y la ficha del cliente lo acompaña al lado.
// El contenido sigue en src/content/casos/<slug>.ts. Usa los estilos de ProductPage (.pp) y suma los de caso.css.

const T = {
  es: {
    agendar: "Agendar reunión de 30 minutos", cotizar: "Solicitar cotización a la medida", verResultados: "Ver los resultados",
    caso: "Caso", migas: "Ruta de la página", publicado: "Publicado el", actualizado: "Actualizado el",
    resultados: "Resultados", nivel: "Nivel", situacion: "La situación", acciones: "Lo que hicimos", servicios: "Servicios de merahki.ai",
    verPrograma: "Ver el programa", programa: "El programa", enCifras: "El programa en cifras", objetivos: "Objetivos de aprendizaje", diseno: "Diseño instruccional",
    reto: "El desafío", medicion: "Cómo se midió", ficha: "Ficha del cliente", quien: "Quién es", sector: "Sector", formo: "A quién formó",
    servicio: "Servicio principal", anios: "Años", fraseDe: "Frase del cliente", recibio: "Lo que recibió el cliente",
    preguntas: "Preguntas", preguntasTitulo: "Estas son las preguntas que más nos hacen sobre este caso",
    catalogo: "Productos y servicios", catalogoTitulo: "Productos y servicios de merahki.ai para un programa como este", ver: "Ver",
    relacionados: "Casos relacionados", relacionadosTitulo: "Otros casos parecidos a este", verCaso: "Ver el caso completo",
  },
  en: {
    agendar: "Book a 30-minute meeting", cotizar: "Request a custom quote", verResultados: "See the results",
    caso: "Case", migas: "Breadcrumb", publicado: "Published on", actualizado: "Updated on",
    resultados: "Results", nivel: "Level", situacion: "The situation", acciones: "What we did", servicios: "merahki.ai services",
    verPrograma: "See the program", programa: "The program", enCifras: "The program in numbers", objetivos: "Learning objectives", diseno: "Instructional design",
    reto: "The challenge", medicion: "How it was measured", ficha: "Client profile", quien: "Who they are", sector: "Sector", formo: "Who they trained",
    servicio: "Main service", anios: "Years", fraseDe: "From the client", recibio: "What the client received",
    preguntas: "Questions", preguntasTitulo: "These are the questions we hear most about this case",
    catalogo: "Products and services", catalogoTitulo: "merahki.ai products and services for a program like this one", ver: "See",
    relacionados: "Related cases", relacionadosTitulo: "Other cases similar to this one", verCaso: "See the full case",
  },
};

const MESES = {
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};
/** «2026-12-06» como «6 de diciembre de 2026» o «December 6, 2026». Sin Intl, para que el HTML sea igual en cualquier servidor. */
export function fechaLarga(iso: string, lang: Lang) {
  const [a, m, d] = iso.split("-").map(Number);
  return lang === "es" ? `${d} de ${MESES.es[m - 1]} de ${a}` : `${MESES.en[m - 1]} ${d}, ${a}`;
}

/** Dos casos relacionados: primero los del mismo sector, después los del mismo servicio principal y, si faltan, los que formaron a la misma audiencia. */
export function relacionados(c: CasoSpec, todos: CasoSpec[] = CASOS): CasoSpec[] {
  const otros = todos.filter((o) => o.slug !== c.slug);
  const audiencia = (o: CasoSpec) => (o.audiencias ?? []).some((a) => (c.audiencias ?? []).includes(a));
  const puntos = (o: CasoSpec) => (o.grupo === c.grupo ? 4 : 0) + (o.servicioPrincipal === c.servicioPrincipal ? 2 : 0) + (audiencia(o) ? 1 : 0);
  return otros.filter((o) => puntos(o) > 0).sort((a, b) => puntos(b) - puntos(a)).slice(0, 2);
}

const anios = (contexto: string) => contexto.split("·")[1]?.trim();

/** Lista corta en burbujas: vehículos, indicadores o lo que se lanzó cada año. */
function Burbujas({ items }: { items: string[] }) {
  return <ul className="burbujas">{items.map((b) => <li key={b}>{b}</li>)}</ul>;
}

export default function CasoPage({ caso: c, lang }: { caso: CasoSpec; lang: Lang }) {
  const x = c[lang];
  const t = T[lang];
  const p = armarCaso(c, lang);
  const migas = migasCaso(c, lang);
  const logo = detectar(c.cliente).slice(0, 1);
  const sp = SERVICIOS[c.servicioPrincipal][lang];
  // Un caso que presenta el programa muestra sus cifras en el orden escrito, y la sección de resultados solo si los midió.
  const dePrograma = c.enfoque === "programa";
  const resultados = dePrograma
    ? x.resultados.items
    : [...x.resultados.items].sort((a, b) => ORDEN_NIVEL.indexOf(b.nivel ?? "alcance") - ORDEN_NIVEL.indexOf(a.nivel ?? "alcance"));
  const catalogo = tarjetasCatalogo(c.catalogo ?? [], lang);
  const otros = relacionados(c);
  const periodo = anios(c.contexto[lang]);
  const ficha: { k: string; v: React.ReactNode }[] = [
    ...(x.quienEs ? [{ k: t.quien, v: x.quienEs }] : []),
    { k: t.sector, v: SECTORES[c.grupo][lang] },
    ...(x.audiencia && !c.sinPreguntaAudiencia ? [{ k: t.formo, v: x.audiencia }] : []),
    { k: t.servicio, v: sp.href ? <a href={sp.href}>{sp.nombre}</a> : sp.nombre },
    ...(periodo ? [{ k: t.anios, v: periodo }] : []),
  ];

  return (
    <div lang={lang} className="pp caso">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(casoJsonLd(c, lang)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(x.preguntas.map((f) => ({ question: f.q, answer: f.a })))) }} />

      <section className="hero caso-portada">
        <div className="wrap">
          <nav className="migas" aria-label={t.migas}>
            <ol>
              {migas.map((m, i) => (
                <li key={m.href}>{i < migas.length - 1 ? <a href={m.href}>{m.name}</a> : <span aria-current="page">{m.name}</span>}</li>
              ))}
            </ol>
          </nav>
          <div className="hero-texto">
            <Logos claves={logo} alto={36} className="caso-logo" />
            <p className="kicker">{t.caso} · {SECTORES[c.grupo][lang]}</p>
            <h1>{x.titulo}</h1>
            <Rt className="hero-sub" html={x.subtitulo} />
            <ul className="chips">
              {x.puntos.map((pt) => {
                const html = chipConLogo(pt);
                return <li key={pt} className={html === pt ? "rt" : "rt con-logo"} dangerouslySetInnerHTML={{ __html: html }} />;
              })}
            </ul>
            <div className="btns" id="pp-cta">
              <a className="btn btn-p" href={AGENDAR[lang]} target="_blank" rel="noopener">{t.agendar}</a>
              <a className="btn btn-g" href={dePrograma ? "#programa" : "#resultados"}>{dePrograma ? t.verPrograma : t.verResultados}</a>
            </div>
            {c.publicado && (
              <p className="caso-fechas">
                {t.publicado} <time dateTime={c.publicado}>{fechaLarga(c.publicado, lang)}</time>
                {c.actualizado && c.actualizado !== c.publicado && (
                  <> · {t.actualizado} <time dateTime={c.actualizado}>{fechaLarga(c.actualizado, lang)}</time></>
                )}
              </p>
            )}
          </div>

          <div id="resultados" className="caso-resultados">
            <h2 className="sr">{dePrograma ? t.enCifras : t.resultados}</h2>
            <ul className={`caso-cifras n${Math.min(4, resultados.length)}`}>
              {resultados.map((r) => (
                <li key={r.etiqueta} className="caso-cifra">
                  <b>{r.valor}</b>
                  <span className="et">{r.etiqueta}</span>
                  {r.nota && <span className="compara">{r.nota}</span>}
                  {r.burbujas && <Burbujas items={r.burbujas} />}
                  {!c.sinFuentes && r.nivel && <span className="nivel"><span className="sr">{t.nivel}: </span>{NIVELES[r.nivel][lang]}</span>}
                  {!c.sinFuentes && <Fuente lang={lang} fuente={r.fuente} />}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="banda claro caso-cuerpo">
        <div className="wrap caso-grid">
          <aside className="caso-ficha" aria-label={t.ficha}>
            <Logos claves={logo} alto={30} className="caso-ficha-logo" />
            <h2>{t.ficha}</h2>
            <dl>
              {ficha.map((f) => (
                <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
              ))}
            </dl>
            <a className="btn btn-p" href={AGENDAR[lang]} target="_blank" rel="noopener">{t.agendar}</a>
          </aside>

          <article className="caso-relato">
            <section id="situacion">
              <p className="kicker">{c.rotulos?.situacion?.[lang] ?? t.situacion}</p>
              <h2 className="h2">{x.situacion.titulo}</h2>
              {x.situacion.texto && <Rt className="lead" html={x.situacion.texto} />}
              {x.situacion.indicadores && (
                <div className="caso-indicadores">
                  <p>{x.situacion.indicadores.titulo}</p>
                  <Burbujas items={x.situacion.indicadores.items} />
                </div>
              )}
              <ul className="caso-obstaculos">
                {x.situacion.obstaculos.map((o) => (
                  <li key={o.titulo}>
                    <h3>{o.titulo}</h3>
                    <Rt className="tx" html={o.texto} />
                    {o.puntos && (
                      <>
                        <p className="reto">{t.reto}</p>
                        <ul className="retos">{o.puntos.map((r) => <li key={r}>{r}</li>)}</ul>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            {x.programa && (
              <section id="programa">
                <p className="kicker">{t.programa}</p>
                <h2 className="h2">{x.programa.titulo}</h2>
                {x.programa.texto && <Rt className="lead" html={x.programa.texto} />}
                <div className="prog-objetivos">
                  <h3>{t.objetivos}</h3>
                  <ul>{x.programa.objetivos.map((o) => <li key={o}>{o}</li>)}</ul>
                </div>
                <h3 className="prog-sub">{x.programa.ruta.titulo}</h3>
                <ol className="caso-linea">
                  {x.programa.ruta.items.map((r, i) => (
                    <li key={r.titulo}>
                      <span className="n" aria-hidden="true">{i + 1}</span>
                      <h4>{r.titulo}{r.extension && <span className="extension">{r.extension}</span>}</h4>
                      <Rt className="tx" html={r.texto} />
                      {r.temas && <Burbujas items={r.temas} />}
                    </li>
                  ))}
                </ol>
                <h3 className="prog-sub">{t.diseno}</h3>
                <ul className="prog-diseno">
                  {x.programa.diseno.map((d) => (
                    <li key={d.titulo}>
                      <h4>{d.titulo}</h4>
                      <Rt className="tx" html={d.texto} />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section id="acciones">
              <p className="kicker">{c.rotulos?.acciones?.[lang] ?? t.acciones}</p>
              <h2 className="h2">{x.acciones.titulo}</h2>
              <ol className="caso-linea">
                {x.acciones.items.map((a, i) => (
                  <li key={a.titulo}>
                    {a.anio ? <span className="n anio">{a.anio}</span> : <span className="n" aria-hidden="true">{i + 1}</span>}
                    <h3>{a.titulo}</h3>
                    <Rt className="tx" html={a.texto} />
                    {a.burbujas && <Burbujas items={a.burbujas} />}
                  </li>
                ))}
              </ol>
            </section>

            <section id="servicios">
              <p className="kicker">{c.rotulos?.servicios?.[lang] ?? t.servicios}</p>
              <h2 className="h2">{x.servicios.titulo}</h2>
              <ul className="caso-servicios">
                {x.servicios.items.map((s) => {
                  const sv = SERVICIOS[s.servicio][lang];
                  return (
                    <li key={s.titulo}>
                      <p className="etq">{s.etiqueta ?? (sv.href ? <a href={sv.href}>{sv.nombre}</a> : sv.nombre)}</p>
                      <h3>{s.titulo}</h3>
                      <Rt className="tx" html={s.texto} />
                    </li>
                  );
                })}
              </ul>
            </section>

            {(!dePrograma || x.medicion) && (
              <section id="medicion">
                <p className="kicker">{t.resultados}</p>
                <h2 className="h2">{x.resultados.titulo}</h2>
                {x.medicion && <p className="caso-medicion"><b>{t.medicion}.</b> {x.medicion}</p>}
                {x.informe && (
                  <figure className="caso-barras">
                    <figcaption>{x.informe.titulo}</figcaption>
                    <ul>
                      {x.informe.filas.map((f) => (
                        <li key={f.etiqueta} style={{ "--v": (f.valor / 100).toFixed(2) } as CSSProperties}>
                          <span className="et">{f.etiqueta}</span>
                          <b>{f.texto}</b>
                          <span className="barra" aria-hidden="true"><i /></span>
                        </li>
                      ))}
                    </ul>
                    <Fuente lang={lang} fuente={x.informe.pie} />
                  </figure>
                )}
              </section>
            )}

            {x.frase && (
              <figure className="caso-frase">
                <blockquote><p>«{x.frase.texto}»</p></blockquote>
                <figcaption>{x.frase.cargo}, {c.cliente}</figcaption>
              </figure>
            )}

            {x.imagen && (
              <figure className="caso-imagen">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.imagen.src} alt={x.imagen.alt} width={x.imagen.ancho} height={x.imagen.alto} loading="lazy" />
                <figcaption>{x.imagen.pie ?? t.recibio}</figcaption>
              </figure>
            )}
          </article>
        </div>
      </section>

      <section id="preguntas" className="banda claro blanco">
        <div className="wrap">
          <div className="cabeza">
            <p className="kicker">{t.preguntas}</p>
            <h2 className="h2">{t.preguntasTitulo}</h2>
          </div>
          <div className="faq">
            {x.preguntas.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {catalogo.length > 0 && (
        <section id="catalogo" className="banda brillo">
          <div className="wrap">
            <div className="cabeza">
              <p className="kicker">{t.catalogo}</p>
              <h2 className="h2">{t.catalogoTitulo}</h2>
            </div>
            <ul className={`caso-catalogo n${Math.min(4, catalogo.length)}`}>
              {catalogo.map((k) => (
                <li key={k.clave}>
                  <a href={k.href ?? AGENDAR[lang]} data-catalogo={k.clave}>
                    <span className="tipo">{k.tipo[lang]}</span>
                    <h3>{k.nombre}</h3>
                    <p>{k.texto}</p>
                    <span className="ir">{t.ver} {k.nombre}<span aria-hidden="true"> →</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {otros.length > 0 && (
        <section id="relacionados" className="banda claro">
          <div className="wrap">
            <div className="cabeza">
              <p className="kicker">{t.relacionados}</p>
              <h2 className="h2">{t.relacionadosTitulo}</h2>
            </div>
            <ul className="caso-relacionados">
              {otros.map((o) => (
                <li key={o.slug}>
                  <a href={rutaCaso(o.slug, lang)}>
                    <Logos claves={detectar(o.cliente).slice(0, 1)} alto={28} en="span" className="caso-rel-logo" />
                    <span className="ctx">{o.contexto[lang]}</span>
                    <h3>{o.cliente}</h3>
                    <p>{o[lang].resumen}</p>
                    <span className="ir">{t.verCaso}<span aria-hidden="true"> →</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="contact" className="cierre">
        <div className="wrap cierre-grid">
          <div>
            <p className="kicker">{p.cierre.kicker}</p>
            <h2 className="h2">{p.cierre.titulo}</h2>
            <p className="lead">{p.cierre.texto}</p>
            {p.cierre.confianza && (
              <ul className="confianza">
                {p.cierre.confianza.map((k) => (
                  <li key={k.title}>
                    <span className="ic" aria-hidden="true" />
                    <div><b>{k.title}</b><span>{k.desc}</span></div>
                  </li>
                ))}
              </ul>
            )}
            <div className="btns">
              <a className="btn btn-p" href={AGENDAR[lang]} target="_blank" rel="noopener">{t.agendar}</a>
            </div>
          </div>
          <div className="formulario">
            <h3>{t.cotizar}</h3>
            <HubSpotForm />
          </div>
        </div>
      </section>

      <BarraAgendar href={AGENDAR[lang]} texto={t.agendar} />
      <Animar />
    </div>
  );
}
