import type { Pagina } from "./types";

// Colsubsidio with Uniandes case (Dec 6, 2026). English twin of caso-colsubsidio-es.ts. Same sources and figures:
// 85 companies (71 in Route 1, 14 in Route 2), 194 people, 3,889 direct employees in 69 of the 85 companies.
// No company name appears on the page: the program's company list is confidential.
const F = "/paginas/casos/colsubsidio";

export const pagina: Pagina = {
  clave: "caso-colsubsidio",
  lang: "en",
  path: "/case-studies/colsubsidio-uniandes-gobierno-corporativo",
  altPath: "/es/case-studies/colsubsidio-uniandes-gobierno-corporativo",
  seo: {
    title: "Colsubsidio and Uniandes case: tools for a corporate governance program for 85 SMEs | merahki.ai",
    description: "merahki.ai built the maturity assessment, the mentoring and board logs and the reports of the Corporate Governance Program run by Colsubsidio and Universidad de los Andes for 85 SMEs that employ more than 3,800 workers.",
  },
  hero: {
    kicker: "Case · Colsubsidio with Uniandes",
    titulo: "Colsubsidio and Uniandes support corporate governance in 85 member SMEs with tools built by merahki.ai",
    subtitulo: "merahki.ai designed and built the maturity assessment, the mentoring and board logs and the program reports. The participating companies employ more than 3,800 workers.",
    puntos: ["85 SMEs affiliated with Colsubsidio", "3,800+ workers in those companies", "Two routes and five maturity levels"],
    transicion: { texto: "See the tools", href: "#tools" },
    fondo: { src: `${F}/hero.webp`, srcMovil: `${F}/hero-movil.webp`, alt: "A business owner, his general manager and an outside advisor hold an advisory board meeting in a small company" },
    informe: {
      kicker: "The program in figures",
      titulo: "Corporate Governance Program · 85 SMEs",
      filas: [
        { etiqueta: "Route 1 · Setting up the governance model", valor: 84, texto: "71 of 85" },
        { etiqueta: "Route 2 · Structured governance", valor: 16, texto: "14 of 85" },
        { etiqueta: "Companies with their governance model defined", valor: 81, texto: "69 of 85" },
      ],
      pie: "Program data, November 2026",
    },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The challenge",
      titulo: "Colsubsidio needed evidence of the work done with each of the 85 SMEs",
      items: [
        { titulo: "Each company starts at a different level", texto: "The program assigns the route and the work plan according to each company's corporate governance maturity." },
        { titulo: "Many people record the work", texto: "Mentors, board coaches, mentor secretaries and the Uniandes coordination team record every session and every board meeting." },
        { titulo: "Every deliverable needs its support", texto: "Colsubsidio receives the deliverables for each company, with evidence of what was done in each session." },
      ],
    },
    {
      t: "funciones",
      id: "tools",
      kicker: "The tools",
      titulo: "merahki.ai built six tools on a single program database",
      columnas: 3,
      items: [
        { etiqueta: "Every company", titulo: "Online maturity assessment", texto: "The company answers 114 questions. The platform calculates its corporate governance level and generates its assessment report." },
        { etiqueta: "Coordination", titulo: "Single program database", texto: "The 85 companies and their 194 executives, matched by tax ID. Every other tool takes its data from here." },
        { etiqueta: "Route 1", titulo: "Mentoring log", texto: "Nine mentoring sessions and six milestones per company, with the 7-hour cap, commitments with an owner and a date, and photos of each session." },
        { etiqueta: "Route 1", titulo: "Advisory Board log", texto: "The minutes of each meeting between the company and its advisory board, in one format for every company." },
        { etiqueta: "Route 2", titulo: "Board support log", texto: "Board coaches and mentor secretaries record each board's cycle, with a progress traffic light and alerts to the coordination team." },
        { etiqueta: "Coordination", titulo: "Coordination dashboard", texto: "Assigns companies to mentors and downloads the consolidated Excel file, each company's PDF record and a presentation with all of them." },
      ],
    },
    {
      t: "pasos",
      kicker: "How it works",
      titulo: "This is how each company moves through the program on the merahki.ai platform",
      items: [
        { titulo: "Assessment", texto: "The company answers the 114-question assessment and receives its corporate governance maturity level." },
        { titulo: "Route and work plan", texto: "The Uniandes team assigns the route. The platform shows the company's work plan with its milestones." },
        { titulo: "Mentoring and board meetings", texto: "Every session goes into its log, with the commitments, the photos and the status of each milestone." },
        { titulo: "Support for Colsubsidio", texto: "The coordination team downloads each company's record as support for the deliverable." },
      ],
    },
    {
      t: "cifras",
      kicker: "Impact",
      titulo: "The companies in the program employ more than 3,800 workers",
      items: [
        { valor: "85", etiqueta: "SMEs affiliated with Colsubsidio in the program", fuente: "Program company database, October 2026" },
        { valor: "+3,800", etiqueta: "direct workers in the program's companies", fuente: "Fact sheets of 69 of the 85 companies, November 2026" },
        { valor: "194", etiqueta: "business owners and executives registered", fuente: "Program participant database, October 2026" },
        { valor: "114", etiqueta: "questions in the maturity assessment", fuente: "Assessment on the merahki.ai platform" },
      ],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These are the questions we hear most about this case",
      items: [
        { q: "What did merahki.ai do in this program?", a: "It designed and built the program's digital tools. The training, mentoring and board meetings are led by the Center for Corporate Governance Studies at Universidad de los Andes." },
        { q: "What is Colsubsidio?", a: "One of Colombia's family compensation funds. Companies affiliate with it and it offers them and their workers services such as training, recreation and housing." },
        { q: "Why don't the companies' names appear?", a: "Because the program's database is confidential. We publish only aggregate figures, with no names or data from any company." },
        { q: "How was the number of workers calculated?", a: "We added up the direct employees listed in the fact sheets of 69 of the 85 companies. The other 16 are not included, so the real number is higher." },
        { q: "What does the maturity assessment measure?", a: "The company's level of corporate governance, on a five-level scale. With the assessment and an interview, the Uniandes team assigns the route." },
        { q: "Can you build tools like these for another program?", a: "Yes. We design them for each program, on a single database, so every piece of data is recorded only once." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step is a 30-minute meeting about the program you want to run",
    texto: "Tell us how many companies or people your program supports and what your team needs to record. We reply with the scope and the schedule.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design the tools." },
      { title: "Proposal in days", desc: "With scope, deliverables and schedule." },
      { title: "No list price", desc: "The fee depends on the scope and comes in the proposal." },
    ],
  },
};
