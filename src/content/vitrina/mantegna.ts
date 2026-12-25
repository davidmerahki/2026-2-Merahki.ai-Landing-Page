import type { Vitrina } from "./types";
const PANTALLA = (n: string) => `/paginas/ecosistema/mantegna/${n}.webp`;

// merahki Mantegna en modo oscuro (24-dic-2026). Los textos de los bloques están en src/content/paginas/merahki-mantegna-*.ts.
// Regla de David del 24-dic-2026: el producto se muestra terminado. Aquí no va ningún aviso de muestra, ni «demo», ni
// «datos de ejemplo», ni «imagen ilustrativa», ni clientes. Por eso la página usa su propia plataforma y sus propios rótulos
// (plataforma), y no entra en src/content/ecosistema.ts, que es el recorrido del estudiante de las instituciones educativas.
//
// Video de la portada: public/videos se sirve como inmutable un año. Si el video cambia, cambia el nombre del archivo.
//   man-portada-…  1280 × 720, sin pista de audio: corre solo, en silencio y en bucle.
//   man-sonido-…   1280 × 720, con locución y música: se carga cuando la persona hace clic.
// Plataforma en el navegador: NEXT_PUBLIC_MANTEGNA_URL trae la dirección de la versión de producto (sin nombre de cliente).
// Mientras no esté definida, la sección «La plataforma» no se pinta y su enlace sale de la subnavegación.

const V = "241226";
const PORTADA = {
  video: `/videos/ecosistema/man-portada-${V}.mp4`,
  foto: "/paginas/ecosistema/fotos/man-poster.webp",
  fotoMovil: "/paginas/ecosistema/fotos/man-poster.webp",
};
const SONIDO = `/videos/ecosistema/man-sonido-${V}.mp4`;
const PLATAFORMA = process.env.NEXT_PUBLIC_MANTEGNA_URL?.replace(/\/$/, "") || null;

