import type { Vitrina } from "./types";
import { DEMO, FOTO, VIDEO } from "./util";

// merahki Forlí en modo oscuro. Los textos de los bloques siguen en src/content/paginas/merahki-forli-*.ts.
// Desde el 25-dic-2026 es el tablero de la oferta académica: el demo guía con ocho burbujas, de la institución al mapa.
// Las capturas for-tab-* salen del demo publicado ese día. Las cifras que se ven en ellas son de ejemplo.

const PORTADA = { video: VIDEO("for"), foto: FOTO("for-hero").src, fotoMovil: FOTO("for-hero").movil, enfoque: "58% 45%" };

export const vitrina: Record<"es" | "en", Vitrina> = {
  es: {
    nombre: "merahki Forlí",
    producto: "forli",
    portada: { ...PORTADA, alt: "Una mujer trabaja de noche frente al portátil y toma notas", pantalla: { src: DEMO("for-tab-institucion"), alt: "Tablero de ejemplo de la dirección de educación continua, con seis indicadores de la institución y la decisión que ayuda a tomar cada uno" } },
    subnav: [
      { href: "#como-funciona", texto: "Cómo funciona" },
      { href: "#probar", texto: "El demo" },
      { href: "#funciones", texto: "Funciones" },
      { href: "#implementacion", texto: "Implementación" },
      { href: "#preguntas", texto: "Preguntas" },
    ],
    resaltar: ["Va de la institución al portafolio, al curso, a la cohorte y al estudiante en riesgo", "Contigo definimos cuáles entran en la primera versión", "Una burbuja te sugiere dónde hacer clic"],
    orden: [
      { t: "bloque", tipo: "problema" },
      { t: "bloque", tipo: "pasos", n: 0 },
      {
        t: "probar", id: "probar", kicker: "Demo guiado",
        titulo: "Recorre el tablero de una universidad de ejemplo, de la institución a una estudiante en riesgo",
        texto: "Es el demo real. Una burbuja te sugiere dónde hacer clic en cada uno de los ocho momentos: la institución, la matriz del portafolio, las cohortes de un curso, la estudiante en riesgo, el punto de equilibrio y el mapa. Puedes cerrarla y recorrer el demo a tu manera.",
        pie: "Datos de ejemplo de una universidad ficticia.",
        pantalla: { src: DEMO("for-tab-burbuja-pc"), alt: "Inicio del demo de merahki Forlí: el tablero de la institución y una burbuja que señala el botón «Ver el portafolio»" },
        celular: { src: DEMO("for-tab-burbuja-cel"), alt: "Inicio del demo de merahki Forlí en el celular, con la burbuja que señala el botón «Ver el portafolio»" },
      },
      { t: "bloque", tipo: "tabla" },
      {
        t: "mosaico",
        kicker: "De un vistazo",
        titulo: "merahki Forlí de un vistazo: seis vistas, una regla de riesgo escrita y producción en tres meses",
        items: [
          { t: "foto", grande: true, img: { ...FOTO("for-llamada"), alt: "Un coordinador académico habla por teléfono junto a la ventana de su oficina", enfoque: "40% 40%" }, titulo: "El riesgo termina en una llamada", texto: "Tu equipo llama a quien lleva días sin entrar, con las señales a la vista." },
          { t: "cifra", icono: "grafica", valor: "6", texto: "vistas, de la institución al estudiante" },
          { t: "cifra", icono: "calendario", valor: "3 meses", texto: "desde el levantamiento de procesos hasta la producción" },
          { t: "foto", img: { ...FOTO("for-credencial"), alt: "Una mujer sonríe mientras mira una credencial en el celular", enfoque: "62% 35%" }, titulo: "La credencial con POK", texto: "El tablero muestra quién terminó y todavía no tiene su credencial." },
          { t: "texto", icono: "lista", titulo: "Cada indicador dice qué decide", texto: "Entra solo si cambia una decisión de la dirección." },
          { t: "texto", icono: "alerta", titulo: "Regla de riesgo escrita", texto: "Con dos de tres señales, el estudiante se marca." },
          { t: "texto", icono: "mensaje", titulo: "Una persona aprueba cada mensaje", texto: "merahki Forlí lo propone y alguien de tu equipo lo aprueba." },
          { t: "texto", icono: "ruta", titulo: "Mapa por país y ciudad", texto: "Dónde están tus estudiantes activos y qué cursos toman." },
        ],
      },
      { t: "bloque", tipo: "funciones", iconos: ["cuenta", "capas", "pago", "grupo", "alerta", "ruta"] },
      {
        t: "galeria",
        id: "vistas",
        kicker: "Las vistas del tablero",
        titulo: "Cada vista del tablero responde una decisión de la dirección",
        texto: "Estas pantallas son del demo. Todas las cifras son de una universidad de ejemplo.",
        pie: "Datos de ejemplo de una universidad ficticia.",
        items: [
          { img: { src: DEMO("for-tab-portafolio"), alt: "Matriz de ejemplo del portafolio: cada círculo es un programa, ubicado por inscritos y margen de contribución" }, titulo: "Qué programas crecen", texto: "La matriz ubica cada programa por demanda, margen e ingresos. Los cuadrantes dicen si conviene abrir más cohortes, promover, revisar el precio o rediseñar." },
          { img: { src: DEMO("for-tab-curso"), alt: "Tabla de ejemplo de un curso con la cohorte actual y las cuatro anteriores: inscritos, finalización, certificados con POK, NPS y margen" }, titulo: "Si un curso mejora o se desgasta", texto: "Una fila por cohorte, con inscritos, finalización, certificados con POK, NPS y margen." },
          { img: { src: DEMO("for-tab-estudiante"), alt: "Página de ejemplo de una estudiante en riesgo, con sus tres señales y el mensaje que propone merahki Forlí" }, titulo: "A quién llamar hoy", texto: "La página de la estudiante muestra las tres señales de riesgo y el mensaje propuesto, que una persona aprueba." },
          { img: { src: DEMO("for-tab-equilibrio"), alt: "Lista de ejemplo de cohortes con sus inscritos frente al punto de equilibrio, y cuatro que no lo alcanzan" }, titulo: "Qué cohorte se abre, se une o se aplaza", texto: "Los inscritos de cada cohorte frente al número que necesita para cubrir sus costos." },
          { img: { src: DEMO("for-tab-mexico"), alt: "Mapa de ejemplo de México con los estudiantes activos por ciudad y los cursos que toman" }, titulo: "Dónde invertir mercadeo", texto: "Estudiantes activos por país y por ciudad. Sirve también para programar las sesiones en vivo y buscar alianzas." },
        ],
      },
      { t: "bloque", tipo: "pasos", n: 1 },
      { t: "bloque", tipo: "nota", n: 0 },
      { t: "bloque", tipo: "ruta" },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "comparar", kicker: "Los cuatro productos", titulo: "Cada producto resuelve un paso distinto del recorrido y funciona desde el tercer mes", actual: "forli" },
      { t: "bloque", tipo: "preguntas", id: "preguntas" },
    ],
  },
  en: {
    nombre: "merahki Forlí",
    producto: "forli",
    portada: { ...PORTADA, alt: "A woman works at night in front of her laptop and takes notes", pantalla: { src: DEMO("for-tab-institucion"), alt: "Sample dashboard for a continuing education director, with six indicators for the institution and the decision each one supports (screen in Spanish)" } },
    subnav: [
      { href: "#how-it-works", texto: "How it works" },
      { href: "#try", texto: "The demo" },
      { href: "#features", texto: "Features" },
      { href: "#implementation", texto: "Implementation" },
      { href: "#questions", texto: "Questions" },
    ],
    resaltar: ["It goes from the institution to the portfolio, the course, the cohort and the student at risk", "We define with you which ones go into the first version", "A bubble suggests where to click"],
    orden: [
      { t: "bloque", tipo: "problema" },
      { t: "bloque", tipo: "pasos", n: 0 },
      {
        t: "probar", id: "try", kicker: "Guided demo",
        titulo: "Walk through a sample university's dashboard, from the institution to a student at risk",
        texto: "This is the real demo. A bubble suggests where to click at each of the eight moments: the institution, the portfolio matrix, a course's cohorts, the student at risk, the break-even point and the map. You can close it and explore the demo your own way. Outside the guided path, some screens are in Spanish.",
        pie: "Sample data from a fictional university.",
        pantalla: { src: DEMO("for-tab-burbuja-pc"), alt: "Start of the merahki Forlí demo: the institution's dashboard and a bubble pointing at the button that opens the portfolio (screen in Spanish)" },
        celular: { src: DEMO("for-tab-burbuja-cel"), alt: "Start of the merahki Forlí demo on a phone, with the bubble pointing at the button that opens the portfolio (screen in Spanish)" },
      },
      { t: "bloque", tipo: "tabla" },
      {
        t: "mosaico",
        kicker: "At a glance",
        titulo: "merahki Forlí at a glance: six views, a written risk rule and production in three months",
        items: [
          { t: "foto", grande: true, img: { ...FOTO("for-llamada"), alt: "An academic coordinator talks on the phone by his office window", enfoque: "40% 40%" }, titulo: "The risk ends in a phone call", texto: "Your team calls whoever has not logged in for days, with the signals in view." },
          { t: "cifra", icono: "grafica", valor: "6", texto: "views, from the institution to the student" },
          { t: "cifra", icono: "calendario", valor: "3 months", texto: "from mapping your processes to production" },
          { t: "foto", img: { ...FOTO("for-credencial"), alt: "A woman smiles as she looks at a credential on her phone", enfoque: "62% 35%" }, titulo: "The credential with POK", texto: "The dashboard shows who finished and still has no credential." },
          { t: "texto", icono: "lista", titulo: "Each indicator says what it decides", texto: "It is included only if it changes a decision for the director." },
          { t: "texto", icono: "alerta", titulo: "A written risk rule", texto: "Two of three signals flag the student." },
          { t: "texto", icono: "mensaje", titulo: "A person approves every message", texto: "merahki Forlí suggests it and someone on your team approves it." },
          { t: "texto", icono: "ruta", titulo: "Map by country and city", texto: "Where your active students are and which courses they take." },
        ],
      },
      { t: "bloque", tipo: "funciones", iconos: ["cuenta", "capas", "pago", "grupo", "alerta", "ruta"] },
      {
        t: "galeria",
        id: "views",
        kicker: "The dashboard views",
        titulo: "Each view of the dashboard answers a decision for the director",
        texto: "These screens come from the demo. All figures belong to a sample university.",
        pie: "Sample data from a fictional university. Screens in Spanish.",
        items: [
          { img: { src: DEMO("for-tab-portafolio"), alt: "Sample portfolio matrix: each circle is a program, placed by enrollments and contribution margin (screen in Spanish)" }, titulo: "Which programs grow", texto: "The matrix places each program by demand, margin and revenue. The quadrants say whether to open more cohorts, promote, review the price or redesign." },
          { img: { src: DEMO("for-tab-curso"), alt: "Sample table for a course with the current cohort and the four before it: enrollments, completion, POK credentials, NPS and margin (screen in Spanish)" }, titulo: "Whether a course improves or declines", texto: "One row per cohort, with enrollments, completion, POK credentials, NPS and margin." },
          { img: { src: DEMO("for-tab-estudiante"), alt: "Sample page for a student at risk, with her three signals and the message merahki Forlí suggests (screen in Spanish)" }, titulo: "Whom to call today", texto: "The student's page shows the three risk signals and the suggested message, which a person approves." },
          { img: { src: DEMO("for-tab-equilibrio"), alt: "Sample list of cohorts with their enrollments against the break-even point, four of them below it (screen in Spanish)" }, titulo: "Which cohort opens, merges or waits", texto: "Each cohort's enrollments against the number it needs to cover its costs." },
          { img: { src: DEMO("for-tab-mexico"), alt: "Sample map of Mexico with active students by city and the courses they take (screen in Spanish)" }, titulo: "Where to invest in marketing", texto: "Active students by country and by city. It also helps schedule live sessions and look for partnerships." },
        ],
      },
      { t: "bloque", tipo: "pasos", n: 1 },
      { t: "bloque", tipo: "nota", n: 0 },
      { t: "bloque", tipo: "ruta" },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "compare", kicker: "The four products", titulo: "Each product handles a different step of the path and runs from the third month", actual: "forli" },
      { t: "bloque", tipo: "preguntas", id: "questions" },
    ],
  },
};
