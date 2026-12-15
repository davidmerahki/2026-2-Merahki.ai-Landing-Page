import type { Producto } from "../ecosistema";
import type { Imagen, Lang } from "../paginas/types";

// Comparación de los tres productos al final de las cuatro páginas oscuras (14-dic-2026). Qué hace cada uno sale de
// PRODUCTOS en src/content/ecosistema.ts. Aquí van las demás filas. Los tres salen a producción en el tercer mes.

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

const D = "/paginas/ecosistema/demo";

export const COMPARACION: Record<Lang, Record<Producto, Record<FilaComparacion, string> & { pantalla: Imagen }>> = {
  es: {
    tiziano: {
      equipo: "Admisiones",
      donde: "WhatsApp, página web y correo",
      conecta: "Tu CRM y merahki Durero",
      produccion: "Desde el tercer mes",
      pantalla: { src: `${D}/tiz-recomendacion.webp`, alt: "Conversación de ejemplo en la que merahki Tiziano recomienda un curso y muestra la fuente de cada dato" },
    },
    durero: {
      equipo: "Educación continua, facultades y tesorería",
      donde: "Una tienda en el dominio de tu institución",
      conecta: "Tu LMS, tu CRM, tu pasarela de pago y POK",
      produccion: "Desde el tercer mes",
      pantalla: { src: `${D}/dur-catalogo.webp`, alt: "Tienda de ejemplo con el catálogo de microcredenciales de una universidad ficticia" },
    },
    forli: {
      equipo: "Tutores y coordinación académica",
      donde: "Lista del día, ficha de cada estudiante e informe semanal",
      conecta: "Tu LMS y tu CRM",
      produccion: "Desde el tercer mes",
      pantalla: { src: `${D}/for-lista-del-dia.webp`, alt: "Lista del día de un tutor de ejemplo con las personas que necesitan ayuda" },
    },
  },
  en: {
    tiziano: {
      equipo: "Admissions",
      donde: "WhatsApp, website and email",
      conecta: "Your CRM and merahki Durero",
      produccion: "From the third month",
      pantalla: { src: `${D}/tiz-recomendacion.webp`, alt: "Sample conversation in which merahki Tiziano recommends a course and shows the source of each fact (screen in Spanish)" },
    },
    durero: {
      equipo: "Continuing education, schools and treasury",
      donde: "A store on your institution's domain",
      conecta: "Your LMS, your CRM, your payment gateway and POK",
      produccion: "From the third month",
      pantalla: { src: `${D}/dur-catalogo.webp`, alt: "Sample store with the micro-credential catalog of a fictional university (screen in Spanish)" },
    },
    forli: {
      equipo: "Tutors and academic coordination",
      donde: "Daily list, a record for each student and a weekly report",
      conecta: "Your LMS and your CRM",
      produccion: "From the third month",
      pantalla: { src: `${D}/for-lista-del-dia.webp`, alt: "A sample tutor's daily list with the people who need help (screen in Spanish)" },
    },
  },
};
