import type { Pagina } from "./types";

// merahki Vasari (Dec 16, 2026), courses built from an institution's documents. Twin of merahki-vasari-es.ts:
// same structure and same facts.
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "merahki-vasari",
  lang: "en",
  path: "/merahki-vasari",
  altPath: "/es/merahki-vasari",
  seo: {
    title: "merahki Vasari: online courses built from your documents | merahki.ai",
    description: "Artificial intelligence platform that turns your university's or company's documents into a competency-based online course, ready for your expert to review and for you to publish in your LMS.",
  },
  servicio: { nombre: "merahki Vasari", tipo: "Online course creation with artificial intelligence", audiencia: "Universities and companies" },
  hero: {
    kicker: "merahki Vasari",
    titulo: "Create an online course from the documents you already have, in a matter of hours",
    subtitulo: "merahki Vasari is the artificial intelligence platform that builds the course from your syllabi, slide decks and recordings. Your expert reviews it, approves it and you publish it in your LMS.",
    puntos: ["Every lesson shows its source", "Your expert approves before publishing", "Works with your LMS"],
    demo: "vasari",
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "Your institution already has the knowledge, but turning it into an online course takes months",
      texto: "While the course is not out, your students and customers look for it somewhere else.",
      remate: "And you answer for an offering that does not grow at the pace you are asked for. What your institution knows should not take months to reach the people who need it.",
      items: [
        { titulo: "The knowledge stays in folders", texto: "Syllabi, slide decks, manuals and class recordings already exist, but nobody has turned them into a course." },
        { titulo: "The course depends on your expert's time", texto: "They know the subject, but designing learning outcomes, activities and assessment takes weeks they do not have." },
        { titulo: "Nobody signs off a course they cannot verify", texto: "An artificial intelligence chat writes fast, but it does not say where each statement came from. Your expert ends up reviewing everything from scratch." },
      ],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "Your expert goes from designing from scratch to reviewing a course already built",
      cabecera: ["Today", "With merahki Vasari"],
      filas: [
        ["The course starts on a blank page and takes months", "You upload your documents and get the first version of the course within hours"],
        ["Nobody knows where each piece of content came from", "Each lesson shows which document and which page it comes from"],
        ["Gaps get filled in however possible", "Whatever is not in your documents shows up as «Missing from your documents» and your expert completes it"],
        ["Each course is designed in its own way", "All of them are competency-based, with learning outcomes, evidence and a rubric"],
        ["Pending courses pile up on a waiting list", "Your team publishes more courses with the same experts"],
      ],
    },
    {
      t: "ruta",
      kicker: "After the course is created",
      titulo: "The course merahki Vasari creates joins your students' whole path",
      texto: "merahki Tiziano recommends it, merahki Durero sells it, merahki Forlí shows how each cohort is doing and POK certifies it.",
    },
    {
      t: "funciones",
      id: "features",
      kicker: "Features",
      titulo: "merahki Vasari takes your documents, designs the course and gets it ready for your LMS",
      texto: "We define with you which ones go into the first version. The ones that depend on your institution's systems are marked «By project».",
      columnas: 3,
      items: [
        { titulo: "It takes your documents", texto: "You upload the material you already have, whatever the format.", puntos: ["PDF, Word, PowerPoint and Excel", "Class videos and audio", "Google Drive or SharePoint links"] },
        { titulo: "It asks what is missing", texto: "Before designing, it asks who the course is for and what the person should be able to do at the end. It also asks the hours, the level, the language and the type of course.", puntos: ["Short course or micro-credential", "Onboarding or customer course"] },
        { titulo: "Competency-based design", texto: "The course follows the merahki model: competency, knowing, doing and being learning outcomes, and evidence with a rubric. It aligns with Colombia's occupation and qualification frameworks (CUOC and MNC)." },
        { titulo: "Lessons and activities", texto: "Each lesson comes as text, slides, video and an audio summary. The person practices with interactive activities.", puntos: ["Questions and drag and drop", "Branching scenarios and review cards", "Conversation practice with AI", "English version of the same course"] },
        { titulo: "Every piece shows its source", texto: "The lesson shows which document and which page it comes from. If you update a document, merahki Vasari flags the lessons that are out of date." },
        { titulo: "Your expert approves", texto: "The expert edits any piece, comments and approves each module. Nothing is published without their approval.", puntos: ["Course library with role-based permissions"] },
        { titulo: "Published wherever you want", etiqueta: "By project", texto: "The course carries your institution's logo, colors and tone, in the LMS you already have or through a link.", puntos: ["SCORM or xAPI for any LMS", "merahki.ai LMS", "Link"] },
        { titulo: "Verifiable credential with POK", etiqueta: "By project", texto: "When the person passes the assessment, POK issues their verifiable credential." },
        { titulo: "Privacy of your documents", texto: "They stay in your institution's account and are used only to build its courses. The proposal states in writing which artificial intelligence provider is used and its commitment not to train on them." },
      ],
    },
    {
      t: "pasos",
      id: "implementation",
      kicker: "Implementation in three months",
      titulo: "merahki Vasari goes into production in the third month, after a pilot",
      items: [
        { nivel: "Month 1", titulo: "Process mapping", texto: "We review with your team how courses are designed today, which types of course you need, who approves them and where they are published. Your institution's brand is set up." },
        { nivel: "Month 2", titulo: "First version with a pilot group", texto: "A group of experts uploads their documents and creates their first courses. We review each course with them and adjust whatever they find." },
        { nivel: "Month 3", titulo: "Production", texto: "merahki Vasari opens to the teams that create courses. Your team is trained and the monthly subscription begins." },
      ],
    },
    {
      t: "nota",
      titulo: "If you would rather have our team build the course",
      html: `<a ${A} href="/merahki-learn">merahki learn</a> is the service in which our team designs and produces the program with you. It starts from the indicator you want to move, goes through five approvals and takes about eight weeks. With merahki Vasari, your own team gets the first version of the course within hours. Both work with the merahki model.`,
    },
    {
      t: "cifras",
      kicker: "The method behind it",
      titulo: "merahki Vasari designs with the method of a team with over 20,000 hours produced",
      items: [
        { valor: "20,000+", etiqueta: "hours of training produced by merahki.ai", fuente: "merahki.ai projects, 2018 to 2026" },
        { valor: "7", etiqueta: "phases of the merahki model, from planning to measurement", fuente: "merahki model", href: "/merahki-model" },
        { valor: "38", etiqueta: "organizations in 8 countries have worked with merahki.ai", fuente: "merahki.ai case studies", href: "/case-studies" },
      ],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These questions help you decide whether merahki Vasari fits your institution",
      items: [
        { q: "Does it already work at another institution?", a: "merahki Vasari is new, and your institution would be among the first to use it. The method it designs with has a track record: the merahki model. With it, our team has produced over 20,000 hours of training." },
        { q: "What documents do I need to start?", a: "The ones you already have: the course syllabus, slide decks, manuals or class recordings. If something is missing, merahki Vasari asks you or flags it for your expert to complete." },
        { q: "Does merahki Vasari write the course content?", a: "No. The content comes from your institution's documents, and each lesson says which one and which page. Whatever the course needs that is not in your documents is marked «Missing from your documents», and your expert completes it." },
        { q: "How is it different from merahki learn?", a: "merahki learn is the service our team runs, and it takes about eight weeks. merahki Vasari is the tool your own team uses to get the first version of the course within hours." },
        { q: "Does it work with our LMS?", a: "Yes. The course comes out in SCORM or xAPI, which most LMSs accept, or it is published in the merahki.ai LMS. In the first month we review with your technology team how it is published in yours." },
        { q: "What happens to our documents?", a: "They stay in your institution's account and are used only to build its courses. Each role sees what it needs. merahki Vasari is designed so that no artificial intelligence model is trained on them. The proposal states in writing which provider is used and its commitment not to do so." },
        { q: "If the course is ready within hours, why does the implementation take three months?", a: "The hours are what merahki Vasari takes to build a course. The three months are for setting it up at your institution. In month one we review how you design today, in month two a pilot group creates courses and in month three it opens to everyone." },
        { q: "How much does merahki Vasari cost?", a: "It is a monthly subscription that starts in the third month, with the tool in production. That price and the implementation price go in the proposal. They depend on the number of courses, the teams that use it and the integrations." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step with merahki Vasari is to see the demo in a meeting",
    texto: "Tell us which courses you need, what documents you have and which LMS you publish in. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You go through the demo with sample data." },
      { title: "Implementation in three months", desc: "Processes, pilot group and production." },
      { title: "A proposal for your case", desc: "Scope, timeline and payment terms in writing." },
    ],
  },
};
