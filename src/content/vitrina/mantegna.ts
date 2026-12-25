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
// Las capturas terminadas en «-cerca» son recortes de las completas, para que el texto se lea en celular.
// Con la plataforma en línea sale «El tablero» de la subnavegación: a 1024 px solo caben seis enlaces en una línea.
// Segunda vuelta (25-dic-2026, auditoría de claridad): la página abre con el problema y «Cómo funciona», la plataforma sube
// al tercer lugar, la práctica queda en una sola sección con sus pantallas y entran el antes y después y las preguntas.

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
      reproductor: { completo: SONIDO, poster: PORTADA.foto, boton: "Ver el video de 2 minutos", descripcion: "Video de merahki Mantegna: la práctica en el visor, el resultado por conducta, el estudio de cinco pasos y el tablero" },
    },
    plataforma: { url: PLATAFORMA, probar: "Recorrer la plataforma aquí", abrir: "Abrir la plataforma en otra pestaña", marco: "Plataforma de merahki Mantegna" },
    subnav: [
      { href: "#como-funciona", texto: "Cómo funciona" },
      { href: "#plataforma", texto: "La plataforma" },
      { href: "#practica", texto: "La práctica" },
      { href: "#estudio", texto: "El estudio" },
      ...(PLATAFORMA ? [] : [{ href: "#tablero", texto: "El tablero" }]),
      { href: "#implementacion", texto: "Implementación" },
      { href: "#preguntas", texto: "Preguntas" },
    ],
    resaltar: ["Cada persona conversa por voz con un personaje en un visor Meta Quest", "Mide lo que la persona dice y hace", "Una persona de tu organización los aprueba antes de publicar"],
    orden: [
      { t: "bloque", tipo: "problema" },
      { t: "bloque", tipo: "pasos", n: 0 },
      {
        t: "probar", id: "plataforma", kicker: "La plataforma",
        titulo: "Recorre la plataforma aquí: la práctica con Carolina, el resultado, el tablero y el estudio",
        texto: "Empieza por la práctica. Conversa con Carolina, mira el resultado por conducta, abre el tablero y crea un escenario en el estudio.",
        pantalla: { src: PANTALLA("man-inicio"), alt: "Entrada de la plataforma de merahki Mantegna con sus tres secciones: estudio, práctica y tablero" },
        celular: { src: PANTALLA("man-celular-inicio"), alt: "Entrada de la plataforma de merahki Mantegna en el celular" },
      },
      {
        t: "galeria",
        id: "practica",
        kicker: "La práctica",
        titulo: "La persona practica una situación de su trabajo de tres maneras y recibe su resultado",
        texto: "Cada escenario dura entre 5 y 12 minutos y combina un entorno, de uno a tres personajes, una situación y una rúbrica.",
        items: [
          { img: { src: PANTALLA("man-abierta-cerca"), alt: "Conversación abierta con Carolina, una conductora angustiada después de un choque: la escena y lo que la persona en entrenamiento le dice en ese turno" }, titulo: "Conversación abierta", texto: "La persona habla con sus palabras y Carolina le responde por voz. Carolina llega angustiada y su ánimo cambia según lo que la persona le dice." },
          { img: { src: PANTALLA("man-guiada-cerca"), alt: "Conversación guiada: Carolina habla y la persona escoge entre tres respuestas" }, titulo: "Conversación guiada", texto: "En cada turno hay tres respuestas, y el ánimo de Carolina cambia con la que la persona escoge. Cada respuesta queda como evidencia." },
          { img: { src: PANTALLA("man-observacion-cerca"), alt: "Observación del sitio de un accidente de tránsito, con dos puntos señalados de cuatro" }, titulo: "Observación", texto: "La persona recorre el sitio del accidente y señala lo que está mal o lo que falta." },
          { img: { src: PANTALLA("man-resultado-cerca"), alt: "Resultado de una conducta de ser: nivel 4, «Valida la angustia de la clienta antes de pedir datos», con la frase de la conversación que lo sustenta" }, titulo: "Resultado por conducta", texto: "Cada conducta tiene su nivel y la frase de la conversación que lo sustenta." },
        ],
      },
      { t: "bloque", tipo: "funciones", n: 0, iconos: ["catalogo", "ruta", "persona", "fuente"] },
      { t: "bloque", tipo: "nota", n: 0 },
      { t: "bloque", tipo: "tabla" },
      {
        t: "revelar",
        pantalla: { src: PANTALLA("man-estudio"), alt: "Paso 3 del estudio: el protocolo cargado, el botón para redactar con inteligencia artificial y el guion del escenario listo para revisar" },
      },
      {
        t: "galeria",
        id: "tablero",
        kicker: "El tablero",
        titulo: "El tablero muestra quién practicó y con qué resultado, por persona y por área",
        texto: "Sirve para formar y para decidir qué entrenar. Los resultados se descargan en Excel y se conectan por API con los sistemas de tu organización.",
        items: [
          { img: { src: PANTALLA("man-tablero-cerca"), alt: "Tabla del tablero con cada área: cuántas personas practicaron, su resultado en saber, hacer y ser, y el promedio" }, titulo: "Resultados por área", texto: "Cuántas personas practicaron, con qué resultado promedio y cómo va cada área en saber, hacer y ser." },
          { img: { src: PANTALLA("man-persona-cerca"), alt: "Detalle de una persona con sus prácticas y la frase que sustenta cada conducta" }, titulo: "Detalle de cada persona", texto: "Sus prácticas, el nivel de cada conducta y la frase que lo sustenta." },
          { img: { src: PANTALLA("man-escenarios"), alt: "Lista de escenarios del universo con su estado: publicado, en calibración o borrador" }, titulo: "Escenarios de tu universo", texto: "Cada escenario con su estado: publicado, en calibración o borrador." },
        ],
      },
      {
        t: "mosaico",
        id: "implementacion",
        kicker: "La implementación",
        titulo: "En diez semanas recibes tu universo, la plataforma en tus visores y tu equipo capacitado",
        items: [
          { t: "cifra", icono: "calendario", valor: "10", texto: "semanas desde el levantamiento hasta la salida a producción" },
          { t: "texto", icono: "capas", titulo: "Tu universo", texto: "Los entornos, los personajes y los objetos de tu operación. Cada escenario se arma con esas piezas." },
          { t: "texto", icono: "cuenta", titulo: "Licencia mensual", texto: "Empieza con la plataforma en producción. Cubre el uso, el alojamiento, el soporte y las actualizaciones, con escenarios y participantes sin tope dentro de tu universo." },
          { t: "texto", icono: "escudo", titulo: "Tus escenarios son tuyos", texto: "Los escenarios, los guiones, las rúbricas y los datos pertenecen a tu organización." },
        ],
      },
      { t: "bloque", tipo: "pasos", n: 1 },
      { t: "bloque", tipo: "preguntas" },
    ],
  },
  en: {
    nombre: "merahki Mantegna",
    soloReunion: true,
    portada: {
      ...PORTADA,
      alt: "A person wearing a virtual reality headset practices a conversation in a training room",
      reproductor: { completo: SONIDO, poster: PORTADA.foto, boton: "Watch the 2-minute video", descripcion: "merahki Mantegna video: the practice in the headset, the result by behavior, the five-step studio and the dashboard (in Spanish)" },
    },
    plataforma: { url: PLATAFORMA, probar: "Explore the platform here", abrir: "Open the platform in a new tab", marco: "merahki Mantegna platform (in Spanish)" },
    subnav: [
      { href: "#how-it-works", texto: "How it works" },
      { href: "#platform", texto: "The platform" },
      { href: "#practice", texto: "The practice" },
      { href: "#studio", texto: "The studio" },
      ...(PLATAFORMA ? [] : [{ href: "#dashboard", texto: "The dashboard" }]),
      { href: "#implementation", texto: "Implementation" },
      { href: "#questions", texto: "Questions" },
    ],
    resaltar: ["Each person talks with a character by voice in a Meta Quest headset", "It measures what the person says and does", "A person in your organization approves them before publishing"],
    orden: [
      { t: "bloque", tipo: "problema" },
      { t: "bloque", tipo: "pasos", n: 0 },
      {
        t: "probar", id: "platform", kicker: "The platform",
        titulo: "Explore the platform here: the practice with Carolina, the result, the dashboard and the studio",
        texto: "Start with the practice. Talk with Carolina, see the result for each behavior, open the dashboard and create a scenario in the studio. The platform is in Spanish.",
        pantalla: { src: PANTALLA("man-inicio"), alt: "Home of the merahki Mantegna platform with its three sections: studio, practice and dashboard (in Spanish)" },
        celular: { src: PANTALLA("man-celular-inicio"), alt: "Home of the merahki Mantegna platform on a phone (in Spanish)" },
      },
      {
        t: "galeria",
        id: "practice",
        kicker: "The practice",
        titulo: "The person practices a situation from their job in three ways and receives a result",
        texto: "Each scenario lasts 5 to 12 minutes and combines an environment, one to three characters, a situation and a rubric.",
        pie: "Screens in Spanish.",
        items: [
          { img: { src: PANTALLA("man-abierta-cerca"), alt: "Open conversation with Carolina, a driver distressed after a crash: the scene and what the person in training says in that turn (screen in Spanish)" }, titulo: "Open conversation", texto: "The person speaks in their own words and Carolina answers by voice. Carolina arrives distressed and her mood changes with what the person says." },
          { img: { src: PANTALLA("man-guiada-cerca"), alt: "Guided conversation: Carolina speaks and the person chooses between three answers (screen in Spanish)" }, titulo: "Guided conversation", texto: "Each turn offers three answers, and Carolina's mood changes with the one the person chooses. Each answer is recorded as evidence." },
          { img: { src: PANTALLA("man-observacion-cerca"), alt: "Observation of the site of a traffic accident, with two of four points marked (screen in Spanish)" }, titulo: "Observation", texto: "The person walks through the accident site and points out what is wrong or what is missing." },
          { img: { src: PANTALLA("man-resultado-cerca"), alt: "Result for one attitude: level 4, “Acknowledges the customer's distress before asking for data”, with the sentence from the conversation that supports it (screen in Spanish)" }, titulo: "Result by behavior", texto: "Each behavior has its level and the sentence from the conversation that supports it." },
        ],
      },
      { t: "bloque", tipo: "funciones", n: 0, iconos: ["catalogo", "ruta", "persona", "fuente"] },
      { t: "bloque", tipo: "nota", n: 0 },
      { t: "bloque", tipo: "tabla" },
      {
        t: "revelar",
        pantalla: { src: PANTALLA("man-estudio"), alt: "Step 3 of the studio: the uploaded protocol, the button to draft with artificial intelligence and the scenario script ready for review (screen in Spanish)" },
      },
      {
        t: "galeria",
        id: "dashboard",
        kicker: "The dashboard",
        titulo: "The dashboard shows who practiced and with what result, by person and by area",
        texto: "It is used to train and to decide what to train next. Results download to Excel and connect by API with your organization's systems.",
        pie: "Screens in Spanish.",
        items: [
          { img: { src: PANTALLA("man-tablero-cerca"), alt: "Dashboard table with each area: how many people practiced, their result in knowledge, skills and attitudes, and the average (screen in Spanish)" }, titulo: "Results by area", texto: "How many people practiced, with what average result and how each area is doing in knowledge, skills and attitudes." },
          { img: { src: PANTALLA("man-persona-cerca"), alt: "Detail of one person with their practices and the sentence that supports each behavior (screen in Spanish)" }, titulo: "Detail for each person", texto: "Their practices, the level of each behavior and the sentence that supports it." },
          { img: { src: PANTALLA("man-escenarios"), alt: "List of the universe's scenarios with their status: published, in calibration or draft (screen in Spanish)" }, titulo: "Your universe's scenarios", texto: "Each scenario with its status: published, in calibration or draft." },
        ],
      },
      {
        t: "mosaico",
        id: "implementation",
        kicker: "The implementation",
        titulo: "In ten weeks you receive your universe, the platform on your headsets and your trained team",
        items: [
          { t: "cifra", icono: "calendario", valor: "10", texto: "weeks from discovery to production" },
          { t: "texto", icono: "capas", titulo: "Your universe", texto: "The environments, characters and objects of your operation. Each scenario is built with those pieces." },
          { t: "texto", icono: "cuenta", titulo: "Monthly license", texto: "It starts with the platform in production. It covers use, hosting, support and updates, with no cap on scenarios or participants within your universe." },
          { t: "texto", icono: "escudo", titulo: "Your scenarios are yours", texto: "The scenarios, the scripts, the rubrics and the data belong to your organization." },
        ],
      },
      { t: "bloque", tipo: "pasos", n: 1 },
      { t: "bloque", tipo: "preguntas" },
    ],
  },
};
