import type { Pagina } from "./types";

// merahki Durero (Dec 14, 2026), the e-commerce for the academic offering. Twin of merahki-durero-es.ts:
// same structure, same facts and the same «Per project» labels.
// The page does not say which document an institution can issue based on course hours.
const A = 'class="underline underline-offset-2"';
const PP = "Per project";

export const pagina: Pagina = {
  clave: "merahki-durero",
  lang: "en",
  path: "/merahki-durero",
  altPath: "/es/merahki-durero",
  seo: {
    title: "merahki Durero: e-commerce for educational institutions | merahki.ai",
    description: "E-commerce to sell micro-credentials, courses and diploma programs online. The person buys, pays and is enrolled in your LMS, and each sale reaches your CRM.",
  },
  servicio: { nombre: "merahki Durero", tipo: "E-commerce for micro-credentials, courses and diploma programs", audiencia: "Educational institutions" },
  hero: {
    kicker: "merahki Durero",
    titulo: "merahki Durero is the e-commerce platform for educational institutions that want to sell micro-credentials, courses and diploma programs online",
    subtitulo: "The person buys, pays and is enrolled in the LMS in one flow. Your institution sees each sale in its CRM until POK issues the verifiable credential.",
    puntos: ["Payments go into your institution's account", "Immediate enrollment in the LMS", "Seats for companies and partners", "Verifiable credentials with POK"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/durero-1.webp", alt: "Online store of a sample university with its micro-credentials and the hours and price of each one (screen in Spanish)", pie: "Sample data from a fictional university." },
    demo: "durero",
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "Selling a course still takes forms, payment receipts and manual enrollment",
      items: [
        { titulo: "Enrollment is done by hand", texto: "The person fills in a form, pays separately and sends the receipt. Then someone enrolls them in the LMS." },
        { titulo: "Purchases are left halfway", texto: "People who do not finish paying get no reminder, and nobody knows how many stopped there." },
        { titulo: "Each school sells on its own", texto: "Programs live on different pages, and continuing education builds the total in a spreadsheet." },
      ],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "The person buys and is enrolled in the same flow, with no receipts or emails",
      cabecera: ["Today", "With merahki Durero"],
      filas: [
        ["Form, payment and enrollment are separate steps", "The person chooses, pays and is enrolled in the same flow"],
        ["Companies request their seats by email", "They buy the seats with a purchase order and upload their participants"],
        ["The catalog is a list of separate courses", "Micro-credentials are also sold as a path, with a single price"],
        ["Finance matches payments and enrollments by hand", "The sales report includes the reconciliation and the data for the electronic invoice"],
      ],
    },
    {
      t: "fila",
      id: "demo",
      kicker: "The demo",
      titulo: "The demo shows the full purchase, from the program page to enrollment",
      texto: "Valeria arrives from her conversation with merahki Rembrandt, reviews the program page and pays. The payment in the demo is simulated and the screen says so.",
      puntos: [
        "The page shows the competency it certifies, hours, requirements and price",
        "Enrollment is done as soon as the payment is approved",
        "A sample family compensation fund buys 40 seats",
      ],
      medio: { tipo: "imagen", src: "/paginas/ecosistema/durero-2.webp", alt: "Approved purchase of a sample micro-credential, with the payment received, the LMS enrollment, the CRM record and the receipt (screen in Spanish)", pie: "Sample data from a fictional university. The payment is simulated." },
      invertir: true,
      demo: "durero",
    },
    {
      t: "ruta",
      kicker: "The student's path",
      titulo: "merahki Durero receives people who have chosen a program and gets them enrolled",
      activos: [2, 6],
    },
    {
      t: "funciones",
      id: "features",
      kicker: "Features",
      titulo: "merahki Durero brings together the catalog, payment, enrollment and sales report",
      texto: "Features marked “per project” are defined with you and written into the proposal.",
      columnas: 4,
      items: [
        { etiqueta: PP, titulo: "Catalog with your brand", texto: "The store carries your institution's name and domain.", puntos: ["Search and filters", "Page with competency, hours, requirements and instructor", "Price and credential in view"] },
        { etiqueta: PP, titulo: "Paths and cohorts", texto: "A program is sold on its own, within a path or by cohort.", puntos: ["Paths with one price for the whole path", "Programs that are always open", "Cohorts with a date, minimum enrollment and waiting list"] },
        { etiqueta: PP, titulo: "Online payment", texto: "People pay with the method they already use.", puntos: ["PSE, card and digital wallets", "The payment gateway your institution chooses", "Reminder to people who left the purchase halfway"] },
        { titulo: "The money goes into your account", texto: "The payment for each sale goes into your institution's account. merahki.ai does not receive it or hold it." },
        { etiqueta: PP, titulo: "Immediate enrollment", texto: "Once the payment is approved, the person can enter the course.", puntos: ["Moodle, Brightspace, Canvas or the merahki.ai LMS", "Contact, purchase and progress in your CRM"] },
        { etiqueta: PP, titulo: "Sales to companies and partners", texto: "An organization buys seats for its people.", puntos: ["Purchase order and participant upload", "Prices for alumni, members and groups", "Discount codes"] },
        { etiqueta: PP, titulo: "Control for each area", texto: "Each area sees what it needs.", puntos: ["Each school manages its offering", "Continuing education sees the total", "Sales, reconciliation and invoice data for finance"] },
        { titulo: "Credential with POK", texto: `POK issues the verifiable credential when the person passes. <a ${A} href="/certification">See credentials with POK</a>.` },
      ],
    },
    {
      t: "nota",
      titulo: "If your program is not online yet",
      html: `merahki.ai designs it and turns it into an online course with the material your institution provides. Then it goes on sale in the store. <a ${A} href="/course-virtualization">See course virtualization</a>.`,
    },
    {
      t: "pasos",
      kicker: "How a project starts",
      titulo: "The project starts with a few programs on sale and grows in phases",
      items: [
        { titulo: "Meeting and demo", texto: "You go through the demo and tell us how a person enrolls and pays today." },
        { titulo: "Proposal in phases", texto: "You receive in writing what each phase includes, how long it takes and what it needs from your team." },
        { titulo: "First phase", texto: "The store opens with the programs you choose, your payment gateway and enrollment in your LMS." },
        { titulo: "Next phases", texto: "Paths, sales to companies, finance reports and the other schools are added." },
      ],
    },
    {
      t: "cifras",
      kicker: "Who builds it",
      titulo: "The team behind merahki Durero has designed and run training since 2018",
      items: [
        { valor: "20,000+", etiqueta: "hours of training produced by merahki.ai", fuente: "merahki.ai projects, 2018 to 2026" },
        { valor: "38", etiqueta: "organizations in 8 countries have worked with merahki.ai", fuente: "merahki.ai case studies", href: "/case-studies" },
        { valor: "1,100+", etiqueta: "organizations issue their credentials with POK", fuente: "POK", href: "https://pok.tech" },
      ],
    },
    {
      t: "productos",
      kicker: "The ecosystem",
      titulo: "merahki Rembrandt brings the interested person and merahki Forlí stays with them until they finish",
      productos: ["rembrandt", "forli"],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These questions help you decide whether merahki Durero fits your institution",
      items: [
        { q: "Does it already work at another institution?", a: "Yes, capabilities like these already work at different institutions. merahki Durero is the new product that brings them together. You can see the demo with sample data, and each implementation is defined in phases and written into the proposal." },
        { q: "Who receives the money from the sales?", a: "Your institution. The payment goes into its account through the gateway it chooses, and merahki.ai does not receive it or hold it." },
        { q: "How is it different from course sales in the merahki.ai LMS?", a: "The LMS charges per course, per bundle or by subscription inside the campus. merahki Durero is a store with your domain, paths, sales to companies and finance reports." },
        { q: "Do we have to change our LMS?", a: "No. The person is enrolled in Moodle, Brightspace, Canvas or the merahki.ai LMS. The integration is defined in the project." },
        { q: "Does merahki Durero issue the electronic invoice?", a: "No. It gives finance the data of each sale so your institution can issue the invoice in its own system." },
        { q: "Who makes the courses that are sold?", a: "Your institution provides the material and decides what each program certifies. merahki.ai designs the courses and puts them online if you need it." },
        { q: "How much does merahki Durero cost?", a: "It depends on the number of programs, the integrations and the phases. The price goes in the proposal and there is no list price." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step with merahki Durero is to see the demo in a meeting",
    texto: "Tell us which programs you want to sell, with which payment gateway and in which LMS. We will send you a proposal in phases with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You go through the demo with sample data." },
      { title: "Proposal in phases", desc: "With what each one includes and how long it takes." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
