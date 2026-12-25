import type { Pagina } from "./types";

// merahki.ai product ecosystem (Dec 14, 2026). Twin of ecosistema-es.ts. The six-step path and the product cards come from
// src/content/ecosistema.ts.
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "ecosistema",
  lang: "en",
  path: "/ecosystem",
  altPath: "/es/ecosistema",
  seo: {
    title: "Product ecosystem for educational institutions | merahki.ai",
    description: "merahki Tiziano answers, merahki Durero enrolls, merahki Forlí measures results and merahki Vasari creates the course from your documents. They connect with your LMS, your CRM and POK verifiable credentials.",
  },
  hero: {
    kicker: "Product ecosystem",
    titulo: "Answer, enroll, support and certify every student, from their first question to their credential",
    subtitulo: "merahki.ai is an ecosystem of four products for educational institutions. merahki Tiziano answers, merahki Durero enrolls, merahki Forlí measures results and merahki Vasari creates the course from your documents. They connect with your LMS, and you can start with one.",
    puntos: ["Artificial intelligence agent", "Online store for your academic offering", "Student tracking", "Courses from your documents", "Verifiable credentials with POK"],
    transicion: { texto: "See the demos", href: "#demos" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "Each step the student takes lives in a different system, and nobody sees the whole picture",
      remate: "Your team answers for seats, retention and revenue, and pieces together each student's story by hand. Someone who wanted to study should not be lost because nobody answered in time.",
      items: [
        { titulo: "The question stays in a chat", texto: "Someone who asked about a program at nine at night gets an answer the next day, or never." },
        { titulo: "Enrollment depends on emails", texto: "The payment, the receipt and the enrollment go through different people, and each seat takes days to confirm." },
        { titulo: "Delays show up after the course has closed", texto: "The report shows who did not finish when there is no time left to help them." },
        { titulo: "A new course takes months", texto: "What it should teach is already in your instructors' documents, but turning it into an online course waits behind other projects." },
      ],
    },
    {
      t: "ruta",
      id: "path",
      kicker: "The full path",
      titulo: "Six steps take a person from their first question to their next program",
      texto: "Each step has a piece that handles it.",
    },
    {
      t: "productos",
      id: "products",
      kicker: "The four products",
      titulo: "merahki Tiziano answers, merahki Durero sells, merahki Forlí measures results and merahki Vasari creates the course",
      productos: ["tiziano", "durero", "forli", "vasari"],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "Your institution sees each student's whole path and has a course's first version in hours",
      cabecera: ["Today", "With the merahki.ai ecosystem"],
      filas: [
        ["A new course takes months to launch", "The first version is ready within hours, built from your documents"],
        ["People wait for someone to answer", "They get an answer right away, with the official information"],
        ["Enrollment takes several emails", "They pay and are enrolled in the same flow"],
        ["The tutor discovers the delay at the end", "They get a daily list of who needs help and why"],
        ["The certificate is a PDF", "POK issues a verifiable credential that states which competency it certifies"],
        ["The relationship ends with the course", "The person receives the next program in their path"],
      ],
    },
    {
      t: "funciones",
      id: "study",
      kicker: "Study and certify",
      titulo: "merahki.ai also designs the course, provides the platform and certifies with POK",
      columnas: 4,
      items: [
        { titulo: "merahki model", texto: `Seven phases to plan, design, produce and measure each program. <a ${A} href="/merahki-model">See the seven phases</a>.` },
        { titulo: "merahki learn", texto: `AI agents with human review produce the course with your institution's material. <a ${A} href="/merahki-learn">See merahki learn</a>.` },
        { titulo: "merahki.ai LMS", texto: `The platform where your participants learn. We also work in the LMS you already have. <a ${A} href="/lms">See the LMS</a>.` },
        { titulo: "Credentials with POK", texto: `POK issues the verifiable credential when the person passes. <a ${A} href="/certification">See the credentials</a>.` },
      ],
    },
    {
      t: "pasos",
      id: "implementation",
      kicker: "The plan",
      titulo: "You start with a 30-minute meeting and the product is in production by the third month",
      items: [
        { nivel: "Today", titulo: "Book a 30-minute meeting", texto: "You tell us how a person reaches, enrolls and studies at your institution today, and you walk through the demos." },
        { nivel: "Months 1 and 2", titulo: "Try the product with a pilot group", texto: "We review your processes, connect your systems, and a group from your institution uses the first version with real data." },
        { nivel: "Month 3", titulo: "Open it to your whole institution", texto: "The product goes into production, your team is trained and the monthly subscription begins." },
      ],
    },
    {
      t: "nota",
      titulo: "You can start with just one product",
      html: "The institution chooses what it needs. The other products are added later, each one with its own three-month plan.",
    },
    {
      t: "cifras",
      kicker: "Who builds it",
      titulo: "The team behind the ecosystem has designed and run training since 2018",
      items: [
        { valor: "20,000+", etiqueta: "hours of training produced by merahki.ai", fuente: "merahki.ai projects, 2018 to 2026" },
        { valor: "38", etiqueta: "organizations in 8 countries have worked with merahki.ai", fuente: "merahki.ai case studies", href: "/case-studies" },
        { valor: "1,100+", etiqueta: "organizations issue their credentials with POK", fuente: "POK", href: "https://pok.tech" },
      ],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These questions help you decide where to start",
      items: [
        { q: "Do the four products already work at another institution?", a: "Yes, capabilities like these already work at different institutions. The four products are new, and you would be one of the first institutions to use them. You can see the demos with sample data." },
        { q: "Can we start with just one product?", a: "Yes, the institution chooses what it needs. Each product solves one step of the path, and the others can be added later." },
        { q: "Do we have to change our LMS or our CRM?", a: "No. The products connect with the systems your institution already has, if they allow the connection. In the first month we review it with your technology team." },
        { q: "What does POK do in the ecosystem?", a: "It issues the verifiable credential when the person passes. merahki.ai is POK's global services desk." },
        { q: "Who provides the program content?", a: "Your institution. It provides the material and its experts validate it. merahki.ai does the instructional design and the production. With merahki Vasari, your own team builds the first version of the course from those documents." },
        { q: "How long does the implementation take?", a: "Three months per product, from the start date agreed in the proposal. In the first one we review your processes, and in the second a pilot group tests the first version. In the third it goes into production." },
        { q: "Is there a product for companies?", a: "Yes. merahki Mantegna is the virtual reality training platform with artificial intelligence for company teams. It has its own page in the Products menu." },
        { q: "How much does it cost?", a: "Each product is a monthly subscription that starts in the third month, when it goes into production. That price and the implementation price go in the proposal, and they depend on the products and the integrations." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "Book 30 minutes and walk through the demos with someone from our team",
    texto: "Tell us how you create your courses today and how a person arrives, enrolls and studies at your institution. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You go through the demos with sample data." },
      { title: "Implementation in three months", desc: "Processes, pilot group and production." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
