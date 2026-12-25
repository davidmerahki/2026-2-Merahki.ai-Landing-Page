import type { Pagina } from "./types";

// merahki learn page in English (Dec 6, 2026, version 2 with the copy framework: StoryBrand for the page and plain
// language for each sentence). Twin of merahki-learn-es.ts, written natively in US English with the phase names of the
// English home. merahki learn is a service the merahki.ai team runs, not a tool with a login or a license for the
// client. The client provides the content (rule 25). The 15 agents are grouped by phase: the orchestrator sits in the
// block text and the other 14 in each card's points. Sources: «🚀 merahki.ai/Sistema merahki model (fases, procesos y
// skills)/01 merahki model v2.md» and «02 Mapa de fases, procesos y skills.md».
const V = "/home-universidades/video";
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "merahki-learn",
  lang: "en",
  path: "/merahki-learn",
  altPath: "/es/merahki-learn",
  seo: {
    title: "merahki learn: training program design and production with AI agents and human review | merahki.ai",
    description: "merahki learn is the system the merahki.ai team uses to design and produce training programs following the merahki model: 15 specialized AI agents, one file per program and five human approvals before the work moves on.",
  },
  hero: {
    kicker: "merahki learn",
    titulo: "Turn your material into a course ready for its first cohort in about eight weeks",
    subtitulo: "merahki learn is the service our team uses to design and produce your course. Fifteen AI agents prepare each deliverable from your material, and your sponsor, your expert and the issuing organization approve five deliverables before moving on.",
    puntos: ["15 specialized AI agents", "5 human approvals", "Every asset comes from your material", "One file per program"],
    medio: { tipo: "video", src: `${V}/fases-en/fase-2-720.mp4`, poster: `${V}/fases-en/fase-2-poster.webp`, alt: "A program syllabus with the competency, the know, do and be learning outcomes and a rubric for each module", pie: "Program design. Sample data." },
    transicion: { texto: "See how each step is approved", href: "#revision-humana" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "Your expert has the knowledge, but not the time to turn it into a course",
      remate: "You want to produce faster with AI, but you answer for what is published under your organization's name. Using AI should not force you to publish something nobody reviewed.",
      items: [
        { titulo: "Your expert has no time to design", texto: "The content sits in slide decks and documents, and their calendar has no room to turn it into a course with practice and assessment." },
        { titulo: "AI writes and nobody reviews", texto: "An AI tool drafts the lesson, and nobody in your organization knows which source it came from or whether it is right." },
        { titulo: "The course takes months to launch", texto: "Between the expert's schedule, the design and the production, the program arrives after the need has changed." },
      ],
    },
    {
      t: "nota",
      titulo: "merahki learn or merahki Vasari",
      html: `With <strong>merahki learn</strong>, our team designs and produces the course for you. With <a ${A} href="/merahki-vasari">merahki Vasari</a>, your own team builds the first version of the course on a platform, from its documents.`,
    },
    {
      t: "pasos",
      kicker: "The plan",
      titulo: "Your program reaches its first cohort in three steps",
      items: [
        { titulo: "Book a 30-minute meeting", texto: "You tell us who you want to train, what material you have and which result you want to move. Then you get the proposal in writing." },
        { titulo: "Approve the design", texto: "The agents prepare each deliverable. Your sponsor, your expert and the issuing organization approve their part." },
        { titulo: "Get the course built and verified", texto: "We produce the pieces from your material, set up the course and check it against the design." },
      ],
    },
    {
      t: "fila",
      id: "human-review",
      kicker: "Agents with human review",
      titulo: "AI agents prepare each deliverable, and people review it before the work moves on",
      texto: "Each agent runs one process of the merahki model, and our team answers for its work. Every deliverable passes three checks: a script reviews the format, another confirms it builds on the one before, and a checklist reviews the judgment calls. A second agent separately reviews the deliverables that carry the most weight.",
      puntos: [
        "<strong>Your sponsor</strong> approves the indicator the program must move and the behaviors that produce it.",
        "<strong>Your expert</strong> validates the learning outcomes and the evidence that proves them.",
        "<strong>The issuing organization</strong> approves what each credential certifies before POK issues it.",
      ],
      medio: { tipo: "video", src: `${V}/fases-en/fase-3-720.mp4`, poster: `${V}/fases-en/fase-3-poster.webp`, alt: "Course published in the LMS with the expert's video lesson, a drag-and-drop practice and a branching scenario", pie: "Course set up in the LMS. Sample data." },
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "With merahki learn you know where every asset comes from and which indicator should move",
      cabecera: ["Today", "With merahki learn"],
      filas: [
        ["The course is designed from a list of topics", "The design starts from the indicator your sponsor wants to move, with its baseline and target"],
        ["Nobody knows which source each text came from", "Every asset states which part of your material it comes from"],
        ["AI output goes live without approval", "Nothing moves forward without five approvals from your sponsor, your expert and the issuing organization"],
        ["The report only counts who finished", "The results report shows what the program contributed to the indicator, or which step failed"],
        ["Each new cohort starts from scratch", "Each cohort reuses the design, and the system flags what is out of date"],
      ],
    },
    {
      t: "cifras",
      kicker: "Experience",
      titulo: "merahki learn brings together what we learned across more than 20,000 hours produced since 2018",
      items: [
        { valor: "20,000+", etiqueta: "hours of online training produced since 2018", fuente: "merahki.ai, projects 2018 to 2026" },
        { valor: "38", etiqueta: "organizations in 8 countries have worked with the ecosystem", fuente: "merahki.ai, projects 2018 to 2026" },
        { valor: "1,000", etiqueta: "participants with personalized tracking in a single course", fuente: "Novo Nordisk obesity course, 2026", href: "/case-studies/novo-nordisk-obesidad-y-hemofilia" },
        { valor: "96", etiqueta: "physicians from 8 countries certified in Sanofi's microbiota program", fuente: "Sanofi case, 2022", href: "/case-studies/sanofi-educacion-medica" },
      ],
    },
    {
      t: "funciones",
      id: "ecosystem",
      kicker: "merahki learn, LMS and POK",
      titulo: "merahki learn designs the program, the merahki.ai LMS runs it and POK issues the credentials",
      texto: "The merahki learn design defines what the LMS measures and what POK certifies.",
      columnas: 3,
      items: [
        { etiqueta: "Designs and produces", titulo: "merahki learn", texto: `Designs the program through the seven phases of the <a ${A} href="/merahki-model">merahki model</a>, produces the assets from your material and delivers the course set up and verified.` },
        { etiqueta: "Runs and measures", titulo: "merahki.ai LMS", texto: `The <a ${A} href="/lms">merahki.ai LMS</a> is the platform where participants learn. Every week it shows who is participating, who is progressing and who is falling behind.` },
        { etiqueta: "Issues and certifies", titulo: "POK", texto: `<a ${A} href="/certification">POK</a> is Skills Intelligence & Credential Infrastructure. It issues verifiable credentials backed by the approved evidence, on behalf of your organization.` },
      ],
    },
    {
      t: "funciones",
      id: "agents",
      kicker: "The 15 agents",
      titulo: "merahki learn has one agent for each process of the merahki model",
      texto: "They all work on the same program file. The fifteenth agent, the orchestrator, tracks what comes next, which approval is pending and what is out of date.",
      columnas: 4,
      items: [
        { etiqueta: "Phase 1", titulo: "Planning", texto: "Gathers what already exists and agrees with your sponsor on the indicator the program must move.", puntos: ["Intake of sources, requirements and roles", "Results agreement with baseline and target", "Alignment with CUOC, MNC or another framework"] },
        { etiqueta: "Phase 2", titulo: "Design", texto: "Breaks the result down into observable behaviors and defines how each one is demonstrated.", puntos: ["Critical behaviors and a performance support plan", "Learning outcomes at the agreed depth", "Performance evidence with its rubric", "Credentials with skills from the POK catalog"] },
        { etiqueta: "Phase 3", titulo: "Production", texto: "Decides what the learner practices before each piece of evidence and produces the assets from your material.", puntos: ["Interactive experiences and modules with their hours", "Asset plan: exists, needs adapting or must be produced", "LMS setup checked against the design"] },
        { etiqueta: "Phases 4 to 7", titulo: "Delivery and results", texto: "Follows each cohort through to the results report and recommends the next training.", puntos: ["Delivery: who is falling behind at each checkpoint", "Issuing with POK from approved submissions", "On-the-job application confirmed by an observer", "Gaps and next program"] },
      ],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These are the questions we hear most about merahki learn",
      items: [
        { q: "Do I need to learn a new tool?", a: "No. Our team runs merahki learn. You receive the deliverables from each phase, review them and approve the ones that are yours to decide." },
        { q: "Who writes the content?", a: "Your organization. Your expert provides the material and validates that it is correct. Our team designs, adapts and produces it. Every asset states which part of your material it comes from." },
        { q: "Does AI make decisions about my program?", a: "No. The agents prepare and check each deliverable, and people make the decisions. Without the five approvals from your sponsor, your expert and the issuing organization, the program does not move forward." },
        { q: "Does merahki learn send messages or issue credentials on its own?", a: "No. It prepares the messages to participants, observers and sponsors, and a person sends them. No credential is issued without an approved submission behind it." },
        { q: "Does it work with our LMS?", a: "Yes. The program is set up in your LMS in SCORM or xAPI. If you do not have one, it runs in the merahki.ai LMS, or as sessions and deliverables when it does not use a platform." },
        { q: "What happens to participant data?", a: "The program file does not store personal data. Each participant appears under a pseudonymous ID. The table that links that ID to the person is kept by the delivery coordinator, outside the file." },
        { q: "Which qualification frameworks does it align with?", a: "Colombia's CUOC and MNC, UNESCO's ISCED, the EU's ESCO and EQF, or your organization's own framework. The system proposes each match with its code exactly as it appears in the source, and a person makes the choice." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "Your first program with merahki learn can be ready in about eight weeks",
    texto: "Tell us who you want to train, what material you have and what result you want to move. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design your program." },
      { title: "Proposal in days", desc: "With scope, deliverables and timeline." },
      { title: "No list price", desc: "The price depends on scope and goes in the proposal." },
    ],
  },
};
