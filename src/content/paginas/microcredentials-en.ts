import type { Medio, Pagina } from "./types";

// Micro-credentials for universities, in English (6-dic-2026, version 2 with the copy framework: StoryBrand for the page,
// plain language for every sentence). Lives at /micro-credentials. Twin of microcredenciales-es.ts, same structure
// and facts, written natively in US English. Facts come from the previous version (copy in
// ~/.claude/work/mapa-sitio/antes-marco/). Credit recognition follows the Spanish blog guide (Decree 1330 of 2019), now in
// the card and the FAQ. On 6-dic David asked to drop the case studies and to speak of local and international taxonomies (qualifications frameworks, occupation catalogs, ESCO, O*NET) instead of only the CUOC and the MNC.
// 28-dic-2026: moves to /micro-credentials as the hub page for the topic. Adds the definition row, the index of blog
// guides, a short title and the service and defined-term data.
const V = "/home-universidades/video/fases-en";
const a = (href: string, texto: string) => `<a class="underline underline-offset-2" href="${href}">${texto}</a>`;
const fase = (n: number, alt: string, pie: string): Medio => ({ tipo: "video", src: `${V}/fase-${n}-720.mp4`, poster: `${V}/fase-${n}-poster.webp`, alt, pie });

export const pagina: Pagina = {
  clave: "microcredenciales",
  lang: "en",
  path: "/micro-credentials",
  altPath: "/es/microcredenciales",
  seo: {
    title: "Micro-credentials for universities | merahki.ai",
    description: "merahki.ai designs competency-based micro-credentials, produces them with your expert, and POK issues them as verifiable credentials in stackable paths under your brand.",
  },
  servicio: { nombre: "Micro-credentials for universities", tipo: "Micro-credential design and production", audiencia: "Universities and higher education institutions", fueraDelEcosistema: true },
  termino: { nombre: "Micro-credential", definicion: "A micro-credential is a verifiable record of a short, assessed learning experience. It certifies a specific competency that the person demonstrated with evidence and that was graded against a rubric." },
  hero: {
    kicker: "Micro-credentials",
    titulo: "merahki.ai's micro-credentials service is for universities that want to certify competencies in stackable paths under their own brand",
    subtitulo: "We design each micro-credential around local taxonomies, such as national qualifications frameworks and occupation catalogs, and international ones, such as ESCO and O*NET. We produce it from your expert's material.",
    puntos: ["Design with local and international taxonomies", "Stackable paths under your brand", "Digital credentials with {pok}", "Academic credit if your university decides"],
    medio: fase(2, "Program syllabus with the competency, the know, do and be learning outcomes and a rubric for each module", "Phase 2 deliverable. Sample data."),
    transicion: { texto: "See credentials with POK", href: "/certification" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "A certificate of attendance doesn't tell employers which competency each person demonstrated",
      texto: "The companies that hire your university want to know what each person can do when they finish.",
      items: [
        { titulo: "The certificate only shows attendance", texto: "It is a PDF anyone can edit. It doesn't say which competency the person demonstrated or with what evidence, and nobody verifies it." },
        { titulo: "Each course is designed on its own", texto: "It doesn't build toward a path with levels. Academic credit gets discussed once the course is already built." },
        { titulo: "The academic team is small", texto: "Design, production and certification fall on a few people. Aligning every program with qualifications frameworks and occupation catalogs adds to their load." },
      ],
    },
    {
      t: "fila",
      id: "definition",
      kicker: "Definition",
      titulo: "A micro-credential is a verifiable record of a short, assessed learning experience",
      texto: `It certifies a specific competency that the person demonstrated with evidence and that was graded against a rubric. It can stand alone or count toward a diploma program or a degree. ${a("/blog/micro-credentials-what-they-are-how-to-design", "What a micro-credential is and how to design one")}.`,
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "With merahki.ai each micro-credential certifies a competency any employer can verify",
      cabecera: ["Today", "With merahki.ai"],
      filas: [
        ["The short course ends with a certificate of attendance", "Each micro-credential certifies a competency, with its evidence and its rubric"],
        ["Each course is designed on its own", "Modules stack into a path with levels, and each level has its own credential"],
        ["A corporate client asks for micro-credentials for its roles", "We design them around the competencies of those roles and install them in its LMS"],
        ["Aligning with qualifications frameworks and occupation catalogs overloads the academic team", "The design comes out aligned, and the competency matrix serves as input for program approval"],
        ["A PDF certificate can be edited and nobody verifies it", "POK issues the credential as Open Badges 3.0, and any employer can verify it in seconds"],
        ["Academic credit gets discussed once the course is built", "If your university decides to grant credit, the equivalence is designed before production"],
      ],
    },
    {
      t: "cifras",
      kicker: "Experience",
      titulo: "More than 1,100 organizations issue their credentials with POK",
      items: [
        { valor: "1,100+", etiqueta: "organizations issue their credentials with POK", fuente: "POK" },
        { valor: "20,000+", etiqueta: "hours of online training produced since 2018", fuente: "merahki.ai" },
        { valor: "40", etiqueta: "organizations in 7 countries have worked with merahki.ai and POK", fuente: "merahki.ai and POK" },
        { valor: "1,000", etiqueta: "participants with personalized tracking in the Obesity 2026 course", fuente: "Novo Nordisk obesity course, 2026", href: "/case-studies/novo-nordisk-obesidad-y-hemofilia" },
      ],
    },
    {
      t: "pasos",
      kicker: "How we start",
      titulo: "Your first micro-credential is designed, produced and issued in four steps",
      items: [
        { titulo: "30-minute meeting", texto: "You tell us which competency you want to certify and for whom." },
        { titulo: "Written proposal", texto: "You receive the scope, the deliverables and the timeline." },
        { titulo: "Design and production", texto: "Your expert provides the material and approves every deliverable. We design with the taxonomies that apply and produce each piece." },
        { titulo: "Cohort and credential", texto: "Each person who meets the requirements receives a verifiable credential issued with POK." },
      ],
    },
    {
      t: "funciones",
      kicker: "What we do",
      titulo: "merahki.ai designs and produces, POK issues, and your university decides what it offers",
      items: [
        { etiqueta: "Design", titulo: "Design with local and international taxonomies", texto: "We start from local taxonomies, such as qualifications frameworks and occupation catalogs, and international ones, such as ESCO and O*NET. With your expert we define the competency, the outcomes, the evidence and the rubric." },
        { etiqueta: "Paths", titulo: "Stackable paths under your brand", texto: "We arrange modules into levels that build on each other. Each level has its own credential and so does the full path, with your university's visual identity." },
        { etiqueta: "Production", titulo: "Production in whichever LMS is needed", texto: "We produce video, animation and interactive activities from your expert's material. The micro-credential goes into your LMS, your client's LMS or the merahki.ai LMS." },
        { etiqueta: "Credential", titulo: "Issued with POK as Open Badges 3.0", texto: "POK issues each credential when the person meets the requirements. It includes the issuer, the criteria, the evidence and the date, and the person can share it on LinkedIn." },
        { etiqueta: "Credit", titulo: "Academic credit when your university decides", texto: "If the path needs to count toward a formal program, we design the equivalence from the start. The academic decision belongs to your university." },
      ],
    },
    {
      t: "fila",
      kicker: "Credential with POK",
      titulo: "The credential states which competency it certifies, with what evidence and who issued it",
      texto: `Your university is the issuer, and POK issues the credential using open standards (Open Badges 3.0 and W3C Verifiable Credentials). Any employer can verify it in seconds without contacting the university. ${a("/certification", "See credentials with POK")}.`,
      puntos: [
        "POK issues it automatically when the person meets the requirements, so nobody processes it by hand.",
        "There is a free version that does not use blockchain.",
        "<strong>POK Skills Graphs</strong> shows which competencies each of your university's programs certifies and which are missing.",
      ],
      medio: fase(5, "Verifiable credential issued with POK and shared on LinkedIn", "Phase 5 deliverable. Sample data."),
      invertir: true,
    },
    {
      t: "fila",
      kicker: "How we do it",
      titulo: "The merahki model starts from what the person needs to do at work",
      texto: `It is our own adaptation of the new Kirkpatrick Model, in seven phases. The credential certifies learning, which is level 2. If your client agrees to it, we also measure what the person applies at work and the company's result. ${a("/merahki-model", "See the seven phases of the merahki model")}.`,
      puntos: [
        `<strong>With AI:</strong> ${a("/merahki-learn", "merahki learn")} proposes the alignment with the taxonomies, the learning outcomes and the rubrics.`,
        "<strong>With human review:</strong> a merahki.ai designer and your expert review and approve each deliverable before moving on.",
      ],
      medio: fase(1, "A program's learning path plan, with the expected result and the timeline", "Phase 1 deliverable. Sample data."),
    },
    {
      t: "funciones",
      id: "guides",
      kicker: "Guides",
      titulo: "Five guides explain how micro-credentials are designed, compared and regulated",
      columnas: 3,
      items: [
        { titulo: "What a micro-credential is", texto: `The UNESCO and European Union definitions, who can issue one and how it is designed. ${a("/blog/micro-credentials-what-they-are-how-to-design", "Read the guide")}.` },
        { titulo: "How to design a micro-credential", texto: `A template with the five design decisions and a worked example. ${a("/blog/how-to-design-a-micro-credential", "See the template")}.` },
        { titulo: "Micro-credentials vs. certificates", texto: `What each one certifies and when to use it. ${a("/blog/micro-credentials-vs-certificates", "See the differences")}.` },
        { titulo: "Latin America and Colombia", texto: `Which rules exist and what the OEI and UNESCO IESALC studies found. ${a("/blog/micro-credentials-in-latin-america-and-colombia", "See the rules and the figures")}.` },
        { titulo: "Coursera's 2026 report", texto: `What students and employers say about the value of a micro-credential. ${a("/blog/coursera-micro-credentials-impact-report-2026", "Read the summary")}.` },
      ],
    },
    {
      t: "preguntas",
      kicker: "FAQ",
      titulo: "These are the questions universities ask us most about micro-credentials",
      items: [
        { q: "What is a micro-credential?", a: "It is a verifiable record of a short, assessed learning experience. It certifies a specific competency, demonstrated with evidence and graded against a rubric." },
        { q: "How is it different from a non-degree certificate program or a certificate of attendance?", a: "It certifies an assessed competency, and anyone can verify it online. A certificate of attendance only shows that the person was there." },
        { q: "Which taxonomies is the design aligned with?", a: "With local and international taxonomies. Local ones are each country's national qualifications framework and occupation catalog. International ones are ESCO, from the European Union, and O*NET, from the United States. The competency matrix serves as input for program approval and accreditation." },
        { q: "Can micro-credentials count toward academic credit?", a: "Yes, if your university decides so. We have not found a specific national rule in Colombia. Each university applies its own regulations and the definition of a credit in Decree 1330 of 2019. The learning outcomes must cover those of the course being replaced, and the academic body approves the equivalence." },
        { q: "Who issues the credential?", a: "Your university does, under its own brand. POK (Skills Intelligence & Credential Infrastructure) is our partner company: it issues the credential and makes it verifiable." },
        { q: "Do we have to use blockchain?", a: "No. There is a free version that does not use blockchain." },
        { q: "Does it work with our corporate client's LMS?", a: "Yes. The micro-credential is installed in the LMS the company uses, via SCORM or xAPI, or in the merahki.ai LMS." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "Your first micro-credential can be ready for its first cohort in about eight weeks",
    texto: "Tell us which competency you want to certify and for whom, and we will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design your program." },
      { title: "Proposal in days", desc: "With scope, deliverables and timeline." },
      { title: "No list price", desc: "The price depends on scope and goes in the proposal." },
    ],
  },
};
