import type { Pagina } from "./types";

// merahki model page in English (Dec 6, 2026, version 2 with the copy framework: StoryBrand for the page and plain language
// for each sentence). Replaces /methodology. Twin of merahki-model-es.ts: same structure and same facts, with the phase
// names of the English home (Planning, Design, Production, Delivery, Credential, Skills map, Results).
// Source: «🚀 merahki.ai/Sistema merahki model (fases, procesos y skills)/01 merahki model v2.md». Framework exception: here
// the plan is the seven phases. Kept: the V (level → phase that plans it and phase that proves it), the table of what counts
// and what does not at each level, the four conditions of a level 4 indicator and the non-affiliation with Kirkpatrick Partners.
const V = "/home-universidades/video";
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "merahki-model",
  lang: "en",
  path: "/merahki-model",
  altPath: "/es/merahki-model",
  seo: {
    title: "merahki model: seven phases and four levels for training you can measure | merahki.ai",
    description: "The merahki model plans every program from the result you want to move and leaves evidence for all four levels of the Kirkpatrick Model: reaction, learning, behavior and results.",
  },
  hero: {
    kicker: "merahki model",
    titulo: "Show what changed on the job after every training program",
    subtitulo: "The merahki model is the seven-phase path we use to plan, produce and measure your program. We agree on the result first. Each phase leaves evidence for one level of the new Kirkpatrick Model, as we adapted it.",
    puntos: ["7 phases", "4 Kirkpatrick levels", "One deliverable per phase", "Verifiable credentials with POK"],
    medio: { tipo: "video", src: `${V}/home-loop-vertical-en-720.mp4`, poster: `${V}/home-loop-vertical-en-poster.webp`, alt: "The seven phases of the merahki model, from planning to the results report", pie: "The merahki model in seven phases." },
    transicion: { texto: "See the seven phases", href: "#fases" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "The program ends and nobody can show what changed at work",
      remate: "You know the program worked, but you have nothing to prove it with. Training that changes how people work should be able to show it.",
      items: [
        { titulo: "The report counts who passed", texto: "At the close you report how many finished and how many passed. That number does not say whether anyone works differently." },
        { titulo: "The indicator comes up at the end", texto: "You are asked for the impact after the course has closed, and there is no earlier measurement to compare against." },
        { titulo: "The survey only says people liked it", texto: "The satisfaction survey comes back positive. Whoever approves the budget asks which indicator moved, and nobody has the answer." },
      ],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "With the merahki model, results are agreed at the start and proven at the end",
      cabecera: ["Today", "With the merahki model"],
      filas: [
        ["Nobody agreed on the indicator before starting", "The indicator and how it is measured are set during planning (if agreed)"],
        ["The course is built from a list of topics", "Design starts from what the person needs to do differently at work"],
        ["You learn who finished once the course has closed", "Every week you know who is participating, who is progressing and who is falling behind"],
        ["The final report counts passes and surveys", "The report shows how the program contributed to your indicator (if agreed)"],
      ],
    },
    {
      t: "pasos",
      id: "plan",
      kicker: "The plan",
      titulo: "Your first program with the merahki model starts in three steps",
      items: [
        { titulo: "Book a 30-minute meeting", texto: "You tell us which result you want to move and who you want to train." },
        { titulo: "Approve the plan and the design", texto: "We agree on the indicator, the competencies and the credential, and your experts validate the design." },
        { titulo: "Get the evidence weekly and at the end", texto: "Each week you see who is progressing, and the final report shows what the program achieved." },
      ],
    },
    {
      t: "recorrido",
      id: "fases",
      kicker: "The seven phases",
      titulo: "Each phase delivers something concrete and leaves the evidence for one level",
      texto: "Phases 1 to 3 happen once per program. Phases 4 to 7 repeat with every cohort.",
      pie: "Sample deliverables for each phase.",
      items: [
        { fase: "Phase 1 · Plans level 4", titulo: "Planning: from the expected result to the plan", texto: "We define with you the goal, the audience, the competencies, the format and the credential. If you want to measure results, we agree here on the indicator and how to measure it.", video: { src: "/home-universidades/video/fases-en/fase-1-720.mp4", poster: "/home-universidades/video/fases-en/fase-1-poster.webp", alt: "Phase 1 deliverable: the learning path plan. It starts from what the client asks for, sets the expected result and the observable behaviors, and lays out the 8-week schedule. Sample data." } },
        { fase: "Phase 2 · Plans levels 3 and 2", titulo: "Design: from behaviors to rubrics", texto: "Your expert and our instructional designer start from observable behaviors. From them come the competency, the learning outcomes, the activities and the rubrics.", video: { src: "/home-universidades/video/fases-en/fase-2-720.mp4", poster: "/home-universidades/video/fases-en/fase-2-poster.webp", alt: "Phase 2 deliverable: the program syllabus. The competency breaks down into know, do and be learning outcomes, and each module comes with its activities and a rubric tied to those outcomes. Sample data." } },
        { fase: "Phase 3 · Plans level 1", titulo: "Production: building and setting up the program", texto: "We produce video, animation and interactive experiences from the material your organization provides. We set up the program in your LMS with its completion rules and usefulness survey.", video: { src: "/home-universidades/video/fases-en/fase-3-720.mp4", poster: "/home-universidades/video/fases-en/fase-3-poster.webp", alt: "Phase 3 deliverable: the course published in the LMS, with the program expert's video lesson, a drag-and-drop practice, a branching scenario and an augmented reality challenge in the office. Sample data." } },
        { fase: "Phase 4 · Proves level 1", titulo: "Delivery: agreed support and a weekly report", texto: "Enrollment, a help desk with agreed response times and a weekly report on who is participating, who is progressing and who is falling behind.", video: { src: "/home-universidades/video/fases-en/fase-4-720.mp4", poster: "/home-universidades/video/fases-en/fase-4-poster.webp", alt: "Phase 4 deliverable: the weekly cohort report, with active and at-risk learners, perceived usefulness and progress, plus the WhatsApp reminder sent to anyone falling behind. Sample data." } },
        { fase: "Phase 5 · Proves level 2", titulo: "Credential: certifies learning with evidence", texto: "Assessors grade each submission against the rubric. POK issues the verifiable credential with Open Badges 3.0 and W3C Verifiable Credentials.", video: { src: "/home-universidades/video/fases-en/fase-5-720.mp4", poster: "/home-universidades/video/fases-en/fase-5-poster.webp", alt: "Phase 5 deliverable: the verifiable credential issued with POK, which certifies the syllabus learning outcomes and is shared and verified on LinkedIn. Sample data." } },
        { fase: "Phase 6 · Proves level 3", titulo: "Skills map: the competencies each person applies", texto: "POK Skills Graphs adds up the credentials. If it is agreed, 30 to 90 days later an observer confirms which behaviors the person applies at work.", video: { src: "/home-universidades/video/fases-en/fase-6-720.mp4", poster: "/home-universidades/video/fases-en/fase-6-poster.webp", alt: "Phase 6 deliverable: each person's skills profile and, when agreed, the 60-day follow-up where their manager confirms the observable behaviors. Sample data." } },
        { fase: "Phase 7 · Proves level 4", titulo: "Results: what the program achieved, what comes next", texto: "If measurement was agreed, the report cross-references your indicator with participants' progress. It shows how the program contributed and proposes the next training.", video: { src: "/home-universidades/video/fases-en/fase-7-720.mp4", poster: "/home-universidades/video/fases-en/fase-7-poster.webp", alt: "Example of the phase 7 report when results measurement is agreed: the indicator against its target, the learning gap before and after, the chain of evidence from level 1 to 4 and the next skills gap. Sample data." } },
      ],
    },
    {
      t: "cifras",
      kicker: "Why merahki.ai",
      titulo: "Most proposal requests we receive ask who is progressing and who has finished",
      items: [
        { valor: "13 of 20", etiqueta: "companies that asked us for a proposal want to know who is progressing", fuente: "Proposal requests received by merahki.ai" },
        { valor: "11 of 15", etiqueta: "public agencies that asked us for a proposal ask for the same", fuente: "Proposal requests received by merahki.ai" },
        { valor: "20,000+", etiqueta: "hours of online training produced since 2018", fuente: "merahki.ai, projects from 2018 to 2026" },
      ],
    },
    {
      t: "fila",
      kicker: "The V",
      titulo: "Each level is planned in one phase and proven in another",
      texto: "The seven phases form a V. The first half plans from level 4 down to 1, and the second half proves each level from 1 back up to 4. That way no level is left without a phase and none is counted twice.",
      puntos: [
        "<strong>Level 4 · Results:</strong> planned in Planning and proven in Results.",
        "<strong>Level 3 · Behavior:</strong> planned in Design and proven in the Skills map.",
        "<strong>Level 2 · Learning:</strong> planned in Design and proven in the Credential.",
        "<strong>Level 1 · Reaction:</strong> planned in Production and proven in Delivery.",
      ],
    },
    {
      t: "tabla",
      kicker: "The four levels",
      titulo: "Each level is proven with different data, so no level is mistaken for another",
      cabecera: ["Level", "What it measures", "What counts as evidence", "What does not count"],
      filas: [
        ["4 · Results", "The indicator the program helps move, such as customer renewal or errors in a task", "A record your organization keeps that would exist even if the cohort had never taken the program", "Grades, pass rates, completion, credentials issued and surveys"],
        ["3 · Behavior", "The behaviors the person applies at work after the program", "Confirmation from an observer other than the participant, within an agreed window", "In-course performance and unsupported self-reports"],
        ["2 · Learning", "What the person knows, what they can do and the attitude they bring to it", "Evidence approved against a rubric and certified with a credential", "Attendance and completion"],
        ["1 · Reaction", "Whether the program is useful to the person, whether they take part and whether they finish", "The usefulness survey and participation data from the LMS", "Opinions about the instructor or the platform unrelated to usefulness"],
      ],
    },
    {
      t: "funciones",
      id: "level-4",
      kicker: "The level 4 indicator",
      titulo: "An indicator counts as level 4 only if it meets four conditions",
      columnas: 4,
      items: [
        { titulo: "It exists without the program", texto: "Your organization already measures it, or can measure it, before and after." },
        { titulo: "The course does not generate it", texto: "Grades, pass rates and issued credentials do not qualify as the indicator." },
        { titulo: "Your organization cares about it", texto: "It has value on its own, with or without the program." },
        { titulo: "It measures what behavior produces", texto: "In customer education, adopting a feature is a signal. The indicator is what that adoption produces, such as account renewal." },
      ],
    },
    {
      t: "fila",
      id: "who-brings-what",
      kicker: "Who brings what",
      titulo: "Your organization brings the knowledge, and merahki.ai brings design, production and measurement",
      texto: `<a ${A} href="/merahki-learn">merahki learn</a> designs and produces each program with AI agents and human review. The program runs in your LMS or in the <a ${A} href="/lms">merahki.ai LMS</a>, with a weekly report either way.`,
      puntos: [
        "<strong>Your organization:</strong> the material, the experts who validate it, the result it wants to move and participant outreach.",
        "<strong>merahki.ai:</strong> competency-based design, production, setup, delivery, credentials with POK and the results report.",
      ],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These are the questions we hear most about the merahki model",
      items: [
        { q: "Do I have to measure all four levels?", a: "No. Levels 1 and 2 are part of every program. Levels 3 and 4 are agreed during planning, and merahki.ai carries them out in full when the program includes them." },
        { q: "Does it work with our LMS?", a: "Yes. The program is set up in your LMS in SCORM or xAPI, or in the merahki.ai LMS if you do not have one." },
        { q: "Is the merahki model a Kirkpatrick certification?", a: "No. It is merahki.ai's own adaptation of the new Kirkpatrick Model and does not imply affiliation with or endorsement by Kirkpatrick Partners." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "Your first program with the merahki model can be ready in about eight weeks",
    texto: "Tell us what result you want to move and who you want to train. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design your program." },
      { title: "Proposal in days", desc: "With scope, deliverables and timeline." },
      { title: "No list price", desc: "The price depends on scope and goes in the proposal." },
    ],
  },
};
