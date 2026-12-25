import type { Pagina } from "./types";

// merahki Mantegna in English (24-dic-2026). Espejo de merahki-mantegna-es.ts: mismas reglas (producto terminado, sin
// clientes, sin precios, Meta Quest en texto).

export const pagina: Pagina = {
  clave: "merahki-mantegna",
  lang: "en",
  path: "/merahki-mantegna",
  altPath: "/es/merahki-mantegna",
  seo: {
    title: "merahki Mantegna: virtual reality training with artificial intelligence | merahki.ai",
    description: "Virtual reality training platform with artificial intelligence. Each person practices a situation from their job in a Meta Quest headset, talks with a character by voice and receives a result for each behavior in knowledge, skills and attitudes.",
  },
  servicio: { nombre: "merahki Mantegna", tipo: "Virtual reality training with artificial intelligence", audiencia: "Companies" },
  hero: {
    kicker: "merahki Mantegna",
    titulo: "merahki Mantegna is the virtual reality training platform with artificial intelligence for companies that want to measure how their teams apply knowledge, skills and attitudes in real work situations",
    subtitulo: "Your training team builds each scenario in a web studio. Each person lives it in a Meta Quest headset and talks with a character by voice. The dashboard records what they did and how they did it against a rubric.",
  },
  bloques: [
    {
      t: "funciones",
      id: "practice",
      kicker: "The practice",
      titulo: "The person puts on the headset, enters a situation from their job and practices it in three ways",
      texto: "Each scenario lasts 5 to 12 minutes and combines an environment, one to three characters, a situation and a rubric.",
      columnas: 3,
      items: [
        { titulo: "Open conversation", texto: "The person speaks in their own words and the character answers by voice. The character arrives calm, rushed, upset, distressed or distrustful, and their mood changes with what the person says." },
        { titulo: "Guided conversation", texto: "The person chooses between options at each turn. Each option moves the character's mood and is recorded as evidence in the result." },
        { titulo: "Observation", texto: "The person walks through the scene and points out what is wrong or what is missing." },
      ],
    },
    {
      t: "funciones",
      id: "measurement",
      kicker: "What is measured",
      titulo: "Each practice ends with a result for each behavior in knowledge, skills and attitudes, with the sentence that supports it",
      texto: "The assessment compares what the person said and did with your organization's rubric. Each rubric has up to six observable behaviors, with four described levels. It measures what the person says and does, and it does not analyze the face, the voice or biometric data.",
      columnas: 4,
      items: [
        { titulo: "Knowledge", texto: "What the person knows and explains.", puntos: ["“Explains what information is needed to register the case”"] },
        { titulo: "Skills", texto: "What they do and in what order.", puntos: ["“Asks first whether anyone is injured and whether she is in a safe place”"] },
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
      t: "fila",
      id: "studio",
      kicker: "The studio",
      titulo: "Your training team creates each scenario from the browser in five steps",
      texto: "Artificial intelligence drafts the script and the rubric from the protocol your team uploads, and a person in your organization approves them before publishing. Publishing a new scenario does not require reinstalling anything on the headsets.",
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
      t: "funciones",
      id: "requirements",
      kicker: "What you need",
      titulo: "Your organization provides the headsets, the wifi and one protocol per situation",
      columnas: 3,
      items: [
        { titulo: "Meta Quest 3 or 3S headsets", texto: "They are standalone headsets. The app runs on the headset and receives each scenario you publish." },
        { titulo: "Wifi at the practice site", texto: "With the platform's domains enabled on your organization's network." },
        { titulo: "One protocol per situation", texto: "Your organization provides the situation, the protocol and the assessment criteria. With that, artificial intelligence drafts the script and the rubric." },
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
