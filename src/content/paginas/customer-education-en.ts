import type { Pagina } from "./types";

// Customer Education (Dec 6, 2026, version 2 with the copy framework: StoryBrand for the page, plain language for each sentence).
// Absorbs Product adoption (/product-adoption) and Education-Led Growth (/education-led-growth), which redirect here.
// Message source: the companies home, the merahki model page, and the vault notes on Education-Led Growth and the 2024
// Forrester study. Level-4 rule of the merahki model: adopting a feature is the signal and the indicator is what it produces
// (account renewal). Forrester figures appear only with their source. Mirrors customer-education-es.ts.
const V = "/home-universidades/video/fases-emp-en";
const FORRESTER = "https://thoughtleadership.forrester.com/go/intellum/customer_education_ebook/47";
const link = (href: string, text: string) => `<a class="underline underline-offset-2" href="${href}">${text}</a>`;
const PP = "Per project";

export const pagina: Pagina = {
  clave: "customer-education",
  lang: "en",
  path: "/customer-education",
  altPath: "/es/customer-education",
  seo: {
    title: "Customer Education: the academy that trains your customers on your product | merahki.ai",
    description: "merahki.ai designs, produces and runs your customer academy: onboarding, product adoption and certification with POK, with a weekly report on which accounts are progressing and which are falling behind.",
  },
  hero: {
    kicker: "Customer Education",
    titulo: "Customer Education from merahki.ai is the academy that trains your customers so they use your product and renew",
    subtitulo: "Your customers learn your product under your brand, and every week you see which accounts are progressing. Your company provides the material and merahki.ai designs, produces, runs and certifies with POK.",
    puntos: ["Customer onboarding by role", "Product adoption", "Product certification with POK", "Weekly report by account"],
    medio: { tipo: "video", src: `${V}/fase-3-720.mp4`, poster: `${V}/fase-3-poster.webp`, alt: "Course published in the LMS under the company's brand, with a video lesson, a drag-and-drop practice, a branching scenario and an augmented reality challenge", pie: "Sample data." },
    transicion: { texto: "See experiences with a demo", href: "/interactive-content-types" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "Customers buy your product, log in a couple of times and stop using it",
      items: [
        { titulo: "Onboarding repeats with every customer", texto: "Your customer success team explains the same things to every new account and cannot reach them all." },
        { titulo: "Few customers use the features you launch", texto: "You publish the release notes, and the accounts that need the feature keep working the way they did before." },
        { titulo: "The LMS only says “completed”", texto: "You do not know which accounts learned or which one to call before it stops using the product." },
      ],
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "The academy trains hundreds of customers and shows every week which accounts fall behind",
      cabecera: ["Today", "With the customer academy"],
      filas: [
        ["Your team repeats onboarding with every customer", "Learning paths by role, under your brand, train hundreds of customers at a time"],
        ["The customer logs in a couple of times and stalls", "The learning path takes them to the features that deliver value and sends a reminder when they stall"],
        ["You launch a feature and hardly anyone uses it", "A short module explains each release to the accounts that will use it"],
        ["The LMS says “completed” and you do not know which accounts learned", "Every week you see who is progressing, who is falling behind and who has finished, by account"],
        ["A certificate of attendance does not prove the customer has mastered your product", "POK issues your product certification as a verifiable credential"],
      ],
    },
    {
      t: "cifras",
      kicker: "The evidence",
      titulo: "Companies that train their customers report 38.3% higher product adoption on average, per Forrester",
      items: [
        { valor: "38.3%", etiqueta: "higher adoption of the product customers were trained on", fuente: "Forrester Consulting for Intellum, 2024", href: FORRESTER },
        { valor: "26.2%", etiqueta: "higher customer satisfaction", fuente: "Forrester Consulting for Intellum, 2024", href: FORRESTER },
        { valor: "22.3%", etiqueta: "higher customer retention", fuente: "Forrester Consulting for Intellum, 2024", href: FORRESTER },
        { valor: "86%", etiqueta: "of the companies surveyed report a positive return", fuente: "Forrester Consulting for Intellum, 2024", href: FORRESTER },
      ],
    },
    {
      t: "nota",
      titulo: "Where these figures come from",
      html: `Intellum, a learning platform company, commissioned the study from Forrester Consulting. Forrester surveyed 300 customer education decision-makers in the United States in February and March 2024. Half of the sample are B2B software companies. The figures are the average improvement the companies reported. <a class="underline underline-offset-2" href="${FORRESTER}" target="_blank" rel="noopener">Read the Forrester study</a>.`,
    },
    {
      t: "pasos",
      kicker: "How we start",
      titulo: "We start with one learning path, and the academy grows when the data justifies it",
      items: [
        { titulo: "30-minute meeting", texto: "You tell us what your customers need to achieve with your product and which indicator you want to move." },
        { titulo: "Written proposal", texto: "You receive the learning paths by role, the indicator, the scope and the timeline." },
        { titulo: "First learning path under your brand", texto: `Your company provides the product material. merahki.ai adapts and produces it with ${link("/merahki-learn", "merahki learn")}, on your platform or in the ${link("/lms", "merahki.ai LMS")}.` },
        { titulo: "Weekly report and comparison", texto: "Every week you see which accounts are progressing. If agreed, at 30, 60 and 90 days we compare trained customers with the rest." },
      ],
    },
    {
      t: "funciones",
      id: "included",
      kicker: "What is included",
      titulo: "The customer academy includes five services, from onboarding to measurement",
      texto: "Items marked “per project” are defined with you and written into the proposal.",
      items: [
        { titulo: "Onboarding by role", texto: "New customers learn on their own, and your customer success team handles the cases that need a person.", puntos: ["The buyer: what result your product delivers", "The admin: setup and the most common issues", "The user: the features they need for their work"] },
        { titulo: "Product adoption", texto: "Each learning path starts from what the customer needs to achieve with your product.", puntos: ["Paths to the features that deliver value", "A short module for each new release", "A reminder when the customer stalls"] },
        { titulo: "Product certification", texto: `POK issues the credential when the customer's evidence is approved. ${link("/certification", "See credentials with POK")}.`, puntos: ["The customer shares it on LinkedIn with your brand", "Anyone can verify it in seconds"] },
        { titulo: "Weekly report by account", texto: "It is what companies ask us for most: 13 of 20 companies that asked us for a proposal want to know who is progressing.", puntos: ["By person, account and program", "Email reminders, plus WhatsApp (per project)", "Your team sees which account needs a call"] },
        { etiqueta: PP, titulo: "Indicator measurement", texto: "We cross-reference each account's progress with your indicator, such as renewal, and compare trained customers with the rest." },
      ],
    },
    {
      t: "fila",
      id: "education-led-growth",
      kicker: "Education-Led Growth",
      titulo: "We measure what adoption produces, such as account renewal",
      texto: `Our thesis is that customers who learn to use your product adopt more of it and renew more. That is why we agree on the indicator with you from the planning phase, using the ${link("/merahki-model", "merahki model")}.`,
      puntos: [
        "<strong>The signal:</strong> the customer uses the features they learned.",
        "<strong>The indicator:</strong> what that use produces, such as account renewal or fewer support requests.",
        "<strong>The comparison (per project):</strong> trained customers against the rest at 30, 60 and 90 days.",
      ],
      medio: { tipo: "video", src: `${V}/fase-7-720.mp4`, poster: `${V}/fase-7-poster.webp`, alt: "Example results report with the indicator against its target, the learning gap before and after, and the chain of evidence from level 1 to 4", pie: "Sample data." },
      invertir: true,
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These are the questions we hear most about Customer Education",
      items: [
        { q: "What is Customer Education?", a: "It is the training a company gives its customers so they use its product well. It covers onboarding, learning paths by role, courses for each new release and product certification." },
        { q: "What is Education-Led Growth?", a: "It is the thesis that customer training works as a growth channel. Customers who learn to use the product adopt more of it and renew more. That is why every merahki.ai program starts from a business indicator." },
        { q: "Does Customer Education include product adoption?", a: "Yes. Adoption is one of the goals of the academy, along with onboarding and certification. All three come with the same weekly report." },
        { q: "Do we have to build the full academy at once?", a: "No. We recommend starting with one learning path and comparing trained customers with the rest. The academy grows when the data justifies it." },
        { q: "Who provides the content?", a: "Your company does. It provides its product material and its experts approve it. merahki.ai adapts it, produces it and runs it. The content, the design and the brand belong to your company." },
        { q: "Which platform does the academy run on?", a: "It depends on what you already use. It runs on your platform or in the merahki.ai LMS, under your brand. Your customers, your team and your partners each get separate learning paths with their own data." },
        { q: "Does it connect to our CRM?", a: "Yes, when the program needs it. Your team then sees each account's progress. The scope of the integration goes in the proposal." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first learning path of your customer academy can be ready in about eight weeks",
    texto: "Tell us what your customers need to achieve with your product and which indicator you want to move. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design your program." },
      { title: "Proposal in days", desc: "With scope, deliverables and timeline." },
      { title: "No list price", desc: "Pricing depends on scope and goes in the proposal." },
    ],
  },
};
