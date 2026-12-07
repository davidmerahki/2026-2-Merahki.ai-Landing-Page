import type { CasoSpec } from "./armar";

// Caso Cámara Colombo Japonesa (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/camara-colombo-japonesa-ruta-a-japon.md
// Dos proyectos ejecutados: 2025, plataforma «Camino a Japón» para pymes (abrió el 1-jul-2025), y 2026, virtualización del
// curso «Cultura y negocios con Japón» (proyecto «Ruta a Japón», negocio ganado y cobrado). Al 26-nov-2026 el curso está
// montado en el LMS merahki.ai y sale el año entrante, sin evaluaciones, certificados ni insignias todavía: por eso el caso
// no dice que se hayan emitido credenciales con POK. No cuentan como hechos: la propuesta de la Academia CCJCI, la licencia
// de POK, el «Curso 2» y las piezas de convocatoria. Sin nombre del experto ni de los aliados de contenido de 2025.
export const caso: CasoSpec = {
  slug: "camara-colombo-japonesa-ruta-a-japon",
  cliente: "Cámara Colombo Japonesa",
  grupo: "empresas",
  contexto: { es: "Cámara de comercio · 2025-2026", en: "Chamber of commerce · 2025-2026" },
  anio: 2025,
  servicioPrincipal: "virtualizacion",
  es: {
    seo: {
      title: "Caso Cámara Colombo Japonesa: curso virtual de 20 horas sobre negocios con Japón | merahki.ai",
      description:
        "merahki.ai virtualizó para la Cámara Colombo Japonesa el curso «Cultura y negocios con Japón»: 20 horas, 5 módulos y 14 resultados de aprendizaje para los mandos medios de sus empresas afiliadas.",
    },
    titulo: "merahki.ai virtualizó para la Cámara Colombo Japonesa un curso de 20 horas sobre negocios con Japón para mandos medios",
    subtitulo:
      "El curso tiene 5 módulos y cierra con la propuesta de un proyecto propio con Japón. Es el segundo proyecto con la Cámara, después de su plataforma de 2025 para pymes.",
    puntos: [
      "Cámara Colombo Japonesa · dos proyectos, en 2025 y 2026",
      "Curso de 20 horas en 5 módulos y 21 actividades",
      "Para mandos medios de las empresas afiliadas",
    ],
    situacion: {
      titulo: "La Cámara Colombo Japonesa quería formar a sus afiliadas para hacer negocios con Japón",
      texto:
        "En 2025 la Cámara abrió con merahki.ai la plataforma «Camino a Japón» para pymes. En 2026 encargó un curso virtual para los mandos medios de sus empresas afiliadas, con el material de un experto.",
      obstaculos: [
        {
          titulo: "Una cultura de negocios distinta",
          texto: "Negociar con Japón exige leer la jerarquía, la formalidad y los tiempos de la contraparte. El curso tenía que llevar eso a situaciones concretas.",
        },
        {
          titulo: "El material estaba hecho para clases en vivo",
          texto: "El experto entregó presentaciones, videos y dinámicas de sus clases. Había que convertirlos en un curso que el participante haga solo y a su ritmo.",
        },
        {
          titulo: "En 2025, varios autores",
          texto: "Los módulos de 2025 venían de la Cámara y de varios aliados de contenido, cada uno con su propio formato.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai diseñó la plataforma de 2025 y virtualizó el curso de 2026",
      items: [
        {
          titulo: "2025: plataforma «Camino a Japón»",
          texto:
            "Dimos un formato común al diseño de los módulos de cada aliado, hicimos la línea gráfica y un video guía y montamos la plataforma. Abrió el 1 de julio de 2025.",
        },
        {
          titulo: "2026: diseño instruccional validado con el experto",
          texto: "Del 17 al 21 de agosto cerramos el plano del curso: 14 resultados de aprendizaje, 21 actividades, 5 evidencias y sus rúbricas.",
        },
        {
          titulo: "Un caso que recorre todo el curso",
          texto: "Una pyme colombiana de alimentos negocia con una casa comercial japonesa. Cada módulo muestra el criterio en ese caso y luego el participante lo aplica a su empresa.",
        },
        {
          titulo: "Producción y montaje en el LMS merahki.ai",
          texto: "Videos grabados con el experto, cápsulas, infografías y un escenario ramificado con ocho situaciones de negociación, montados en los 5 módulos.",
        },
        {
          titulo: "Ajustes tras la revisión de la Cámara",
          texto: "La Cámara revisó el curso en octubre de 2026. Dividimos en cápsulas los videos largos de los módulos 1 y 2 y ajustamos lo que pidió.",
        },
      ],
    },
    servicios: {
      titulo: "El proyecto usó tres servicios de merahki.ai: virtualización, LMS y contenido interactivo",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Curso virtual de 20 horas",
          texto: "Cinco módulos autoformativos: cultura japonesa de trabajo, negociación y exportación, kaizen y 5S, lecciones y oportunidades, y un proyecto integrador.",
        },
        {
          servicio: "lms",
          titulo: "LMS merahki.ai por 12 meses",
          texto: "El curso vive en el LMS merahki.ai con la línea gráfica de la Cámara. El proyecto incluye 12 meses de plataforma.",
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Escenarios y cápsulas interactivas",
          texto: "Un escenario ramificado con ocho situaciones de negociación, comparaciones de imágenes, cápsulas e infografías para practicar antes de cada entrega.",
        },
      ],
    },
    resultados: {
      titulo: "La Cámara volvió a contratar a merahki.ai en 2026 y su curso ya está montado",
      items: [
        { valor: "2", etiqueta: "proyectos con la Cámara: la plataforma de 2025 y el curso de 2026", fuente: "Registro de proyectos de merahki.ai, 2025-2026" },
        { valor: "20 h", etiqueta: "de curso virtual en 5 módulos, montado en el LMS merahki.ai", fuente: "Diseño instruccional validado, agosto de 2026" },
        { valor: "14", etiqueta: "resultados de aprendizaje con 5 evidencias y sus rúbricas", fuente: "Diseño instruccional validado, agosto de 2026" },
      ],
    },
    preguntas: [
      {
        q: "¿Quién aportó el contenido del curso?",
        a: "Un experto en cultura y negocios con Japón. Entregó sus presentaciones, videos y dinámicas, y validó el diseño. merahki.ai hizo el diseño instruccional, grabó los videos con él y produjo las piezas.",
      },
      {
        q: "¿El curso ya está abierto?",
        a: "Todavía no. Está montado en el LMS merahki.ai y la Cámara lo abre a sus empresas afiliadas en 2027.",
      },
      {
        q: "¿Qué se lleva el participante?",
        a: "La propuesta de un proyecto propio con Japón. Cada módulo deja una pieza, como el protocolo de entrada o el plan kaizen, y el módulo 5 las integra.",
      },
      {
        q: "¿Qué hizo merahki.ai en 2025?",
        a: "Montó la plataforma «Camino a Japón» para las pymes de la Cámara. Dio un formato común a los módulos de cada aliado, hizo la línea gráfica y un video guía de navegación.",
      },
    ],
    resumen: "Curso virtual de 20 horas en 5 módulos sobre cultura y negocios con Japón, después de montar en 2025 su plataforma para pymes.",
  },
  en: {
    seo: {
      title: "Cámara Colombo Japonesa case: 20-hour online course on doing business with Japan | merahki.ai",
      description:
        "merahki.ai turned the Cámara Colombo Japonesa course on Japanese culture and business into an online course: 20 hours, 5 modules and 14 learning outcomes for middle managers at member companies.",
    },
    titulo: "merahki.ai built a 20-hour online course for Cámara Colombo Japonesa on doing business with Japan, aimed at middle managers",
    subtitulo:
      "The course has 5 modules and ends with a proposal for the participant's own project with Japan. It is the second project with the Chamber, after its 2025 platform for SMEs.",
    puntos: [
      "Cámara Colombo Japonesa · two projects, in 2025 and 2026",
      "20-hour course with 5 modules and 21 activities",
      "For middle managers at member companies",
    ],
    situacion: {
      titulo: "The Cámara Colombo Japonesa wanted to prepare its members to do business with Japan",
      texto:
        "In 2025 the Chamber opened the “Camino a Japón” platform for SMEs with merahki.ai. In 2026 it commissioned an online course for middle managers at its member companies, built on an expert's material.",
      obstaculos: [
        {
          titulo: "A different business culture",
          texto: "Negotiating with Japan means reading the other side's hierarchy, formality and timing. The course had to turn that into concrete situations.",
        },
        {
          titulo: "The material was built for live classes",
          texto: "The expert delivered slides, videos and activities from their classes. They had to become a course that participants take alone and at their own pace.",
        },
        {
          titulo: "In 2025, several authors",
          texto: "The 2025 modules came from the Chamber and several content partners, each with its own format.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai designed the 2025 platform and turned the 2026 course into an online course",
      items: [
        {
          titulo: "2025: the “Camino a Japón” platform",
          texto:
            "We gave every partner's module a common design format, created the visual identity and a guide video, and set up the platform. It opened on July 1, 2025.",
        },
        {
          titulo: "2026: instructional design validated with the expert",
          texto: "From August 17 to 21 we closed the course blueprint: 14 learning outcomes, 21 activities, 5 assessments and their rubrics.",
        },
        {
          titulo: "One case across the whole course",
          texto: "A Colombian food SME negotiates with a Japanese trading house. Each module shows the criterion in that case, and then participants apply it to their own company.",
        },
        {
          titulo: "Production and setup on the merahki.ai LMS",
          texto: "Videos filmed with the expert, capsules, infographics and a branching scenario with eight negotiation situations, set up across the 5 modules.",
        },
        {
          titulo: "Changes after the Chamber's review",
          texto: "The Chamber reviewed the course in October 2026. We split the long videos of modules 1 and 2 into capsules and made the changes it asked for.",
        },
      ],
    },
    servicios: {
      titulo: "The project used three merahki.ai services: virtualization, LMS and interactive content",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "20-hour online course",
          texto: "Five self-paced modules: Japanese work culture, negotiation and export, kaizen and 5S, lessons and opportunities, and a capstone project.",
        },
        {
          servicio: "lms",
          titulo: "merahki.ai LMS for 12 months",
          texto: "The course runs on the merahki.ai LMS with the Chamber's visual identity. The project includes 12 months of platform.",
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Interactive scenarios and capsules",
          texto: "A branching scenario with eight negotiation situations, image comparisons, capsules and infographics to practice before each assignment.",
        },
      ],
    },
    resultados: {
      titulo: "The Chamber hired merahki.ai again in 2026 and its course is already set up",
      items: [
        { valor: "2", etiqueta: "projects with the Chamber: the 2025 platform and the 2026 course", fuente: "merahki.ai project records, 2025-2026" },
        { valor: "20 h", etiqueta: "of online course in 5 modules, set up on the merahki.ai LMS", fuente: "Validated instructional design, August 2026" },
        { valor: "14", etiqueta: "learning outcomes with 5 assessments and their rubrics", fuente: "Validated instructional design, August 2026" },
      ],
    },
    preguntas: [
      {
        q: "Who provided the course content?",
        a: "An expert in Japanese culture and business. He delivered his slides, videos and activities and validated the design. merahki.ai did the instructional design, filmed the videos with him and produced the pieces.",
      },
      {
        q: "Is the course open yet?",
        a: "Not yet. It is set up on the merahki.ai LMS, and the Chamber opens it to its member companies in 2027.",
      },
      {
        q: "What do participants take away?",
        a: "A proposal for their own project with Japan. Each module leaves a piece, like the entry protocol or the kaizen plan, and module 5 brings them together.",
      },
      {
        q: "What did merahki.ai do in 2025?",
        a: "It set up the “Camino a Japón” platform for the Chamber's SMEs. It gave every partner's module a common format and created the visual identity and a navigation guide video.",
      },
    ],
    resumen: "20-hour online course in 5 modules on Japanese culture and business, after setting up its SME platform in 2025.",
  },
};
