import type { Vitrina } from "./types";
import { DEMO, FOTO, VIDEO } from "./util";

// merahki Vasari en modo oscuro (16-dic-2026). Los textos aprobados siguen en src/content/paginas/merahki-vasari-*.ts.
// Desde el 25-dic-2026 «Cómo funciona» muestra los cuatro pasos con una pantalla cada uno y el demo guiado va enseguida.
// «En horas» no se vuelve número: depende de los documentos.
// El demo está en línea desde el 16-dic-2026 (DEMO_URL.vasari): la sección «probar» abre el demo sencillo en un iframe.

// La portada muestra el producto: entran los documentos y sale el curso (20 segundos, sin sonido, en bucle).
const PORTADA = { video: "/videos/ecosistema/vas-producto-2612.mp4", foto: FOTO("vas-hero").src, fotoMovil: FOTO("vas-hero").movil };

export const vitrina: Record<"es" | "en", Vitrina> = {
  es: {
    nombre: "merahki Vasari",
    producto: "vasari",
    portada: { ...PORTADA, alt: "", reproductor: { poster: DEMO("vas-producto-poster"), descripcion: "Video del demo de merahki Vasari: una docente sube cinco documentos, responde preguntas, el curso se arma, se aprueba y se ve como lo ve el estudiante" } },
    subnav: [
      { href: "#como-funciona", texto: "Cómo funciona" },
      { href: "#probar", texto: "El demo" },
      { href: "#funciones", texto: "Funciones" },
      { href: "#preguntas", texto: "Preguntas" },
    ],
    resaltar: ["Tu experto lo revisa, lo aprueba y lo publicas en tu LMS", "Contigo definimos cuáles entran en la primera versión"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "historia", id: "como-funciona", kicker: "Cómo funciona",
        titulo: "Con merahki Vasari, tu curso pasa de documentos a publicado en cuatro pasos",
        texto: "Este es el recorrido del demo, con el curso de Power BI de una docente de ejemplo.",
        pie: "Datos de ejemplo de una universidad ficticia.",
        etapas: [
          { paso: "Subes", piezas: [], titulo: "Subes los documentos que ya tienes y dices para quién es el curso", texto: "PDF, Word, PowerPoint, Excel, videos y audios de clase. Dices a quién va el curso y qué debe saber hacer la persona al terminar.",
            medio: { src: DEMO("vas-documentos"), alt: "Pantalla de ejemplo con los cinco documentos de la docente: el programa del curso, dos presentaciones, la grabación de una clase y un Excel de práctica" } },
          { paso: "merahki Vasari arma", piezas: [], titulo: "merahki Vasari arma el curso por competencias y pregunta lo que falta", texto: "En horas tienes módulos, lecciones, actividades y evaluación. Cada parte dice de qué documento sale, y lo que no encuentra te lo pregunta.",
            medio: { src: DEMO("vas-competencias"), alt: "Pantalla de ejemplo con los cuatro módulos del curso, la competencia y los resultados de aprendizaje con la lámina de donde sale cada uno" } },
          { paso: "Tu experto aprueba", piezas: [], titulo: "Tu experto revisa, completa lo que falta y aprueba cada módulo", texto: "Lo que no está en tus documentos aparece marcado como «Falta en tus documentos». Nada se publica sin su aprobación.",
            medio: { src: DEMO("vas-falta"), alt: "Lección de ejemplo con una pieza marcada como «Falta en tus documentos»: la lámina 22 cita un archivo de calendario que no está entre los documentos" } },
          { paso: "Publicas", piezas: [], titulo: "Publicas el curso en tu LMS, con su credencial verificable", texto: "Sale en SCORM o xAPI para el LMS que ya tienes, o en el LMS merahki.ai. POK emite la credencial a quien aprueba la evaluación.",
            medio: { src: DEMO("vas-guiado-paso-4"), alt: "Curso de ejemplo publicado, como lo ve el estudiante: cinco documentos se convirtieron en 4 módulos, 12 lecciones, 5 actividades, una evaluación y una credencial" } },
        ],
      },
      {
        t: "probar", id: "probar", kicker: "Demo interactivo",
        titulo: "Prueba el demo y arma un curso de ejemplo en un par de minutos",
        texto: "Trabajas con los documentos de una docente ficticia. El demo completo, el que mostramos en las reuniones, se abre en otra pestaña.",
        pasos: [
          { titulo: "Documentos", texto: "Toca «Subir los documentos de ejemplo»" },
          { titulo: "Preguntas", texto: "Responde lo que merahki Vasari necesita saber" },
          { titulo: "Armado", texto: "Mira cómo se arma el curso, con sus módulos y lecciones" },
          { titulo: "Revisión", texto: "Apruébalo y míralo como lo ve el estudiante" },
        ],
        pie: "Datos de ejemplo de una universidad ficticia. En el demo, el armado va acelerado.",
        pantalla: { src: DEMO("vas-guiado-paso-1"), alt: "Paso 1 del demo de merahki Vasari: una docente sube los cinco documentos de su curso" },
        celular: { src: DEMO("vas-celular-curso"), alt: "Vista previa del demo de merahki Vasari en el celular" },
      },
      { t: "bloque", tipo: "tabla" },
      { t: "bloque", tipo: "funciones", iconos: ["subir", "chat", "ruta", "capas", "fuente", "persona", "conexion", "credencial", "escudo"] },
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
    portada: { ...PORTADA, alt: "", reproductor: { poster: DEMO("vas-producto-poster"), descripcion: "Video of the merahki Vasari demo: an instructor uploads five documents, answers questions, the course is built, approved and shown as the student sees it (screens in Spanish)" } },
    subnav: [
      { href: "#how-it-works", texto: "How it works" },
      { href: "#try", texto: "The demo" },
      { href: "#features", texto: "Features" },
      { href: "#questions", texto: "Questions" },
    ],
    resaltar: ["Your expert reviews it, approves it and you publish it in your LMS", "We define with you which ones go into the first version"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "historia", id: "how-it-works", kicker: "How it works",
        titulo: "With merahki Vasari, your course goes from documents to published in four steps",
        texto: "This is the path the demo follows, with a sample instructor's Power BI course.",
        pie: "Sample data from a fictional university. Screens in Spanish.",
        etapas: [
          { paso: "You upload", piezas: [], titulo: "You upload the documents you already have and say who the course is for", texto: "PDF, Word, PowerPoint, Excel, class videos and audio. You say who the course is for and what the person should be able to do at the end.",
            medio: { src: DEMO("vas-documentos"), alt: "Sample screen with the instructor's five documents: the course syllabus, two presentations, the recording of a class and a practice Excel file (screen in Spanish)" } },
          { paso: "merahki Vasari builds", piezas: [], titulo: "merahki Vasari builds the competency-based course and asks what is missing", texto: "Within hours you have modules, lessons, activities and assessment. Each part shows which document it comes from, and it asks you what it cannot find.",
            medio: { src: DEMO("vas-competencias"), alt: "Sample screen with the course's four modules, the competency and the learning outcomes with the slide each one comes from (screen in Spanish)" } },
          { paso: "Your expert approves", piezas: [], titulo: "Your expert reviews, completes what is missing and approves each module", texto: "Whatever is not in your documents is flagged as «Missing from your documents». Nothing is published without their approval.",
            medio: { src: DEMO("vas-falta"), alt: "Sample lesson with a piece flagged as «Missing from your documents»: slide 22 refers to a calendar file that is not among the documents (screen in Spanish)" } },
          { paso: "You publish", piezas: [], titulo: "You publish the course in your LMS, with its verifiable credential", texto: "It comes out in SCORM or xAPI for the LMS you already have, or in the merahki.ai LMS. POK issues the credential to whoever passes the assessment.",
            medio: { src: DEMO("vas-guiado-paso-4"), alt: "Sample published course as the student sees it: five documents became 4 modules, 12 lessons, 5 activities, an assessment and a credential (screen in Spanish)" } },
        ],
      },
      {
        t: "probar", id: "try", kicker: "Interactive demo",
        titulo: "Try the demo and build a sample course in a couple of minutes",
        texto: "You work with a fictional instructor's documents. The full demo, the one we show in meetings, is in Spanish and opens in a new tab.",
        pasos: [
          { titulo: "Documents", texto: "Click “Upload the sample documents”" },
          { titulo: "Questions", texto: "Answer what merahki Vasari needs to know" },
          { titulo: "Build", texto: "Watch the course being built, with its modules and lessons" },
          { titulo: "Review", texto: "Approve it and see it as the student does" },
        ],
        pie: "Sample data from a fictional university. In the demo, the build is sped up.",
        pantalla: { src: DEMO("vas-guiado-paso-1"), alt: "Step 1 of the merahki Vasari demo: an instructor uploads the five documents of her course (screen in Spanish)" },
        celular: { src: DEMO("vas-celular-curso"), alt: "Preview of the merahki Vasari demo on a phone (in Spanish)" },
      },
      { t: "bloque", tipo: "tabla" },
      { t: "bloque", tipo: "funciones", iconos: ["subir", "chat", "ruta", "capas", "fuente", "persona", "conexion", "credencial", "escudo"] },
      { t: "bloque", tipo: "ruta" },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota", n: 0 },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "compare", kicker: "The four products", titulo: "Each product handles a different step of the path and runs from the third month", actual: "vasari" },
      { t: "bloque", tipo: "preguntas", id: "questions" },
    ],
  },
};
