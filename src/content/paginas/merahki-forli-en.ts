import type { Pagina } from "./types";

// merahki Forlí (Dec 14, 2026), student tracking up to the credential. Twin of merahki-forli-es.ts:
// same structure and same facts.

export const pagina: Pagina = {
  clave: "merahki-forli",
  lang: "en",
  path: "/merahki-forli",
  altPath: "/es/merahki-forli",
  seo: {
    title: "merahki Forlí: student tracking with a CRM | merahki.ai",
    description: "Spot every student who falls behind while there is still time. merahki Forlí tells each tutor whom to contact today and why, and drafts the message a person approves.",
  },
  servicio: { nombre: "merahki Forlí", tipo: "Student tracking", audiencia: "Educational institutions" },
  hero: {
    kicker: "merahki Forlí · Student tracking",
    titulo: "Spot every student who falls behind in time and help them finish",
    subtitulo: "merahki Forlí is the tracking service that tells each tutor whom to contact today and why. It drafts the message, and a person on your team approves it.",
    puntos: ["Alerts that explain the reason", "A daily list for each tutor", "A person approves each message", "Works with your LMS and your CRM"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/for-lista-del-dia-v8.webp", alt: "A tutor's daily list with the students who need help and the reason for each alert (screen in Spanish)", pie: "Sample data from a fictional university." },
    demo: "forli",
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "By the time the report shows who did not finish, the course has closed",
      items: [
        { titulo: "Delays are discovered at the end", texto: "Progress is in the LMS and nobody gets to look at it every day. By the time someone checks, there is no time left to help." },
        { titulo: "The history is scattered", texto: "Questions stay in a chat, the payment in finance and the progress in the LMS. Nobody sees the whole person." },
        { titulo: "Each tutor guesses whom to call", texto: "With dozens of students to look after, tutors spread their time without knowing who needs it today. In the end, everyone gets the same reminder." },
        { titulo: "The answer takes days", texto: "Leadership, the company or the funder ask how many people will finish. Putting that answer together takes days of spreadsheets." },
      ],
      remate: "A person who enrolled and started should not drop out just because nobody noticed in time. merahki Forlí alerts your team while there is still time to help.",
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "Each tutor knows whom to call today and why",
      cabecera: ["Today", "With merahki Forlí"],
      filas: [
        ["To get to know a student you have to open several systems", "One record brings together their questions, purchases, progress, messages and credentials"],
        ["The report says who is falling behind", "The alert explains why: they have not logged in, missed an assignment or their grade dropped"],
        ["The tutor writes and sends messages one by one", "The message is already drafted and a person approves it before it is sent"],
        ["The relationship ends when the course ends", "Once certified, the person receives the next program in their path"],
      ],
    },
    {
      t: "fila",
      id: "demo",
      kicker: "The demo",
      titulo: "The demo shows the tutor's daily list and one student's record",
      texto: "In the sample month there are 120 people enrolled: 96 are on track, 17 are behind and 7 have not logged in. The list says whom to contact first and why.",
      puntos: [
        "Valeria has not logged in for eight days and has one assignment pending",
        "The tutor reads the drafted message, adjusts it and approves it",
        "The record keeps her history since the first question",
      ],
      medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/for-ficha-valeria-v8.webp", alt: "Sample record for Valeria Ospina: the reason for the alert, the proposed message and how it reaches her on WhatsApp (screen in Spanish)", pie: "Sample data from a fictional university." },
      invertir: true,
      demo: "forli",
    },
    {
      t: "ruta",
      kicker: "The student's path",
      titulo: "merahki Forlí stays with the person from their first login to their next program",
      activos: [4, 6],
    },
    {
      t: "funciones",
      id: "features",
      kicker: "Features",
      titulo: "merahki Forlí gathers the history, explains the delay and drafts the message",
      texto: "We define with you which ones go into the first version, and the rest are added later. Surveys, role permissions and export to Excel already come with the merahki.ai LMS.",
      columnas: 3,
      items: [
        { titulo: "One record per student", texto: "Your team sees the whole person on a single screen.", puntos: ["Questions, purchases and progress", "Messages and credentials"] },
        { titulo: "Alerts that explain the reason", texto: "Each alert says what happened, so you know how to help.", puntos: ["Has not logged in", "Missed an assignment", "Grade dropped"] },
        { titulo: "A daily list for each tutor", texto: "The tutor opens the list and sees whom to call and why, in order of urgency." },
        { titulo: "Messages a person approves", texto: "The message arrives drafted and goes out when someone on your team approves it.", puntos: ["WhatsApp, through Meta's official API", "Email"] },
        { titulo: "Weekly and institution-wide reports", texto: "Every week you see who is progressing, who is falling behind and who has finished. The institution-wide report goes from sign-up to credential and shows where each person came in and their city.", puntos: ["By person and by cohort", "By company and by funder"] },
        { titulo: "Connection with your systems", texto: "It works with the LMS and the CRM your institution already has." },
      ],
    },
    {
      t: "pasos",
      id: "how-it-works",
      kicker: "How it works",
      titulo: "How merahki Forlí helps a student who is behind finish, in four steps",
      texto: "The demo right below shows these four steps with Valeria, a sample student.",
      items: [
        { nivel: "Step 1", titulo: "The daily list", texto: "Each tutor opens their list and sees whom to contact first and why: no login, a missed assignment or a lower grade." },
        { nivel: "Step 2", titulo: "The record", texto: "A single screen brings together the person's history, from their first question to today." },
        { nivel: "Step 3", titulo: "The message", texto: "The message arrives drafted. The tutor adjusts it, approves it and it goes out by email, or on WhatsApp once your institution turns it on." },
        { nivel: "Step 4", titulo: "The credential", texto: "The person catches up and finishes. They receive their credential, issued with POK, and the next program in their path." },
      ],
    },
    {
      t: "pasos",
      id: "implementation",
      kicker: "Implementation in three months",
      titulo: "merahki Forlí goes into production in the third month, after a pilot test",
      items: [
        { nivel: "Month 1", titulo: "Process review", texto: "We review with your tutors and technology team how you track students today. We agree on the alert rules, and access to the LMS is ready." },
        { nivel: "Month 2", titulo: "First version with a pilot group", texto: "We connect one cohort's progress. Its tutors receive the daily list and approve the messages sent by email, and we adjust what they find." },
        { nivel: "Month 3", titulo: "Production", texto: "Tracking becomes part of daily operations, with the weekly report. Your team is trained and the monthly subscription begins." },
      ],
    },
    {
      t: "nota",
      titulo: "What is added later",
      html: "The connection with your CRM, WhatsApp messages and the POK credential in the student record. Also the recommendation for the next program, the comparison between cohorts and the report for the whole institution. Your institution chooses the order.",
    },
    {
      t: "cifras",
      kicker: "Why it exists",
      titulo: "More than half of the organizations requesting a proposal want to know who is progressing",
      items: [
        { valor: "13 of 20", etiqueta: "companies that asked us for a proposal want to know who is progressing", fuente: "Proposal requests received by merahki.ai" },
        { valor: "11 of 15", etiqueta: "public agencies that asked us for a proposal ask for the same", fuente: "Proposal requests received by merahki.ai" },
        { valor: "20,000+", etiqueta: "hours of training produced by merahki.ai", fuente: "merahki.ai projects, 2018 to 2026" },
      ],
    },
    {
      t: "productos",
      kicker: "The ecosystem",
      titulo: "merahki Tiziano answers the first question and merahki Durero gets the person enrolled",
      productos: ["tiziano", "durero"],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These questions help you decide whether merahki Forlí fits your institution",
      items: [
        { q: "Does it already work at another institution?", a: "merahki Forlí is new, and your institution would be one of the first to use it. The merahki.ai LMS, which is already in use, shows progress and flags who is falling behind. merahki Forlí adds the reason for each alert, the record and the message. You can try the demo with sample data." },
        { q: "How is it different from tracking in the merahki.ai LMS?", a: "The LMS shows progress and flags who is falling behind. merahki Forlí explains the reason, brings the full history together in a CRM and drafts the message." },
        { q: "Are the messages sent automatically?", a: "No. merahki Forlí drafts the message and a person on the team approves it before it is sent." },
        { q: "Who does the tracking, our team or merahki.ai?", a: "Your team of tutors does it, or merahki.ai as part of running the program. The proposal says who takes care of each thing." },
        { q: "Does it work with our LMS and our CRM?", a: "Yes, with those that allow the connection. In the first month we review with your technology team what data each system provides. The CRM connection is added after the LMS." },
        { q: "How is student data protected?", a: "We handle personal data in line with Colombia's Law 1581 of 2012. Each role sees only what it needs." },
        { q: "How long does the implementation take?", a: "Three months from the start date agreed in the proposal. In the first one we review your processes, and in the second a pilot group tests the first version. In the third it becomes part of daily operations." },
        { q: "How much does merahki Forlí cost?", a: "It is a monthly subscription that starts in the third month, with tracking in production. That price and the implementation price go in the proposal, and they depend on the number of students, the integrations and who does the tracking." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step with merahki Forlí is to see the demo in a meeting",
    texto: "Tell us how many students you have, in which LMS and who tracks them today. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You go through the demo with sample data." },
      { title: "Implementation in three months", desc: "Processes, pilot group and production." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
