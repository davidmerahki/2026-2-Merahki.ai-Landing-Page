import type { Vitrina } from "./types";
import { DEMO, FOTO, VIDEO } from "./util";

// merahki Vasari en modo oscuro (16-dic-2026). Los textos aprobados siguen en src/content/paginas/merahki-vasari-*.ts.
// Cifra del mosaico: solo los tres meses del plan. «En horas» no se vuelve número: depende de los documentos.
// Mientras el demo no tenga URL (DEMO_URL.vasari en null), la sección «probar» no se pinta y «El demo» lleva a #demo.

const PORTADA = { video: VIDEO("vas"), foto: FOTO("vas-hero").src, fotoMovil: FOTO("vas-hero").movil, enfoque: "74% 40%" };

export const vitrina: Record<"es" | "en", Vitrina> = {
  es: {
    nombre: "merahki Vasari",
    producto: "vasari",
    portada: { ...PORTADA, alt: "Una diseñadora instruccional trabaja de noche frente al portátil, con documentos impresos sobre la mesa" },
    subnav: [
      { href: "#probar", texto: "El demo" },
      { href: "#funciones", texto: "Funciones" },
      { href: "#implementacion", texto: "Implementación" },
      { href: "#preguntas", texto: "Preguntas" },
    ],
    resaltar: ["recibes el curso con diseño por competencias", "merahki Vasari pregunta lo que falta, arma el curso y la docente lo aprueba antes de publicarlo", "Contigo definimos cuáles entran en la primera versión"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "revelar",
        pantalla: { src: DEMO("VAS_REVELAR"), alt: "VAS_ALT_REVELAR_ES" },
        celular: { src: DEMO("VAS_REVELAR_CEL"), alt: "VAS_ALT_REVELAR_CEL_ES" },
        pie: "Datos de ejemplo de una universidad ficticia. En el demo, el armado va acelerado.",
      },
      { t: "bloque", tipo: "tabla" },
      {
        t: "mosaico",
        kicker: "De un vistazo",
        titulo: "merahki Vasari arma el curso con tus documentos y tu experto decide qué se publica",
        items: [
          { t: "foto", grande: true, img: { ...FOTO("vas-docente"), alt: "Un profesor revisa un curso en el portátil con un lápiz en la mano", enfoque: "50% 35%" }, titulo: "Tu experto revisa y aprueba", texto: "Lee el curso armado, ajusta lo que haga falta y aprueba cada módulo." },
          { t: "cifra", icono: "calendario", valor: "3 meses", texto: "desde el levantamiento de procesos hasta la producción" },
          { t: "texto", icono: "fuente", titulo: "Cada lección muestra su fuente", texto: "El documento y la página de donde sale." },
          { t: "foto", img: { ...FOTO("vas-empresa"), alt: "Una líder de formación de una empresa manufacturera revisa un archivador de manuales junto al portátil, de noche", enfoque: "50% 30%" }, titulo: "Las empresas crean cursos con sus manuales de procesos", texto: "Por ejemplo, la inducción de su personal o un curso para sus clientes." },
          { t: "texto", icono: "alerta", titulo: "Lo que falta se marca", texto: "Aparece como «Falta en tus documentos» y lo completa tu experto." },
          { t: "texto", icono: "ruta", titulo: "Diseño por competencias", texto: "Resultados de aprendizaje, evidencias y rúbrica, como en el merahki model." },
          { t: "texto", icono: "conexion", titulo: "Se publica en tu LMS", texto: "SCORM o xAPI, el LMS merahki.ai o un enlace." },
          { t: "texto", icono: "credencial", titulo: "Credencial con POK", texto: "POK emite la credencial cuando la persona aprueba la evaluación." },
        ],
      },
      { t: "bloque", tipo: "funciones", iconos: ["subir", "chat", "ruta", "lista", "catalogo", "capas", "fuente", "persona", "cuenta", "conexion", "credencial", "idioma", "alerta", "grupo", "escudo"] },
      {
        t: "galeria",
        kicker: "Pantallas del demo",
        titulo: "VAS_GALERIA_TITULO_ES",
        pie: "Datos de ejemplo de una universidad ficticia.",
        items: [],
      },
      {
        t: "probar", id: "probar", kicker: "Demo interactivo",
        titulo: "El demo de merahki Vasari muestra cómo los documentos de una docente se convierten en un curso de Power BI",
        texto: "Sube los documentos de ejemplo, responde lo que pregunta merahki Vasari, mira cómo arma el curso y apruébalo como lo haría tu experto. El demo completo, el que mostramos en las reuniones, se abre en otra pestaña.",
        pie: "Datos de ejemplo de una universidad ficticia. En el demo, el armado va acelerado.",
        pantalla: { src: DEMO("VAS_REVELAR"), alt: "Vista previa del demo de merahki Vasari" },
        celular: { src: DEMO("VAS_REVELAR_CEL"), alt: "Vista previa del demo de merahki Vasari en el celular" },
      },
      { t: "bloque", tipo: "ruta" },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota", n: 0 },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "comparar", kicker: "Los cuatro productos", titulo: "Cada producto resuelve un paso distinto del recorrido y funciona desde el tercer mes", actual: "vasari" },
      { t: "bloque", tipo: "preguntas", id: "preguntas" },
    ],
  },
  en: {
    nombre: "merahki Vasari",
    producto: "vasari",
    portada: { ...PORTADA, alt: "An instructional designer works at night at a laptop, with printed documents on the desk" },
    subnav: [
      { href: "#try", texto: "The demo" },
      { href: "#features", texto: "Features" },
      { href: "#implementation", texto: "Implementation" },
      { href: "#questions", texto: "Questions" },
    ],
    resaltar: ["you receive the course with competency-based design", "merahki Vasari asks what is missing, builds the course and the instructor approves it before it is published", "We define with you which ones go into the first version"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "revelar",
        pantalla: { src: DEMO("VAS_REVELAR"), alt: "VAS_ALT_REVELAR_EN" },
        celular: { src: DEMO("VAS_REVELAR_CEL"), alt: "VAS_ALT_REVELAR_CEL_EN" },
        pie: "Sample data from a fictional university. Screens in Spanish. In the demo, the build is sped up.",
      },
      { t: "bloque", tipo: "tabla" },
      {
        t: "mosaico",
        kicker: "At a glance",
        titulo: "merahki Vasari builds the course from your documents and your expert decides what gets published",
        items: [
          { t: "foto", grande: true, img: { ...FOTO("vas-docente"), alt: "A professor reviews a course on a laptop, pencil in hand", enfoque: "50% 35%" }, titulo: "Your expert reviews and approves", texto: "They read the built course, adjust what is needed and approve each module." },
          { t: "cifra", icono: "calendario", valor: "3 months", texto: "from mapping your processes to production" },
          { t: "texto", icono: "fuente", titulo: "Every lesson shows its source", texto: "The document and the page it comes from." },
          { t: "foto", img: { ...FOTO("vas-empresa"), alt: "A training lead at a manufacturing company reviews a binder of process manuals next to a laptop, at night", enfoque: "50% 30%" }, titulo: "Companies create courses from their process manuals", texto: "For example, onboarding for their staff or a course for their customers." },
          { t: "texto", icono: "alerta", titulo: "Gaps are flagged", texto: "They show up as «Missing from your documents» and your expert completes them." },
          { t: "texto", icono: "ruta", titulo: "Competency-based design", texto: "Learning outcomes, evidence and a rubric, as in the merahki model." },
          { t: "texto", icono: "conexion", titulo: "Published in your LMS", texto: "SCORM or xAPI, the merahki.ai LMS or a link." },
          { t: "texto", icono: "credencial", titulo: "Credential with POK", texto: "POK issues the credential when the person passes the assessment." },
        ],
      },
      { t: "bloque", tipo: "funciones", iconos: ["subir", "chat", "ruta", "lista", "catalogo", "capas", "fuente", "persona", "cuenta", "conexion", "credencial", "idioma", "alerta", "grupo", "escudo"] },
      {
        t: "galeria",
        kicker: "Demo screens",
        titulo: "VAS_GALERIA_TITULO_EN",
        pie: "Sample data from a fictional university. Screens in Spanish.",
        items: [],
      },
      {
        t: "probar", id: "try", kicker: "Interactive demo",
        titulo: "The merahki Vasari demo shows how an instructor's documents become a Power BI course",
        texto: "Upload the sample documents, answer what merahki Vasari asks, watch it build the course and approve it as your expert would. The demo is in Spanish. The full demo, the one we show in meetings, opens in a new tab.",
        pie: "Sample data from a fictional university. In the demo, the build is sped up.",
        pantalla: { src: DEMO("VAS_REVELAR"), alt: "Preview of the merahki Vasari demo (in Spanish)" },
        celular: { src: DEMO("VAS_REVELAR_CEL"), alt: "Preview of the merahki Vasari demo on a phone (in Spanish)" },
      },
      { t: "bloque", tipo: "ruta" },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota", n: 0 },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "compare", kicker: "The four products", titulo: "Each product handles a different step of the path and runs from the third month", actual: "vasari" },
      { t: "bloque", tipo: "preguntas", id: "questions" },
    ],
  },
};
