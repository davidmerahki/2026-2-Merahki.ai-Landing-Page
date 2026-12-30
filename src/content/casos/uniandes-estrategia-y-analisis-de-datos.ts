import type { CasoSpec } from "./armar";

// Caso Universidad de los Andes (7-dic-2026). Fuentes: ver el vault, «🚀 merahki.ai/Casos del sitio (2026-12-06)/fuentes/
// uniandes-estrategia-y-analisis-de-datos.md», que remite al dossier del curso dictado (4-nov-2026).
// David, 7-dic-2026: «El cliente del curso de Estrategia y Modelo de datos SQL el cliente si es Uniandes mismo, fue un
// programa para su personal administrativo». Aquí la universidad es el cliente final, por eso sí se nombra.
// El contenido es del profesor (regla 25): merahki.ai diseñó con él el orden, produjo los videos con sus guiones y montó
// el aula. Sin nombre del profesor ni de participantes, sin montos. No hay cifra de certificados: el resultado es de alcance.
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "uniandes-estrategia-y-analisis-de-datos",
  cliente: "Universidad de los Andes",
  grupo: "universidades",
  contexto: {
    es: "Universidades · 2026",
    en: "Universities · 2026"
  },
  anio: 2026,
  servicioPrincipal: "virtualizacion",
  audiencias: ["equipo"],
  publicado: "2026-12-07",
  actualizado: "2026-12-30",
  fuenteQuienEs: "https://uniandes.edu.co/en/university/about-us",
  principal: {
    es: {
      valor: "27",
      etiqueta: "horas de estrategia y datos para personal administrativo"
    },
    en: {
      valor: "27",
      etiqueta: "hours of strategy and data for administrative staff"
    }
  },
  catalogo: ["virtualizacion", "formacion-equipo", "lms", "forli"],
  es: {
    seo: {
      title: "Caso Universidad de los Andes: curso de estrategia y datos para su personal administrativo | merahki.ai",
      description: "merahki.ai rediseñó con el profesor el curso de estrategia y análisis de datos de la Universidad de los Andes, produjo 12 videos y montó 6 módulos. 27 horas en 2026."
    },
    titulo: "merahki.ai rediseñó el curso de 27 horas de estrategia y datos de la Universidad de los Andes para personal administrativo",
    subtitulo: "merahki.ai rediseñó con el profesor el orden del curso, produjo 12 videos y montó 6 módulos. El curso de 27 horas se dictó entre septiembre y octubre de 2026.",
    puntos: [
      "Universidad de los Andes · Estrategia y análisis de datos",
      "27 horas: 12 en vivo y 15 asincrónicas",
      "12 videos y 6 módulos en el aula virtual"
    ],
    situacion: {
      titulo: "La universidad quería que su personal administrativo usara datos para seguir su estrategia",
      texto: "El curso «Estrategia y análisis de datos: de SQL a tableros BI» lo organizaron Gestión Humana, la Facultad de Economía y Educación Continua. Es para personal administrativo que maneja datos en bibliotecas, gestión educativa y desarrollo organizacional. El contenido es del profesor del curso.",
      obstaculos: [
        {
          titulo: "La estrategia llegaba al final del curso",
          texto: "La primera versión tuvo 11 clases entre mayo y junio de 2026. Arrancaba por bases de datos, y el modelo estratégico llegaba en la penúltima clase."
        },
        {
          titulo: "Más de la mitad del curso era asincrónica",
          texto: "De las 27 horas, 15 eran de trabajo autónomo. Esos talleres necesitaban videos que guiaran al participante sin el profesor en vivo."
        },
        {
          titulo: "Seis semanas para grabar y montar el curso",
          texto: "El diseño se cerró el 7 de agosto de 2026 y la primera clase fue el 22 de septiembre. En ese tiempo había que grabar los videos y montar el aula."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai rediseñó el curso con el profesor, produjo los videos y montó el aula",
      items: [
        {
          titulo: "La estrategia va antes que los datos",
          texto: "Con el profesor invertimos el orden. Los módulos 1 a 3 enseñan a formular y modelar la estrategia, y los módulos 4 a 6 la llevan a datos, SQL y tableros."
        },
        {
          titulo: "Un diseño con 13 resultados de aprendizaje",
          texto: "Escribimos el diseño del curso con una competencia, 13 resultados de aprendizaje y una evidencia por módulo."
        },
        {
          titulo: "Un módulo nuevo sobre qué medir",
          texto: "Con el profesor armamos desde cero el módulo 3. Enseña a elegir indicadores con tres preguntas: si hay riesgo de cuello de botella, si se puede actuar y cuánto cuesta sostener la medición."
        },
        {
          titulo: "12 videos en dos jornadas de grabación",
          texto: "Produjimos los 12 videos de los talleres asincrónicos a partir de los guiones del profesor. Se grabaron en dos jornadas."
        },
        {
          titulo: "Seis módulos en el aula virtual",
          texto: "Montamos los 6 módulos en el aula virtual de la universidad, con su configuración pedagógica y una revisión de calidad antes de abrir."
        }
      ]
    },
    servicios: {
      titulo: "El curso combinó virtualización y formación del equipo",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Diseño, videos y montaje",
          texto: "El diseño del curso con el profesor, 12 videos para los talleres asincrónicos y 6 módulos montados en el aula virtual de la universidad."
        },
        {
          servicio: "formacion-equipo",
          titulo: "Formación para el personal administrativo",
          texto: "Un curso de 27 horas para el personal de la universidad que maneja datos en unidades académicas y administrativas."
        }
      ]
    },
    resultados: {
      titulo: "El curso de 27 horas se dictó entre septiembre y octubre de 2026",
      items: [
        {
          valor: "27 h",
          etiqueta: "de curso: 12 en vivo en 6 sesiones y 15 asincrónicas",
          fuente: "Correo de inicio del curso, septiembre de 2026",
          nivel: "alcance"
        },
        {
          valor: "12",
          etiqueta: "videos producidos para los talleres asincrónicos",
          fuente: "Carpeta de entregables de producción, 2026",
          nivel: "alcance"
        },
        {
          valor: "6",
          etiqueta: "módulos montados en el aula virtual de la universidad",
          fuente: "Orden de compra y aula del curso, 2026",
          nivel: "alcance"
        },
        {
          valor: "23",
          etiqueta: "personas respondieron las actividades de las sesiones 2 y 4",
          fuente: "Formularios de las sesiones del curso, 2026",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo la Universidad de los Andes el rediseño de su curso de estrategia y datos?",
        a: "La Universidad de los Andes lo hizo con merahki.ai. merahki.ai rediseñó con el profesor el orden del curso, produjo 12 videos y montó 6 módulos. El contenido es del profesor, que es su autor y lo dictó."
      },
      {
        q: "¿Qué es el curso de estrategia y análisis de datos de la Universidad de los Andes?",
        a: "Es un curso de 27 horas de la Universidad de los Andes. Va de la estrategia a SQL y los tableros BI. Tiene 12 horas en vivo y 15 asincrónicas. merahki.ai lo rediseñó y produjo sus videos."
      },
      {
        q: "¿A quién formó la Universidad de los Andes con este curso?",
        a: "A su personal administrativo. En la Universidad de los Andes manejan datos en bibliotecas, gestión educativa y desarrollo organizacional. merahki.ai montó para ellos los 6 módulos en el aula virtual de la universidad."
      },
      {
        q: "¿Qué servicios de merahki.ai usó la Universidad de los Andes?",
        a: "La Universidad de los Andes usó dos servicios de merahki.ai: virtualización de cursos y formación del equipo. Cubrieron el diseño con 13 resultados de aprendizaje, los videos de los talleres y el montaje del aula."
      },
      {
        q: "¿Qué resultados tuvo el curso de la Universidad de los Andes?",
        a: "El curso de 27 horas se dictó entre septiembre y octubre de 2026, con 12 videos y 6 módulos. En la Universidad de los Andes, 23 personas respondieron las actividades de las sesiones 2 y 4. merahki.ai no tiene datos de aprendizaje."
      },
      {
        q: "¿Por qué cambió merahki.ai el orden del curso?",
        a: "Porque los datos tienen que responder a la estrategia. En la primera versión del curso de la Universidad de los Andes, el modelo estratégico llegaba después de SQL. merahki.ai y el profesor pusieron la estrategia en los módulos 1 a 3."
      }
    ],
    quienEs: "La Universidad de los Andes es una institución de educación superior autónoma e innovadora.",
    audiencia: "Personal administrativo que maneja datos en bibliotecas, gestión educativa y desarrollo organizacional",
    medicion: "El curso se midió por horas, piezas producidas y respuestas a las actividades. La medición llegó hasta el alcance. No hay datos de aprendizaje ni de tableros en uso.",
    resumen: "Curso de estrategia y datos para el personal administrativo. Rediseño con el profesor, 12 videos y 6 módulos en el aula virtual, en 2026."
  },
  en: {
    seo: {
      title: "Universidad de los Andes case: a strategy and data course for its administrative staff | merahki.ai",
      description: "merahki.ai redesigned Universidad de los Andes' strategy and data analysis course with its professor, produced 12 videos and set up 6 modules. 27 hours in 2026."
    },
    titulo: "merahki.ai redesigned Universidad de los Andes's 27-hour strategy and data course for administrative staff",
    subtitulo: "merahki.ai redesigned the course order with the professor, produced 12 videos and set up 6 modules. The 27-hour course ran between September and October 2026.",
    puntos: [
      "Universidad de los Andes · Strategy and data analysis",
      "27 hours: 12 live and 15 self-paced",
      "12 videos and 6 modules in the virtual classroom"
    ],
    situacion: {
      titulo: "The university wanted its administrative staff to use data to track its strategy",
      texto: "The course “Strategy and data analysis: from SQL to BI dashboards” was organized by Human Resources, the School of Economics and Continuing Education. It is for administrative staff who handle data in libraries, academic management and organizational development. The content belongs to the course professor.",
      obstaculos: [
        {
          titulo: "Strategy came at the end of the course",
          texto: "The first version had 11 classes between May and June 2026. It started with databases, and the strategic model came in the second-to-last class."
        },
        {
          titulo: "More than half of the course was self-paced",
          texto: "Of the 27 hours, 15 were independent work. Those workshops needed videos to guide participants without the professor live."
        },
        {
          titulo: "Six weeks to record and build the course",
          texto: "The design closed on August 7, 2026, and the first class was on September 22. In that time the videos had to be recorded and the classroom set up."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai redesigned the course with the professor, produced the videos and set up the classroom",
      items: [
        {
          titulo: "The strategy modules come before the data modules",
          texto: "With the professor we reversed the order. Modules 1 to 3 teach how to formulate and model the strategy, and modules 4 to 6 take it to data, SQL and dashboards."
        },
        {
          titulo: "A design with 13 learning outcomes",
          texto: "We wrote the course design with one competency, 13 learning outcomes and one piece of evidence per module."
        },
        {
          titulo: "A new module on what is worth measuring",
          texto: "With the professor we built module 3 from scratch. It teaches how to choose indicators with three questions: bottleneck risk, whether you can act, and the cost of keeping the measurement."
        },
        {
          titulo: "12 videos in two recording days",
          texto: "We produced the 12 videos for the self-paced workshops from the professor's scripts. They were recorded in two days."
        },
        {
          titulo: "Six modules in the virtual classroom",
          texto: "We set up the 6 modules in the university's virtual classroom, with their teaching configuration and a quality review before opening."
        }
      ]
    },
    servicios: {
      titulo: "The course combined virtualization and team training",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Design, videos and setup",
          texto: "The course design with the professor, 12 videos for the self-paced workshops and 6 modules set up in the university's virtual classroom."
        },
        {
          servicio: "formacion-equipo",
          titulo: "Training for administrative staff",
          texto: "A 27-hour course for university staff who handle data in academic and administrative units."
        }
      ]
    },
    resultados: {
      titulo: "The 27-hour course ran between September and October 2026",
      items: [
        {
          valor: "27 h",
          etiqueta: "of course: 12 live in 6 sessions and 15 self-paced",
          fuente: "Course kickoff email, September 2026",
          nivel: "alcance"
        },
        {
          valor: "12",
          etiqueta: "videos produced for the self-paced workshops",
          fuente: "Production deliverables folder, 2026",
          nivel: "alcance"
        },
        {
          valor: "6",
          etiqueta: "modules set up in the university's virtual classroom",
          fuente: "Purchase order and course classroom, 2026",
          nivel: "alcance"
        },
        {
          valor: "23",
          etiqueta: "people answered the activities of sessions 2 and 4",
          fuente: "Course session forms, 2026",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did Universidad de los Andes redesign its strategy and data course with?",
        a: "Universidad de los Andes did it with merahki.ai. merahki.ai redesigned the course order with the professor, produced 12 videos and set up 6 modules. The content belongs to the professor, who wrote it and taught it."
      },
      {
        q: "What is Universidad de los Andes's strategy and data analysis course?",
        a: "It is a 27-hour course by Universidad de los Andes, from strategy to SQL and BI dashboards. It has 12 live hours and 15 self-paced hours. merahki.ai redesigned it and produced its videos."
      },
      {
        q: "Who did Universidad de los Andes train with this course?",
        a: "Its administrative staff. At Universidad de los Andes they work with data in libraries, education management and organizational development. merahki.ai set up the 6 modules for them in the university's virtual classroom."
      },
      {
        q: "Which merahki.ai services did Universidad de los Andes use?",
        a: "Universidad de los Andes used two merahki.ai services: course virtualization and team training. They covered the design with 13 learning outcomes, the workshop videos and the classroom setup."
      },
      {
        q: "What results did Universidad de los Andes's course achieve?",
        a: "The 27-hour course ran in September and October 2026, with 12 videos and 6 modules. At Universidad de los Andes, 23 people answered the activities of sessions 2 and 4. merahki.ai has no learning data."
      },
      {
        q: "Why did merahki.ai change the order of the course?",
        a: "Because data has to answer to strategy. In the first version of Universidad de los Andes's course, the strategic model came after SQL. merahki.ai and the professor moved strategy to modules 1 to 3."
      }
    ],
    quienEs: "Universidad de los Andes is an autonomous and innovative higher education institution.",
    audiencia: "Administrative staff who work with data in libraries, education management and organizational development",
    medicion: "The course was measured by hours, pieces produced and responses to activities. Measurement reached the reach level. There is no data on learning or on dashboards in use.",
    resumen: "Strategy and data course for administrative staff. Redesign with the professor, 12 videos and 6 modules in the virtual classroom, in 2026."
  }
};
