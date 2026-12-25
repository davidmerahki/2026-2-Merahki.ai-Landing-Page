import type { Pagina } from "./types";

// Quiénes somos (rediseño del 6-dic-2026). David: «no menciones a David González… preséntanos como la mesa global de
// servicios de POK… implementadores de la suite completa de POK… solucionamos las necesidades que tienen los clientes
// de POK antes de la credencial: diseño, virtualización, operación y credenciales digitales… y abajo: conoce el equipo
// global detrás de la infraestructura de POK, con un botón a pok.tech/team». Nombres oficiales de la suite: POK
// Credentials, POK Skills Graphs y POK Skills Intelligence. Cifras de POK verificadas en pok.tech el 6-dic-2026.
// POK = Skills Intelligence & Credential Infrastructure, nunca «plataforma de credenciales». Fondo del hero: Higgsfield
// SOUL v2 (la Tierra con una red de conexiones, sin personas). Gemela en inglés: about-en.ts.
// 25-dic-2026 (David): la página se quedaba en la virtualización. Ahora muestra todos los servicios, los seis productos y qué hace
// merahki.ai para poner en marcha cada producto de POK.
const F = "/paginas/quienes-somos";
const I = "/home-universidades/img";

export const pagina: Pagina = {
  clave: "quienes-somos",
  lang: "es",
  path: "/es/quienes-somos",
  altPath: "/about",
  seo: {
    title: "Quiénes somos: merahki.ai, la mesa global de servicios de POK | merahki.ai",
    description: "merahki.ai es la mesa global de servicios de POK. Diseña, virtualiza y opera programas, pone en marcha POK Credentials, POK Skills Graphs y POK Skills Intelligence, y tiene seis productos para formar y certificar.",
  },
  hero: {
    kicker: "Quiénes somos",
    titulo: "merahki.ai es la mesa global de servicios de POK para organizaciones que quieren crear, vender, operar y certificar su formación",
    subtitulo: "Diseñamos, virtualizamos y operamos tus programas, y ponemos en marcha la suite completa de POK. También tenemos seis productos propios, desde el agente que atiende a cada interesado hasta el entrenamiento en realidad virtual.",
    puntos: ["Diseño por competencias", "Virtualización", "Operación", "Seis productos propios", "Implementación de la suite de POK"],
    transicion: { texto: "Ver cómo trabajamos con POK", href: "#ecosistema" },
    fondo: { src: `${F}/hero.webp`, srcMovil: `${F}/hero-movil.webp`, alt: "La Tierra de noche con las ciudades de América encendidas en violeta", posicion: "80% 50%" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Una credencial vale por el programa que tiene detrás, y ese programa hay que construirlo y operarlo",
      items: [
        { titulo: "El programa describe temas", texto: "Dice qué se va a ver en clase, pero no qué competencia demuestra la persona ni con qué evidencia." },
        { titulo: "El curso sigue siendo presencial", texto: "Para llegar a más personas hay que virtualizarlo, montarlo en el LMS y mantenerlo al día." },
        { titulo: "La oferta no llega a quien la busca", texto: "La persona pregunta y nadie le contesta a tiempo, o tiene que cruzar varios correos para inscribirse." },
        { titulo: "Nadie acompaña a la cohorte", texto: "Inscripciones, recordatorios, mesa de ayuda e informes le quitan tiempo a tu equipo." },
      ],
    },
    {
      t: "ecosistema",
      id: "ecosistema",
      kicker: "El ecosistema",
      titulo: "merahki.ai construye y opera el programa, y POK convierte cada credencial en datos de habilidades",
      servicios: {
        etiqueta: "La mesa de servicios",
        items: [
          { titulo: "Diseño por competencias", texto: "Definimos qué va a saber hacer la persona y con qué evidencia lo demuestra." },
          { titulo: "Virtualización", texto: "Producimos video e interactivos y montamos el curso en tu LMS o en el LMS merahki.ai." },
          { titulo: "Venta e inscripción", texto: "Un agente atiende a cada interesado y tu tienda en línea lo inscribe." },
          { titulo: "Operación", texto: "Llevamos inscripciones, mesa de ayuda, seguimiento e informe semanal de cada cohorte." },
          { titulo: "Implementación de POK", texto: "Diseñamos cada credencial y dejamos la suite de POK conectada con tus programas." },
        ],
      },
      suite: {
        etiqueta: "La suite que implementamos",
        items: [
          { nombre: "POK Credentials", texto: "Emite credenciales verificables y muestra cuántas veces se ven, se validan y se comparten.", imagen: { src: `${I}/pok-foto-cr.webp`, alt: "Una graduada sonríe con su celular frente a su universidad" } },
          { nombre: "POK Skills Graphs", texto: "Conecta programas, cursos y credenciales con las competencias que desarrollan.", imagen: { src: `${I}/pok-foto-sg.webp`, alt: "Un estudiante con su morral en el campus" } },
          { nombre: "POK Skills Intelligence", texto: "Mide la brecha de cada persona frente a su cargo y propone qué formación sigue.", imagen: { src: `${I}/pok-foto-si.webp`, alt: "Una gerente con su tableta en una oficina" } },
        ],
      },
    },
    {
      t: "tabla",
      id: "mesa-de-servicios",
      kicker: "La mesa de servicios",
      titulo: "Cada producto de POK necesita un trabajo previo, y ese trabajo lo hace merahki.ai",
      cabecera: ["Con este producto", "POK hace esto", "merahki.ai hace esto"],
      filas: [
        ["{pok} Credentials", "Emite la credencial con la marca de tu organización y cualquiera la verifica con un enlace.", "Define la competencia, la evidencia y la rúbrica. Diseña la credencial y prepara la emisión desde tu LMS."],
        ["{pok} Skills Graphs", "Muestra qué competencias desarrolla cada programa y cuáles demuestra cada persona.", "Convierte tus programas en competencias y resultados de aprendizaje, y arma con ellos la matriz que alimenta el mapa."],
        ["{pok} Skills Intelligence", "Compara a cada persona con su cargo y muestra la brecha.", "Define contigo las competencias de cada cargo y crea la formación que cierra la brecha."],
      ],
    },
    {
      t: "productos",
      id: "productos",
      kicker: "Nuestros productos",
      titulo: "Seis productos propios cubren lo que pasa antes y después de cada curso",
      texto: `Cada uno se contrata por separado. Mira cómo se conectan en el <a class="underline underline-offset-2" href="/es/ecosistema">ecosistema de productos</a>.`,
      // Orden de David (25-dic-2026): Tiziano, Durero, LMS, Forlí, Vasari y Mantegna.
      productos: [
        "tiziano",
        "durero",
        {
          nombre: "LMS merahki.ai",
          promesa: "Abre tu campus virtual con tu marca y entérate cada semana de quién avanza",
          que: "Plataforma donde aprenden tus participantes",
          texto: "Reúne cursos, sesiones en vivo y seguimiento por persona. Si ya tienes un LMS, trabajamos en el tuyo.",
          href: "/es/lms",
          enlace: "Ver el LMS merahki.ai",
          imagen: { src: "/home-universidades/video/fases/fase-4-poster.webp", alt: "Informe semanal de una cohorte de ejemplo en el LMS merahki.ai, con participantes activos, en riesgo y avance" },
        },
        "forli",
        "vasari",
        {
          nombre: "merahki Mantegna",
          promesa: "Entrena a tu equipo en las situaciones difíciles de su trabajo y mide cómo responde",
          que: "Entrenamiento en realidad virtual con IA para empresas",
          texto: "Cada persona conversa por voz con un personaje en un visor Meta Quest y recibe un resultado por conducta.",
          href: "/es/merahki-mantegna",
          enlace: "Ver merahki Mantegna",
          imagen: { src: "/paginas/ecosistema/mantegna/man-abierta.webp", alt: "Práctica en merahki Mantegna: una conductora angustiada después de un choque conversa con la persona en entrenamiento" },
        },
      ],
    },
    {
      t: "audiencias",
      kicker: "Con quién trabajamos",
      titulo: "Universidades, empresas y gobiernos usan la mesa de servicios para necesidades distintas",
      items: [
        { titulo: "Universidades", texto: `Microcredenciales y educación continua con su marca, desde el diseño hasta la venta. <a class="underline underline-offset-2" href="/es">Ver universidades</a>.` },
        { titulo: "Empresas", texto: `Formación por cargo para su equipo, y academias para sus clientes y su canal. <a class="underline underline-offset-2" href="/es/empresas">Ver empresas</a>.` },
        { titulo: "Gobiernos", texto: `Programas para servidores públicos, docentes y beneficiarios, con informes para el supervisor. <a class="underline underline-offset-2" href="/es/gobiernos">Ver gobiernos</a>.` },
      ],
    },
    {
      t: "cifras",
      kicker: "En cifras",
      titulo: "Más de 1.100 instituciones de 19 países emiten sus credenciales con POK",
      items: [
        { valor: "+1.100", etiqueta: "instituciones emiten credenciales con POK", fuente: "POK", href: "https://pok.tech" },
        { valor: "19", etiqueta: "países donde opera POK", fuente: "POK", href: "https://pok.tech" },
        { valor: "+35", etiqueta: "personas en el equipo global de POK", fuente: "POK", href: "https://pok.tech/team" },
        { valor: "+20.000", etiqueta: "horas de formación producidas por merahki.ai desde 2018", fuente: "Proyectos de merahki.ai, 2018 a 2026" },
      ],
    },
    {
      t: "pasos",
      kicker: "Cómo empezamos",
      titulo: "Trabajar con merahki.ai toma cuatro pasos, y el primero es una reunión de 30 minutos",
      items: [
        { titulo: "Reunión de 30 minutos", texto: "Nos cuentas a quién quieres formar y qué resultado quieres mover." },
        { titulo: "Propuesta por escrito", texto: "Recibes el alcance, los entregables y el cronograma." },
        { titulo: "Diseño y producción", texto: "Tu institución entrega el material y sus expertos lo validan. Nosotros lo diseñamos y lo producimos." },
        { titulo: "Operación y credencial", texto: "Operamos el programa con un informe semanal y emitimos la credencial con POK." },
      ],
    },
    {
      t: "enlace",
      kicker: "El equipo",
      titulo: "Conoce el equipo global detrás de la infraestructura de POK",
      texto: "En la página de POK están las personas que construyen y operan la suite en cada país, también las de merahki.ai.",
      boton: { texto: "Ver el equipo en pok.tech", href: "https://pok.tech/team" },
      logos: ["pok"],
    },
    {
      t: "muro",
      kicker: "Clientes",
      titulo: "Universidades, empresas y entidades públicas que han trabajado con merahki.ai",
      claves: [],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen sobre merahki.ai y POK",
      items: [
        { q: "¿merahki.ai y POK son la misma empresa?", a: "No. Son dos organizaciones que trabajan como un solo ecosistema. merahki.ai diseña, virtualiza y opera los programas, y desarrolla sus propios productos. POK emite las credenciales y las convierte en datos de habilidades." },
        { q: "¿Qué significa que merahki.ai sea la mesa global de servicios de POK?", a: "Que hacemos el trabajo que los clientes de POK necesitan alrededor de la credencial. Diseñamos, virtualizamos y operamos sus programas, y ponemos en marcha POK Credentials, POK Skills Graphs y POK Skills Intelligence." },
        { q: "¿Tengo que contratar todo el ecosistema?", a: "No. Puedes empezar por un servicio o por un solo producto y sumar los demás después. La propuesta dice qué incluye y qué queda por fuera." },
        { q: "¿Quién emite las credenciales?", a: "POK. merahki.ai define qué certifica cada credencial y con qué evidencia, y POK la emite con la marca de tu organización." },
        { q: "¿Quién pone el contenido de los programas?", a: "Tu institución. Entrega el material y sus expertos lo validan. merahki.ai hace el diseño instruccional, lo adapta, lo produce y lo opera." },
        { q: "¿En qué países trabajan?", a: "merahki.ai tiene sede en Bogotá y sus programas han llegado a participantes de 8 países de Latinoamérica. POK opera en 19 países." },
        { q: "¿Cuánto cuesta trabajar con merahki.ai?", a: "Depende del alcance. El valor va en la propuesta y no hay precio de lista." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso con merahki.ai es una reunión de 30 minutos",
    texto: "Nos cuentas a quién quieres formar y qué resultado quieres mover. Te enviamos una propuesta con alcance, entregables y cronograma.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar tu programa." },
      { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
