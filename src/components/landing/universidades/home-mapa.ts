// Diagrama «Qué hace merahki.ai» del home de universidades, /es y / (25-dic-2026, pedido de David).
// Va en archivo aparte por la misma razón que home-ecosistema.ts: home-html.ts y home-html-en.ts los genera integrar_sitio.py.
// Reemplaza la sección «integracion» y conserva su id, porque la medición lo usa como ubicación de los clics.
// Se lee en tres tiempos: lo que pone la universidad (primero el resultado), lo que pone merahki.ai y lo que vive el estudiante.
// Cada producto comparte fila con el paso del estudiante que resuelve. Nombres y enlaces salen de src/content/ecosistema.ts.
import { AGENDAR } from "@/lib/agendar";
import { PRODUCTOS } from "@/content/ecosistema";
import { POK_SVG } from "@/components/producto/logos";
import "./home-mapa.css";

type Lang = "es" | "en";

const INICIO = '<section class="band light" id="integracion">';
const FIN = "</section>";

// Trazos de lucide (los mismos íconos del resto del sitio), escritos aquí porque el home se arma como texto HTML.
const ICONO = {
  resultado: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  experto: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  metodologia: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  agente: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
  compra: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  lms: '<path d="M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z"/><path d="M12 17v4M8 21h8"/><rect x="2" y="3" width="20" height="14" rx="2"/>',
  interactivo: '<path d="m9 9 5 12 1.8-5.2L21 14Z"/><path d="M7.2 2.2 8 5.1M5.1 8l-2.9-.8M14 4.1 12 6M6 12l-1.9 2"/>',
  tablero: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  credencial: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
  talento: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  sistemas: '<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
  automatizacion: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
} as const;
type Icono = keyof typeof ICONO;

const icono = (k: Icono) =>
  `<svg class="mapa-i" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONO[k]}</svg>`;

interface Fila {
  icono: Icono;
  /** Lo que pone merahki.ai, dicho por lo que es. */
  pieza: string;
  producto: string;
  href: string;
  /** Lo que vive el estudiante gracias a esa pieza. */
  paso: string;
}

interface Textos {
  kicker: string;
  titulo: string;
  lead: string;
  pone: string;
  entradas: [Icono, string][];
  merahki: string;
  estudiante: string;
  filas: Fila[];
  base: [Icono, string][];
  baseTitulo: string;
  obtiene: string;
  resultados: string[];
  nota: string;
  cta: string;
}

const T: Record<Lang, Textos> = {
  es: {
    kicker: "Qué hace merahki.ai",
    titulo: "merahki.ai convierte el conocimiento de tu universidad en una experiencia completa para cada estudiante",
    lead: "Cada producto resuelve un paso. Puedes empezar por uno solo.",
    pone: "Tu universidad pone",
    entradas: [["resultado", "Los resultados que buscas"], ["experto", "Tu experto"], ["metodologia", "Tu metodología"]],
    merahki: "pone",
    estudiante: "Lo que vive tu estudiante",
    filas: [
      { icono: "agente", pieza: "Agentes de IA que atienden", producto: PRODUCTOS.es.tiziano.nombre, href: PRODUCTOS.es.tiziano.href, paso: "Pregunta a cualquier hora" },
      { icono: "compra", pieza: "E-commerce para tus cursos", producto: PRODUCTOS.es.durero.nombre, href: PRODUCTOS.es.durero.href, paso: "Se inscribe y paga en línea" },
      { icono: "lms", pieza: "Plataforma LMS", producto: "LMS merahki.ai", href: "/es/lms", paso: "Estudia cuando quiere" },
      { icono: "tablero", pieza: "Tablero de la oferta académica", producto: PRODUCTOS.es.forli.nombre, href: PRODUCTOS.es.forli.href, paso: "Recibe ayuda si se atrasa" },
      { icono: "interactivo", pieza: "Cursos interactivos", producto: PRODUCTOS.es.vasari.nombre, href: PRODUCTOS.es.vasari.href, paso: "Practica en escenarios" },
      { icono: "credencial", pieza: "Credenciales digitales", producto: "POK", href: "/es/certification", paso: "Comparte su credencial" },
    ],
    baseTitulo: "Con nuestro equipo detrás",
    base: [["talento", "Talento"], ["sistemas", "Sistemas"], ["automatizacion", "Automatizaciones"]],
    obtiene: "Tu universidad obtiene",
    resultados: ["Programas con tu marca", "Microcredenciales verificables", "Ventas en línea", "Datos de cada estudiante"],
    nota: "Un solo responsable, en tu LMS o en el de merahki.ai. Las credenciales entran solo si el proyecto las necesita.",
    cta: "Agendar reunión de 30 minutos",
  },
  en: {
    kicker: "What merahki.ai does",
    titulo: "merahki.ai turns your university's knowledge into a complete experience for every student",
    lead: "Each product handles one step. You can start with just one.",
    pone: "Your university brings",
    entradas: [["resultado", "The results you want"], ["experto", "Your expert"], ["metodologia", "Your methodology"]],
    merahki: "brings",
    estudiante: "What your student experiences",
    filas: [
      { icono: "agente", pieza: "AI agents that answer", producto: PRODUCTOS.en.tiziano.nombre, href: PRODUCTOS.en.tiziano.href, paso: "Asks at any hour" },
      { icono: "compra", pieza: "E-commerce for your courses", producto: PRODUCTOS.en.durero.nombre, href: PRODUCTOS.en.durero.href, paso: "Enrolls and pays online" },
      { icono: "lms", pieza: "LMS platform", producto: "merahki.ai LMS", href: "/lms", paso: "Studies on their schedule" },
      { icono: "tablero", pieza: "Academic portfolio dashboard", producto: PRODUCTOS.en.forli.nombre, href: PRODUCTOS.en.forli.href, paso: "Gets help if they fall behind" },
      { icono: "interactivo", pieza: "Interactive courses", producto: PRODUCTOS.en.vasari.nombre, href: PRODUCTOS.en.vasari.href, paso: "Practices in scenarios" },
      { icono: "credencial", pieza: "Digital credentials", producto: "POK", href: "/certification", paso: "Shares their credential" },
    ],
    baseTitulo: "With our team behind it",
    base: [["talento", "Talent"], ["sistemas", "Systems"], ["automatizacion", "Automations"]],
    obtiene: "Your university gets",
    resultados: ["Programs under your brand", "Verifiable micro-credentials", "Online sales", "Data on every student"],
    nota: "One accountable partner, in your LMS or in merahki.ai's. Credentials are included only if the project needs them.",
    cta: "Book a 30-minute meeting",
  },
};

