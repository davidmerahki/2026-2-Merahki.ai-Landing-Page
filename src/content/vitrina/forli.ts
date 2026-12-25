import type { Vitrina } from "./types";
import { DEMO, FOTO, VIDEO } from "./util";

// merahki Forlí en modo oscuro (14-dic-2026). Los textos aprobados siguen en src/content/paginas/merahki-forli-*.ts.
// Orden del 24-dic-2026: problema, cuatro pasos y demo guiado seguidos. Desde el 25-dic-2026 el demo guía con burbujas (diez momentos) y la página ya no lista sus pasos.
// Cifras del mosaico: solo las del alcance (1.500 estudiantes en seguimiento, tres meses). La recomendación del
// siguiente programa y los mensajes por WhatsApp se agregan después: el mosaico no los cuenta como incluidos.

const PORTADA = { video: VIDEO("for"), foto: FOTO("for-hero").src, fotoMovil: FOTO("for-hero").movil, enfoque: "58% 45%" };

export const vitrina: Record<"es" | "en", Vitrina> = {
  es: {
    nombre: "merahki Forlí",
    producto: "forli",
    portada: { ...PORTADA, alt: "Una tutora trabaja de noche frente al portátil y toma notas", pantalla: { src: DEMO("for-guiado-portada"), alt: "Paso 1 del demo de merahki Forlí en el celular: la lista del día de una tutora, con dos personas y la razón de cada alerta", celular: true } },
    subnav: [
      { href: "#como-funciona", texto: "Cómo funciona" },
      { href: "#probar", texto: "El demo" },
      { href: "#funciones", texto: "Funciones" },
      { href: "#implementacion", texto: "Implementación" },
      { href: "#preguntas", texto: "Preguntas" },
    ],
    resaltar: ["a quién contactar hoy y por qué", "Contigo definimos cuáles entran en la primera versión", "aprueba el mensaje"],
    orden: [
      { t: "bloque", tipo: "problema" },
      { t: "bloque", tipo: "pasos", n: 0 },
      {
        t: "probar", id: "probar", kicker: "Demo guiado",
        titulo: "Acompaña a Valeria, una estudiante de ejemplo, desde su primera semana hasta su credencial",
        texto: "Es el demo real. Una burbuja te sugiere dónde hacer clic en cada uno de los diez momentos: el curso de Valeria, la alerta que recibe su tutora, el mensaje aprobado, la credencial y el informe para la empresa. Puedes cerrarla y recorrer el demo a tu manera.",
        pie: "Datos de ejemplo de una universidad ficticia.",
        pantalla: { src: DEMO("for-burbuja-pc"), alt: "Inicio del demo de merahki Forlí: el LMS de una estudiante de ejemplo y una burbuja que señala el botón «Continuar en la semana 1»" },
        celular: { src: DEMO("for-burbuja-cel"), alt: "Inicio del demo de merahki Forlí en el celular, con la burbuja que señala el botón «Continuar en la semana 1»" },
      },
      { t: "bloque", tipo: "tabla" },
      {
        t: "mosaico",
        kicker: "De un vistazo",
        titulo: "merahki Forlí en cifras: 1.500 estudiantes en seguimiento y producción en tres meses",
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
      { t: "bloque", tipo: "funciones", iconos: ["persona", "alerta", "lista", "mensaje", "grafica", "conexion"] },
      {
        t: "galeria",
        id: "informes",
        kicker: "Informes de toda la institución",
        titulo: "Los informes responden cuántas personas terminan, por empresa y en toda la institución",
        texto: "En el demo, 214 de las 828 personas que se registraron en los últimos 90 días ya tienen su credencial. Las cifras de merahki Tiziano, merahki Durero y POK aparecen cuando tu institución los usa.",
        pie: "Datos de ejemplo de una universidad ficticia.",
        items: [
          { img: { src: DEMO("for-informe-empresa"), alt: "Informe de ejemplo para una caja de compensación: 35 de 40 personas terminaron, con el avance de cada una" }, titulo: "Informe por empresa", texto: "Una caja de compensación ve cuántas de sus 40 personas terminaron y el avance de cada una." },
          { img: { src: DEMO("for-informes-registro"), alt: "Informe de ejemplo de toda la institución: 1.314 personas activas, 433 credenciales emitidas y, de las 828 personas que se registraron en 90 días, 214 con su credencial" }, titulo: "Del registro a la credencial", texto: "Cuatro líneas acumuladas, semana a semana: de 828 personas que se registraron en 90 días, 214 ya tienen su credencial." },
          { img: { src: DEMO("for-informes-llegan"), alt: "Diagrama de ejemplo con las 828 personas que se registraron en 90 días: por dónde entraron, la ruta de su primer programa y cómo van hoy. El 32 % llegó por recomendación de merahki Tiziano" }, titulo: "Cómo llegan y cómo van", texto: "Por dónde entró cada persona, la ruta de su primer programa y cómo va hoy. Las entradas son merahki Tiziano, merahki Durero, una empresa o convenio y el registro directo." },
          { img: { src: DEMO("for-informes-ciudades"), alt: "Mapa de Colombia con las personas por ciudad y las 8 ciudades con más registros, encabezadas por Bogotá con 273, Medellín con 99 y Cali con 81" }, titulo: "Personas por ciudad", texto: "El mapa de Colombia y las 8 ciudades con más personas. En el ejemplo, Bogotá reúne 273 de las 828." },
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
    portada: { ...PORTADA, alt: "A tutor works at night in front of her laptop and takes notes", pantalla: { src: DEMO("for-guiado-portada"), alt: "Step 1 of the merahki Forlí demo on a phone: a tutor's daily list with two people and the reason for each alert (screen in Spanish)", celular: true } },
    subnav: [
      { href: "#how-it-works", texto: "How it works" },
      { href: "#try", texto: "The demo" },
      { href: "#features", texto: "Features" },
      { href: "#implementation", texto: "Implementation" },
      { href: "#questions", texto: "Questions" },
    ],
    resaltar: ["whom to contact today and why", "We define with you which ones go into the first version", "approve the message"],
    orden: [
      { t: "bloque", tipo: "problema" },
      { t: "bloque", tipo: "pasos", n: 0 },
      {
        t: "probar", id: "try", kicker: "Guided demo",
        titulo: "Follow Valeria, a sample student, from her first week to her credential",
        texto: "This is the real demo. A bubble suggests where to click at each of the ten moments: Valeria's course, the alert her tutor receives, the approved message, the credential and the report for the company. You can close it and explore the demo your own way. Outside the guided path, some screens are in Spanish.",
        pie: "Sample data from a fictional university.",
        pantalla: { src: DEMO("for-burbuja-pc"), alt: "Start of the merahki Forlí demo: a sample student's LMS and a bubble pointing at the button that continues week 1 (screen in Spanish)" },
        celular: { src: DEMO("for-burbuja-cel"), alt: "Start of the merahki Forlí demo on a phone, with the bubble pointing at the button that continues week 1 (screen in Spanish)" },
      },
      { t: "bloque", tipo: "tabla" },
      {
        t: "mosaico",
        kicker: "At a glance",
        titulo: "merahki Forlí in numbers: 1,500 students tracked and production in three months",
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
      { t: "bloque", tipo: "funciones", iconos: ["persona", "alerta", "lista", "mensaje", "grafica", "conexion"] },
      {
        t: "galeria",
        id: "reports",
        kicker: "Reports for the whole institution",
        titulo: "The reports answer how many people finish, by company and across the institution",
        texto: "In the demo, 214 of the 828 people who signed up in the last 90 days already have their credential. The figures from merahki Tiziano, merahki Durero and POK appear when your institution uses them.",
        pie: "Sample data from a fictional university. Screens in Spanish.",
        items: [
          { img: { src: DEMO("for-informe-empresa"), alt: "Sample report for a family compensation fund: 35 of 40 people finished, with each person's progress" }, titulo: "Report by company", texto: "A family compensation fund sees how many of its 40 people finished and how each one is doing." },
          { img: { src: DEMO("for-informes-registro"), alt: "Sample report for the whole institution: 1,314 active people, 433 credentials issued and, of the 828 people who signed up in 90 days, 214 with their credential (screen in Spanish)" }, titulo: "From sign-up to credential", texto: "Four cumulative lines, week by week: of the 828 people who signed up in 90 days, 214 already have their credential." },
          { img: { src: DEMO("for-informes-llegan"), alt: "Sample diagram of the 828 people who signed up in 90 days: where they came in, the path of their first program and how they are doing today. 32% came through a merahki Tiziano recommendation (screen in Spanish)" }, titulo: "How they arrive and how they are doing", texto: "Where each person came in, the path of their first program and how they are doing today. The entry points are merahki Tiziano, merahki Durero, a company or agreement, and direct sign-up." },
          { img: { src: DEMO("for-informes-ciudades"), alt: "Map of Colombia with people by city and the 8 cities with the most sign-ups, led by Bogotá with 273, Medellín with 99 and Cali with 81 (screen in Spanish)" }, titulo: "People by city", texto: "The map of Colombia and the 8 cities with the most people. In the sample, Bogotá has 273 of the 828." },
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
