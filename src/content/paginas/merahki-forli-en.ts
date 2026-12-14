import type { Pagina } from "./types";

// merahki Forlí (Dec 14, 2026), student tracking up to the credential. Twin of merahki-forli-es.ts:
// same structure, same facts and the same «Per project» labels. No label = it exists today in the merahki.ai LMS.
const PP = "Per project";

export const pagina: Pagina = {
  clave: "merahki-forli",
  lang: "en",
  path: "/merahki-forli",
  altPath: "/es/merahki-forli",
  seo: {
    title: "merahki Forlí: student tracking with a CRM | merahki.ai",
    description: "Tracking service that brings each student's history together in a CRM, flags who needs help and drafts the message a person on your team approves.",
  },
  servicio: { nombre: "merahki Forlí", tipo: "Student tracking", audiencia: "Educational institutions" },
  hero: {
    kicker: "merahki Forlí",
    titulo: "merahki Forlí is the tracking service for educational institutions that want to know who progresses, falls behind and finishes",
    subtitulo: "It brings together each student's history in a CRM, from first question to credential. It flags who needs help and drafts the message that a person on the team approves.",
    puntos: ["Alerts that explain the reason", "A daily list for each tutor", "A person approves each message", "Works with your LMS and your CRM"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/forli-1.webp", alt: "A tutor's daily list with the students who need help and the reason for each alert (screen in Spanish)", pie: "Sample data from a fictional university." },
    demo: "forli",
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "Progress is in the LMS and nobody gets to look at it in time",
      items: [
        { titulo: "The history is scattered", texto: "Questions stay in a chat, the payment in finance and the progress in the LMS. Nobody sees the whole person." },
        { titulo: "Delays are discovered at the end", texto: "When the report shows who did not finish, the course has closed and there is no time left to help." },
        { titulo: "Everyone gets the same reminder", texto: "The person who never logged in and the person who is missing one assignment get the same email." },
      ],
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
      medio: { tipo: "imagen", src: "/paginas/ecosistema/forli-2.webp", alt: "Record of a sample student with her week-by-week path, the reason for the alert and the proposed message (screen in Spanish)", pie: "Sample data from a fictional university." },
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
      texto: "Features marked “per project” are defined with you and written into the proposal. The others already come with the merahki.ai LMS.",
      columnas: 3,
      items: [
        { etiqueta: PP, titulo: "One record per student", texto: "Your team sees the whole person on a single screen.", puntos: ["Questions, purchases and progress", "Messages and credentials"] },
        { etiqueta: PP, titulo: "Alerts that explain the reason", texto: "Each alert says what happened, so you know how to help.", puntos: ["Has not logged in", "Missed an assignment", "Grade dropped"] },
        { etiqueta: PP, titulo: "A daily list for each tutor", texto: "The tutor opens the list and sees whom to call and why, in order of urgency." },
        { etiqueta: PP, titulo: "Messages a person approves", texto: "The message arrives drafted and goes out when someone on your team approves it.", puntos: ["WhatsApp, through Meta's official API", "Email"] },
        { titulo: "Weekly report", texto: "Every week you see who is progressing, who is falling behind and who has finished.", puntos: ["By person and by cohort", "By company and by funder (per project)"] },
        { titulo: "Surveys", texto: "You know how people arrive, whether the program was useful and how satisfied they are.", puntos: ["Entry, usefulness and satisfaction"] },
        { titulo: "Permissions and export", texto: "Each role sees what it needs, and the data goes to Excel when you need it." },
        { etiqueta: PP, titulo: "Next program in the path", texto: "Once certified, the person receives a recommendation for the next program in their path." },
        { etiqueta: PP, titulo: "Connection with your systems", texto: "It works with the LMS and the CRM your institution already has." },
      ],
    },
    {
      t: "pasos",
      kicker: "How a project starts",
      titulo: "The project starts with one cohort and grows in phases",
      items: [
        { titulo: "Meeting and demo", texto: "You go through the demo and tell us how you track your students today." },
        { titulo: "Proposal in phases", texto: "You receive in writing what each phase includes, how long it takes and what it needs from your team." },
        { titulo: "First phase", texto: "We connect one cohort's progress, and your team receives the alerts and the weekly report." },
        { titulo: "Next phases", texto: "The CRM, WhatsApp, the list for each tutor and the other cohorts are added." },
      ],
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
      titulo: "merahki Rembrandt answers the first question and merahki Durero gets the person enrolled",
      productos: ["rembrandt", "durero"],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These questions help you decide whether merahki Forlí fits your institution",
      items: [
        { q: "Does it already work at another institution?", a: "Yes, capabilities like these already work at different institutions. merahki Forlí is the new product that brings them together. You can see the demo with sample data, and each implementation is defined in phases and written into the proposal." },
        { q: "How is it different from tracking in the merahki.ai LMS?", a: "The LMS shows progress and flags who is falling behind. merahki Forlí explains the reason, brings the full history together in a CRM and drafts the message." },
        { q: "Are the messages sent automatically?", a: "No. merahki Forlí drafts the message and a person on the team approves it before it is sent." },
        { q: "Who does the tracking, our team or merahki.ai?", a: "Your team of tutors does it, or merahki.ai as part of running the program. The proposal says who takes care of each thing." },
        { q: "Does it work with our LMS and our CRM?", a: "Yes, as an integration in the project. We review with you what data each system provides, and the connection is written into the proposal." },
        { q: "How is student data protected?", a: "We handle personal data in line with Colombia's Law 1581 of 2012. Each role sees only what it needs." },
        { q: "How much does merahki Forlí cost?", a: "It depends on the number of students, the integrations and who does the tracking. The price goes in the proposal and there is no list price." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step with merahki Forlí is to see the demo in a meeting",
    texto: "Tell us how many students you have, in which LMS and who tracks them today. We will send you a proposal in phases with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You go through the demo with sample data." },
      { title: "Proposal in phases", desc: "With what each one includes and how long it takes." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