export const vitrina: Record<"es" | "en", Vitrina> = {
  es: {
    nombre: "merahki Mantegna",
    soloReunion: true,
    portada: {
      ...PORTADA,
      alt: "Una persona con un visor de realidad virtual practica una conversación en una sala de formación",
      reproductor: { completo: SONIDO, poster: PORTADA.foto, boton: "Ver el video con sonido", descripcion: "Video de merahki Mantegna: la práctica en el visor, el resultado por conducta, el estudio de cinco pasos y el tablero" },
    },
    plataforma: { url: PLATAFORMA, probar: "Recorrer la plataforma aquí", abrir: "Abrir la plataforma en otra pestaña", marco: "Plataforma de merahki Mantegna" },
    subnav: [
      { href: "#practica", texto: "La práctica" },
      { href: "#medicion", texto: "Lo que se mide" },
      { href: "#estudio", texto: "El estudio" },
      { href: "#tablero", texto: "El tablero" },
      { href: "#implementacion", texto: "Implementación" },
      { href: "#plataforma", texto: "La plataforma" },
    ],
    resaltar: ["Cada persona lo vive en un visor Meta Quest y conversa por voz con un personaje", "Mide lo que la persona dice y hace", "una persona de tu organización los aprueba antes de publicar"],
    orden: [
      { t: "bloque", tipo: "funciones", n: 0, iconos: ["chat", "lista", "alerta"] },
      {
        t: "galeria",
        kicker: "En el visor",
        titulo: "La persona conversa con el personaje, escoge entre opciones o revisa la escena, y al terminar recibe su resultado",
        items: [
          { img: { src: PANTALLA("man-abierta"), alt: "Conversación abierta con Carolina, una conductora angustiada después de un choque: la escena, el ánimo del personaje y la transcripción de cada turno" }, titulo: "Conversación abierta", texto: "La persona habla con sus palabras y Carolina le responde por voz. La transcripción queda turno por turno." },
          { img: { src: PANTALLA("man-guiada"), alt: "Conversación guiada: Carolina habla y la persona escoge entre tres respuestas" }, titulo: "Conversación guiada", texto: "En cada turno hay tres respuestas, y el ánimo de Carolina cambia con la que la persona escoge." },
          { img: { src: PANTALLA("man-observacion"), alt: "Observación del sitio de un accidente de tránsito, con dos puntos señalados de cuatro" }, titulo: "Observación", texto: "La persona recorre el sitio del accidente y señala lo que está mal o lo que falta." },
          { img: { src: PANTALLA("man-resultado"), alt: "Resultado por conducta en saber, hacer y ser, con el nivel de cada conducta y la frase de la conversación que lo sustenta" }, titulo: "Resultado por conducta", texto: "Cada conducta tiene su nivel y la frase de la conversación que lo sustenta." },
        ],
      },
      { t: "bloque", tipo: "funciones", n: 1, iconos: ["catalogo", "ruta", "persona", "fuente"] },
      { t: "bloque", tipo: "nota", n: 0 },
      {
        t: "revelar",
        pantalla: { src: PANTALLA("man-estudio"), alt: "Paso 3 del estudio: el protocolo cargado, el botón para redactar con inteligencia artificial y el guion del escenario listo para revisar" },
      },
      {
        t: "galeria",
        id: "tablero",
        kicker: "El tablero",
        titulo: "El tablero muestra quién hizo cada escenario, cuándo y con qué resultado, por persona y por área",
        texto: "Sirve para formar y para decidir qué entrenar. Los resultados se descargan en Excel y se conectan por API con los sistemas de tu organización.",
        items: [
          { img: { src: PANTALLA("man-tablero"), alt: "Tablero con las personas que practicaron, las prácticas registradas, el resultado promedio y el resultado por área y por conducta" }, titulo: "Resultados por escenario y por área", texto: "Cuántas personas practicaron, con qué resultado promedio y cómo va cada área en saber, hacer y ser." },
          { img: { src: PANTALLA("man-persona"), alt: "Detalle de una persona con sus tres prácticas y la frase que sustenta cada conducta" }, titulo: "Detalle de cada persona", texto: "Sus prácticas, el nivel de cada conducta y la frase que lo sustenta." },
          { img: { src: PANTALLA("man-escenarios"), alt: "Lista de escenarios del universo con su estado: publicado, en calibración o borrador" }, titulo: "Escenarios de tu universo", texto: "Cada escenario con su estado: publicado, en calibración o borrador." },
        ],
      },
      {
        t: "mosaico",
        id: "implementacion",
        kicker: "La implementación",
        titulo: "En diez semanas tu organización recibe su universo, la plataforma en sus visores y su equipo capacitado",
        items: [
          { t: "cifra", icono: "calendario", valor: "10 semanas", texto: "desde el levantamiento hasta la salida a producción" },
          { t: "texto", icono: "capas", titulo: "Tu universo", texto: "Los entornos, los personajes y los objetos de tu operación. Cada escenario se arma con esas piezas." },
          { t: "texto", icono: "lista", titulo: "Tus primeros escenarios", texto: "Los creamos con tu equipo de formación durante la implementación." },
          { t: "texto", icono: "conexion", titulo: "La plataforma en tus visores", texto: "Queda instalada y recibe cada escenario que publicas desde el estudio." },
          { t: "texto", icono: "grupo", titulo: "Tu equipo capacitado", texto: "Las personas que crean escenarios aprenden a usar el estudio." },
          { t: "texto", icono: "cuenta", titulo: "Licencia mensual", texto: "Empieza con la plataforma en producción. Cubre el uso, el alojamiento, el soporte y las actualizaciones, con escenarios y participantes sin tope dentro de tu universo." },
          { t: "texto", icono: "escudo", titulo: "Tus escenarios son tuyos", texto: "Los escenarios, los guiones, las rúbricas y los datos pertenecen a tu organización." },
        ],
      },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "funciones", n: 2, iconos: ["persona", "conexion", "fuente"] },
      {
        t: "probar", id: "plataforma", kicker: "La plataforma",
        titulo: "La plataforma de merahki Mantegna se recorre en el navegador: el estudio, la práctica y el tablero",
        texto: "Crea un escenario en el estudio, vive la conversación con Carolina y revisa el resultado en el tablero.",
        pantalla: { src: PANTALLA("man-inicio"), alt: "Entrada de la plataforma de merahki Mantegna con sus tres secciones: estudio, práctica y tablero" },
        celular: { src: PANTALLA("man-celular-inicio"), alt: "Entrada de la plataforma de merahki Mantegna en el celular" },
      },
    ],
  },
  en: {
    nombre: "merahki Mantegna",
    soloReunion: true,
    portada: {
      ...PORTADA,
      alt: "A person wearing a virtual reality headset practices a conversation in a training room",
      reproductor: { completo: SONIDO, poster: PORTADA.foto, boton: "Watch the video with sound", descripcion: "merahki Mantegna video: the practice in the headset, the result by behavior, the five-step studio and the dashboard (in Spanish)" },
    },
    plataforma: { url: PLATAFORMA, probar: "Explore the platform here", abrir: "Open the platform in a new tab", marco: "merahki Mantegna platform (in Spanish)" },
    subnav: [
      { href: "#practice", texto: "The practice" },
      { href: "#measurement", texto: "What is measured" },
      { href: "#studio", texto: "The studio" },
      { href: "#dashboard", texto: "The dashboard" },
      { href: "#implementation", texto: "Implementation" },
      { href: "#platform", texto: "The platform" },
    ],
    resaltar: ["Each person lives it in a Meta Quest headset and talks with a character by voice", "It measures what the person says and does", "a person in your organization approves them before publishing"],
    orden: [
      { t: "bloque", tipo: "funciones", n: 0, iconos: ["chat", "lista", "alerta"] },
      {
        t: "galeria",
        kicker: "In the headset",
        titulo: "The person talks with the character, chooses between options or reviews the scene, and receives a result at the end",
        pie: "Screens in Spanish.",
        items: [
          { img: { src: PANTALLA("man-abierta"), alt: "Open conversation with Carolina, a driver distressed after a crash: the scene, the character's mood and the transcript of each turn (screen in Spanish)" }, titulo: "Open conversation", texto: "The person speaks in their own words and Carolina answers by voice. The transcript is kept turn by turn." },
          { img: { src: PANTALLA("man-guiada"), alt: "Guided conversation: Carolina speaks and the person chooses between three answers (screen in Spanish)" }, titulo: "Guided conversation", texto: "Each turn offers three answers, and Carolina's mood changes with the one the person chooses." },
          { img: { src: PANTALLA("man-observacion"), alt: "Observation of the site of a traffic accident, with two of four points marked (screen in Spanish)" }, titulo: "Observation", texto: "The person walks through the accident site and points out what is wrong or what is missing." },
          { img: { src: PANTALLA("man-resultado"), alt: "Result by behavior in knowledge, skills and attitudes, with the level of each behavior and the sentence from the conversation that supports it (screen in Spanish)" }, titulo: "Result by behavior", texto: "Each behavior has its level and the sentence from the conversation that supports it." },
        ],
      },
      { t: "bloque", tipo: "funciones", n: 1, iconos: ["catalogo", "ruta", "persona", "fuente"] },
      { t: "bloque", tipo: "nota", n: 0 },
      {
        t: "revelar",
        pantalla: { src: PANTALLA("man-estudio"), alt: "Step 3 of the studio: the uploaded protocol, the button to draft with artificial intelligence and the scenario script ready for review (screen in Spanish)" },
      },
      {
        t: "galeria",
        id: "dashboard",
        kicker: "The dashboard",
        titulo: "The dashboard shows who completed each scenario, when and with what result, by person and by area",
        texto: "It is used to train and to decide what to train next. Results download to Excel and connect by API with your organization's systems.",
        pie: "Screens in Spanish.",
        items: [
          { img: { src: PANTALLA("man-tablero"), alt: "Dashboard with the people who practiced, the practices recorded, the average result and the result by area and by behavior (screen in Spanish)" }, titulo: "Results by scenario and by area", texto: "How many people practiced, with what average result and how each area is doing in knowledge, skills and attitudes." },
          { img: { src: PANTALLA("man-persona"), alt: "Detail of one person with their three practices and the sentence that supports each behavior (screen in Spanish)" }, titulo: "Detail for each person", texto: "Their practices, the level of each behavior and the sentence that supports it." },
          { img: { src: PANTALLA("man-escenarios"), alt: "List of the universe's scenarios with their status: published, in calibration or draft (screen in Spanish)" }, titulo: "Your universe's scenarios", texto: "Each scenario with its status: published, in calibration or draft." },
        ],
      },
      {
        t: "mosaico",
        id: "implementation",
        kicker: "The implementation",
        titulo: "In ten weeks your organization receives its universe, the platform on its headsets and its team trained",
        items: [
          { t: "cifra", icono: "calendario", valor: "10 weeks", texto: "from discovery to production" },
          { t: "texto", icono: "capas", titulo: "Your universe", texto: "The environments, characters and objects of your operation. Each scenario is built with those pieces." },
          { t: "texto", icono: "lista", titulo: "Your first scenarios", texto: "We create them with your training team during the implementation." },
          { t: "texto", icono: "conexion", titulo: "The platform on your headsets", texto: "It is installed and receives each scenario you publish from the studio." },
          { t: "texto", icono: "grupo", titulo: "Your team trained", texto: "The people who create scenarios learn to use the studio." },
          { t: "texto", icono: "cuenta", titulo: "Monthly license", texto: "It starts with the platform in production. It covers use, hosting, support and updates, with no cap on scenarios or participants within your universe." },
          { t: "texto", icono: "escudo", titulo: "Your scenarios are yours", texto: "The scenarios, the scripts, the rubrics and the data belong to your organization." },
        ],
      },
      { t: "bloque", tipo: "pasos" },
      { t: "bloque", tipo: "funciones", n: 2, iconos: ["persona", "conexion", "fuente"] },
      {
        t: "probar", id: "platform", kicker: "The platform",
        titulo: "The merahki Mantegna platform can be explored in the browser: the studio, the practice and the dashboard",
        texto: "Create a scenario in the studio, live the conversation with Carolina and review the result in the dashboard. The platform is in Spanish.",
        pantalla: { src: PANTALLA("man-inicio"), alt: "Home of the merahki Mantegna platform with its three sections: studio, practice and dashboard (in Spanish)" },
        celular: { src: PANTALLA("man-celular-inicio"), alt: "Home of the merahki Mantegna platform on a phone (in Spanish)" },
      },
    ],
  },
};
