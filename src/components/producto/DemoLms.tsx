"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ESPERADAS, LECCIONES, PERSONAS, TEXTOS, estadoDe, pct, senales, type Estado, type Lang, type Persona } from "@/content/lms-demo";
import { medir } from "@/lib/medicion";
import { POK_SVG } from "./logos";
import "./demo-lms.css";

// Vista interactiva del LMS (25-dic-2026). Dos papeles y una pregunta por papel: quien estudia ve «¿qué sigue?» y quien
// administra ve «¿a quién ayudo hoy?». Los dos comparten los datos: la lección que se termina como estudiante sube el
// avance en la lista del equipo. Las sugerencias señalan el siguiente clic, pero todo se puede recorrer en cualquier orden.

type Rol = "estudiante" | "equipo";
type Pista = "continuar" | "responder" | "cambiar" | "persona" | "enviar";
const ORDEN_PISTAS: Pista[] = ["continuar", "responder", "cambiar", "persona", "enviar"];
const FILTROS = ["todas", "riesgo", "aldia", "certificado"] as const;

const ICONOS: Record<Estado, string> = { riesgo: "M8 3.2v6M8 12.3v.4", aldia: "M3.5 8.5l3 3 6-6.5", certificado: "M8 2.6l1.6 3.4 3.7.5-2.7 2.6.7 3.7L8 11l-3.3 1.8.7-3.7L2.7 6.5l3.7-.5z" };

function Icono({ d }: { d: string }) {
  return <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
}

