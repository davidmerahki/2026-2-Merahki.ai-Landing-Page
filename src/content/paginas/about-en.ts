import type { Pagina } from "./types";

// About (redesign, Dec 6, 2026). English twin of quienes-somos-es.ts: merahki.ai presented as POK's global services desk,
// the implementer of the full POK suite (POK Credentials, POK Skills Graphs, POK Skills Intelligence), solving what POK's
// clients need before the credential. Since Dec 25, 2026 (David) it shows every service, the six products and the work behind each POK product. No founder mention (David's request). POK figures verified on pok.tech on Dec 6, 2026.
const F = "/paginas/quienes-somos";
const I = "/home-universidades/img";

export const pagina: Pagina = {
  clave: "quienes-somos",
  lang: "en",
  path: "/about",
  altPath: "/es/quienes-somos",
  seo: {
    title: "About merahki.ai, POK's global services desk | merahki.ai",
    description: "merahki.ai is POK's global services desk. It designs, virtualizes and runs programs, sets up POK Credentials, POK Skills Graphs and POK Skills Intelligence, and has six products to train and certify.",
  },
  hero: {
    kicker: "About us",
    titulo: "merahki.ai is POK's global services desk for organizations that want to create, sell, run and certify their training",
    subtitulo: "We design, virtualize and run your programs, and we set up the full POK suite. We also have six products of our own, from the agent that answers every prospect to virtual reality training.",
    puntos: ["Competency-based design", "Virtualization", "Delivery", "Six products of our own", "POK suite implementation"],
    transicion: { texto: "See how we work with POK", href: "#ecosystem" },
    fondo: { src: `${F}/hero.webp`, srcMovil: `${F}/hero-movil.webp`, alt: "Earth at night with the cities of the Americas lit in violet", posicion: "80% 50%" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "A credential is worth the program behind it, and someone has to build and run that program",
      items: [
        { titulo: "The program describes topics", texto: "It says what the class will cover, but not which competency the person demonstrates or with what evidence." },
        { titulo: "The course is still face-to-face", texto: "To reach more people it has to be virtualized, set up in the LMS and kept up to date." },
        { titulo: "The offering misses interested people", texto: "People ask and nobody answers in time, or they need several emails to enroll." },
        { titulo: "Nobody supports the cohort", texto: "Enrollment, reminders, help desk and reports take time away from your team." },
      ],
    },
    {
      t: "ecosistema",
      id: "ecosystem",
      kicker: "The ecosystem",
      titulo: "merahki.ai builds and runs the program, and POK turns each credential into skills data",
      servicios: {
        etiqueta: "The services desk",
        items: [
          { titulo: "Competency-based design", texto: "We define what the person will be able to do and the evidence that proves it." },
          { titulo: "Virtualization", texto: "We produce video and interactives and set up the course in your LMS or in the merahki.ai LMS." },
          { titulo: "Sales and enrollment", texto: "An agent answers every prospect and your online store enrolls them." },
          { titulo: "Delivery", texto: "We handle enrollment, help desk, tracking and a weekly report for every cohort." },
          { titulo: "POK implementation", texto: "We design each credential and connect the POK suite with your programs." },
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
      t: "tabla",
      id: "services-desk",
      kicker: "The services desk",
      titulo: "Each POK product needs work before it starts, and merahki.ai does that work",
      cabecera: ["With this product", "POK does this", "merahki.ai does this"],
      filas: [
        ["{pok} Credentials", "Issues the credential under your organization's brand, and anyone can verify it with a link.", "Defines the competency, the evidence and the rubric. Designs the credential and prepares issuing from your LMS."],
        ["{pok} Skills Graphs", "Shows which competencies each program builds and which ones each person demonstrates.", "Turns your programs into competencies and learning outcomes, and uses them to build the matrix that feeds the map."],
        ["{pok} Skills Intelligence", "Compares each person with their role and shows the gap.", "Defines the competencies of each role with you and creates the training that closes the gap."],
      ],
    },
    {
      t: "productos",
      id: "products",
      kicker: "Our products",
      titulo: "Six products of our own cover what happens before and after each course",
      texto: `You can contract each one separately. See how they connect in the <a class="underline underline-offset-2" href="/ecosystem">product ecosystem</a>.`,
      // Orden de David (25-dic-2026): Tiziano, Durero, LMS, Forlí, Vasari y Mantegna.
      productos: [
        "tiziano",
        "durero",
        {
          nombre: "merahki.ai LMS",
          promesa: "Open your online campus under your brand and know every week who is moving forward",
          que: "The platform where your participants learn",
          texto: "It brings together courses, live sessions and tracking for each person. If you already have an LMS, we work in yours.",
          href: "/lms",
          enlace: "See the merahki.ai LMS",
          imagen: { src: "/home-universidades/video/fases/fase-4-poster.webp", alt: "Weekly report of a sample cohort in the merahki.ai LMS, with active participants, participants at risk and progress (screen in Spanish)" },
        },
        "forli",
        "vasari",
        {
          nombre: "merahki Mantegna",
          promesa: "Train your team in the difficult situations of their work and measure how they respond",
          que: "Virtual reality training with AI for companies",
          texto: "Each person talks by voice with a character in a Meta Quest headset and receives a result for each behavior.",
          href: "/merahki-mantegna",
          enlace: "See merahki Mantegna",
          imagen: { src: "/paginas/ecosistema/mantegna/man-abierta.webp", alt: "Practice in merahki Mantegna: a driver distressed after a crash talks with the person in training (screen in Spanish)" },
        },
      ],
    },
    {
      t: "audiencias",
      kicker: "Who we work with",
      titulo: "Universities, companies and governments use the services desk for different needs",
      items: [
        { titulo: "Universities", texto: `Micro-credentials and continuing education under their brand, from design to sales. <a class="underline underline-offset-2" href="/">See universities</a>.` },
        { titulo: "Companies", texto: `Role-based training for their team, and academies for their customers and their channel. <a class="underline underline-offset-2" href="/companies">See companies</a>.` },
        { titulo: "Governments", texto: `Programs for public servants, teachers and beneficiaries, with reports for the contract supervisor. <a class="underline underline-offset-2" href="/governments">See governments</a>.` },
      ],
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
      t: "preguntas",
      kicker: "Questions",
      titulo: "These are the questions we hear most about merahki.ai and POK",
      items: [
        { q: "Are merahki.ai and POK the same company?", a: "No. They are two organizations that work as one ecosystem. merahki.ai designs, virtualizes and runs the programs, and develops its own products. POK issues the credentials and turns them into skills data." },
        { q: "What does it mean that merahki.ai is POK's global services desk?", a: "We do the work that POK's clients need around the credential. We design, virtualize and run their programs, and we set up POK Credentials, POK Skills Graphs and POK Skills Intelligence." },
        { q: "Do I have to contract the whole ecosystem?", a: "No. You can start with one service or one product and add the others later. The proposal states what is included and what is not." },
        { q: "Who issues the credentials?", a: "POK does. merahki.ai defines what each credential certifies and with what evidence, and POK issues it under your organization's brand." },
        { q: "Who provides the program content?", a: "Your institution. It provides the material and its experts validate it. merahki.ai does the instructional design, adapts it, produces it and runs it." },
        { q: "Which countries do you work in?", a: "merahki.ai is based in Bogotá and its programs have reached participants in 8 Latin American countries. POK operates in 19 countries." },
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
