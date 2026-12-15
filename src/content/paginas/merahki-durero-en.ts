import type { Pagina } from "./types";

// merahki Durero (Dec 14, 2026). Seventh round (Dec 15, 2026): the store becomes the learning portal of the demo. Twin of merahki-durero-es.ts:
// same structure and same facts.
// The page does not say which document an institution can issue based on course hours.
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "merahki-durero",
  lang: "en",
  path: "/merahki-durero",
  altPath: "/es/merahki-durero",
  seo: {
    title: "merahki Durero: learning portal for educational institutions | merahki.ai",
    description: "Learning portal to sell micro-credentials, courses and diploma programs online. The person pays, is enrolled in your LMS and sees their path and POK credentials.",
  },
  servicio: { nombre: "merahki Durero", tipo: "Learning portal and online sales of micro-credentials, courses and diploma programs", audiencia: "Educational institutions" },
  hero: {
    kicker: "merahki Durero",
    titulo: "merahki Durero is the learning portal for educational institutions that want to sell micro-credentials, courses and diploma programs online",
    subtitulo: "The person buys, pays and is enrolled in the LMS in one flow. Then the portal shows their path, their POK credentials, the skills they still need for an occupation in Colombia's CUOC 2025 classification and the courses that build them.",
    puntos: ["Payments go into your institution's account", "Immediate enrollment in the LMS", "Path, wellbeing and profile for each student", "Verifiable credentials with POK"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/dur-portada-v8.webp", alt: "Learning portal of a sample university with the featured course and the Courses, My path, Wellbeing and My profile menu (screen in Spanish)", pie: "Sample data from a fictional university." },
    demo: "durero",
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "Selling a course still takes forms and manual enrollment, and after the purchase the person cannot see what comes next",
      items: [
        { titulo: "Enrollment is done by hand", texto: "The person fills in a form, pays separately and sends the receipt. Then someone enrolls them in the LMS." },
        { titulo: "Purchases are left halfway", texto: "People who do not finish paying get no reminder, and nobody knows how many stopped there." },
        { titulo: "Nobody shows them the next course", texto: "The person finishes a course and has nowhere to see their path, their credentials or what they still need for the role they want. Enrolling again is up to them." },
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
        ["The catalog is a list of separate courses", "The portal organizes courses by path and by skill, and each person sees their next step"],
        ["Finance matches payments and enrollments by hand", "The sales report includes the reconciliation and the data for the electronic invoice"],
      ],
    },
    {
      t: "fila",
      id: "demo",
      kicker: "The demo",
      titulo: "The demo shows the portal of a fictional university, from the home page to the student's skills profile",
      texto: "Valeria arrives from her conversation with merahki Tiziano, reviews the program page and pays. Then she opens My profile and sees how far she is from an occupation in CUOC 2025. The payment in the demo is simulated and the screen says so.",
      puntos: [
        "The home page opens with a course video and rows by path and by skill",
        "Enrollment is done as soon as the payment is approved",
        "My profile compares her credentials with an occupation in CUOC 2025",
      ],
      medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/dur-inscripcion-v8.webp", alt: "Approved purchase of a sample micro-credential, with the payment received, the LMS enrollment, the CRM record and the receipt (screen in Spanish)", pie: "Sample data from a fictional university. The payment is simulated." },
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
      titulo: "merahki Durero brings together the catalog, payment, enrollment, the student portal and the sales report",
      texto: "We define with you which ones go into the first version. The others are added later.",
      columnas: 4,
      items: [
        { titulo: "Catalog with your brand", texto: "The portal carries your institution's name and domain.", puntos: ["Home page with video and rows by path and by skill", "Search and filters", "Page with competency, hours, requirements, instructor and price"] },
        { titulo: "Paths and cohorts", texto: "A program is sold on its own, within a path or by cohort.", puntos: ["Paths with one price for the whole path", "Programs that are always open", "Cohorts with a date, minimum enrollment and waiting list"] },
        { titulo: "Online payment to your account", texto: "People pay with the method they already use, and the money goes into your institution's account. merahki.ai does not receive it or hold it.", puntos: ["PSE, card and digital wallets", "The payment gateway your institution chooses", "Reminder to people who left the purchase halfway"] },
        { titulo: "Immediate enrollment", texto: "Once the payment is approved, the person can enter the course.", puntos: ["Moodle, Brightspace, Canvas or the merahki.ai LMS", "Contact, purchase and progress in your CRM"] },
        { titulo: "Sales to companies and partners", texto: "An organization buys seats for its people.", puntos: ["Purchase order and participant upload", "Prices for alumni, members and groups", "Discount codes"] },
        { titulo: "Control for each area", texto: "Each area sees what it needs.", puntos: ["Each school manages its offering", "Continuing education sees the total", "Sales, reconciliation and invoice data for finance"] },
        { titulo: "My path and Wellbeing", texto: "The person sees the progress of their path and books your institution's wellbeing sessions.", puntos: ["Next step, hours left and estimated time", "The credential for each step of the path", "Active breaks, psychological support, workshops and cohort meetups"] },
        { titulo: "My profile with POK", texto: `POK issues the verifiable credential when the person passes. In My profile they keep it, share it and see their skills against an occupation in CUOC 2025. <a ${A} href="/certification">See credentials with POK</a>.`, puntos: ["Credential wallet with verification", "Skills map built from their credentials", "Match with CUOC 2025 occupations and what is missing"] },
      ],
    },
    {
      t: "nota",
      titulo: "If your program is not online yet",
      html: `merahki.ai designs it and turns it into an online course with the material your institution provides. Then it goes on sale in the portal. <a ${A} href="/course-virtualization">See course virtualization</a>.`,
    },
    {
      t: "pasos",
      id: "implementation",
      kicker: "Implementation in three months",
      titulo: "merahki Durero goes into production in the third month, after a pilot test",
      items: [
        { nivel: "Month 1", titulo: "Process review", texto: "We review with continuing education, technology and finance how a person enrolls and pays today. Access to the LMS, the CRM and the payment gateway is ready." },
        { nivel: "Month 2", titulo: "First version with a pilot group", texto: "The portal goes live with your brand and the programs you choose. A group at your institution buys and enters the course, and we adjust what they find." },
        { nivel: "Month 3", titulo: "Production", texto: "The portal opens to the public on your institution's domain, with sales and enrollment. Your team is trained and the monthly subscription begins." },
      ],
    },
    {
      t: "nota",
      titulo: "What is added later",
      html: "The first version covers sales and enrollment. My path, Wellbeing and My profile are added later, with the POK wallet and the comparison with CUOC 2025. So are paths with their own price, discount codes, the waiting list, bank reconciliation, reminders, permissions for each school and more connections. If you sell mostly to companies, we start with seats bought by purchase order. Online payment is added later.",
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
      titulo: "merahki Tiziano brings the interested person and merahki Forlí stays with them until they finish",
      productos: ["tiziano", "forli"],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These questions help you decide whether merahki Durero fits your institution",
      items: [
        { q: "Does it already work at another institution?", a: "Yes, capabilities like these already work at different institutions. merahki Durero is new, and you would be one of the first institutions to use it. You can see the demo with sample data." },
        { q: "Who receives the money from the sales?", a: "Your institution. The payment goes into its account through the gateway it chooses, and merahki.ai does not receive it or hold it." },
        { q: "How is it different from course sales in the merahki.ai LMS?", a: "The LMS charges per course, per bundle or by subscription inside the campus. merahki Durero is a portal with your domain, paths, sales to companies, a skills profile for each student and finance reports." },
        { q: "Do we have to change our LMS?", a: "No. The person is enrolled in Moodle, Brightspace, Canvas, the merahki.ai LMS or another one that allows the connection. In the first month we review it with your technology team." },
        { q: "Does merahki Durero issue the electronic invoice?", a: "No. It gives finance the data of each sale so your institution can issue the invoice in its own system." },
        { q: "Who makes the courses that are sold?", a: "Your institution provides the material and decides what each program certifies. merahki.ai designs the courses and puts them online if you need it." },
        { q: "Where do the skills and occupations in the portal come from?", a: "The occupations and the profile of each one come from CUOC 2025, the national occupational classification of Colombia's statistics agency, DANE (Resolution 1241 of 2025). The families in the map are a merahki grouping of that classification, and what the person already has comes from the competencies in their credentials. The row of 10 skills follows the order of the World Economic Forum's Future of Jobs Report 2025, and each course in that row is your institution's proposal for that skill." },
        { q: "How long does the implementation take?", a: "Three months from the start date agreed in the proposal. In the first one we review your processes, and in the second a pilot group tests the first version. In the third the portal opens to the public." },
        { q: "How much does merahki Durero cost?", a: "It is a monthly subscription that starts in the third month, with the portal in production. That price and the implementation price go in the proposal, and they depend on the number of programs and the integrations." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step with merahki Durero is to see the demo in a meeting",
    texto: "Tell us which programs you want to sell, with which payment gateway and in which LMS. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You go through the demo with sample data." },
      { title: "Implementation in three months", desc: "Processes, pilot group and production." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
