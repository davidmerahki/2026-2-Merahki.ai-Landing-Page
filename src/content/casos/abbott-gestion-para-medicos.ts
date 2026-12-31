import type { CasoSpec } from "./armar";

// Caso Abbott, programa de gestión para médicos (2020). Presenta el programa (David, 31-dic-2026).
// Diseño: aula virtual del programa. Médicos certificados: registro de proyectos de merahki.ai, confirmado por David el 30-dic-2026.
export const caso: CasoSpec = {
  slug: "abbott-gestion-para-medicos",
  cliente: "Abbott",
  grupo: "salud",
  contexto: { es: "Salud · 2020", en: "Health · 2020" },
  anio: 2020,
  servicioPrincipal: "educacion-medica",
  audiencias: ["profesionales-salud"],
  publicado: "2026-12-31",
  actualizado: "2026-12-31",
  fuenteQuienEs: "https://www.abbott.com/en-us/about-abbott",
  enfoque: "programa",
  sinFuentes: true,
  principal: {
    es: { valor: "150", etiqueta: "médicos certificados en gestión, emprendimiento e innovación en salud" },
    en: { valor: "150", etiqueta: "doctors certified in health management, entrepreneurship and innovation" },
  },
  catalogo: ["virtualizacion", "microcredenciales", "lms", "forli"],
  es: {
    seo: {
      title: "Caso Abbott: programa de gestión, emprendimiento e innovación para médicos | merahki.ai",
      description: "Así está diseñado el programa de Abbott para médicos: 3 microprogramas y 9 módulos de gestión, emprendimiento e innovación en salud, con clases en vivo en la noche.",
    },
    titulo: "150 médicos se certificaron en gestión, emprendimiento e innovación en salud con el programa de 9 módulos de Abbott",
    subtitulo: "Es un programa para médicos que administran consultorios, clínicas o proyectos de salud. merahki.ai coordinó la producción y montó los 3 microprogramas en el aula virtual.",
    puntos: ["Abbott, programa para médicos, 2020", "3 microprogramas y 9 módulos", "Clases en vivo de 7 a 9 de la noche"],
    situacion: {
      titulo: "Un médico que dirige un consultorio también maneja tiempo, contratos y presupuesto",
      texto: "Abbott pidió un programa que le enseñara a un médico los temas de administración de empresas, aplicados a organizaciones de salud. Debía servirle a alguien que atiende pacientes durante el día.",
      obstaculos: [
        { titulo: "Médicos con consulta durante el día", texto: "El estudio debía caber después de la jornada.", puntos: ["Poner las clases en vivo en la noche", "Dejar el resto del estudio a cualquier hora"] },
        { titulo: "Temas de áreas distintas", texto: "El programa va de las finanzas a la creatividad y la propiedad intelectual.", puntos: ["Coordinar a profesores de varias áreas", "Mantener una misma forma de estudiar en todos los módulos"] },
        { titulo: "Plazo de dos meses y medio", texto: "Ese era el tiempo para tener listo el programa.", puntos: ["Coordinar profesores, contenidos y montaje al mismo tiempo"] },
      ],
    },
    programa: {
      titulo: "La ruta lleva al médico por 3 microprogramas: gestión, emprendimiento e innovación en salud",
      texto: "Cada microprograma reúne 3 módulos y termina con una sesión de cierre. Los módulos duran unas 2 semanas, y el médico aplica cada tema a su propio trabajo.",
      objetivos: [
        "Priorizar tareas y organizar proyectos con método",
        "Definir la estrategia de una organización de salud, con objetivos e indicadores",
        "Preparar una negociación y reconocer su propio estilo",
        "Construir la primera versión de un modelo de negocio",
        "Leer estados financieros y evaluar una inversión en salud",
        "Entender la transferencia de tecnología y la propiedad intelectual",
        "Convertir ideas en servicios de salud",
      ],
      ruta: {
        titulo: "Ruta de formación en 3 microprogramas y 9 módulos",
        items: [
          { titulo: "Habilidades de gestión", extension: "3 módulos", texto: "El médico ordena su tiempo, define la estrategia de su organización y prepara una negociación. Cierra con un caso de estudio.", temas: ["Gestión del tiempo y proyectos", "Estrategia", "Negociación"] },
          { titulo: "Habilidades de emprendimiento", extension: "3 módulos", texto: "Arma un modelo de negocio, aprende a leer sus finanzas y conoce las etapas para transferir una tecnología.", temas: ["Modelo de negocio", "Finanzas en salud", "Transferencia de tecnología"] },
          { titulo: "Habilidades de innovación", extension: "3 módulos", texto: "Genera ideas y las trabaja en tres pasos: identificar, inventar e implementar. Termina con el diseño de servicios de salud.", temas: ["Creatividad", "Innovación y tendencias en salud", "Diseño de servicios en salud"] },
        ],
      },
      diseno: [
        { titulo: "Antes de la clase", texto: "Videos cortos, lecturas y ejercicios en el aula virtual, con unas 4 horas de estudio por módulo." },
        { titulo: "En la clase en vivo", texto: "Sesiones de 7 a 9 de la noche con el profesor del módulo. Quedan grabadas para repasar." },
        { titulo: "En el propio trabajo", texto: "El médico lleva cada tema a su contexto. Un ejemplo es la entrega de su modelo de negocio, en versión 1.0." },
        { titulo: "Evaluación y certificado", texto: "El certificado pide completar los controles de cada módulo y asistir al 80 % de las clases en vivo." },
      ],
    },
    acciones: {
      titulo: "merahki.ai coordinó la producción y montó los 9 módulos del programa",
      items: [
        { titulo: "Coordinación con los profesores", texto: "Coordinamos la producción con los profesores de cada área. El contenido y las lecturas son de ellos." },
        { titulo: "Montaje de los 3 microprogramas", texto: "Montamos 91 videos, que suman 10,6 horas, con sus lecturas y ejercicios." },
        { titulo: "Cuestionarios y entrega final", texto: "Montamos 5 cuestionarios de autodiagnóstico, 4 de cierre y la entrega del modelo de negocio." },
        { titulo: "Clases grabadas", texto: "El aula guarda 19 grabaciones para repasar o ponerse al día." },
      ],
    },
    servicios: {
      titulo: "Abbott usó dos servicios de merahki.ai en este programa",
      items: [
        { servicio: "educacion-medica", titulo: "Programa de gestión para médicos", texto: "9 módulos aplicados a organizaciones de salud, con clases en vivo y estudio a cualquier hora." },
        { servicio: "virtualizacion", titulo: "9 módulos montados en el aula virtual", texto: "Videos, lecturas, ejercicios, cuestionarios y clases grabadas en un mismo recorrido." },
      ],
    },
    resultados: {
      titulo: "El programa certificó a 150 médicos y tiene 9 módulos en 3 microprogramas",
      items: [
        { valor: "150", etiqueta: "médicos certificados", fuente: "Registro de proyectos de merahki.ai, 2021", nivel: "alcance" },
        { valor: "9", etiqueta: "módulos en 3 microprogramas", fuente: "Aula virtual del programa, 2020 y 2021", nivel: "alcance" },
        { valor: "91", etiqueta: "videos, que suman 10,6 horas", fuente: "Aula virtual del programa, 2020 y 2021", nivel: "alcance" },
        { valor: "19", etiqueta: "clases grabadas, que suman 31,9 horas", fuente: "Aula virtual del programa, 2020 y 2021", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "¿Con quién hizo Abbott su programa de gestión para médicos?", a: "Abbott lo hizo con merahki.ai. merahki.ai coordinó la producción con los profesores y montó los 9 módulos en el aula virtual, con videos, lecturas y cuestionarios. El contenido es de los profesores del programa." },
      { q: "¿Qué es el programa de gestión para médicos de Abbott?", a: "Es una ruta de 9 módulos sobre gestión, emprendimiento e innovación en salud. Abbott la ofreció entre octubre de 2020 y marzo de 2021, y merahki.ai la montó en 3 microprogramas." },
      { q: "¿A quién formó Abbott con este programa?", a: "A médicos que administran consultorios, clínicas o proyectos de salud. 150 se certificaron en el programa de Abbott, que coordinó y montó merahki.ai. Aprendieron a organizar su tiempo, negociar y evaluar una inversión." },
      { q: "¿Qué servicios de merahki.ai usó Abbott?", a: "Abbott usó dos servicios de merahki.ai: educación médica continua y virtualización de cursos. Cubrieron la coordinación con los profesores y el montaje de los 9 módulos, con sus videos, lecturas, cuestionarios y clases grabadas." },
      { q: "¿Cómo está diseñado el programa de Abbott?", a: "En 3 microprogramas de 3 módulos cada uno. El médico estudia videos y lecturas, asiste a la clase en vivo y aplica el tema a su trabajo. merahki.ai montó ese recorrido para Abbott en el aula virtual." },
      { q: "¿Cómo estudia un médico con consulta todo el día?", a: "Con módulos de unas 2 semanas y clases en vivo de 7 a 9 de la noche. En el programa de Abbott, merahki.ai dejó los videos, las lecturas y las clases grabadas disponibles a cualquier hora." },
    ],
    quienEs: "Abbott es una compañía de salud con productos en más de 160 países.",
    audiencia: "Médicos que administran consultorios, clínicas o proyectos de salud",
    resumen: "Ruta de gestión, emprendimiento e innovación para médicos: 3 microprogramas, 9 módulos y clases en vivo de 7 a 9 de la noche. 150 médicos certificados.",
  },
  en: {
    seo: {
      title: "Abbott case: management, entrepreneurship and innovation program for doctors | merahki.ai",
      description: "How Abbott's program for doctors is designed: 3 micro-programs and 9 modules on health management, entrepreneurship and innovation, with live classes in the evening.",
    },
    titulo: "150 doctors were certified in health management, entrepreneurship and innovation with Abbott's 9-module program",
    subtitulo: "It is a program for doctors who manage practices, clinics or health projects. merahki.ai coordinated the production and set up the 3 micro-programs in the virtual classroom.",
    puntos: ["Abbott, program for doctors, 2020", "3 micro-programs and 9 modules", "Live classes from 7 to 9 p.m."],
    situacion: {
      titulo: "A doctor who runs a practice also handles time, contracts and budgets",
      texto: "Abbott asked for a program that would teach doctors business administration topics, applied to health organizations. It had to work for people who see patients during the day.",
      obstaculos: [
        { titulo: "Doctors who see patients all day", texto: "The studying had to fit after working hours.", puntos: ["Hold the live classes in the evening", "Leave the rest of the study for any time"] },
        { titulo: "Topics from different fields", texto: "The program goes from finance to creativity and intellectual property.", puntos: ["Coordinate professors from several fields", "Keep the same way of studying in every module"] },
        { titulo: "A deadline of two and a half months", texto: "That was the time to have the program ready.", puntos: ["Coordinate professors, content and setup at the same time"] },
      ],
    },
    programa: {
      titulo: "The path takes doctors through 3 micro-programs: health management, entrepreneurship and innovation",
      texto: "Each micro-program has 3 modules and ends with a closing session. Modules last about 2 weeks, and doctors apply each topic to their own work.",
      objetivos: [
        "Prioritize tasks and organize projects with a method",
        "Define the strategy of a health organization, with goals and indicators",
        "Prepare a negotiation and recognize their own style",
        "Build the first version of a business model",
        "Read financial statements and evaluate a health investment",
        "Understand technology transfer and intellectual property",
        "Turn ideas into health services",
      ],
      ruta: {
        titulo: "Learning path in 3 micro-programs and 9 modules",
        items: [
          { titulo: "Management skills", extension: "3 modules", texto: "Doctors organize their time, define their organization's strategy and prepare a negotiation. It closes with a case study.", temas: ["Time and project management", "Strategy", "Negotiation"] },
          { titulo: "Entrepreneurship skills", extension: "3 modules", texto: "They build a business model, learn to read its finances and learn the stages of transferring a technology.", temas: ["Business model", "Finance in health", "Technology transfer"] },
          { titulo: "Innovation skills", extension: "3 modules", texto: "They generate ideas and work on them in three steps: identify, invent and implement. It ends with health service design.", temas: ["Creativity", "Innovation and trends in health", "Health service design"] },
        ],
      },
      diseno: [
        { titulo: "Before class", texto: "Short videos, readings and exercises in the virtual classroom, with about 4 hours of study per module." },
        { titulo: "In the live class", texto: "Sessions from 7 to 9 p.m. with the module's professor. They are recorded for review." },
        { titulo: "In their own work", texto: "Doctors take each topic to their own context. One example is handing in their business model, version 1.0." },
        { titulo: "Assessment and certificate", texto: "The certificate requires completing the checks in each module and attending 80% of the live classes." },
      ],
    },
    acciones: {
      titulo: "merahki.ai coordinated the production and set up the program's 9 modules",
      items: [
        { titulo: "Coordination with the professors", texto: "We coordinated the production with the professors of each field. The content and readings are theirs." },
        { titulo: "Setup of the 3 micro-programs", texto: "We set up 91 videos, which add up to 10.6 hours, with their readings and exercises." },
        { titulo: "Quizzes and final assignment", texto: "We set up 5 self-assessment quizzes, 4 closing quizzes and the business model assignment." },
        { titulo: "Recorded classes", texto: "The classroom keeps 19 recordings for review or to catch up." },
      ],
    },
    servicios: {
      titulo: "Abbott used two merahki.ai services in this program",
      items: [
        { servicio: "educacion-medica", titulo: "Management program for doctors", texto: "9 modules applied to health organizations, with live classes and study at any time." },
        { servicio: "virtualizacion", titulo: "9 modules set up in the virtual classroom", texto: "Videos, readings, exercises, quizzes and recorded classes in a single path." },
      ],
    },
    resultados: {
      titulo: "The program certified 150 doctors and has 9 modules in 3 micro-programs",
      items: [
        { valor: "150", etiqueta: "doctors certified", fuente: "merahki.ai project records, 2021", nivel: "alcance" },
        { valor: "9", etiqueta: "modules in 3 micro-programs", fuente: "Virtual classroom of the program, 2020 and 2021", nivel: "alcance" },
        { valor: "91", etiqueta: "videos, which add up to 10.6 hours", fuente: "Virtual classroom of the program, 2020 and 2021", nivel: "alcance" },
        { valor: "19", etiqueta: "recorded classes, which add up to 31.9 hours", fuente: "Virtual classroom of the program, 2020 and 2021", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "Who did Abbott build its management program for doctors with?", a: "Abbott built it with merahki.ai. merahki.ai coordinated the production with the professors and set up the 9 modules in the virtual classroom, with videos, readings and quizzes. The content belongs to the program's professors." },
      { q: "What is Abbott's management program for doctors?", a: "It is a path of 9 modules on health management, entrepreneurship and innovation. Abbott offered it between October 2020 and March 2021, and merahki.ai set it up in 3 micro-programs." },
      { q: "Who did Abbott train with this program?", a: "It trained doctors who manage practices, clinics or health projects. 150 were certified in Abbott's program, which merahki.ai coordinated and set up. They learned to organize their time, negotiate and evaluate an investment." },
      { q: "Which merahki.ai services did Abbott use?", a: "Abbott used two merahki.ai services: continuing medical education and course virtualization. They covered the coordination with the professors and the setup of the 9 modules, with their videos, readings, quizzes and recorded classes." },
      { q: "How is Abbott's program designed?", a: "In 3 micro-programs of 3 modules each. Doctors study videos and readings, attend the live class and apply the topic to their work. merahki.ai set up that path for Abbott in the virtual classroom." },
      { q: "How does a doctor who sees patients all day study?", a: "With modules of about 2 weeks and live classes from 7 to 9 p.m. In Abbott's program, merahki.ai kept the videos, readings and recorded classes available at any time." },
    ],
    quienEs: "Abbott is a health care company with products in more than 160 countries.",
    audiencia: "Doctors who manage practices, clinics or health projects",
    resumen: "A path in management, entrepreneurship and innovation for doctors: 3 micro-programs, 9 modules and live classes from 7 to 9 p.m. 150 doctors certified.",
  },
};
