import type { Pagina } from "./types";

// Case studies (Dec 6, 2026, version 2 with the copy framework: StoryBrand for the page and plain language for each
// sentence). Replaces the thin /case-studies index. Only the cases already public in the home's Experience section,
// with the same lines: no outcomes are added. The detailed Sanofi with Uniandes case stays at
// /case-studies/uniandes-sanofi-microbiota. Mirrors casos-es.ts. No «tabla» block: on a case index the cases themselves
// carry the before and after. Framework: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)».
// Exception David asked for on Dec 6: the Colsubsidio with Uniandes case (Corporate Governance Program tools), with its own page.
const A = 'class="underline underline-offset-2"';
const SANOFI = "/case-studies/uniandes-sanofi-microbiota";
const COLSUBSIDIO = "/case-studies/colsubsidio-uniandes-gobierno-corporativo";

export const pagina: Pagina = {
  clave: "casos",
  lang: "en",
  path: "/case-studies",
  altPath: "/es/case-studies",
  seo: {
    title: "merahki.ai case studies: health, government and business programs, many with Uniandes | merahki.ai",
    description: "Training programs merahki.ai worked on with Sanofi, Colsubsidio, Novo Nordisk, Merck, UNDP, the IDB, Bogotá's Department of Education, Operación Sonrisa and other organizations, many with Universidad de los Andes.",
  },
  hero: {
    kicker: "Case studies",
    titulo: "merahki.ai's case studies are health, government and business programs for organizations that want examples from their sector",
    subtitulo: "Uniandes and 36 other organizations have worked with the merahki.ai and POK ecosystem. These are the cases we can share publicly, grouped by sector.",
    puntos: ["37 organizations in 7 countries", "20,000+ hours since 2018", "Health, government, family compensation funds and companies", "Many with Universidad de los Andes"],
    transicion: { texto: "See the full Sanofi with Uniandes case", href: SANOFI },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The question",
      titulo: "Before you hire us, you want to know we have worked with organizations like yours",
      items: [
        { titulo: "Every sector has its own needs", texto: "Training physicians, public servants or a sales team calls for different rules and timelines. You want a team that has done it before." },
        { titulo: "A logo does not explain the work", texto: "A client list does not say which program was built, with whom or in what year." },
        { titulo: "You have to defend the decision", texto: "Your manager, your committee or your supervisor will ask who else has built a program like this." },
      ],
    },
    {
      t: "casos",
      id: "compensation-funds",
      kicker: "Family compensation funds",
      titulo: "With Colsubsidio and Uniandes we built the tools of a corporate governance program for SMEs",
      items: [
        { cliente: "Colsubsidio with Uniandes", contexto: "Family compensation fund · 2026", texto: "Maturity assessment, logs and reports for 85 member SMEs. The team finds information in 90% less time, and Colsubsidio repurchased the program for three more cohorts.", href: COLSUBSIDIO, enlace: "See the full case" },
      ],
    },
    {
      t: "casos",
      id: "health",
      kicker: "Health",
      titulo: "In health we built medical education programs with pharmaceutical companies and Clínica Shaio",
      items: [
        { cliente: "Sanofi with Uniandes", contexto: "Health · 2022", texto: "Programs on microbiota and probiotics for physicians, with the School of Medicine at Universidad de los Andes.", href: SANOFI, enlace: "See the full case" },
        { cliente: "AstraZeneca", contexto: "Health · 2022", texto: "Training on heart failure." },
        { cliente: "Novo Nordisk with Uniandes", contexto: "Health · 2025-2026", texto: "Obesity course with personalized tracking of 1,000 participants." },
        { cliente: "Merck", contexto: "Health · 2026", texto: "Hypothyroidism 360° program." },
        { cliente: "Clínica Shaio", contexto: "Health · 2026", texto: "Training in artificial intelligence for health professionals." },
        { cliente: "Abbott", contexto: "Health · 2020", texto: "Program through which 150 physicians were certified." },
      ],
    },
    {
      t: "casos",
      id: "government",
      kicker: "Government and development",
      titulo: "In government and development, every public case was done with Uniandes",
      items: [
        { cliente: "UNDP with Uniandes", contexto: "Government and development · 2025", texto: "Training in artificial intelligence and legislative processes." },
        { cliente: "Colombia Productiva with Uniandes", contexto: "Government and development · 2024", texto: "Training program with Colombia Productiva and Universidad de los Andes." },
        { cliente: "Bogotá Department of Education (SED) with Uniandes", contexto: "Government and development · 2026", texto: "Caminando Juntos program." },
        { cliente: "IDB with Uniandes", contexto: "Government and development", texto: "Program with the School of Government at Universidad de los Andes." },
        { cliente: "Ábacos with Uniandes", contexto: "Government and development · 2026", texto: "Fiducia 360, training in justice and fiduciary services." },
      ],
    },
    {
      t: "casos",
      id: "foundations-and-companies",
      kicker: "Foundations and companies",
      titulo: "With foundations and companies we built gamified training, professional courses and content",
      items: [
        { cliente: "Operación Sonrisa", contexto: "Foundations and companies · 2025-2026", texto: "Gamified training." },
        { cliente: "Vásquez Kennedy", contexto: "Foundations and companies · 2024-2025", texto: "Seven professional courses." },
        { cliente: "PMI Bogotá", contexto: "Foundations and companies · 2024-2026", texto: "Conference and content." },
        { cliente: "Cámara Colombo Japonesa", contexto: "Foundations and companies · 2026", texto: "Training in culture and business with Japan." },
      ],
    },
    {
      t: "cifras",
      kicker: "Figures",
      titulo: "We have produced more than 20,000 hours of training in 7 countries since 2018",
      items: [
        { valor: "37", etiqueta: "organizations in health, government, education and business", fuente: "merahki.ai projects, 2018 to 2026" },
        { valor: "20,000+", etiqueta: "hours of training produced in 7 countries since 2018", fuente: "merahki.ai projects, 2018 to 2026" },
        { valor: "1,000", etiqueta: "participants with personalized tracking in the Obesity 2026 course", fuente: "Obesity course, Novo Nordisk with Uniandes" },
        { valor: "1,100+", etiqueta: "organizations issue credentials with POK", fuente: "POK", href: "https://pok.tech" },
      ],
    },
    {
      t: "pasos",
      kicker: "How we start",
      titulo: "Your program gets up and running in four steps",
      items: [
        { titulo: "30-minute meeting", texto: "You tell us who you want to train and what result you want to move." },
        { titulo: "Written proposal", texto: "You receive the scope, the deliverables and the timeline." },
        { titulo: "Design with the merahki model", texto: `The <a ${A} href="/merahki-model">merahki model</a> plans the program from the result your organization wants to move, using the material your team provides.` },
        { titulo: "Program and credentials", texto: `The program runs in your LMS or in the <a ${A} href="/lms">merahki.ai LMS</a>, and POK issues the verifiable credentials.` },
      ],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These are the questions we hear most about merahki.ai's case studies",
      items: [
        { q: "Are these all of merahki.ai's cases?", a: "No. Uniandes and 36 other organizations have worked with the merahki.ai and POK ecosystem. Here we show the cases we can share publicly." },
        { q: "What does “with Uniandes” mean?", a: "That the program was built in partnership with Universidad de los Andes." },
        { q: "Do you only work in health?", a: "No. There are cases in health, in government and international development, with family compensation funds and with foundations and companies." },
        { q: "Is any case told in more detail?", a: "Yes. The Sanofi with Uniandes case, built with the School of Medicine, has its own page. So does Colsubsidio with Uniandes, with the tools of its corporate governance program." },
        { q: "Do these programs follow the merahki model?", a: "The new ones do. The merahki model plans each program from the result the organization wants to move and leaves evidence for all four levels of the Kirkpatrick Model." },
        { q: "Which platform does the program run on?", a: "That depends on your organization. The program runs in your LMS or in the merahki.ai LMS, and either way POK issues the verifiable credentials." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "Your program starts with a 30-minute meeting with the person who designs it",
    texto: "Tell us who you want to train and what result you want to move. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design your program." },
      { title: "Proposal in days", desc: "With scope, deliverables and timeline." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
