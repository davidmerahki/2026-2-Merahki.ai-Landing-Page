// Sección del ecosistema de productos en el home de universidades, /es y / (14-dic-2026).
// Va en archivo aparte porque home-html.ts y home-html-en.ts los genera integrar_sitio.py: si se escribiera allá, la
// siguiente generación la borraría. Se inserta antes de «alternativas», después de las siete fases del merahki model:
// primero se lee cómo se hace el programa y después qué pasa con la persona antes y después del curso.
// Los nombres, textos, capturas y pasos salen de src/content/ecosistema.ts.
import { PRODUCTOS, RUTA, type Producto } from "@/content/ecosistema";
import { POK_SVG } from "@/components/producto/logos";
import "./home-ecosistema.css";

type Lang = "es" | "en";

const ANCLA = '<section class="band alt light" id="alternativas">';
const ORDEN: Producto[] = ["tiziano", "durero", "forli", "vasari"];

const T: Record<Lang, { kicker: string; titulo: string; lead: string; pasos: string; pie: string; cta: string; href: string; demos: string }> = {
  es: {
    kicker: "Ecosistema de productos",
    titulo: "Cuatro productos atienden, inscriben y acompañan a cada estudiante, y crean el curso con tus documentos",
    lead: "Cubren lo que pasa antes y después del curso. Se conectan con el LMS y el CRM que ya tienes, y puedes empezar por uno solo.",
    pasos: "El recorrido del estudiante en seis pasos",
    pie: "Pantallas con datos de ejemplo de una universidad ficticia.",
    cta: "Ver el ecosistema completo",
    href: "/es/ecosistema",
    demos: "Ver los demos",
  },
  en: {
    kicker: "Product ecosystem",
    titulo: "Four products answer, enroll and support every student, and create the course from your documents",
    lead: "They cover what happens before and after the course. They connect with the LMS and the CRM you already have, and you can start with just one.",
    pasos: "The student's path in six steps",
    pie: "Screens in Spanish with sample data from a fictional university.",
    cta: "See the full ecosystem",
    href: "/ecosystem",
    demos: "See the demos",
  },
};

function seccion(lang: Lang): string {
  const t = T[lang];
  const tarjetas = ORDEN.map((k) => {
    const p = PRODUCTOS[lang][k];
    return `<li class="ecop"><img src="${p.imagen.src}" alt="${p.imagen.alt}" width="960" height="600" loading="lazy" decoding="async"><div class="ecop-t"><p class="ecop-q"><b>${p.nombre}</b> · ${p.que}</p><h3>${p.promesa}</h3><p class="ecop-x">${p.texto}</p><a class="ecop-a" href="${p.href}" data-track="home_ecosistema_${k}">${p.enlace} <span aria-hidden="true">→</span></a></div></li>`;
  }).join("");
  const pasos = RUTA[lang].map((s, i) => `<li><b aria-hidden="true">${i + 1}</b><span class="ecor-t">${s.titulo}</span><span class="ecor-p">${s.piezas.map((x) => (x.nombre === "POK" ? POK_SVG : x.nombre)).join(" · ")}</span></li>`).join("");
  return `<section class="band eco" id="ecosistema">
  <div class="wrap">
    <div class="sec-head">
      <p class="kicker">${t.kicker}</p>
      <h2 class="h2">${t.titulo}</h2>
      <p class="lead">${t.lead}</p>
    </div>
    <ul class="ecops">${tarjetas}</ul>
    <p class="eco-pie">${t.pie}</p>
    <h3 class="ecor-h">${t.pasos}</h3>
    <ol class="ecor">${pasos}</ol>
    <p class="eco-cta"><a class="btn btn-p btn-lg" href="${t.href}" data-track="home_ecosistema_ver">${t.cta}</a><a class="btn btn-g btn-lg" href="${t.href}#demos" data-track="home_ecosistema_demos">${t.demos}</a></p>
  </div>
</section>

`;
}

/** Devuelve el HTML del home con la sección del ecosistema. Si el home se vuelve a generar sin el ancla, el build falla
 *  en lugar de publicar el home sin la sección. */
export function conEcosistema(html: string, lang: Lang): string {
  const i = html.indexOf(ANCLA);
  if (i < 0) throw new Error("home-ecosistema: no encontré la sección «alternativas» en el HTML del home");
  return html.slice(0, i) + seccion(lang) + html.slice(i);
}
