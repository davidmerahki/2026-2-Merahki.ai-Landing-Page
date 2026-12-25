import type { Pagina } from "./types";

// merahki Mantegna (24-dic-2026): versión en inglés de merahki-mantegna-es.ts. Mismas reglas.
// Segunda vuelta (25-dic-2026, auditoría de claridad): el título dice lo que logra la empresa y la definición baja al subtítulo.
// Saber, hacer y ser se traducen como knowledge, skills and attitudes.

export const pagina: Pagina = {
  clave: "merahki-mantegna",
  lang: "en",
  path: "/merahki-mantegna",
  altPath: "/es/merahki-mantegna",
  seo: {
    title: "merahki Mantegna: virtual reality training with artificial intelligence | merahki.ai",
    description: "Train your team for the difficult situations of their job. Each person practices in a Meta Quest headset, talks with a character by voice and receives a result for each behavior in knowledge, skills and attitudes.",
  },
  servicio: { nombre: "merahki Mantegna", tipo: "Virtual reality training with artificial intelligence", audiencia: "Companies" },
  hero: {
    kicker: "merahki Mantegna · For companies",
    titulo: "Train your team for the difficult situations of their job and measure how each person responds",
    subtitulo: "merahki Mantegna is the virtual reality training platform with artificial intelligence. Each person talks with a character by voice in a Meta Quest headset and receives a result for each behavior.",
    transicion: { texto: "See how it works", href: "#how-it-works" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "The problem",
      titulo: "A course shows who passed, but not how each person responds in a real situation",
      texto: "Nobody should face a difficult situation for the first time in front of a real customer.",
      items: [
        { titulo: "The first time happens with a real customer", texto: "The person knows the protocol but has never said it out loud to someone upset or distressed. They rehearse it on the day it happens." },
        { titulo: "Role play does not reach everyone", texto: "Practicing among colleagues needs a facilitator and takes the team out of the operation. It also changes with whoever plays the customer." },
        { titulo: "The test measures what the person remembers", texto: "The quiz at the end of the course says who passed. It does not show what the person does or how they treat the other person." },
        { titulo: "Training answers with an attendance list", texto: "Management asks whether the team is ready. Your area knows who attended, but not which behavior to reinforce or in which team." },
      ],
    },
    {
      t: "pasos",
      id: "how-it-works",
      kicker: "How it works",
      titulo: "Each person practices, receives a result and your team decides what to train next",
      texto: "The video at the top of the page shows these four steps in two minutes.",
      items: [
        { nivel: "Step 1", titulo: "The practice", texto: "The person puts on the headset and enters a situation from their job. They talk by voice with a character who arrives upset, distressed or rushed." },
        { nivel: "Step 2", titulo: "The result", texto: "At the end they see their level for each behavior in knowledge, skills and attitudes, with the sentence from the conversation that supports it." },
        { nivel: "Step 3", titulo: "The dashboard", texto: "Your training team sees who practiced and with what result, by person and by area. With that it decides what to reinforce." },
        { nivel: "Step 4", titulo: "The studio", texto: "Your team creates the next scenario from the browser. It uploads the protocol, reviews the script and the rubric, and publishes it to the headsets." },
      ],
    },
    {
      t: "funciones",
      id: "measurement",
      kicker: "What is measured",
      titulo: "Each practice ends with a result for each behavior, with the sentence that supports it",
      texto: "The assessment compares what the person said and did with your organization's rubric. Each rubric has up to six observable behaviors, with four described levels. It measures what the person says and does, and it does not analyze the face, the voice or biometric data.",
      columnas: 4,
      items: [
        { titulo: "Knowledge", texto: "What the person knows and explains.", puntos: ["“Explains what information is needed to register the case”"] },
        { titulo: "Skills", texto: "What they do and in what order.", puntos: ["“Confirms the location before asking for the vehicle's details”"] },
        { titulo: "Attitudes", texto: "How they treat the other person.", puntos: ["“Acknowledges the customer's distress before asking for data”"] },
        { titulo: "The evidence", texto: "Each result quotes the sentence from the conversation that supports it, and critical errors in the protocol are flagged." },
      ],
    },
    {
      t: "nota",
      titulo: "Personal data",
      html: "Each person authorizes the processing of their data before their first session. The transcript and the result are stored, and the audio is not. Your organization's data is kept separate from any other organization's.",
    },
    {
      t: "tabla",
      kicker: "Before and after",
      titulo: "What changes when your team practices with merahki Mantegna",
      cabecera: ["Today", "With merahki Mantegna"],
      filas: [
        ["The person says the protocol for the first time to a real customer.", "They practice it beforehand, as many times as they need, with a character who reacts to what they say."],
        ["Role play changes with whoever plays the customer.", "Each person lives the same situation and is assessed with the same rubric."],
        ["The assessment is a quiz at the end of the course.", "The result shows each behavior in knowledge, skills and attitudes, with the sentence that supports it."],
        ["Training reports who attended.", "The dashboard shows who practiced and with what result, by person and by area."],
        ["Each new situation is a separate project.", "Your team creates and publishes the scenario from the browser, without reinstalling anything on the headsets."],
      ],
    },
    {
      t: "fila",
      id: "studio",
      kicker: "The studio",
      titulo: "Your training team creates each scenario from the browser in five steps",
      texto: "Artificial intelligence drafts the script and the rubric from the protocol your team uploads. A person in your organization approves them before publishing. Publishing a new scenario does not require reinstalling anything on the headsets.",
      puntos: [
        "<strong>1. Environment.</strong> The place where the situation happens.",
        "<strong>2. Characters.</strong> One to three, each with a starting mood, a difficulty level, what calms them and what upsets them.",
        "<strong>3. Situation.</strong> The goal, the context, the protocol and the critical errors.",
        "<strong>4. Rubric.</strong> Up to six behaviors in knowledge, skills and attitudes.",
        "<strong>5. Publication.</strong> A test in the browser, five calibration sessions in the headset, approval by a person in charge and publication to the groups.",
      ],
    },
    {
      t: "pasos",
      kicker: "The stages",
      titulo: "The implementation goes from discovery to production in four stages",
      items: [
        { numero: "1", titulo: "Discovery", texto: "We define with your team the situations you want to train, the protocols and the assessment criteria." },
        { numero: "2", titulo: "Your universe and your first scenarios", texto: "We build the environments and characters of your operation, and create the first scenarios with your training team." },
        { numero: "3", titulo: "Installation and training", texto: "The platform is installed on your headsets, and the people who create scenarios learn to use the studio." },
        { numero: "4", titulo: "First group and production", texto: "A group practices the first scenarios, we adjust what they find and the platform opens to all groups." },
      ],
    },
    {
      t: "preguntas",
      id: "questions",
      kicker: "Questions",
      titulo: "What training teams ask before they start",
      items: [
        { q: "What does my organization provide?", a: "Meta Quest 3 or 3S headsets, wifi at the practice site and one protocol for each situation. The headsets are standalone and need no computer. The network must have the platform's domains enabled." },
        { q: "Who creates the scenarios?", a: "Your training team, from the browser. We create the first scenarios with you during the implementation. Artificial intelligence drafts the script and the rubric from your protocol, and a person in your organization approves them before publishing." },
        { q: "How is each person assessed?", a: "With your organization's rubric. Each rubric has up to six behaviors in knowledge, skills and attitudes, with four described levels. The result quotes the sentence from the conversation that supports each level." },
        { q: "What data about people is stored?", a: "The transcript of the conversation and the result. The audio is not stored, and the platform does not analyze the face, the voice or biometric data. Each person authorizes the processing of their data before their first session." },
        { q: "How long does a practice take?", a: "Between 5 and 12 minutes per scenario. The person can repeat it, and each practice is recorded in the dashboard." },
        { q: "How long does the implementation take?", a: "Ten weeks, from discovery to production. In that time your universe, your first scenarios, the platform on your headsets and your trained team are ready." },
        { q: "Who owns the scenarios?", a: "Your organization. The scenarios, the scripts, the rubrics and the data belong to you." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "The first step with merahki Mantegna is a 30-minute meeting",
    texto: "You tell us which situations you want to train, how many people will practice and which headsets you have. We send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You walk through the platform with us." },
      { title: "Implementation in ten weeks", desc: "Your universe, the platform on your headsets and your team trained." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
