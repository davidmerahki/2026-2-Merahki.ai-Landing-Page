"use client";

import { useEffect } from "react";
import { medir as registrar } from "@/lib/medicion";

// Movimiento de la versión oscura del ecosistema (14-dic-2026). Sin JavaScript la página se ve completa y quieta.
// 1. Las piezas aparecen al llegar: suben 24 px en 600 ms, una tras otra, y las cifras cuentan hasta su valor.
// 2. Las escenas reciben --p (de 0 a 1) según el scroll: el portátil se abre y la línea de los tres meses se llena.
// 3. El video de la portada corre solo, sin sonido, con botón de pausa, y se detiene cuando sale de la pantalla.
//    En la portada con reproductor (merahki Mantegna), un clic lo reinicia con sonido y controles.
// 4. La subnavegación se vuelve translúcida al bajar y marca la sección en la que va la persona.
// 5. El selector, el recorrido de Valeria y la galería.
// 6. El demo sencillo: el iframe se carga solo cuando la persona hace clic en «Probar el demo aquí».
//    Al abrirlo se registra demo_abierto y, cuando el demo avisa por dónde va la persona, demo_paso.
// Con «reducir movimiento» del sistema nada se mueve solo: el video espera a que la persona lo reproduzca.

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
  const paso = (t: number) => {
    const x = Math.min(1, (t - t0) / 1400);
    const e = 1 - Math.pow(1 - x, 3);
    el.textContent = x < 1 ? m[1] + fmt(Math.round(n * e)) + m[3] : orig;
    if (x < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}

const limitar = (x: number) => Math.max(0, Math.min(1, x));

export default function Movimiento() {
  useEffect(() => {
    const raiz = document.querySelector<HTMLElement>(".vt");
    if (!raiz || !("IntersectionObserver" in window)) return;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const limpiar: (() => void)[] = [];
    // Todos los oyentes cuelgan de una señal: al desmontar (o en el doble montaje de desarrollo) se quitan juntos.
    const ac = new AbortController();
    const { signal } = ac;
    limpiar.push(() => ac.abort());
    const observar = (cb: IntersectionObserverCallback, op?: IntersectionObserverInit) => {
      const o = new IntersectionObserver(cb, op);
      limpiar.push(() => o.disconnect());
      return o;
    };

    // 1. Aparición por líneas y cifras que cuentan.
    if (!quieto) {
      const piezas = [...raiz.querySelectorAll<HTMLElement>("[data-rv]")];
      piezas.forEach((el) => {
        const hermanos = el.parentElement ? [...el.parentElement.children].filter((c) => c.hasAttribute("data-rv")) : [el];
        el.style.setProperty("--i", String(Math.min(Math.max(0, hermanos.indexOf(el)), 6)));
      });
      raiz.classList.add("anim");
      const o = observar((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        el.classList.add("in");
        el.querySelectorAll<HTMLElement>("[data-contar]").forEach(contar);
        o.unobserve(el);
      }), { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
      piezas.forEach((el) => o.observe(el));
    }

    // 2. Escenas con progreso. Una pista alta (portátil en escritorio) avanza mientras su interior queda fijo;
    //    una escena corta avanza mientras entra en la pantalla.
    const escenas = [...raiz.querySelectorAll<HTMLElement>("[data-escena]")];
    const activas = new Set<HTMLElement>();
    const subnav = raiz.querySelector<HTMLElement>("[data-subnav]");
    let raf = 0;
    const medir = () => {
      raf = 0;
      const vh = window.innerHeight;
      if (subnav) subnav.classList.toggle("fija", window.scrollY > 24);
      if (quieto) return;
      activas.forEach((el) => {
        const r = el.getBoundingClientRect();
        const largo = r.height - vh;
        const p = largo > 40 ? -r.top / largo : (vh - r.top) / (vh * 0.75);
        el.style.setProperty("--p", limitar(p).toFixed(3));
      });
    };
    const programar = () => { if (!raf) raf = requestAnimationFrame(medir); };
    if (quieto) escenas.forEach((el) => el.style.setProperty("--p", "1"));
    else {
      const o = observar((es) => es.forEach((e) => {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) activas.add(el);
        else {
          activas.delete(el);
          el.style.setProperty("--p", e.boundingClientRect.top < 0 ? "1" : "0");
        }
      }), { rootMargin: "10% 0px 10% 0px" });
      escenas.forEach((el) => { el.style.setProperty("--p", "0"); o.observe(el); });
    }
    window.addEventListener("scroll", programar, { passive: true, signal });
    window.addEventListener("resize", programar, { signal });
    limpiar.push(() => { if (raf) cancelAnimationFrame(raf); });
    programar();

    // 3. Video de la portada.
    const video = raiz.querySelector<HTMLVideoElement>("[data-portada]");
    const boton = raiz.querySelector<HTMLButtonElement>("[data-pausa]");
    if (video && boton) {
      const conexion = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      let pausadoPorPersona = quieto || Boolean(conexion?.saveData);
      const marcar = () => {
        const corre = !video.paused;
        boton.dataset.estado = corre ? "corre" : "pausa";
        boton.setAttribute("aria-label", (corre ? boton.dataset.txtPausar : boton.dataset.txtReproducir) ?? "");
      };
      const jugar = () => { video.play().catch(() => marcar()); };
      video.addEventListener("playing", () => { video.classList.add("on"); marcar(); }, { signal });
      video.addEventListener("pause", marcar, { signal });
      boton.hidden = false;
      boton.addEventListener("click", () => {
        if (video.paused) { pausadoPorPersona = false; jugar(); }
        else { pausadoPorPersona = true; video.pause(); }
      }, { signal });
      // Portada con reproductor: al hacer clic el video empieza de nuevo con sonido y controles, y deja de correr solo.
      const caja = video.closest<HTMLElement>("[data-rep]");
      const sonido = caja?.querySelector<HTMLButtonElement>("[data-rep-btn]");
      if (caja && sonido) {
        const producto = caja.dataset.producto ?? "";
        sonido.addEventListener("click", () => {
          pausadoPorPersona = true;
          video.dataset.sonido = "1";
          video.loop = false;
          video.muted = false;
          video.controls = true;
          video.src = caja.dataset.rep ?? video.currentSrc;
          video.currentTime = 0;
          sonido.hidden = true;
          boton.hidden = true;
          video.play().catch(() => {});
          video.focus();
          registrar("video_sonido", { producto });
        }, { signal });
        // Al terminar, el reproductor ofrece agendar o ver el video otra vez. Solo se cuenta el primer final.
        const fin = caja.querySelector<HTMLElement>("[data-rep-fin]");
        let completo = false;
        video.addEventListener("ended", () => {
          if (!video.dataset.sonido) return;
          video.controls = false;
          if (fin) fin.hidden = false;
          if (!completo) registrar("video_completo", { producto });
          completo = true;
        }, { signal });
        fin?.querySelector("[data-rep-otra]")?.addEventListener("click", () => {
          fin.hidden = true;
          video.controls = true;
          video.currentTime = 0;
          video.play().catch(() => {});
          video.focus();
        }, { signal });
      }
      let enPantalla = false;
      const o = observar(([e]) => {
        enPantalla = e.isIntersecting;
        if (e.isIntersecting && !pausadoPorPersona) jugar();
        else if (!e.isIntersecting && !video.paused) video.pause();
      }, { threshold: 0.25 });
      // Si el primer play() se rechaza (video sin datos todavía o pestaña en segundo plano), se reintenta una vez que puede correr.
      const reintentar = () => { if (enPantalla && !pausadoPorPersona && video.paused && !document.hidden) jugar(); };
      video.addEventListener("canplay", reintentar, { signal });
      document.addEventListener("visibilitychange", reintentar, { signal });
      o.observe(video);
      marcar();
    }

    // 4. Sección activa en la subnavegación.
    if (subnav) {
      const enlaces = [...subnav.querySelectorAll<HTMLAnchorElement>(".vt-subnav-links a")];
      const destinos = enlaces.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean) as HTMLElement[];
      const o = observar((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        enlaces.forEach((a) => {
          if (a.hash.slice(1) === e.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      }), { rootMargin: "-35% 0px -60% 0px" });
      destinos.forEach((d) => o.observe(d));
    }

    // 5a. Selector «¿Qué necesita tu institución?» (pestañas con flechas, Inicio y Fin).
    raiz.querySelectorAll<HTMLElement>("[data-selector]").forEach((sel) => {
      const tabs = [...sel.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
      const paneles = [...sel.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
      const elegir = (i: number, foco = false) => {
        tabs.forEach((t, k) => { t.setAttribute("aria-selected", String(k === i)); t.tabIndex = k === i ? 0 : -1; });
        paneles.forEach((p, k) => p.classList.toggle("on", k === i));
        if (foco) tabs[i].focus();
      };
      tabs.forEach((t, i) => {
        t.addEventListener("click", () => elegir(i), { signal });
        t.addEventListener("keydown", (ev) => {
          const n = tabs.length;
          const destino = ev.key === "ArrowRight" ? (i + 1) % n : ev.key === "ArrowLeft" ? (i - 1 + n) % n : ev.key === "Home" ? 0 : ev.key === "End" ? n - 1 : -1;
          if (destino < 0) return;
          ev.preventDefault();
          elegir(destino, true);
        }, { signal });
      });
    });

    // 5b. Recorrido de Valeria: la etapa que cruza el centro de la pantalla enciende su pantalla o su foto.
    raiz.querySelectorAll<HTMLElement>("[data-historia]").forEach((h) => {
      const pasos = [...h.querySelectorAll<HTMLElement>(".vt-hist-paso")];
      const grupos = [pasos, [...h.querySelectorAll<HTMLElement>(".vt-hist-capa")], [...h.querySelectorAll<HTMLElement>(".vt-hist-puntos li")]];
      const o = observar((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const i = pasos.indexOf(e.target as HTMLElement);
        grupos.forEach((g) => g.forEach((x, k) => x.classList.toggle("on", k === i)));
      }), { rootMargin: "-45% 0px -45% 0px" });
      pasos.forEach((p) => o.observe(p));
    });

    // 5c. Galería horizontal con flechas.
    raiz.querySelectorAll<HTMLElement>("[data-galeria]").forEach((g) => {
      const pista = g.querySelector<HTMLElement>(".vt-gal-pista");
      const [antes, despues] = [...g.querySelectorAll<HTMLButtonElement>("[data-gal]")];
      if (!pista || !antes || !despues) return;
      const items = [...pista.children] as HTMLElement[];
      const estado = () => {
        antes.disabled = pista.scrollLeft < 8;
        despues.disabled = pista.scrollLeft + pista.clientWidth > pista.scrollWidth - 8;
      };
      const mover = (dir: number) => {
        const x = pista.scrollLeft;
        const borde = parseFloat(getComputedStyle(pista).scrollPaddingLeft) || 0;
        const pos = items.map((it) => it.offsetLeft - borde);
        let destino = dir > 0 ? pos.find((p) => p > x + 4) : [...pos].reverse().find((p) => p < x - 4);
        if (destino === undefined) destino = dir > 0 ? pista.scrollWidth : 0;
        pista.scrollTo({ left: destino, behavior: quieto ? "auto" : "smooth" });
      };
      antes.addEventListener("click", () => mover(-1), { signal });
      despues.addEventListener("click", () => mover(1), { signal });
      pista.addEventListener("scroll", estado, { passive: true, signal });
      estado();
    });

    // 6. Demo sencillo. El botón es un enlace al demo (sin JavaScript abre otra pestaña). Aquí se carga el iframe dentro
    // del marco que se ve, a su tamaño de diseño (data-base), y se escala al ancho del marco.
    raiz.querySelectorAll<HTMLElement>("[data-probar]").forEach((caja) => {
      caja.querySelectorAll<HTMLAnchorElement>("[data-probar-btn]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const marco = btn.closest<HTMLElement>(".vt-probar-marco");
          if (!marco || marco.classList.contains("activo")) return;
          e.preventDefault();
          const [ancho, alto] = (marco.dataset.base ?? "1024x640").split("x").map(Number);
          const f = document.createElement("iframe");
          f.src = caja.dataset.probar ?? btn.href;
          f.title = caja.dataset.titulo ?? "";
          f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms");
          f.style.width = `${ancho}px`;
          f.style.height = `${alto}px`;
          const escalar = () => marco.style.setProperty("--escala", String(marco.clientWidth / ancho));
          escalar();
          const ro = new ResizeObserver(escalar);
          ro.observe(marco);
          limpiar.push(() => ro.disconnect());
          marco.classList.add("activo");
          marco.append(f);
          f.focus();
          const producto = caja.dataset.producto ?? "";
          registrar("demo_abierto", { producto });
          // El demo avisa en cada burbuja con { tipo: "demo_paso", producto, paso, total }. Solo se atiende a este iframe y cada paso
          // cuenta una vez. El producto se toma de la página, no del aviso: el demo de Tiziano puede decir «rembrandt» o «tiziano».
          // La excepción es el portal del LMS, que vive dentro del demo de Forlí y tiene su propio recorrido.
          const origen = new URL(f.src).origin;
          const vistos = new Set<string>();
          window.addEventListener("message", (m) => {
            if (m.origin !== origen || m.source !== f.contentWindow || m.data?.tipo !== "demo_paso") return;
            const n = Number(m.data.paso);
            if (!Number.isInteger(n) || n < 1 || n > 20) return;
            const deQuien = m.data.producto === "lms" ? "lms" : producto;
            const clave = `${deQuien}:${n}`;
            if (vistos.has(clave)) return;
            vistos.add(clave);
            registrar("demo_paso", { producto: deQuien, paso: String(n) });
          }, { signal });
        }, { signal });
      });
    });

    return () => limpiar.forEach((f) => f());
  }, []);
  return null;
}
