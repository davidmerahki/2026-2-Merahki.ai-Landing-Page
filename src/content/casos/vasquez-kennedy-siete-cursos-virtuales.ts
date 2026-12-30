import type { CasoSpec } from "./armar";

// Caso Vásquez Kennedy (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/vasquez-kennedy-siete-cursos-virtuales.md
// Fila soar[35]. La hoja dice 2023-2024, pero la evidencia va de sep-2024 (primera factura) a mar-2026 (última entrega):
// Decisiones de Carrera (may-2025, 27 videos), Búsqueda de nuevo empleo (6 videos) y 54 videos de cinco cursos más
// grabados el 26 y 27-nov-2025 con guiones y diseño instruccional de Vásquez Kennedy. Total 87 videos («+80»).
// Sin cifras de ventas ni presupuesto (el documento de diagnóstico es confidencial en esa parte) y sin «+5 mil egresados».
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "vasquez-kennedy-siete-cursos-virtuales",
  cliente: "Vásquez Kennedy",
  grupo: "empresas",
  contexto: {
    es: "Empresas · 2024-2026",
    en: "Companies · 2024-2026"
  },
  anio: 2024,
  servicioPrincipal: "virtualizacion",
  audiencias: ["clientes"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  principal: {
    es: {
      valor: "+80",
      etiqueta: "videos para siete cursos de desarrollo profesional"
    },
    en: {
      valor: "80+",
      etiqueta: "videos for seven professional development courses"
    }
  },
  catalogo: ["virtualizacion", "contenido-interactivo", "lms", "durero"],
  es: {
    seo: {
      title: "Caso Vásquez Kennedy: +80 videos para siete cursos de desarrollo profesional | merahki.ai",
      description: "merahki.ai grabó y editó +80 videos para siete cursos de desarrollo profesional de Vásquez Kennedy, diseñó 15 actividades interactivas y un demo guiado de su plataforma Conekta."
    },
    titulo: "merahki.ai produjo +80 videos para virtualizar siete cursos de desarrollo profesional de Vásquez Kennedy",
    subtitulo: "merahki.ai grabó y editó los videos de siete cursos de Vásquez Kennedy, la consultora de transición de carrera. También diseñó 15 actividades interactivas y un demo guiado de su plataforma Conekta.",
    puntos: [
      "Vásquez Kennedy, consultora de transición de carrera",
      "7 cursos y +80 videos grabados y editados",
      "15 actividades interactivas para la plataforma Conekta"
    ],
    situacion: {
      titulo: "Las consultoras de Vásquez Kennedy dictaban cada programa sin tecnología educativa",
      texto: "Vásquez Kennedy acompaña a ejecutivos que salen de una empresa y a profesionales que buscan otro rumbo. Quería que el 80 % de cada programa fuera virtual y el 20 % con sus consultoras.",
      obstaculos: [
        {
          titulo: "Programas atados a manuales y sesiones",
          texto: "Las consultoras dictaban cada programa con manuales de lecturas y ejercicios. Eso limitaba a cuántas personas podía atender Vásquez Kennedy."
        },
        {
          titulo: "Siete cursos con temas distintos",
          texto: "Productividad, retroalimentación, gestión del cambio, decisiones de carrera y búsqueda de empleo. Cada curso necesitaba sus propios videos."
        },
        {
          titulo: "La cercanía tenía que seguir",
          texto: "El trato cercano de sus consultoras es lo que distingue a Vásquez Kennedy. Los cursos virtuales tenían que conservarlo."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai grabó y editó +80 videos y diseñó la experiencia del participante en Conekta",
      items: [
        {
          titulo: "Estrategia de virtualización",
          texto: "Levantamos con Vásquez Kennedy su oferta, sus clientes y sus procesos, y definimos con su equipo cómo pasar cada programa a lo virtual."
        },
        {
          titulo: "Decisiones de Carrera, de principio a fin",
          texto: "Vásquez Kennedy entregó el syllabus. Preparamos los formatos de diseño instruccional y guion, la línea gráfica, las infografías y el certificado, grabamos 27 videos y montamos el curso."
        },
        {
          titulo: "54 videos en dos días de rodaje",
          texto: "Vásquez Kennedy entregó los guiones y el diseño instruccional de cinco cursos más. Grabamos 54 videos en fondo verde en dos días y los editamos con su marca."
        },
        {
          titulo: "Actividades interactivas y demo de Conekta",
          texto: "Diseñamos en Figma la interfaz de 15 actividades, con lecturas interactivas en H5P, y un demo guiado que enseña a usar la plataforma Conekta."
        }
      ]
    },
    servicios: {
      titulo: "Vásquez Kennedy usó tres servicios de merahki.ai para pasar sus cursos a lo virtual",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Siete cursos llevados a video",
          texto: "Estrategia de virtualización, diseño instruccional de Decisiones de Carrera, rodaje, edición con la marca de Vásquez Kennedy y montaje de los contenidos."
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Actividades y lecturas interactivas",
          texto: "La interfaz de 15 actividades, diseñada en Figma, y lecturas interactivas en H5P para los cursos."
        },
        {
          servicio: "desarrollo",
          titulo: "Diseño de la plataforma Conekta",
          texto: "La interfaz de los cursos y un demo guiado de la plataforma, entregados al equipo de desarrollo de Vásquez Kennedy."
        }
      ]
    },
    resultados: {
      titulo: "merahki.ai entregó +80 videos y 15 actividades para los siete cursos de Vásquez Kennedy",
      items: [
        {
          valor: "+80",
          etiqueta: "videos grabados y editados para siete cursos",
          fuente: "Entregables de los cursos, 2025-2026",
          nivel: "alcance"
        },
        {
          valor: "7",
          etiqueta: "cursos de desarrollo profesional virtualizados",
          fuente: "Relación de experiencia de merahki.ai, 2025",
          nivel: "alcance"
        },
        {
          valor: "54",
          etiqueta: "videos grabados en dos días de rodaje",
          fuente: "Plan de rodaje, noviembre de 2025",
          nivel: "alcance"
        },
        {
          valor: "15",
          etiqueta: "actividades interactivas diseñadas para Conekta",
          fuente: "Registro de diseño de actividades, 2025",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo Vásquez Kennedy la virtualización de sus cursos?",
        a: "Vásquez Kennedy la hizo con merahki.ai. merahki.ai grabó y editó los videos de los siete cursos y diseñó sus actividades interactivas. El contenido es de Vásquez Kennedy y sus consultoras."
      },
      {
        q: "¿Qué son los cursos virtuales de Vásquez Kennedy?",
        a: "Son siete cursos de desarrollo profesional de Vásquez Kennedy, la consultora de transición de carrera. La meta era que el 80 % de cada programa fuera virtual. merahki.ai produjo sus videos y actividades."
      },
      {
        q: "¿A quién formó Vásquez Kennedy con sus cursos virtuales?",
        a: "A ejecutivos que salen de una empresa y a profesionales que buscan otro rumbo. Vásquez Kennedy los acompaña con sus consultoras en el 20 % restante de cada programa. merahki.ai diseñó la experiencia del participante en la plataforma."
      },
      {
        q: "¿Qué servicios de merahki.ai usó Vásquez Kennedy?",
        a: "Vásquez Kennedy usó tres servicios de merahki.ai: virtualización de cursos, contenido interactivo y desarrollo a la medida. Cubrieron los videos, las lecturas interactivas y el diseño de la interfaz de su plataforma Conekta."
      },
      {
        q: "¿Qué resultados tuvo la virtualización de Vásquez Kennedy?",
        a: "merahki.ai entregó +80 videos y 15 actividades interactivas para los 7 cursos de Vásquez Kennedy. De esos videos, 54 se grabaron en dos días de rodaje. No hay datos de participantes."
      },
      {
        q: "¿Para qué sirve Conekta, la plataforma de Vásquez Kennedy?",
        a: "Sirve para tomar los cursos de Vásquez Kennedy. Para Conekta, merahki.ai diseñó la interfaz de las actividades y un demo guiado. El demo enseña a entrar, navegar y retomar un curso."
      }
    ],
    audiencia: "Ejecutivos en transición de carrera y profesionales que buscan otro rumbo",
    medicion: "El caso se midió por lo que se produjo: videos, cursos y actividades. La medición llegó hasta el alcance. No hay datos de participantes ni de aprendizaje.",
    resumen: "+80 videos para siete cursos de desarrollo profesional, más las actividades interactivas y el demo de su plataforma Conekta."
  },
  en: {
    seo: {
      title: "Vásquez Kennedy case: 80+ videos for seven professional development courses | merahki.ai",
      description: "merahki.ai filmed and edited 80+ videos for seven professional development courses by Vásquez Kennedy, and designed 15 interactive activities and a guided demo of its Conekta platform."
    },
    titulo: "merahki.ai produced 80+ videos to take seven Vásquez Kennedy professional development courses online",
    subtitulo: "merahki.ai filmed and edited the videos for seven courses by Vásquez Kennedy, a career transition consultancy. It also designed 15 interactive activities and a guided demo of its Conekta platform.",
    puntos: [
      "Vásquez Kennedy, a career transition consultancy",
      "7 courses and 80+ videos filmed and edited",
      "15 interactive activities for the Conekta platform"
    ],
    situacion: {
      titulo: "Vásquez Kennedy consultants delivered every program without learning technology",
      texto: "Vásquez Kennedy supports executives leaving a company and professionals looking for a new direction. It wanted each program to be 80% online and 20% with its consultants.",
      obstaculos: [
        {
          titulo: "Programs tied to manuals and sessions",
          texto: "The consultants delivered each program with manuals full of readings and exercises. That limited how many people Vásquez Kennedy could serve."
        },
        {
          titulo: "Seven courses on different topics",
          texto: "Productivity, feedback, change management, career decisions and job search. Each course needed its own videos."
        },
        {
          titulo: "The personal touch had to stay",
          texto: "The close support of its consultants is what sets Vásquez Kennedy apart. The online courses had to keep it."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai filmed and edited 80+ videos and designed the learner experience in Conekta",
      items: [
        {
          titulo: "Virtualization strategy",
          texto: "We mapped Vásquez Kennedy's offer, clients and processes, and agreed with its team how to move each program online."
        },
        {
          titulo: "Career Decisions, start to finish",
          texto: "Vásquez Kennedy delivered the syllabus. We prepared the instructional design and script templates, the visual identity, the infographics and the certificate, filmed 27 videos and set up the course."
        },
        {
          titulo: "54 videos in two shooting days",
          texto: "Vásquez Kennedy delivered the scripts and instructional design for five more courses. We filmed 54 videos on a green screen in two days and edited them with its brand."
        },
        {
          titulo: "Interactive activities and a Conekta demo",
          texto: "We designed the interface for 15 activities in Figma, with interactive H5P readings, and a guided demo that shows how to use the Conekta platform."
        }
      ]
    },
    servicios: {
      titulo: "Vásquez Kennedy used three merahki.ai services to take its courses online",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Seven courses turned into video",
          texto: "Virtualization strategy, instructional design for Career Decisions, filming, editing with the Vásquez Kennedy brand and setup of the content."
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Interactive activities and readings",
          texto: "The interface for 15 activities, designed in Figma, and interactive H5P readings for the courses."
        },
        {
          servicio: "desarrollo",
          titulo: "Design of the Conekta platform",
          texto: "The course interface and a guided demo of the platform, handed over to the Vásquez Kennedy development team."
        }
      ]
    },
    resultados: {
      titulo: "merahki.ai delivered 80+ videos and 15 activities for the seven Vásquez Kennedy courses",
      items: [
        {
          valor: "80+",
          etiqueta: "videos filmed and edited for seven courses",
          fuente: "Course deliverables, 2025-2026",
          nivel: "alcance"
        },
        {
          valor: "7",
          etiqueta: "professional development courses taken online",
          fuente: "merahki.ai experience record, 2025",
          nivel: "alcance"
        },
        {
          valor: "54",
          etiqueta: "videos filmed in two shooting days",
          fuente: "Shooting plan, November 2025",
          nivel: "alcance"
        },
        {
          valor: "15",
          etiqueta: "interactive activities designed for Conekta",
          fuente: "Activity design log, 2025",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did Vásquez Kennedy take its courses online with?",
        a: "Vásquez Kennedy did it with merahki.ai. merahki.ai filmed and edited the videos of the seven courses and designed their interactive activities. The content belongs to Vásquez Kennedy and its consultants."
      },
      {
        q: "What are Vásquez Kennedy's online courses?",
        a: "They are seven professional development courses by Vásquez Kennedy, the career transition consultancy. The goal was for 80% of each program to be online. merahki.ai produced their videos and activities."
      },
      {
        q: "Who did Vásquez Kennedy train with its online courses?",
        a: "Executives leaving a company and professionals looking for a new direction. Vásquez Kennedy supports them with its consultants in the remaining 20% of each program. merahki.ai designed the participant experience on the platform."
      },
      {
        q: "Which merahki.ai services did Vásquez Kennedy use?",
        a: "Vásquez Kennedy used three merahki.ai services: course virtualization, interactive content and custom development. They covered the videos, the interactive readings and the interface design of its Conekta platform."
      },
      {
        q: "What results did Vásquez Kennedy's move online achieve?",
        a: "merahki.ai delivered 80+ videos and 15 interactive activities for Vásquez Kennedy's 7 courses. Of those videos, 54 were filmed in two days of shooting. There is no data on participants."
      },
      {
        q: "What does Conekta do for Vásquez Kennedy?",
        a: "It is the platform where Vásquez Kennedy's courses are taken. For Conekta, merahki.ai designed the interface of the activities and a guided demo. The demo teaches how to log in, navigate and resume a course."
      }
    ],
    audiencia: "Executives in career transition and professionals looking for a new direction",
    medicion: "The case was measured by what was produced: videos, courses and activities. Measurement reached the reach level. There is no data on participants or learning.",
    resumen: "80+ videos for seven professional development courses, plus the interactive activities and the demo of its Conekta platform."
  }
};
