"use client";

import { useEffect, useState } from "react";
import type { OpcionesFiltro } from "@/content/paginas/types";
import { medir } from "@/lib/medicion";
import "./filtro-casos.css";

// Filtros de la página de Casos (30-dic-2026): sector, audiencia y servicio. Todas las tarjetas están en el HTML;
// el filtro solo esconde las que no cumplen y los sectores que quedan vacíos. Una tarjeta sin página propia solo tiene
// sector: se ve sin filtros o con el filtro de su sector, y se esconde cuando se filtra por audiencia o por servicio.
// El filtro queda en la dirección (?sector=salud&servicio=lms) para poder compartirlo. Sin JavaScript no aparece
// la barra y se ven todos los casos.

type Clave = "sector" | "audiencia" | "servicio";
const CLAVES: Clave[] = ["sector", "audiencia", "servicio"];
const VACIO: Record<Clave, string> = { sector: "", audiencia: "", servicio: "" };

const T = {
  es: {
    titulo: "Filtra los casos", sector: "Sector", audiencia: "A quién se formó", servicio: "Servicio", todos: "Todos",
    quitar: "Quitar filtros", cuenta: (n: number, m: number) => (n === m ? `${m} casos` : `${n} de ${m} casos`),
    nada: "Ningún caso cumple los tres filtros. Quita uno para ver más.",
  },
  en: {
    titulo: "Filter the cases", sector: "Sector", audiencia: "Who was trained", servicio: "Service", todos: "All",
    quitar: "Clear filters", cuenta: (n: number, m: number) => (n === m ? `${m} cases` : `${n} of ${m} cases`),
    nada: "No case matches all three filters. Remove one to see more.",
  },
};

function aplicar(f: Record<Clave, string>): [number, number] {
  const tarjetas = [...document.querySelectorAll<HTMLElement>(".pp li.caso[data-sector]")];
  let visibles = 0;
  for (const el of tarjetas) {
    const tiene = (attr: string, v: string) => !v || (el.getAttribute(attr) ?? "").split(" ").includes(v);
    const ok = tiene("data-sector", f.sector) && tiene("data-audiencias", f.audiencia) && tiene("data-servicios", f.servicio);
    el.hidden = !ok;
    if (ok) visibles++;
  }
  // Un sector sin tarjetas visibles se esconde completo, con su título.
  const bandas = new Set(tarjetas.map((el) => el.closest<HTMLElement>("section.banda")).filter((b): b is HTMLElement => !!b));
  bandas.forEach((b) => { b.hidden = !b.querySelector("li.caso[data-sector]:not([hidden])"); });
  return [visibles, tarjetas.length];
}

export default function FiltroCasos({ lang, opciones }: { lang: "es" | "en"; opciones: OpcionesFiltro }) {
  const t = T[lang];
  const [listo, setListo] = useState(false);
  const [f, setF] = useState(VACIO);
  const [cuenta, setCuenta] = useState<[number, number]>([0, 0]);

  // Al cargar: lee el filtro de la dirección, si viene con valores que existen.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const inicial = { ...VACIO };
    CLAVES.forEach((k) => { const v = q.get(k) ?? ""; if (opciones[k].some((o) => o.clave === v)) inicial[k] = v; });
    setF(inicial);
    setListo(true);
  }, [opciones]);

  useEffect(() => {
    if (!listo) return;
    setCuenta(aplicar(f));
    const q = new URLSearchParams(window.location.search);
    CLAVES.forEach((k) => (f[k] ? q.set(k, f[k]) : q.delete(k)));
    const s = q.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${s ? `?${s}` : ""}${window.location.hash}`);
  }, [f, listo]);

  const cambiar = (k: Clave, v: string) => {
    setF((antes) => ({ ...antes, [k]: v }));
    if (v) medir("filtro_casos", { filtro: k, valor: v });
  };
  const activo = CLAVES.some((k) => f[k]);

  return (
    <div className="filtro" hidden={!listo}>
      <p className="filtro-t">{t.titulo}</p>
      <div className="filtro-campos">
        {CLAVES.map((k) => (
          <label key={k}>
            <span>{t[k]}</span>
            <select value={f[k]} onChange={(e) => cambiar(k, e.target.value)}>
              <option value="">{t.todos}</option>
              {opciones[k].map((o) => <option key={o.clave} value={o.clave}>{o.nombre}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div className="filtro-pie">
        <p role="status" aria-live="polite">{cuenta[0] === 0 && activo ? t.nada : t.cuenta(cuenta[0], cuenta[1])}</p>
        {activo && <button type="button" onClick={() => setF(VACIO)}>{t.quitar}</button>}
      </div>
    </div>
  );
}
