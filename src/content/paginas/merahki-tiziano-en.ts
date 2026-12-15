import type { Pagina } from "./types";

// merahki Tiziano (Dec 14, 2026), the agent for people interested in the academic offering. Twin of merahki-tiziano-es.ts:
// same structure and same facts.
// No client names, numbers or results: the page never says another institution already uses the product. It does say that
// capabilities like these already work at different institutions (David's answer, 14-Dec-2026).
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "merahki-tiziano",
  lang: "en",
  path: "/merahki-tiziano",
  altPath: "/es/merahki-tiziano",
  seo: {
    title: "merahki Tiziano: AI agent for admissions | merahki.ai",
    description: "AI agent that answers everyone interested in your academic offering on WhatsApp and on your website, using your institution's official information.",
  },
  servicio: { nombre: "merahki Tiziano", tipo: "AI agent for admissions", audiencia: "Educational institutions" },
  hero: {
    kicker: "merahki Tiziano",
    titulo: "merahki Tiziano is the AI agent for educational institutions that want to answer everyone interested in their academic offering",
    subtitulo: "It answers on WhatsApp and on your website with each program's official information and recommends the one that fits. Your admissions team receives the contact with a summary of the conversation.",
    puntos: ["Answers at any hour", "Uses only published information", "Spanish and English", "A person reviews and takes over"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/tiz-recomendacion-v8.webp", alt: "Conversation in which merahki Tiziano recommends starting with Excel before Power BI with the official catalog information (screen in Spanish)", pie: "Sample data from a fictional university." },
    demo: "tiziano",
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
      cabecera: ["Today", "With merahki Tiziano"],
      filas: [
        ["People who write at night wait until the next day", "They get an answer right away, at any hour"],
        ["Each advisor answers from memory or with what they have time to find", "The answer comes from the catalog and the academic rules, and you can see which document the agent checked"],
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
      medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/tiz-panel-v8.webp", alt: "Admissions dashboard with the month's conversations, the unanswered questions and the programs people ask for (screen in Spanish)", pie: "Sample data from a fictional university." },
      invertir: true,
      demo: "tiziano",
    },
    {
      t: "ruta",
      kicker: "The student's path",
      titulo: "merahki Tiziano answers the first question and returns when the person looks for another program",
      activos: [1, 6],
    },
    {
      t: "funciones",
      id: "features",
      kicker: "Features",
      titulo: "merahki Tiziano answers, recommends and hands the contact to your team",
      texto: "We define with you which ones go into the first version. The others are added later.",
      columnas: 4,
      items: [
        { titulo: "Answers with your official information", texto: "The agent answers only with what your institution provides.", puntos: ["Catalog, prices, dates and academic rules", "The document it checked for each answer"] },
        { titulo: "Answers where people write", texto: "The conversation starts in the channel they already use.", puntos: ["WhatsApp, through Meta's official API", "Website and email", "Voice notes", "Spanish and English"] },
        { titulo: "Recommends a program", texto: "It asks before recommending and explains the reason.", puntos: ["Based on what they know, their goal, their time and their budget", "Comparison between programs", "Micro-credential path"] },
        { titulo: "Hands the contact to your team", texto: "The advisor starts with the full context.", puntos: ["Contact in the CRM with program of interest and lead temperature", "Call booked with an advisor", "Handoff to a person, with the summary"] },
        { titulo: "Leads to enrollment", texto: `The agent connects with the <a ${A} href="/merahki-durero">merahki Durero</a> learning portal.`, puntos: ["Enrollment and payment link", "Message to people who did not finish, with their permission"] },
        { titulo: "Serves companies and groups", texto: "It receives those who ask for seats for a group.", puntos: ["Companies and family compensation funds", "Complete request for your partnerships team"] },
        { titulo: "Shows what people ask for", texto: "Admissions sees in a dashboard what happens in the conversations.", puntos: ["Conversations and contacts", "Unanswered questions", "Programs people request and you do not offer yet"] },
        { titulo: "Follows your institution's rules", texto: "You decide how the agent speaks and who reviews it.", puntos: ["Tone and topics it does not touch", "Data consent before saving (Colombia's Law 1581 of 2012)"] },
      ],
    },
    {
      t: "nota",
      titulo: "What merahki Tiziano does not do",
      html: "The agent does not promise seats, scholarships or discounts your institution has not published. It does not give legal or visa advice either. In those cases it says so and hands the conversation to a person on your team.",
    },
    {
      t: "pasos",
      id: "implementation",
      kicker: "Implementation in three months",
      titulo: "merahki Tiziano goes into production in the third month, after a pilot test",
      items: [
        { nivel: "Month 1", titulo: "Process review", texto: "We review with your admissions team how questions arrive and how they are answered today. We gather the catalog, prices, dates and academic rules." },
        { nivel: "Month 2", titulo: "First version with a pilot group", texto: "The agent answers in one channel, with the information of the programs you choose. A group at your institution tests it and we adjust what they find." },
        { nivel: "Month 3", titulo: "Production", texto: "The agent opens to the public. Your team is trained to manage the dashboard and the monthly subscription begins." },
      ],
    },
    {
      t: "nota",
      titulo: "What is added later",
      html: "The other channels, the connection with your CRM, the advisors' calendar and voice notes. Also answers in English, reminders, paths and requests from companies. Your institution chooses the order.",
    },
    {
      t: "cifras",
      kicker: "Who builds it",
      titulo: "The team behind merahki Tiziano has designed and run training since 2018",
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
      titulo: "These questions help you decide whether merahki Tiziano fits your institution",
      items: [
        { q: "Does it already work at another institution?", a: "Yes, capabilities like these already work at different institutions. merahki Tiziano is new, and you would be one of the first institutions to use it. You can see the demo with sample data." },
        { q: "Where does the agent get its answers?", a: "From the catalog, prices, dates and academic rules your institution provides. When the fact is not there, it says so and hands the conversation to a person." },
        { q: "Does it replace admissions advisors?", a: "No. It answers the questions that repeat and gives the advisor the contact with the summary. The advisor calls, guides the person and closes the enrollment." },
        { q: "Is it the same assistant as in the merahki.ai LMS?", a: "No. merahki Tiziano serves people who have not enrolled yet. The LMS assistant answers participants with the course content." },
        { q: "What happens with the data of people who write?", a: "The agent asks for consent before saving the contact, in line with Colombia's Law 1581 of 2012. Your institution defines what data is saved and who sees it." },
        { q: "Does it connect with our CRM?", a: "Yes, with HubSpot or another CRM that allows the connection. In the first month we review it with your technology team." },
        { q: "How long does the implementation take?", a: "Three months from the start date agreed in the proposal. In the first one we review your processes, and in the second a pilot group tests the first version. In the third the agent opens to the public." },
        { q: "How much does merahki Tiziano cost?", a: "It is a monthly subscription that starts in the third month, with the agent in production. That price and the implementation price go in the proposal, and they depend on the channels, the integrations and the number of programs." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step with merahki Tiziano is to see the demo in a meeting",
    texto: "Tell us where interested people write to you and how you answer them today. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You go through the demo with sample data." },
      { title: "Implementation in three months", desc: "Processes, pilot group and production." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
