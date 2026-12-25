import type { Pagina } from "./types";

// merahki Mantegna (24-dic-2026): entrenamiento en realidad virtual con inteligencia artificial para empresas.
// Regla de David del 24-dic-2026: el producto se muestra terminado, lo que cada organización recibe con su implementación.
// Ningún texto lleva avisos de muestra ni de falta de acabado, y no se nombran clientes, testimonios ni cifras de resultados.
// Título y subtítulo salen del plano del producto. Sin precios. Meta Quest va en texto, sin logo.
// Las frases entre comillas angulares son conductas de una rúbrica de la plataforma.

export const pagina: Pagina = {
  clave: "merahki-mantegna",
  lang: "es",
  path: "/es/merahki-mantegna",
  altPath: "/merahki-mantegna",
  seo: {
    title: "merahki Mantegna: entrenamiento en realidad virtual con inteligencia artificial | merahki.ai",
    description: "Plataforma de entrenamiento en realidad virtual con inteligencia artificial. Cada persona practica en un visor Meta Quest una situación de su trabajo, conversa por voz con un personaje y recibe un resultado por conducta en saber, hacer y ser.",
  },
  servicio: { nombre: "merahki Mantegna", tipo: "Entrenamiento en realidad virtual con inteligencia artificial", audiencia: "Empresas" },
  hero: {
    kicker: "merahki Mantegna",
    titulo: "merahki Mantegna es la plataforma de entrenamiento en realidad virtual con inteligencia artificial para empresas que quieren medir cómo sus equipos aplican conocimientos, habilidades y actitudes en situaciones reales de trabajo",
    subtitulo: "Tu equipo de formación arma cada escenario en un estudio web. Cada persona lo vive en un visor Meta Quest y conversa por voz con un personaje. El tablero registra qué hizo y cómo lo hizo frente a una rúbrica.",
  },
  bloques: [
    {
      t: "funciones",
      id: "practica",
      kicker: "La práctica",
      titulo: "La persona entra con el visor a una situación de su trabajo y la practica de tres maneras",
      texto: "Cada escenario dura entre 5 y 12 minutos y combina un entorno, de uno a tres personajes, una situación y una rúbrica.",
      columnas: 3,
      items: [
        { titulo: "Conversación abierta", texto: "La persona habla con sus palabras y el personaje le responde por voz. El personaje llega tranquilo, apurado, molesto, angustiado o desconfiado, y su ánimo cambia según lo que la persona le dice." },
        { titulo: "Conversación guiada", texto: "La persona escoge entre opciones en cada turno. Cada opción mueve el ánimo del personaje y queda como evidencia en el resultado." },
        { titulo: "Observación", texto: "La persona recorre la escena y señala lo que está mal o lo que falta." },
      ],
    },
    {
      t: "funciones",
      id: "medicion",
      kicker: "Lo que se mide",
      titulo: "Cada práctica termina con un resultado por conducta en saber, hacer y ser, con la frase que lo sustenta",
      texto: "La evaluación compara lo que la persona dijo e hizo con la rúbrica de tu organización. Cada rúbrica tiene hasta seis conductas observables, con cuatro niveles descritos. Mide lo que la persona dice y hace, y no analiza el rostro, la voz ni datos biométricos.",
      columnas: 4,
      items: [
        { titulo: "Saber", texto: "Lo que la persona conoce y explica.", puntos: ["«Explica qué información necesita para registrar el caso»"] },
        { titulo: "Hacer", texto: "Lo que hace y en qué orden.", puntos: ["«Pregunta primero si hay personas heridas y si está en un lugar seguro»"] },
        { titulo: "Ser", texto: "Cómo trata a la otra persona.", puntos: ["«Valida la angustia de la clienta antes de pedir datos»"] },
        { titulo: "La evidencia", texto: "Cada resultado cita la frase de la conversación que lo sustenta, y los errores críticos del protocolo quedan marcados." },
      ],
    },
    {
      t: "nota",
      titulo: "Datos personales",
      html: "Cada persona autoriza el tratamiento de sus datos antes de su primera sesión. Se guardan la transcripción y el resultado, y el audio no se guarda. Los datos de tu organización están separados de los de cualquier otra.",
    },
    {
      t: "fila",
      id: "estudio",
      kicker: "El estudio",
      titulo: "Tu equipo de formación crea cada escenario desde el navegador en cinco pasos",
      texto: "La inteligencia artificial redacta el guion y la rúbrica con el protocolo que tu equipo carga, y una persona de tu organización los aprueba antes de publicar. Publicar un escenario nuevo no exige reinstalar nada en los visores.",
      puntos: [
        "<strong>1. Entorno.</strong> El lugar donde ocurre la situación.",
        "<strong>2. Personajes.</strong> De uno a tres, cada uno con su ánimo inicial, su dificultad, lo que lo calma y lo que lo altera.",
        "<strong>3. Situación.</strong> El objetivo, el contexto, el protocolo y los errores críticos.",
        "<strong>4. Rúbrica.</strong> Hasta seis conductas en saber, hacer y ser.",
        "<strong>5. Publicación.</strong> Prueba en el navegador, cinco sesiones de calibración en el visor, aprobación de un responsable y publicación a los grupos.",
      ],
    },
    {
      t: "pasos",
      kicker: "Las etapas",
      titulo: "La implementación va del levantamiento a la salida a producción en cuatro etapas",
      items: [
        { numero: "1", titulo: "Levantamiento", texto: "Definimos con tu equipo las situaciones que quieres entrenar, los protocolos y los criterios de evaluación." },
        { numero: "2", titulo: "Tu universo y tus primeros escenarios", texto: "Armamos los entornos y los personajes de tu operación, y creamos los primeros escenarios con tu equipo de formación." },
        { numero: "3", titulo: "Instalación y capacitación", texto: "La plataforma queda instalada en tus visores, y las personas que crean escenarios aprenden a usar el estudio." },
        { numero: "4", titulo: "Primer grupo y producción", texto: "Un grupo practica los primeros escenarios, ajustamos lo que encuentre y la plataforma queda abierta para todos los grupos." },
      ],
    },
    {
      t: "funciones",
      id: "requisitos",
      kicker: "Lo que se necesita",
      titulo: "Tu organización pone los visores, el wifi y un protocolo por situación",
      columnas: 3,
      items: [
        { titulo: "Visores Meta Quest 3 o 3S", texto: "Son visores autónomos. La aplicación corre en el visor y recibe cada escenario que publicas." },
        { titulo: "Wifi en el sitio de práctica", texto: "Con los dominios de la plataforma habilitados en la red de tu organización." },
        { titulo: "Un protocolo por situación", texto: "Tu organización entrega la situación, el protocolo y los criterios de evaluación. Con eso la inteligencia artificial redacta el guion y la rúbrica." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso con merahki Mantegna es una reunión de 30 minutos",
    texto: "Nos cuentas qué situaciones quieres entrenar, cuántas personas practican y con qué visores cuentas. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Recorres la plataforma con nosotros." },
      { title: "Implementación en diez semanas", desc: "Tu universo, la plataforma en tus visores y tu equipo capacitado." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
