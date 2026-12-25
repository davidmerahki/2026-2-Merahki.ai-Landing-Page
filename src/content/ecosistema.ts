import type { Lang } from "./paginas/types";

// Ecosistema de productos de merahki.ai (David, 14-dic-2026): merahki Tiziano, merahki Durero y merahki Forlí.
// merahki Vasari se sumó el 16-dic-2026. Desde el 17-dic-2026 (David) el orden en todo el sitio es el de los demos: Tiziano, Durero, Forlí y Vasari.
// Este archivo es el único lugar del sitio con la dirección de cada demo, las capturas y el recorrido del estudiante.
// Lo leen ProductPage (páginas de producto y del ecosistema) y la sección corta de los homes de universidades.
// Fuente: «🚀 merahki.ai/Ecosistema de productos (2026-12-14)/README.md» en el vault. Si cambia un nombre o una función, se cambia allá primero.

export type Producto = "vasari" | "tiziano" | "durero" | "forli";

/** Reunión de 30 minutos con merahki.ai (la misma del menú y de ProductPage). */
export const MEETING = "https://meetings.hubspot.com/david5040?uuid=26d4db2a-ff58-48ff-be04-a74d169db651";

/**
 * Dirección pública de cada demo. Cuando David apruebe publicar uno, se pega aquí su URL (https://…) y cambian solos
 * todos los botones «Ver el demo» en los dos idiomas. Con null, el botón lleva a agendar una reunión para verlo.
 */
export const DEMO_URL: Record<Producto, string | null> = {
  // Vasari: en línea desde el 16-dic-2026, con el visto bueno de David.
  vasari: "https://merahki-vasari.vercel.app",
  tiziano: "https://merahki-tiziano.vercel.app",
  durero: "https://merahki-durero.vercel.app",
  forli: "https://merahki-forli.vercel.app",
};

/** Demo sencillo para la página de cada producto: el mismo demo en ?modo=web, dentro de un iframe (sexta vuelta). */
export function demoWeb(producto: Producto): string | null {
  const url = DEMO_URL[producto];
  return url ? `${url.replace(/\/$/, "")}/?modo=web` : null;
}

/** Demos comprobados que abren el recorrido desde el primer paso con ?recorrido=1. Un producto se agrega aquí después de probarlo. */
const CON_RECORRIDO: Producto[] = ["tiziano"];

/** Demo completo, el que se abre en otra pestaña. Donde se puede, empieza con el recorrido guiado. */
export function demoCompleto(producto: Producto): string | null {
  const url = DEMO_URL[producto];
  if (!url) return null;
  return CON_RECORRIDO.includes(producto) ? `${url.replace(/\/$/, "")}/?recorrido=1` : url;
}

export function botonDemo(producto: Producto, lang: Lang): { texto: string; href: string; publico: boolean } {
  const url = DEMO_URL[producto];
  if (url) return { texto: lang === "es" ? "Ver el demo" : "See the demo", href: url, publico: true };
  return { texto: lang === "es" ? "Ver el demo en una reunión" : "See the demo in a meeting", href: MEETING, publico: false };
}

export interface FichaProducto {
  nombre: string;
  /** Lo que logra la institución con el producto: el titular de la tarjeta. */
  promesa: string;
  /** Qué es, en una línea. */
  que: string;
  /** Qué hace, para la tarjeta. */
  texto: string;
  href: string;
  enlace: string;
  imagen: { src: string; alt: string };
}

/** Las imágenes de los productos son las capturas -v8 de los demos (FutureNow University). Van con la ruta escrita porque importar DEMO
 * de vitrina/util.ts crearía una importación circular: si cambia la versión en ese archivo, cambia también aquí. */
const C = "/paginas/ecosistema";

