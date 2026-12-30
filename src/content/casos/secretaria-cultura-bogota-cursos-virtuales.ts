import type { CasoSpec } from "./armar";

// Caso Secretaría de Cultura, Recreación y Deporte de Bogotá (6-dic-2026). Fuentes: ver
// ~/.claude/work/casos-sitio/fuentes/secretaria-cultura-bogota-cursos-virtuales.md
// Fila soar[36]: «Estrategias de Marketing para el Sector de las Artes y la Cultura» (oct-dic 2024). Se junta con el segundo
// curso del mismo cliente, «La información jurídica, financiera y contable de las Entidades Sin Ánimo de Lucro (ESAL)», de la
// Dirección de Personas Jurídicas (sep-2025 a jun-2026), que no está en la hoja. El nombre del cliente va siempre como
// «Secretaría de Cultura, Recreación y Deporte» y nunca junto a «Alcaldía de Bogotá» (el logo de la Alcaldía ya trae la SCRD).
// «800 estudiantes» sale solo del registro de proyectos de merahki.ai: ver «Dudas para David». Sin nombres de personas.
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "secretaria-cultura-bogota-cursos-virtuales",
  cliente: "Secretaría de Cultura de Bogotá",
  grupo: "gobierno",
  contexto: {
    es: "Gobierno · 2024-2026",
    en: "Government · 2024-2026"
  },
  anio: 2024,
  servicioPrincipal: "virtualizacion",
  nombreEn: "Department of Culture",
  audiencias: ["ciudadania"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  fuenteQuienEs: "https://www.culturarecreacionydeporte.gov.co/es/quienes-somos",
  principal: {
    es: {
      valor: "800",
      etiqueta: "estudiantes del sector cultural de Bogotá"
    },
    en: {
      valor: "800",
      etiqueta: "students from Bogotá's cultural sector"
    }
  },
  catalogo: ["virtualizacion", "contenido-interactivo", "lms", "vasari"],
  es: {
    seo: {
      title: "Caso Secretaría de Cultura, Recreación y Deporte: dos cursos virtuales para el sector cultural de Bogotá | merahki.ai",
      description: "merahki.ai virtualizó en Moodle el curso de marketing cultural de la Secretaría de Cultura, Recreación y Deporte de Bogotá, con 20 videos y un recorrido en 360°, y después su curso sobre la información jurídica, financiera y contable de las ESAL."
    },
    titulo: "merahki.ai virtualizó para la Secretaría de Cultura de Bogotá un curso de marketing cultural que llegó a 800 estudiantes",
    subtitulo: "merahki.ai produjo 20 videos, un podcast y un recorrido interactivo en 360° para artistas y gestores culturales. Después vino un segundo curso sobre las entidades sin ánimo de lucro.",
    puntos: [
      "Curso de marketing cultural para artistas y gestores",
      "20 videos, podcast y recorrido interactivo en 360°",
      "800 estudiantes y un segundo curso entre 2025 y 2026"
    ],
    situacion: {
      titulo: "La Secretaría quería formar en marketing a artistas y gestores culturales de Bogotá",
      texto: "El curso «Estrategias de Marketing para el Sector de las Artes y la Cultura» dura 5 horas, es asincrónico y tiene siete módulos.",
      obstaculos: [
        {
          titulo: "Un público sin formación en marketing",
          texto: "Agentes culturales, artistas y gestores, sin experiencia previa en el tema. Los conceptos tenían que llegar con ejemplos del propio sector."
        },
        {
          titulo: "Un curso sin profesor en vivo",
          texto: "El curso es asincrónico. Cada módulo tenía que funcionar solo con sus videos, sus recursos y sus actividades."
        },
        {
          titulo: "Del producto cultural al plan de marketing",
          texto: "Los siete módulos van del producto cultural y sus audiencias a la comunicación, el precio, la distribución y el plan de marketing."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai diseñó, grabó y montó en Moodle el curso de marketing cultural",
      items: [
        {
          titulo: "Diseño instruccional y línea gráfica",
          texto: "Con la facilitadora de la Secretaría definimos el diseño instruccional de los siete módulos y la línea gráfica del curso."
        },
        {
          titulo: "20 videos en dos jornadas",
          texto: "Grabamos 20 videos en dos jornadas y los editamos en dos versiones con los ajustes de la Secretaría. Dos personajes de ficción acompañan los ejemplos."
        },
        {
          titulo: "Recorrido interactivo en 360°",
          texto: "Construimos un juego en 360° sobre la experiencia del cliente en productos culturales. Sumamos una infografía interactiva y un podcast."
        },
        {
          titulo: "Montaje en Moodle",
          texto: "Montamos los siete módulos en Moodle con sus banners, el glosario, el cuaderno de trabajo y el diseño del certificado."
        },
        {
          titulo: "Un segundo curso, entre 2025 y 2026",
          texto: "Virtualizamos el curso de la Dirección de Personas Jurídicas sobre la información jurídica, financiera y contable de las entidades sin ánimo de lucro. Su equipo escribió el contenido."
        }
      ]
    },
    servicios: {
      titulo: "merahki.ai aportó la virtualización y el contenido interactivo de los dos cursos",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Dos cursos montados en Moodle",
          texto: "Diseño instruccional, línea gráfica, banners, glosario, cuestionarios y certificado, en la plataforma Moodle de la Secretaría."
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Videos, podcasts y juego en 360°",
          texto: "20 videos y un recorrido en 360° para el curso de marketing. Videos narrados con voces de IA, podcasts y actividades gamificadas para el curso de las ESAL."
        }
      ]
    },
    resultados: {
      titulo: "El curso de marketing cultural llegó a 800 estudiantes del sector cultural",
      items: [
        {
          valor: "800",
          etiqueta: "estudiantes alcanzados por el curso de marketing cultural",
          fuente: "Registro de proyectos de merahki.ai, 2024",
          nivel: "alcance"
        },
        {
          valor: "20",
          etiqueta: "videos grabados y editados para el curso de marketing",
          fuente: "Entregables del curso, diciembre de 2024",
          nivel: "alcance"
        },
        {
          valor: "7",
          etiqueta: "módulos montados en Moodle",
          fuente: "Entregables del curso, diciembre de 2024",
          nivel: "alcance"
        },
        {
          valor: "2",
          etiqueta: "cursos virtualizados para la Secretaría entre 2024 y 2026",
          fuente: "Correos del proyecto con la Secretaría, 2025-2026",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo la Secretaría de Cultura de Bogotá sus cursos virtuales?",
        a: "La Secretaría de Cultura de Bogotá los hizo con merahki.ai. merahki.ai diseñó, grabó y montó en Moodle el curso de marketing cultural, y después virtualizó un segundo curso. El contenido lo entregó el equipo de la Secretaría."
      },
      {
        q: "¿Qué es el curso de marketing cultural de la Secretaría de Cultura de Bogotá?",
        a: "Es un curso asincrónico de 5 horas y siete módulos de la Secretaría de Cultura de Bogotá. Va del producto cultural y sus audiencias al plan de marketing. merahki.ai lo produjo con 20 videos, un podcast y un recorrido en 360°."
      },
      {
        q: "¿A quién formó la Secretaría de Cultura de Bogotá con sus cursos?",
        a: "A artistas, gestores y agentes culturales de Bogotá, sin experiencia previa en marketing. El segundo curso de la Secretaría de Cultura de Bogotá es para entidades sin ánimo de lucro. merahki.ai usó ejemplos del propio sector."
      },
      {
        q: "¿Qué servicios de merahki.ai usó la Secretaría de Cultura de Bogotá?",
        a: "La Secretaría de Cultura de Bogotá usó dos servicios de merahki.ai: virtualización de cursos y contenido interactivo. Con ellos se montaron dos cursos en Moodle, con videos, podcasts y un juego en 360°."
      },
      {
        q: "¿Qué resultados tuvo el curso de marketing cultural?",
        a: "Llegó a 800 estudiantes del sector cultural, según el registro de proyectos de 2024. Para la Secretaría de Cultura de Bogotá, merahki.ai produjo 20 videos, montó 7 módulos y virtualizó 2 cursos entre 2024 y 2026."
      },
      {
        q: "¿Quién escribió el contenido del segundo curso de la Secretaría de Cultura de Bogotá?",
        a: "Los profesionales de la Dirección de Personas Jurídicas de la Secretaría de Cultura de Bogotá. merahki.ai lo llevó a videos, podcasts, actividades gamificadas, cuestionarios y montaje en Moodle. El certificado exige aprobar todos los cuestionarios."
      }
    ],
    quienEs: "La Secretaría de Cultura, Recreación y Deporte de Bogotá es un organismo del sector central del Distrito, con autonomía administrativa y financiera.",
    audiencia: "Artistas, gestores y agentes culturales de Bogotá",
    medicion: "Los cursos se midieron por estudiantes alcanzados y por piezas producidas. La medición llegó hasta el alcance. No hay datos de aprendizaje ni de planes de marketing terminados.",
    resumen: "Dos cursos virtuales para el sector cultural: marketing cultural, con 20 videos y un recorrido 360°, e información jurídica y contable para las ESAL."
  },
  en: {
    seo: {
      title: "Bogotá's Department of Culture, Recreation and Sports case: two online courses for the cultural sector | merahki.ai",
      description: "merahki.ai put on Moodle the cultural marketing course of Bogotá's Department of Culture, Recreation and Sports, with 20 videos and a 360° tour, and then its course on the legal, financial and accounting information of nonprofits."
    },
    titulo: "merahki.ai virtualized a cultural marketing course for Bogotá's Department of Culture that reached 800 students",
    subtitulo: "merahki.ai produced 20 videos, a podcast and an interactive 360° tour for artists and cultural managers. A second course on nonprofit organizations followed.",
    puntos: [
      "Cultural marketing course for artists and managers",
      "20 videos, a podcast and an interactive 360° tour",
      "800 students and a second course in 2025 and 2026"
    ],
    situacion: {
      titulo: "The Department wanted to train Bogotá's artists and cultural managers in marketing",
      texto: "The course «Marketing Strategies for the Arts and Culture Sector» lasts 5 hours, is asynchronous and has seven modules.",
      obstaculos: [
        {
          titulo: "An audience with no marketing training",
          texto: "Cultural agents, artists and managers, with no prior experience in the subject. The concepts had to come with examples from their own sector."
        },
        {
          titulo: "A course with no live teacher",
          texto: "The course is asynchronous. Each module had to work on its own, with its videos, resources and activities."
        },
        {
          titulo: "From cultural product to marketing plan",
          texto: "The seven modules go from the cultural product and its audiences to communication, pricing, distribution and the marketing plan."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai designed, filmed and set up the cultural marketing course on Moodle",
      items: [
        {
          titulo: "Instructional design and visual identity",
          texto: "With the Department's facilitator we defined the instructional design of the seven modules and the course's visual identity."
        },
        {
          titulo: "20 videos in two shooting days",
          texto: "We filmed 20 videos in two days and edited them in two versions with the Department's adjustments. Two fictional characters carry the examples."
        },
        {
          titulo: "Interactive 360° tour",
          texto: "We built a 360° game on the customer experience of cultural products. We added an interactive infographic and a podcast."
        },
        {
          titulo: "Setup on Moodle",
          texto: "We set up the seven modules on Moodle with their banners, the glossary, the workbook and the certificate design."
        },
        {
          titulo: "A second course, in 2025 and 2026",
          texto: "We virtualized the Legal Entities Directorate's course on the legal, financial and accounting information of nonprofit organizations. Its team wrote the content."
        }
      ]
    },
    servicios: {
      titulo: "merahki.ai provided the virtualization and interactive content of both courses",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Two courses set up on Moodle",
          texto: "Instructional design, visual identity, banners, glossary, quizzes and certificate, on the Department's Moodle platform."
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Videos, podcasts and a 360° game",
          texto: "20 videos and a 360° tour for the marketing course. Videos narrated with AI voices, podcasts and gamified activities for the nonprofit course."
        }
      ]
    },
    resultados: {
      titulo: "The cultural marketing course reached 800 students from the cultural sector",
      items: [
        {
          valor: "800",
          etiqueta: "students reached by the cultural marketing course",
          fuente: "merahki.ai project record, 2024",
          nivel: "alcance"
        },
        {
          valor: "20",
          etiqueta: "videos filmed and edited for the marketing course",
          fuente: "Course deliverables, December 2024",
          nivel: "alcance"
        },
        {
          valor: "7",
          etiqueta: "modules set up on Moodle",
          fuente: "Course deliverables, December 2024",
          nivel: "alcance"
        },
        {
          valor: "2",
          etiqueta: "courses virtualized for the Department between 2024 and 2026",
          fuente: "Project emails with the Department, 2025-2026",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did Bogotá's Department of Culture virtualize its courses with?",
        a: "Bogotá's Department of Culture virtualized them with merahki.ai. merahki.ai designed, filmed and set up the cultural marketing course on Moodle, and later virtualized a second course. The content came from the Department's team."
      },
      {
        q: "What is the cultural marketing course of Bogotá's Department of Culture?",
        a: "It is a 5-hour, seven-module self-paced course by Bogotá's Department of Culture. It goes from the cultural product and its audiences to the marketing plan. merahki.ai produced it with 20 videos, a podcast and a 360° tour."
      },
      {
        q: "Who did Bogotá's Department of Culture train with its courses?",
        a: "Artists, cultural managers and cultural agents in Bogotá, with no prior marketing experience. The Department of Culture's second course is for nonprofit organizations. merahki.ai used examples from the sector itself."
      },
      {
        q: "Which merahki.ai services did Bogotá's Department of Culture use?",
        a: "Bogotá's Department of Culture used two merahki.ai services: course virtualization and interactive content. Together they put two courses on Moodle, with videos, podcasts and a 360° game."
      },
      {
        q: "What results did the cultural marketing course achieve?",
        a: "It reached 800 students from the cultural sector, according to the 2024 project record. For Bogotá's Department of Culture, merahki.ai produced 20 videos, set up 7 modules and virtualized 2 courses from 2024 to 2026."
      },
      {
        q: "Who wrote the content of the Department of Culture's second course?",
        a: "The professionals of the Department of Culture's Legal Entities Office. merahki.ai turned it into videos, podcasts, gamified activities, quizzes and a Moodle setup. The certificate requires passing every quiz."
      }
    ],
    quienEs: "Bogotá's Department of Culture, Recreation and Sport is a body of the city's central administration, with administrative and financial autonomy.",
    audiencia: "Artists, cultural managers and cultural agents in Bogotá",
    medicion: "The courses were measured by students reached and pieces produced. Measurement reached the reach level. There is no data on learning or on finished marketing plans.",
    resumen: "Two online courses for the cultural sector: cultural marketing, with 20 videos and a 360° tour, and legal and accounting information for nonprofits."
  }
};
