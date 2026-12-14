"use client";

import { useEffect } from "react";

// Movimiento de las páginas internas (6-dic-2026): cada pieza aparece al llegar a ella, las cifras cuentan hasta su
// valor, el recorrido cambia de video mientras bajan las fases y los videos solo corren cuando se ven.
// Sin JavaScript todo se ve completo y quieto. Con «reducir movimiento» del sistema, nada se mueve.

const REVELAR = [
  ".cabeza", ".grid > li", ".pasos > li", ".cifras > li", ".ad > li", ".fila > *", ".faq > details", ".nota",
  ".caps > li", ".eco-col", ".eco-flujo", ".muro", ".enlace", ".tabla-wrap", ".ruta > li",
].map((s) => `.pp .banda ${s}`).join(",");

/** Cuenta de 0 al número del texto («+20.000», «36», «34 de 40»). Respeta el separador de miles y deja el texto original al final. */
function contar(el: HTMLElement) {
  const orig = el.dataset.orig ?? el.textContent ?? "";
  const m = orig.match(/^([+−-]?)(\d{1,3}(?:[.,]\d{3})+|\d+)([\s\S]*)$/);
  if (!m) return;
  const sep = /[.,]/.exec(m[2])?.[0] ?? "";
  const n = Number(m[2].replace(/[.,]/g, ""));
  if (n < 10) return;
  el.dataset.orig = orig;
  const fmt = (v: number) => (sep ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, sep) : String(v));
  const t0 = performance.now();
  const dur = 1500;
  const paso = (t: number) => {
    const x = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(1 - x, 3);
    el.textContent = x < 1 ? m[1] + fmt(Math.round(n * e)) + m[3] : orig;
    if (x < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}

const jugar = (v: HTMLVideoElement) => { v.play().catch(() => {}); };

export default function Animar() {
  useEffect(() => {
    const raiz = document.querySelector<HTMLElement>(".pp");
    if (!raiz || !("IntersectionObserver" in window)) return;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const escritorio = matchMedia("(min-width: 1024px)");
    const obs: IntersectionObserver[] = [];

    // 1. Aparición escalonada y cifras que cuentan.
    if (!quieto) {
      const piezas = [...raiz.querySelectorAll<HTMLElement>(REVELAR)];
      piezas.forEach((el) => {
        const i = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
        el.classList.add("rv");
        el.style.setProperty("--i", String(Math.min(i, 6)));
      });
      raiz.classList.add("anim");
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        el.classList.add("in");
        el.querySelectorAll<HTMLElement>(".cifra b, [data-contar]").forEach(contar);
        io.unobserve(el);
      }), { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
      piezas.forEach((el) => io.observe(el));
      obs.push(io);
      // El informe del hero cuenta apenas carga.
      raiz.querySelectorAll<HTMLElement>(".hero [data-contar]").forEach(contar);
    }

    // 2. Recorrido: la fase que cruza el centro de la pantalla enciende su video en el marco fijo (escritorio).
    raiz.querySelectorAll<HTMLElement>(".reco").forEach((reco) => {
      const pasos = [...reco.querySelectorAll<HTMLElement>(".reco-paso")];
      const vids = [...reco.querySelectorAll<HTMLVideoElement>(".reco-pantalla video")];
      const barra = reco.querySelector<HTMLElement>(".reco-barra i");
      let activo = 0;
      let visible = false;
      const poner = (i: number) => {
        activo = i;
        pasos.forEach((p, k) => p.classList.toggle("on", k === i));
        vids.forEach((v, k) => {
          v.classList.toggle("on", k === i);
          if (k === i && visible && escritorio.matches && !quieto) jugar(v);
          else v.pause();
        });
        if (barra) barra.style.transform = `scaleX(${(i + 1) / pasos.length})`;
      };
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) poner(pasos.indexOf(e.target as HTMLElement));
      }), { rootMargin: "-45% 0px -45% 0px" });
      pasos.forEach((p) => io.observe(p));
      const io2 = new IntersectionObserver(([e]) => { visible = e.isIntersecting; poner(activo); }, { threshold: 0 });
      io2.observe(reco);
      obs.push(io, io2);
    });

    // 3. Videos del celular (y cualquiera marcado data-auto): corren solo mientras se ven.
    if (!quieto) {
      const vids = [...raiz.querySelectorAll<HTMLVideoElement>(".reco-movil video, video[data-auto]")];
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting && (!v.closest(".reco-movil") || !escritorio.matches)) jugar(v);
        else v.pause();
      }), { threshold: 0.35 });
      vids.forEach((v) => io.observe(v));
      obs.push(io);
    }

    return () => obs.forEach((o) => o.disconnect());
  }, []);
  return null;
}