const FLECHA = '<svg class="mapa-f" viewBox="0 0 40 20" aria-hidden="true"><path class="flow" d="M0 10H33"/><path d="M26 3l8 7-8 7"/></svg>';

function seccion(lang: Lang): string {
  const t = T[lang];
  const entradas = t.entradas.map(([i, x]) => `<li>${icono(i)}<span>${x}</span></li>`).join("");
  const filas = t.filas
    .map(
      (f, i) =>
        `<li><a class="mapa-p" href="${f.href}">${icono(f.icono)}<span><b>${f.pieza}</b> <small>${f.producto === "POK" ? POK_SVG : f.producto}</small></span></a>${FLECHA}<p class="mapa-e"><b aria-hidden="true">${i + 1}</b>${f.paso}</p></li>`,
    )
    .join("");
  const base = t.base.map(([i, x]) => `<li>${icono(i)}${x}</li>`).join("");
  const resultados = t.resultados.map((x) => `<li>${x}</li>`).join("");
  return `${INICIO}
  <div class="wrap">
    <div class="sec-head">
      <p class="kicker">${t.kicker}</p>
      <h2 class="h2">${t.titulo}</h2>
      <p class="lead">${t.lead}</p>
    </div>
    <div class="mapa">
      <div class="mapa-u">
        <h3>${t.pone}</h3>
        <ol>${entradas}</ol>
      </div>
      <svg class="mapa-c" viewBox="0 0 60 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50C34 50 26 150 60 150"/><path d="M0 150H60"/><path d="M0 250C34 250 26 150 60 150"/></svg>
      <div class="mapa-m">
        <div class="mapa-h"><h3><img src="/home-universidades/img/merahki.webp" alt="merahki.ai" width="600" height="100"> ${t.merahki}</h3><h3>${t.estudiante}</h3></div>
        <ol class="mapa-filas">${filas}</ol>
        <div class="mapa-b"><h3>${t.baseTitulo}</h3><ul>${base}</ul></div>
      </div>
    </div>
    <div class="mapa-r"><h3>${t.obtiene}</h3><ul>${resultados}</ul></div>
    <p class="orq-note">${t.nota}</p>
    <p class="mapa-cta"><a class="btn btn-p btn-lg" href="${AGENDAR[lang]}" data-track="cta_agendar_home_mapa" target="_blank" rel="noopener">${t.cta}</a></p>
  </div>
${FIN}`;
}

/** Devuelve el HTML del home con el diagrama nuevo. Si el home se vuelve a generar sin la sección «integracion», el build
 *  falla en lugar de publicar el diagrama viejo. */
export function conMapa(html: string, lang: Lang): string {
  const i = html.indexOf(INICIO);
  if (i < 0) throw new Error("home-mapa: no encontré la sección «integracion» en el HTML del home");
  const j = html.indexOf(FIN, i);
  return html.slice(0, i) + seccion(lang) + html.slice(j + FIN.length);
}
