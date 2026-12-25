import type { Producto } from "../ecosistema";
import type { Imagen, Lang } from "../paginas/types";
import { DEMO } from "./util";

// Comparación de los productos al final de las páginas oscuras (14-dic-2026; merahki Vasari se sumó el 16-dic y va de cuarto desde el 17-dic). Qué hace cada
// uno sale de PRODUCTOS en src/content/ecosistema.ts. Aquí van las demás filas. Todos salen a producción en el tercer mes.

export type FilaComparacion = "equipo" | "donde" | "conecta" | "produccion";

export const FILAS: Record<Lang, { clave: "hace" | FilaComparacion; etiqueta: string }[]> = {
  es: [
    { clave: "hace", etiqueta: "Qué hace" },
    { clave: "equipo", etiqueta: "Quién lo usa en tu institución" },
    { clave: "donde", etiqueta: "Dónde funciona" },
    { clave: "conecta", etiqueta: "Se conecta con" },
    { clave: "produccion", etiqueta: "En producción" },
  ],
  en: [
    { clave: "hace", etiqueta: "What it does" },
    { clave: "equipo", etiqueta: "Who uses it at your institution" },
    { clave: "donde", etiqueta: "Where it works" },
    { clave: "conecta", etiqueta: "Connects with" },
    { clave: "produccion", etiqueta: "In production" },
  ],
};


export const COMPARACION: Record<Lang, Record<Producto, Record<FilaComparacion, string> & { pantalla: Imagen }>> = {
  es: {
    tiziano: {
      equipo: "Admisiones",
      donde: "WhatsApp, página web y correo",
      conecta: "Tu CRM y merahki Durero",
      produccion: "Desde el tercer mes",
      pantalla: { src: DEMO("tiz-recomendacion-recorte"), alt: "Chat de ejemplo: la persona dice cuánto tiempo tiene y merahki Tiziano le recomienda por dónde empezar" },
    },
    durero: {
      equipo: "Educación continua, facultades y tesorería",
      donde: "Un e-commerce en el dominio de tu institución",
      conecta: "Tu LMS, tu CRM, tu pasarela de pago y POK",
      produccion: "Desde el tercer mes",
      pantalla: { src: DEMO("dur-ficha-recorte"), alt: "Página de un curso de ejemplo con el valor y el botón para inscribirse" },
    },
    forli: {
      equipo: "Dirección de educación continua y coordinación académica",
      donde: "Un tablero en el navegador, de la institución al estudiante",
      conecta: "Tu LMS, tu sistema de inscripción y pago y POK",
      produccion: "Desde el tercer mes",
      pantalla: { src: DEMO("for-tab-portafolio-recorte"), alt: "Matriz de ejemplo del portafolio: cada círculo es un programa, ubicado por inscritos y margen" },
    },
    vasari: {
      equipo: "Docentes, expertos y diseño de cursos",
      donde: "Una plataforma web para los equipos que crean cursos",
      conecta: "Tu LMS, merahki Durero y POK",
      produccion: "Desde el tercer mes",
      pantalla: { src: DEMO("vas-curso-recorte"), alt: "Módulos de un curso de ejemplo armado por merahki Vasari a partir de los documentos de una docente" },
    },
  },
  en: {
    tiziano: {
      equipo: "Admissions",
      donde: "WhatsApp, website and email",
      conecta: "Your CRM and merahki Durero",
      produccion: "From the third month",
      pantalla: { src: DEMO("tiz-recomendacion-recorte"), alt: "Sample chat: the person says how much time they have and merahki Tiziano recommends where to start (screen in Spanish)" },
    },
    durero: {
      equipo: "Continuing education, schools and treasury",
      donde: "An online store on your institution's domain",
      conecta: "Your LMS, your CRM, your payment gateway and POK",
      produccion: "From the third month",
      pantalla: { src: DEMO("dur-ficha-recorte"), alt: "Sample course page with the price and the enroll button (screen in Spanish)" },
    },
    forli: {
      equipo: "Continuing education directors and academic coordination",
      donde: "A dashboard in the browser, from the institution to the student",
      conecta: "Your LMS, your enrollment and payment system and POK",
      produccion: "From the third month",
      pantalla: { src: DEMO("for-tab-portafolio-recorte"), alt: "Sample portfolio matrix: each circle is a program, placed by enrollments and margin (screen in Spanish)" },
    },
    vasari: {
      equipo: "Instructors, subject experts and course design",
      donde: "A web platform for the teams that create courses",
      conecta: "Your LMS, merahki Durero and POK",
      produccion: "From the third month",
      pantalla: { src: DEMO("vas-curso-recorte"), alt: "Modules of a sample course built by merahki Vasari from an instructor's documents (screen in Spanish)" },
    },
  },
};
