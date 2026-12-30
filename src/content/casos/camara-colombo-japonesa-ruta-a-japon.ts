import type { CasoSpec } from "./armar";

// Caso Cámara Colombo Japonesa (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/camara-colombo-japonesa-ruta-a-japon.md
// Dos proyectos ejecutados: 2025, plataforma «Camino a Japón» para pymes (abrió el 1-jul-2025), y 2026, virtualización del
// curso «Cultura y negocios con Japón» (proyecto «Ruta a Japón», negocio ganado y cobrado). Al 26-nov-2026 el curso está
// montado en el LMS merahki.ai y sale el año entrante, sin evaluaciones, certificados ni insignias todavía: por eso el caso
// no dice que se hayan emitido credenciales con POK. No cuentan como hechos: la propuesta de la Academia CCJCI, la licencia
// de POK, el «Curso 2» y las piezas de convocatoria. Sin nombre del experto ni de los aliados de contenido de 2025.
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "camara-colombo-japonesa-ruta-a-japon",
  cliente: "Cámara Colombo Japonesa",
  grupo: "empresas",
  contexto: {
    es: "Cámara de comercio · 2025-2026",
    en: "Chamber of commerce · 2025-2026"
  },
  anio: 2025,
  servicioPrincipal: "virtualizacion",
  audiencias: ["clientes"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  principal: {
    es: {
      valor: "20",
      etiqueta: "horas de curso virtual sobre negocios con Japón"
    },
    en: {
      valor: "20",
      etiqueta: "hours of online course on doing business with Japan"
    }
  },
  catalogo: ["virtualizacion", "lms", "contenido-interactivo", "customer-education"],
  es: {
    seo: {
      title: "Caso Cámara Colombo Japonesa: curso virtual de 20 horas sobre negocios con Japón | merahki.ai",
      description: "merahki.ai virtualizó para la Cámara Colombo Japonesa el curso «Cultura y negocios con Japón»: 20 horas, 5 módulos y 14 resultados de aprendizaje para mandos medios de empresas interesadas en internacionalizarse a Japón."
    },
    titulo: "merahki.ai virtualizó para la Cámara Colombo Japonesa un curso de 20 horas sobre negocios con Japón para mandos medios",
    subtitulo: "El curso tiene 5 módulos y cierra con la propuesta de un proyecto propio con Japón. Es el segundo proyecto con la Cámara, después de su plataforma de 2025 para pymes.",
    puntos: [
      "Cámara Colombo Japonesa · dos proyectos, en 2025 y 2026",
      "Curso de 20 horas en 5 módulos y 21 actividades",
      "Para mandos medios del sector productivo"
    ],
    situacion: {
      titulo: "La Cámara Colombo Japonesa quería formar al sector productivo para hacer negocios con Japón",
      texto: "En 2025 la Cámara abrió con merahki.ai la plataforma «Camino a Japón» para pymes. En 2026 encargó un curso virtual para mandos medios de empresas interesadas en internacionalizarse a Japón, con el material de un experto.",
      obstaculos: [
        {
          titulo: "Una cultura de negocios distinta",
          texto: "Negociar con Japón exige leer la jerarquía, la formalidad y los tiempos de la contraparte. El curso tenía que llevar eso a situaciones concretas."
        },
        {
          titulo: "El material estaba hecho para clases en vivo",
          texto: "El experto entregó presentaciones, videos y dinámicas de sus clases. Había que convertirlos en un curso que el participante haga solo y a su ritmo."
        },
        {
          titulo: "En 2025, varios autores",
          texto: "Los módulos de 2025 venían de la Cámara y de varios aliados de contenido, cada uno con su propio formato."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai diseñó la plataforma de 2025 y virtualizó el curso de 2026",
      items: [
        {
          titulo: "2025: plataforma «Camino a Japón»",
          texto: "Dimos un formato común al diseño de los módulos de cada aliado, hicimos la línea gráfica y un video guía y montamos la plataforma. Abrió el 1 de julio de 2025."
        },
        {
          titulo: "2026: diseño instruccional validado con el experto",
          texto: "Del 17 al 21 de agosto cerramos el plano del curso: 14 resultados de aprendizaje, 21 actividades, 5 evidencias y sus rúbricas."
        },
        {
          titulo: "Un caso que recorre todo el curso",
          texto: "Una pyme colombiana de alimentos negocia con una casa comercial japonesa. Cada módulo muestra el criterio en ese caso y luego el participante lo aplica a su empresa."
        },
        {
          titulo: "Producción y montaje en el LMS merahki.ai",
          texto: "Videos grabados con el experto, cápsulas, infografías y un escenario ramificado con ocho situaciones de negociación, montados en los 5 módulos."
        },
        {
          titulo: "Ajustes tras la revisión de la Cámara",
          texto: "La Cámara revisó el curso en octubre de 2026. Dividimos en cápsulas los videos largos de los módulos 1 y 2 y ajustamos lo que pidió."
        }
      ]
    },
    servicios: {
      titulo: "El proyecto usó tres servicios de merahki.ai: virtualización, LMS y contenido interactivo",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Curso virtual de 20 horas",
          texto: "Cinco módulos autoformativos: cultura japonesa de trabajo, negociación y exportación, kaizen y 5S, lecciones y oportunidades, y un proyecto integrador."
        },
        {
          servicio: "lms",
          titulo: "LMS merahki.ai por 12 meses",
          texto: "El curso vive en el LMS merahki.ai con la línea gráfica de la Cámara. El proyecto incluye 12 meses de plataforma."
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Escenarios y cápsulas interactivas",
          texto: "Un escenario ramificado con ocho situaciones de negociación, comparaciones de imágenes, cápsulas e infografías para practicar antes de cada entrega."
        }
      ]
    },
    resultados: {
      titulo: "La Cámara volvió a contratar a merahki.ai en 2026 y su curso ya está montado",
      items: [
        {
          valor: "2",
          etiqueta: "proyectos con la Cámara: la plataforma de 2025 y el curso de 2026",
          fuente: "Registro de proyectos de merahki.ai, 2025-2026",
          nivel: "alcance"
        },
        {
          valor: "20 h",
          etiqueta: "de curso virtual en 5 módulos, montado en el LMS merahki.ai",
          fuente: "Diseño instruccional validado, agosto de 2026",
          nivel: "alcance"
        },
        {
          valor: "14",
          etiqueta: "resultados de aprendizaje con 5 evidencias y sus rúbricas",
          fuente: "Diseño instruccional validado, agosto de 2026",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo la Cámara Colombo Japonesa su curso de negocios con Japón?",
        a: "La Cámara Colombo Japonesa lo hizo con merahki.ai. merahki.ai hizo el diseño instruccional, grabó los videos con el experto y montó el curso en el LMS merahki.ai. El contenido lo aportó un experto en cultura y negocios con Japón."
      },
      {
        q: "¿Qué es el curso de negocios con Japón de la Cámara Colombo Japonesa?",
        a: "Es un curso virtual de 20 horas y 5 módulos de la Cámara Colombo Japonesa. Cubre la cultura japonesa de trabajo, la negociación, la exportación y kaizen. merahki.ai lo virtualizó a partir de clases en vivo."
      },
      {
        q: "¿A quién formó la Cámara Colombo Japonesa con su curso?",
        a: "El curso es para mandos medios de empresas del sector productivo interesadas en internacionalizarse a Japón. La Cámara Colombo Japonesa lo abre en 2027. merahki.ai lo diseñó para que cada participante lo haga solo y a su ritmo."
      },
      {
        q: "¿Qué servicios de merahki.ai usó la Cámara Colombo Japonesa?",
        a: "La Cámara Colombo Japonesa usó tres servicios de merahki.ai: virtualización de cursos, LMS merahki.ai y contenido interactivo. El curso incluye un escenario ramificado con ocho situaciones de negociación y 12 meses de plataforma."
      },
      {
        q: "¿Qué resultados tuvo el curso de la Cámara Colombo Japonesa?",
        a: "El curso de 20 horas quedó montado en el LMS merahki.ai, con 14 resultados de aprendizaje y 5 evidencias. Es el segundo de 2 proyectos de la Cámara Colombo Japonesa con merahki.ai. Todavía no tiene participantes."
      },
      {
        q: "¿Qué hizo merahki.ai para la Cámara Colombo Japonesa en 2025?",
        a: "Montó la plataforma «Camino a Japón» para pymes. merahki.ai dio un formato común a los módulos de cada aliado de la Cámara Colombo Japonesa, hizo la línea gráfica y un video guía. La plataforma abrió el 1 de julio de 2025."
      },
      {
        q: "¿Qué se lleva el participante del curso de la Cámara Colombo Japonesa?",
        a: "La propuesta de un proyecto propio con Japón. Cada módulo deja una pieza, como el protocolo de entrada o el plan kaizen. merahki.ai diseñó el módulo 5 del curso de la Cámara Colombo Japonesa para integrarlas."
      }
    ],
    audiencia: "Mandos medios de empresas del sector productivo interesadas en internacionalizarse a Japón",
    medicion: "El caso se midió por lo que se diseñó y se montó. La medición llegó hasta el alcance. El curso abre en 2027, así que todavía no hay participantes ni datos de aprendizaje.",
    resumen: "Curso virtual de 20 horas en 5 módulos sobre cultura y negocios con Japón, después de montar en 2025 su plataforma para pymes."
  },
  en: {
    seo: {
      title: "Cámara Colombo Japonesa case: 20-hour online course on doing business with Japan | merahki.ai",
      description: "merahki.ai turned the Cámara Colombo Japonesa course on Japanese culture and business into an online course: 20 hours, 5 modules and 14 learning outcomes for middle managers at companies interested in doing business with Japan."
    },
    titulo: "merahki.ai built a 20-hour online course for Cámara Colombo Japonesa on doing business with Japan, aimed at middle managers",
    subtitulo: "The course has 5 modules and ends with a proposal for the participant's own project with Japan. It is the second project with the Chamber, after its 2025 platform for SMEs.",
    puntos: [
      "Cámara Colombo Japonesa · two projects, in 2025 and 2026",
      "20-hour course with 5 modules and 21 activities",
      "For middle managers in the productive sector"
    ],
    situacion: {
      titulo: "The Cámara Colombo Japonesa wanted to prepare the productive sector to do business with Japan",
      texto: "In 2025 the Chamber opened the “Camino a Japón” platform for SMEs with merahki.ai. In 2026 it commissioned an online course for middle managers at companies interested in expanding into Japan, built on an expert's material.",
      obstaculos: [
        {
          titulo: "A different business culture",
          texto: "Negotiating with Japan means reading the other side's hierarchy, formality and timing. The course had to turn that into concrete situations."
        },
        {
          titulo: "The material was built for live classes",
          texto: "The expert delivered slides, videos and activities from their classes. They had to become a course that participants take alone and at their own pace."
        },
        {
          titulo: "In 2025, several authors",
          texto: "The 2025 modules came from the Chamber and several content partners, each with its own format."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai designed the 2025 platform and turned the 2026 course into an online course",
      items: [
        {
          titulo: "2025: the “Camino a Japón” platform",
          texto: "We gave every partner's module a common design format, created the visual identity and a guide video, and set up the platform. It opened on July 1, 2025."
        },
        {
          titulo: "2026: instructional design validated with the expert",
          texto: "From August 17 to 21 we closed the course blueprint: 14 learning outcomes, 21 activities, 5 assessments and their rubrics."
        },
        {
          titulo: "One case across the whole course",
          texto: "A Colombian food SME negotiates with a Japanese trading house. Each module shows the criterion in that case, and then participants apply it to their own company."
        },
        {
          titulo: "Production and setup on the merahki.ai LMS",
          texto: "Videos filmed with the expert, capsules, infographics and a branching scenario with eight negotiation situations, set up across the 5 modules."
        },
        {
          titulo: "Changes after the Chamber's review",
          texto: "The Chamber reviewed the course in October 2026. We split the long videos of modules 1 and 2 into capsules and made the changes it asked for."
        }
      ]
    },
    servicios: {
      titulo: "The project used three merahki.ai services: virtualization, LMS and interactive content",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "20-hour online course",
          texto: "Five self-paced modules: Japanese work culture, negotiation and export, kaizen and 5S, lessons and opportunities, and a capstone project."
        },
        {
          servicio: "lms",
          titulo: "merahki.ai LMS for 12 months",
          texto: "The course runs on the merahki.ai LMS with the Chamber's visual identity. The project includes 12 months of platform."
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Interactive scenarios and capsules",
          texto: "A branching scenario with eight negotiation situations, image comparisons, capsules and infographics to practice before each assignment."
        }
      ]
    },
    resultados: {
      titulo: "The Chamber hired merahki.ai again in 2026 and its course is already set up",
      items: [
        {
          valor: "2",
          etiqueta: "projects with the Chamber: the 2025 platform and the 2026 course",
          fuente: "merahki.ai project records, 2025-2026",
          nivel: "alcance"
        },
        {
          valor: "20 h",
          etiqueta: "of online course in 5 modules, set up on the merahki.ai LMS",
          fuente: "Validated instructional design, August 2026",
          nivel: "alcance"
        },
        {
          valor: "14",
          etiqueta: "learning outcomes with 5 assessments and their rubrics",
          fuente: "Validated instructional design, August 2026",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did Cámara Colombo Japonesa build its course on doing business with Japan with?",
        a: "Cámara Colombo Japonesa built it with merahki.ai. merahki.ai did the instructional design, filmed the videos with the expert and set up the course on the merahki.ai LMS. The content came from an expert in Japanese culture and business."
      },
      {
        q: "What is Cámara Colombo Japonesa's course on doing business with Japan?",
        a: "It is a 20-hour, 5-module online course by Cámara Colombo Japonesa. It covers Japanese work culture, negotiation, export and kaizen. merahki.ai virtualized it from live classes."
      },
      {
        q: "Who did Cámara Colombo Japonesa train with its course?",
        a: "The course is for middle managers at productive-sector companies interested in expanding into Japan. Cámara Colombo Japonesa opens it in 2027. merahki.ai designed it so each participant takes it alone and at their own pace."
      },
      {
        q: "Which merahki.ai services did Cámara Colombo Japonesa use?",
        a: "Cámara Colombo Japonesa used three merahki.ai services: course virtualization, the merahki.ai LMS and interactive content. The course includes a branching scenario with eight negotiation situations and 12 months of platform."
      },
      {
        q: "What results did Cámara Colombo Japonesa's course achieve?",
        a: "The 20-hour course is set up on the merahki.ai LMS, with 14 learning outcomes and 5 pieces of evidence. It is the second of Cámara Colombo Japonesa's 2 projects with merahki.ai. It has no participants yet."
      },
      {
        q: "What did merahki.ai do for Cámara Colombo Japonesa in 2025?",
        a: "It set up the “Camino a Japón” platform for SMEs. merahki.ai gave a common format to the modules from each of Cámara Colombo Japonesa's content partners, and made the visual identity and a guide video. The platform opened on July 1, 2025."
      },
      {
        q: "What does a participant take away from Cámara Colombo Japonesa's course?",
        a: "A proposal for their own project with Japan. Each module leaves one piece, such as the entry protocol or the kaizen plan. merahki.ai designed module 5 of Cámara Colombo Japonesa's course to bring them together."
      }
    ],
    audiencia: "Middle managers at productive-sector companies interested in expanding into Japan",
    medicion: "The case was measured by what was designed and set up. Measurement reached the reach level. The course opens in 2027, so there are no participants or learning data yet.",
    resumen: "20-hour online course in 5 modules on Japanese culture and business, after setting up its SME platform in 2025."
  }
};