export const PRODUCTOS: Record<Lang, Record<Producto, FichaProducto>> = {
  es: {
    tiziano: {
      nombre: "merahki Tiziano",
      promesa: "Atiende, responde y vende a cada persona interesada en tus programas, las 24 horas, los 7 días",
      que: "Agente de inteligencia artificial para admisiones",
      texto: "Contesta por WhatsApp y en la web con tu información oficial, recomienda un programa, envía el enlace de inscripción y le pasa cada contacto a admisiones.",
      href: "/es/merahki-tiziano",
      enlace: "Ver merahki Tiziano",
      imagen: { src: `${C}/demo/tiz-recomendacion-v8.webp`, alt: "Conversación en la que merahki Tiziano recomienda un curso con la información oficial del catálogo" },
    },
    durero: {
      nombre: "merahki Durero",
      promesa: "Vende en línea tus cursos, diplomados y microcredenciales con la marca de tu institución",
      que: "E-commerce de marca blanca para tu oferta académica",
      texto: "La persona elige el programa, paga y queda inscrita en tu LMS. El dinero llega a la cuenta de tu institución.",
      href: "/es/merahki-durero",
      enlace: "Ver merahki Durero",
      imagen: { src: `${C}/demo/dur-portada-v8.webp`, alt: "E-commerce de una universidad de ejemplo con el curso destacado y el menú de Cursos, Mi ruta, Bienestar y Mi perfil" },
    },
    forli: {
      nombre: "merahki Forlí",
      promesa: "Detecta a tiempo a cada estudiante que se atrasa y ayúdale a terminar",
      que: "Seguimiento de cada estudiante",
      texto: "Le dice a cada tutor a quién contactar hoy y por qué, y prepara el mensaje que una persona del equipo aprueba.",
      href: "/es/merahki-forli",
      enlace: "Ver merahki Forlí",
      imagen: { src: `${C}/demo/for-lista-del-dia-v8.webp`, alt: "Lista del día de un tutor con los estudiantes que necesitan ayuda y la razón de cada alerta" },
    },
    vasari: {
      nombre: "merahki Vasari",
      promesa: "Convierte tus documentos en la primera versión de un curso virtual en cuestión de horas",
      que: "Plataforma para crear cursos con tus documentos",
      texto: "Sube tus documentos y recibe el curso por competencias, con la fuente de cada lección, listo para que tu experto lo revise y lo apruebe.",
      href: "/es/merahki-vasari",
      enlace: "Ver merahki Vasari",
      imagen: { src: `${C}/demo/vas-curso-armado.webp`, alt: "Lección de ejemplo armada por merahki Vasari, con la presentación y la lámina, o los minutos de la grabación, de donde sale cada parte" },
    },
  },
  en: {
    tiziano: {
      nombre: "merahki Tiziano",
      promesa: "Answer and sell to everyone interested in your programs, 24 hours a day, 7 days a week",
      que: "AI agent for admissions",
      texto: "It answers on WhatsApp and on your website with your official information, recommends a program, sends the enrollment link and hands each contact to admissions.",
      href: "/merahki-tiziano",
      enlace: "See merahki Tiziano",
      imagen: { src: `${C}/demo/tiz-recomendacion-v8.webp`, alt: "Conversation in which merahki Tiziano recommends a course with the official catalog information (screen in Spanish)" },
    },
    durero: {
      nombre: "merahki Durero",
      promesa: "Sell your courses, diploma programs and micro-credentials online under your institution's brand",
      que: "White-label e-commerce for your academic offering",
      texto: "The person chooses the program, pays and is enrolled in your LMS. The money goes to your institution's account.",
      href: "/merahki-durero",
      enlace: "See merahki Durero",
      imagen: { src: `${C}/demo/dur-portada-v8.webp`, alt: "Online store of a sample university with the featured course and the Courses, My path, Wellbeing and My profile menu (screen in Spanish)" },
    },
    forli: {
      nombre: "merahki Forlí",
      promesa: "Spot every student who falls behind in time and help them finish",
      que: "Tracking for every student",
      texto: "It tells each tutor whom to contact today and why, and drafts the message a person on the team approves.",
      href: "/merahki-forli",
      enlace: "See merahki Forlí",
      imagen: { src: `${C}/demo/for-lista-del-dia-v8.webp`, alt: "A tutor's daily list with the students who need help and the reason for each alert (screen in Spanish)" },
    },
    vasari: {
      nombre: "merahki Vasari",
      promesa: "Turn your documents into the first version of an online course in a matter of hours",
      que: "Platform for creating courses from your documents",
      texto: "Upload your documents and get a competency-based course, with the source of each lesson, ready for your expert to review and approve.",
      href: "/merahki-vasari",
      enlace: "See merahki Vasari",
      imagen: { src: `${C}/demo/vas-curso-armado.webp`, alt: "Sample lesson built by merahki Vasari, with the presentation and slide, or the minutes of the recording, each part comes from (screen in Spanish)" },
    },
  },
};

