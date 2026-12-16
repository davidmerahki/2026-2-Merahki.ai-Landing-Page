import type { Vitrina } from "./types";
import { DEMO, FOTO, VIDEO } from "./util";

// merahki Tiziano en modo oscuro (14-dic-2026). Los textos aprobados siguen en src/content/paginas/merahki-tiziano-*.ts.
// Cifras del mosaico: solo las del alcance (3.000 conversaciones al mes, 150 programas, tres meses).

const PORTADA = { video: VIDEO("tiz-espejo"), foto: FOTO("tiz-hero-espejo").src, fotoMovil: FOTO("tiz-hero-espejo").movil, enfoque: "70% 40%", corrimiento: "25%" };

export const vitrina: Record<"es" | "en", Vitrina> = {
  es: {
    nombre: "merahki Tiziano",
    producto: "tiziano",
    portada: { ...PORTADA, alt: "Una mujer lee en el celular una respuesta, tarde en la noche, en la cocina de su casa" },
    subnav: [
      { href: "#probar", texto: "El demo" },
      { href: "#funciones", texto: "Funciones" },
      { href: "#implementacion", texto: "Implementación" },
      { href: "#preguntas", texto: "Preguntas" },
    ],
    resaltar: ["recomienda el que le sirve a la persona", "El agente le recomienda por cuál curso empezar y le explica por qué", "Contigo definimos cuáles entran en la primera versión", "qué recibe el equipo de admisiones"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "revelar",
        pantalla: { src: DEMO("tiz-recomendacion"), alt: "Conversación de ejemplo en WhatsApp: merahki Tiziano le recomienda a Valeria empezar por Excel antes de Power BI, y al lado se ve qué documentos consultó" },
        celular: { src: DEMO("tiz-celular-recomendacion"), alt: "La misma recomendación en WhatsApp, en el celular de Valeria" },
        pie: "Datos de ejemplo de una universidad ficticia.",
      },
      { t: "bloque", tipo: "tabla" },
      {
        t: "mosaico",
        kicker: "De un vistazo",
        titulo: "merahki Tiziano responde a cualquier hora y le pasa a tu equipo cada contacto",
        items: [
          { t: "foto", grande: true, img: { ...FOTO("tiz-bus"), alt: "Un joven escribe en el celular en un bus, de noche", enfoque: "60% 50%" }, titulo: "Responde por WhatsApp a cualquier hora", texto: "La persona pregunta desde donde esté y recibe la respuesta en el momento." },
          { t: "cifra", icono: "chat", valor: "3.000", texto: "conversaciones al mes incluidas en la suscripción" },
          { t: "cifra", icono: "catalogo", valor: "150", texto: "programas de tu catálogo se cargan en la implementación" },
          { t: "foto", img: { ...FOTO("tiz-asesor"), alt: "Un asesor de admisiones con diadema sonríe mientras atiende a una persona", enfoque: "50% 35%" }, titulo: "Le pasa la conversación a un asesor", texto: "Cuando no sabe algo, lo dice y le entrega al asesor la conversación con su resumen." },
          { t: "texto", icono: "fuente", titulo: "Cada dato sale de un documento oficial", texto: "El catálogo, el reglamento o la página oficial. En cada respuesta queda a la vista qué documento consultó el agente." },
          { t: "texto", icono: "escudo", titulo: "Pide la autorización de datos", texto: "Antes de guardar el contacto, según la Ley 1581 de 2012." },
          { t: "texto", icono: "grafica", titulo: "Admisiones ve qué pide la gente", texto: "El panel muestra las preguntas sin respuesta y los programas que la gente pide." },
          { t: "cifra", icono: "calendario", valor: "3 meses", texto: "desde el levantamiento de procesos hasta la producción" },
        ],
      },
      { t: "bloque", tipo: "funciones", iconos: ["fuente", "chat", "ruta", "persona", "tienda", "grupo", "grafica", "escudo"] },
      { t: "bloque", tipo: "nota", n: 0 },
      {
        t: "galeria",
        kicker: "Pantallas del demo",
        titulo: "El demo de merahki Tiziano muestra lo que ve la persona y lo que ve admisiones",
        pie: "Datos de ejemplo de una universidad ficticia.",
        items: [
          { img: { src: DEMO("tiz-panel"), alt: "Resumen de admisiones de ejemplo con conversaciones, personas atendidas, preguntas sin respuesta y la lista de pendientes del día" }, titulo: "Resumen de admisiones", texto: "Conversaciones, personas atendidas, preguntas sin respuesta y lo que espera al equipo hoy." },
          { img: { src: DEMO("tiz-limites-web"), alt: "Chat de ejemplo en la página web: el agente explica que no hay becas publicadas y ofrece pasar la conversación a una asesora" }, titulo: "Lo que el agente no promete", texto: "Si preguntan por becas que no están publicadas, lo dice y ofrece pasar la conversación a una asesora." },
          { img: { src: DEMO("tiz-celular-datos"), alt: "El agente pide en WhatsApp la autorización de datos antes de guardar el contacto", celular: true }, titulo: "Autorización de datos", texto: "El agente pide el permiso antes de guardar el contacto." },
          { img: { src: DEMO("tiz-cupos"), alt: "Conversación de ejemplo en la que una caja de compensación pide 40 cupos, con el resumen y el siguiente paso para admisiones" }, titulo: "Solicitud de 40 cupos", texto: "Una caja de compensación pide cupos y la solicitud llega completa, con su resumen y el siguiente paso." },
          { img: { src: DEMO("tiz-queja-recorrido"), alt: "Una queja de ejemplo pasa a admisiones con prioridad y con el resumen del caso" }, titulo: "Una queja con prioridad", texto: "La queja pasa a admisiones marcada como prioridad y con el resumen del caso." },
          { img: { src: DEMO("tiz-celular-panel"), alt: "Resumen de admisiones de ejemplo en el celular", celular: true }, titulo: "El panel en el celular", texto: "Admisiones revisa el resumen desde el teléfono." },
        ],
      },
      {
        t: "probar", id: "probar", kicker: "Demo interactivo",
        titulo: "El demo de merahki Tiziano muestra una conversación con una persona interesada y lo que recibe admisiones",
        texto: "Pregúntale al agente lo que preguntaría una persona interesada, mira qué programa le recomienda y qué recibe el equipo de admisiones. El demo completo, el que mostramos en las reuniones, se abre en otra pestaña.",
        pie: "Datos de ejemplo de una universidad ficticia.",
        pantalla: { src: DEMO("tiz-recomendacion"), alt: "Vista previa del demo de merahki Tiziano: conversación de ejemplo en la que el agente recomienda un curso" },
        celular: { src: DEMO("tiz-celular-recomendacion"), alt: "Vista previa del demo de merahki Tiziano en el celular" },
      },
      { t: "bloque", tipo: "ruta" },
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
      { href: "#try", texto: "The demo" },
      { href: "#features", texto: "Features" },
      { href: "#implementation", texto: "Implementation" },
      { href: "#questions", texto: "Questions" },
    ],
    resaltar: ["recommends the one that fits", "The agent recommends which course to start with and explains why", "We define with you which ones go into the first version", "what the admissions team receives"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "revelar",
        pantalla: { src: DEMO("tiz-recomendacion"), alt: "Sample WhatsApp conversation in which merahki Tiziano recommends that Valeria start with Excel before Power BI, next to the documents it checked (screen in Spanish)" },
        celular: { src: DEMO("tiz-celular-recomendacion"), alt: "The same recommendation on WhatsApp, on Valeria's phone (screen in Spanish)" },
        pie: "Sample data from a fictional university. Screens in Spanish.",
      },
      { t: "bloque", tipo: "tabla" },
      {
        t: "mosaico",
        kicker: "At a glance",
        titulo: "merahki Tiziano answers at any hour and hands each contact to your team",
        items: [
          { t: "foto", grande: true, img: { ...FOTO("tiz-bus"), alt: "A young man types on his phone on a bus at night", enfoque: "60% 50%" }, titulo: "It answers on WhatsApp at any hour", texto: "People ask from wherever they are and get the answer right away." },
          { t: "cifra", icono: "chat", valor: "3,000", texto: "conversations a month included in the subscription" },
          { t: "cifra", icono: "catalogo", valor: "150", texto: "programs from your catalog are loaded during implementation" },
          { t: "foto", img: { ...FOTO("tiz-asesor"), alt: "An admissions advisor wearing a headset smiles while helping someone", enfoque: "50% 35%" }, titulo: "It hands the conversation to an advisor", texto: "When it does not know something, it says so and gives the advisor the conversation with a summary." },
          { t: "texto", icono: "fuente", titulo: "Every fact comes from an official document", texto: "The catalog, the regulations or the official page. For each answer, you can see which document the agent checked." },
          { t: "texto", icono: "escudo", titulo: "It asks for data consent", texto: "Before saving a contact, as required by Colombia's Law 1581 of 2012." },
          { t: "texto", icono: "grafica", titulo: "Admissions sees what people ask for", texto: "The dashboard shows unanswered questions and the programs people request." },
          { t: "cifra", icono: "calendario", valor: "3 months", texto: "from mapping your processes to production" },
        ],
      },
      { t: "bloque", tipo: "funciones", iconos: ["fuente", "chat", "ruta", "persona", "tienda", "grupo", "grafica", "escudo"] },
      { t: "bloque", tipo: "nota", n: 0 },
      {
        t: "galeria",
        kicker: "Demo screens",
        titulo: "The merahki Tiziano demo shows what the person sees and what admissions sees",
        pie: "Sample data from a fictional university. Screens in Spanish.",
        items: [
          { img: { src: DEMO("tiz-panel"), alt: "Sample admissions summary with conversations, people helped, unanswered questions and today's to-do list" }, titulo: "Admissions summary", texto: "Conversations, people helped, unanswered questions and what the team has to do today." },
          { img: { src: DEMO("tiz-limites-web"), alt: "Sample website chat: the agent explains there are no published scholarships and offers to pass the conversation to an advisor" }, titulo: "What the agent does not promise", texto: "When someone asks about scholarships that are not published, it says so and offers to pass the conversation to an advisor." },
          { img: { src: DEMO("tiz-celular-datos"), alt: "The agent asks on WhatsApp for data consent before saving the contact", celular: true }, titulo: "Data consent", texto: "The agent asks for permission before saving the contact." },
          { img: { src: DEMO("tiz-cupos"), alt: "Sample conversation in which a family compensation fund asks for 40 seats, with the summary and next step for admissions" }, titulo: "A request for 40 seats", texto: "A family compensation fund asks for seats and the request arrives complete, with a summary and the next step." },
          { img: { src: DEMO("tiz-queja-recorrido"), alt: "A sample complaint goes to admissions as a priority, with a summary of the case" }, titulo: "A priority complaint", texto: "The complaint goes to admissions marked as a priority, with a summary of the case." },
          { img: { src: DEMO("tiz-celular-panel"), alt: "Sample admissions summary on a phone", celular: true }, titulo: "The dashboard on a phone", texto: "Admissions checks the summary from their phone." },
        ],
      },
      {
        t: "probar", id: "try", kicker: "Interactive demo",
        titulo: "The merahki Tiziano demo shows a conversation with a prospective student and what admissions receives",
        texto: "Ask the agent what a prospective student would ask, see which program it recommends and what the admissions team receives. The demo is in Spanish. The full demo, the one we show in meetings, opens in a new tab.",
        pie: "Sample data from a fictional university.",
        pantalla: { src: DEMO("tiz-recomendacion"), alt: "Preview of the merahki Tiziano demo: a sample conversation in which the agent recommends a course (in Spanish)" },
        celular: { src: DEMO("tiz-celular-recomendacion"), alt: "Preview of the merahki Tiziano demo on a phone (in Spanish)" },
      },
      { t: "bloque", tipo: "ruta" },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota", n: 1 },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "compare", kicker: "The four products", titulo: "Each product handles a different step of the path and runs from the third month", actual: "tiziano" },
      { t: "bloque", tipo: "preguntas", id: "questions" },
    ],
  },
};
