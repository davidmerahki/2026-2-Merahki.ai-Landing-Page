"use client";

// Medición del sitio (22-dic-2026). Tres trabajos:
// 1. Vercel Analytics para todas las visitas, sin cookies.
// 2. Google Analytics (y Meta y Clarity, si tienen ID) después de que la persona acepta el aviso.
// 3. Escuchar los clics que importan para ventas en todo el sitio, sin tocar cada botón.
import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { EVENTO_DECISION, leerDecision, type Decision } from "@/lib/consentimiento";
import {
  EVENTO_MEDIR,
  cargarHerramientasConPermiso,
  esDelEquipo,
  medir,
  sePuedeMedir,
} from "@/lib/medicion";

function eventoDelEnlace(href: string): string | null {
  if (href.startsWith("mailto:")) return "correo_clic";
  if (href.startsWith("tel:")) return "telefono_clic";
  let host: string;
  try {
    host = new URL(href).hostname;
  } catch {
    return null;
  }
  if (host === "meetings.hubspot.com") return "agendar_clic";
  if (host === "wa.me" || host.endsWith("whatsapp.com")) return "whatsapp_clic";
  if (host.endsWith("hsforms.com")) return "formulario_externo_clic";
  return null;
}

function ubicacionDe(enlace: Element): string {
  if (enlace.closest("header, nav")) return "menu";
  if (enlace.closest("footer")) return "pie";
  return enlace.closest("section[id]")?.id || "contenido";
}

export default function Medicion() {
  useEffect(() => {
    const aplicar = (decision: Decision | null) => {
      if (decision === "aceptadas" && sePuedeMedir()) cargarHerramientasConPermiso();
    };
    aplicar(leerDecision());

    const alDecidir = (e: Event) => aplicar((e as CustomEvent<Decision>).detail);
    const alMedir = (e: Event) => medir((e as CustomEvent<string>).detail);
    const alHacerClic = (e: MouseEvent) => {
      const enlace = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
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
