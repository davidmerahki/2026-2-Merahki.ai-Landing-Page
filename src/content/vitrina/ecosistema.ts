import type { Vitrina } from "./types";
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
// merahki Vasari (16-dic-2026) va antes de la pregunta: la universidad crea el curso y después empieza el recorrido de Valeria.
// Por eso la historia tiene siete etapas. RUTA (src/content/ecosistema.ts) sigue con los seis pasos del estudiante.

const PORTADA = { video: VIDEO("eco"), foto: FOTO("eco-hero").src, fotoMovil: FOTO("eco-hero").movil, enfoque: "66% 45%" };

export const vitrina: Record<"es" | "en", Vitrina> = {
  es: {
    nombre: "Ecosistema merahki.ai",
    portada: { ...PORTADA, alt: "Una mujer escribe una pregunta en el celular, de noche, en la sala de su apartamento" },
    subnav: [
      { href: "#productos", texto: "Productos" },
      { href: "#recorrido", texto: "Recorrido" },
      { href: "#implementacion", texto: "Implementación" },
      { href: "#preguntas", texto: "Preguntas" },
    ],
    resaltar: ["merahki Tiziano responde, merahki Durero inscribe, merahki Forlí hace seguimiento y merahki Vasari crea el curso con tus documentos", "puedes empezar por uno solo", "cada uno tiene una pieza que lo resuelve"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "selector",
        id: "productos",
        kicker: "¿Qué necesita tu institución?",
        titulo: "Cada producto de merahki.ai resuelve un problema distinto y puedes empezar por uno solo",
        pie: "Datos de ejemplo de una universidad ficticia.",
        opciones: [
          {
            etiqueta: "No llenamos los cupos",
            producto: "tiziano",
            titulo: "merahki Tiziano responde en el momento y le pasa a admisiones cada contacto con su resumen",
            texto: "Atiende por WhatsApp y en la página web con la información oficial de cada programa, a cualquier hora.",
            pantalla: { src: DEMO("tiz-recomendacion"), alt: "Conversación de ejemplo en la que merahki Tiziano recomienda un curso, y al lado se ve qué documentos consultó" },
            cambios: cambios(tizEs, [0, 2, 3]),
          },
          {
            etiqueta: "Queremos vender en línea",
            producto: "durero",
            titulo: "merahki Durero vende tu oferta académica en línea y la persona queda inscrita al pagar",
            texto: "Un portal de aprendizaje con la marca de tu institución para microcredenciales, cursos y diplomados. El dinero llega a la cuenta de la institución.",
            pantalla: { src: DEMO("dur-portada"), alt: "Portada de ejemplo del portal de aprendizaje, con el video de un curso y el botón para inscribirse" },
            cambios: cambios(durEs, [0, 1, 3]),
          },
          {
            etiqueta: "Los estudiantes se retiran",
            producto: "forli",
            titulo: "merahki Forlí le avisa a cada tutor quién se está atrasando, antes de que el curso cierre",
            texto: "Reúne lo que pasa con cada estudiante en una ficha y prepara el mensaje que una persona del equipo aprueba.",
            pantalla: { src: DEMO("for-lista-del-dia"), alt: "Lista del día de un tutor de ejemplo con los estudiantes atrasados y la razón de cada alerta" },
            cambios: cambios(forEs, [1, 2, 3]),
          },
          {
            etiqueta: "Nuestros cursos tardan meses en salir",
            producto: "vasari",
            titulo: "merahki Vasari convierte los documentos de tu institución en un curso virtual en cuestión de horas",
            texto: "Diseña el curso por competencias, cada lección dice de qué documento sale y tu experto lo aprueba antes de publicarlo en tu LMS.",
            pantalla: { src: DEMO("vas-curso-armado"), alt: "Lección de ejemplo de un curso de Power BI armado por merahki Vasari: cada parte dice de qué documento sale" },
            cambios: cambios(vasEs, [0, 1, 3]),
          },
        ],
      },
      {
        t: "historia",
        id: "recorrido",
        kicker: "El recorrido completo",
        titulo: "Siete pasos van de la primera pregunta de Valeria al siguiente curso de su ruta",
        texto: "Valeria, la estudiante de ejemplo de los demos, recorre seis pasos, y cada uno tiene una pieza que lo resuelve. En el séptimo, la universidad crea con merahki Vasari el curso que sigue en su ruta.",
        pie: "Valeria es una estudiante de ejemplo de una universidad ficticia. Fotos ilustrativas con personas ficticias.",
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
            medio: { ...FOTO("for-estudia"), alt: "Una estudiante trabaja en el portátil al amanecer, en la mesa de la cocina", foto: true },
          },
          {
            paso: "Termina",
            piezas: piezas("es", 4),
            titulo: "merahki Forlí avisa que Valeria lleva ocho días sin ingresar",
            texto: "Su tutor ve la razón en la lista del día, ajusta el mensaje preparado y lo aprueba antes de enviarlo.",
            medio: { src: DEMO("for-ficha-valeria"), alt: "Ficha de ejemplo de Valeria con la razón de la alerta, el mensaje propuesto y cómo le llega por WhatsApp" },
          },
          {
            paso: "Certifica",
            piezas: piezas("es", 5),
            titulo: "POK emite la credencial verificable de Valeria cuando aprueba",
            texto: "La credencial dice qué competencia certifica, y cualquiera puede verificarla.",
            medio: { ...FOTO("for-credencial"), alt: "Una mujer sonríe mientras mira una credencial en el celular", foto: true },
          },
          {
            paso: "Vuelve",
            piezas: piezas("es", 6),
            titulo: "Valeria recibe el siguiente programa de su ruta",
            texto: "merahki Forlí avisa, merahki Tiziano responde sus dudas y merahki Durero cobra la inscripción.",
            medio: { src: DEMO("for-credencial-siguiente"), alt: "Pantalla de ejemplo con la credencial de Valeria y el siguiente programa de su ruta" },
          },
          {
            paso: "Crea",
            piezas: [{ nombre: "merahki Vasari", href: "/es/merahki-vasari" }],
            titulo: "La universidad crea con merahki Vasari el curso de Power BI que sigue en la ruta de Valeria",
            texto: "merahki Vasari arma el curso por competencias con el programa, las presentaciones y la grabación de una clase, y su docente lo aprueba antes de publicarlo.",
            medio: { ...FOTO("vas-docente"), alt: "Un profesor revisa un curso en el portátil con un lápiz en la mano", foto: true },
          },
        ],
      },
      {
        t: "galeria",
        kicker: "Pantallas de los demos",
        titulo: "Los cuatro demos usan la misma universidad de ejemplo, y tres de ellos siguen a la misma estudiante",
        pie: "Datos de ejemplo de una universidad ficticia. El pago es simulado.",
        items: [
          { img: { src: DEMO("tiz-panel"), alt: "Resumen de admisiones de ejemplo con conversaciones, personas atendidas y preguntas sin respuesta" }, titulo: "merahki Tiziano", texto: "El resumen de admisiones con lo que espera al equipo hoy." },
          { img: { src: DEMO("tiz-cupos"), alt: "Conversación de ejemplo en la que una caja de compensación pide 40 cupos" }, titulo: "merahki Tiziano", texto: "Una caja de compensación pide 40 cupos y la solicitud llega completa." },
          { img: { src: DEMO("dur-comparacion"), alt: "Comparación de ejemplo de las habilidades de la estudiante con la ocupación Asistenta estadística de la CUOC 2025" }, titulo: "merahki Durero", texto: "El perfil de la estudiante frente a una ocupación de la CUOC 2025." },
          { img: { src: DEMO("dur-panel-ventas"), alt: "Panel de ventas de ejemplo con las ventas de los últimos 30 días, los inscritos y los pagos por conciliar" }, titulo: "merahki Durero", texto: "El panel de ventas con la conciliación para tesorería." },
          { img: { src: DEMO("for-lista-del-dia"), alt: "Lista del día de un tutor de ejemplo con 120 inscritos y sus alertas" }, titulo: "merahki Forlí", texto: "La lista del día: a quién contactar primero y por qué." },
          { img: { src: DEMO("for-informe-empresa"), alt: "Informe de ejemplo para una caja de compensación con el avance de sus 40 personas" }, titulo: "merahki Forlí", texto: "El informe para la empresa o la caja que pagó los cupos." },
          { img: { src: DEMO("vas-documentos"), alt: "Los cinco documentos de ejemplo de una docente: el programa del curso, dos presentaciones, la grabación de una clase y un Excel de práctica" }, titulo: "merahki Vasari", texto: "Los documentos que sube la docente para crear su curso de Power BI." },
          { img: { src: DEMO("vas-falta"), alt: "Lección de ejemplo con una pieza marcada como «Falta en tus documentos» y los botones para completarla o quitarla del curso" }, titulo: "merahki Vasari", texto: "Lo que no está en los documentos queda marcado para que la docente lo complete." },
        ],
      },
      { t: "bloque", tipo: "tabla" },
      {
        t: "mosaico",
        kicker: "De un vistazo",
        titulo: "Cada producto sale a producción en tres meses y se conecta con tus sistemas",
        items: [
          { t: "foto", grande: true, img: { ...FOTO("eco-equipo"), alt: "Una directora de educación continua revisa una pantalla con su equipo", enfoque: "50% 40%" }, titulo: "Tu equipo ve a cada estudiante", texto: "Desde la primera pregunta hasta la credencial, sin cruzar sistemas a mano." },
          { t: "cifra", icono: "calendario", valor: "3 meses", texto: "por producto, desde el levantamiento de procesos hasta la producción" },
          { t: "cifra", icono: "chat", valor: "3.000", texto: "conversaciones al mes con merahki Tiziano, incluidas en la suscripción" },
          { t: "cifra", icono: "catalogo", valor: "150", texto: "programas de tu catálogo se cargan en la implementación" },
          { t: "cifra", icono: "grupo", valor: "1.500", texto: "estudiantes en seguimiento con merahki Forlí, incluidos en la suscripción" },
          { t: "texto", icono: "conexion", titulo: "Se conecta con tu LMS y tu CRM", texto: "No hace falta cambiar los sistemas que tu institución ya tiene." },
          { t: "texto", icono: "cuenta", titulo: "El dinero llega a tu cuenta", texto: "merahki.ai no recibe ni retiene el pago de las ventas." },
          { t: "texto", icono: "credencial", titulo: "Credenciales verificables con POK", texto: "POK emite la credencial cuando la persona aprueba." },
          { t: "texto", icono: "escudo", titulo: "Una persona aprueba cada mensaje", texto: "Los mensajes de merahki Forlí salen cuando alguien de tu equipo los aprueba." },
        ],
      },
      { t: "bloque", tipo: "funciones" },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota" },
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
      { href: "#path", texto: "The path" },
      { href: "#implementation", texto: "Implementation" },
      { href: "#questions", texto: "Questions" },
    ],
    resaltar: ["merahki Tiziano answers, merahki Durero enrolls, merahki Forlí tracks progress and merahki Vasari creates the course from your documents", "you can start with just one", "each one has a piece that handles it"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "selector",
        id: "products",
        kicker: "What does your institution need?",
        titulo: "Each merahki.ai product solves a different problem and you can start with just one",
        pie: "Sample data from a fictional university. Screens in Spanish.",
        opciones: [
          {
            etiqueta: "We are not filling our seats",
            producto: "tiziano",
            titulo: "merahki Tiziano answers right away and hands each contact to admissions with a summary",
            texto: "It answers on WhatsApp and on your website with each program's official information, at any hour.",
            pantalla: { src: DEMO("tiz-recomendacion"), alt: "Sample conversation in which merahki Tiziano recommends a course, next to the documents it checked (screen in Spanish)" },
            cambios: cambios(tizEn, [0, 2, 3]),
          },
          {
            etiqueta: "We want to sell online",
            producto: "durero",
            titulo: "merahki Durero sells your academic offering online and the person is enrolled when they pay",
            texto: "A learning portal with your institution's brand for micro-credentials, courses and diploma programs. The money goes to the institution's account.",
            pantalla: { src: DEMO("dur-portada"), alt: "Sample home page of the learning portal, with a course video and the enroll button (screen in Spanish)" },
            cambios: cambios(durEn, [0, 1, 3]),
          },
          {
            etiqueta: "Our students drop out",
            producto: "forli",
            titulo: "merahki Forlí tells each tutor who is falling behind, before the course closes",
            texto: "It brings everything about each student into one record and drafts the message a person on the team approves.",
            pantalla: { src: DEMO("for-lista-del-dia"), alt: "A sample tutor's daily list with the students who are behind and the reason for each alert (screen in Spanish)" },
            cambios: cambios(forEn, [1, 2, 3]),
          },
          {
            etiqueta: "Our courses take months to launch",
            producto: "vasari",
            titulo: "merahki Vasari turns your institution's documents into an online course in a matter of hours",
            texto: "It designs the course around competencies, each lesson shows which document it comes from and your expert approves it before it is published in your LMS.",
            pantalla: { src: DEMO("vas-curso-armado"), alt: "Sample lesson from a Power BI course built by merahki Vasari: each part shows the document it comes from (screen in Spanish)" },
            cambios: cambios(vasEn, [0, 1, 3]),
          },
        ],
      },
      {
        t: "historia",
        id: "path",
        kicker: "The full path",
        titulo: "Seven steps go from Valeria's first question to the next course in her path",
        texto: "Valeria, the sample student in the demos, goes through six steps, and each one has a piece that handles it. In the seventh, the university creates the next course in her path with merahki Vasari.",
        pie: "Valeria is a sample student at a fictional university. Illustrative photos of fictional people. Screens in Spanish.",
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
            medio: { ...FOTO("for-estudia"), alt: "A student works on her laptop at dawn at the kitchen table", foto: true },
          },
          {
            paso: "Finish",
            piezas: piezas("en", 4),
            titulo: "merahki Forlí flags that Valeria has not logged in for eight days",
            texto: "Her tutor sees the reason on the daily list, adjusts the drafted message and approves it before it goes out.",
            medio: { src: DEMO("for-ficha-valeria"), alt: "Sample record for Valeria with the reason for the alert, the proposed message and how it reaches her on WhatsApp (screen in Spanish)" },
          },
          {
            paso: "Certify",
            piezas: piezas("en", 5),
            titulo: "POK issues Valeria's verifiable credential when she passes",
            texto: "The credential states which competency it certifies, and anyone can verify it.",
            medio: { ...FOTO("for-credencial"), alt: "A woman smiles as she looks at a credential on her phone", foto: true },
          },
          {
            paso: "Return",
            piezas: piezas("en", 6),
            titulo: "Valeria receives the next program in her path",
            texto: "merahki Forlí notifies her, merahki Tiziano answers her questions and merahki Durero handles the payment.",
            medio: { src: DEMO("for-credencial-siguiente"), alt: "Sample screen with Valeria's credential and the next program in her path (screen in Spanish)" },
          },
          {
            paso: "Create",
            piezas: [{ nombre: "merahki Vasari", href: "/merahki-vasari" }],
            titulo: "The university creates the Power BI course, the next one in Valeria's path, with merahki Vasari",
            texto: "merahki Vasari builds the competency-based course from the syllabus, the slide decks and a class recording. The instructor approves it before it is published.",
            medio: { ...FOTO("vas-docente"), alt: "A professor reviews a course on a laptop, pencil in hand", foto: true },
          },
        ],
      },
      {
        t: "galeria",
        kicker: "Demo screens",
        titulo: "The four demos use the same sample university, and three of them follow the same student",
        pie: "Sample data from a fictional university. The payment is simulated. Screens in Spanish.",
        items: [
          { img: { src: DEMO("tiz-panel"), alt: "Sample admissions summary with conversations, people helped and unanswered questions" }, titulo: "merahki Tiziano", texto: "The admissions summary with what the team has to do today." },
          { img: { src: DEMO("tiz-cupos"), alt: "Sample conversation in which a family compensation fund asks for 40 seats" }, titulo: "merahki Tiziano", texto: "A family compensation fund asks for 40 seats and the request arrives complete." },
          { img: { src: DEMO("dur-comparacion"), alt: "Sample comparison of the student's skills with the Statistical assistant occupation in CUOC 2025" }, titulo: "merahki Durero", texto: "The student's profile against an occupation in CUOC 2025, Colombia's occupational classification." },
          { img: { src: DEMO("dur-panel-ventas"), alt: "Sample sales dashboard with sales for the last 30 days, enrollments and payments to reconcile" }, titulo: "merahki Durero", texto: "The sales dashboard with the reconciliation for treasury." },
          { img: { src: DEMO("for-lista-del-dia"), alt: "A sample tutor's daily list with 120 students and their alerts" }, titulo: "merahki Forlí", texto: "The daily list: who to contact first and why." },
          { img: { src: DEMO("for-informe-empresa"), alt: "Sample report for a family compensation fund with the progress of its 40 people" }, titulo: "merahki Forlí", texto: "The report for the company or fund that paid for the seats." },
          { img: { src: DEMO("vas-documentos"), alt: "An instructor's five sample documents: the course syllabus, two presentations, the recording of a class and a practice Excel file" }, titulo: "merahki Vasari", texto: "The documents the instructor uploads to create her Power BI course." },
          { img: { src: DEMO("vas-falta"), alt: "Sample lesson with a piece flagged as «Missing from your documents» and the buttons to complete it or remove it from the course" }, titulo: "merahki Vasari", texto: "Whatever is not in the documents is flagged for the instructor to complete." },
        ],
      },
      { t: "bloque", tipo: "tabla" },
      {
        t: "mosaico",
        kicker: "At a glance",
        titulo: "Each product goes into production in three months and connects with your systems",
        items: [
          { t: "foto", grande: true, img: { ...FOTO("eco-equipo"), alt: "A continuing education director reviews a screen with her team", enfoque: "50% 40%" }, titulo: "Your team sees every student", texto: "From the first question to the credential, without matching systems by hand." },
          { t: "cifra", icono: "calendario", valor: "3 months", texto: "per product, from mapping your processes to production" },
          { t: "cifra", icono: "chat", valor: "3,000", texto: "conversations a month with merahki Tiziano, included in the subscription" },
          { t: "cifra", icono: "catalogo", valor: "150", texto: "programs from your catalog are loaded during implementation" },
          { t: "cifra", icono: "grupo", valor: "1,500", texto: "students tracked with merahki Forlí, included in the subscription" },
          { t: "texto", icono: "conexion", titulo: "It connects with your LMS and your CRM", texto: "Your institution does not need to replace the systems it already has." },
          { t: "texto", icono: "cuenta", titulo: "The money goes to your account", texto: "merahki.ai does not receive or hold the payment for any sale." },
          { t: "texto", icono: "credencial", titulo: "Verifiable credentials with POK", texto: "POK issues the credential when the person passes." },
          { t: "texto", icono: "escudo", titulo: "A person approves every message", texto: "merahki Forlí's messages go out when someone on your team approves them." },
        ],
      },
      { t: "bloque", tipo: "funciones" },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota" },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "compare", kicker: "The four products", titulo: "Each product handles a different step of the path and runs from the third month" },
      { t: "bloque", tipo: "preguntas", id: "questions" },
    ],
  },
};
