import type { CasoSpec } from "./armar";

// Caso Universidad de los Andes (7-dic-2026). Fuentes: ver el vault, «🚀 merahki.ai/Casos del sitio (2026-12-06)/fuentes/
// uniandes-estrategia-y-analisis-de-datos.md», que remite al dossier del curso dictado (4-nov-2026).
// David, 7-dic-2026: «El cliente del curso de Estrategia y Modelo de datos SQL el cliente si es Uniandes mismo, fue un
// programa para su personal administrativo». Aquí la universidad es el cliente final, por eso sí se nombra.
// El contenido es del profesor (regla 25): merahki.ai diseñó con él el orden, produjo los videos con sus guiones y montó
// el aula. Sin nombre del profesor ni de participantes, sin montos. No hay cifra de certificados: el resultado es de alcance.
export const caso: CasoSpec = {
  slug: "uniandes-estrategia-y-analisis-de-datos",
  cliente: "Universidad de los Andes",
  grupo: "universidades",
  contexto: { es: "Universidades · 2026", en: "Universities · 2026" },
  anio: 2026,
  servicioPrincipal: "virtualizacion",
  es: {
    seo: {
      title: "Caso Universidad de los Andes: curso de estrategia y datos para su personal administrativo | merahki.ai",
      description:
        "merahki.ai rediseñó con el profesor el curso de estrategia y análisis de datos de la Universidad de los Andes, produjo 12 videos y montó 6 módulos. 27 horas en 2026.",
    },
    titulo: "La Universidad de los Andes formó a su personal administrativo en estrategia y datos con un curso rediseñado por merahki.ai",
    subtitulo:
      "merahki.ai rediseñó con el profesor el orden del curso, produjo 12 videos y montó 6 módulos. El curso de 27 horas se dictó entre septiembre y octubre de 2026.",
    puntos: [
      "Universidad de los Andes · Estrategia y análisis de datos",
      "27 horas: 12 en vivo y 15 asincrónicas",
      "12 videos y 6 módulos en el aula virtual",
    ],
    situacion: {
      titulo: "La universidad quería que su personal administrativo usara datos para seguir su estrategia",
      texto:
        "El curso «Estrategia y análisis de datos: de SQL a tableros BI» lo organizaron Gestión Humana, la Facultad de Economía y Educación Continua. Es para personal administrativo que maneja datos en bibliotecas, gestión educativa y desarrollo organizacional. El contenido es del profesor del curso.",
      obstaculos: [
        {
          titulo: "La estrategia llegaba al final del curso",
          texto: "La primera versión tuvo 11 clases entre mayo y junio de 2026. Arrancaba por bases de datos, y el modelo estratégico llegaba en la penúltima clase.",
        },
        {
          titulo: "Más de la mitad del curso era asincrónica",
          texto: "De las 27 horas, 15 eran de trabajo autónomo. Esos talleres necesitaban videos que guiaran al participante sin el profesor en vivo.",
        },
        {
          titulo: "Seis semanas para grabar y montar el curso",
          texto: "El diseño se cerró el 7 de agosto de 2026 y la primera clase fue el 22 de septiembre. En ese tiempo había que grabar los videos y montar el aula.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai rediseñó el curso con el profesor, produjo los videos y montó el aula",
      items: [
        {
          titulo: "La estrategia va antes que los datos",
          texto: "Con el profesor invertimos el orden. Los módulos 1 a 3 enseñan a formular y modelar la estrategia, y los módulos 4 a 6 la llevan a datos, SQL y tableros.",
        },
        {
          titulo: "Un diseño con 13 resultados de aprendizaje",
          texto: "Escribimos el diseño del curso con una competencia, 13 resultados de aprendizaje y una evidencia por módulo.",
        },
        {
          titulo: "Un módulo nuevo sobre qué medir",
          texto: "Con el profesor armamos desde cero el módulo 3. Enseña a elegir indicadores con tres preguntas: si hay riesgo de cuello de botella, si se puede actuar y cuánto cuesta sostener la medición.",
        },
        {
          titulo: "12 videos en dos jornadas de grabación",
          texto: "Produjimos los 12 videos de los talleres asincrónicos a partir de los guiones del profesor. Se grabaron en dos jornadas.",
        },
        {
          titulo: "Seis módulos en el aula virtual",
          texto: "Montamos los 6 módulos en el aula virtual de la universidad, con su configuración pedagógica y una revisión de calidad antes de abrir.",
        },
      ],
    },
    servicios: {
      titulo: "El curso combinó virtualización y formación del equipo",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Diseño, videos y montaje",
          texto: "El diseño del curso con el profesor, 12 videos para los talleres asincrónicos y 6 módulos montados en el aula virtual de la universidad.",
        },
        {
          servicio: "formacion-equipo",
          titulo: "Formación para el personal administrativo",
          texto: "Un curso de 27 horas para el personal de la universidad que maneja datos en unidades académicas y administrativas.",
        },
      ],
    },
    resultados: {
      titulo: "El curso de 27 horas se dictó entre septiembre y octubre de 2026",
      items: [
        { valor: "27 h", etiqueta: "de curso: 12 en vivo en 6 sesiones y 15 asincrónicas", fuente: "Correo de inicio del curso, septiembre de 2026" },
        { valor: "12", etiqueta: "videos producidos para los talleres asincrónicos", fuente: "Carpeta de entregables de producción, 2026" },
        { valor: "6", etiqueta: "módulos montados en el aula virtual de la universidad", fuente: "Orden de compra y aula del curso, 2026" },
        { valor: "23", etiqueta: "personas respondieron las actividades de las sesiones 2 y 4", fuente: "Formularios de las sesiones del curso, 2026" },
      ],
    },
    preguntas: [
      {
        q: "¿Quién es el dueño del contenido?",
        a: "El profesor del curso, que es su autor y lo dictó. merahki.ai diseñó con él el nuevo orden, produjo los videos a partir de sus guiones y montó el aula.",
      },
      {
        q: "¿Qué aprenden los participantes?",
        a: "A formular un objetivo que pide estrategia y a modelarlo con sus causas, riesgos y supuestos. Después deciden qué medir, lo llevan a un modelo de datos y lo consultan con SQL. El último módulo trabaja tableros.",
      },
      {
        q: "¿Por qué se cambió el orden del curso?",
        a: "Porque los datos tienen que responder a la estrategia. En la primera versión el modelo estratégico llegaba en la penúltima clase, después de SQL.",
      },
    ],
    resumen: "Curso de estrategia y datos para el personal administrativo. Rediseño con el profesor, 12 videos y 6 módulos en el aula virtual, en 2026.",
  },
  en: {
    seo: {
      title: "Universidad de los Andes case: a strategy and data course for its administrative staff | merahki.ai",
      description:
        "merahki.ai redesigned Universidad de los Andes' strategy and data analysis course with its professor, produced 12 videos and set up 6 modules. 27 hours in 2026.",
    },
    titulo: "Universidad de los Andes trained its administrative staff in strategy and data with a course redesigned by merahki.ai",
    subtitulo:
      "merahki.ai redesigned the course order with the professor, produced 12 videos and set up 6 modules. The 27-hour course ran between September and October 2026.",
    puntos: [
      "Universidad de los Andes · Strategy and data analysis",
      "27 hours: 12 live and 15 self-paced",
      "12 videos and 6 modules in the virtual classroom",
    ],
    situacion: {
      titulo: "The university wanted its administrative staff to use data to track its strategy",
      texto:
        "The course “Strategy and data analysis: from SQL to BI dashboards” was organized by Human Resources, the School of Economics and Continuing Education. It is for administrative staff who handle data in libraries, academic management and organizational development. The content belongs to the course professor.",
      obstaculos: [
        {
          titulo: "Strategy came at the end of the course",
          texto: "The first version had 11 classes between May and June 2026. It started with databases, and the strategic model came in the second-to-last class.",
        },
        {
          titulo: "More than half of the course was self-paced",
          texto: "Of the 27 hours, 15 were independent work. Those workshops needed videos to guide participants without the professor live.",
        },
        {
          titulo: "Six weeks to record and build the course",
          texto: "The design closed on August 7, 2026, and the first class was on September 22. In that time the videos had to be recorded and the classroom set up.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai redesigned the course with the professor, produced the videos and set up the classroom",
      items: [
        {
          titulo: "The strategy modules come before the data modules",
          texto: "With the professor we reversed the order. Modules 1 to 3 teach how to formulate and model the strategy, and modules 4 to 6 take it to data, SQL and dashboards.",
        },
        {
          titulo: "A design with 13 learning outcomes",
          texto: "We wrote the course design with one competency, 13 learning outcomes and one piece of evidence per module.",
        },
        {
          titulo: "A new module on what is worth measuring",
          texto: "With the professor we built module 3 from scratch. It teaches how to choose indicators with three questions: bottleneck risk, whether you can act, and the cost of keeping the measurement.",
        },
        {
          titulo: "12 videos in two recording days",
          texto: "We produced the 12 videos for the self-paced workshops from the professor's scripts. They were recorded in two days.",
        },
        {
          titulo: "Six modules in the virtual classroom",
          texto: "We set up the 6 modules in the university's virtual classroom, with their teaching configuration and a quality review before opening.",
        },
      ],
    },
    servicios: {
      titulo: "The course combined virtualization and team training",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Design, videos and setup",
          texto: "The course design with the professor, 12 videos for the self-paced workshops and 6 modules set up in the university's virtual classroom.",
        },
        {
          servicio: "formacion-equipo",
          titulo: "Training for administrative staff",
          texto: "A 27-hour course for university staff who handle data in academic and administrative units.",
        },
      ],
    },
    resultados: {
      titulo: "The 27-hour course ran between September and October 2026",
      items: [
        { valor: "27 h", etiqueta: "of course: 12 live in 6 sessions and 15 self-paced", fuente: "Course kickoff email, September 2026" },
        { valor: "12", etiqueta: "videos produced for the self-paced workshops", fuente: "Production deliverables folder, 2026" },
        { valor: "6", etiqueta: "modules set up in the university's virtual classroom", fuente: "Purchase order and course classroom, 2026" },
        { valor: "23", etiqueta: "people answered the activities of sessions 2 and 4", fuente: "Course session forms, 2026" },
      ],
    },
    preguntas: [
      {
        q: "Who owns the content?",
        a: "The course professor, who wrote it and taught it. merahki.ai designed the new order with him, produced the videos from his scripts and set up the classroom.",
      },
      {
        q: "What do participants learn?",
        a: "How to formulate an objective that calls for strategy and model it with its causes, risks and assumptions. Then they decide what to measure, take it to a data model and query it with SQL. The last module covers dashboards.",
      },
      {
        q: "Why did the course order change?",
        a: "Because data has to answer to the strategy. In the first version the strategic model came in the second-to-last class, after SQL.",
      },
    ],
    resumen: "Strategy and data course for administrative staff. Redesign with the professor, 12 videos and 6 modules in the virtual classroom, in 2026.",
  },
};
