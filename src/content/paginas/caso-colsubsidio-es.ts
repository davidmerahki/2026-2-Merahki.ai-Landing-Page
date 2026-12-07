import type { Pagina } from "./types";

// Caso Colsubsidio con Uniandes (6-dic-2026). David: «documentar el caso… a partir de los correos de Catherine y de
// Franceli sobre las herramientas que hemos desarrollado… la lista de empresas no la puedes publicar, pero sí puedes
// calcular el impacto a cuántos trabajadores». Fuentes: correos de Katherine Guio (Uniandes) y Francely Santiago
// (merahki.ai) de oct-nov 2026, base de empresas del 14-oct (85 empresas: 71 en Ruta 1 y 14 en Ruta 2; 194 personas) y
// fichas técnicas de la Etapa 2 (nov-2026): 57 empresas de Ruta 1 suman 3.409 empleados directos y 12 de Ruta 2 suman
// 480, en total 3.889 en 69 de las 85 empresas. Las otras 16 no se suman. Ningún nombre de empresa sale en la página.
// Nombre oficial del programa: «Gobierno Corporativo y/o Juntas Asesoras para MiPymes afiliadas a Colsubsidio».
// Gemela en inglés: caso-colsubsidio-en.ts.
const F = "/paginas/casos/colsubsidio";

