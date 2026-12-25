import type { Vitrina } from "./types";
import { DEMO, FOTO, VIDEO } from "./util";

// merahki Tiziano en modo oscuro (14-dic-2026). Los textos aprobados siguen en src/content/paginas/merahki-tiziano-*.ts.
// Orden nuevo (24-dic-2026): problema, cómo funciona, demo guiado, antes y después, funciones y plan.
// La portada va sin captura del producto: el celular tapaba la cara de la persona del video.
// tiz-contacto-admisiones es un recorte de la vista de admisiones: el chat y la ficha de Valeria, para que se lea en pequeño.

const PORTADA = { video: VIDEO("tiz-espejo"), foto: FOTO("tiz-hero-espejo").src, fotoMovil: FOTO("tiz-hero-espejo").movil, enfoque: "70% 40%", corrimiento: "25%" };

export const vitrina: Record<"es" | "en", Vitrina> = {
  es: {
    nombre: "merahki Tiziano",
    producto: "tiziano",
    portada: { ...PORTADA, alt: "Una mujer lee en el celular una respuesta, tarde en la noche, en la cocina de su casa" },
    subnav: [
      { href: "#como-funciona", texto: "Cómo funciona" },
      { href: "#probar", texto: "El demo" },
      { href: "#funciones", texto: "Funciones" },
      { href: "#implementacion", texto: "El plan" },
      { href: "#preguntas", texto: "Preguntas" },
    ],
    resaltar: ["envía el enlace de inscripción", "Escribe un domingo a las 9:40 de la noche", "Contigo definimos cuáles entran en la primera versión", "lo que recibe tu equipo con cada mensaje"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "historia", id: "como-funciona", kicker: "Cómo funciona",
        titulo: "Una conversación con merahki Tiziano termina en una inscripción o en un contacto para admisiones",
        texto: "Valeria sabe Excel básico, quiere aprender Power BI y tiene cinco horas a la semana. Escribe un domingo a las 9:40 de la noche.",
        pie: "Datos de ejemplo de una universidad ficticia. La foto es ilustrativa, con una persona ficticia.",
        etapas: [
          {
            paso: "Pregunta", piezas: [],
            titulo: "Valeria escribe y recibe respuesta en el momento",
            texto: "El agente le dice el precio, la duración y el requisito del curso, con lo que publica la universidad.",
            medio: { ...FOTO("tiz-bus"), foto: true, enfoque: "60% 50%", alt: "Un joven escribe en el celular en un bus, de noche" },
          },
          {
            paso: "Recomendación", piezas: [],
            titulo: "El agente pregunta antes de recomendar y explica por qué",
            texto: "Con cinco horas a la semana, le propone empezar por Excel y seguir con Power BI. Cada dato sale del catálogo oficial.",
            medio: { src: DEMO("tiz-celular-recomendacion"), celular: true, alt: "La recomendación del agente en WhatsApp, en el celular de Valeria" },
          },
          {
            paso: "Inscripción", piezas: [{ nombre: "merahki Durero", href: "/es/merahki-durero" }],
            titulo: "Valeria autoriza sus datos y recibe el enlace para inscribirse",
            texto: "Sin su permiso no se guarda nada. El enlace la lleva al e-commerce de tu institución, en merahki Durero.",
            medio: { src: DEMO("tiz-celular-datos"), celular: true, alt: "El agente pide en WhatsApp la autorización de datos antes de guardar el contacto" },
          },
          {
            paso: "Admisiones", piezas: [],
            titulo: "Tu equipo recibe el contacto con el resumen y el siguiente paso",
            texto: "El asesor ve qué pidió Valeria, qué autorizó y qué tan cerca está de inscribirse, sin leer todo el chat.",
            medio: { src: DEMO("tiz-contacto-admisiones"), alt: "Contacto de ejemplo en admisiones: Valeria Ospina, con el resumen de la conversación, la temperatura y el siguiente paso" },
          },
        ],
      },
      {
        t: "probar", id: "probar", kicker: "Demo guiado",
        titulo: "Sigue a Valeria desde su primer mensaje hasta que la conversación llega a Admisiones",
        texto: "Es el demo real, con un chat igual al de WhatsApp. Una burbuja te sugiere dónde hacer clic en cada uno de los siete momentos. Puedes cerrarla y recorrer el demo a tu manera.",
        pie: "Datos de ejemplo de una universidad ficticia.",
        pantalla: { src: DEMO("tiz-burbuja-pc"), alt: "Inicio del demo de merahki Tiziano: el chat de una universidad de ejemplo y una burbuja que señala el primer mensaje de Valeria" },
        celular: { src: DEMO("tiz-burbuja-cel"), alt: "Inicio del demo de merahki Tiziano en el celular, con la burbuja que señala el primer mensaje" },
      },
      { t: "bloque", tipo: "tabla" },
      { t: "bloque", tipo: "funciones", iconos: ["chat", "fuente", "tienda", "persona"] },
      { t: "bloque", tipo: "nota", n: 0 },
      {
        t: "galeria",
        kicker: "Casos difíciles",
        titulo: "Cuando el agente no tiene el dato, lo dice y llama a una persona",
        pie: "Datos de ejemplo de una universidad ficticia.",
        items: [
          { img: { src: DEMO("tiz-limites-web"), alt: "Conversación de ejemplo de la página web, vista por admisiones: el agente explica que no hay becas publicadas y ofrece pasar la conversación a una asesora" }, titulo: "Lo que el agente no promete", texto: "Si preguntan por becas que no están publicadas, lo dice y ofrece pasar la conversación a una asesora." },
          { img: { src: DEMO("tiz-sin-respuesta"), alt: "Lista de ejemplo con las preguntas que el agente no contestó, para que admisiones escriba la respuesta" }, titulo: "Preguntas sin respuesta", texto: "Lo que el agente no supo contestar llega a admisiones, que escribe la respuesta oficial." },
          { img: { src: DEMO("tiz-cupos"), alt: "Conversación de ejemplo en la que una caja de compensación pide 40 cupos, con el resumen y el siguiente paso para admisiones" }, titulo: "Solicitud de 40 cupos", texto: "Una caja de compensación pide cupos y la solicitud llega completa, con su resumen y el siguiente paso." },
        ],
      },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota", n: 1 },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "comparar", kicker: "Los cuatro productos", titulo: "Cada producto resuelve un paso distinto del recorrido y funciona desde el tercer mes", actual: "tiziano" },
      { t: "bloque", tipo: "preguntas", id: "preguntas" },
    ],
  },
  en: {
    nombre: "merahki Tiziano",
    producto: "tiziano",
    portada: { ...PORTADA, alt: "A woman reads an answer on her phone late at night in her kitchen" },
    subnav: [
      { href: "#how-it-works", texto: "How it works" },
      { href: "#try", texto: "The demo" },
      { href: "#features", texto: "Features" },
      { href: "#implementation", texto: "The plan" },
      { href: "#questions", texto: "Questions" },
    ],
    resaltar: ["sends the enrollment link", "She writes on a Sunday at 9:40 p.m.", "We define with you which ones go into the first version", "what your team receives with each message"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "historia", id: "how-it-works", kicker: "How it works",
        titulo: "A conversation with merahki Tiziano ends in an enrollment or in a contact for admissions",
        texto: "Valeria knows basic Excel, wants to learn Power BI and has five hours a week. She writes on a Sunday at 9:40 p.m.",
        pie: "Sample data from a fictional university. Screens in Spanish. The photo is illustrative and shows a fictional person.",
        etapas: [
          {
            paso: "Question", piezas: [],
            titulo: "Valeria writes and gets an answer right away",
            texto: "The agent tells her the price, the length and the prerequisite of the course, using what the university publishes.",
            medio: { ...FOTO("tiz-bus"), foto: true, enfoque: "60% 50%", alt: "A young man types on his phone on a bus at night" },
          },
          {
            paso: "Recommendation", piezas: [],
            titulo: "The agent asks before recommending and explains why",
            texto: "With five hours a week, it suggests starting with Excel and continuing with Power BI. Every fact comes from the official catalog.",
            medio: { src: DEMO("tiz-celular-recomendacion"), celular: true, alt: "The agent's recommendation on WhatsApp, on Valeria's phone (screen in Spanish)" },
          },
          {
            paso: "Enrollment", piezas: [{ nombre: "merahki Durero", href: "/merahki-durero" }],
            titulo: "Valeria gives consent and receives the enrollment link",
            texto: "Nothing is saved without her permission. The link takes her to your institution's online store, on merahki Durero.",
            medio: { src: DEMO("tiz-celular-datos"), celular: true, alt: "The agent asks on WhatsApp for data consent before saving the contact (screen in Spanish)" },
          },
          {
            paso: "Admissions", piezas: [],
            titulo: "Your team receives the contact with the summary and the next step",
            texto: "The advisor sees what Valeria asked for, what she authorized and how close she is to enrolling, without reading the whole chat.",
            medio: { src: DEMO("tiz-contacto-admisiones"), alt: "Sample contact in admissions: Valeria Ospina, with the conversation summary, lead temperature and next step (screen in Spanish)" },
          },
        ],
      },
      {
        t: "probar", id: "try", kicker: "Guided demo",
        titulo: "Follow Valeria from her first message until the conversation reaches Admissions",
        texto: "This is the real demo, with a chat just like WhatsApp. A bubble suggests where to click at each of the seven moments. You can close it and explore the demo your own way. Outside the guided path, some screens are in Spanish.",
        pie: "Sample data from a fictional university.",
        pantalla: { src: DEMO("tiz-burbuja-pc"), alt: "Start of the merahki Tiziano demo: a sample university's chat and a bubble pointing at Valeria's first message (screen in Spanish)" },
        celular: { src: DEMO("tiz-burbuja-cel"), alt: "Start of the merahki Tiziano demo on a phone, with the bubble pointing at the first message (screen in Spanish)" },
      },
      { t: "bloque", tipo: "tabla" },
      { t: "bloque", tipo: "funciones", iconos: ["chat", "fuente", "tienda", "persona"] },
      { t: "bloque", tipo: "nota", n: 0 },
      {
        t: "galeria",
        kicker: "Hard cases",
        titulo: "When the agent does not have the fact, it says so and calls a person",
        pie: "Sample data from a fictional university. Screens in Spanish.",
        items: [
          { img: { src: DEMO("tiz-limites-web"), alt: "Sample website conversation, as admissions sees it: the agent explains there are no published scholarships and offers to pass the conversation to an advisor" }, titulo: "What the agent does not promise", texto: "When someone asks about scholarships that are not published, it says so and offers to pass the conversation to an advisor." },
          { img: { src: DEMO("tiz-sin-respuesta"), alt: "Sample list of the questions the agent did not answer, for admissions to write the reply (screen in Spanish)" }, titulo: "Unanswered questions", texto: "What the agent could not answer goes to admissions, who write the official reply." },
          { img: { src: DEMO("tiz-cupos"), alt: "Sample conversation in which a family compensation fund asks for 40 seats, with the summary and next step for admissions" }, titulo: "A request for 40 seats", texto: "A family compensation fund asks for seats and the request arrives complete, with a summary and the next step." },
        ],
      },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota", n: 1 },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "compare", kicker: "The four products", titulo: "Each product handles a different step of the path and runs from the third month", actual: "tiziano" },
      { t: "bloque", tipo: "preguntas", id: "questions" },
    ],
  },
};
