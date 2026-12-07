import type { Pagina } from "./types";

// Course virtualization (redesign, Dec 6, 2026). English twin of virtualizacion-es.ts: B2B, the university sells business
// results to its corporate clients. The H1 is David's sentence in English. The institution provides the content (rule 25).
// The previous article version stays in src/content/servicios/virtualizacion-en.ts as a backup.
const F = "/paginas/virtualizacion";
const V = "/home-universidades/video/fases-en";
const video = (n: number, alt: string) => ({ src: `${V}/fase-${n}-720.mp4`, poster: `${V}/fase-${n}-poster.webp`, alt });

export const pagina: Pagina = {
  clave: "virtualizacion",
  lang: "en",
  path: "/course-virtualization",
  altPath: "/es/virtualizacion-de-cursos",
  seo: {
    title: "Course virtualization for universities that sell training to companies | merahki.ai",
    description: "merahki.ai gives your university the design, virtualization, delivery and measurement to sell programs to companies with business results. Digital credentials with POK.",
  },
  hero: {
    kicker: "Course virtualization for companies",
    titulo: "We help educational institutions stop selling content and start selling business results",
    subtitulo: "merahki.ai puts its capabilities at your university's service so it can serve industry. We design, build, run and measure programs tailored to each corporate client.",
    puntos: ["From planning to the first cohort in 6 to 12 weeks", "In your LMS or in the merahki.ai LMS", "Digital credentials with POK"],
    transicion: { texto: "See what a program looks like", href: "#walkthrough" },
    fondo: { src: `${F}/hero.webp`, srcMovil: `${F}/hero-movil.webp`, alt: "A continuing education director presents a training program to a company's executives" },
    informe: {
      kicker: "Report for your corporate client",
      titulo: "Data Analytics for Decision-Making · 40 analysts",
      filas: [
        { etiqueta: "Active participants", valor: 95, texto: "38 of 40" },
        { etiqueta: "Evidence approved", valor: 85, texto: "34 of 40" },
        { etiqueta: "Behaviors applied on the job", valor: 67, texto: "2 of 3" },
        { etiqueta: "Days to close the monthly report", valor: 68, texto: "5 → 3.4" },
      ],
      pie: "Sample data",
    },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "The company buys course hours and never learns what changed in its operation",
      items: [
        { titulo: "The content is what gets sold", texto: "The proposal lists topics and hours. The company compares it on price with any other provider." },
        { titulo: "Nobody measures the result", texto: "The final report says how many attended. It does not say whether errors dropped or sales went up." },
        { titulo: "The relationship ends with the course", texto: "With no result to show, the university has nothing to propose the next cohort with." },
      ],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "With merahki.ai your university sells the company a measured result",
      cabecera: ["Selling content", "Selling business results"],
      filas: [
        ["Topics and course hours", "A business metric agreed with the company"],
        ["The instructor's syllabus", "Job competencies, with evidence and rubrics"],
        ["One room and one schedule", "Online, for every site of the company"],
        ["Attendance sheet", "Weekly report of who is progressing and who is at risk"],
        ["PDF certificate", "Digital credential issued with POK"],
        ["Satisfaction survey", "Report on the metric the company agreed to"],
      ],
    },
    {
      t: "capacidades",
      kicker: "Our capabilities",
      titulo: "merahki.ai gives your university six capabilities to serve industry",
      items: [
        { titulo: "Results agreement", texto: "We turn what the company asks for into a business metric and the behaviors that move it.", imagen: { src: `${F}/propuesta.webp`, alt: "A university account manager reviews a proposal with a company's HR director" } },
        { titulo: "Competency-based design", texto: "With your expert we define competencies, learning outcomes, evidence and rubrics.", imagen: { src: `${F}/diseno.webp`, alt: "An instructional designer and an engineer plan a course in front of a wall of sticky notes" } },
        { titulo: "AI-native production", texto: "Your university provides the content. We turn it into video, interactives and simulations.", imagen: { src: `${F}/produccion.webp`, alt: "A subject-matter expert records a training video in a studio" } },
        { titulo: "Cohort delivery", texto: "Enrollment, help desk, reminders and a weekly report, in the office or on the plant floor.", imagen: { src: `${F}/operacion.webp`, alt: "Workers in helmets and vests take a course on tablets inside a plant" } },
        { titulo: "Digital credentials", texto: "Everyone who meets the bar receives a verifiable credential, issued with POK.", imagen: { src: `${F}/credencial.webp`, alt: "A logistics worker smiles as she sees her credential on her phone" } },
        { titulo: "Results report", texto: "You show the company how the metric it agreed to moved, with evidence at every level.", imagen: { src: `${F}/resultados.webp`, alt: "An HR manager and a program director review a metrics dashboard" } },
      ],
    },
    {
      t: "recorrido",
      id: "walkthrough",
      kicker: "What it looks like",
      titulo: "This is what your university's program for a corporate client looks like, phase by phase",
      pie: "Sample data: a university and its financial-sector client.",
      items: [
        { fase: "Phase 1 · Planning", titulo: "The result the company wants to move", texto: "A route plan with the metric, the behaviors and the schedule, agreed with the client.", video: video(1, "Route plan for a program, with the expected result and the schedule") },
        { fase: "Phase 2 · Design", titulo: "A competency-based syllabus", texto: "Learning outcomes, activities and rubric, approved by your expert.", video: video(2, "Syllabus with knowledge, skill and attitude outcomes and a rubric") },
        { fase: "Phase 3 · Virtualization", titulo: "The course live in the LMS", texto: "In Moodle, Blackboard, Brightspace, SAP, Q10 or any other LMS, or in the merahki.ai LMS.", video: video(3, "Course live in the LMS with video, interactives and augmented reality") },
        { fase: "Phase 4 · Delivery", titulo: "A report every week", texto: "Active, at-risk and progress for the cohort, with reminders for anyone falling behind.", video: video(4, "Weekly cohort report with active, at-risk and progress") },
        { fase: "Phase 5 · Credential", titulo: "A credential verified in seconds", texto: "POK issues it and the person shares it on their professional profile.", video: video(5, "Verifiable credential issued with POK and shared on a professional network") },
        { fase: "Phase 6 · Map", titulo: "The competencies each person applies", texto: "POK Skills Graphs adds up the credentials. If agreed, the manager confirms which behaviors they apply.", video: video(6, "Competency profile of an analyst, confirmed by her manager") },
        { fase: "Phase 7 · Results", titulo: "The report you hand your client", texto: "How the business metric moved, with evidence at every level.", video: video(7, "Program results report with the metric before and after") },
      ],
    },
    {
      t: "cifras",
      kicker: "Why merahki.ai",
      titulo: "merahki.ai has built more than 20,000 hours of online training since 2018",
      items: [
        { valor: "+20,000", etiqueta: "hours of online training built since 2018", fuente: "merahki.ai projects, 2018 to 2026" },
        { valor: "6 to 12", etiqueta: "weeks from planning to the first cohort", fuente: "merahki.ai schedules" },
        { valor: "1,627", etiqueta: "physicians certified in Novo Nordisk's online obesity course", fuente: "Novo Nordisk case, 2024 to 2026 cohorts", href: "/case-studies/novo-nordisk-obesidad-y-hemofilia" },
      ],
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
      titulo: "These are the questions we hear most about course virtualization",
      items: [
        { q: "What is the difference between virtualizing a course and recording classes?", a: "Recording keeps the same face-to-face course on video. Virtualizing redesigns it with learning outcomes, activities, evidence and follow-up for each participant." },
        { q: "Who provides the content?", a: "Your university. Your expert provides the material and validates every piece. merahki.ai does the instructional design, adapts it and produces it." },
        { q: "How long does it take to virtualize a course?", a: "Between 6 and 12 weeks from planning to the first cohort. It depends on hours, modules, media and the expert's availability." },
        { q: "Can you build the course in our university's LMS?", a: "Yes. We build it in Moodle, Blackboard, Brightspace, SAP, Q10 or any other LMS. If you don't have one, we use the merahki.ai LMS." },
        { q: "How is the business result measured?", a: "With the metric the company agrees to before the design. At the close it receives a report on how it moved, with evidence at every level." },
        { q: "How is virtualization quoted?", a: "Through the custom quote request. Tell us about the program, how many people it is for and your deadline, and we prepare the scope and schedule." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step is a 30-minute meeting about the corporate client you want to serve",
    texto: "Tell us which company wants to train its people, how many people and by when. We reply with the scope and the schedule.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design the program." },
      { title: "Proposal in days", desc: "With scope, deliverables and schedule." },
      { title: "The content belongs to your university", desc: "Your expert provides and validates it. We design and produce it." },
    ],
  },
};