export const pagina: Pagina = {
  clave: "caso-colsubsidio",
  lang: "es",
  path: "/es/case-studies/colsubsidio-uniandes-gobierno-corporativo",
  altPath: "/case-studies/colsubsidio-uniandes-gobierno-corporativo",
  seo: {
    title: "Caso Colsubsidio y Uniandes: herramientas del Programa de Gobierno Corporativo para 85 MiPymes | merahki.ai",
    description: "merahki.ai construyó el diagnóstico de madurez, las bitácoras de mentoría y de juntas y los reportes del Programa de Gobierno Corporativo de Colsubsidio y la Universidad de los Andes para 85 MiPymes que emplean a más de 3.800 trabajadores.",
  },
  hero: {
    kicker: "Caso · Colsubsidio con Uniandes",
    titulo: "Colsubsidio y Uniandes acompañan el gobierno corporativo de 85 MiPymes afiliadas con herramientas de merahki.ai",
    subtitulo: "merahki.ai diseñó y construyó el diagnóstico de madurez, las bitácoras de mentoría y de juntas y los reportes del programa. Las empresas que participan emplean a más de 3.800 trabajadores.",
    puntos: ["85 MiPymes afiliadas a Colsubsidio", "+3.800 trabajadores en esas empresas", "Dos rutas y cinco niveles de madurez"],
    transicion: { texto: "Ver las herramientas", href: "#herramientas" },
    fondo: { src: `${F}/hero.webp`, srcMovil: `${F}/hero-movil.webp`, alt: "Un empresario, su gerente y una consejera externa sesionan como junta asesora en una pequeña empresa" },
    informe: {
      kicker: "El programa en cifras",
      titulo: "Programa de Gobierno Corporativo · 85 MiPymes",
      filas: [
        { etiqueta: "Ruta 1 · Instalación del modelo de gobernanza", valor: 84, texto: "71 de 85" },
        { etiqueta: "Ruta 2 · Gobernanza estructurada", valor: 16, texto: "14 de 85" },
        { etiqueta: "Empresas con su modelo de gobernanza definido", valor: 81, texto: "69 de 85" },
      ],
      pie: "Datos del programa, noviembre de 2026",
    },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El reto",
      titulo: "Colsubsidio necesitaba la evidencia del trabajo con cada una de las 85 MiPymes",
      items: [
        { titulo: "Cada empresa arranca en un nivel distinto", texto: "El programa asigna la ruta y el plan de trabajo según el nivel de madurez de gobierno corporativo de cada empresa." },
        { titulo: "Muchas personas registran el trabajo", texto: "Mentores, coaches de junta, secretarios mentores y la coordinación de Uniandes registran cada sesión y cada junta." },
        { titulo: "Cada entregable lleva su soporte", texto: "Colsubsidio recibe los entregables por empresa, con la evidencia de lo que se hizo en cada sesión." },
      ],
    },
    {
      t: "funciones",
      id: "herramientas",
      kicker: "Las herramientas",
      titulo: "merahki.ai construyó seis herramientas sobre una sola base de datos del programa",
      columnas: 3,
      items: [
        { etiqueta: "Todas las empresas", titulo: "Diagnóstico de madurez en línea", texto: "La empresa responde 114 preguntas. La plataforma calcula su nivel de gobierno corporativo y genera su informe diagnóstico." },
        { etiqueta: "Coordinación", titulo: "Base única del programa", texto: "Las 85 empresas y sus 194 directivos, cruzados por NIT. De ahí toman sus datos todas las demás herramientas." },
        { etiqueta: "Ruta 1", titulo: "Bitácora de mentorías", texto: "Nueve mentorías y seis hitos por empresa, con el límite de 7 horas, compromisos con responsable y fecha, y fotos de cada sesión." },
        { etiqueta: "Ruta 1", titulo: "Bitácora del Consejo Asesor", texto: "El acta de cada junta de la empresa con su consejo asesor, en un solo formato para todas las empresas." },
        { etiqueta: "Ruta 2", titulo: "Bitácora de acompañamiento a juntas", texto: "Coaches de junta y secretarios mentores registran el ciclo de cada junta, con semáforo de avance y alertas a la coordinación." },
        { etiqueta: "Coordinación", titulo: "Panel de coordinación", texto: "Asigna empresas a los mentores y descarga el Excel consolidado, el expediente en PDF de cada empresa y una presentación con todas." },
      ],
    },
    {
      t: "pasos",
      kicker: "Cómo funciona",
      titulo: "Así recorre cada empresa el programa en la plataforma de merahki.ai",
      items: [
        { titulo: "Diagnóstico", texto: "La empresa responde el diagnóstico de 114 preguntas y recibe su nivel de madurez de gobierno corporativo." },
        { titulo: "Ruta y plan de trabajo", texto: "El equipo de Uniandes asigna la ruta. La plataforma muestra el plan de trabajo de la empresa con sus hitos." },
        { titulo: "Mentorías y juntas", texto: "Cada sesión queda en su bitácora, con los compromisos, las fotos y el estado de cada hito." },
        { titulo: "Soporte para Colsubsidio", texto: "La coordinación descarga el expediente de cada empresa como soporte del entregable." },
      ],
    },
    {
      t: "cifras",
      kicker: "Impacto",
      titulo: "Las empresas del programa emplean a más de 3.800 trabajadores",
      items: [
        { valor: "85", etiqueta: "MiPymes afiliadas a Colsubsidio en el programa", fuente: "Base de empresas del programa, octubre de 2026" },
        { valor: "+3.800", etiqueta: "trabajadores directos en las empresas del programa", fuente: "Fichas técnicas de 69 de las 85 empresas, noviembre de 2026" },
        { valor: "194", etiqueta: "empresarios y directivos registrados", fuente: "Base de participantes del programa, octubre de 2026" },
        { valor: "114", etiqueta: "preguntas en el diagnóstico de madurez", fuente: "Diagnóstico en la plataforma de merahki.ai" },
      ],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen sobre este caso",
      items: [
        { q: "¿Qué hizo merahki.ai en este programa?", a: "Diseñó y construyó las herramientas digitales del programa. La formación, las mentorías y las juntas las lidera el Centro de Estudios de Gobierno Corporativo de la Universidad de los Andes." },
        { q: "¿Por qué no aparecen los nombres de las empresas?", a: "Porque la base del programa es confidencial. Publicamos solo cifras agregadas, sin nombres ni datos de ninguna empresa." },
        { q: "¿Cómo se calculó el número de trabajadores?", a: "Sumamos los empleados directos de la ficha técnica de 69 de las 85 empresas. Las otras 16 no están sumadas, así que el número real es mayor." },
        { q: "¿Qué mide el diagnóstico de madurez?", a: "El nivel de gobierno corporativo de la empresa, en una escala de cinco niveles. Con el diagnóstico y una entrevista, el equipo de Uniandes asigna la ruta." },
        { q: "¿Pueden construir herramientas así para otro programa?", a: "Sí. Las diseñamos a la medida de cada programa, sobre una sola base de datos, para que cada dato se registre una sola vez." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso es una reunión de 30 minutos sobre el programa que quieres operar",
    texto: "Cuéntanos a cuántas empresas o personas acompaña tu programa y qué tiene que registrar tu equipo. Te respondemos con el alcance y el cronograma.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar las herramientas." },
      { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
