import type { Pagina } from "./types";

// merahki.ai LMS (Dec 6, 2026, version 2 with the copy framework: StoryBrand for the page and plain language for each sentence).
// Replaces the nine feature pages (/flexible-courses, /interactive-video, /live-sessions, /ai-assistant,
// /mobile-app-builder, /website-builder, /analytics-reports, /survey-builder, /integrations).
// Twin of lms-es.ts: same structure, same facts and the same «Per project» labels. The eight feature categories follow
// the Intellum LMS list David shared. Not promised because they are not verified: gamification, SOC 2, BigQuery and
// guaranteed uptime. Framework: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)».
const V = "/home-universidades/video";
const A = 'class="underline underline-offset-2"';
const PP = "Per project";

export const pagina: Pagina = {
  clave: "lms",
  lang: "en",
  path: "/lms",
  altPath: "/es/lms",
  seo: {
    title: "merahki.ai LMS: courses, weekly report and POK credentials | merahki.ai",
    description: "The merahki.ai LMS is the platform where your participants learn and your team sees every week who is progressing. For universities, companies and public agencies, with your brand and verifiable credentials with POK.",
  },
  hero: {
    kicker: "merahki.ai LMS",
    titulo: "Open your online campus under your brand and find out every week who is progressing",
    subtitulo: "The merahki.ai LMS is the platform where your participants learn. It brings together courses, live sessions, per-person tracking and verifiable credentials with POK, and our team runs it with you. For universities, companies and public entities.",
    puntos: ["Weekly report per person", "Sessions on Meet, Zoom and Teams", "Verifiable credentials with POK", "Your brand and your domain"],
    medio: { tipo: "video", src: `${V}/fases-en/fase-3-720.mp4`, poster: `${V}/fases-en/fase-3-poster.webp`, alt: "Course published in the merahki.ai LMS with the expert's video lesson, a drag-and-drop practice and a branching scenario", pie: "Sample data." },
    transicion: { texto: "See what your team gets", href: "#recorrido" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "The platform says “completed,” but nobody knows who is falling behind",
      remate: "Your team learns about the delay when nothing can be done. A platform should tell you in time who needs help.",
      items: [
        { titulo: "You find out too late", texto: "The report arrives after the course has closed, when there is no time left to bring anyone back." },
        { titulo: "Everyone gets the same course", texto: "Someone with ten years in the role takes the same onboarding as someone who started yesterday." },
        { titulo: "The certificate cannot be verified", texto: "It is a PDF anyone can edit. It does not say which competencies it certifies or what evidence backs it." },
      ],
    },
    {
      t: "recorrido",
      id: "recorrido",
      kicker: "What your team gets",
      titulo: "Your team sees each person's progress, credential and competencies",
      pie: "Sample data.",
      items: [
        { fase: "Every week", titulo: "The report shows who is taking part, who is progressing and who is falling behind", texto: "Whoever falls behind gets a reminder and your team knows who to call.", video: { src: "/home-universidades/video/fases-en/fase-4-720.mp4", poster: "/home-universidades/video/fases-en/fase-4-poster.webp", alt: "Phase 4 deliverable: the weekly cohort report, with active and at-risk learners, perceived usefulness and progress, plus the WhatsApp reminder sent to anyone falling behind. Sample data." } },
        { fase: "On passing", titulo: "POK issues a verifiable credential for each pass", texto: "It states which competencies it certifies and anyone can check it with a link.", video: { src: "/home-universidades/video/fases-en/fase-5-720.mp4", poster: "/home-universidades/video/fases-en/fase-5-poster.webp", alt: "Phase 5 deliverable: the verifiable credential issued with POK, which certifies the syllabus learning outcomes and is shared and verified on LinkedIn. Sample data." } },
        { fase: "Over time", titulo: "Credentials add up in each person's competency map", texto: "POK Skills Graphs shows what each one demonstrates today.", video: { src: "/home-universidades/video/fases-en/fase-6-720.mp4", poster: "/home-universidades/video/fases-en/fase-6-poster.webp", alt: "Phase 6 deliverable: each person's skills profile and, when agreed, the 60-day follow-up where their manager confirms the observable behaviors. Sample data." } },
      ],
    },
    {
      t: "pasos",
      kicker: "The plan",
      titulo: "Your campus is ready in about eight weeks, in three steps",
      items: [
        { titulo: "Book a 30-minute meeting", texto: "You tell us who you train and what you need to know each week. Then you get the proposal with scope and timeline." },
        { titulo: "Approve your campus under your brand", texto: "We set up the campus and the courses with the material you provide." },
        { titulo: "Get the report every week", texto: "You know who is progressing, who is falling behind and who finished." },
      ],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "With the merahki.ai LMS, your team sees each week what it cannot see today",
      cabecera: ["Today", "With the merahki.ai LMS"],
      filas: [
        ["You learn who finished once the course has closed", "Every week a report shows who is taking part, who is progressing and who is falling behind"],
        ["Nobody writes to the people who fall behind", "People who fall behind get a reminder, and your team knows whom to call"],
        ["Everyone gets the same course", "An entry assessment assigns each person their courses (per project)"],
      ],
    },
    {
      t: "cifras",
      kicker: "Why merahki.ai",
      titulo: "Organizations that train hundreds of people all want to know who is progressing",
      items: [
        { valor: "13 of 20", etiqueta: "companies that asked us for a proposal want to know who is progressing", fuente: "Proposal requests received by merahki.ai" },
        { valor: "11 of 15", etiqueta: "public agencies that asked us for a proposal ask for the same", fuente: "Proposal requests received by merahki.ai" },
        { valor: "1,000", etiqueta: "participants with personalized tracking in a single course", fuente: "Novo Nordisk obesity course, 2026", href: "/case-studies/novo-nordisk-obesidad-y-hemofilia" },
        { valor: "1,100+", etiqueta: "organizations issue credentials with POK", fuente: "POK", href: "https://pok.tech" },
      ],
    },
    {
      t: "funciones",
      id: "features",
      kicker: "Features",
      titulo: "The merahki.ai LMS covers the whole program, from enrollment to credential",
      texto: "Features marked “per project” are defined with you and written into the proposal.",
      columnas: 4,
      items: [
        { titulo: "Learning management", texto: "Your team manages people, courses and permissions.", puntos: ["Sign-up with email or ID number", "Manual, bulk or automatic enrollment", "Administrator, operator and viewer roles", "Paths with prerequisites and a passing score"] },
        { titulo: "Personalized learning", texto: "Each program has its own entry page and each person their own path.", puntos: ["A registration page for each program", "Campus with your logo, colors and domain", "Path based on an entry assessment (per project)"] },
        { titulo: "Courses produced with AI", texto: "merahki learn produces each course from your organization's material.", puntos: ["AI agents with human review", "Five approvals before moving on", "Design with the merahki model"] },
        { titulo: "Live sessions", texto: "The sessions happen inside the course.", puntos: ["Google Meet, Zoom, Microsoft Teams and Webex", "Access for enrolled people only", "The recording stays in the course"] },
        { titulo: "Interactive video and surveys", texto: "People practice while they watch the video.", puntos: ["Questions, chapters and subtitles", "Video transcripts", "Entry, usefulness and satisfaction surveys"] },
        { titulo: "Tracking and analytics", texto: "You see the progress of each person and each cohort.", puntos: ["Progress, time and video watched", "Weekly report by person and cohort", "Export to Excel or CSV"] },
        { titulo: "Assessment and credentials", texto: "Each pass is certified with evidence.", puntos: ["Assessments with a passing score", "Submissions graded with a rubric", "Verifiable credential with POK"] },
        { titulo: "Community and reminders", texto: "The cohort talks inside the course, and people who fall behind get a reminder.", puntos: ["Comments and a forum in each unit", "Email reminders", "WhatsApp through Meta's official API (per project)"] },
      ],
    },
    {
      t: "funciones",
      id: "agents",
      kicker: "AI agents",
      titulo: "Three AI agents work with human review",
      columnas: 3,
      items: [
        { etiqueta: PP, titulo: "Participant assistant", texto: "It answers only from the course's validated content. When the topic calls for it, it refers the person to the help line your organization defines." },
        { etiqueta: "For the course creator", titulo: "merahki learn", texto: `<a ${A} href="/merahki-learn">merahki learn</a> designs and produces each course from your organization's material. A person approves each step.` },
        { etiqueta: "For tracking", titulo: "Follow-up agent", texto: `It flags who is falling behind and a person on our team decides what to do. merahki Forlí gives each tutor a daily list, with the reason and the message to approve. <a ${A} href="/merahki-forli">See merahki Forlí</a>.` },
      ],
    },
    {
      t: "funciones",
      id: "extensions",
      kicker: "Extensions and integrations",
      titulo: "POK, course sales and integrations extend what the LMS does",
      columnas: 4,
      items: [
        { titulo: "POK Skills Intelligence", texto: `POK issues the credentials and turns them into skills data about your team. <a ${A} href="/certification">See credentials with POK</a>.` },
        { etiqueta: PP, titulo: "Course sales", texto: `If your program is sold, the campus charges per course, per bundle or by subscription. For an online store with your domain and sales to companies, <a ${A} href="/merahki-durero">see merahki Durero</a>.` },
        { etiqueta: PP, titulo: "Integrations", texto: "API and webhooks, Zapier and Make, single sign-on with SAML or OpenID, and SCORM and xAPI packages." },
        { etiqueta: PP, titulo: "Data for your analysis", texto: "You take the LMS data to your CRM, your HR system or your analytics tool." },
      ],
    },
    {
      t: "fila",
      id: "your-lms",
      kicker: "Your LMS",
      titulo: "If your organization already has an LMS, we set up the program there",
      texto: "We set it up in Moodle, Brightspace, Blackboard, SAP SuccessFactors, Q10 or any other LMS, in SCORM or xAPI. POK issues the credentials either way.",
      puntos: [
        "<strong>With your LMS:</strong> the program lives on the platform your team already uses.",
        "<strong>With the merahki.ai LMS:</strong> the campus carries your brand and we run it with you.",
        "<strong>Either way:</strong> design with the merahki model and a weekly report.",
      ],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These are the questions we hear most about the merahki.ai LMS",
      items: [
        { q: "What is an LMS for?", a: "To create, deliver and track training in one place. With the merahki.ai LMS you train students, teams, customers and citizens, and you see who is progressing." },
        { q: "Do we use our own platform or the merahki.ai LMS?", a: "Both options work. If you already have an LMS, we set up the program there in SCORM or xAPI. If you do not, we install it in the merahki.ai LMS with your brand." },
        { q: "How does the merahki.ai LMS use AI?", a: "Through three agents, and a person reviews the work of all three. One produces the courses, one flags who is falling behind and one answers participants if the project includes it." },
        { q: "Is it hard to move from our current LMS?", a: "It depends on how many courses and people you bring. You can import SCORM courses and load people from a file. The migration plan goes in the proposal." },
        { q: "How is participant data protected?", a: "We handle personal data in line with Colombia's Law 1581 of 2012. Each role sees only what it needs, and the viewer reads reports without being able to edit them." },
        { q: "Does the LMS work offline?", a: "Yes, when the project includes it. People install the campus on their phone, save the courses and watch them without internet. Their progress is recorded when the connection comes back." },
        { q: "How much does the merahki.ai LMS cost?", a: "It depends on the scope: how many participants, which features and which integrations. The price goes in the proposal and there is no list price." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "Your program can be running in the merahki.ai LMS in about eight weeks",
    texto: "Tell us who you want to train and what you need to know each week. We will send you a proposal with scope, features, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design your program." },
      { title: "Proposal in days", desc: "With scope, features and timeline." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
