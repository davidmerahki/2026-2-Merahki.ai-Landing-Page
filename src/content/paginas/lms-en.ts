import type { Pagina } from "./types";

// merahki.ai LMS (Dec 6, 2026, version 2 with the copy framework: StoryBrand for the page and plain language for each sentence).
// Replaces the nine feature pages (/flexible-courses, /interactive-video, /live-sessions, /ai-assistant,
// /mobile-app-builder, /website-builder, /analytics-reports, /survey-builder, /integrations).
// Twin of lms-es.ts: same structure, same facts and the same «(per project)» labels. Version 3 (Dec 25, 2026): the page
// shows the LMS in an interactive view with two roles and groups the features by who uses them. Not promised because they are not verified: gamification, SOC 2, BigQuery and
// guaranteed uptime. Framework: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)».
const A = 'class="underline underline-offset-2"';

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
    titulo: "An LMS where each student knows what's next and your team knows who to help",
    subtitulo: "The merahki.ai LMS is the platform where your participants learn. It carries your brand and shows you who is on track, who is at risk and who already has a credential. For universities, companies and public entities.",
    puntos: ["Weekly report per person", "Verifiable credentials with POK", "Your brand and your domain"],
    medio: { tipo: "imagen", src: "/lms/equipo-en.webp", alt: "List of people in a cohort in the merahki.ai LMS, with their progress and status: at risk, on track or certified", pie: "Sample data." },
    transicion: { texto: "Try the LMS here", href: "#demo" },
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
      t: "lms",
      id: "demo",
      kicker: "Try it here",
      titulo: "Go in as a student, then as your team",
      texto: "A bubble suggests where to click. You can also explore it any way you like.",
      pie: "Sample view with fictional people and data.",
    },
    {
      t: "cursos",
      id: "courses",
      kicker: "Sample courses",
      titulo: "Open a course and take all of module 1",
      texto: "There are five courses on different topics. Module 1 of each one has a video, an interactive video, an activity and an exercise.",
      pie: "People and voices created with artificial intelligence. The cases are fictional. Videos have Spanish audio and English subtitles.",
      boton: { texto: "See the courses in the LMS", href: "https://merahki-forli.vercel.app/aula?modo=web&lang=en" },
      items: [
        { area: "Cybersecurity", titulo: "Cybersecurity: spot digital fraud", texto: "Learn to spot a fake email before you touch the button.", duracion: "Module 1, 12 min", imagen: { src: "/lms/cursos/fraude-digital.webp", alt: "Woman looking at a message on her phone" } },
        { area: "Wellbeing", titulo: "Wellbeing: sleep better", texto: "Join Sandra for a night and decide what she does to sleep again.", duracion: "Module 1, 11 min", imagen: { src: "/lms/cursos/dormir-mejor.webp", alt: "Woman awake in bed at night" } },
        { area: "Analytics", titulo: "Strategy and data modeling", texto: "Go from a business question to the tables that answer it.", duracion: "Module 1, 12 min", imagen: { src: "/lms/cursos/estrategia-datos.webp", alt: "Instructor speaking to the camera" } },
        { area: "Service", titulo: "Handling insurance incidents", texto: "Calm a customer who just crashed, locate her and record the case.", duracion: "Module 1, 9 min", imagen: { src: "/lms/cursos/incidentes-seguros.webp", alt: "Crashed car on a street with its driver standing nearby, in a simulation" } },
        { area: "Productivity", titulo: "Excel basics from scratch", texto: "Write your first formulas in a sheet that really works.", duracion: "Module 1, 14 min", imagen: { src: "/lms/cursos/excel-basico.webp", alt: "Instructor speaking to the camera" } },
      ],
    },
    {
      t: "funciones",
      id: "at-risk",
      kicker: "Who is at risk",
      titulo: "With two of these three signals, the person is at risk",
      texto: "Everyone on your team reads “at risk” the same way. The limit for each signal is defined with you for each program.",
      columnas: 3,
      items: [
        { titulo: "Days without coming in", texto: "The person has gone more days without opening the campus than the program allows." },
        { titulo: "Progress below the expected pace", texto: "The person has finished fewer lessons than expected by today." },
        { titulo: "Assessments not submitted", texto: "At least one assessment is past due and has not been submitted." },
      ],
    },
    {
      t: "funciones",
      id: "features",
      kicker: "What it includes",
      titulo: "This is what each side gets",
      texto: "Items marked “per project” are defined with you and written into the proposal.",
      columnas: 3,
      items: [
        { titulo: "People who study", texto: "They find everything they need to finish in one place.", puntos: ["Video with questions, subtitles and transcripts", "Sessions on Google Meet, Zoom, Microsoft Teams or Webex", "A forum and comments in each unit", "Path based on an entry assessment (per project)", "Verifiable credential with POK on passing", "AI assistant and offline use (per project)"] },
        { titulo: "People who manage", texto: "They know how each person is doing without building reports by hand.", puntos: ["Weekly report by person and cohort", "Reminders by email, and by WhatsApp (per project)", "Manual, bulk or automatic enrollment", "Administrator, operator and viewer roles", "Export to Excel or CSV"] },
        { titulo: "Your organization", texto: "It has its own campus, connected to what it already uses.", puntos: ["Your logo, your colors and your domain", `Courses produced with <a ${A} href="/merahki-learn">merahki learn</a>`, "SAML, OpenID, SCORM, xAPI and API (per project)", `Course sales with <a ${A} href="/merahki-durero">merahki Durero</a> (per project)`, `Academic portfolio dashboard with <a ${A} href="/merahki-forli">merahki Forlí</a>`] },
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
