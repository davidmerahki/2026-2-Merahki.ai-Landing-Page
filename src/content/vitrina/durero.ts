import type { Vitrina } from "./types";
import { DEMO, FOTO, VIDEO } from "./util";

// merahki Durero en modo oscuro. Los textos de la página siguen en src/content/paginas/merahki-durero-*.ts.
// Octava vuelta (dic-2026): después del problema van «Cómo funciona» en tres pasos y el demo guiado, que sube del noveno al tercer lugar.
// Sale la sección «revelar»: mostraba la misma portada del demo que el póster del demo guiado.
// Las capturas «-cerca» son recortes de las -v8 sin la barra del demo ni el menú lateral, para que el texto se lea.
// La galería cuenta la compra en orden y termina en lo que ve la institución. Cifras del mosaico: solo las del alcance (150 programas, tres meses).

const PORTADA = { video: VIDEO("dur"), foto: FOTO("dur-hero").src, fotoMovil: FOTO("dur-hero").movil, enfoque: "64% 45%" };

export const vitrina: Record<"es" | "en", Vitrina> = {
  es: {
    nombre: "merahki Durero",
    producto: "durero",
    portada: { ...PORTADA, alt: "Una mujer sonríe frente al portátil al atardecer, en la mesa de su casa", pantalla: { src: DEMO("dur-inscripcion-cerca"), alt: "Pantalla de ejemplo: pago aprobado, inscripción lista y comprobante a nombre de la universidad" } },
    subnav: [
      { href: "#como-funciona", texto: "Cómo funciona" },
      { href: "#probar", texto: "El demo" },
      { href: "#funciones", texto: "Funciones" },
      { href: "#implementacion", texto: "Implementación" },
      { href: "#preguntas", texto: "Preguntas" },
    ],
    resaltar: ["La persona paga, queda inscrita en tu LMS y el dinero entra a tu cuenta", "sigue la barra de arriba", "Contigo definimos cuáles entran en la primera versión"],
    orden: [
      { t: "bloque", tipo: "problema" },
      { t: "bloque", tipo: "pasos", n: 0 },
      {
        t: "probar", id: "probar", kicker: "Demo guiado",
        titulo: "Prueba la compra de un curso en cinco pasos, sin salir de esta página",
        texto: "Haz clic en «Probar el demo aquí» y sigue la barra de arriba. Ningún pago es real. El demo completo se abre en otra pestaña y muestra también los pedidos de empresas y la conciliación.",
        pasos: [
          { titulo: "Entra al e-commerce", texto: "Tiene la marca de la universidad de ejemplo. Toca «Ver el curso»" },
          { titulo: "Revisa la ficha", texto: "Mira el docente, los módulos y el valor, y toca «Inscribirme»" },
          { titulo: "Paga de prueba", texto: "Escoge el medio de pago. El dinero va a la cuenta de la institución" },
          { titulo: "Mira la inscripción", texto: "Al aprobarse el pago, la persona queda inscrita en el LMS" },
          { titulo: "Mira la venta", texto: "La compra ya aparece en el panel de tu equipo" },
        ],
        pie: "Datos de ejemplo de una universidad ficticia.",
        pantalla: { src: DEMO("dur-guiado-paso-1"), alt: "Paso 1 del demo de merahki Durero: el e-commerce con la marca de una universidad de ejemplo y el curso Pensamiento creativo e innovación" },
        celular: { src: DEMO("dur-celular-inicio"), alt: "Vista previa del demo de merahki Durero en el celular" },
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
          { t: "texto", icono: "credencial", titulo: "Credenciales verificables con POK", texto: "POK emite la credencial cuando la persona aprueba el curso." },
        ],
      },
      {
        t: "galeria",
        kicker: "Pantallas del demo",
        titulo: "Así se ve merahki Durero para quien compra y para tu equipo",
        pie: "Datos de ejemplo de una universidad ficticia. El pago es simulado.",
        items: [
          { img: { src: DEMO("dur-catalogo-cerca"), alt: "Catálogo de ejemplo con 17 programas, buscador, filtros por ruta, inicio y nivel, y tarjetas con horas y precio" }, titulo: "1. Catálogo", texto: "La persona busca en tu oferta y filtra por ruta, fecha de inicio y nivel." },
          { img: { src: DEMO("dur-ficha-cerca"), alt: "Ficha de ejemplo del curso Excel para análisis de datos, con el docente, el precio, el botón para inscribirse, los módulos y el nivel" }, titulo: "2. Ficha del curso", texto: "Ve quién lo dicta, qué aprende, cuánto dura y cuánto vale, con el botón para inscribirse." },
          { img: { src: DEMO("dur-celular-pago-cerca"), alt: "Pasarela de ejemplo en el celular: el dinero va a la cuenta de la universidad y el pago de prueba no cobra nada", celular: true }, titulo: "3. Pago", texto: "Paga desde el celular y el dinero va a la cuenta de tu institución. En el demo no se cobra nada." },
          { img: { src: DEMO("dur-inscripcion-cerca"), alt: "Pantalla de ejemplo con la inscripción lista, el comprobante y lo que pasó después del pago" }, titulo: "4. Inscripción lista", texto: "Queda inscrita en el LMS, la compra llega al CRM y recibe su comprobante." },
          { img: { src: DEMO("dur-panel-ventas-cerca"), alt: "Panel de ventas de ejemplo con la compra recién hecha, las ventas, los inscritos, las compras y el valor promedio" }, titulo: "5. Panel de ventas", texto: "Tu equipo ve la compra que se acaba de hacer, el total de ventas, los inscritos y el valor promedio." },
          { img: { src: DEMO("dur-perfil-cerca"), alt: "Mi perfil de una estudiante de ejemplo, con su mapa de habilidades por familia y el avance en cada una" }, titulo: "6. Mi perfil", texto: "Después de comprar, la persona ve su mapa de habilidades, armado con sus credenciales de POK." },
        ],
      },
      { t: "bloque", tipo: "funciones", iconos: ["tienda", "pago", "capas", "grupo", "grafica", "ruta", "persona", "credencial"] },
      { t: "bloque", tipo: "nota", n: 0 },
      { t: "bloque", tipo: "pasos", n: 1 },
      { t: "bloque", tipo: "nota", n: 1 },
      { t: "bloque", tipo: "ruta" },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "comparar", kicker: "Los cuatro productos", titulo: "Cada producto resuelve un paso distinto del recorrido y funciona desde el tercer mes", actual: "durero" },
      { t: "bloque", tipo: "preguntas", id: "preguntas" },
    ],
  },
  en: {
    nombre: "merahki Durero",
    producto: "durero",
    portada: { ...PORTADA, alt: "A woman smiles at her laptop at sunset, at the table in her home", pantalla: { src: DEMO("dur-inscripcion-cerca"), alt: "Sample screen: payment approved, enrollment complete and a receipt issued to the university (in Spanish)" } },
    subnav: [
      { href: "#how-it-works", texto: "How it works" },
      { href: "#try", texto: "The demo" },
      { href: "#features", texto: "Features" },
      { href: "#implementation", texto: "Implementation" },
      { href: "#questions", texto: "Questions" },
    ],
    resaltar: ["The person pays, is enrolled in your LMS and the money goes to your account", "follow the bar at the top", "We define with you which ones go into the first version"],
    orden: [
      { t: "bloque", tipo: "problema" },
      { t: "bloque", tipo: "pasos", n: 0 },
      {
        t: "probar", id: "try", kicker: "Guided demo",
        titulo: "Try buying a course in five steps, without leaving this page",
        texto: "Click “Try the demo here” and follow the bar at the top. No payment is real. The full demo, in Spanish, opens in a new tab and also shows orders from companies and the reconciliation.",
        pasos: [
          { titulo: "Enter the store", texto: "It carries the sample university's brand. Click “See the course”" },
          { titulo: "Read the course page", texto: "Check the instructor, the modules and the price, and click “Enroll”" },
          { titulo: "Make a test payment", texto: "Choose how to pay. The money goes to the institution's account" },
          { titulo: "See the enrollment", texto: "Once the payment is approved, the person is enrolled in the LMS" },
          { titulo: "See the sale", texto: "The purchase already shows on your team's dashboard" },
        ],
        pie: "Sample data from a fictional university.",
        pantalla: { src: DEMO("dur-guiado-paso-1"), alt: "Step 1 of the merahki Durero demo: the online store with a sample university's brand and the Creative thinking and innovation course (screen in Spanish)" },
        celular: { src: DEMO("dur-celular-inicio"), alt: "Preview of the merahki Durero demo on a phone (in Spanish)" },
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
          { t: "foto", img: { ...FOTO("dur-tesoreria"), alt: "A treasury analyst reviews sales charts on two screens", enfoque: "50% 50%" }, titulo: "Finance sees every sale", texto: "The sales report includes the reconciliation and the data for the electronic invoice." },
          { t: "texto", icono: "cuenta", titulo: "The money goes to your account", texto: "merahki.ai does not receive or hold the payment for any sale." },
          { t: "texto", icono: "pago", titulo: "Bank transfer, card and wallets", texto: "Through the payment gateway your institution chooses." },
          { t: "texto", icono: "capas", titulo: "Immediate enrollment", texto: "Once the payment is approved, the person can enter the course in your LMS." },
          { t: "texto", icono: "credencial", titulo: "Verifiable credentials with POK", texto: "POK issues the credential when the person passes the course." },
        ],
      },
      {
        t: "galeria",
        kicker: "Demo screens",
        titulo: "This is what merahki Durero looks like for buyers and for your team",
        pie: "Sample data from a fictional university. The payment is simulated. Screens in Spanish.",
        items: [
          { img: { src: DEMO("dur-catalogo-cerca"), alt: "Sample catalog with 17 programs, search, filters by path, start date and level, and cards with hours and price" }, titulo: "1. Catalog", texto: "The person searches your offering and filters by path, start date and level." },
          { img: { src: DEMO("dur-ficha-cerca"), alt: "Sample page for the Excel for data analysis course, with the instructor, the price, the enroll button, the modules and the level" }, titulo: "2. Course page", texto: "They see who teaches it, what they learn, how long it takes and what it costs, with the enroll button." },
          { img: { src: DEMO("dur-celular-pago-cerca"), alt: "Sample payment gateway on a phone: the money goes to the university's account and the test payment charges nothing", celular: true }, titulo: "3. Payment", texto: "They pay from their phone and the money goes to your institution's account. The demo charges nothing." },
          { img: { src: DEMO("dur-inscripcion-cerca"), alt: "Sample screen with the completed enrollment, the receipt and what happened after the payment" }, titulo: "4. Enrollment complete", texto: "They are enrolled in the LMS, the purchase reaches the CRM and they get their receipt." },
          { img: { src: DEMO("dur-panel-ventas-cerca"), alt: "Sample sales dashboard with the latest purchase, sales, enrollments, purchases and average value" }, titulo: "5. Sales dashboard", texto: "Your team sees the purchase that was just made, total sales, enrollments and the average value." },
          { img: { src: DEMO("dur-perfil-cerca"), alt: "My profile of a sample student, with her skills map by family and her progress in each one" }, titulo: "6. My profile", texto: "After buying, the person sees their skills map, built from their POK credentials." },
        ],
      },
      { t: "bloque", tipo: "funciones", iconos: ["tienda", "pago", "capas", "grupo", "grafica", "ruta", "persona", "credencial"] },
      { t: "bloque", tipo: "nota", n: 0 },
      { t: "bloque", tipo: "pasos", n: 1 },
      { t: "bloque", tipo: "nota", n: 1 },
      { t: "bloque", tipo: "ruta" },
      { t: "bloque", tipo: "cifras" },
      { t: "comparacion", id: "compare", kicker: "The four products", titulo: "Each product handles a different step of the path and runs from the third month", actual: "durero" },
      { t: "bloque", tipo: "preguntas", id: "questions" },
    ],
  },
};
