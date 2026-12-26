// Medición del sitio (22-dic-2026): un solo lugar decide qué herramientas hay y a dónde va cada evento.
// - Vercel Analytics recibe todos los eventos, porque no usa cookies ni identifica a nadie.
// - Google Analytics, LinkedIn, Meta y Clarity solo existen si la persona aceptó el aviso de cookies (Ley 1581 de 2012).
// LinkedIn va activo desde el 22-dic-2026 y Meta desde el 25-dic-2026. Para activar Clarity basta con poner su ID en las variables de entorno de Vercel: el aviso y la
// política de privacidad cambian solos y el sitio vuelve a pedir permiso (ver VERSION_AVISO en consentimiento.ts).
import { track } from "@vercel/analytics";

// Los ID de medición son públicos: viajan en el código de cualquier página que los usa.
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID ?? "G-3VE9WT8K5G";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "1157834037038732";
export const LINKEDIN_ID = process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID ?? "10363730";
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID ?? "";

export type Datos = Record<string, string>;

// Los scripts del home (public/home-universidades/*.js) no importan módulos: avisan con este evento de ventana.
export const EVENTO_MEDIR = "merahki:medir";

const CLAVE_EQUIPO = "merahki-equipo";
const DURACION_SEGUNDOS = 60 * 60 * 24 * 180; // 6 meses, lo mismo que dura el permiso

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: unknown;
  loaded: boolean;
  version: string;
};
type Lintrk = ((...args: unknown[]) => void) & { q?: unknown[] };
type Clarity = ((...args: unknown[]) => void) & { q?: unknown[] };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: Fbq;
    _fbq?: Fbq;
    lintrk?: Lintrk;
    _linkedin_data_partner_ids?: string[];
    clarity?: Clarity;
  }
}

// El equipo abre el sitio una vez con ?equipo=si y ese navegador deja de contar. Con ?equipo=no vuelve a contar.
export function esDelEquipo(): boolean {
  try {
    const valor = new URLSearchParams(window.location.search).get("equipo");
    if (valor === "si") window.localStorage.setItem(CLAVE_EQUIPO, "si");
    if (valor === "no") window.localStorage.removeItem(CLAVE_EQUIPO);
    return window.localStorage.getItem(CLAVE_EQUIPO) === "si";
  } catch {
    return false;
  }
}

// Las vistas previas de Vercel y localhost no cuentan, para no mezclar pruebas con visitas reales.
export function sePuedeMedir(): boolean {
  const produccion = window.location.hostname === "merahki.ai";
  return (produccion || process.env.NEXT_PUBLIC_MEDICION_PRUEBA === "1") && !esDelEquipo();
}

function cargarScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function cargarGA4() {
  if (!GA4_ID || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  // Google exige el objeto `arguments`, no un arreglo.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  // Los cambios de página sin recarga los registra la medición mejorada del flujo web de GA4.
  window.gtag("config", GA4_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: DURACION_SEGUNDOS,
  });
  cargarScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`);
}

function cargarMeta() {
  if (!META_PIXEL_ID || window.fbq) return;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = window._fbq = fbq;
  cargarScript("https://connect.facebook.net/en_US/fbevents.js");
  // Sin recolección automática: Meta recibe solo páginas vistas y los eventos de EVENTOS_META, no textos de botones ni formularios.
  fbq("set", "autoConfig", false, META_PIXEL_ID);
  fbq("init", META_PIXEL_ID);
  fbq("track", "PageView");
}

// Etiqueta de LinkedIn (Insight Tag): registra las páginas visitadas para armar audiencias de retargeting.
function cargarLinkedIn() {
  if (!LINKEDIN_ID || window.lintrk) return;
  (window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || []).push(LINKEDIN_ID);
  const lintrk: Lintrk = (...args: unknown[]) => {
    (lintrk.q = lintrk.q || []).push(args);
  };
  window.lintrk = lintrk;
  cargarScript("https://snap.licdn.com/li.lms-analytics/insight.min.js");
}

function cargarClarity() {
  if (!CLARITY_ID || window.clarity) return;
  const clarity: Clarity = (...args: unknown[]) => {
    (clarity.q = clarity.q || []).push(args);
  };
  window.clarity = clarity;
  clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  cargarScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
}

// Se llama únicamente cuando la persona ya aceptó las cookies.
export function cargarHerramientasConPermiso() {
  cargarGA4();
  cargarLinkedIn();
  cargarMeta();
  cargarClarity();
}

// GA4 usa nombres propios para las conversiones, y agrupa mejor un evento con un dato que muchos eventos sueltos.
function paraGA4(evento: string, datos: Datos): [string, Datos] {
  if (evento === "cotizacion_enviada") return ["generate_lead", datos];
  const abrir = evento.match(/^cotizacion_abrir_(.+)$/);
  if (abrir) return ["cotizacion_abrir", { ...datos, origen: abrir[1] }];
  return [evento, datos];
}

const EVENTOS_META: Record<string, string> = {
  cotizacion_enviada: "Lead",
  reunion_agendada: "Schedule",
  agendar_clic: "Contact",
  whatsapp_clic: "Contact",
};

// Señales de comportamiento (scroll y clics en general). Van solo a Google Analytics: son muchas y Vercel cobra por evento.
export function medirComportamiento(evento: string, datos: Datos) {
  if (window.gtag && sePuedeMedir()) window.gtag("event", evento, datos);
}

export function medir(evento: string, datos: Datos = {}) {
  if (!sePuedeMedir()) return;
  track(evento, datos);
  if (window.gtag) window.gtag("event", ...paraGA4(evento, datos));
  if (window.fbq && EVENTOS_META[evento]) window.fbq("track", EVENTOS_META[evento]);
  window.clarity?.("event", evento);
}
