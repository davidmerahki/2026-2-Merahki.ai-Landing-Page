import type { Pagina } from "./types";

// merahki Rembrandt (Dec 14, 2026), the agent for people interested in the academic offering. Twin of merahki-rembrandt-es.ts:
// same structure, same facts and the same «Per project» labels.
// No client names, numbers or results: the page never says another institution already uses the product. It does say that
// capabilities like these already work at different institutions (David's answer, 14-Dec-2026).
const A = 'class="underline underline-offset-2"';
const PP = "Per project";

export const pagina: Pagina = {
  clave: "merahki-rembrandt",
  lang: "en",
  path: "/merahki-rembrandt",
  altPath: "/es/merahki-rembrandt",
  seo: {
    title: "merahki Rembrandt: AI agent for admissions | merahki.ai",
    description: "AI agent that answers everyone interested in your academic offering on WhatsApp and on your website, using your institution's official information.",
  },
  servicio: { nombre: "merahki Rembrandt", tipo: "AI agent for admissions", audiencia: "Educational institutions" },
  hero: {
    kicker: "merahki Rembrandt",
    titulo: "merahki Rembrandt is the AI agent for educational institutions that want to answer everyone interested in their academic offering",
    subtitulo: "It answers on WhatsApp and on your website with each program's official information and recommends the one that fits. Your admissions team receives the contact with a summary of the conversation.",
    puntos: ["Answers at any hour", "Shows where each fact comes from", "Spanish and English", "A person reviews and takes over"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/rembrandt-1.webp", alt: "Conversation in which merahki Rembrandt recommends starting with Excel before Power BI and shows where each fact comes from (screen in Spanish)", pie: "Sample data from a fictional university." },
    demo: "rembrandt",
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "Questions arrive at all hours and your team answers them when it can",
      items: [
        { titulo: "The answer arrives the next day", texto: "Someone writes on Sunday night. By the time they get an answer on Monday, they have already asked another institution." },
        { titulo: "The same questions keep coming back", texto: "Price, schedule, requirements and dates. Answering them every day takes away the time your team needs to advise people." },
        { titulo: "Nobody knows what people ask for", texto: "Conversations stay in separate chats and emails, with no record of the programs people request most." },
      ],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "Each person gets an answer right away and admissions gets the contact",
      cabecera: ["Today", "With merahki Rembrandt"],
      filas: [
        ["People who write at night wait until the next day", "They get an answer right away, at any hour"],
        ["Each advisor answers from memory or with what they have time to find", "The answer comes from the catalog and the academic rules, and shows its source"],
        ["People choose a program without help", "They get a recommendation based on what they know, their goal, their time and their budget"],
        ["The contact stays in a chat", "It reaches the CRM with the program of interest and a summary of the conversation"],
      ],
    },
    {
      t: "fila",
      id: "demo",
      kicker: "The demo",
      titulo: "The demo shows a full conversation, from the first question to the enrollment link",
      texto: "Valeria knows basic Excel, wants to learn Power BI and has five hours a week. The agent recommends which course to start with and explains why.",
      puntos: [
        "It asks for data consent before saving the contact",
        "When it does not know something, it says so and calls a person",
        "Admissions sees the questions that were left unanswered",
      ],
      medio: { tipo: "imagen", src: "/paginas/ecosistema/rembrandt-2.webp", alt: "Admissions dashboard with the month's conversations, the unanswered questions and the programs people ask for (screen in Spanish)", pie: "Sample data from a fictional university." },
      invertir: true,
      demo: "rembrandt",
    },
    {
      t: "ruta",
      kicker: "The student's path",
      titulo: "merahki Rembrandt answers the first question and returns when the person looks for another program",
      activos: [1, 6],
    },
    {
      t: "funciones",
      id: "features",
      kicker: "Features",
      titulo: "merahki Rembrandt answers, recommends and hands the contact to your team",
      texto: "Features marked “per project” are defined with you and written into the proposal.",
      columnas: 4,
      items: [
        { etiqueta: PP, titulo: "Answers with your official information", texto: "The agent answers only with what your institution provides.", puntos: ["Catalog, prices, dates and academic rules", "The source of each fact in view"] },
        { etiqueta: PP, titulo: "Answers where people write", texto: "The conversation starts in the channel they already use.", puntos: ["WhatsApp, through Meta's official API", "Website and email", "Voice notes", "Spanish and English"] },
        { etiqueta: PP, titulo: "Recommends a program", texto: "It asks before recommending and explains the reason.", puntos: ["Based on what they know, their goal, their time and their budget", "Comparison between programs", "Micro-credential path"] },
        { etiqueta: PP, titulo: "Hands the contact to your team", texto: "The advisor starts with the full context.", puntos: ["Contact in the CRM with program of interest and lead temperature", "Call booked with an advisor", "Handoff to a person, with the summary"] },
        { etiqueta: PP, titulo: "Leads to enrollment", texto: `The agent connects with the <a ${A} href="/merahki-durero">merahki Durero</a> store.`, puntos: ["Enrollment and payment link", "Message to people who did not finish, with their permission"] },
        { etiqueta: PP, titulo: "Serves companies and groups", texto: "It receives those who ask for seats for a group.", puntos: ["Companies and family compensation funds", "Complete request for your partnerships team"] },
        { etiqueta: PP, titulo: "Shows what people ask for", texto: "Admissions sees in a dashboard what happens in the conversations.", puntos: ["Conversations and contacts", "Unanswered questions", "Programs people request and you do not offer yet"] },
        { etiqueta: PP, titulo: "Follows your institution's rules", texto: "You decide how the agent speaks and who reviews it.", puntos: ["Tone and topics it does not touch", "Data consent before saving (Colombia's Law 1581 of 2012)"] },
      ],
    },
    {
      t: "nota",
      titulo: "What merahki Rembrandt does not do",
      html: "The agent does not promise seats, scholarships or discounts your institution has not published. It does not give legal or visa advice either. In those cases it says so and hands the conversation to a person on your team.",
    },
    {
      t: "pasos",
      kicker: "How a project starts",
      titulo: "The project starts in one channel, with the programs you choose, and grows in phases",
      items: [
        { titulo: "Meeting and demo", texto: "You go through the demo and tell us how you answer interested people today." },
        { titulo: "Proposal in phases", texto: "You receive in writing what each phase includes, how long it takes and what it needs from your team." },
        { titulo: "First phase", texto: "The agent answers in one channel with the information of the programs you choose. Your team tests it before it opens to the public." },
        { titulo: "Next phases", texto: "Other channels, the CRM, the calendar and the enrollment link are added in the order you define." },
      ],
    },
    {
      t: "cifras",
      kicker: "Who builds it",
      titulo: "The team behind merahki Rembrandt has designed and run training since 2018",
      items: [
        { valor: "20,000+", etiqueta: "hours of training produced by merahki.ai", fuente: "merahki.ai projects, 2018 to 2026" },
        { valor: "38", etiqueta: "organizations in 8 countries have worked with merahki.ai", fuente: "merahki.ai case studies", href: "/case-studies" },
        { valor: "1,100+", etiqueta: "organizations issue their credentials with POK", fuente: "POK", href: "https://pok.tech" },
      ],
    },
    {
      t: "productos",
      kicker: "The ecosystem",
      titulo: "merahki Durero enrolls those who decide and merahki Forlí stays with them until they finish",
      productos: ["durero", "forli"],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These questions help you decide whether merahki Rembrandt fits your institution",
      items: [
        { q: "Does it already work at another institution?", a: "Yes, capabilities like these already work at different institutions. merahki Rembrandt is the new product that brings them together. You can see the demo with sample data, and each implementation is defined in phases and written into the proposal." },
        { q: "Where does the agent get its answers?", a: "From the catalog, prices, dates and academic rules your institution provides. When the fact is not there, it says so and hands the conversation to a person." },
        { q: "Does it replace admissions advisors?", a: "No. It answers the questions that repeat and gives the advisor the contact with the summary. The advisor calls, guides the person and closes the enrollment." },
        { q: "Is it the same assistant as in the merahki.ai LMS?", a: "No. merahki Rembrandt serves people who have not enrolled yet. The LMS assistant answers participants with the course content." },
        { q: "What happens with the data of people who write?", a: "The agent asks for consent before saving the contact, in line with Colombia's Law 1581 of 2012. Your institution defines what data is saved and who sees it." },
        { q: "Does it connect with our CRM?", a: "Yes, as part of the project. It can be HubSpot or another CRM. We review the integration with you and it is written into the proposal." },
        { q: "How much does merahki Rembrandt cost?", a: "It depends on the channels, the integrations and the number of programs. The price goes in the proposal and there is no list price." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step with merahki Rembrandt is to see the demo in a meeting",
    texto: "Tell us where interested people write to you and how you answer them today. We will send you a proposal in phases with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You go through the demo with sample data." },
      { title: "Proposal in phases", desc: "With what each one includes and how long it takes." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
