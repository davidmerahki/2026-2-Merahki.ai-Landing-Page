import type { Pagina } from "./types";

// merahki Forlí. Since Dec 25, 2026 it is the academic portfolio dashboard for continuing education directors.
// Twin of merahki-forli-es.ts: same structure and same facts. Demo figures are sample data, never results.

export const pagina: Pagina = {
  clave: "merahki-forli",
  lang: "en",
  path: "/merahki-forli",
  altPath: "/es/merahki-forli",
  seo: {
    title: "merahki Forlí: academic portfolio dashboard | merahki.ai",
    description: "Decide which programs to grow, adjust or close. merahki Forlí brings together revenue, margin, demand and progress, and drills down to the student at risk.",
  },
  servicio: { nombre: "merahki Forlí", tipo: "Academic portfolio dashboard", audiencia: "Educational institutions" },
  hero: {
    kicker: "merahki Forlí · Academic portfolio dashboard",
    titulo: "Decide which programs to grow, which to adjust and which to close",
    subtitulo: "merahki Forlí is the academic portfolio dashboard for continuing education directors. It goes from the institution to the portfolio, the course, the cohort and the student at risk.",
    puntos: ["Each indicator says which decision it supports", "From the institution to the student", "Dropout risk with a written rule", "Map of students by country and city"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/for-tab-institucion.webp", alt: "Sample dashboard for a continuing education director: six indicators for the institution and the issues that need a decision (screen in Spanish)", pie: "Sample data from a fictional university." },
    demo: "forli",
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "The data about your programs sits in several systems, so decisions are made by feel",
      items: [
        { titulo: "Nobody knows which program leaves a margin", texto: "Revenue is in the treasury, enrollments in the online store and progress in the LMS. Putting them together takes days of spreadsheets." },
        { titulo: "Cohorts open without covering their costs", texto: "The break-even point is calculated once, when the program is designed. After that, nobody compares it with today's enrollments." },
        { titulo: "Everyone reads “at risk” their own way", texto: "Without a written rule, the list of students who are struggling changes depending on who builds it." },
        { titulo: "The report arrives when the course is over", texto: "By the time the director sees who did not finish, there is no time left to call that person." },
      ],
      remate: "A continuing education director should decide with today's data. merahki Forlí puts each indicator next to the decision it supports.",
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "The director decides with today's data, from the institution to the student",
      cabecera: ["Today", "With merahki Forlí"],
      filas: [
        ["Revenue, enrollments and progress sit in different systems", "One dashboard brings them together and goes from the institution to the student"],
        ["The report carries dozens of figures", "An indicator is included only if it changes a decision, and it says which one"],
        ["Each person reads “at risk” their own way", "The rule is written down: two of three signals flag the student"],
        ["You know how many people finished", "You see who finished and still has no POK credential"],
      ],
    },
    {
      t: "fila",
      id: "demo",
      kicker: "The demo",
      titulo: "The demo walks through a sample university's dashboard, from the institution to one student",
      texto: "The example has 17 open programs and 1,500 active students. The dashboard shows which programs have demand and margin, and which cohorts do not cover their costs.",
      puntos: [
        "Each circle in the matrix is a program, with its demand, margin and revenue",
        "The current cohort is compared with the four before it",
        "Valeria shows as at risk: 7 days without logging in and an overdue assessment",
      ],
      medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/for-tab-portafolio.webp", alt: "Sample portfolio matrix: each circle is a program, placed by enrollments and contribution margin (screen in Spanish)", pie: "Sample data from a fictional university." },
      invertir: true,
      demo: "forli",
    },
    {
      t: "ruta",
      kicker: "The student's path",
      titulo: "merahki Forlí brings together the data from the whole path and flags a person at risk",
      activos: [4],
    },
    {
      t: "funciones",
      id: "features",
      kicker: "Features",
      titulo: "merahki Forlí arranges the indicators in six views, from the institution to the student",
      texto: "We define with you which ones go into the first version, based on the data your institution already has. The rest are added later.",
      columnas: 3,
      items: [
        { titulo: "Institution", texto: "How much continuing education weighs in revenue and how it is doing against the year's target.", puntos: ["Open enrollment versus corporate", "Concentration in a few clients"] },
        { titulo: "Portfolio", texto: "A matrix places each program by demand, margin and revenue, to decide which one grows and which is redesigned.", puntos: ["Contribution margin per program", "Skills you teach versus skills the market asks for"] },
        { titulo: "Sales and cash", texto: "The funnel from lead to enrolled to paid, by program and by channel, next to collections and receivables.", puntos: ["Enrollments versus break-even", "Cost per enrollment"] },
        { titulo: "Course and cohort", texto: "One row per cohort shows whether the course improves or declines.", puntos: ["Enrollments and completion", "POK credentials, NPS and margin"] },
        { titulo: "Student at risk", texto: "The current cohort lists each person with their progress and status: on track, at risk or certified. merahki Forlí suggests the message and a person approves it." },
        { titulo: "Map", texto: "Active students by country and, on click, by city, with the courses being taken there." },
      ],
    },
    {
      t: "pasos",
      id: "how-it-works",
      kicker: "How it works",
      titulo: "You navigate merahki Forlí from the general to the particular, in four steps",
      texto: "The demo right below walks through these steps with a sample university.",
      items: [
        { nivel: "Step 1", titulo: "The institution", texto: "The director sees how continuing education is doing against its target and which issues need a decision." },
        { nivel: "Step 2", titulo: "The portfolio", texto: "A matrix shows which programs have demand and margin. One click opens the program." },
        { nivel: "Step 3", titulo: "The course and its cohort", texto: "The current cohort appears next to the previous ones, and the student list says who is at risk." },
        { nivel: "Step 4", titulo: "The student", texto: "Their page shows the three risk signals and the suggested message, which a person on your team approves." },
      ],
    },
    {
      t: "pasos",
      id: "implementation",
      kicker: "Implementation in three months",
      titulo: "merahki Forlí goes into production in the third month, after a pilot",
      items: [
        { nivel: "Month 1", titulo: "Process review", texto: "We review with the director which decisions they make and with what data. We agree on the indicators, the risk rule and access to each system." },
        { nivel: "Month 2", titulo: "First version with a group of programs", texto: "We connect the data for a few programs. The director uses the dashboard in meetings and we adjust what they find." },
        { nivel: "Month 3", titulo: "Production", texto: "The dashboard covers the whole portfolio. Your team is trained and the monthly subscription begins." },
      ],
    },
    {
      t: "nota",
      titulo: "What is added later",
      html: "Indicators that depend on outside sources, such as the skills the market asks for and graduates' job mobility. Also WhatsApp messages to students at risk and the connection to your CRM. Your institution chooses the order.",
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
        { q: "Is it already running at another institution?", a: "merahki Forlí is new and your institution would be among the first to use it. You can try the demo with sample data." },
        { q: "Where does the data come from?", a: "From the LMS, from the system where people enroll and pay, and from POK for credentials. In the first month we review with your technology team what data each system provides. An indicator without a source is left for later." },
        { q: "How is a student at risk defined?", a: "With a written rule, the same for everyone. The demo uses three signals: 7 or more days without logging in, 15 or more points below the expected pace, or an overdue assessment. Two of the three flag the student. The thresholds are agreed with your institution." },
        { q: "Do messages to students go out on their own?", a: "No. merahki Forlí suggests the message and a person on the team approves it before it is sent." },
        { q: "How is it different from the LMS reports?", a: "The LMS shows progress in each course. merahki Forlí crosses it with revenue, margin, enrollments and credentials, and arranges it by the decision it supports." },
        { q: "How is student data protected?", a: "We handle personal data in line with Colombia's Law 1581 of 2012." },
        { q: "How long does the implementation take?", a: "Three months from the start date agreed in the proposal. In the first one we review your processes, and in the second the director tests the first version with a few programs. In the third the dashboard covers the whole portfolio." },
        { q: "How much does merahki Forlí cost?", a: "It is a monthly subscription that begins in the third month, with the dashboard in production. That amount and the implementation fee go in the proposal, and depend on the number of programs and students and on the integrations." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step with merahki Forlí is seeing the demo in a meeting",
    texto: "You tell us how many programs and students you have and which systems hold their data. We send you a proposal with scope, schedule and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You go through the demo with sample data." },
      { title: "Implementation in three months", desc: "Processes, pilot group and production." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