export interface PasoRuta {
  titulo: string;
  texto: string;
  /** Con qué se hace. POK va sin enlace de producto y con su logo. */
  piezas: { nombre: string; href: string }[];
}

/** Los seis pasos del recorrido completo, en el orden del README. */
export const RUTA: Record<Lang, PasoRuta[]> = {
  es: [
    { titulo: "Pregunta", texto: "La persona escribe por WhatsApp o en la web y recibe respuesta en el momento.", piezas: [{ nombre: "merahki Tiziano", href: "/es/merahki-tiziano" }] },
    { titulo: "Compra", texto: "Escoge el programa, paga y queda inscrita.", piezas: [{ nombre: "merahki Durero", href: "/es/merahki-durero" }] },
    { titulo: "Estudia", texto: "Entra al curso en el LMS de tu institución o en el LMS merahki.ai.", piezas: [{ nombre: "merahki model", href: "/es/merahki-model" }, { nombre: "merahki learn", href: "/es/merahki-learn" }, { nombre: "LMS merahki.ai", href: "/es/lms" }] },
    { titulo: "Termina", texto: "Recibe ayuda cuando se atrasa.", piezas: [{ nombre: "merahki Forlí", href: "/es/merahki-forli" }] },
    { titulo: "Certifica", texto: "Recibe una credencial verificable que dice qué competencia certifica.", piezas: [{ nombre: "POK", href: "/es/certification" }] },
    { titulo: "Vuelve", texto: "Recibe el siguiente programa de su ruta. Forlí avisa, Tiziano atiende y Durero cobra.", piezas: [{ nombre: "merahki Forlí", href: "/es/merahki-forli" }, { nombre: "merahki Tiziano", href: "/es/merahki-tiziano" }, { nombre: "merahki Durero", href: "/es/merahki-durero" }] },
  ],
  en: [
    { titulo: "Ask", texto: "The person writes on WhatsApp or on the website and gets an answer right away.", piezas: [{ nombre: "merahki Tiziano", href: "/merahki-tiziano" }] },
    { titulo: "Buy", texto: "They choose the program, pay and are enrolled.", piezas: [{ nombre: "merahki Durero", href: "/merahki-durero" }] },
    { titulo: "Study", texto: "They take the course in your institution's LMS or in the merahki.ai LMS.", piezas: [{ nombre: "merahki model", href: "/merahki-model" }, { nombre: "merahki learn", href: "/merahki-learn" }, { nombre: "merahki.ai LMS", href: "/lms" }] },
    { titulo: "Finish", texto: "They get help when they fall behind.", piezas: [{ nombre: "merahki Forlí", href: "/merahki-forli" }] },
    { titulo: "Certify", texto: "They receive a verifiable credential that states which competency it certifies.", piezas: [{ nombre: "POK", href: "/certification" }] },
    { titulo: "Return", texto: "They receive the next program in their path. Forlí notifies, Tiziano answers and Durero handles the payment.", piezas: [{ nombre: "merahki Forlí", href: "/merahki-forli" }, { nombre: "merahki Tiziano", href: "/merahki-tiziano" }, { nombre: "merahki Durero", href: "/merahki-durero" }] },
  ],
};
