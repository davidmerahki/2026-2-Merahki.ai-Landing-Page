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
    description: "merahki Vasari creates the course from your documents, merahki Tiziano answers, merahki Durero enrolls and merahki Forlí tracks progress. They connect with your LMS, your CRM and POK verifiable credentials.",
  },
  hero: {
    kicker: "Product ecosystem",
    titulo: "merahki.ai is the product ecosystem for educational institutions that want to create their courses and serve, train and certify every student",
    subtitulo: "merahki Vasari creates the course from your documents, merahki Tiziano answers, merahki Durero enrolls and merahki Forlí tracks progress. They connect with your LMS, your CRM and POK credentials, and you can start with just one.",
    puntos: ["Courses from your documents", "Artificial intelligence agent", "Learning portal and sales", "Student tracking", "Verifiable credentials with POK"],
    transicion: { texto: "See the four products", href: "#products" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "Each step the student takes is stored in a different system",
      items: [
        { titulo: "The question stays in a chat", texto: "People who asked about a program never reach a record, and nobody writes to them again." },
        { titulo: "Enrollment depends on someone", texto: "The payment, the receipt and the enrollment go through different people and emails." },
        { titulo: "Delays are seen at the end", texto: "When the report shows who did not finish, the course has already closed." },
      ],
    },
    {
      t: "ruta",
      id: "path",
      kicker: "The full path",
      titulo: "Six steps take a person from their first question to their next program",
      texto: "Each step has a piece that solves it. The ones for studying and certifying already exist, and the new products complete what happens before and after. Before the first step, merahki Vasari creates the course from your institution's documents.",
    },
    {
      t: "productos",
      id: "products",
      kicker: "The four products",
      titulo: "merahki Vasari creates the course, merahki Tiziano answers, merahki Durero sells and merahki Forlí tracks progress",
      productos: ["vasari", "tiziano", "durero", "forli"],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "Your institution gets the first version of its courses within hours and sees each student from the first question to the credential",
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
      titulo: "Four pieces that already exist cover the course and the credential",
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
      kicker: "Implementation in three months",
      titulo: "Each product goes into production in the third month, after a pilot test",
      items: [
        { nivel: "Month 1", titulo: "Process review", texto: "We review with your team how that step of the path works today and get access to your systems ready." },
        { nivel: "Month 2", titulo: "First version with a pilot group", texto: "A group at your institution uses the product with real data and we adjust what they find." },
        { nivel: "Month 3", titulo: "Production", texto: "The product opens to those who need it. Your team is trained and the monthly subscription begins." },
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
        { q: "How much does it cost?", a: "Each product is a monthly subscription that starts in the third month, when it goes into production. That price and the implementation price go in the proposal, and they depend on the products and the integrations." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step is to see the demos in a 30-minute meeting",
    texto: "Tell us how you create your courses today and how a person arrives, enrolls and studies at your institution. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You go through the demos with sample data." },
      { title: "Implementation in three months", desc: "Processes, pilot group and production." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
