import type { Pagina } from "./types";

// About (redesign, Dec 6, 2026). English twin of quienes-somos-es.ts: merahki.ai presented as POK's global services desk,
// the implementer of the full POK suite (POK Credentials, POK Skills Graphs, POK Skills Intelligence), solving what POK's
// clients need before the credential. No founder mention (David's request). POK figures verified on pok.tech on Dec 6, 2026.
const F = "/paginas/quienes-somos";
const I = "/home-universidades/img";

export const pagina: Pagina = {
  clave: "quienes-somos",
  lang: "en",
  path: "/about",
  altPath: "/es/quienes-somos",
  seo: {
    title: "About merahki.ai, POK's global services desk | merahki.ai",
    description: "merahki.ai implements the full POK suite: POK Credentials, POK Skills Graphs and POK Skills Intelligence. We solve what POK's clients need before the credential: design, virtualization, delivery and digital credentials.",
  },
  hero: {
    kicker: "About us",
    titulo: "merahki.ai is POK's global services desk for institutions that want to design, run and certify their training",
    subtitulo: "We implement the full POK suite: POK Credentials, POK Skills Graphs and POK Skills Intelligence. We solve what its clients need before the credential.",
    puntos: ["Design", "Virtualization", "Delivery", "Digital credentials with POK"],
    transicion: { texto: "See how we work with POK", href: "#ecosystem" },
    fondo: { src: `${F}/hero.webp`, srcMovil: `${F}/hero-movil.webp`, alt: "Earth at night with the cities of the Americas lit in violet", posicion: "80% 50%" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "Before issuing a credential, every POK client needs a program that backs it",
      items: [
        { titulo: "There is no designed program", texto: "The institution has its experts' know-how, but no program with competencies, evidence and rubrics." },
        { titulo: "The course is still face-to-face", texto: "To reach more people it has to be virtualized, set up in the LMS and run." },
        { titulo: "Nobody runs the cohort", texto: "Enrollment, reminders, help desk and reports take time away from the team." },
      ],
    },
    {
      t: "ecosistema",
      id: "ecosystem",
      kicker: "The ecosystem",
      titulo: "merahki.ai handles everything before the credential and POK turns it into skills data",
      servicios: {
        etiqueta: "Before the credential",
        items: [
          { titulo: "Design", texto: "Competency-based programs built with your institution's material." },
          { titulo: "Virtualization", texto: "Video, interactives and setup in your LMS or in the merahki.ai LMS." },
          { titulo: "Delivery", texto: "Enrollment, help desk and a weekly report for every cohort." },
          { titulo: "Digital credentials", texto: "We design each credential and issue it with POK." },
        ],
      },
      suite: {
        etiqueta: "The suite we implement",
        items: [
          { nombre: "POK Credentials", texto: "Issues verifiable credentials and shows how often they are viewed, verified and shared.", imagen: { src: `${I}/pok-foto-cr.webp`, alt: "A graduate smiles with her phone in front of her university" } },
          { nombre: "POK Skills Graphs", texto: "Connects programs, courses and credentials with the competencies they build.", imagen: { src: `${I}/pok-foto-sg.webp`, alt: "A student with his backpack on campus" } },
          { nombre: "POK Skills Intelligence", texto: "Measures each person's gap against their role and suggests the next training.", imagen: { src: `${I}/pok-foto-si.webp`, alt: "A manager with her tablet in an office" } },
        ],
      },
    },
    {
      t: "cifras",
      kicker: "In numbers",
      titulo: "More than 1,100 institutions in 19 countries issue their credentials with POK",
      items: [
        { valor: "+1,100", etiqueta: "institutions issue credentials with POK", fuente: "POK", href: "https://pok.tech" },
        { valor: "19", etiqueta: "countries where POK operates", fuente: "POK", href: "https://pok.tech" },
        { valor: "+35", etiqueta: "people on POK's global team", fuente: "POK", href: "https://pok.tech/team" },
        { valor: "+20,000", etiqueta: "hours of training produced by merahki.ai since 2018", fuente: "merahki.ai projects, 2018 to 2026" },
      ],
    },
    {
      t: "pasos",
      kicker: "How we start",
      titulo: "Working with merahki.ai takes four steps, and the first is a 30-minute meeting",
      items: [
        { titulo: "30-minute meeting", texto: "Tell us who you want to train and what result you want to move." },
        { titulo: "Written proposal", texto: "You receive the scope, the deliverables and the schedule." },
        { titulo: "Design and production", texto: "Your institution provides the material and its experts validate it. We design and produce it." },
        { titulo: "Delivery and credential", texto: "We run the program with a weekly report and issue the credential with POK." },
      ],
    },
    {
      t: "enlace",
      kicker: "The team",
      titulo: "Meet the global team behind POK's infrastructure",
      texto: "POK's team page shows the people who build and run the suite in each country, including the merahki.ai team.",
      boton: { texto: "See the team on pok.tech", href: "https://pok.tech/team" },
      logos: ["pok"],
    },
    {
      t: "muro",
      kicker: "Clients",
      titulo: "Universities, companies and public entities that have worked with merahki.ai",
      claves: [],
    },
    {
      t: "tabla",
      id: "company",
      kicker: "Company details",
      titulo: "merahki.ai's legal name is Meraki Media S.A.S., based in Bogotá",
      cabecera: ["Detail", "Value"],
      filas: [
        ["Legal name", "Meraki Media S.A.S."],
        ["Tax ID (NIT)", "901402436-1"],
        ["Headquarters", "Bogotá, Colombia"],
        ["Data protection", `Colombian Law 1581 of 2012. <a class="underline underline-offset-2" href="/privacy-policy">Privacy policy</a>`],
      ],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These are the questions we hear most about merahki.ai and POK",
      items: [
        { q: "Are merahki.ai and POK the same company?", a: "No. They are two organizations that work as one ecosystem. We design, virtualize and run the programs. POK issues the credentials and turns them into skills data." },
        { q: "What does it mean that merahki.ai is POK's global services desk?", a: "We serve POK's clients with what they need before the credential. That means design, virtualization, delivery and digital credentials, with the full POK suite." },
        { q: "Who provides the program content?", a: "Your institution. It provides the material and its experts validate it. merahki.ai does the instructional design, adapts it, produces it and runs it." },
        { q: "Which countries do you work in?", a: "merahki.ai is based in Bogotá and has worked with organizations in 7 countries. POK operates in 19 countries." },
        { q: "How much does it cost to work with merahki.ai?", a: "It depends on the scope. The price goes in the proposal and there is no list price." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step with merahki.ai is a 30-minute meeting",
    texto: "Tell us who you want to train and what result you want to move. We send you a proposal with scope, deliverables and schedule.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design your program." },
      { title: "Proposal in days", desc: "With scope, deliverables and schedule." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
