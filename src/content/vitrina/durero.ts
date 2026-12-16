import type { Vitrina } from "./types";
import { DEMO, FOTO, VIDEO } from "./util";

// merahki Durero en modo oscuro (14-dic-2026). Los textos aprobados siguen en src/content/paginas/merahki-durero-*.ts.
// Cifras del mosaico: solo las del alcance (150 programas, tres meses). El pago del demo es simulado.
// Séptima vuelta (15-dic-2026): el demo es un portal de aprendizaje. El revelar y el demo abren con su portada, y la galería
// suma Mi perfil y la comparación con una ocupación de la CUOC 2025. Capturas con FutureNow University (-v8).

const PORTADA = { video: VIDEO("dur"), foto: FOTO("dur-hero").src, fotoMovil: FOTO("dur-hero").movil, enfoque: "64% 45%" };

export const vitrina: Record<"es" | "en", Vitrina> = {
  es: {
    nombre: "merahki Durero",
    producto: "durero",
    portada: { ...PORTADA, alt: "Una mujer sonríe frente al portátil al atardecer, en la mesa de su casa" },
    subnav: [
      { href: "#probar", texto: "El demo" },
      { href: "#funciones", texto: "Funciones" },
      { href: "#implementacion", texto: "Implementación" },
      { href: "#preguntas", texto: "Preguntas" },
    ],
    resaltar: ["compra, paga y queda inscrita en el LMS en un solo recorrido", "revisa la ficha del programa y paga", "Contigo definimos cuáles entran en la primera versión", "termina en Mi perfil"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "revelar",
        pantalla: { src: DEMO("dur-portada"), alt: "Portada de ejemplo del portal de aprendizaje: el curso Pensamiento creativo e innovación con su video, el botón para inscribirse y la fila para seguir donde ibas" },
        celular: { src: DEMO("dur-celular-inicio"), alt: "El portal de ejemplo en el celular, con la portada de un curso y la barra de Cursos, Buscar, Mi ruta, Bienestar y Mi perfil" },
        pie: "Datos de ejemplo de una universidad ficticia. El pago es simulado.",
      },
      { t: "bloque", tipo: "tabla" },
      {
        t: "mosaico",
        kicker: "De un vistazo",
        titulo: "merahki Durero vende con tu marca y el pago llega a tu cuenta",
        items: [
          { t: "foto", grande: true, img: { ...FOTO("dur-empresa"), alt: "Una directora de gestión humana revisa cursos en el portátil con un colega", enfoque: "45% 50%" }, titulo: "Empresas y cajas compran cupos", texto: "Una organización compra cupos para su gente con orden de compra y carga a los participantes." },
          { t: "cifra", icono: "catalogo", valor: "150", texto: "programas de tu catálogo se cargan en la implementación" },
          { t: "cifra", icono: "calendario", valor: "3 meses", texto: "desde el levantamiento de procesos hasta la producción" },
          { t: "foto", img: { ...FOTO("dur-tesoreria"), alt: "Un analista de tesorería revisa gráficas de ventas en dos pantallas", enfoque: "50% 50%" }, titulo: "Tesorería ve cada venta", texto: "El reporte de ventas trae la conciliación y los datos para la factura electrónica." },
          { t: "texto", icono: "cuenta", titulo: "El dinero llega a tu cuenta", texto: "merahki.ai no recibe ni retiene el pago de las ventas." },
          { t: "texto", icono: "pago", titulo: "PSE, tarjeta y billeteras", texto: "Con la pasarela de pago que escoja tu institución." },
          { t: "texto", icono: "capas", titulo: "Inscripción inmediata", texto: "Al aprobarse el pago, la persona ya puede entrar al curso en tu LMS." },
          { t: "texto", icono: "credencial", titulo: "Credenciales y habilidades con POK", texto: "POK emite la credencial, y en Mi perfil la persona ve qué le falta para una ocupación de la CUOC 2025." },
        ],
      },
      { t: "bloque", tipo: "funciones", iconos: ["tienda", "ruta", "pago", "capas", "grupo", "grafica", "persona", "credencial"] },
      { t: "bloque", tipo: "nota", n: 0 },
      {
        t: "galeria",
        kicker: "Pantallas del demo",
        titulo: "El demo de merahki Durero muestra el catálogo, la compra, el perfil de la estudiante y el panel de ventas",
        pie: "Datos de ejemplo de una universidad ficticia. El pago es simulado.",
        items: [
          { img: { src: DEMO("dur-catalogo"), alt: "Catálogo de ejemplo con 17 programas, buscador, filtros por ruta, inicio y nivel, y tarjetas con horas y precio" }, titulo: "Catálogo con buscador y filtros", texto: "Cada programa muestra horas, nivel, calificación y precio, y se filtra por ruta, inicio y nivel." },
          { img: { src: DEMO("dur-ficha"), alt: "Ficha de ejemplo del curso Excel para análisis de datos, con el docente, el precio, el botón para inscribirse, los módulos y el nivel" }, titulo: "Ficha del curso", texto: "Quién lo dicta, cuántos módulos tiene, el nivel, el ritmo y el precio, con el botón para inscribirse." },
          { img: { src: DEMO("dur-celular-pago"), alt: "Pasarela de ejemplo en el celular: el dinero va a la cuenta de la universidad y el pago de prueba no cobra nada", celular: true }, titulo: "Pago de prueba", texto: "El dinero va a la cuenta de la institución. En el demo, el pago no cobra nada." },
          { img: { src: DEMO("dur-inscripcion"), alt: "Pantalla de ejemplo con la inscripción lista, el comprobante y lo que pasó después del pago" }, titulo: "Inscripción lista", texto: "Después del pago, la persona queda inscrita en el LMS, su compra llega al CRM y recibe el comprobante." },
          { img: { src: DEMO("dur-perfil"), alt: "Mi perfil de una estudiante de ejemplo, con su mapa de habilidades por familia y el avance en cada una" }, titulo: "Mi perfil", texto: "El mapa de habilidades se arma con las competencias de las credenciales de la persona." },
          { img: { src: DEMO("dur-comparacion"), alt: "Comparación de ejemplo con la ocupación Asistenta estadística de la CUOC 2025: afinidad media, 4 de 10 habilidades y 6 por completar" }, titulo: "Comparación con una ocupación", texto: "Cuántas habilidades de una ocupación de la CUOC 2025 ya demostró la persona, cuáles le faltan y qué curso sube su afinidad." },
          { img: { src: DEMO("dur-panel-ventas"), alt: "Panel de ventas de ejemplo con las ventas, los inscritos, las compras y los pagos por cruzar con el banco" }, titulo: "Panel de ventas", texto: "Ventas, inscritos, pedidos de organizaciones y pagos por conciliar." },
        ],
      },
      {
        t: "probar", id: "probar", kicker: "Demo interactivo",
        titulo: "El demo de merahki Durero muestra cómo una persona compra un curso y compara sus habilidades con una ocupación",
        texto: "Empieza en la portada, abre la ficha de un curso, haz la compra simulada y termina en Mi perfil, donde Valeria compara sus habilidades con una ocupación de la CUOC 2025. Ningún pago es real. El demo completo, el que mostramos en las reuniones, se abre en otra pestaña y trae también el panel de tesorería.",
        pie: "Datos de ejemplo de una universidad ficticia.",
        pantalla: { src: DEMO("dur-portada"), alt: "Vista previa del demo de merahki Durero: la portada del portal con el curso Pensamiento creativo e innovación" },
        celular: { src: DEMO("dur-celular-inicio"), alt: "Vista previa del demo de merahki Durero en el celular" },
      },
      { t: "bloque", tipo: "ruta" },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota", n: 1 },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "comparar", kicker: "Los cuatro productos", titulo: "Cada producto resuelve un paso distinto del recorrido y funciona desde el tercer mes", actual: "durero" },
      { t: "bloque", tipo: "preguntas", id: "preguntas" },
    ],
  },
  en: {
    nombre: "merahki Durero",
    producto: "durero",
    portada: { ...PORTADA, alt: "A woman smiles at her laptop at sunset, at the table in her home" },
    subnav: [
      { href: "#try", texto: "The demo" },
      { href: "#features", texto: "Features" },
      { href: "#implementation", texto: "Implementation" },
      { href: "#questions", texto: "Questions" },
    ],
    resaltar: ["buys, pays and is enrolled in the LMS in one flow", "reviews the program page and pays", "We define with you which ones go into the first version", "end in My profile"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "revelar",
        pantalla: { src: DEMO("dur-portada"), alt: "Sample home page of the learning portal: the Creative thinking and innovation course with its video, the enroll button and the row to continue where you left off (screen in Spanish)" },
        celular: { src: DEMO("dur-celular-inicio"), alt: "The sample portal on a phone, with a course home page and the Courses, Search, My path, Wellbeing and My profile bar (screen in Spanish)" },
        pie: "Sample data from a fictional university. The payment is simulated. Screens in Spanish.",
      },
      { t: "bloque", tipo: "tabla" },
      {
        t: "mosaico",
        kicker: "At a glance",
        titulo: "merahki Durero sells under your brand and the payment goes to your account",
        items: [
          { t: "foto", grande: true, img: { ...FOTO("dur-empresa"), alt: "A human resources director reviews courses on a laptop with a colleague", enfoque: "45% 50%" }, titulo: "Companies and funds buy seats", texto: "An organization buys seats for its people with a purchase order and uploads the participants." },
          { t: "cifra", icono: "catalogo", valor: "150", texto: "programs from your catalog are loaded during implementation" },
          { t: "cifra", icono: "calendario", valor: "3 months", texto: "from mapping your processes to production" },
          { t: "foto", img: { ...FOTO("dur-tesoreria"), alt: "A treasury analyst reviews sales charts on two screens", enfoque: "50% 50%" }, titulo: "Treasury sees every sale", texto: "The sales report includes the reconciliation and the data for the electronic invoice." },
          { t: "texto", icono: "cuenta", titulo: "The money goes to your account", texto: "merahki.ai does not receive or hold the payment for any sale." },
          { t: "texto", icono: "pago", titulo: "Bank transfer, card and wallets", texto: "Through the payment gateway your institution chooses." },
          { t: "texto", icono: "capas", titulo: "Immediate enrollment", texto: "Once the payment is approved, the person can enter the course in your LMS." },
          { t: "texto", icono: "credencial", titulo: "Credentials and skills with POK", texto: "POK issues the credential, and in My profile the person sees what they still need for a CUOC 2025 occupation." },
        ],
      },
      { t: "bloque", tipo: "funciones", iconos: ["tienda", "ruta", "pago", "capas", "grupo", "grafica", "persona", "credencial"] },
      { t: "bloque", tipo: "nota", n: 0 },
      {
        t: "galeria",
        kicker: "Demo screens",
        titulo: "The merahki Durero demo shows the catalog, the purchase, the student's profile and the sales dashboard",
        pie: "Sample data from a fictional university. The payment is simulated. Screens in Spanish.",
        items: [
          { img: { src: DEMO("dur-catalogo"), alt: "Sample catalog with 17 programs, search, filters by path, start date and level, and cards with hours and price" }, titulo: "Catalog with search and filters", texto: "Each program shows hours, level, rating and price, and can be filtered by path, start date and level." },
          { img: { src: DEMO("dur-ficha"), alt: "Sample page for the Excel for data analysis course, with the instructor, the price, the enroll button, the modules and the level" }, titulo: "Course page", texto: "Who teaches it, how many modules it has, the level, the pace and the price, with the enroll button." },
          { img: { src: DEMO("dur-celular-pago"), alt: "Sample payment gateway on a phone: the money goes to the university's account and the test payment charges nothing", celular: true }, titulo: "Test payment", texto: "The money goes to the institution's account. In the demo, the payment charges nothing." },
          { img: { src: DEMO("dur-inscripcion"), alt: "Sample screen with the completed enrollment, the receipt and what happened after the payment" }, titulo: "Enrollment complete", texto: "After paying, the person is enrolled in the LMS, the purchase reaches the CRM and they receive the receipt." },
          { img: { src: DEMO("dur-perfil"), alt: "My profile of a sample student, with her skills map by family and her progress in each one" }, titulo: "My profile", texto: "The skills map is built from the competencies in the person's credentials." },
          { img: { src: DEMO("dur-comparacion"), alt: "Sample comparison with the Statistical assistant occupation in CUOC 2025: medium match, 4 of 10 skills and 6 to go" }, titulo: "Comparison with an occupation", texto: "How many skills of a CUOC 2025 occupation the person has already shown, which ones are missing and which course raises the match." },
          { img: { src: DEMO("dur-panel-ventas"), alt: "Sample sales dashboard with sales, enrollments, purchases and payments to match with the bank" }, titulo: "Sales dashboard", texto: "Sales, enrollments, orders from organizations and payments to reconcile." },
        ],
      },
      {
        t: "probar", id: "try", kicker: "Interactive demo",
        titulo: "The merahki Durero demo shows how a person buys a course and compares their skills with an occupation",
        texto: "Start on the home page, open a course page, make the simulated purchase and end in My profile, where Valeria compares her skills with a CUOC 2025 occupation. No payment is real. The demo is in Spanish. The full demo, the one we show in meetings, opens in a new tab and also includes the finance dashboard.",
        pie: "Sample data from a fictional university.",
        pantalla: { src: DEMO("dur-portada"), alt: "Preview of the merahki Durero demo: the portal home page with the Creative thinking and innovation course (in Spanish)" },
        celular: { src: DEMO("dur-celular-inicio"), alt: "Preview of the merahki Durero demo on a phone (in Spanish)" },
      },
      { t: "bloque", tipo: "ruta" },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota", n: 1 },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "compare", kicker: "The four products", titulo: "Each product handles a different step of the path and runs from the third month", actual: "durero" },
      { t: "bloque", tipo: "preguntas", id: "questions" },
    ],
  },
};
