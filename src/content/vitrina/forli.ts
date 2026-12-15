import type { Vitrina } from "./types";
import { DEMO, FOTO, VIDEO } from "./util";

// merahki Forlí en modo oscuro (14-dic-2026). Los textos aprobados siguen en src/content/paginas/merahki-forli-*.ts.
// Cifras del mosaico: solo las del alcance (1.500 estudiantes en seguimiento, tres meses). La recomendación del
// siguiente programa y los mensajes por WhatsApp se agregan después: el mosaico no los cuenta como incluidos.

const PORTADA = { video: VIDEO("for"), foto: FOTO("for-hero").src, fotoMovil: FOTO("for-hero").movil, enfoque: "58% 45%" };

export const vitrina: Record<"es" | "en", Vitrina> = {
  es: {
    nombre: "merahki Forlí",
    producto: "forli",
    portada: { ...PORTADA, alt: "Una tutora trabaja de noche frente al portátil y toma notas" },
    subnav: [
      { href: "#probar", texto: "El demo" },
      { href: "#funciones", texto: "Funciones" },
      { href: "#implementacion", texto: "Implementación" },
      { href: "#preguntas", texto: "Preguntas" },
    ],
    resaltar: ["avisa quién necesita ayuda y prepara el mensaje que una persona del equipo aprueba", "La lista dice a quién contactar primero y por qué", "Contigo definimos cuáles entran en la primera versión", "revisa el mensaje que se le envía"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "revelar",
        pantalla: { src: DEMO("for-lista-del-dia"), alt: "Lista del día de un tutor de ejemplo: 96 estudiantes al día, 17 atrasados y 7 sin ingresar, con la razón de cada alerta" },
        celular: { src: DEMO("for-celular-lista"), alt: "La lista del día en el celular del tutor, con Valeria Ospina y sus dos alertas" },
        pie: "Datos de ejemplo de una universidad ficticia.",
      },
      { t: "bloque", tipo: "tabla" },
      {
        t: "mosaico",
        kicker: "De un vistazo",
        titulo: "merahki Forlí le dice a cada tutor a quién llamar hoy y por qué",
        items: [
          { t: "foto", grande: true, img: { ...FOTO("for-llamada"), alt: "Un coordinador académico habla por teléfono junto a la ventana de su oficina", enfoque: "40% 40%" }, titulo: "La alerta termina en una llamada", texto: "El coordinador llama a quien lleva días sin ingresar, con la razón a la vista." },
          { t: "cifra", icono: "grupo", valor: "1.500", texto: "estudiantes en seguimiento incluidos en la suscripción" },
          { t: "cifra", icono: "calendario", valor: "3 meses", texto: "desde el levantamiento de procesos hasta la producción" },
          { t: "foto", img: { ...FOTO("for-credencial"), alt: "Una mujer sonríe mientras mira una credencial en el celular", enfoque: "62% 35%" }, titulo: "La credencial con POK", texto: "Al aprobar, POK emite la credencial verificable de la persona." },
          { t: "texto", icono: "alerta", titulo: "Alertas que explican la razón", texto: "No ha ingresado, dejó una entrega o bajó la nota." },
          { t: "texto", icono: "mensaje", titulo: "Una persona aprueba cada mensaje", texto: "El mensaje llega redactado y sale cuando alguien del equipo lo aprueba." },
          { t: "texto", icono: "lista", titulo: "Lista del día para cada tutor", texto: "A quién llamar hoy y por qué, en orden de urgencia." },
          { t: "texto", icono: "grafica", titulo: "Informe semanal", texto: "Quién avanza, quién se atrasa y quién terminó, por persona y por cohorte." },
        ],
      },
      { t: "bloque", tipo: "funciones", iconos: ["persona", "alerta", "lista", "mensaje", "grafica", "chat", "escudo", "ruta", "conexion"] },
      {
        t: "galeria",
        kicker: "Pantallas del demo",
        titulo: "El demo de merahki Forlí muestra la ficha de cada estudiante y el informe para empresas",
        pie: "Datos de ejemplo de una universidad ficticia.",
        items: [
          { img: { src: DEMO("for-ficha-valeria"), alt: "Ficha de ejemplo de Valeria Ospina: la razón de la alerta, el mensaje propuesto y cómo le llega por WhatsApp" }, titulo: "La ficha de Valeria", texto: "La razón de la alerta, el mensaje propuesto y cómo le llega a Valeria por WhatsApp." },
          { img: { src: DEMO("for-celular-mensaje"), alt: "En el celular, la razón por la que Valeria está en la lista de hoy: ocho días sin ingresar y una entrega pendiente", celular: true }, titulo: "La razón de la alerta", texto: "Ocho días sin ingresar y una entrega pendiente, con la regla que la activó." },
          { img: { src: DEMO("for-credencial-siguiente"), alt: "Pantalla de ejemplo con la credencial de Valeria y el siguiente programa de su ruta" }, titulo: "Credencial y siguiente programa", texto: "Al aprobar, Valeria recibe su credencial y el curso que sigue en su ruta." },
          { img: { src: DEMO("for-informe-empresa"), alt: "Informe de ejemplo para una caja de compensación: 35 de 40 personas terminaron, con el avance de cada una" }, titulo: "Informe por empresa", texto: "Una caja de compensación ve cuántas de sus 40 personas terminaron y el avance de cada una." },
        ],
      },
      {
        t: "probar", id: "probar", kicker: "Demo interactivo",
        titulo: "El demo de merahki Forlí muestra a quién contacta un tutor hoy y el mensaje que le envía a una estudiante en riesgo",
        texto: "Mira la lista del día del tutor, abre la ficha de una estudiante que se está atrasando, revisa el mensaje que se le envía y sigue su avance hasta la credencial. El demo completo, el que mostramos en las reuniones, se abre en otra pestaña.",
        pie: "Datos de ejemplo de una universidad ficticia.",
        pantalla: { src: DEMO("for-lista-del-dia"), alt: "Vista previa del demo de merahki Forlí: lista del día de un tutor de ejemplo" },
        celular: { src: DEMO("for-celular-lista"), alt: "Vista previa del demo de merahki Forlí en el celular" },
      },
      { t: "bloque", tipo: "ruta" },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota", n: 0 },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "comparar", kicker: "Los tres productos", titulo: "Cada producto resuelve un paso distinto del recorrido y funciona desde el tercer mes", actual: "forli" },
      { t: "bloque", tipo: "preguntas", id: "preguntas" },
    ],
  },
  en: {
    nombre: "merahki Forlí",
    producto: "forli",
    portada: { ...PORTADA, alt: "A tutor works at night in front of her laptop and takes notes" },
    subnav: [
      { href: "#try", texto: "The demo" },
      { href: "#features", texto: "Features" },
      { href: "#implementation", texto: "Implementation" },
      { href: "#questions", texto: "Questions" },
    ],
    resaltar: ["It flags who needs help and drafts the message that a person on the team approves", "The list says whom to contact first and why", "We define with you which ones go into the first version", "review the message she gets"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "revelar",
        pantalla: { src: DEMO("for-lista-del-dia"), alt: "A sample tutor's daily list: 96 on track, 17 behind and 7 not logged in, with the reason for each alert (screen in Spanish)" },
        celular: { src: DEMO("for-celular-lista"), alt: "The daily list on the tutor's phone, with Valeria Ospina and her two alerts (screen in Spanish)" },
        pie: "Sample data from a fictional university. Screens in Spanish.",
      },
      { t: "bloque", tipo: "tabla" },
      {
        t: "mosaico",
        kicker: "At a glance",
        titulo: "merahki Forlí tells each tutor who to call today and why",
        items: [
          { t: "foto", grande: true, img: { ...FOTO("for-llamada"), alt: "An academic coordinator talks on the phone by his office window", enfoque: "40% 40%" }, titulo: "The alert ends in a phone call", texto: "The coordinator calls whoever has not logged in for days, with the reason in view." },
          { t: "cifra", icono: "grupo", valor: "1,500", texto: "students tracked, included in the subscription" },
          { t: "cifra", icono: "calendario", valor: "3 months", texto: "from mapping your processes to production" },
          { t: "foto", img: { ...FOTO("for-credencial"), alt: "A woman smiles as she looks at a credential on her phone", enfoque: "62% 35%" }, titulo: "The credential with POK", texto: "When the person passes, POK issues their verifiable credential." },
          { t: "texto", icono: "alerta", titulo: "Alerts that explain the reason", texto: "They have not logged in, missed an assignment or their grade dropped." },
          { t: "texto", icono: "mensaje", titulo: "A person approves every message", texto: "The message arrives drafted and goes out when someone on the team approves it." },
          { t: "texto", icono: "lista", titulo: "A daily list for each tutor", texto: "Who to call today and why, in order of urgency." },
          { t: "texto", icono: "grafica", titulo: "Weekly report", texto: "Who is progressing, who is falling behind and who finished, by person and by cohort." },
        ],
      },
      { t: "bloque", tipo: "funciones", iconos: ["persona", "alerta", "lista", "mensaje", "grafica", "chat", "escudo", "ruta", "conexion"] },
      {
        t: "galeria",
        kicker: "Demo screens",
        titulo: "The merahki Forlí demo shows each student's record and the report for companies",
        pie: "Sample data from a fictional university. Screens in Spanish.",
        items: [
          { img: { src: DEMO("for-ficha-valeria"), alt: "Sample record for Valeria Ospina: the reason for the alert, the proposed message and how it reaches her on WhatsApp" }, titulo: "Valeria's record", texto: "The reason for the alert, the proposed message and how it reaches Valeria on WhatsApp." },
          { img: { src: DEMO("for-celular-mensaje"), alt: "On a phone, the reason Valeria is on today's list: eight days without logging in and one pending assignment", celular: true }, titulo: "The reason for the alert", texto: "Eight days without logging in and one pending assignment, with the rule that triggered it." },
          { img: { src: DEMO("for-credencial-siguiente"), alt: "Sample screen with Valeria's credential and the next program in her path" }, titulo: "Credential and next program", texto: "When she passes, Valeria receives her credential and the next course in her path." },
          { img: { src: DEMO("for-informe-empresa"), alt: "Sample report for a family compensation fund: 35 of 40 people finished, with each person's progress" }, titulo: "Report by company", texto: "A family compensation fund sees how many of its 40 people finished and how each one is doing." },
        ],
      },
      {
        t: "probar", id: "try", kicker: "Interactive demo",
        titulo: "The merahki Forlí demo shows who a tutor contacts today and the message sent to a student at risk",
        texto: "See the tutor's daily list, open the record of a student who is falling behind, review the message she gets and follow her progress to the credential. The demo is in Spanish. The full demo, the one we show in meetings, opens in a new tab.",
        pie: "Sample data from a fictional university.",
        pantalla: { src: DEMO("for-lista-del-dia"), alt: "Preview of the merahki Forlí demo: a sample tutor's daily list (in Spanish)" },
        celular: { src: DEMO("for-celular-lista"), alt: "Preview of the merahki Forlí demo on a phone (in Spanish)" },
      },
      { t: "bloque", tipo: "ruta" },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota", n: 0 },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "compare", kicker: "The three products", titulo: "Each product handles a different step of the path and runs from the third month", actual: "forli" },
      { t: "bloque", tipo: "preguntas", id: "questions" },
    ],
  },
};
