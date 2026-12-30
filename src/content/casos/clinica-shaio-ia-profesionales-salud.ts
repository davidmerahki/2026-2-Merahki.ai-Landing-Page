import type { CasoSpec } from "./armar";

// Caso Clínica Shaio (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/clinica-shaio-ia-profesionales-salud.md
// El cliente final es la Clínica Shaio: la orden de compra, el hilo de correo y la reunión de planeación lo confirman.
// El curso corrió en el aula virtual de la universidad que lo dictó, que no se nombra («aula virtual institucional»).
// No hay cifras de participantes ni de finalización: los resultados son de alcance (unidades, grupos, horas).
// Sin nombres de facilitadores ni de participantes, sin montos.
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "clinica-shaio-ia-profesionales-salud",
  cliente: "Clínica Shaio",
  grupo: "salud",
  contexto: {
    es: "Salud · 2026",
    en: "Health · 2026"
  },
  anio: 2026,
  servicioPrincipal: "educacion-medica",
  audiencias: ["profesionales-salud", "equipo"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  principal: {
    es: {
      valor: "7",
      etiqueta: "unidades en el aula del curso de IA"
    },
    en: {
      valor: "7",
      etiqueta: "units in the AI course classroom"
    }
  },
  catalogo: ["virtualizacion", "lms", "formacion-equipo", "vasari"],
  es: {
    seo: {
      title: "Caso Clínica Shaio: aula virtual del curso de IA para profesionales de la salud | merahki.ai",
      description: "merahki.ai montó el aula virtual del curso de tecnologías digitales e IA de la Clínica Shaio: 7 unidades, dos grupos con sesiones cruzadas y 16 horas por grupo entre julio y agosto de 2026."
    },
    titulo: "La Clínica Shaio formó a profesionales de la salud en IA con un aula de 7 unidades montada por merahki.ai",
    subtitulo: "merahki.ai montó y adaptó el aula del curso, con 7 unidades y dos grupos en una sola aula. Cada grupo tuvo 16 horas de sesiones entre julio y agosto de 2026.",
    puntos: [
      "Clínica Shaio · Tecnologías digitales e IA para profesionales de la salud",
      "7 unidades: 6 semanas temáticas y un laboratorio",
      "2 grupos en una sola aula, 16 horas cada uno"
    ],
    situacion: {
      titulo: "La Clínica Shaio quería formar a sus profesionales en tecnologías digitales e IA",
      texto: "El curso enseña a profesionales de la salud y docentes clínicos a usar tecnologías digitales e inteligencia artificial en la educación clínica. Tuvo seis sesiones temáticas de 2 horas y un laboratorio de innovación de 4 horas. Las sesiones, las lecturas y las actividades las prepararon los facilitadores del curso.",
      obstaculos: [
        {
          titulo: "Dos grupos con sesiones cruzadas",
          texto: "Desde la semana 5 los grupos A y B ven temas distintos en la misma semana. Cada uno tiene su laboratorio en un sábado diferente."
        },
        {
          titulo: "Seis días para planear la primera sesión",
          texto: "La reunión de planeación del aula fue el 1 de julio de 2026 y la primera sesión, el 7. Los materiales de cada semana llegaron durante el curso."
        },
        {
          titulo: "El correo de acceso parecía una alerta",
          texto: "El correo institucional de acceso se confunde con un mensaje de seguridad. Por eso se acordó usar la primera sesión para mostrar el aula y apoyar el ingreso."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai montó el aula con 7 unidades y una ruta para cada grupo",
      items: [
        {
          titulo: "Aula de 7 unidades",
          texto: "Cada semana tiene lecturas sugeridas, herramientas, la grabación de la sesión en vivo y actividades de aprendizaje. El laboratorio sigue la misma estructura."
        },
        {
          titulo: "Generalidades del curso",
          texto: "Montamos la descripción, el contenido, los facilitadores, las actividades, la certificación y el contacto, según el documento del programa."
        },
        {
          titulo: "Una sola aula para los dos grupos",
          texto: "Los grupos A y B comparten el aula. Desde la semana 5 cada uno tiene sus sesiones y su laboratorio en fechas distintas."
        },
        {
          titulo: "Línea gráfica de la Clínica Shaio",
          texto: "Diseñamos la línea gráfica del aula a partir del manual de marca de la Clínica Shaio."
        },
        {
          titulo: "Sesiones, cuestionario y revisión",
          texto: "Creamos el evento de cada sesión con su enlace de acceso y el enlace del cuestionario inicial. Antes de entregar revisamos enlaces, recursos y navegación."
        }
      ]
    },
    servicios: {
      titulo: "El curso combinó educación médica, formación del equipo y virtualización",
      items: [
        {
          servicio: "educacion-medica",
          titulo: "Educación continua para profesionales de la salud",
          texto: "Un curso sobre tecnologías digitales e IA aplicadas a la educación clínica, con seis sesiones temáticas y un laboratorio de innovación."
        },
        {
          servicio: "formacion-equipo",
          titulo: "Formación para el equipo de la clínica",
          texto: "Un curso para profesionales de la salud de la Clínica Shaio, organizados en dos grupos."
        },
        {
          servicio: "virtualizacion",
          titulo: "Montaje y adaptación del aula",
          texto: "Montamos las 7 unidades en el aula virtual institucional y adaptamos su estructura al programa del curso."
        }
      ]
    },
    resultados: {
      titulo: "Cada grupo tuvo 16 horas de sesiones en un aula de 7 unidades",
      items: [
        {
          valor: "7",
          etiqueta: "unidades montadas: 6 semanas y un laboratorio",
          fuente: "Mapa del aula del curso, julio de 2026",
          nivel: "alcance"
        },
        {
          valor: "2",
          etiqueta: "grupos en una sola aula, con sesiones y laboratorio propios",
          fuente: "Programa del curso, 2026",
          nivel: "alcance"
        },
        {
          valor: "16",
          etiqueta: "horas por grupo en 6 sesiones y un laboratorio",
          fuente: "Programa del curso, 2026",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo la Clínica Shaio el aula de su curso de IA?",
        a: "La Clínica Shaio la hizo con merahki.ai. merahki.ai montó y adaptó el aula de 7 unidades, diseñó su línea gráfica y creó el evento de cada sesión. Las sesiones y las lecturas las prepararon los facilitadores del curso."
      },
      {
        q: "¿Qué es el curso de IA de la Clínica Shaio?",
        a: "Es un curso de tecnologías digitales e inteligencia artificial para la educación clínica, de la Clínica Shaio. Tiene seis sesiones temáticas de 2 horas y un laboratorio de innovación de 4 horas. merahki.ai montó su aula virtual."
      },
      {
        q: "¿A quién formó la Clínica Shaio con su curso de IA?",
        a: "A profesionales de la salud y docentes clínicos. La Clínica Shaio los organizó en dos grupos, A y B, con 16 horas de sesiones cada uno. merahki.ai montó una sola aula con la ruta de cada grupo."
      },
      {
        q: "¿Qué servicios de merahki.ai usó la Clínica Shaio?",
        a: "La Clínica Shaio usó tres servicios de merahki.ai: educación médica continua, formación del equipo y virtualización de cursos. Con ellos se montó el aula de 7 unidades, con lecturas, grabaciones de las sesiones y actividades de aprendizaje."
      },
      {
        q: "¿Qué resultados tuvo el curso de IA de la Clínica Shaio?",
        a: "Quedó un aula de 7 unidades para 2 grupos, con 16 horas de sesiones por grupo. La Clínica Shaio dictó el curso entre julio y agosto de 2026. merahki.ai no tiene datos de aprendizaje de los participantes."
      },
      {
        q: "¿Cómo manejó merahki.ai dos grupos en una sola aula?",
        a: "Con una ruta para cada grupo. Los dos grupos de la Clínica Shaio comparten las primeras cuatro semanas y desde la semana 5 ven los temas en orden distinto. merahki.ai montó cada laboratorio en su fecha, el 22 o el 29 de agosto."
      }
    ],
    audiencia: "Profesionales de la salud y docentes clínicos",
    medicion: "El caso se midió por lo que se montó: unidades, grupos y horas de sesiones. La medición llegó hasta el alcance. No hay datos de aprendizaje ni de uso en la práctica clínica.",
    resumen: "Aula virtual del curso de tecnologías digitales e IA: 7 unidades y dos grupos con 16 horas de sesiones cada uno, en 2026."
  },
  en: {
    seo: {
      title: "Clínica Shaio case: virtual classroom for an AI course for health professionals | merahki.ai",
      description: "merahki.ai set up the virtual classroom for Clínica Shaio's course on digital technologies and AI: 7 units, two groups with crossed sessions and 16 hours per group, July to August 2026."
    },
    titulo: "Clínica Shaio trained health professionals in AI with a 7-unit virtual classroom set up by merahki.ai",
    subtitulo: "merahki.ai set up and adapted the course classroom, with 7 units and two groups in a single classroom. Each group had 16 hours of sessions between July and August 2026.",
    puntos: [
      "Clínica Shaio · Digital technologies and AI for health professionals",
      "7 units: 6 topic weeks and an innovation lab",
      "2 groups in a single classroom, 16 hours each"
    ],
    situacion: {
      titulo: "Clínica Shaio wanted to train its professionals in digital technologies and AI",
      texto: "The course teaches health professionals and clinical teachers to use digital technologies and artificial intelligence in clinical education. It had six 2-hour topic sessions and a 4-hour innovation lab. The course facilitators prepared the sessions, readings and activities.",
      obstaculos: [
        {
          titulo: "Two groups with crossed sessions",
          texto: "From week 5, groups A and B cover different topics in the same week, and each has its lab on a different Saturday."
        },
        {
          titulo: "Six days between planning and the first session",
          texto: "The classroom planning meeting was on July 1, 2026, and the first session on the 7th. Each week's materials arrived during the course."
        },
        {
          titulo: "The platform invitation looked like a security alert",
          texto: "The institutional access email gets mistaken for a security message. So the team agreed to use the first session to show the classroom and help people log in."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai set up the classroom with 7 units and a path for each group",
      items: [
        {
          titulo: "A 7-unit classroom",
          texto: "Each week has suggested readings, tools, the recording of the live session and learning activities. The lab follows the same structure."
        },
        {
          titulo: "Course overview",
          texto: "We set up the description, contents, facilitators, activities, certification and contact, following the program document."
        },
        {
          titulo: "One classroom for both groups",
          texto: "Groups A and B share the classroom. From week 5, each has its own sessions and its lab on different dates."
        },
        {
          titulo: "A graphic line with Clínica Shaio's brand",
          texto: "We designed the classroom's graphic line from Clínica Shaio's brand manual."
        },
        {
          titulo: "Sessions, questionnaire and review",
          texto: "We created the event for each session with its access link and the link to the initial questionnaire. Before delivery we checked links, resources and navigation."
        }
      ]
    },
    servicios: {
      titulo: "The course combined medical education, team training and virtualization",
      items: [
        {
          servicio: "educacion-medica",
          titulo: "Continuing education for health professionals",
          texto: "A course on digital technologies and AI applied to clinical education, with six topic sessions and an innovation lab."
        },
        {
          servicio: "formacion-equipo",
          titulo: "Training for the clinic's team",
          texto: "A course for Clínica Shaio's health professionals, organized in two groups."
        },
        {
          servicio: "virtualizacion",
          titulo: "Classroom setup and adaptation",
          texto: "We set up the 7 units in the institutional virtual classroom and adapted its structure to the course program."
        }
      ]
    },
    resultados: {
      titulo: "Each group had 16 hours of sessions in a 7-unit classroom",
      items: [
        {
          valor: "7",
          etiqueta: "units set up: 6 weeks and a lab",
          fuente: "Course classroom map, July 2026",
          nivel: "alcance"
        },
        {
          valor: "2",
          etiqueta: "groups in a single classroom, each with its own sessions and lab",
          fuente: "Course program, 2026",
          nivel: "alcance"
        },
        {
          valor: "16",
          etiqueta: "hours per group across 6 sessions and a lab",
          fuente: "Course program, 2026",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did Clínica Shaio build the classroom for its AI course with?",
        a: "Clínica Shaio built it with merahki.ai. merahki.ai set up and adapted the 7-unit classroom, designed its look and created the event for each session. The sessions and readings were prepared by the course facilitators."
      },
      {
        q: "What is Clínica Shaio's AI course?",
        a: "It is Clínica Shaio's course on digital technologies and artificial intelligence for clinical education. It has six 2-hour topic sessions and a 4-hour innovation lab. merahki.ai set up its virtual classroom."
      },
      {
        q: "Who did Clínica Shaio train with its AI course?",
        a: "Health professionals and clinical educators. Clínica Shaio organized them in two groups, A and B, with 16 hours of sessions each. merahki.ai set up a single classroom with a path for each group."
      },
      {
        q: "Which merahki.ai services did Clínica Shaio use?",
        a: "Clínica Shaio used three merahki.ai services: continuing medical education, team training and course virtualization. Together they delivered the 7-unit classroom, with readings, session recordings and learning activities."
      },
      {
        q: "What results did Clínica Shaio's AI course achieve?",
        a: "It ended with a 7-unit classroom for 2 groups, with 16 hours of sessions per group. Clínica Shaio ran the course in July and August 2026. merahki.ai has no data on participants' learning."
      },
      {
        q: "How did merahki.ai handle two groups in a single classroom?",
        a: "With a path for each group. Clínica Shaio's two groups share the first four weeks and from week 5 see the topics in a different order. merahki.ai set up each group's lab on its own date, August 22 or 29."
      }
    ],
    audiencia: "Health professionals and clinical educators",
    medicion: "The case was measured by what was set up: units, groups and session hours. Measurement reached the reach level. There is no data on learning or on use in clinical practice.",
    resumen: "Virtual classroom for the course on digital technologies and AI: 7 units and two groups with 16 hours of sessions each, in 2026."
  }
};
