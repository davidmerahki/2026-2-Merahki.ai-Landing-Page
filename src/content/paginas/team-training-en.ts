import type { Pagina } from "./types";

// Team training (Dec 6, 2026, version 2 with the copy framework: StoryBrand for the page and plain language for every sentence).
// Upskilling, reskilling, onboarding and competency certification for a company's or a public agency's own team.
// Replaces the "Training & Certification" page. Twin of formacion-equipo-es.ts, same structure and same facts.
// The seven merahki model phases moved out: the plan is four steps and a link goes to the model.
// Framework: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)».
const V = "/home-universidades/video/fases-emp-en";
const link = (href: string, text: string) => `<a class="underline underline-offset-2" href="${href}">${text}</a>`;
const REQUESTS = "Proposal requests received by merahki.ai";

export const pagina: Pagina = {
  clave: "formacion-equipo",
  lang: "en",
  path: "/training-certification",
  altPath: "/es/training-certification",
  seo: {
    title: "Team training: role-based upskilling, reskilling and onboarding | merahki.ai",
    description: "merahki.ai designs, produces, runs and certifies your team's training based on the competencies of each role, with a weekly report on who is progressing, who is falling behind and who has finished.",
  },
  hero: {
    kicker: "Team training",
    titulo: "merahki.ai Team Training is upskilling, reskilling and onboarding for companies and public agencies that want to close skills gaps",
    subtitulo: "Your company or agency provides the content, and merahki.ai designs the learning path for each role. We produce it, run it with a weekly report and certify what people learned with POK.",
    puntos: ["Learning paths by role", "Weekly report by person", "In your LMS or the merahki.ai LMS", "Verifiable credentials with POK"],
    medio: { tipo: "video", src: `${V}/fase-2-720.mp4`, poster: `${V}/fase-2-poster.webp`, alt: "Syllabus of a program for one role: the competency breaks down into know, do and be learning outcomes, and each module comes with its activities and rubric", pie: "Sample data." },
    transicion: { texto: "See experiences with demos", href: "/interactive-content-types" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "Training depends on who teaches it, and no one knows who is falling behind",
      items: [
        { titulo: "Each new hire learns something different", texto: "Depending on who onboards them, they learn one process or another, and their manager doesn't know which step they've reached." },
        { titulo: "The know-how sits with your experts", texto: "Only a few people know what keeps your operation running, and it isn't in any course." },
        { titulo: "The LMS only says “completed”", texto: "People enroll and don't finish, and you find out who fell behind once the course has closed." },
      ],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "With merahki.ai every role has its path and every week you know who is progressing",
      cabecera: ["Today", "With merahki.ai"],
      filas: [
        ["Each new hire learns depending on who onboards them", "Everyone joining the same role follows the same path, with your processes"],
        ["The know-how lives in your experts' heads", "Your experts provide the material and we turn it into courses, practice and assessments"],
        ["You learn who fell behind once the course has closed", "A report by person, team and program arrives every week, and anyone falling behind gets a reminder"],
        ["Training has to fit into your SAP or your LMS", "The program runs in your LMS or the merahki.ai LMS, connected to your HR system (per project)"],
        ["The certificate doesn't prove what the person can do", "POK issues a verifiable credential that states which competencies it certifies"],
      ],
    },
    {
      t: "cifras",
      kicker: "Why merahki.ai",
      titulo: "Organizations that train their teams ask us for the same thing: knowing who is progressing",
      items: [
        { valor: "13 of 20", etiqueta: "companies that asked us for a proposal want to know who is progressing", fuente: REQUESTS },
        { valor: "11 of 15", etiqueta: "public agencies that asked us for a proposal ask for the same", fuente: REQUESTS },
        { valor: "20,000+", etiqueta: "hours of training produced since 2018", fuente: "merahki.ai projects, 2018 to 2026" },
        { valor: "1,100+", etiqueta: "organizations issue credentials with POK", fuente: "POK", href: "https://pok.tech" },
      ],
    },
    {
      t: "casos",
      kicker: "Case studies",
      titulo: "Operación Sonrisa and Vásquez Kennedy train their people with merahki.ai",
      texto: "The third card is a project a company asked us to quote, and we do not publish its name.",
      items: [
        { cliente: "Operación Sonrisa", contexto: "Gamified training · 2025 and 2026", texto: "Gamified online training, with tracking of every participant and a progress report the foundation receives every week." },
        { cliente: "Vásquez Kennedy", contexto: "Seven professional courses · 2024 and 2025", texto: "We took seven professional courses online with the material and know-how of their team." },
        { cliente: "Telecommunications company", contexto: "What clients ask for · Corporate university", texto: "Standardize what its employees and channel partners learn, with competencies by role, verifiable credentials and SAP integration." },
      ],
    },
    {
      t: "pasos",
      kicker: "How we start",
      titulo: "Your program can be ready for its first cohort in about eight weeks",
      items: [
        { titulo: "30-minute meeting", texto: "You tell us who you want to train and what result you want to move." },
        { titulo: "Written proposal", texto: "You get the scope, the deliverables and the timeline." },
        { titulo: "Design and production with your experts", texto: "Your experts provide the material and approve it. We design the path for each role and produce it." },
        { titulo: "First cohort with a weekly report", texto: "Every week you know who is progressing, who is falling behind and who has finished." },
      ],
    },
    {
      t: "funciones",
      id: "whats-included",
      kicker: "What is included",
      titulo: "Team training covers the learning path by role, the tracking and the credential",
      texto: `We design every program with the ${link("/merahki-model", "merahki model")}. Anything marked “per project” is agreed with you and written into the proposal.`,
      items: [
        { etiqueta: "Upskilling and reskilling", titulo: "Learning paths by role, based on the gap", texto: "We start from the competencies each role requires and what each person already knows. The path covers what they are missing, with your processes and your cases." },
        { etiqueta: "Onboarding", titulo: "One path per role, the same for everyone", texto: "Everyone joining the same role follows the same path. Managers and HR see every week which step each person has reached." },
        { etiqueta: "Design and production", titulo: "Courses built on your experts' know-how", texto: `Your experts provide the material and approve it. With ${link("/merahki-learn", "merahki learn")}, which uses AI with human review, we turn it into video, branching scenarios and practice with rubrics. ${link("/interactive-content-types", "See the experiences catalog")}.` },
        { etiqueta: "Tracking", titulo: "Weekly report by person, team and program", texto: "You see who is progressing, who is falling behind and who has finished. Anyone falling behind gets an email reminder, so your team doesn't have to chase anyone.", puntos: ["WhatsApp through Meta's official API (per project)"] },
        { etiqueta: "Certification", titulo: "Verifiable credentials with POK", texto: `Each person gets a credential once their evidence is approved against the rubric. Anyone can verify it in seconds. More on ${link("/certification", "credentials with POK")}.` },
        { etiqueta: "Skills profile", titulo: "What each person can show and still lacks", texto: "Each credential adds to the person's profile in POK Skills Graphs. If agreed, 30 to 90 days later their manager confirms which behaviors they apply on the job." },
      ],
    },
    {
      t: "fila",
      id: "your-lms",
      kicker: "Your LMS",
      titulo: "If your organization already has an LMS, we set up the path there",
      texto: `We set it up in SAP SuccessFactors, Moodle, Brightspace or whatever LMS your team uses, via SCORM or xAPI. If you don't have one, it goes in the ${link("/lms", "merahki.ai LMS")}, with your brand.`,
      puntos: [
        "<strong>HR system:</strong> we connect the LMS to your system when the program needs it (per project).",
        "<strong>Ownership:</strong> the content, the design and the brand belong to your organization.",
        "<strong>Either way:</strong> a weekly report and credentials with POK.",
      ],
      medio: { tipo: "video", src: `${V}/fase-4-720.mp4`, poster: `${V}/fase-4-poster.webp`, alt: "Weekly cohort report with active and at-risk learners, perceived usefulness and progress, plus the WhatsApp reminder sent to anyone falling behind", pie: "Sample data." },
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These are the questions we hear most about team training",
      items: [
        { q: "What is the difference between upskilling, reskilling and onboarding?", a: "Upskilling trains a person for what is changing in their role. Reskilling prepares them for a different role. Onboarding is the learning path for new hires. We design all three from the competencies of each role." },
        { q: "Do you work on the LMS we already have?", a: "Yes. The program is installed in SAP SuccessFactors, Moodle, Brightspace or whatever LMS your organization uses, via SCORM or xAPI. If you don't have one, we set it up in the merahki.ai LMS." },
        { q: "Who provides the content?", a: "Your organization does. It provides the material and its experts approve it. We adapt it, produce it and run it. The content, the design and the brand belong to your organization." },
        { q: "Does it connect to our HR system?", a: "Yes, when the program needs it. The scope of the integration goes in the proposal." },
        { q: "Can we start with a pilot?", a: "Yes. You can start with one course or a pilot cohort with agreed targets, and the rest is approved once the pilot meets them." },
        { q: "What happens after the course?", a: "It depends on what is agreed. The credential adds to each person's skills profile. If agreed, their manager confirms which behaviors they apply 30 to 90 days later. POK Skills Intelligence then suggests the training for the next gap." },
        { q: "How long does a program take?", a: "About eight weeks to the first cohort. In that time the program is designed, produced and ready. The exact timeline goes in the proposal, based on scope." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "Your team's training starts with a 30-minute meeting",
    texto: "Tell us who you want to train and what result you want to move. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design your program." },
      { title: "Proposal in days", desc: "With scope, deliverables and timeline." },
      { title: "No list price", desc: "Pricing depends on scope and goes in the proposal." },
    ],
  },
};