export default function DemoLms({ lang }: { lang: Lang }) {
  const t = TEXTOS[lang];
  const [rol, setRol] = useState<Rol>("estudiante");
  const [vistaEst, setVistaEst] = useState<"hoy" | "credenciales">("hoy");
  const [vistaEq, setVistaEq] = useState<"personas" | "informe">("personas");
  const [enLeccion, setEnLeccion] = useState(false);
  const [respuesta, setRespuesta] = useState<number | null>(null);
  const [hechas, setHechas] = useState([false, false, false]);
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]>("todas");
  const [abierta, setAbierta] = useState<string | null>(null);
  const [escritas, setEscritas] = useState<string[]>([]);
  const [borrador, setBorrador] = useState<string | null>(null);
  const [sugerir, setSugerir] = useState(true);

  const raiz = useRef<HTMLDivElement>(null);
  const foco = useRef<string | null>(null);
  const medidos = useRef(new Set<string>());

  // Al cambiar de pantalla el foco va al título nuevo, para quien navega con teclado o lector de pantalla.
  useEffect(() => {
    if (!foco.current) return;
    raiz.current?.querySelector<HTMLElement>(foco.current)?.focus({ preventScroll: true });
    foco.current = null;
    // Si el comienzo de la ventana quedó tapado por el menú fijo, vuelve a quedar a la vista.
    const ventana = raiz.current?.querySelector(".lms-ventana");
    if (ventana && ventana.getBoundingClientRect().top < 100) ventana.scrollIntoView({ block: "start" });
  });

  const registrar = (evento: string, paso?: number) => {
    const clave = `${evento}${paso ?? ""}`;
    if (medidos.current.has(clave)) return;
    medidos.current.add(clave);
    medir(evento, paso ? { producto: "lms", paso: String(paso) } : { producto: "lms" });
  };
  /** Cuenta una sola vez cada paso sugerido, en el orden en que la persona lo haga. */
  const avanzar = (p: Pista) => registrar("demo_paso", ORDEN_PISTAS.indexOf(p) + 1);

  const personas = PERSONAS.map((p) => (p.id === "valeria" && hechas[0] ? { ...p, lecciones: p.lecciones + 1 } : p));
  const valeria = personas.find((p) => p.id === "valeria")!;
  const persona = personas.find((p) => p.id === abierta) ?? null;
  const cuenta = (e: Estado) => personas.filter((p) => estadoDe(p) === e).length;
  const porAyudar = personas.filter((p) => estadoDe(p) === "riesgo" && !escritas.includes(p.id)).length;
  const siguiente = hechas.indexOf(false);

  const irA = (r: Rol) => {
    setRol(r);
    if (r === "equipo") { avanzar("cambiar"); setVistaEq("personas"); }
  };
  const terminar = (i: number) => setHechas((h) => h.map((x, k) => (k === i ? true : x)));
  const hacer = (i: number) => {
    if (i === 0) { avanzar("continuar"); setRespuesta(null); setEnLeccion(true); foco.current = "[data-foco=leccion]"; }
    else { terminar(i); foco.current = "[data-foco=sigue]"; }
  };
  const responder = (i: number) => {
    setRespuesta(i);
    if (i === 0) { avanzar("responder"); terminar(0); foco.current = "[data-foco=resultado]"; }
  };
  const abrir = (id: string) => { setAbierta(id); setBorrador(null); if (id === "andres") avanzar("persona"); foco.current = "[data-foco=ficha]"; };
  const reiniciar = () => {
    setRol("estudiante"); setVistaEst("hoy"); setVistaEq("personas"); setEnLeccion(false); setRespuesta(null);
    setHechas([false, false, false]); setFiltro("todas"); setAbierta(null); setEscritas([]); setBorrador(null); setSugerir(true);
  };

  const pista = (p: Pista): ReactNode => sugerir && (
    <span className="lms-pista">
      <span><b>{t.paso(ORDEN_PISTAS.indexOf(p) + 1)}.</b> {t.pistas[p]}</span>
    </span>
  );
  const chapa = (e: Estado) => <span className={`lms-estado ${e}`}><Icono d={ICONOS[e]} />{t.estados[e]}</span>;
  const barra = (p: Persona, meta = true) => (
    <span className="lms-barra" style={{ "--v": pct(p) / 100, "--m": `${(ESPERADAS / LECCIONES) * 100}%` } as CSSProperties} aria-hidden="true">
      <i className={estadoDe(p)} />{meta && <em />}
    </span>
  );
  const pok = <span className="lms-pok" role="img" aria-label="POK" dangerouslySetInnerHTML={{ __html: POK_SVG }} />;

  /* ── Estudiante ── */
  const leccion = (
    <div className="lms-leccion">
      <button type="button" className="lms-volver" onClick={() => { setEnLeccion(false); foco.current = "[data-foco=sigue]"; }}><span aria-hidden="true">←</span> {t.volver}</button>
      <h3 tabIndex={-1} data-foco="leccion">{t.tareas[0].titulo}</h3>
      <div className="lms-video">
        <div className="lms-hoja" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} />)}</div>
        <p><span className="lms-pausa" aria-hidden="true" />{t.pausa}</p>
        <span className="lms-linea" aria-hidden="true"><i style={{ width: respuesta === 0 ? "100%" : "62%" }} /></span>
      </div>
      <fieldset className="lms-pregunta">
        <legend>{t.pregunta}</legend>
        <div className="lms-opciones">
          {t.opciones.map((o, i) => (
            <button key={o} type="button" disabled={respuesta === 0} aria-pressed={respuesta === i} className={respuesta === i ? (i === 0 ? "bien" : "mal") : undefined} onClick={() => responder(i)}>{o}</button>
          ))}
        </div>
      </fieldset>
      {respuesta !== 0 && pista("responder")}
      <p className={respuesta === 0 ? "lms-aviso bien" : "lms-aviso"} role="status" tabIndex={-1} data-foco="resultado">{respuesta === null ? "" : respuesta === 0 ? t.correcto : t.incorrecto}</p>
      {respuesta === 0 && (
        <div className="lms-acciones">
          <button type="button" className="lms-btn" onClick={() => { irA("equipo"); foco.current = "[data-foco=personas]"; }}>{t.irEquipo}</button>
          <button type="button" className="lms-btn suave" onClick={() => { setEnLeccion(false); foco.current = "[data-foco=sigue]"; }}>{t.volver}</button>
        </div>
      )}
      {respuesta === 0 && pista("cambiar")}
    </div>
  );

  const hoy = (
    <div className="lms-hoy">
      <div className="lms-saludo">
        <p className="lms-hola">{t.hola}</p>
        <div className="lms-progreso">
          <p><b>{t.avance(valeria.lecciones)}</b> <span className="lms-estado aldia"><Icono d={ICONOS.aldia} />{t.alDia}</span></p>
          {barra(valeria, false)}
        </div>
      </div>
      <div className="lms-sigue">
        <p className="lms-et">{siguiente < 0 ? t.semana : t.sigue}</p>
        <h3 tabIndex={-1} data-foco="sigue">{siguiente < 0 ? t.terminaste : t.tareas[siguiente].titulo}</h3>
        <p>{siguiente < 0 ? t.terminasteTexto : t.tareas[siguiente].detalle}</p>
        {siguiente >= 0
          ? <button type="button" className="lms-btn" onClick={() => hacer(siguiente)}>{t.tareas[siguiente].boton}</button>
          : <button type="button" className="lms-btn" onClick={() => { irA("equipo"); foco.current = "[data-foco=personas]"; }}>{t.irEquipo}</button>}
        {siguiente === 0 && pista("continuar")}
      </div>
      <div className="lms-semana">
        <h4>{t.semana}</h4>
        <ol>
          {t.tareas.map((x, i) => (
            <li key={x.titulo} className={hechas[i] ? "hecha" : i === siguiente ? "actual" : undefined}>
              <span className="lms-circulo" aria-hidden="true">{hechas[i] ? <Icono d={ICONOS.aldia} /> : i + 1}</span>
              <span><b>{x.titulo}</b><small>{hechas[i] ? x.lista : x.detalle}</small></span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );

  const credenciales = (
    <div className="lms-creds">
      <article className="lms-cred">
        <p className="lms-cred-et">{pok}<span className="lms-estado certificado"><Icono d={ICONOS.aldia} />{t.credencial.estado}</span></p>
        <h3>{t.credencial.titulo}</h3>
        <p>{t.credencial.certifica}</p>
        <ul>{t.credencial.competencias.map((c) => <li key={c}>{c}</li>)}</ul>
      </article>
      <article className="lms-cred pendiente">
        <h3>{t.curso}</h3>
        <p>{t.enCamino(LECCIONES - valeria.lecciones)}</p>
        {barra(valeria, false)}
      </article>
    </div>
  );

  /* ── Equipo ── */
  const visibles = personas.filter((p) => filtro === "todas" || estadoDe(p) === filtro);
  const ficha = persona && (() => {
    const e = estadoDe(persona);
    const s = senales(persona);
    const nombre = persona.nombre.split(" ")[0];
    const escrita = escritas.includes(persona.id);
    return (
      <>
        <button type="button" className="lms-volver solo-movil" onClick={() => { const id = persona.id; setAbierta(null); foco.current = `[data-persona=${id}]`; }}><span aria-hidden="true">←</span> {t.lista}</button>
        <div className="lms-ficha-cab"><h3 tabIndex={-1} data-foco="ficha">{persona.nombre}</h3>{chapa(e)}</div>
        {e !== "certificado" && (
          <>
            <p className="lms-et">{t.porque(s.filter(Boolean).length)}</p>
            <ul className="lms-senales">
              {t.senales.map((x, i) => (
                <li key={x} className={s[i] ? "si" : undefined}>
                  <span className="lms-circulo" aria-hidden="true"><Icono d={s[i] ? ICONOS.riesgo : ICONOS.aldia} /></span>
                  <span>{x}: <b>{t.detalle[i](persona)}</b></span>
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="lms-veredicto">{t.veredicto[e]}</p>
        {e === "certificado" && pok}
        {e === "riesgo" && (
          <div className="lms-mensaje">
            <p className="lms-et">{t.mensaje}</p>
            <textarea aria-label={t.mensaje} rows={4} readOnly={escrita} value={borrador ?? t.textoMensaje(nombre, ESPERADAS - persona.lecciones)} onChange={(ev) => setBorrador(ev.target.value)} />
            {!escrita && <button type="button" className="lms-btn" onClick={() => { avanzar("enviar"); setEscritas((l) => [...l, persona.id]); foco.current = "[data-foco=enviado]"; }}>{t.enviar}</button>}
            {!escrita && !escritas.length && pista("enviar")}
            <p className={escrita ? "lms-aviso bien" : "lms-aviso"} role="status" tabIndex={-1} data-foco="enviado">{escrita && <><b>{t.enviado}.</b> {t.enviadoTexto}</>}</p>
          </div>
        )}
      </>
    );
  })();

  const listaPersonas = (
    <div className={persona ? "lms-equipo con-ficha" : "lms-equipo"}>
      <div className="lms-lista">
        <p className="lms-et">{t.curso} · {t.cohorte}</p>
        <h3 tabIndex={-1} data-foco="personas">{porAyudar ? t.ayuda(porAyudar) : t.nadie}</h3>
        <div className="lms-filtros">
          {FILTROS.map((f) => (
            <button key={f} type="button" aria-pressed={filtro === f} onClick={() => setFiltro(f)}>{t.filtros[f]} <span>{f === "todas" ? personas.length : cuenta(f)}</span></button>
          ))}
        </div>
        <ul className="lms-personas">
          {visibles.map((p) => (
            <li key={p.id}>
              <button type="button" data-persona={p.id} aria-current={abierta === p.id || undefined} aria-label={`${t.abrir(p.nombre)}. ${t.estados[estadoDe(p)]}, ${t.porcentaje(pct(p))}`} onClick={() => abrir(p.id)}>
                <span className="lms-nombre">{p.nombre}{escritas.includes(p.id) && <small>{t.escrita}</small>}</span>
                {barra(p)}
                <span className="lms-pct">{t.porcentaje(pct(p))}</span>
                {chapa(estadoDe(p))}
              </button>
              {p.id === "andres" && !abierta && !escritas.length && pista("persona")}
            </li>
          ))}
        </ul>
        <p className="lms-nota">{t.esperado}</p>
      </div>
      <aside className="lms-ficha" aria-live="polite">{ficha ?? <p className="lms-vacia">{t.elige}</p>}</aside>
    </div>
  );

  const enRiesgo = personas.filter((p) => estadoDe(p) === "riesgo");
  const verInforme = () => { setVistaEq("informe"); setAbierta(null); foco.current = "[data-foco=informe]"; };
  const informe = (
    <div className="lms-informe">
      <div>
        <p className="lms-et">{t.curso} · {t.cohorte}</p>
        <h3 tabIndex={-1} data-foco="informe">{t.informe.titulo}</h3>
        <p className="lms-resumen">{t.informe.resumen(enRiesgo.length, escritas.length)}</p>
        <dl>
          {[personas.filter((p) => p.dias < 7).length, cuenta("aldia"), cuenta("riesgo"), cuenta("certificado")].map((n, i) => (
            <div key={t.informe.filas[i]}><dt>{t.informe.filas[i]}</dt><dd>{t.informe.de(n, personas.length)}</dd></div>
          ))}
        </dl>
      </div>
      <div className="lms-informe-riesgo">
        <h4>{t.informe.quienes}</h4>
        <ul>
          {enRiesgo.map((p) => (
            <li key={p.id}><b>{p.nombre}</b><small>{escritas.includes(p.id) ? t.escrita : t.informe.sinEscribir}</small></li>
          ))}
        </ul>
        <button type="button" className="lms-btn" onClick={() => { setVistaEq("personas"); setFiltro("riesgo"); foco.current = "[data-foco=personas]"; }}>{t.informe.ver}</button>
      </div>
    </div>
  );

  const pestanas = rol === "estudiante"
    ? (["hoy", "credenciales"] as const).map((v) => ({ v, on: vistaEst === v, ir: () => { setVistaEst(v); setEnLeccion(false); } }))
    : (["personas", "informe"] as const).map((v) => ({ v, on: vistaEq === v, ir: () => { setVistaEq(v); setAbierta(null); } }));

  return (
    <div ref={raiz} className="lms" role="group" aria-label={t.marco} onClickCapture={() => registrar("demo_abierto")}>
      <div className="lms-roles" role="group" aria-label={t.ver}>
        {(["estudiante", "equipo"] as const).map((r) => (
          <button key={r} type="button" aria-pressed={rol === r} onClick={() => irA(r)}>{t.roles[r]}</button>
        ))}
      </div>
      <div className="lms-ventana claro">
        <div className="lms-cab">
          <p className="lms-marca"><span aria-hidden="true" />{t.campus}</p>
          <div className="lms-tabs">
            {pestanas.map((x) => <button key={x.v} type="button" aria-pressed={x.on} onClick={x.ir}>{t.secciones[x.v]}</button>)}
          </div>
        </div>
        <div className="lms-cuerpo">
          {rol === "estudiante" ? (vistaEst === "credenciales" ? credenciales : enLeccion ? leccion : hoy) : vistaEq === "informe" ? informe : listaPersonas}
        </div>
      </div>
      {escritas.length > 0 && (
        <div className="lms-fin">
          <div><p><b>{t.fin.titulo}</b></p><p>{t.fin.texto}</p></div>
          {vistaEq === "informe" && rol === "equipo" ? null : <button type="button" className="lms-btn" onClick={() => { setRol("equipo"); verInforme(); }}>{t.fin.informe}</button>}
        </div>
      )}
      <div className="lms-pie">
        <button type="button" onClick={() => setSugerir((s) => !s)}>{sugerir ? t.ocultar : t.mostrar}</button>
        <button type="button" onClick={reiniciar}>{t.reiniciar}</button>
      </div>
    </div>
  );
}
