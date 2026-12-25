import type { Pagina } from "./types";

// merahki Mantegna (24-dic-2026): entrenamiento en realidad virtual con inteligencia artificial para empresas.
// Regla de David del 24-dic-2026: el producto se muestra terminado, lo que cada organización recibe con su implementación.
// Ningún texto lleva avisos de muestra ni de falta de acabado, y no se nombran clientes, testimonios ni cifras de resultados.
// Segunda vuelta (25-dic-2026, auditoría de claridad): el título dice lo que logra la empresa y la definición baja al subtítulo.
// La página sigue StoryBrand: problema, cómo funciona, la práctica, lo que se mide, antes y después, el estudio, el tablero,
// la implementación, preguntas y cierre. El video de la portada muestra los cuatro pasos de «Cómo funciona».
// Sin precios. Meta Quest va en texto, sin logo. Las frases entre comillas angulares son conductas de una rúbrica de la plataforma.

export const pagina: Pagina = {
  clave: "merahki-mantegna",
  lang: "es",
  path: "/es/merahki-mantegna",
  altPath: "/merahki-mantegna",
  seo: {
    title: "merahki Mantegna: entrenamiento en realidad virtual con inteligencia artificial | merahki.ai",
    description: "Entrena a tu equipo en las situaciones difíciles de su trabajo. Cada persona practica en un visor Meta Quest, conversa por voz con un personaje y recibe un resultado por conducta en saber, hacer y ser.",
  },
  servicio: { nombre: "merahki Mantegna", tipo: "Entrenamiento en realidad virtual con inteligencia artificial", audiencia: "Empresas" },
  hero: {
    kicker: "merahki Mantegna · Para empresas",
    titulo: "Entrena a tu equipo en las situaciones difíciles de su trabajo y mide cómo responde cada persona",
    subtitulo: "merahki Mantegna es la plataforma de entrenamiento en realidad virtual con inteligencia artificial. Cada persona conversa por voz con un personaje en un visor Meta Quest y recibe un resultado por conducta.",
    transicion: { texto: "Ver cómo funciona", href: "#como-funciona" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Un curso muestra quién aprobó, pero no cómo responde cada persona ante una situación real",
      texto: "Nadie debería enfrentar por primera vez una situación difícil delante de un cliente real.",
      items: [
        { titulo: "La primera vez ocurre con un cliente real", texto: "La persona conoce el protocolo, pero nunca lo ha dicho en voz alta ante alguien molesto o angustiado. Lo ensaya el día que le toca." },
        { titulo: "El juego de roles no alcanza para todos", texto: "Practicar entre compañeros exige un facilitador y saca al equipo de la operación. Además cambia según quién haga de cliente." },
        { titulo: "El examen mide lo que la persona recuerda", texto: "El cuestionario al final del curso dice quién aprobó. No muestra qué hace la persona ni cómo trata a quien tiene al frente." },
        { titulo: "Formación responde con una lista de asistencia", texto: "La gerencia pregunta si el equipo está listo. Tu área sabe quién asistió, pero no qué conducta reforzar ni en qué equipo." },
      ],
    },
    {
      t: "pasos",
      id: "como-funciona",
      kicker: "Cómo funciona",
      titulo: "Cada persona practica, recibe su resultado y tu equipo decide qué entrenar después",
      texto: "El video de la portada muestra estos cuatro pasos en dos minutos.",
      items: [
        { nivel: "Paso 1", titulo: "La práctica", texto: "La persona se pone el visor y entra a una situación de su trabajo. Conversa por voz con un personaje que llega molesto, angustiado o apurado." },
        { nivel: "Paso 2", titulo: "El resultado", texto: "Al terminar ve su nivel en cada conducta de saber, hacer y ser, con la frase de la conversación que lo sustenta." },
        { nivel: "Paso 3", titulo: "El tablero", texto: "Tu equipo de formación ve quién practicó y con qué resultado, por persona y por área. Con eso decide qué reforzar." },
        { nivel: "Paso 4", titulo: "El estudio", texto: "Tu equipo crea el siguiente escenario desde el navegador. Carga el protocolo, revisa el guion y la rúbrica, y lo publica a los visores." },
      ],
    },
    {
      t: "funciones",
      id: "medicion",
      kicker: "Lo que se mide",
      titulo: "Cada práctica termina con un resultado por conducta, con la frase que lo sustenta",
      texto: "La evaluación compara lo que la persona dijo e hizo con la rúbrica de tu organización. Cada rúbrica tiene hasta seis conductas observables, con cuatro niveles descritos. Mide lo que la persona dice y hace, y no analiza el rostro, la voz ni datos biométricos.",
      columnas: 4,
      items: [
        { titulo: "Saber", texto: "Lo que la persona conoce y explica.", puntos: ["«Explica qué información necesita para registrar el caso»"] },
        { titulo: "Hacer", texto: "Lo que hace y en qué orden.", puntos: ["«Confirma la ubicación antes de pedir los datos del vehículo»"] },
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
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Qué cambia cuando tu equipo practica con merahki Mantegna",
      cabecera: ["Hoy", "Con merahki Mantegna"],
      filas: [
        ["La persona dice el protocolo por primera vez ante un cliente real.", "Lo practica antes, las veces que necesite, con un personaje que reacciona a lo que dice."],
        ["El juego de roles cambia según quién haga de cliente.", "Cada persona vive la misma situación y se evalúa con la misma rúbrica."],
        ["La evaluación es un cuestionario al final del curso.", "El resultado muestra cada conducta en saber, hacer y ser, con la frase que lo sustenta."],
        ["Formación reporta quién asistió.", "El tablero muestra quién practicó y con qué resultado, por persona y por área."],
        ["Cada situación nueva es un proyecto aparte.", "Tu equipo crea y publica el escenario desde el navegador, sin reinstalar nada en los visores."],
      ],
    },
    {
      t: "fila",
      id: "estudio",
      kicker: "El estudio",
      titulo: "Tu equipo de formación crea cada escenario desde el navegador en cinco pasos",
      texto: "La inteligencia artificial redacta el guion y la rúbrica con el protocolo que tu equipo carga. Una persona de tu organización los aprueba antes de publicar. Publicar un escenario nuevo no exige reinstalar nada en los visores.",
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
      t: "preguntas",
      id: "preguntas",
      kicker: "Preguntas",
      titulo: "Lo que preguntan los equipos de formación antes de empezar",
      items: [
        { q: "¿Qué pone mi organización?", a: "Los visores Meta Quest 3 o 3S, wifi en el sitio de práctica y un protocolo por cada situación. Los visores son autónomos y no necesitan computador. La red debe tener habilitados los dominios de la plataforma." },
        { q: "¿Quién crea los escenarios?", a: "Tu equipo de formación, desde el navegador. Los primeros escenarios los creamos contigo durante la implementación. La inteligencia artificial redacta el guion y la rúbrica con tu protocolo, y una persona de tu organización los aprueba antes de publicar." },
        { q: "¿Cómo se evalúa a cada persona?", a: "Con la rúbrica de tu organización. Cada rúbrica tiene hasta seis conductas en saber, hacer y ser, con cuatro niveles descritos. El resultado cita la frase de la conversación que sustenta cada nivel." },
        { q: "¿Qué datos de las personas se guardan?", a: "La transcripción de la conversación y el resultado. El audio no se guarda, y la plataforma no analiza el rostro, la voz ni datos biométricos. Cada persona autoriza el tratamiento de sus datos antes de su primera sesión." },
        { q: "¿Cuánto dura una práctica?", a: "Entre 5 y 12 minutos por escenario. La persona puede repetirla, y cada práctica queda registrada en el tablero." },
        { q: "¿Cuánto toma la implementación?", a: "Diez semanas, del levantamiento a la salida a producción. En ese tiempo quedan listos tu universo, tus primeros escenarios, la plataforma en tus visores y tu equipo capacitado." },
        { q: "¿De quién son los escenarios?", a: "De tu organización. Los escenarios, los guiones, las rúbricas y los datos te pertenecen." },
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
