"use client";

// Medición del sitio (22-dic-2026). Tres trabajos:
// 1. Vercel Analytics para todas las visitas, sin cookies.
// 2. Google Analytics (y LinkedIn, Meta y Clarity, si tienen ID) después de que la persona acepta el aviso.
// 3. Escuchar los clics que importan para ventas en todo el sitio, sin tocar cada botón,
//    y en Google Analytics el scroll por tramos y los demás clics.
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/react";
import { AGENDAR } from "@/lib/agendar";
import { EVENTO_DECISION, leerDecision, type Decision } from "@/lib/consentimiento";
import {
  EVENTO_MEDIR,
  cargarHerramientasConPermiso,
  esDelEquipo,
  medir,
  medirComportamiento,
  sePuedeMedir,
} from "@/lib/medicion";

const RUTAS_AGENDA: string[] = Object.values(AGENDAR);

function eventoDelEnlace(href: string): string | null {
  if (href.startsWith("mailto:")) return "correo_clic";
  if (href.startsWith("tel:")) return "telefono_clic";
  let host: string;
  let ruta: string;
  try {
    ({ hostname: host, pathname: ruta } = new URL(href));
  } catch {
    return null;
  }
  if (host === "meetings.hubspot.com") return "agendar_clic";
  if (host === window.location.hostname && RUTAS_AGENDA.includes(ruta)) return "agendar_clic";
  if (host === "wa.me" || host.endsWith("whatsapp.com")) return "whatsapp_clic";
  if (host.endsWith("hsforms.com")) return "formulario_externo_clic";
  return null;
}

function ubicacionDe(enlace: Element): string {
  if (enlace.closest("header, nav")) return "menu";
  if (enlace.closest("footer")) return "pie";
  return enlace.closest("section[id]")?.id || "contenido";
}

// Qué se pulsó y a dónde lleva. Nunca incluye lo que la persona escribe, ni correos, teléfonos o parámetros de la URL.
function datosDelClic(boton: Element) {
  const texto = (boton.getAttribute("aria-label") || boton.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
  const enlace = boton instanceof HTMLAnchorElement ? boton : null;
  let destino = "boton";
  if (enlace?.protocol.startsWith("http")) {
    destino = (enlace.host === window.location.host ? "" : enlace.host) + enlace.pathname;
  } else if (enlace) {
    destino = enlace.protocol;
  }
  return { texto: /[@]|\d{7}/.test(texto) ? destino : texto, destino: destino.slice(0, 100), ubicacion: ubicacionDe(boton) };
}

const TRAMOS = [25, 50, 75]; // El 90 % ya lo registra la medición mejorada de Google Analytics.

export default function Medicion() {
  const pathname = usePathname();

  useEffect(() => {
    let pendientes = TRAMOS;
    const alBajar = () => {
      const alto = document.documentElement.scrollHeight;
      const visto = (100 * (window.scrollY + window.innerHeight)) / alto;
      pendientes.filter((t) => visto >= t).forEach((t) => medirComportamiento("scroll_tramo", { tramo: String(t) }));
      pendientes = pendientes.filter((t) => visto < t);
      if (!pendientes.length) window.removeEventListener("scroll", alBajar);
    };
    window.addEventListener("scroll", alBajar, { passive: true });
    return () => window.removeEventListener("scroll", alBajar);
  }, [pathname]);

  useEffect(() => {
    const aplicar = (decision: Decision | null) => {
      if (decision === "aceptadas" && sePuedeMedir()) cargarHerramientasConPermiso();
    };
    aplicar(leerDecision());

    const alDecidir = (e: Event) => aplicar((e as CustomEvent<Decision>).detail);
    const alMedir = (e: Event) => medir((e as CustomEvent<string>).detail);
    const alHacerClic = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const boton = e.target.closest("a[href], button, summary");
      // Los botones del aviso de cookies no se miden: la decisión es de la persona.
      if (boton && !boton.closest('[aria-labelledby="aviso-cookies-titulo"]')) {
        medirComportamiento("clic_boton", datosDelClic(boton));
      }
      const enlace = e.target.closest<HTMLAnchorElement>("a[href]");
      const evento = enlace && eventoDelEnlace(enlace.href);
      if (!evento) return;
      medir(evento, { ubicacion: ubicacionDe(enlace) });
    };

    window.addEventListener(EVENTO_DECISION, alDecidir);
    window.addEventListener(EVENTO_MEDIR, alMedir);
    // En captura, para contar el clic aunque otro script detenga la propagación.
    document.addEventListener("click", alHacerClic, true);
    return () => {
      window.removeEventListener(EVENTO_DECISION, alDecidir);
      window.removeEventListener(EVENTO_MEDIR, alMedir);
      document.removeEventListener("click", alHacerClic, true);
    };
  }, []);

  return <Analytics beforeSend={(evento) => (esDelEquipo() ? null : evento)} />;
}
