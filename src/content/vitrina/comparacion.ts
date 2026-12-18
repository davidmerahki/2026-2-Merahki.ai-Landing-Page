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
      pantalla: { src: DEMO("tiz-recomendacion"), alt: "Conversación de ejemplo en la que merahki Tiziano recomienda un curso, y al lado se ve qué documentos consultó" },
    },
    durero: {
      equipo: "Educación continua, facultades y tesorería",
      donde: "Un portal en el dominio de tu institución",
      conecta: "Tu LMS, tu CRM, tu pasarela de pago y POK",
      produccion: "Desde el tercer mes",
      pantalla: { src: DEMO("dur-portada"), alt: "Portada de ejemplo del portal de aprendizaje de una universidad ficticia, con el video de un curso" },
    },
    forli: {
      equipo: "Tutores y coordinación académica",
      donde: "Lista del día, ficha de cada estudiante e informe semanal",
      conecta: "Tu LMS y tu CRM",
      produccion: "Desde el tercer mes",
      pantalla: { src: DEMO("for-lista-del-dia"), alt: "Lista del día de un tutor de ejemplo con las personas que necesitan ayuda" },
    },
    vasari: {
      equipo: "Docentes, expertos y diseño de cursos",
      donde: "Una plataforma web para los equipos que crean cursos",
      conecta: "Tu LMS, merahki Durero y POK",
      produccion: "Desde el tercer mes",
      pantalla: { src: DEMO("vas-curso-armado"), alt: "Lección de ejemplo armada por merahki Vasari, con la presentación y la lámina, o los minutos de la grabación, de donde sale cada parte" },
    },
  },
  en: {
    tiziano: {
      equipo: "Admissions",
      donde: "WhatsApp, website and email",
      conecta: "Your CRM and merahki Durero",
      produccion: "From the third month",
      pantalla: { src: DEMO("tiz-recomendacion"), alt: "Sample conversation in which merahki Tiziano recommends a course, next to the documents it checked (screen in Spanish)" },
    },
    durero: {
      equipo: "Continuing education, schools and treasury",
      donde: "A portal on your institution's domain",
      conecta: "Your LMS, your CRM, your payment gateway and POK",
      produccion: "From the third month",
      pantalla: { src: DEMO("dur-portada"), alt: "Sample home page of the learning portal of a fictional university, with a course video (screen in Spanish)" },
    },
    forli: {
      equipo: "Tutors and academic coordination",
      donde: "Daily list, a record for each student and a weekly report",
      conecta: "Your LMS and your CRM",
      produccion: "From the third month",
      pantalla: { src: DEMO("for-lista-del-dia"), alt: "A sample tutor's daily list with the people who need help (screen in Spanish)" },
    },
    vasari: {
      equipo: "Instructors, subject experts and course design",
      donde: "A web platform for the teams that create courses",
      conecta: "Your LMS, merahki Durero and POK",
      produccion: "From the third month",
      pantalla: { src: DEMO("vas-curso-armado"), alt: "Sample lesson built by merahki Vasari, with the presentation and slide, or the minutes of the recording, each part comes from (screen in Spanish)" },
    },
  },
};
