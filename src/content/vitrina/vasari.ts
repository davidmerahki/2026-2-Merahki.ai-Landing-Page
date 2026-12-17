import type { Vitrina } from "./types";
import { DEMO, FOTO, VIDEO } from "./util";

// merahki Vasari en modo oscuro (16-dic-2026). Los textos aprobados siguen en src/content/paginas/merahki-vasari-*.ts.
// Cifra del mosaico: solo los tres meses del plan. «En horas» no se vuelve número: depende de los documentos.
// El demo está en línea desde el 16-dic-2026 (DEMO_URL.vasari): la sección «probar» abre el demo sencillo en un iframe.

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
        pantalla: { src: DEMO("vas-curso-armado"), alt: "Lección de ejemplo del curso de Power BI armado por merahki Vasari: cada parte dice de qué presentación y lámina, o de qué minutos de la grabación, sale" },
        celular: { src: DEMO("vas-celular-curso"), alt: "La misma lección en el celular" },
        pie: "Datos de ejemplo de una universidad ficticia.",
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
        titulo: "El demo de merahki Vasari muestra el curso desde los documentos de la docente hasta su publicación en el LMS",
        pie: "Datos de ejemplo de una universidad ficticia.",
        items: [
          { img: { src: DEMO("vas-documentos"), alt: "Pantalla de ejemplo con los cinco documentos de la docente: el programa del curso, dos presentaciones, la grabación de una clase y un Excel de práctica" }, titulo: "Los documentos de la docente", texto: "El programa, dos presentaciones, la grabación de una clase y el Excel de práctica, con lo que trae cada uno." },
          { img: { src: DEMO("vas-competencias"), alt: "Pantalla de ejemplo con los cuatro módulos del curso, la competencia relacionada con la CUOC 25210 y el MNC, y los resultados de aprendizaje con la lámina de donde sale cada uno" }, titulo: "Diseño por competencias", texto: "La competencia se relaciona con una ocupación de la CUOC y una cualificación del MNC, y cada resultado de aprendizaje dice de qué lámina sale." },
          { img: { src: DEMO("vas-falta"), alt: "Lección de ejemplo con una pieza marcada como «Falta en tus documentos»: la lámina 22 cita un archivo de calendario que no está entre los documentos" }, titulo: "Lo que falta se marca", texto: "La lámina 22 cita un archivo que la docente no subió. Ella lo completa o lo quita del curso." },
          { img: { src: DEMO("vas-aprobacion"), alt: "Módulo 3 de ejemplo aprobado por la docente, con sus tres lecciones y el botón para quitar la aprobación" }, titulo: "Aprobación por módulo", texto: "La docente aprueba cada módulo. Si algo cambia después, vuelve a quedar por aprobar." },
          { img: { src: DEMO("vas-publicado"), alt: "Curso de ejemplo publicado en el LMS merahki.ai, con la microcredencial de POK y el enlace al catálogo de merahki Durero" }, titulo: "Curso publicado, con credencial", texto: "El curso se publica en el LMS merahki.ai con la microcredencial de POK y aparece en el catálogo de merahki Durero." },
        ],
      },
      {
        t: "probar", id: "probar", kicker: "Demo interactivo",
        titulo: "El demo de merahki Vasari muestra cómo los documentos de una docente se convierten en un curso de Power BI",
        texto: "Sube los documentos de ejemplo, responde lo que pregunta merahki Vasari, mira cómo arma el curso y apruébalo como lo haría tu experto. El demo completo, el que mostramos en las reuniones, se abre en otra pestaña.",
        pie: "Datos de ejemplo de una universidad ficticia. En el demo, el armado va acelerado.",
        pantalla: { src: DEMO("vas-curso-armado"), alt: "Vista previa del demo de merahki Vasari" },
        celular: { src: DEMO("vas-celular-curso"), alt: "Vista previa del demo de merahki Vasari en el celular" },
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
        pantalla: { src: DEMO("vas-curso-armado"), alt: "Sample lesson from the Power BI course built by merahki Vasari: each part shows the presentation and slide, or the minutes of the recording, it comes from (screen in Spanish)" },
        celular: { src: DEMO("vas-celular-curso"), alt: "The same lesson on a phone (screen in Spanish)" },
        pie: "Sample data from a fictional university. Screens in Spanish.",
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
        titulo: "The merahki Vasari demo shows the course from the instructor's documents to its publication in the LMS",
        pie: "Sample data from a fictional university. Screens in Spanish.",
        items: [
          { img: { src: DEMO("vas-documentos"), alt: "Sample screen with the instructor's five documents: the course syllabus, two presentations, the recording of a class and a practice Excel file" }, titulo: "The instructor's documents", texto: "The syllabus, two presentations, the recording of a class and the practice Excel file, with what each one contains." },
          { img: { src: DEMO("vas-competencias"), alt: "Sample screen with the course's four modules, the competency linked to CUOC 25210 and the MNC, and the learning outcomes with the slide each one comes from" }, titulo: "Competency-based design", texto: "The competency is linked to an occupation in the CUOC and a qualification in the MNC, and each learning outcome shows the slide it comes from." },
          { img: { src: DEMO("vas-falta"), alt: "Sample lesson with a piece flagged as «Missing from your documents»: slide 22 refers to a calendar file that is not among the documents" }, titulo: "Gaps are flagged", texto: "Slide 22 refers to a file the instructor did not upload. She completes it or removes it from the course." },
          { img: { src: DEMO("vas-aprobacion"), alt: "Sample module 3 approved by the instructor, with its three lessons and the button to remove the approval" }, titulo: "Approval by module", texto: "The instructor approves each module. If something changes later, it goes back to pending approval." },
          { img: { src: DEMO("vas-publicado"), alt: "Sample course published in the merahki.ai LMS, with the POK microcredential and the link to the merahki Durero catalog" }, titulo: "Published, with a credential", texto: "The course is published in the merahki.ai LMS with the POK microcredential and appears in the merahki Durero catalog." },
        ],
      },
      {
        t: "probar", id: "try", kicker: "Interactive demo",
        titulo: "The merahki Vasari demo shows how an instructor's documents become a Power BI course",
        texto: "Upload the sample documents, answer what merahki Vasari asks, watch it build the course and approve it as your expert would. The demo is in Spanish. The full demo, the one we show in meetings, opens in a new tab.",
        pie: "Sample data from a fictional university. In the demo, the build is sped up.",
        pantalla: { src: DEMO("vas-curso-armado"), alt: "Preview of the merahki Vasari demo (in Spanish)" },
        celular: { src: DEMO("vas-celular-curso"), alt: "Preview of the merahki Vasari demo on a phone (in Spanish)" },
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
