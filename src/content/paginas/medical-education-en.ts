import type { Medio, Pagina } from "./types";

// Continuing medical education, in English (Dec 6, 2026, version 2 with the copy framework: StoryBrand for the page and plain
// language for every sentence). Lives at /medical-education. Twin of educacion-medica-es.ts, same structure and same facts,
// written natively in US English. Cases: the six healthcare cases from the home page. Case figures:
// /case-studies/uniandes-sanofi-microbiota. Definitions (ACCME, WFME, Miller's pyramid, Law 1581): Spanish blog guide
// educacion-medica-continua-virtual-diseno (no English version yet). Framework: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)».
const V = "/home-universidades/video/fases-en";
const CASO = "/case-studies/uniandes-sanofi-microbiota";
const F = "merahki.ai, Uniandes × Sanofi CHC case study";
const a = (href: string, texto: string) => `<a class="underline underline-offset-2" href="${href}">${texto}</a>`;
const fase = (n: number, alt: string, pie: string): Medio => ({ tipo: "video", src: `${V}/fase-${n}-720.mp4`, poster: `${V}/fase-${n}-poster.webp`, alt, pie });

export const pagina: Pagina = {
  clave: "educacion-medica",
  lang: "en",
  path: "/medical-education",
  altPath: "/es/medical-education",
  seo: {
    title: "Continuing medical education: programs with clinical cases, traceability and verifiable credentials | merahki.ai",
    description: "merahki.ai designs, produces and runs CME programs for medical schools, medical societies and pharma companies, with a weekly report and verifiable credentials with POK.",
  },
  hero: {
    kicker: "Continuing medical education",
    titulo: "merahki.ai CME is the service for medical schools, societies and pharma companies that want to train physicians with traceability",
    subtitulo: "Your academic committee provides the content and the clinical cases, and merahki.ai designs and produces the program. We track every participant's progress each week and certify with POK.",
    puntos: ["Clinical cases that assess decisions", "Weekly report for the sponsor", "Traceability for every participant", "Verifiable credentials with POK"],
    medio: fase(3, "Course published in the LMS with a video lesson, a drag-and-drop practice and a branching scenario", "Phase 3 deliverable. Sample data."),
    transicion: { texto: "See the Sanofi and Uniandes case", href: CASO },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "Physicians drop the course halfway and the sponsor doesn't know who is progressing",
      items: [
        { titulo: "Long modules don't fit their schedule", texto: "Physicians juggle appointments, shifts and on-call duty. A long module gets left halfway." },
        { titulo: "Assessment only measures recall", texto: "Recall questions don't show what the physician would do with the patient." },
        { titulo: "No one knows who is progressing", texto: "The sponsor asks every week how many physicians are progressing. If an audit comes, someone has to rebuild who did what and when." },
      ],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "With merahki.ai the program works for the physician, the committee and the sponsor",
      cabecera: ["Today", "With merahki.ai"],
      filas: [
        ["Physicians drop long modules halfway", "Modules are short and self-paced, and the expert runs occasional live sessions"],
        ["Assessment measures what the physician remembers", "Clinical cases assess what the physician would do with the patient"],
        ["The sponsor asks every week who is progressing", "The sponsor gets a weekly report by participant, cohort and program"],
        ["An audit means rebuilding who did what", "The LMS records enrollment, progress, assessments, attendance and the credential"],
        ["A PDF certificate doesn't say what was assessed", "The POK credential shows the issuer, the endorsement, the criteria and the date"],
      ],
      nota: `The Sanofi and Uniandes program in detail: ${a(CASO, "Uniandes × Sanofi CHC case study")}.`,
    },
    {
      t: "cifras",
      kicker: "Case study · Sanofi with Uniandes",
      titulo: "The Sanofi program with Uniandes went from production to launch in eight weeks",
      items: [
        { valor: "8 weeks", etiqueta: "from production to launch", fuente: F, href: CASO },
        { valor: "95+", etiqueta: "digital badges for general practitioners and pediatricians in the first phase", fuente: F, href: CASO },
        { valor: "8 countries", etiqueta: "reached across Latin America", fuente: F, href: CASO },
        { valor: "200+", etiqueta: "allergists trained in the second phase, on the same module base", fuente: F, href: CASO },
      ],
    },
    {
      t: "casos",
      kicker: "Case studies",
      titulo: "Medical schools, pharma companies and clinics have built their healthcare programs with merahki.ai",
      items: [
        { cliente: "Sanofi with Uniandes", contexto: "Health · 2022", texto: "A microbiota and probiotics program from the School of Medicine at Uniandes, endorsed by the Ibero-American Society of Microbiota, Probiotics and Prebiotics.", href: CASO, enlace: "See the full case" },
        { cliente: "AstraZeneca", contexto: "Health · 2022", texto: "A medical training program on heart failure, built with Universidad de los Andes." },
        { cliente: "Novo Nordisk with Uniandes", contexto: "Health · 2025 and 2026", texto: "The obesity course from the Office of Continuing Education at Uniandes. In 2026, merahki.ai provided personalized tracking for 1,000 participants." },
        { cliente: "Merck", contexto: "Health · 2026", texto: "The Hypothyroidism 360° course, produced with the School of Medicine at Uniandes, with Merck as sponsor." },
        { cliente: "Clínica Shaio", contexto: "Health · 2026", texto: "A course on artificial intelligence for healthcare professionals." },
        { cliente: "Abbott", contexto: "Health · 2020", texto: "A training program for physicians that ended with 150 professionals certified." },
      ],
    },
    {
      t: "pasos",
      kicker: "How we start",
      titulo: "Your program can be ready for its first cohort in about eight weeks",
      items: [
        { titulo: "30-minute meeting", texto: "You tell us the clinical topic, the audience and who endorses and sponsors it." },
        { titulo: "Written proposal", texto: "You get the scope, the deliverables and the timeline." },
        { titulo: "Design and production with your committee", texto: "Your committee provides the content and the cases. We design and produce, and your committee approves every deliverable." },
        { titulo: "First cohort with a weekly report", texto: "The university and the sponsor see every week who is progressing, who is falling behind and who has finished." },
      ],
    },
    {
      t: "funciones",
      id: "what-we-do",
      kicker: "What we do",
      titulo: "merahki.ai designs, produces and certifies the program with your academic committee",
      texto: "Your institution provides the clinical content, the experts who validate it, the academic endorsement and participant outreach.",
      columnas: 4,
      items: [
        { etiqueta: "Design", titulo: "Design built on clinical competencies", texto: `With your expert, we start from the clinical problem the physician faces in practice. That defines the learning outcomes and how each is assessed, using the ${a("/merahki-model", "merahki model")}.` },
        { etiqueta: "Assessment", titulo: "Clinical cases that assess the decision", texto: "We produce the cases your committee provides as branching cases, simulations and video. The feedback on each case cites the evidence." },
        { etiqueta: "Production", titulo: "AI-assisted production with human review", texto: `${a("/merahki-learn", "merahki learn")} uses AI agents to prepare the first version of each deliverable. An instructional designer reviews it and your academic committee approves it.` },
        { etiqueta: "Credential", titulo: "Verifiable credentials with POK", texto: `POK issues the credential as Open Badges 3.0 and W3C Verifiable Credentials. A hospital or an insurer can verify it in seconds. ${a("/certification", "See credentials with POK")}.` },
      ],
    },
    {
      t: "fila",
      id: "traceability",
      kicker: "Delivery and traceability",
      titulo: "The university and the sponsor see each week who is progressing and who is behind",
      texto: "The report comes out by participant, cohort and program while the course runs. Anyone who falls behind gets a reminder. In the Novo Nordisk Obesity 2026 course with Uniandes, merahki.ai provided personalized tracking for 1,000 participants.",
      puntos: [
        "The LMS records each participant's enrollment, progress, attempts, attendance and credential.",
        "The help desk answers within agreed response times, and an AI agent handles frequent questions.",
        "Personal data is handled under Colombia's Law 1581 of 2012, and clinical cases are anonymized.",
      ],
      medio: fase(4, "Weekly cohort report with active and at-risk participants", "Phase 4 deliverable. Sample data."),
    },
    {
      t: "preguntas",
      kicker: "FAQ",
      titulo: "These are the questions medical schools, societies and pharma companies ask us most",
      items: [
        { q: "What is continuing medical education?", a: "It is the training physicians use to maintain and expand what they bring to their patients, according to the ACCME. It covers knowledge, skills and professional performance. The World Federation for Medical Education calls it continuing professional development." },
        { q: "Who writes the clinical cases and the assessment questions?", a: "Your academic committee and your experts. We design how each learning outcome is assessed, adapt the material to each piece's format and produce it." },
        { q: "Can a pharmaceutical company sponsor the program?", a: "Yes, as a corporate partner. That is how Sanofi CHC took part in the program with Uniandes. The university and the medical society are responsible for the clinical content, and the commercial message stays out of the program." },
        { q: "How is clinical competence assessed in an online course?", a: "With assessments that move up Miller's pyramid. Questions measure what the physician knows. Cases with decisions test whether they know how to act. Branching cases and simulations assess what they can demonstrate. Rubrics make open answers comparable." },
        { q: "What does the credential include?", a: "The issuer, the academic endorsement, the competencies, the criteria, the hours, the date and a verification link. A hospital or an insurer can check it without contacting the university." },
        { q: "How do you measure whether the program worked?", a: "With the four Kirkpatrick levels. Levels 1 and 2 are part of every program: perceived usefulness and certified learning. Levels 3 and 4 are measured when they are agreed during planning. They cover what the physician applies in practice and the indicator the organization wanted to move." },
        { q: "Does it work with our school's LMS?", a: "Yes. The program is installed in your institution's LMS via SCORM or xAPI, or in the merahki.ai LMS if you don't have one. The Sanofi program with Uniandes was set up in the university's LMS." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "Your next medical education program starts with a 30-minute meeting",
    texto: "Tell us the clinical topic, the audience and who endorses and sponsors it. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design your program." },
      { title: "Proposal in days", desc: "With scope, deliverables and timeline." },
      { title: "No list price", desc: "The price depends on scope and goes in the proposal." },
    ],
  },
};
