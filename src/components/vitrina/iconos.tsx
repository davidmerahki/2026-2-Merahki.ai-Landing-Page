import type { Icono } from "@/content/vitrina/types";

// Íconos de línea propios (14-dic-2026), dibujados para la versión oscura del ecosistema. Nada de librerías de
// íconos de otras marcas. 24 × 24, trazo del color del texto.
const P: Record<Icono, string> = {
  reloj: "M12 7v5l3 2 M21 12a9 9 0 1 1-18 0a9 9 0 0 1 18 0",
  chat: "M4 5h16v11H9l-5 4z M8 9.5h8 M8 12.5h5",
  catalogo: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z",
  persona: "M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8z M4 21c.8-4 4-6 8-6s7.2 2 8 6",
  idioma: "M21 12a9 9 0 1 1-18 0a9 9 0 0 1 18 0 M3 12h18 M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9 M12 3c-2.5 2.6-3.7 5.6-3.7 9s1.2 6.4 3.7 9",
  fuente: "M6 3h8l4 4v14H6z M14 3v4h4 M9 14l2 2 4-4",
  pago: "M3 6h18v12H3z M3 10h18 M7 15h4",
  cuenta: "M3 10l9-6 9 6 M5 10v8 M9.7 10v8 M14.3 10v8 M19 10v8 M3 20h18",
  alerta: "M6 16V11a6 6 0 1 1 12 0v5l2 2H4z M10 21h4",
  mensaje: "M21 3L3 10.5l7 2.5 2.5 7z M10 13l5-5",
  credencial: "M12 14a5 5 0 1 0 0-10a5 5 0 0 0 0 10z M8.5 12.5L7 21l5-2.5 5 2.5-1.5-8.5",
  calendario: "M4 6h16v15H4z M4 10h16 M8 3v5 M16 3v5 M8 14h3",
  grupo: "M9 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7z M2.5 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5 M16 4.3a3.5 3.5 0 0 1 0 6.4 M18 14.8c1.9.8 3.1 2.6 3.5 5.2",
  grafica: "M4 20V4 M4 20h16 M8 16v-4 M12 16V8 M16 16v-6",
  capas: "M12 3l9 5-9 5-9-5z M3 13l9 5 9-5",
  escudo: "M12 3l8 3v6c0 4.5-3.4 7.8-8 9c-4.6-1.2-8-4.5-8-9V6z M9 12l2 2 4-4",
  ruta: "M6 19a2 2 0 1 0 0-4a2 2 0 0 0 0 4z M18 9a2 2 0 1 0 0-4a2 2 0 0 0 0 4z M8 17h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6",
  conexion: "M9 15l6-6 M10.5 6.5l1.8-1.8a4 4 0 0 1 5.7 5.7l-1.8 1.8 M13.5 17.5l-1.8 1.8a4 4 0 0 1-5.7-5.7l1.8-1.8",
  lista: "M9 6h11 M9 12h11 M9 18h11 M4.5 6h.01 M4.5 12h.01 M4.5 18h.01",
  tienda: "M4 9l1.5-5h13L20 9z M5 9v11h14V9 M10 20v-5h4v5",
  // Subir documentos (merahki Vasari, 16-dic-2026): flecha hacia arriba sobre una bandeja.
  subir: "M12 15V4 M8 8l4-4 4 4 M4 14v6h16v-6",
};

export function Ico({ n, className }: { n: Icono; className?: string }) {
  return (
    <svg className={className ? `vt-ico ${className}` : "vt-ico"} viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {P[n].split(" M").map((d, i) => <path key={i} d={i === 0 ? d : `M${d}`} />)}
    </svg>
  );
}
