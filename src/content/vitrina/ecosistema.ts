import type { Vitrina } from "./types";
import { PRODUCTOS, demoCompleto, type Producto } from "../ecosistema";
import { cambios, DEMO, FOTO, piezas, VIDEO } from "./util";
import { pagina as tizEs } from "../paginas/merahki-tiziano-es";
import { pagina as tizEn } from "../paginas/merahki-tiziano-en";
import { pagina as durEs } from "../paginas/merahki-durero-es";
import { pagina as durEn } from "../paginas/merahki-durero-en";
import { pagina as forEs } from "../paginas/merahki-forli-es";
import { pagina as forEn } from "../paginas/merahki-forli-en";
import { pagina as vasEs } from "../paginas/merahki-vasari-es";
import { pagina as vasEn } from "../paginas/merahki-vasari-en";

// Página del ecosistema en modo oscuro (14-dic-2026). Los textos aprobados siguen en src/content/paginas/ecosistema-*.ts.
// El selector reemplaza las tarjetas de producto (#productos) y la historia de Valeria reemplaza el recorrido (#recorrido).
// Valeria es una estudiante de ejemplo y las fotos son de personas ficticias: nunca clientes ni testimonios.
// Orden del 25-dic-2026: problema, selector, plan, historia, demos guiados y el detalle. La historia tiene los seis pasos de Valeria y, al
// final, lo que hace la institución con merahki Vasari. RUTA (src/content/ecosistema.ts) sigue con los seis pasos del estudiante.

/** Entregables de las fases del merahki model que muestran el curso y la credencial (los mismos videos del home). */
const FASE = (lang: "es" | "en", n: number) => `/home-universidades/video/${lang === "es" ? "fases" : "fases-en"}/fase-${n}-poster.webp`;
/** Botón de cada demo guiado. */
const abrir = (lang: "es" | "en", p: Producto) => {
  const nombre = PRODUCTOS[lang][p].nombre;
  return { texto: lang === "es" ? `Abrir el demo de ${nombre}` : `Open the ${nombre} demo (in Spanish)`, href: demoCompleto(p) ?? PRODUCTOS[lang][p].href };
};

const PORTADA = { video: VIDEO("eco"), foto: FOTO("eco-hero").src, fotoMovil: FOTO("eco-hero").movil, enfoque: "66% 45%" };

