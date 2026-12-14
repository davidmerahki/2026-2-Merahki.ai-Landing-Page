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
    description: "merahki Rembrandt answers, merahki Durero enrolls and merahki Forlí tracks progress. They connect with your LMS, your CRM and POK verifiable credentials.",
  },
  hero: {
    kicker: "Product ecosystem",
    titulo: "merahki.ai is the product ecosystem for educational institutions that want to serve, train and certify every student",
    subtitulo: "merahki Rembrandt answers, merahki Durero enrolls and merahki Forlí tracks progress. They connect with your LMS, your CRM and POK credentials, and you can start with just one.",
    puntos: ["Artificial intelligence agent", "E-commerce for your offering", "Student tracking", "Verifiable credentials with POK"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/ecosistema.webp", alt: "Screens of merahki Rembrandt, merahki Durero and merahki Forlí with the same sample student (screens in Spanish)", pie: "Sample data from a fictional university." },
    transicion: { texto: "See the three products", href: "#products" },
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
      texto: "Each step has a piece that solves it. The ones for studying and certifying already exist, and the three new products complete what happens before and after.",
    },
    {
      t: "productos",
      id: "products",
      kicker: "The three products",
      titulo: "merahki Rembrandt answers, merahki Durero sells and merahki Forlí tracks progress",
      productos: ["rembrandt", "durero", "forli"],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "Your institution sees each student from the first question to the credential",
      cabecera: ["Today", "With the merahki.ai ecosystem"],
      filas: [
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
      kicker: "How a project starts",
      titulo: "You start with the step your institution struggles with most and add the others",
      items: [
        { titulo: "Meeting and demo", texto: "You go through the demos and tell us at which step you lose the most people." },
        { titulo: "Proposal in phases", texto: "You receive in writing what each phase includes, how long it takes and what it needs from your team." },
        { titulo: "First phase", texto: "We build the product that solves that step and connect it with your systems." },
        { titulo: "Next phases", texto: "The other products are added when your institution needs them." },
      ],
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
        { q: "Do the three products already work at another institution?", a: "Yes, capabilities like these already work at different institutions. The three products are new and bring them together. You can see the demos with sample data, and each implementation is defined in phases and written into the proposal." },
        { q: "Can we start with just one product?", a: "Yes, the institution chooses what it needs. Each product solves one step of the path, and the others can be added in later phases." },
        { q: "Do we have to change our LMS or our CRM?", a: "No. The products connect with the systems your institution already has. Each integration is reviewed with you and goes in the proposal." },
        { q: "What does POK do in the ecosystem?", a: "It issues the verifiable credential when the person passes. merahki.ai is POK's global services desk." },
        { q: "Who provides the program content?", a: "Your institution. It provides the material and its experts validate it. merahki.ai does the instructional design and the production." },
        { q: "How much does it cost?", a: "It depends on the products, the integrations and the phases. The price goes in the proposal and there is no list price." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step is to see the demos in a 30-minute meeting",
    texto: "Tell us how a person arrives, enrolls and studies at your institution today. We will send you a proposal in phases with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You go through the demos with sample data." },
      { title: "Proposal in phases", desc: "With what each one includes and how long it takes." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
