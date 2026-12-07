import type { CasoSpec } from "./armar";

// Caso Secretaría de Cultura, Recreación y Deporte de Bogotá (6-dic-2026). Fuentes: ver
// ~/.claude/work/casos-sitio/fuentes/secretaria-cultura-bogota-cursos-virtuales.md
// Fila soar[36]: «Estrategias de Marketing para el Sector de las Artes y la Cultura» (oct-dic 2024). Se junta con el segundo
// curso del mismo cliente, «La información jurídica, financiera y contable de las Entidades Sin Ánimo de Lucro (ESAL)», de la
// Dirección de Personas Jurídicas (sep-2025 a jun-2026), que no está en la hoja. El nombre del cliente va siempre como
// «Secretaría de Cultura, Recreación y Deporte» y nunca junto a «Alcaldía de Bogotá» (el logo de la Alcaldía ya trae la SCRD).
// «800 estudiantes» sale solo del registro de proyectos de merahki.ai: ver «Dudas para David». Sin nombres de personas.
export const caso: CasoSpec = {
  slug: "secretaria-cultura-bogota-cursos-virtuales",
  cliente: "Secretaría de Cultura de Bogotá",
  grupo: "gobierno",
  contexto: {
    es: "Gobierno · 2024-2026",
    en: "Government · 2024-2026",
  },
  anio: 2024,
  servicioPrincipal: "virtualizacion",
  es: {
    seo: {
      title: "Caso Secretaría de Cultura, Recreación y Deporte: dos cursos virtuales para el sector cultural de Bogotá | merahki.ai",
      description: "merahki.ai virtualizó en Moodle el curso de marketing cultural de la Secretaría de Cultura, Recreación y Deporte de Bogotá, con 20 videos y un recorrido en 360°, y después su curso sobre la información jurídica, financiera y contable de las ESAL.",
    },
    titulo: "merahki.ai virtualizó en Moodle dos cursos de la Secretaría de Cultura, Recreación y Deporte para el sector cultural de Bogotá",
    subtitulo: "merahki.ai produjo 20 videos, un podcast y un recorrido interactivo en 360° para artistas y gestores culturales. Después vino un segundo curso sobre las entidades sin ánimo de lucro.",
    puntos: [
      "Curso de marketing cultural para artistas y gestores",
      "20 videos, podcast y recorrido interactivo en 360°",
      "800 estudiantes y un segundo curso entre 2025 y 2026",
    ],
    situacion: {
      titulo: "La Secretaría quería formar en marketing a artistas y gestores culturales de Bogotá",
      texto: "El curso «Estrategias de Marketing para el Sector de las Artes y la Cultura» dura 5 horas, es asincrónico y tiene siete módulos.",
      obstaculos: [
        {
          titulo: "Un público sin formación en marketing",
          texto: "Agentes culturales, artistas y gestores, sin experiencia previa en el tema. Los conceptos tenían que llegar con ejemplos del propio sector.",
        },
        {
          titulo: "Un curso sin profesor en vivo",
          texto: "El curso es asincrónico. Cada módulo tenía que funcionar solo con sus videos, sus recursos y sus actividades.",
        },
        {
          titulo: "Del producto cultural al plan de marketing",
          texto: "Los siete módulos van del producto cultural y sus audiencias a la comunicación, el precio, la distribución y el plan de marketing.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai diseñó, grabó y montó en Moodle el curso de marketing cultural",
      items: [
        {
          titulo: "Diseño instruccional y línea gráfica",
          texto: "Con la facilitadora de la Secretaría definimos el diseño instruccional de los siete módulos y la línea gráfica del curso.",
        },
        {
          titulo: "20 videos en dos jornadas",
          texto: "Grabamos 20 videos en dos jornadas y los editamos en dos versiones con los ajustes de la Secretaría. Dos personajes, María y Manuel, acompañan los ejemplos.",
        },
        {
          titulo: "Recorrido interactivo en 360°",
          texto: "Construimos un juego en 360° sobre la experiencia del cliente en productos culturales. Sumamos una infografía interactiva y un podcast.",
        },
        {
          titulo: "Montaje en Moodle",
          texto: "Montamos los siete módulos en Moodle con sus banners, el glosario, el cuaderno de trabajo y el diseño del certificado.",
        },
        {
          titulo: "Un segundo curso, entre 2025 y 2026",
          texto: "Virtualizamos el curso de la Dirección de Personas Jurídicas sobre la información jurídica, financiera y contable de las entidades sin ánimo de lucro. Su equipo escribió el contenido.",
        },
      ],
    },
    servicios: {
      titulo: "merahki.ai aportó la virtualización y el contenido interactivo de los dos cursos",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Dos cursos montados en Moodle",
          texto: "Diseño instruccional, línea gráfica, banners, glosario, cuestionarios y certificado, en la plataforma Moodle de la Secretaría.",
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Videos, podcasts y juego en 360°",
          texto: "20 videos y un recorrido en 360° para el curso de marketing. Videos narrados con voces de IA, podcasts y actividades gamificadas para el curso de las ESAL.",
        },
      ],
    },
    resultados: {
      titulo: "El curso de marketing cultural llegó a 800 estudiantes del sector cultural",
      items: [
        { valor: "800", etiqueta: "estudiantes alcanzados por el curso de marketing cultural", fuente: "Registro de proyectos de merahki.ai, 2024" },
        { valor: "20", etiqueta: "videos grabados y editados para el curso de marketing", fuente: "Entregables del curso, diciembre de 2024" },
        { valor: "7", etiqueta: "módulos montados en Moodle", fuente: "Entregables del curso, diciembre de 2024" },
        { valor: "2", etiqueta: "cursos virtualizados para la Secretaría entre 2024 y 2026", fuente: "Correos del proyecto con la Secretaría, 2025-2026" },
      ],
    },
    preguntas: [
      {
        q: "¿Qué hizo merahki.ai en el curso de marketing cultural?",
        a: "Diseñó el curso con la facilitadora de la Secretaría y grabó y editó 20 videos. También construyó un recorrido interactivo en 360° y montó los siete módulos en Moodle.",
      },
      {
        q: "¿Quién escribió el contenido del segundo curso?",
        a: "Los profesionales de la Dirección de Personas Jurídicas de la Secretaría. merahki.ai lo llevó a videos, podcasts, actividades gamificadas, cuestionarios y montaje en Moodle.",
      },
      {
        q: "¿Cómo se obtiene el certificado del curso de las ESAL?",
        a: "Aprobando todos los cuestionarios del curso. Cada cuestionario permite hasta tres intentos.",
      },
    ],
    resumen: "Dos cursos virtuales para el sector cultural: marketing cultural, con 20 videos y un recorrido 360°, e información jurídica y contable para las ESAL.",
  },
  en: {
    seo: {
      title: "Bogotá's Department of Culture, Recreation and Sports case: two online courses for the cultural sector | merahki.ai",
      description: "merahki.ai put on Moodle the cultural marketing course of Bogotá's Department of Culture, Recreation and Sports, with 20 videos and a 360° tour, and then its course on the legal, financial and accounting information of nonprofits.",
    },
    titulo: "merahki.ai put two courses for Bogotá's cultural sector on Moodle for the Department of Culture, Recreation and Sports",
    subtitulo: "merahki.ai produced 20 videos, a podcast and an interactive 360° tour for artists and cultural managers. A second course on nonprofit organizations followed.",
    puntos: [
      "Cultural marketing course for artists and managers",
      "20 videos, a podcast and an interactive 360° tour",
      "800 students and a second course in 2025 and 2026",
    ],
    situacion: {
      titulo: "The Department wanted to train Bogotá's artists and cultural managers in marketing",
      texto: "The course «Marketing Strategies for the Arts and Culture Sector» lasts 5 hours, is asynchronous and has seven modules.",
      obstaculos: [
        {
          titulo: "An audience with no marketing training",
          texto: "Cultural agents, artists and managers, with no prior experience in the subject. The concepts had to come with examples from their own sector.",
        },
        {
          titulo: "A course with no live teacher",
          texto: "The course is asynchronous. Each module had to work on its own, with its videos, resources and activities.",
        },
        {
          titulo: "From cultural product to marketing plan",
          texto: "The seven modules go from the cultural product and its audiences to communication, pricing, distribution and the marketing plan.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai designed, filmed and set up the cultural marketing course on Moodle",
      items: [
        {
          titulo: "Instructional design and visual identity",
          texto: "With the Department's facilitator we defined the instructional design of the seven modules and the course's visual identity.",
        },
        {
          titulo: "20 videos in two shooting days",
          texto: "We filmed 20 videos in two days and edited them in two versions with the Department's adjustments. Two characters, María and Manuel, carry the examples.",
        },
        {
          titulo: "Interactive 360° tour",
          texto: "We built a 360° game on the customer experience of cultural products. We added an interactive infographic and a podcast.",
        },
        {
          titulo: "Setup on Moodle",
          texto: "We set up the seven modules on Moodle with their banners, the glossary, the workbook and the certificate design.",
        },
        {
          titulo: "A second course, in 2025 and 2026",
          texto: "We virtualized the Legal Entities Directorate's course on the legal, financial and accounting information of nonprofit organizations. Its team wrote the content.",
        },
      ],
    },
    servicios: {
      titulo: "merahki.ai provided the virtualization and interactive content of both courses",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Two courses set up on Moodle",
          texto: "Instructional design, visual identity, banners, glossary, quizzes and certificate, on the Department's Moodle platform.",
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Videos, podcasts and a 360° game",
          texto: "20 videos and a 360° tour for the marketing course. Videos narrated with AI voices, podcasts and gamified activities for the nonprofit course.",
        },
      ],
    },
    resultados: {
      titulo: "The cultural marketing course reached 800 students from the cultural sector",
      items: [
        { valor: "800", etiqueta: "students reached by the cultural marketing course", fuente: "merahki.ai project record, 2024" },
        { valor: "20", etiqueta: "videos filmed and edited for the marketing course", fuente: "Course deliverables, December 2024" },
        { valor: "7", etiqueta: "modules set up on Moodle", fuente: "Course deliverables, December 2024" },
        { valor: "2", etiqueta: "courses virtualized for the Department between 2024 and 2026", fuente: "Project emails with the Department, 2025-2026" },
      ],
    },
    preguntas: [
      {
        q: "What did merahki.ai do in the cultural marketing course?",
        a: "It designed the course with the Department's facilitator and filmed and edited 20 videos. It also built an interactive 360° tour and set up the seven modules on Moodle.",
      },
      {
        q: "Who wrote the content of the second course?",
        a: "The professionals of the Department's Legal Entities Directorate. merahki.ai turned it into videos, podcasts, gamified activities, quizzes and a Moodle setup.",
      },
      {
        q: "How do participants earn the certificate of the nonprofit course?",
        a: "By passing every quiz in the course. Each quiz allows up to three attempts.",
      },
    ],
    resumen: "Two online courses for the cultural sector: cultural marketing, with 20 videos and a 360° tour, and legal and accounting information for nonprofits.",
  },
};
