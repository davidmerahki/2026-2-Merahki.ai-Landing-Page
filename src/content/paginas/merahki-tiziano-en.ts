import type { Pagina } from "./types";

// merahki Tiziano (Dec 14, 2026), the agent for people interested in the academic offering. Twin of merahki-tiziano-es.ts:
// same structure and same facts. The title states the result and the subtitle says what it is (David, Dec 24, 2026).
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
    description: "AI agent that answers everyone interested in your programs on WhatsApp and on your website, recommends one and takes them to enrollment, at any hour.",
  },
  servicio: { nombre: "merahki Tiziano", tipo: "AI agent for admissions", audiencia: "Educational institutions" },
  hero: {
    kicker: "merahki Tiziano",
    titulo: "Answer and sell to everyone interested in your programs, 24 hours a day, 7 days a week",
    subtitulo: "merahki Tiziano is an AI agent that answers on WhatsApp and on your website using your official information. It recommends a program, sends the enrollment link and hands each contact to admissions.",
    puntos: ["Answers at any hour", "Uses only published information", "Spanish and English", "A person reviews and takes over"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/tiz-recomendacion-v11.webp", alt: "Conversation in which merahki Tiziano recommends starting with Excel before Power BI with the official catalog information (screen in Spanish)", pie: "Sample data from a fictional university." },
    demo: "tiziano",
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "People who ask about a program and get no answer end up asking another institution",
      items: [
        { titulo: "Questions arrive when the office is closed", texto: "Someone writes on Sunday night. By the time they get an answer on Monday, they have already asked another institution." },
        { titulo: "The same questions keep coming back", texto: "Price, schedule, requirements and dates. Answering them every day takes away the time your team needs for people who are ready to enroll." },
        { titulo: "Nobody knows what people ask for", texto: "Conversations stay in separate chats and emails, with no record of the programs people request most." },
      ],
      remate: "Your team ends the day with unanswered messages. Nobody who wants to study should be left waiting for an answer.",
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "With merahki Tiziano everyone gets an answer and your team gets contacts ready to call",
      cabecera: ["Today", "With merahki Tiziano"],
      filas: [
        ["People who write at night wait until the next day", "They get an answer right away, at any hour"],
        ["Each advisor answers from memory or with what they have time to find", "The answer comes from the catalog and the academic rules, and you can see which document the agent checked"],
        ["People choose a program without help", "They get a recommendation based on what they know, their goal, their time and their budget"],
        ["The contact stays in a chat", "It reaches the CRM with the program of interest and a summary of the conversation"],
        ["Nobody knows which programs people ask for", "The dashboard shows unanswered questions and the most requested programs"],
      ],
    },
    {
      t: "fila",
      id: "demo",
      kicker: "How it works",
      titulo: "A conversation with merahki Tiziano ends in an enrollment or in a contact for admissions",
      texto: "Valeria knows basic Excel, wants to learn Power BI and has five hours a week. The agent recommends which course to start with and explains why.",
      puntos: [
        "It asks for data consent before saving the contact",
        "When it does not know something, it says so and calls a person",
        "Admissions sees the questions that were left unanswered",
      ],
      medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/tiz-panel-v11.webp", alt: "Admissions figures: the month's conversations, contacts with consent, enrollment links and the programs people ask for (screen in Spanish)", pie: "Sample data from a fictional university." },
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
      titulo: "merahki Tiziano answers, recommends, sells and hands each contact to your team",
      texto: "We define with you which ones go into the first version. The others are added later.",
      columnas: 4,
      items: [
        { titulo: "Answers where people write", texto: "The conversation starts in the channel they already use, at any hour.", puntos: ["WhatsApp, through Meta's official API", "Website and email", "Voice notes", "Spanish and English"] },
        { titulo: "Answers with your official information", texto: "The agent answers only with what your institution provides.", puntos: ["Catalog, prices, dates and academic rules", "The document it checked for each answer", "You define the tone and the topics it does not touch", "Data consent before saving (Colombia's Law 1581 of 2012)"] },
        { titulo: "Recommends and leads to enrollment", texto: `It asks before recommending and connects with the <a ${A} href="/merahki-durero">merahki Durero</a> online store.`, puntos: ["Based on what they know, their goal, their time and their budget", "Program comparison and micro-credential path", "Enrollment and payment link", "Message to people who did not finish, with their permission", "Seats for companies and family compensation funds"] },
        { titulo: "Hands each contact to your team", texto: "The advisor starts with the full context.", puntos: ["Contact in the CRM with program of interest and lead temperature", "Call booked with an advisor", "Handoff to a person, with the summary", "Dashboard with unanswered questions and requested programs"] },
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
      kicker: "The plan",
      titulo: "In three steps merahki Tiziano is answering the people interested in your programs",
      items: [
        { nivel: "Today", titulo: "Book a 30-minute meeting", texto: "You walk through the demo and tell us how questions are answered today. Then you receive a proposal with scope, timeline and payment terms." },
        { nivel: "Months 1 and 2", titulo: "A pilot group tests the agent", texto: "In the first month we review your processes and gather the catalog, prices, dates and academic rules. In the second, a group at your institution tests the agent in one channel." },
        { nivel: "Month 3", titulo: "The agent opens to the public", texto: "Your team learns to manage the dashboard and receives each contact with its summary. The monthly subscription begins that month." },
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
      titulo: "merahki Durero enrolls those who decide and merahki Forlí shows how each program is doing",
      productos: ["durero", "forli"],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These questions help you decide whether merahki Tiziano fits your institution",
      items: [
        { q: "Does it already work at another institution?", a: "Yes, capabilities like these already work at different institutions. merahki Tiziano is new, and you would be one of the first institutions to use it. You can see the demo with sample data." },
        { q: "Where does the agent get its answers?", a: "From the catalog, prices, dates and academic rules your institution provides. When the fact is not there, it says so and hands the conversation to a person." },
        { q: "Does it replace admissions advisors?", a: "No. It answers the questions that repeat, sends the enrollment link and gives the advisor the contacts who ask to talk to a person. The advisor calls and guides them." },
        { q: "Is it the same assistant as in the merahki.ai LMS?", a: "No. merahki Tiziano serves people who have not enrolled yet. The LMS assistant answers participants with the course content." },
        { q: "What happens with the data of people who write?", a: "The agent asks for consent before saving the contact, in line with Colombia's Law 1581 of 2012. Your institution defines what data is saved and who sees it." },
        { q: "Does it connect with our CRM?", a: "Yes, with HubSpot or another CRM that allows the connection. In the first month we review it with your technology team." },
        { q: "How long does the implementation take?", a: "Three months from the start date agreed in the proposal. In the first one we review your processes, and in the second a pilot group tests the first version. In the third the agent opens to the public." },
        { q: "What does the subscription include?", a: "It includes 3,000 conversations a month. During implementation, 150 programs from your catalog are loaded. The rest is defined in the proposal." },
        { q: "How much does merahki Tiziano cost?", a: "It is a monthly subscription that starts in the third month, with the agent in production. That price and the implementation price go in the proposal, and they depend on the channels, the integrations and the number of programs." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step is to see the demo in a 30-minute meeting",
    texto: "Tell us where interested people write to you and how you answer them today. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You go through the demo with sample data." },
      { title: "Implementation in three months", desc: "Processes, pilot group and production." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
