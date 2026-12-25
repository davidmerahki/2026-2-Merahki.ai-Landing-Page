import type { Pagina } from "./types";

// merahki Durero. Eighth round (Dec 2026): the hero says what the institution achieves (launching its online store) and the subtitle says what it is.
// Twin of merahki-durero-es.ts: same structure and same facts. "Online store" names the product and "portal" is what the person sees after buying.
// The timeline stays at three months: it is the same for the four products and the subscription starts in the third one.
// The page does not say which document an institution can issue based on course hours.
// The table keeps four rows in this order: the ecosystem page reads rows 0, 1 and 3.
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "merahki-durero",
  lang: "en",
  path: "/merahki-durero",
  altPath: "/es/merahki-durero",
  seo: {
    title: "merahki Durero: online store for courses and micro-credentials | merahki.ai",
    description: "White-label e-commerce platform to sell courses, diploma programs and micro-credentials online. The person pays and is enrolled in your LMS. The money goes to your account.",
  },
  servicio: { nombre: "merahki Durero", tipo: "White-label e-commerce platform to sell courses, diploma programs and micro-credentials", audiencia: "Educational institutions" },
  hero: {
    kicker: "merahki Durero",
    titulo: "Launch your online store for courses, diploma programs and micro-credentials",
    subtitulo: "merahki Durero is a white-label e-commerce platform for selling your academic offering online. The person pays, is enrolled in your LMS and the money goes to your account.",
    puntos: ["Your brand, on your domain", "Verifiable credentials issued by POK"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/dur-portada-v8.webp", alt: "Online store of a sample university with the featured course and the enroll button (screen in Spanish)", pie: "Sample data from a fictional university." },
    demo: "durero",
  },
  bloques: [
    {
      t: "problema",
      kicker: "What happens today",
      titulo: "Today people fill in a form, pay separately and wait for someone to enroll them",
      items: [
        { titulo: "Every sale depends on manual steps", texto: "A form, a separate payment, a receipt sent by email and enrollment in the LMS. Someone on your team does each step." },
        { titulo: "Building it yourself means separate tools", texto: "A catalog page, a payment button and a spreadsheet do not connect. Someone still copies the data." },
        { titulo: "You cannot see the sales you lose", texto: "People who leave the purchase halfway get no reminder. Your team cannot see how many reached the payment step and left." },
      ],
      remate: "Your team ends up checking receipts instead of improving the offering. Anyone who has decided to study with you should be able to pay and get a seat without waiting for anyone.",
    },
    {
      t: "pasos",
      id: "how-it-works",
      kicker: "How it works",
      titulo: "With merahki Durero you publish your offering, the person pays and you see every sale",
      items: [
        { nivel: "Step 1", titulo: "You publish your offering under your brand", texto: "We load your programs into a catalog with your institution's name and domain. Each one has its own page." },
        { nivel: "Step 2", titulo: "The person pays and is enrolled", texto: "They pay by bank transfer, card or digital wallet. Once the payment is approved, they enter the course in your LMS. Nobody on your team has to enroll them." },
        { nivel: "Step 3", titulo: "You see every sale", texto: "The money goes into your institution's account. The dashboard shows sales, enrollments and unfinished purchases, and finance receives the reconciliation." },
      ],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "With merahki Durero, sales no longer depend on receipts and emails",
      cabecera: ["Today", "With merahki Durero"],
      filas: [
        ["Form, payment and enrollment are separate steps", "The person chooses, pays and is enrolled in the same flow"],
        ["Companies request their seats by email", "They buy the seats with a purchase order and upload their participants"],
        ["Nobody knows how many purchases were left halfway", "The dashboard shows them and the person gets a reminder"],
        ["Finance matches payments and enrollments by hand", "The sales report includes the reconciliation and the data for the electronic invoice"],
      ],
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
      titulo: "merahki Durero brings together the catalog, payment, enrollment and the sales report",
      texto: "We define with you which ones go into the first version. The others are added later.",
      columnas: 4,
      items: [
        { titulo: "Catalog with your brand", texto: "The store carries your institution's name and domain.", puntos: ["Search and filters", "Page with hours, requirements, instructor and price"] },
        { titulo: "Online payment to your account", texto: "People pay with the method they already use, and the money goes into your institution's account. merahki.ai does not receive it or hold it.", puntos: ["PSE, card and digital wallets", "The payment gateway your institution chooses"] },
        { titulo: "Immediate enrollment", texto: "Once the payment is approved, the person can enter the course.", puntos: ["Moodle, Brightspace, Canvas or the merahki.ai LMS", "Contact, purchase and progress in your CRM"] },
        { titulo: "Sales to companies and partners", texto: "An organization buys seats for its people.", puntos: ["Purchase order and participant upload", "Prices for alumni, members and groups"] },
        { titulo: "Control for each area", texto: "Each area sees what it needs.", puntos: ["Each school manages its offering", "Sales, reconciliation and invoice data for finance"] },
        { titulo: "Paths and cohorts", texto: "A program is sold on its own, within a path or by cohort.", puntos: ["Paths with one price for the whole path", "Cohorts with a date, minimum enrollment and waiting list"] },
        { titulo: "My path and Wellbeing", texto: "The person sees the progress of their path and books your institution's wellbeing sessions.", puntos: ["Next step and hours left", "Workshops, psychological support and cohort meetups"] },
        { titulo: "My profile with POK", texto: `POK issues the verifiable credential when the person passes. In My profile they keep it, share it and see which skills they still need for the occupation they want. <a ${A} href="/certification">See credentials with POK</a>.`, puntos: ["Credential wallet with verification", "Comparison with occupations in Colombia's CUOC 2025"] },
      ],
    },
    {
      t: "nota",
      titulo: "If your program is not online yet",
      html: `merahki.ai designs it and turns it into an online course with the material your institution provides. Then it goes on sale in your store. <a ${A} href="/course-virtualization">See course virtualization</a>.`,
    },
    {
      t: "pasos",
      id: "implementation",
      kicker: "Implementation in three months",
      titulo: "merahki Durero goes into production in the third month, after a pilot test",
      items: [
        { nivel: "Month 1", titulo: "Process review", texto: "We review with your team how a person enrolls and pays today. Access to the LMS, the CRM and the payment gateway is ready." },
        { nivel: "Month 2", titulo: "First version with a pilot group", texto: "The store goes live with your brand and the programs you choose. A group at your institution buys and enters the course, and we adjust what they find." },
        { nivel: "Month 3", titulo: "Production", texto: "The store opens to the public on your institution's domain, with sales and enrollment. Your team is trained and the monthly subscription begins." },
      ],
    },
    {
      t: "nota",
      titulo: "What is added later",
      html: "The first version covers sales and enrollment. My path, Wellbeing and My profile are added later, with the POK wallet. So are discount codes, the waiting list, reminders and permissions for each school. If you sell mostly to companies, we start with seats bought by purchase order.",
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
      t: "preguntas",
      kicker: "Questions",
      titulo: "These questions help you decide whether merahki Durero fits your institution",
      items: [
        { q: "What does white-label mean?", a: "The store carries your institution's name, colors and domain. Buyers see your brand through the whole flow, from the catalog to the receipt." },
        { q: "Who receives the money from the sales?", a: "Your institution. The payment goes into its account through the gateway it chooses, and merahki.ai does not receive it or hold it." },
        { q: "Do we have to change our LMS?", a: "No. The person is enrolled in Moodle, Brightspace, Canvas, the merahki.ai LMS or another one that allows the connection. In the first month we review it with your technology team." },
        { q: "How long does the implementation take?", a: "Three months from the start date agreed in the proposal. In the second a pilot group tests the first version, and in the third the store opens to the public." },
        { q: "Does it already work at another institution?", a: "Yes, capabilities like these already work at different institutions. merahki Durero is new, and you would be one of the first institutions to use it." },
        { q: "How is it different from course sales in the merahki.ai LMS?", a: "The LMS charges per course, per bundle or by subscription inside the campus. merahki Durero is an online store with your domain, paths, sales to companies and finance reports." },
        { q: "Does merahki Durero issue the electronic invoice?", a: "No. It gives finance the data of each sale so your institution can issue the invoice in its own system." },
        { q: "Where do the skills and occupations in My profile come from?", a: "The occupations come from CUOC 2025, the occupational classification of Colombia's statistics agency. The families in the map are a merahki.ai grouping. What the person already has comes from their credentials. The row of 10 skills follows the World Economic Forum's Future of Jobs Report 2025." },
        { q: "How much does merahki Durero cost?", a: "It is a monthly subscription that starts in the third month, with the store in production. That price and the implementation price go in the proposal, and they depend on the number of programs and the integrations." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step is to see the merahki Durero demo in a meeting",
    texto: "Tell us which programs you want to sell, with which payment gateway and in which LMS. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You go through the demo with sample data." },
      { title: "Implementation in three months", desc: "Processes, pilot group and production." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
