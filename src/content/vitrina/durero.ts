import type { Vitrina } from "./types";
import { DEMO, FOTO, VIDEO } from "./util";

// merahki Durero en modo oscuro (14-dic-2026). Los textos aprobados siguen en src/content/paginas/merahki-durero-*.ts.
// Cifras del mosaico: solo las del alcance (150 programas, tres meses). El pago del demo es simulado.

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
    resaltar: ["compra, paga y queda inscrita en el LMS en un solo recorrido", "revisa la ficha del programa y paga", "Contigo definimos cuáles entran en la primera versión", "lo que le llega a tesorería"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "revelar",
        pantalla: { src: DEMO("dur-ficha"), alt: "Ficha de ejemplo del curso Excel para análisis de datos, con horas, duración, nivel, credencial y el botón de compra" },
        celular: { src: DEMO("dur-celular-pago"), alt: "Pasarela de ejemplo en el celular: el dinero va a la cuenta de la universidad y el pago no se cobra" },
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
          { t: "texto", icono: "credencial", titulo: "Credencial con POK", texto: "POK emite la credencial verificable cuando la persona aprueba." },
        ],
      },
      { t: "bloque", tipo: "funciones", iconos: ["tienda", "ruta", "pago", "cuenta", "capas", "grupo", "grafica", "credencial"] },
      { t: "bloque", tipo: "nota", n: 0 },
      {
        t: "galeria",
        kicker: "Pantallas del demo",
        titulo: "El demo de merahki Durero muestra la tienda, la compra y el panel de ventas",
        pie: "Datos de ejemplo de una universidad ficticia. El pago es simulado.",
        items: [
          { img: { src: DEMO("dur-catalogo"), alt: "Catálogo de ejemplo con buscador, filtros por ruta, inicio y nivel, y tarjetas de microcredenciales con horas y precio" }, titulo: "Catálogo con buscador y filtros", texto: "Cada microcredencial muestra horas, semanas, nivel y precio, y se filtra por ruta, inicio y nivel." },
          { img: { src: DEMO("dur-celular-inicio"), alt: "Portada de la tienda de ejemplo en el celular, con el nombre de la universidad y su oferta", celular: true }, titulo: "La tienda en el celular", texto: "La portada lleva el nombre de la institución y su oferta." },
          { img: { src: DEMO("dur-inscripcion"), alt: "Pantalla de ejemplo con la inscripción lista, el comprobante y lo que pasó después del pago" }, titulo: "Inscripción lista", texto: "Después del pago, la persona recibe su acceso al curso y el comprobante." },
          { img: { src: DEMO("dur-panel-ventas"), alt: "Panel de ventas de ejemplo con las ventas del mes, los inscritos y los pagos por conciliar" }, titulo: "Panel de ventas", texto: "Ventas del mes, inscritos y pagos por conciliar." },
        ],
      },
      {
        t: "probar", id: "probar", kicker: "Demo interactivo",
        titulo: "El demo de merahki Durero muestra cómo una persona compra un curso y lo que ve tesorería",
        texto: "Recorre el catálogo, abre la ficha de un curso, haz la compra simulada y mira la confirmación y lo que le llega a tesorería. Ningún pago es real. El demo completo, el que mostramos en las reuniones, se abre en otra pestaña.",
        pie: "Datos de ejemplo de una universidad ficticia.",
        pantalla: { src: DEMO("dur-catalogo"), alt: "Vista previa del demo de merahki Durero: catálogo de ejemplo con cursos, horas y precios" },
        celular: { src: DEMO("dur-celular-inicio"), alt: "Vista previa del demo de merahki Durero en el celular" },
      },
      { t: "bloque", tipo: "ruta" },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota", n: 1 },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "comparar", kicker: "Los tres productos", titulo: "Cada producto resuelve un paso distinto del recorrido y funciona desde el tercer mes", actual: "durero" },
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
    resaltar: ["buys, pays and is enrolled in the LMS in one flow", "reviews the program page and pays", "We define with you which ones go into the first version", "what reaches finance"],
    orden: [
      { t: "bloque", tipo: "problema" },
      {
        t: "revelar",
        pantalla: { src: DEMO("dur-ficha"), alt: "Sample page for the Excel for data analysis course, with hours, duration, level, credential and the buy button (screen in Spanish)" },
        celular: { src: DEMO("dur-celular-pago"), alt: "Sample payment gateway on a phone: the money goes to the university's account and nothing is charged (screen in Spanish)" },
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
          { t: "texto", icono: "credencial", titulo: "Credential with POK", texto: "POK issues the verifiable credential when the person passes." },
        ],
      },
      { t: "bloque", tipo: "funciones", iconos: ["tienda", "ruta", "pago", "cuenta", "capas", "grupo", "grafica", "credencial"] },
      { t: "bloque", tipo: "nota", n: 0 },
      {
        t: "galeria",
        kicker: "Demo screens",
        titulo: "The merahki Durero demo shows the store, the purchase and the sales dashboard",
        pie: "Sample data from a fictional university. The payment is simulated. Screens in Spanish.",
        items: [
          { img: { src: DEMO("dur-catalogo"), alt: "Sample catalog with search, filters by path, start date and level, and micro-credential cards with hours and price" }, titulo: "Catalog with search and filters", texto: "Each micro-credential shows hours, weeks, level and price, and can be filtered by path, start date and level." },
          { img: { src: DEMO("dur-celular-inicio"), alt: "Home page of the sample store on a phone, with the university's name and offering", celular: true }, titulo: "The store on a phone", texto: "The home page carries the institution's name and its offering." },
          { img: { src: DEMO("dur-inscripcion"), alt: "Sample screen with the completed enrollment, the receipt and what happened after the payment" }, titulo: "Enrollment complete", texto: "After paying, the person receives access to the course and the receipt." },
          { img: { src: DEMO("dur-panel-ventas"), alt: "Sample sales dashboard with the month's sales, enrollments and payments to reconcile" }, titulo: "Sales dashboard", texto: "The month's sales, enrollments and payments to reconcile." },
        ],
      },
      {
        t: "probar", id: "try", kicker: "Interactive demo",
        titulo: "The merahki Durero demo shows how a person buys a course and what finance sees",
        texto: "Browse the catalog, open a course page, make the simulated purchase and see the confirmation and what reaches finance. No payment is real. The demo is in Spanish. The full demo, the one we show in meetings, opens in a new tab.",
        pie: "Sample data from a fictional university.",
        pantalla: { src: DEMO("dur-catalogo"), alt: "Preview of the merahki Durero demo: a sample catalog with courses, hours and prices (in Spanish)" },
        celular: { src: DEMO("dur-celular-inicio"), alt: "Preview of the merahki Durero demo on a phone (in Spanish)" },
      },
      { t: "bloque", tipo: "ruta" },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "nota", n: 1 },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "compare", kicker: "The three products", titulo: "Each product handles a different step of the path and runs from the third month", actual: "durero" },
      { t: "bloque", tipo: "preguntas", id: "questions" },
    ],
  },
};
