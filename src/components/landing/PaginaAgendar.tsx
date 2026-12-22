"use client";

// Página de agenda dentro de merahki.ai (22-dic-2026). El enlace directo de HubSpot abre otro dominio, donde no
// corren nuestras etiquetas ni se sabe si la persona agendó. Aquí el calendario va incrustado: la visita queda
// medida, sirve para retargeting (con permiso de cookies) y la reserva se cuenta como conversión.
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import GlowBackground from "@/components/ui/GlowBackground";
import { MEETING } from "@/content/ecosistema";
import { medir } from "@/lib/medicion";

const COPY = {
  es: {
    titulo: "Agenda una reunión con merahki.ai para diseñar tu programa de formación",
    texto:
      "Elige el día y la hora. Revisamos qué necesita tu institución o empresa y qué servicios aplican: diseño, virtualización, LMS o credenciales verificables con POK.",
    marco: "Calendario para agendar una reunión con merahki.ai",
    respaldo: "Si el calendario no carga,",
    enlace: "ábrelo en HubSpot",
  },
  en: {
    titulo: "Book a meeting with merahki.ai to design your training program",
    texto:
      "Pick a day and time. We review what your institution or company needs and which services apply: design, online course production, LMS or verifiable credentials with POK.",
    marco: "Calendar to book a meeting with merahki.ai",
    respaldo: "If the calendar does not load,",
    enlace: "open it in HubSpot",
  },
};

const ORIGEN_AGENDA = new URL(MEETING).origin;

// La agenda recibe los UTM con los que llegó la persona. Si aceptó las cookies, también el identificador de
// HubSpot, para que la reserva quede en la misma ficha que sus visitas.
function direccionAgenda() {
  const url = new URL(MEETING);
  url.searchParams.set("embed", "true");
  new URLSearchParams(window.location.search).forEach((valor, clave) => {
    if (clave.startsWith("utm_")) url.searchParams.set(clave, valor);
  });
  const utk = document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]+)/);
  if (utk) url.searchParams.set("parentHubspotUtk", utk[1]);
  return url.toString();
}

export default function PaginaAgendar({ lang }: { lang: "es" | "en" }) {
  const t = COPY[lang];
  const pathname = usePathname();
  const [src, setSrc] = useState<string | null>(null);
  const [alto, setAlto] = useState<number | null>(null);

  useEffect(() => {
    setSrc(direccionAgenda());
    let contada = false;
    const alMensaje = (e: MessageEvent) => {
      if (e.origin !== ORIGEN_AGENDA || !e.data || typeof e.data !== "object") return;
      if (typeof e.data.height === "number" && e.data.height > 300) setAlto(Math.ceil(e.data.height));
      if (e.data.meetingBookSucceeded && !contada) {
        contada = true;
        medir("reunion_agendada");
      }
    };
    window.addEventListener("message", alMensaje);
    return () => window.removeEventListener("message", alMensaje);
  }, [pathname]);

  return (
    <section id="agenda" className="relative px-6 pt-32 pb-20">
      <GlowBackground indigoPosition={{ x: "30%", y: "20%" }} rustPosition={{ x: "75%", y: "70%" }} />
      <div className="relative z-10 mx-auto max-w-5xl">
        <h1 className="mx-auto max-w-3xl text-center text-2xl font-bold leading-tight md:text-4xl">{t.titulo}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-center text-white/70">{t.texto}</p>
        <div className="mt-8 overflow-hidden rounded-2xl bg-white">
          {src ? (
            <iframe
              src={src}
              title={t.marco}
              className="block h-[1080px] w-full border-0 md:h-[720px]"
              style={alto ? { height: alto } : undefined}
            />
          ) : (
            <div className="h-[1080px] md:h-[720px]" />
          )}
        </div>
        <p className="mt-4 text-center text-sm text-white/60">
          {t.respaldo}{" "}
          <a href={MEETING} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
            {t.enlace}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
