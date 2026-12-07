import type { Medio, Pagina } from "./types";

// Lifelong Learning page in English (6-dic-2026, version 2 with the copy framework: StoryBrand for the page, plain
// language for every sentence). B2B continuing education for universities. Twin of lifelong-learning-es.ts, same
// structure and facts, written natively in US English. Facts come from the previous version (copy in
// ~/.claude/work/mapa-sitio/antes-marco/). Cases: the public ones on the home page. The university provides the content.
const V = "/home-universidades/video/fases-en";
const a = (href: string, texto: string) => `<a class="underline underline-offset-2" href="${href}">${texto}</a>`;
const fase = (n: number, alt: string, pie: string): Medio => ({ tipo: "video", src: `${V}/fase-${n}-720.mp4`, poster: `${V}/fase-${n}-poster.webp`, alt, pie });

export const pagina: Pagina = {
  clave: "lifelong-learning",
  lang: "en",
  path: "/lifelong-learning",
  altPath: "/es/lifelong-learning",
  seo: {
    title: "B2B continuing education for universities: proposals in days and custom programs | merahki.ai",
    description: "merahki.ai designs, produces and runs the programs your continuing education unit sells to companies and agencies, with weekly reports and POK credentials.",
  },
  hero: {
    kicker: "B2B continuing education",
    titulo: "merahki.ai Lifelong Learning is program design, production and delivery for continuing education units that want to sell to companies",
    subtitulo: "You answer the company or the call for proposals with a submission-ready proposal in days. Our team joins yours, so you don't have to add staff.",
    puntos: ["Submission-ready proposals in days", "Custom programs for your clients", "Weekly report for your client", "Verifiable credentials with POK"],
    medio: fase(1, "A program's learning path plan, with the expected result and the timeline", "Phase 1 deliverable. Sample data."),
    transicion: { texto: "See case studies", href: "/case-studies" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "Continuing education projects stall because of tight deadlines and small teams",
      texto: "Your university has the experts, the brand and the clients. The hard part happens between the company's request and the first cohort.",
      items: [
        { titulo: "Proposals are due in a few days", texto: "The RFP or the company gives you little time, and each component is quoted by a different vendor." },
        { titulo: "Your team is two or three people", texto: "They are already busy, and every new project adds design, production and delivery." },
        { titulo: "The company wants weekly updates", texto: "It wants a program built for its people and to know who is progressing. A PDF certificate doesn't say what each person learned." },
      ],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "With merahki.ai your unit responds in days and shows the client who is progressing",
      cabecera: ["Today", "With merahki.ai"],
      filas: [
        ["You have a few days to submit the proposal", "We build the technical and financial proposal with you, ready to submit in days"],
        ["Each component is quoted by a different vendor", "One proposal covers design, production, platform, delivery and credentials"],
        ["Your team does everything with two or three people", "Our team joins yours for the whole project"],
        ["The company wants a program built for it", "The design starts from what the company needs its people to do on the job"],
        ["Your client asks every week who is progressing", "Every week you send a report by person, cohort and program"],
        ["A PDF certificate doesn't say what the person learned", "POK issues a verifiable credential that states which competencies it certifies"],
      ],
      nota: `How a continuing education unit organizes stackable paths, micro-credentials and corporate training: ${a("/blog/lifelong-learning-strategy-universities", "our lifelong learning strategy guide")}.`,
    },
    {
      t: "cifras",
      kicker: "Why merahki.ai",
      titulo: "Training buyers ask us for the same thing: knowing who is progressing each week",
      items: [
        { valor: "13 of 20", etiqueta: "companies that asked us for a proposal want to know who is progressing", fuente: "Proposal requests received by merahki.ai" },
        { valor: "11 of 15", etiqueta: "public agencies that asked us for a proposal ask for the same", fuente: "Proposal requests received by merahki.ai" },
        { valor: "20,000+", etiqueta: "hours of online training produced since 2018", fuente: "merahki.ai" },
        { valor: "38", etiqueta: "organizations in 8 countries have worked with merahki.ai and POK", fuente: "merahki.ai and POK" },
      ],
    },
    {
      t: "casos",
      kicker: "Case studies",
      titulo: "Pharmaceutical companies, public agencies and development organizations train their audiences with merahki.ai courses",
      items: [
        { cliente: "Novo Nordisk", contexto: "Health · 2023-2026", texto: "48-lecture obesity course that certified 1,627 physicians across five cohorts.", href: "/case-studies/novo-nordisk-obesidad-y-hemofilia", enlace: "See the full case" },
        { cliente: "Merck", contexto: "Health · 2026", texto: "Hypothyroidism 360° course with 24 videos in 8 modules. 749 physicians from Colombia, Peru and Ecuador registered in three weeks.", href: "/case-studies/merck-hipotiroidismo-360", enlace: "See the full case" },
        { cliente: "Colombia Productiva", contexto: "Government · 2024", texto: "Sustainability course for companies that ran 27 editions with 1,200+ enrollees in 2024.", href: "/case-studies/colombia-productiva-sostenibilidad", enlace: "See the full case" },
        { cliente: "UNDP", contexto: "International development · 2025", texto: "Nine videos and the banners of the artificial intelligence course for legislators, ready before the first class.", href: "/case-studies/undp-ia-y-procesos-legislativos", enlace: "See the full case" },
      ],
    },
    {
      t: "pasos",
      kicker: "How we start",
      titulo: "Four steps take you from the RFP to the first cohort",
      items: [
        { titulo: "30-minute meeting", texto: "You tell us which company, call for proposals or RFP you want to respond to." },
        { titulo: "Submission-ready proposal", texto: "We build it with you in days, with your brand, the scope, the timeline and the service level." },
        { titulo: "Design and production", texto: "Your expert provides the material and approves every deliverable. We design, produce and set up the program." },
        { titulo: "Cohort with a weekly report", texto: "Your client sees every week who is progressing, and POK issues the credential if the project includes it." },
      ],
    },
    {
      t: "funciones",
      kicker: "What we do",
      titulo: "merahki.ai covers five parts of the project, from the proposal to the credential",
      texto: "Your team keeps the client relationship and the content. We handle the rest, with a single point of accountability.",
      items: [
        { etiqueta: "Proposal", titulo: "A submission-ready proposal in days", texto: "We read the RFP or the request and build the scope, deliverables, timeline and service level with you. It carries your university's brand." },
        { etiqueta: "Design", titulo: "Custom programs for your clients", texto: "Your expert and our instructional designer start from what the company needs its people to do differently. The design aligns with Colombia's CUOC and MNC frameworks." },
        { etiqueta: "Production", titulo: "Production and LMS setup", texto: "We produce video, animation and interactive activities from your expert's material. The program goes into your LMS or the merahki.ai LMS, with your visual identity." },
        { etiqueta: "Delivery", titulo: "Delivery with a weekly report", texto: "We handle enrollment and a help desk with agreed response times, and every week we hand you the report, ready for your client." },
        { etiqueta: "Credential", titulo: "Verifiable credentials with POK", texto: `When the project needs it, POK issues the credential once the person meets the requirements, and any employer can verify it in seconds. A free version without blockchain is available. ${a("/certification", "See credentials with POK")}.` },
      ],
    },
    {
      t: "fila",
      kicker: "Weekly report",
      titulo: "Your client sees every week who is participating, progressing and falling behind",
      texto: "The report comes out by person, cohort and program. Anyone who falls behind gets a reminder, and your unit goes into the renewal conversation with data from every cohort.",
      puntos: [
        "The help desk answers within agreed response times.",
        "An AI agent handles frequent questions and passes everything else to a person.",
      ],
      medio: fase(4, "Weekly cohort report with active and at-risk participants", "Phase 4 deliverable. Sample data."),
    },
    {
      t: "fila",
      kicker: "How we do it",
      titulo: "The merahki model plans every program from the result your client expects",
      texto: `It is our own adaptation of the new Kirkpatrick Model, in seven phases. The first three happen once per program and the other four repeat with every cohort. ${a("/merahki-model", "See the seven phases of the merahki model")}.`,
      puntos: [
        "<strong>Once per program:</strong> the learning path plan, the competency-based design and the LMS setup.",
        "<strong>With every cohort:</strong> delivery with a weekly report, the POK credential, the skills map and, if agreed, the results report.",
        `<strong>AI with human review:</strong> ${a("/merahki-learn", "merahki learn")} prepares each deliverable, a designer reviews it and your expert approves it.`,
      ],
      medio: fase(2, "Program syllabus with the competency, the know, do and be learning outcomes and a rubric for each module", "Phase 2 deliverable. Sample data."),
      invertir: true,
    },
    {
      t: "preguntas",
      kicker: "FAQ",
      titulo: "These are the questions continuing education units ask us most",
      items: [
        { q: "Can we submit the proposal under our university's brand?", a: "Yes. The proposal and the program carry your university's brand, and merahki.ai appears as the supporting technology provider." },
        { q: "Does the proposal meet the RFP's technical requirements?", a: "Yes. It includes and prices whatever the RFP requires, such as accessibility, concurrent users, periodic reports or uptime." },
        { q: "Who provides the content?", a: "Your university does. Your expert provides the material and approves every deliverable. merahki.ai handles the instructional design, adapts the material and produces it. The content, the design and the brand belong to your university." },
        { q: "Do you work with the LMS we already have?", a: "Yes. The program is installed in Moodle or any other LMS your university or your client uses, via SCORM or xAPI. If you don't have one, it goes in the merahki.ai LMS." },
        { q: "How long until the first cohort?", a: "About eight weeks for a program to be designed, produced and ready. The exact timeline goes in the proposal, based on scope." },
        { q: "Is merahki.ai a Colombian vendor?", a: "Yes. It is a Colombian company: it invoices in Colombia and provides the documents that public procurement requires." },
        { q: "How much does it cost?", a: "It depends on the scope. After the first meeting we send you a proposal with the price, the timeline and the payment terms." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "Your next B2B program can be ready for its first cohort in about eight weeks",
    texto: "Tell us which company, call for proposals or RFP you want to respond to. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design your program." },
      { title: "Proposal in days", desc: "With scope, deliverables, timeline and service level." },
      { title: "No list price", desc: "The price depends on scope and goes in the proposal." },
    ],
  },
};
