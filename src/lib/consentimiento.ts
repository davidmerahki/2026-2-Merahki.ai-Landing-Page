// Consentimiento para las cookies de medición de merahki.ai (26-nov-2026; Google Analytics desde el 22-dic-2026).
// Ley 1581 de 2012 y Decreto 1377 de 2013: el permiso tiene que ser previo, expreso e informado.
// Por eso HubSpot, Google Analytics y las demás herramientas con cookies no se cargan hasta que la persona elige «Aceptar» en el aviso.
// La decisión vive en una cookie propia y necesaria (`merahki-cookies`), con la versión del aviso y la fecha.
// Si el aviso cambia de fondo, sube el número de VERSION_AVISO y el sitio vuelve a preguntarle a todo el mundo.
import { CLARITY_ID, GA4_ID, LINKEDIN_ID, META_PIXEL_ID } from "@/lib/medicion";

export type Decision = "aceptadas" | "rechazadas";

export const COOKIE_CONSENTIMIENTO = "merahki-cookies";
// Activar LinkedIn, Meta o Clarity cambia la versión sola: el permiso anterior no los cubría.
export const VERSION_AVISO = `v2${LINKEDIN_ID && "-linkedin"}${META_PIXEL_ID && "-meta"}${CLARITY_ID && "-clarity"}`;
const DURACION_SEGUNDOS = 60 * 60 * 24 * 180; // 6 meses, igual que las cookies principales de HubSpot

// Eventos de ventana: el aviso avisa la decisión y el pie de página pide abrir el aviso otra vez.
export const EVENTO_DECISION = "merahki:cookies-decision";
export const EVENTO_ABRIR = "merahki:cookies-abrir";

// Cookies que ponen las herramientas con permiso: HubSpot, Google Analytics, LinkedIn, Meta y Clarity.
const COOKIES_CON_PERMISO = [
  "__hstc", "hubspotutk", "__hssc", "__hssrc",
  "_ga", `_ga_${GA4_ID.replace(/^G-/, "")}`,
  "li_fat_id",
  "_fbp", "_fbc",
  "_clck", "_clsk",
];

declare global {
  interface Window {
    _hsq?: unknown[][];
    _hsp?: unknown[][];
    disableHubSpotCookieBanner?: boolean;
  }
}

export function leerDecision(): Decision | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(/(?:^|;\s*)merahki-cookies=([^;]+)/);
  if (!m) return null;
  const [version, decision] = decodeURIComponent(m[1]).split(".");
  if (version !== VERSION_AVISO) return null;
  return decision === "aceptadas" || decision === "rechazadas" ? decision : null;
}

export function guardarDecision(decision: Decision) {
  const fecha = new Date().toISOString().slice(0, 10);
  const segura = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE_CONSENTIMIENTO}=${VERSION_AVISO}.${decision}.${fecha}; path=/; max-age=${DURACION_SEGUNDOS}; SameSite=Lax${segura}`;
  window.dispatchEvent(new CustomEvent<Decision>(EVENTO_DECISION, { detail: decision }));
}

export function abrirAvisoCookies() {
  window.dispatchEvent(new Event(EVENTO_ABRIR));
}

// Borra esas cookies en el dominio actual y en el dominio raíz (las herramientas las ponen en .merahki.ai).
export function borrarCookiesConPermiso() {
  const host = window.location.hostname;
  const partes = host.split(".");
  const dominios = ["", host, "." + host];
  if (partes.length > 2) dominios.push("." + partes.slice(-2).join("."));
  for (const nombre of COOKIES_CON_PERMISO) {
    for (const d of dominios) {
      document.cookie = `${nombre}=; path=/; max-age=0${d ? "; domain=" + d : ""}`;
    }
  }
}
