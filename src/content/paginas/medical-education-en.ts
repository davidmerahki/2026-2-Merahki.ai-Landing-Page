import type { Medio, Pagina } from "./types";

// Continuing medical education, in English (Dec 6, 2026, version 2 with the copy framework: StoryBrand for the page and plain
// language for every sentence). Lives at /medical-education. Twin of educacion-medica-es.ts, same structure and same facts,
// written natively in US English. Cases: the six healthcare cases from the home page. Case figures:
// /case-studies/sanofi-educacion-medica (Dec 6, 2026: no Uniandes, verified figures only). Definitions (ACCME, WFME, Miller's pyramid, Law 1581): Spanish blog guide
// educacion-medica-continua-virtual-diseno (no English version yet). Framework: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)».
const V = "/home-universidades/video/fases-en";
const CASO = "/case-studies/sanofi-educacion-medica";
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
    transicion: { texto: "See the Sanofi case", href: CASO },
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
      nota: `The Sanofi program in detail: ${a(CASO, "Sanofi case study")}.`,
    },
    {
      t: "cifras",
      kicker: "Case study · Sanofi",
      titulo: "Sanofi's microbiota program certified 96 physicians from 8 countries",
      items: [
        { valor: "96", etiqueta: "physicians certified in the 100-hour microbiota program", fuente: "merahki.ai project records, 2022", href: CASO },
          { valor: "8", etiqueta: "countries with physicians certified in the microbiota program", fuente: "Program closing video, Sanofi, 2022", href: CASO },
          { valor: "206", etiqueta: "enrollees in the allergy course, most of them general practitioners and pediatricians", fuente: "Course enrollment form, 2024", href: CASO },
          { valor: "87%", etiqueta: "of the guests at the 2024 event received their certificate (214 of 246)", fuente: "Event attendance and certification report, April 2024", href: CASO },
      ],
    },
    {
      t: "casos",
      kicker: "Case studies",
      titulo: "Pharmaceutical companies, clinics and health businesses have built their programs with merahki.ai",
      items: [
        { cliente: "Sanofi", contexto: "Health · 2022-2024", texto: "100-hour microbiota program with 96 certified physicians, a 12-lecture allergy course and certification for 214 guests at an event.", href: "/case-studies/sanofi-educacion-medica", enlace: "See the full case" },
          { cliente: "Novo Nordisk", contexto: "Health · 2023-2026", texto: "48-lecture obesity course that certified 1,627 physicians across five cohorts, and a 29-video hemophilia course.", href: "/case-studies/novo-nordisk-obesidad-y-hemofilia", enlace: "See the full case" },
          { cliente: "Merck", contexto: "Health · 2026", texto: "Hypothyroidism 360° course: 24 videos in 8 modules on the merahki.ai LMS. 749 physicians from Colombia, Peru and Ecuador registered in three weeks.", href: "/case-studies/merck-hipotiroidismo-360", enlace: "See the full case" },
          { cliente: "AstraZeneca", contexto: "Health · 2022", texto: "Online heart failure course with 23 lectures by 20 specialists from Colombia and Peru. 100 enrollees and an average grade of 9.2 out of 10.", href: "/case-studies/astrazeneca-insuficiencia-cardiaca", enlace: "See the full case" },
          { cliente: "Novartis", contexto: "Health · 2022", texto: "Online spondyloarthritis course for primary care: 4 modules, 9 specialist lectures, reading materials and assessments.", href: "/case-studies/novartis-espondiloartritis", enlace: "See the full case" },
          { cliente: "Clínica Shaio", contexto: "Health · 2026", texto: "Virtual classroom for the course on digital technologies and AI: 7 units and two groups with 16 hours of sessions each, in 2026.", href: "/case-studies/clinica-shaio-ia-profesionales-salud", enlace: "See the full case" },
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
      texto: "The report comes out by participant, cohort and program while the course runs. Anyone who falls behind gets a reminder. In Novo Nordisk's obesity course, merahki.ai prepared 56 enrollment and follow-up emails, and 1,627 physicians were certified across five cohorts.",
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
        { q: "Can a pharmaceutical company sponsor the program?", a: "Yes, as a corporate partner. That is how Sanofi, Novo Nordisk and Merck took part in their programs. The academic institution and the medical society are responsible for the clinical content, and the commercial message stays out of the program." },
        { q: "How is clinical competence assessed in an online course?", a: "With assessments that move up Miller's pyramid. Questions measure what the physician knows. Cases with decisions test whether they know how to act. Branching cases and simulations assess what they can demonstrate. Rubrics make open answers comparable." },
        { q: "What does the credential include?", a: "The issuer, the academic endorsement, the competencies, the criteria, the hours, the date and a verification link. A hospital or an insurer can check it without contacting the university." },
        { q: "How do you measure whether the program worked?", a: "With the four Kirkpatrick levels. Levels 1 and 2 are part of every program: perceived usefulness and certified learning. Levels 3 and 4 are measured when they are agreed during planning. They cover what the physician applies in practice and the indicator the organization wanted to move." },
        { q: "Does it work with our school's LMS?", a: "Yes. The program is installed in your institution's LMS via SCORM or xAPI, or in the merahki.ai LMS if you don't have one. Merck's course, for example, runs on the merahki.ai LMS." },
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
