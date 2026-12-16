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
    titulo: "merahki Vasari is the artificial intelligence platform for universities and companies that want to turn their documents into an online course in a matter of hours",
    subtitulo: "You upload your documents, say who the course is for and what the person should be able to do at the end, and you receive the course with competency-based design, lessons, interactive activities, assessment and a credential, ready for your expert to review and for you to publish in your LMS.",
    puntos: ["Each lesson shows which document it comes from", "Competency-based design", "Your expert approves before publishing", "Published in your LMS"],
    demo: "vasari",
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "An online course takes months to launch, even though what it should teach is already in your institution's documents",
      items: [
        { titulo: "The knowledge is in scattered documents", texto: "Syllabi, slide decks, manuals and class recordings sit in different folders, and nobody has turned them into a course." },
        { titulo: "The expert has no weeks to spare for design", texto: "They know the subject, but writing the learning outcomes, the activities and the assessment takes time they do not have." },
        { titulo: "Every course comes out different", texto: "Each school or department designs in its own way, and it is hard to tell which competency each course develops." },
      ],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "Your expert receives the course built from your documents to review and approve it",
      cabecera: ["Today", "With merahki Vasari"],
      filas: [
        ["The course starts on a blank page and takes months", "You upload your documents and get the first version of the course within hours"],
        ["Nobody knows where each piece of content came from", "Each lesson shows which document and which page it comes from"],
        ["Gaps get filled in however possible", "Whatever is not in your documents shows up as «Missing from your documents» and your expert completes it"],
        ["Each course is designed in its own way", "All of them are competency-based, with learning outcomes, evidence and a rubric"],
      ],
    },
    {
      t: "fila",
      id: "demo",
      kicker: "The demo",
      titulo: "The demo shows how a Power BI course is built from the instructor's documents",
      texto: "The instructor uploads the syllabus, two slide decks, a class recording and a practice data file. merahki Vasari asks what is missing, builds the course and the instructor approves it before it is published.",
      puntos: [
        "Each lesson shows which document it comes from",
        "Gaps are marked «Missing from your documents»",
        "In the demo, the build is sped up and the screen says so",
      ],
      demo: "vasari",
    },
    {
      t: "ruta",
      kicker: "After the course is created",
      titulo: "The course merahki Vasari creates follows the whole path: merahki Tiziano recommends it, merahki Durero sells it, merahki Forlí supports each student and POK certifies it",
      texto: "merahki Vasari works before the first step. The course is published in your LMS or in the merahki.ai LMS, and the other products take it from there.",
    },
    {
      t: "funciones",
      id: "features",
      kicker: "Features",
      titulo: "merahki Vasari takes your documents, designs the course around competencies and gets it ready for your LMS",
      texto: "We define with you which ones go into the first version, and the rest are added later. The ones that depend on your institution's systems are marked «By project».",
      columnas: 3,
      items: [
        { titulo: "It takes your documents", texto: "You upload the material you already have, whatever the format.", puntos: ["PDF, Word, PowerPoint and Excel", "Class videos and audio", "Google Drive or SharePoint links"] },
        { titulo: "It asks what is missing", texto: "Before designing, it asks who the course is for, what the person should be able to do at the end, how many hours it has, the level and the language. You can also choose a type of course.", puntos: ["Short course or micro-credential", "Onboarding or customer course"] },
        { titulo: "Competency-based design", texto: "The course follows the merahki model: competency, knowing, doing and being learning outcomes, and alignment with Colombia's occupational classification (CUOC) or qualifications framework (MNC)." },
        { titulo: "Evidence and assessment", texto: "Each learning outcome has its performance evidence, with a rubric and an assessment." },
        { titulo: "Lessons in several formats", texto: "Each lesson comes with what it needs to be learned.", puntos: ["Text and slides", "Video with a presenter or narration", "Audio summary"] },
        { titulo: "Interactive activities", texto: "The person practices what they learn in each module.", puntos: ["Quizzes and drag and drop", "Branching scenarios and review cards", "Conversation practice with AI"] },
        { titulo: "Every piece shows its source", texto: "The lesson says which document and which page it comes from. Gaps are marked «Missing from your documents» for your expert to complete." },
        { titulo: "Your expert approves", texto: "The expert edits any piece, comments and approves each module. Nothing is published without their approval." },
        { titulo: "Your institution's brand", etiqueta: "By project", texto: "The course comes out with your institution's logo, colors and tone." },
        { titulo: "Published wherever you want", etiqueta: "By project", texto: "You publish it in the LMS you already have or share it with a link.", puntos: ["SCORM or xAPI for any LMS", "merahki.ai LMS", "Link"] },
        { titulo: "Verifiable credential with POK", etiqueta: "By project", texto: "When the person passes the assessment, POK issues their verifiable credential." },
        { titulo: "English version", texto: "The same course in English, for your international programs." },
        { titulo: "It flags when a document changes", texto: "If you update a document, merahki Vasari marks which lessons are out of date." },
        { titulo: "Course library", texto: "All of your institution's courses in one place, with permissions by role." },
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
      titulo: "merahki Vasari designs with the merahki model, the method of the team that has produced more than 20,000 hours of training since 2018",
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
        { q: "Does it already work at another institution?", a: "Yes, capabilities like these already work at different institutions. merahki Vasari is new, and you would be one of the first institutions to use it. You can see the demo with sample data." },
        { q: "Does merahki Vasari write the course content?", a: "No. The content comes from your institution's documents, and each lesson says which one and which page. Whatever the course needs that is not in your documents is marked «Missing from your documents», and your expert completes it." },
        { q: "Is the course published automatically?", a: "No. Your expert reviews, edits and approves each module, and the course is published when all of them are approved." },
        { q: "How is it different from merahki learn?", a: "merahki learn is the service our team runs, and it takes about eight weeks. merahki Vasari is the tool your own team uses to get the first version of the course within hours. If you want the full program with our team, you move to merahki learn." },
        { q: "Does it work with our LMS?", a: "Yes. The course comes out in SCORM or xAPI, which most LMSs accept, or it is published in the merahki.ai LMS. In the first month we review with your technology team how it is published in yours." },
        { q: "What happens to our documents?", a: "They stay in your institution's account, are used only to build its courses and each role sees what it needs. merahki Vasari is designed so that no artificial intelligence model is trained on them. The proposal states in writing which provider is used and its commitment not to do so." },
        { q: "If the course is ready within hours, why does the implementation take three months?", a: "The hours are what merahki Vasari takes to build a course. The three months are for setting it up at your institution: in the first we review how you design today, in the second a group of experts creates their first courses and in the third it opens to everyone." },
        { q: "How much does merahki Vasari cost?", a: "It is a monthly subscription that starts in the third month, with the tool in production. That price and the implementation price go in the proposal, and they depend on the number of courses, the teams that use it and the integrations." },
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
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