export const vitrina: Record<"es" | "en", Vitrina> = {
  es: {
    nombre: "Ecosistema merahki.ai",
    portada: { ...PORTADA, alt: "Una mujer escribe una pregunta en el celular, de noche, en la sala de su apartamento" },
    subnav: [
      { href: "#productos", texto: "Productos" },
      { href: "#implementacion", texto: "El plan" },
      { href: "#recorrido", texto: "Recorrido" },
      { href: "#demos", texto: "Demos" },
      { href: "#preguntas", texto: "Preguntas" },
    ],
    resaltar: ["merahki Tiziano responde, merahki Durero inscribe, merahki Forlí mide resultados y merahki Vasari crea el curso con tus documentos", "puedes empezar por uno solo"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "selector",
        id: "productos",
        kicker: "¿Qué necesita tu institución?",
        titulo: "Elige lo que necesita tu institución y mira el producto que lo resuelve",
        pie: "Datos de ejemplo de una universidad ficticia.",
        opciones: [
          {
            etiqueta: "No llenamos los cupos",
            producto: "tiziano",
            titulo: PRODUCTOS.es.tiziano.promesa,
            texto: "Atiende por WhatsApp y en la página web con la información oficial de cada programa, a cualquier hora.",
            pantalla: { src: DEMO("tiz-recomendacion"), alt: "Conversación de ejemplo en la que merahki Tiziano recomienda un curso, y al lado se ve qué documentos consultó" },
            cambios: cambios(tizEs, [0, 2, 3]),
          },
          {
            etiqueta: "Queremos vender en línea",
            producto: "durero",
            titulo: PRODUCTOS.es.durero.promesa,
            texto: "Un e-commerce con la marca de tu institución para microcredenciales, cursos y diplomados. El dinero llega a la cuenta de la institución.",
            pantalla: { src: DEMO("dur-portada"), alt: "Portada de ejemplo del e-commerce, con el video de un curso y el botón para inscribirse" },
            cambios: cambios(durEs, [0, 1, 3]),
          },
          {
            etiqueta: "Decidimos la oferta sin datos",
            producto: "forli",
            titulo: PRODUCTOS.es.forli.promesa,
            texto: "Reúne los ingresos, el margen, la demanda y el avance de cada programa, y llega hasta el estudiante en riesgo.",
            pantalla: { src: DEMO("for-tab-portafolio"), alt: "Matriz de ejemplo del portafolio: cada círculo es un programa, ubicado por inscritos y margen de contribución" },
            cambios: cambios(forEs, [1, 2, 3]),
          },
          {
            etiqueta: "Nuestros cursos tardan meses en salir",
            producto: "vasari",
            titulo: PRODUCTOS.es.vasari.promesa,
            texto: "Diseña el curso por competencias, cada lección dice de qué documento sale y tu experto lo aprueba antes de publicarlo en tu LMS.",
            pantalla: { src: DEMO("vas-curso-armado"), alt: "Lección de ejemplo de un curso de Power BI armado por merahki Vasari: cada parte dice de qué documento sale" },
            cambios: cambios(vasEs, [0, 1, 3]),
          },
        ],
      },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota" },
      {
        t: "historia",
        id: "recorrido",
        kicker: "El recorrido completo",
        titulo: "Seis pasos llevan a Valeria de su primera pregunta a su siguiente curso",
        texto: "Valeria es la estudiante de ejemplo de los demos. En cada paso ves qué le pasa a ella y qué ve tu equipo.",
        pie: "Valeria es una estudiante de ejemplo de una universidad ficticia.",
        etapas: [
          {
            paso: "Pregunta",
            piezas: piezas("es", 1),
            titulo: "Valeria pregunta por WhatsApp y recibe respuesta en el momento, con la información oficial",
            texto: "merahki Tiziano le recomienda empezar por Excel antes de Power BI, con las horas y el precio del catálogo oficial.",
            medio: { src: DEMO("tiz-celular-recomendacion"), alt: "Recomendación de merahki Tiziano en WhatsApp, en el celular de Valeria", celular: true },
          },
          {
            paso: "Compra",
            piezas: piezas("es", 2),
            titulo: "Valeria paga el curso y queda inscrita en el mismo recorrido",
            texto: "Llega a la ficha del curso desde la conversación, paga y recibe su acceso al LMS. En el demo, el pago es simulado.",
            medio: { src: DEMO("dur-inscripcion"), alt: "Inscripción de ejemplo lista, con el comprobante y el acceso al curso" },
          },
          {
            paso: "Estudia",
            piezas: piezas("es", 3),
            titulo: "Valeria estudia en el LMS un curso hecho con el material de la institución",
            texto: "merahki.ai diseña y produce el curso con el material que entrega tu institución. Puede ir en tu LMS o en el LMS merahki.ai.",
            medio: { src: FASE("es", 3), alt: "Curso publicado en el LMS con la lección en video, una práctica de arrastrar y soltar y un escenario ramificado", foto: true },
          },
          {
            paso: "Termina",
            piezas: piezas("es", 4),
            titulo: "merahki Forlí marca a Valeria en riesgo: lleva 7 días sin entrar",
            texto: "Su página muestra las tres señales de riesgo. merahki Forlí propone el mensaje y una persona del equipo lo aprueba antes de enviarlo.",
            medio: { src: DEMO("for-tab-estudiante"), alt: "Página de ejemplo de Valeria con sus tres señales de riesgo y el mensaje que propone merahki Forlí" },
          },
          {
            paso: "Certifica",
            piezas: piezas("es", 5),
            titulo: "POK emite la credencial verificable de Valeria cuando aprueba",
            texto: "La credencial dice qué competencia certifica, y cualquiera puede verificarla.",
            medio: { src: FASE("es", 5), alt: "Credencial verificable de ejemplo emitida con POK", foto: true },
          },
          {
            paso: "Vuelve",
            piezas: piezas("es", 6),
            titulo: "Valeria recibe el siguiente programa de su ruta",
            texto: "merahki Tiziano responde sus dudas y merahki Durero cobra la inscripción.",
            medio: { src: DEMO("dur-ficha"), alt: "Página de un curso de ejemplo en el e-commerce, con el valor y el botón para inscribirse" },
          },
          {
            paso: "Y tu equipo crea el curso",
            piezas: [{ nombre: "merahki Vasari", href: "/es/merahki-vasari" }],
            titulo: "La universidad crea con merahki Vasari el curso de Power BI que sigue en la ruta de Valeria",
            texto: "merahki Vasari arma el curso por competencias con el programa, las presentaciones y la grabación de una clase, y su docente lo aprueba antes de publicarlo.",
            medio: { src: DEMO("vas-curso-armado"), alt: "Lección de ejemplo de un curso de Power BI armado por merahki Vasari: cada parte dice de qué documento sale" },
          },
        ],
      },
      {
        t: "galeria",
        id: "demos",
        kicker: "Demos guiados",
        titulo: "Recorre los cuatro demos en el orden en que los vive un estudiante",
        texto: "Los cuatro usan la misma universidad de ejemplo. En cada uno, una burbuja te sugiere dónde hacer clic, y puedes cerrarla para explorar por tu cuenta.",
        pie: "Datos de ejemplo de una universidad ficticia. El pago y los envíos son simulados.",
        items: [
          { img: { src: DEMO("tiz-panel"), alt: "Cifras de admisiones de ejemplo: conversaciones, contactos con permiso, enlaces de inscripción y programas que la gente pide" }, titulo: "1. merahki Tiziano", texto: "Escribe una pregunta como aspirante y mira la respuesta con la fuente de cada dato. Después abre la conversación como la recibe admisiones.", enlace: abrir("es", "tiziano") },
          { img: { src: DEMO("dur-panel-ventas"), alt: "Panel de ventas de ejemplo con las ventas de los últimos 30 días, los inscritos y los pagos por conciliar" }, titulo: "2. merahki Durero", texto: "Elige un curso, haz el pago simulado y mira la venta en el panel de tu equipo.", enlace: abrir("es", "durero") },
          { img: { src: DEMO("for-tab-institucion"), alt: "Tablero de ejemplo de la dirección de educación continua, con seis indicadores de la institución" }, titulo: "3. merahki Forlí", texto: "Abre el tablero de la dirección, entra a un programa y llega hasta una estudiante en riesgo.", enlace: abrir("es", "forli") },
          { img: { src: DEMO("vas-documentos"), alt: "Los cinco documentos de ejemplo de una docente: el programa del curso, dos presentaciones, la grabación de una clase y un Excel de práctica" }, titulo: "4. merahki Vasari", texto: "Mira los documentos que sube la docente y la lección que sale de ellos, con la fuente de cada parte.", enlace: abrir("es", "vasari") },
        ],
      },
      { t: "bloque", tipo: "tabla" },
      { t: "bloque", tipo: "funciones" },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "comparar", kicker: "Los cuatro productos", titulo: "Cada producto resuelve un paso distinto del recorrido y funciona desde el tercer mes" },
      { t: "bloque", tipo: "preguntas", id: "preguntas" },
    ],
  },
  en: {
    nombre: "merahki.ai ecosystem",
    portada: { ...PORTADA, alt: "A woman types a question on her phone at night in the living room of her apartment" },
    subnav: [
      { href: "#products", texto: "Products" },
      { href: "#implementation", texto: "The plan" },
      { href: "#path", texto: "The path" },
      { href: "#demos", texto: "Demos" },
      { href: "#questions", texto: "Questions" },
    ],
    resaltar: ["merahki Tiziano answers, merahki Durero enrolls, merahki Forlí measures results and merahki Vasari creates the course from your documents", "you can start with one"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "selector",
        id: "products",
        kicker: "What does your institution need?",
        titulo: "Pick what your institution needs and see the product that solves it",
        pie: "Sample data from a fictional university. Screens in Spanish.",
        opciones: [
          {
            etiqueta: "We are not filling our seats",
            producto: "tiziano",
            titulo: PRODUCTOS.en.tiziano.promesa,
            texto: "It answers on WhatsApp and on your website with each program's official information, at any hour.",
            pantalla: { src: DEMO("tiz-recomendacion"), alt: "Sample conversation in which merahki Tiziano recommends a course, next to the documents it checked (screen in Spanish)" },
            cambios: cambios(tizEn, [0, 2, 3]),
          },
          {
            etiqueta: "We want to sell online",
            producto: "durero",
            titulo: PRODUCTOS.en.durero.promesa,
            texto: "An online store under your institution's brand for micro-credentials, courses and diploma programs. The money goes to the institution's account.",
            pantalla: { src: DEMO("dur-portada"), alt: "Sample home page of the online store, with a course video and the enroll button (screen in Spanish)" },
            cambios: cambios(durEn, [0, 1, 3]),
          },
          {
            etiqueta: "We decide our programs without data",
            producto: "forli",
            titulo: PRODUCTOS.en.forli.promesa,
            texto: "It brings together each program's revenue, margin, demand and progress, and drills down to the student at risk.",
            pantalla: { src: DEMO("for-tab-portafolio"), alt: "Sample portfolio matrix: each circle is a program, placed by enrollments and contribution margin (screen in Spanish)" },
            cambios: cambios(forEn, [1, 2, 3]),
          },
          {
            etiqueta: "Our courses take months to launch",
            producto: "vasari",
            titulo: PRODUCTOS.en.vasari.promesa,
            texto: "It designs the course around competencies, each lesson shows which document it comes from and your expert approves it before it is published in your LMS.",
            pantalla: { src: DEMO("vas-curso-armado"), alt: "Sample lesson from a Power BI course built by merahki Vasari: each part shows the document it comes from (screen in Spanish)" },
            cambios: cambios(vasEn, [0, 1, 3]),
          },
        ],
      },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota" },
      {
        t: "historia",
        id: "path",
        kicker: "The full path",
        titulo: "Six steps take Valeria from her first question to her next course",
        texto: "Valeria is the sample student in the demos. At each step you see what happens to her and what your team sees.",
        pie: "Valeria is a sample student at a fictional university. Some screens are in Spanish.",
        etapas: [
          {
            paso: "Ask",
            piezas: piezas("en", 1),
            titulo: "Valeria asks on WhatsApp and gets an answer right away, with the official information",
            texto: "merahki Tiziano recommends that she start with Excel before Power BI, with the hours and price from the official catalog.",
            medio: { src: DEMO("tiz-celular-recomendacion"), alt: "merahki Tiziano's recommendation on WhatsApp, on Valeria's phone (screen in Spanish)", celular: true },
          },
          {
            paso: "Buy",
            piezas: piezas("en", 2),
            titulo: "Valeria pays for the course and is enrolled in the same flow",
            texto: "She reaches the course page from the conversation, pays and gets access to the LMS. In the demo, the payment is simulated.",
            medio: { src: DEMO("dur-inscripcion"), alt: "Sample completed enrollment with the receipt and course access (screen in Spanish)" },
          },
          {
            paso: "Study",
            piezas: piezas("en", 3),
            titulo: "Valeria studies in the LMS a course built with the institution's material",
            texto: "merahki.ai designs and produces the course with the material your institution provides. It can run in your LMS or in the merahki.ai LMS.",
            medio: { src: FASE("en", 3), alt: "Course published in the LMS with the video lesson, a drag-and-drop practice and a branching scenario", foto: true },
          },
          {
            paso: "Finish",
            piezas: piezas("en", 4),
            titulo: "merahki Forlí flags Valeria as at risk: 7 days without logging in",
            texto: "Her page shows the three risk signals. merahki Forlí suggests the message and a person on the team approves it before it goes out.",
            medio: { src: DEMO("for-tab-estudiante"), alt: "Sample page for Valeria with her three risk signals and the message merahki Forlí suggests (screen in Spanish)" },
          },
          {
            paso: "Certify",
            piezas: piezas("en", 5),
            titulo: "POK issues Valeria's verifiable credential when she passes",
            texto: "The credential states which competency it certifies, and anyone can verify it.",
            medio: { src: FASE("en", 5), alt: "Sample verifiable credential issued with POK", foto: true },
          },
          {
            paso: "Return",
            piezas: piezas("en", 6),
            titulo: "Valeria receives the next program in her path",
            texto: "merahki Tiziano answers her questions and merahki Durero handles the payment.",
            medio: { src: DEMO("dur-ficha"), alt: "Sample course page in the online store, with the price and the enroll button (screen in Spanish)" },
          },
          {
            paso: "And your team creates the course",
            piezas: [{ nombre: "merahki Vasari", href: "/merahki-vasari" }],
            titulo: "The university creates the Power BI course, the next one in Valeria's path, with merahki Vasari",
            texto: "merahki Vasari builds the competency-based course from the syllabus, the slide decks and a class recording. The instructor approves it before it is published.",
            medio: { src: DEMO("vas-curso-armado"), alt: "Sample lesson from a Power BI course built by merahki Vasari: each part shows the document it comes from (screen in Spanish)" },
          },
        ],
      },
      {
        t: "galeria",
        id: "demos",
        kicker: "Guided demos",
        titulo: "Walk through the four demos in the order a student lives them",
        texto: "All four use the same sample university. In each one, a bubble suggests where to click, and you can close it to explore on your own.",
        pie: "Sample data from a fictional university. Payments and messages are simulated. Screens in Spanish.",
        items: [
          { img: { src: DEMO("tiz-panel"), alt: "Sample admissions figures: conversations, contacts with consent, enrollment links and the programs people ask for (screen in Spanish)" }, titulo: "1. merahki Tiziano", texto: "Type a question as an applicant and see the answer with the source of each fact. Then open the conversation as admissions receives it.", enlace: abrir("en", "tiziano") },
          { img: { src: DEMO("dur-panel-ventas"), alt: "Sample sales dashboard with sales for the last 30 days, enrollments and payments to reconcile" }, titulo: "2. merahki Durero", texto: "Choose a course, make the simulated payment and see the sale in your team's dashboard.", enlace: abrir("en", "durero") },
          { img: { src: DEMO("for-tab-institucion"), alt: "Sample dashboard for a continuing education director, with six indicators for the institution" }, titulo: "3. merahki Forlí", texto: "Open the director's dashboard, enter a program and drill down to a student at risk.", enlace: abrir("en", "forli") },
          { img: { src: DEMO("vas-documentos"), alt: "An instructor's five sample documents: the course syllabus, two presentations, the recording of a class and a practice Excel file" }, titulo: "4. merahki Vasari", texto: "See the documents the instructor uploads and the lesson built from them, with the source of each part.", enlace: abrir("en", "vasari") },
        ],
      },
      { t: "bloque", tipo: "tabla" },
      { t: "bloque", tipo: "funciones" },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "compare", kicker: "The four products", titulo: "Each product handles a different step of the path and runs from the third month" },
      { t: "bloque", tipo: "preguntas", id: "questions" },
    ],
  },
};
