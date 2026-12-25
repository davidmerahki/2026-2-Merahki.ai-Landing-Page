import type { Pagina } from "./types";

// Verifiable credentials with POK (Dec 6, 2026, version 2 with the copy framework: StoryBrand for the page and plain
// language for each sentence). A cross-audience page for universities, companies and governments. Replaces
// "Certification at Scale". POK = Skills Intelligence & Credential Infrastructure: issuing is the free entry point and the
// product is the skills data. Never "the global platform for digital credentials". POK issues from the LMS the
// organization already uses or from the merahki.ai LMS. Copy rules: ~/.claude/work/mapa-sitio/spec.md.
// Mirrors credenciales-pok-es.ts (same structure and facts).
const V = "/home-universidades/video/fases-emp-en";
const link = (href: string, text: string) => `<a class="underline underline-offset-2" href="${href}">${text}</a>`;

export const pagina: Pagina = {
  clave: "credenciales-pok",
  lang: "en",
  path: "/certification",
  altPath: "/es/certification",
  seo: {
    title: "Verifiable credentials with POK: competency-based certification and skills data | merahki.ai",
    description: "merahki.ai designs what each credential certifies and POK issues it with Open Badges 3.0 and W3C Verifiable Credentials. Each credential becomes skills data: each person's gap against their role.",
  },
  hero: {
    kicker: "Verifiable credentials with POK",
    titulo: "Certify what your people can do with credentials anyone can verify in seconds",
    subtitulo: "merahki.ai designs what each credential certifies and with what evidence. POK issues it from the LMS you already use and turns it into skills data: what each person has mastered and what they still lack.",
    puntos: ["1,100+ organizations issue with POK", "Open Badges 3.0 and W3C Verifiable Credentials", "Verification in seconds", "Issued from your LMS"],
    medio: { tipo: "video", src: `${V}/fase-5-720.mp4`, poster: `${V}/fase-5-poster.webp`, alt: "Verifiable credential issued with POK that certifies the program's learning outcomes and is shared and verified on LinkedIn", pie: "Sample data." },
    transicion: { texto: "See a sample credential", href: "#ejemplo" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "A PDF certificate does not prove what the person can do or leave any data",
      remate: "You hand out hundreds of certificates and cannot say what your people can do. What a person learned should be verifiable without calling anyone.",
      items: [
        { titulo: "It does not say what it certifies", texto: "The design looks nice, but the PDF names no competencies and no evidence." },
        { titulo: "Checking it means calling the issuer", texto: "Nobody can confirm it is authentic without asking your organization, and anyone can edit the file." },
        { titulo: "Issuing it ends the process with no data", texto: "The program ends and you still do not know which competencies your people have or which ones their role needs." },
      ],
    },
    {
      t: "recorrido",
      id: "ejemplo",
      kicker: "An example, step by step",
      titulo: "Each credential is issued, added to the person's profile and shows the next gap",
      texto: "POK is Skills Intelligence & Credential Infrastructure. Issuing is the free entry point, and the product is the skills data. <strong>merahki.ai structures and orchestrates</strong> the credential, and POK issues it and turns it into data.",
      pie: "Sample data.",
      items: [
        { fase: "1 · Issue", titulo: "POK issues the credential when the evaluator approves the evidence", texto: "It carries your organization's brand, states which competencies it certifies and the person shares it on LinkedIn.", video: { src: "/home-universidades/video/fases-en/fase-5-720.mp4", poster: "/home-universidades/video/fases-en/fase-5-poster.webp", alt: "Phase 5 deliverable: the verifiable credential issued with POK, which certifies the syllabus learning outcomes and is shared and verified on LinkedIn. Sample data." } },
        { fase: "2 · Add up", titulo: "POK Skills Graphs adds the credentials to each person's profile", texto: "It shows which competencies they demonstrate today, with evidence. If agreed, 30 to 90 days later an observer confirms which behaviors they apply at work.", video: { src: "/home-universidades/video/fases-emp-en/fase-6-720.mp4", poster: "/home-universidades/video/fases-emp-en/fase-6-poster.webp", alt: "Skills profile of an analyst in POK Skills Graphs, with her baseline, her current level and the follow-up where her manager confirms the behaviors she applies" } },
        { fase: "3 · Compare", titulo: "POK Skills Intelligence compares each person with their role and proposes what training comes next", texto: "The report shows the gap before and after the program. Each organization's data stays in its own space and no other organization sees it.", video: { src: "/home-universidades/video/fases-emp-en/fase-7-720.mp4", poster: "/home-universidades/video/fases-emp-en/fase-7-poster.webp", alt: "Example results report with the learning gap before and after, the chain of evidence from level 1 to 4 and the next skills gap" } },
      ],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "With POK, every credential is verified in seconds and leaves skills data",
      cabecera: ["With a PDF certificate", "With a POK credential"],
      filas: [
        ["It does not prove what the person can do", "It states which competencies it certifies, with what evidence and against what criteria"],
        ["To check it, someone has to call the issuer", "Anyone can verify it in seconds with a link"],
        ["It sits in an inbox and nobody sees it", "The person shares it on LinkedIn with your organization's brand"],
        ["Every system stores it in a different format", "It follows open standards that any compatible system can read"],
        ["Once it is issued, no data is left", "It feeds the person's skills profile and your organization's skills map"],
      ],
    },
    {
      t: "pasos",
      kicker: "How we start",
      titulo: "Certifying with POK takes four steps, beginning with a 30-minute meeting",
      texto: `The steps follow the phases of the ${link("/merahki-model", "merahki model")}.`,
      items: [
        { titulo: "30-minute meeting", texto: "Tell us what you want to certify and for whom. Then you receive the proposal with scope, timeline and payment terms." },
        { nivel: "Phase 2 · Design", titulo: "merahki.ai defines what it certifies", texto: "The competency, the learning outcomes and the evidence with its rubric, approved by your experts." },
        { nivel: "Phase 5 · Credential", titulo: "POK issues it once the evidence is approved", texto: "Under your organization's brand and with open standards, ready to share and verify." },
        { nivel: "Phases 6 and 7 · Data", titulo: "POK shows what each person masters and lacks", texto: "POK Skills Graphs adds the credentials to each person's profile. POK Skills Intelligence shows the next gap." },
      ],
    },
    {
      t: "cifras",
      kicker: "Why POK",
      titulo: "More than 1,100 organizations already issue their credentials with POK",
      items: [
        { valor: "1,100+", etiqueta: "organizations issue credentials with POK", fuente: "POK", href: "https://pok.tech" },
        { valor: "Convenio 500", etiqueta: "from Agencia Atenea: merahki.ai and POK are certified to design employability micro-credentials", fuente: "Agencia Atenea" },
      ],
    },
    {
      t: "funciones",
      kicker: "What is included",
      titulo: "The service includes five capabilities, from designing the credential to the data",
      items: [
        { etiqueta: "Design", titulo: "Competency-based credentials", texto: "merahki.ai defines the competency, the learning outcomes and the evidence the person must get approved. If the program requires it, we align the credential with Colombia's CUOC or national qualifications framework." },
        { etiqueta: "Issuing", titulo: "Automatic issuing once the evidence is approved", texto: "When the assessor approves the evidence against the rubric, POK issues the credential under your brand. If a process requires it, it can also be issued as your platform's certificate." },
        { etiqueta: "Verification", titulo: "Verification in seconds with open standards", texto: "Each credential complies with Open Badges 3.0, W3C Verifiable Credentials, CLR 2.0 and Europass. Anyone can check it with a link. Blockchain verification is optional." },
        { etiqueta: "Pathways", titulo: "Stackable credentials in a pathway", texto: "Several short credentials add up to a larger certification. Each person progresses in stages and carries proof of each one." },
        { etiqueta: "Skills data", titulo: "POK Skills Intelligence and POK Skills Graphs", texto: "Skills Intelligence measures each person's gap against their role. Skills Graphs connects programs, courses and credentials with the competencies they develop." },
      ],
    },
    {
      t: "enlace",
      kicker: "Try it",
      titulo: "Walk through the POK Skills Intelligence demo with sample data",
      texto: "The tour takes about ten minutes and opens on pok.tech. The POK Skills Graphs tour is there too.",
      boton: { texto: "Start the tour", href: "https://www.pok.tech/skillsmanagement/skillsintelligence/" },
    },
    {
      t: "audiencias",
      kicker: "Who it is for",
      titulo: "Universities, companies and governments certify with POK, each for its own purpose",
      items: [
        { titulo: "Universities", texto: `Stackable micro-credentials under the university's brand, aligned with the national qualifications framework when the program requires it. More on ${link("/growth-for-universities", "micro-credentials")}.` },
        { titulo: "Companies", texto: `Certification of your team against the competencies of each role, and of your product for ${link("/customer-education", "your customers")} and ${link("/partner-academies", "your partners")}.` },
        { titulo: "Governments", texto: `Certification of public servants, beneficiaries and teachers, with the report the contract supervisor asks for. More on ${link("/governments", "merahki.ai for governments")}.` },
      ],
    },
    {
      t: "casos",
      kicker: "What clients ask for",
      titulo: "Organizations ask us for credentials that prove competencies and connect to their systems",
      texto: "These are projects we were asked to quote. We do not publish the organization's name.",
      items: [
        { cliente: "Telecommunications company", contexto: "Corporate university", texto: "Competency-based credentials for its employees and channel partners, connected to its HR system." },
        { cliente: "Family compensation fund", contexto: "Micro-credentials for member companies", texto: "Micro-credentials with challenges applied inside each member company and follow-up three months later." },
        { cliente: "Social organization", contexto: "Microbusiness certification", texto: "Free training for microbusinesses through to certification, with a verifiable badge." },
      ],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These are the questions we hear most about verifiable credentials with POK",
      items: [
        { q: "What is a verifiable credential?", a: "It is a signed digital record of what a person achieved. It states who issued it, to whom, when, which competencies it certifies and with what evidence. Anyone can check it in seconds." },
        { q: "What does POK do beyond issuing?", a: "It turns every credential into skills data. POK Skills Intelligence measures each person's gap against their role. POK Skills Graphs connects programs, courses and credentials with the competencies they develop." },
        { q: "Does it work with our LMS?", a: "Yes. POK issues from your organization's LMS or from the merahki.ai LMS. The credential is issued when the person meets the requirements." },
        { q: "Which standards does it use?", a: "Open Badges 3.0 and W3C Verifiable Credentials, as well as CLR 2.0 and Europass. Any compatible system can read the credential." },
        { q: "Do we have to use blockchain?", a: "No. Blockchain verification is optional, and there is a free version that does not use it." },
        { q: "Who defines what the credential certifies?", a: "merahki.ai, together with your experts. It defines the competency, the learning outcomes and the evidence. Your organization approves the design and the credential carries its brand." },
        { q: "How is data protected?", a: "It is handled under Colombia's Law 1581 of 2012. In Skills Intelligence, each organization's data stays in its own space, and no other organization can see it." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "Your first cohort can start in about eight weeks, with its credential designed",
    texto: "Tell us what you want to certify and for whom. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design your program." },
      { title: "Proposal in days", desc: "With scope, deliverables and timeline." },
      { title: "No list price", desc: "Pricing depends on scope and goes in the proposal." },
    ],
  },
};
