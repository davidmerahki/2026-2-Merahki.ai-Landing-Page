import type { Pagina } from "./types";

// Partner Education (Dec 6, 2026, version 2 with the copy framework: StoryBrand for the page, plain language for each sentence).
// Training and certification for distributors, channel partners, referrers and suppliers. Replaces the "Partner Academies" page.
// Message source: the companies home (audiences, friction points, what clients ask for and FAQ) and the merahki model page.
// Anything configured per project carries "Per project". Mirrors partner-education-es.ts.
const V = "/home-universidades/video/fases-emp-en";
const link = (href: string, text: string) => `<a class="underline underline-offset-2" href="${href}">${text}</a>`;
const PP = "Per project";

export const pagina: Pagina = {
  clave: "partner-education",
  lang: "en",
  path: "/partner-academies",
  altPath: "/es/partner-academies",
  seo: {
    title: "Partner Education: training and certification for distributors and partners | merahki.ai",
    description: "merahki.ai designs, produces and runs training for your distributors, channel and partners, with one learning path per partner type, verifiable credentials with POK and a weekly report on who has finished.",
  },
  hero: {
    kicker: "Partner Education",
    titulo: "Partner Education from merahki.ai is the training and certification that prepares your partners to sell and support your product",
    subtitulo: "Each distributor, referrer or supplier follows a learning path under your brand and earns a verifiable POK credential by proving what they know. Every week you see which partners have finished.",
    puntos: ["One learning path per partner type", "Short courses on the phone", "Verifiable credential with POK", "Weekly report by partner"],
    medio: { tipo: "video", src: `${V}/fase-5-720.mp4`, poster: `${V}/fase-5-poster.webp`, alt: "Verifiable credential issued with POK that certifies the learning outcomes and is shared and verified on LinkedIn", pie: "Sample data." },
    transicion: { texto: "See credentials with POK", href: "/certification" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "Each partner learns differently, and you cannot tell who is ready to sell your product",
      items: [
        { titulo: "You train each partner one by one", texto: "Your sales and technical team trains each partner separately, and the training does not reach the whole network." },
        { titulo: "Your partners spend the day on visits", texto: "They have no time to sit in front of a computer and take a course." },
        { titulo: "You cannot prove who is certified", texto: "You do not know which partners finished the training, and your customer has no way to check who is certified to sell your product." },
      ],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "Each partner type follows the same learning path, and you see who got certified",
      cabecera: ["Today", "With Partner Education"],
      filas: [
        ["You train each partner one by one", "Learning paths under your brand train hundreds of partners at a time"],
        ["Each partner learns something different depending on who trains them", "Each partner type follows the same path, with your products and your cases"],
        ["Your partners have no time to sit in front of a computer", "They take short courses on their phones, and on WhatsApp (per project)"],
        ["You do not know which partners finished", "Every week you get the report by person, partner and program"],
        ["Nobody can check who is certified", "Your customer verifies the POK credential in seconds"],
      ],
    },
    {
      t: "casos",
      kicker: "Clients and requests",
      titulo: "Companies, foundations and associations ask us to train the people who work with them",
      texto: "Cámara Colombo Japonesa is a merahki.ai client. The other two are projects we were asked to quote, and we do not publish their names.",
      items: [
        { cliente: "Telecommunications company", contexto: "What clients ask for · Corporate university", texto: "Standardize what its employees and channel partners learn, with competencies by role, verifiable credentials and SAP integration." },
        { cliente: "Health foundation", contexto: "What clients ask for · Staff at partner hospitals", texto: "An online learning path for staff at partner hospitals, tracking who enrolls and who finishes." },
        { cliente: "Cámara Colombo Japonesa", contexto: "Culture and business with Japan · 2026", texto: "Training on Japanese culture and how to do business with Japan." },
      ],
    },
    {
      t: "pasos",
      kicker: "How we start",
      titulo: "Your first partner learning path is built in four steps",
      items: [
        { titulo: "30-minute meeting", texto: "You tell us which partner types you will train and what each one needs to master." },
        { titulo: "Written proposal", texto: "You receive the learning paths, the credential, the indicator you want to move and the timeline." },
        { titulo: "Learning path under your brand", texto: `merahki.ai adapts and produces your company's material with ${link("/merahki-learn", "merahki learn")}, in your LMS, in the ${link("/lms", "merahki.ai LMS")} or for the phone.` },
        { titulo: "Delivery with a weekly report", texto: "Every week you see which partners are progressing, and POK certifies those whose evidence is approved." },
      ],
    },
    {
      t: "funciones",
      id: "included",
      kicker: "What is included",
      titulo: "Partner Education includes six services, from the path by partner type to measurement",
      texto: "Items marked “per project” are defined with you and written into the proposal.",
      items: [
        { titulo: "Learning paths by partner type", texto: "We design each path from what that partner needs to master to sell and support.", puntos: ["Distributors and channel: know, present and answer questions", "Referrers: when and how to recommend your product", "Suppliers: install and serve to your standard"] },
        { titulo: "Onboarding for new partners", texto: "A partner joining your network follows a short path to start selling, with every step tracked." },
        { titulo: "Short courses on the phone", texto: `Partners take them between one visit and the next. ${link("/interactive-content-types", "See the experiences catalog")}.`, puntos: ["They work on the phone", "On WhatsApp (per project)"] },
        { titulo: "Verifiable certification with POK", texto: "POK issues the credential when the partner's evidence is approved. You know who is certified, and your customer can check it in seconds." },
        { titulo: "Weekly report by partner", texto: "It is what companies ask us for most: 13 of 20 companies that asked us for a proposal want to know who is progressing.", puntos: ["By person, partner and program", "Email reminders, plus WhatsApp (per project)", "Your channel manager knows who to call"] },
        { etiqueta: PP, titulo: "Results comparison", texto: "We compare the results of certified partners with the rest, for example in channel sales." },
      ],
    },
    {
      t: "fila",
      id: "map",
      kicker: "Skills map",
      titulo: "The skills map shows what each partner knows and where to reinforce",
      texto: "Each credential adds to the person's profile. POK Skills Graphs connects courses and credentials with the competencies they develop. You see what your network has mastered and what it is missing.",
      puntos: ["<strong>Per project:</strong> 30 to 90 days later, someone on your team confirms what the partner applies with your customers."],
      medio: { tipo: "video", src: `${V}/fase-6-720.mp4`, poster: `${V}/fase-6-poster.webp`, alt: "Skills profile of a person with their baseline and current level, and the follow-up that confirms the behaviors they apply", pie: "Sample data." },
      invertir: true,
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These are the questions we hear most about Partner Education",
      items: [
        { q: "What is Partner Education?", a: "It is the training a company gives its distributors, channel partners, referrers and suppliers. It prepares them to sell, recommend and support its product to the brand's standard." },
        { q: "Can partners train on their phones?", a: "Yes. The learning paths work on a phone and, when the project includes it, some short courses can be taken on WhatsApp." },
        { q: "How do we know which partners are certified?", a: "Through the verifiable POK credential each partner earns when their evidence is approved. You see the list of certified partners, and your customer can check the credential in seconds." },
        { q: "Can partners see the training for our team or our customers?", a: "No. Each audience gets its own learning path, with your brand and its own data." },
        { q: "Who provides the content?", a: "Your company does. It provides the material for its products and its experts approve it. merahki.ai adapts it, produces it and runs it. The content, the design and the brand belong to your company." },
        { q: "Can we use our own LMS?", a: "Yes. The learning path is installed in the LMS your company uses, in SCORM or xAPI. If you do not have one, it runs in the merahki.ai LMS under your brand." },
        { q: "Does it connect to our CRM?", a: "Yes, when the program needs it. The scope of the integration goes in the proposal." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first learning path for your partners can be ready in about eight weeks",
    texto: "Tell us which partners you want to train and what they need to master to sell and support your product. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design your program." },
      { title: "Proposal in days", desc: "With scope, deliverables and timeline." },
      { title: "No list price", desc: "Pricing depends on scope and goes in the proposal." },
    ],
  },
};
