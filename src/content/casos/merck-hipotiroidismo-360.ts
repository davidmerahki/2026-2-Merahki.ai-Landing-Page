import type { CasoSpec } from "./armar";

// Caso Merck (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/merck-hipotiroidismo-360.md
// Proyecto en operación: la cohorte sigue abierta y el certificado en POK espera la aprobación de Merck. Las cifras de
// inscripción salen del informe de seguimiento del 30-nov (749 inscritos únicos) y las de avance de la hoja de seguimiento
// del 6-dic (327 entraron, 40 terminaron). Sin nombre de la universidad que contrató, sin nombre del medicamento, sin
// nombres de la experta ni de participantes, sin montos.
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "merck-hipotiroidismo-360",
  cliente: "Merck",
  grupo: "salud",
  contexto: {
    es: "Salud · 2026",
    en: "Health · 2026"
  },
  anio: 2026,
  servicioPrincipal: "educacion-medica",
  audiencias: ["profesionales-salud"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  fuenteQuienEs: "https://www.emdgroup.com/en/company.html",
  principal: {
    es: {
      valor: "749",
      etiqueta: "médicos inscritos de Colombia, Perú y Ecuador"
    },
    en: {
      valor: "749",
      etiqueta: "physicians registered from Colombia, Peru and Ecuador"
    }
  },
  catalogo: ["virtualizacion", "lms", "credenciales-pok", "forli"],
  es: {
    seo: {
      title: "Caso Merck: curso de hipotiroidismo para 749 médicos de tres países | merahki.ai",
      description: "merahki.ai produjo los 24 videos del curso Hipotiroidismo 360° de Merck, lo montó en el LMS merahki.ai y sigue a 749 médicos inscritos de Colombia, Perú y Ecuador."
    },
    titulo: "749 médicos de Colombia, Perú y Ecuador se inscribieron en el curso de hipotiroidismo de Merck producido por merahki.ai",
    subtitulo: "merahki.ai produjo los 24 videos del curso, lo montó en el LMS merahki.ai y sigue a la cohorte por país. Al 6 de diciembre, 327 habían entrado y 40 lo habían terminado.",
    puntos: [
      "Merck · Hipotiroidismo 360°, 20 horas en 8 módulos",
      "24 videos, landing, one-pager y 31 piezas de campaña",
      "749 médicos inscritos de 3 países en 3 semanas"
    ],
    informe: {
      titulo: "Inscritos por país al 30 de noviembre de 2026",
      filas: [
        {
          etiqueta: "Colombia",
          valor: 55,
          texto: "411 · 55 %"
        },
        {
          etiqueta: "Perú",
          valor: 24,
          texto: "182 · 24 %"
        },
        {
          etiqueta: "Ecuador",
          valor: 21,
          texto: "156 · 21 %"
        }
      ],
      pie: "Informe de seguimiento del curso, 30 de noviembre de 2026. 749 inscritos únicos."
    },
    situacion: {
      titulo: "Merck quería llevar un curso de hipotiroidismo a médicos de Colombia, Perú y Ecuador",
      texto: "El curso Hipotiroidismo 360° tiene 20 horas en 8 módulos, cada uno con un caso clínico. Es virtual y sin costo para el médico. Los guiones los escribió el equipo académico del programa, con una endocrinóloga como experta.",
      obstaculos: [
        {
          titulo: "Cada pieza pasa por la revisión de Merck",
          texto: "Las piezas no nombran el medicamento y Merck pidió quitarles las fechas. Merck revisa cada pieza y le asigna su código de material antes de publicarla."
        },
        {
          titulo: "Una cohorte de tres países y varias especialidades",
          texto: "Se inscribieron médicos generales, de familia, internistas, ginecólogos y endocrinólogos de Colombia, Perú y Ecuador. Cada país avanza a un ritmo distinto."
        },
        {
          titulo: "7 de cada 10 inscritos no habían entrado",
          texto: "El informe del 30 de noviembre mostró 538 inscritos sin entrar a la plataforma y 150 que entraron sin aprobar la primera evaluación."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai produjo el curso y su campaña, y sigue a la cohorte por segmento",
      items: [
        {
          titulo: "24 videos a partir de los guiones",
          texto: "Produjimos tres videos para cada uno de los 8 módulos: el tema, la presentación del caso clínico y el caso. Los guiones los entregó el equipo académico."
        },
        {
          titulo: "Curso montado en el LMS merahki.ai",
          texto: "Montamos los 8 módulos con su evaluación, la inscripción por formulario con acceso inmediato y el certificado de participación en POK."
        },
        {
          titulo: "Campaña permanente con las reglas de Merck",
          texto: "Hicimos la landing, un one-pager en tres opciones, un video vertical para invitar a los médicos y 31 piezas para redes, correo y WhatsApp."
        },
        {
          titulo: "Seguimiento por país y por etapa",
          texto: "Entregamos informes de seguimiento por país y por etapa. Desde el 1 de diciembre enviamos 750 recordatorios a tres segmentos, con 161 clics."
        }
      ]
    },
    servicios: {
      titulo: "El curso combinó educación médica, virtualización, LMS merahki.ai y credenciales con POK",
      items: [
        {
          servicio: "educacion-medica",
          titulo: "Curso para médicos patrocinado por Merck",
          texto: "20 horas en 8 módulos con casos clínicos, virtual y sin costo para el médico. El contenido lo entregó el equipo académico y Merck revisa cada pieza."
        },
        {
          servicio: "virtualizacion",
          titulo: "24 videos a partir de los guiones",
          texto: "Tres videos por módulo, producidos a partir de los guiones de la experta."
        },
        {
          servicio: "lms",
          titulo: "Montaje, inscripción y seguimiento",
          texto: "El curso corre en el LMS merahki.ai. Medimos quién entra y quién avanza, y enviamos recordatorios a cada segmento."
        },
        {
          servicio: "credenciales-pok",
          titulo: "Certificado de participación con POK",
          texto: "El certificado ya está montado en POK. Lo recibe quien apruebe las 8 evaluaciones, cuando Merck apruebe el diseño."
        }
      ]
    },
    resultados: {
      titulo: "749 médicos se inscribieron en tres semanas y 40 ya terminaron el curso",
      items: [
        {
          valor: "40",
          etiqueta: "terminaron los 8 módulos con sus evaluaciones aprobadas",
          fuente: "Hoja de seguimiento del curso, 6 de diciembre de 2026",
          nivel: "aprendizaje"
        },
        {
          valor: "749",
          etiqueta: "médicos inscritos de Colombia, Perú y Ecuador",
          fuente: "Informe de seguimiento del curso, 30 de noviembre de 2026",
          nivel: "alcance"
        },
        {
          valor: "327",
          etiqueta: "entraron al curso en el LMS merahki.ai",
          fuente: "Hoja de seguimiento del curso, 6 de diciembre de 2026",
          nivel: "alcance"
        },
        {
          valor: "24",
          etiqueta: "videos producidos para los 8 módulos",
          fuente: "Carpeta de entregables del proyecto, 2026",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo Merck el curso Hipotiroidismo 360°?",
        a: "Merck lo hizo con merahki.ai. merahki.ai produjo los 24 videos, montó el curso en el LMS merahki.ai, hizo la campaña y sigue a la cohorte por país. Los guiones los escribió el equipo académico del programa."
      },
      {
        q: "¿Qué es Hipotiroidismo 360° de Merck?",
        a: "Es un curso virtual de hipotiroidismo para médicos, patrocinado por Merck y sin costo para el médico. Tiene 20 horas en 8 módulos, cada uno con un caso clínico. merahki.ai lo produjo y lo opera."
      },
      {
        q: "¿A quién formó Merck con Hipotiroidismo 360°?",
        a: "A médicos de Colombia, Perú y Ecuador. En el curso de Merck se inscribieron médicos generales, de familia, internistas, ginecólogos y endocrinólogos. merahki.ai sigue el avance de la cohorte por país y por etapa."
      },
      {
        q: "¿Qué servicios de merahki.ai usó Merck?",
        a: "Merck usó cuatro servicios de merahki.ai: educación médica continua, virtualización de cursos, LMS merahki.ai y credenciales con POK. Con ellos se produjeron 24 videos, se montaron 8 módulos con su evaluación y se emite el certificado de participación."
      },
      {
        q: "¿Qué resultados tuvo Hipotiroidismo 360° de Merck?",
        a: "En tres semanas se inscribieron 749 médicos de tres países. Al 6 de diciembre de 2026, 327 habían entrado al curso de Merck y 40 lo habían terminado con sus evaluaciones aprobadas. merahki.ai envía recordatorios a quien no ha entrado."
      },
      {
        q: "¿Cómo se certifica el curso de Merck?",
        a: "Con un certificado de participación que se emite con POK. Lo recibe quien apruebe las 8 evaluaciones del curso de Merck. merahki.ai montó la emisión, y el diseño del certificado espera la aprobación de Merck."
      }
    ],
    quienEs: "Merck es una compañía global de ciencia y tecnología con negocios en ciencias de la vida, salud y electrónica.",
    audiencia: "Médicos generales, de familia, internistas, ginecólogos y endocrinólogos de Colombia, Perú y Ecuador",
    medicion: "El curso se mide por inscritos, ingresos al LMS merahki.ai y módulos aprobados. La medición llega hasta el aprendizaje, con corte al 6 de diciembre de 2026. La cohorte sigue abierta.",
    resumen: "Curso Hipotiroidismo 360°: 24 videos en 8 módulos en el LMS merahki.ai. 749 médicos de Colombia, Perú y Ecuador se inscribieron en tres semanas."
  },
  en: {
    seo: {
      title: "Merck case: hypothyroidism course for 749 physicians in three countries | merahki.ai",
      description: "merahki.ai produced the 24 videos of Merck's Hypothyroidism 360° course, set it up on the merahki.ai LMS and follows 749 registered physicians from Colombia, Peru and Ecuador."
    },
    titulo: "749 physicians from Colombia, Peru and Ecuador signed up for Merck's hypothyroidism course produced by merahki.ai",
    subtitulo: "merahki.ai produced the course's 24 videos, set it up on the merahki.ai LMS and tracks the cohort by country. By December 6, 327 had entered and 40 had finished it.",
    puntos: [
      "Merck · Hypothyroidism 360°, 20 hours in 8 modules",
      "24 videos, landing page, one-pager and 31 campaign assets",
      "749 physicians registered from 3 countries in 3 weeks"
    ],
    informe: {
      titulo: "Registrants by country as of November 30, 2026",
      filas: [
        {
          etiqueta: "Colombia",
          valor: 55,
          texto: "411 · 55%"
        },
        {
          etiqueta: "Peru",
          valor: 24,
          texto: "182 · 24%"
        },
        {
          etiqueta: "Ecuador",
          valor: 21,
          texto: "156 · 21%"
        }
      ],
      pie: "Course follow-up report, November 30, 2026. 749 unique registrants."
    },
    situacion: {
      titulo: "Merck wanted to bring a hypothyroidism course to physicians in Colombia, Peru and Ecuador",
      texto: "The Hypothyroidism 360° course has 20 hours in 8 modules, each with a clinical case. It is online and free for physicians. The program's academic team wrote the scripts, with an endocrinologist as the expert.",
      obstaculos: [
        {
          titulo: "Every asset goes through Merck's review",
          texto: "The assets do not name the drug and Merck asked to remove the dates. Merck reviews each asset and assigns its material code before it goes out."
        },
        {
          titulo: "A cohort across three countries and several specialties",
          texto: "General practitioners, family physicians, internists, gynecologists and endocrinologists registered from Colombia, Peru and Ecuador. Each country moves at a different pace."
        },
        {
          titulo: "7 in 10 registrants had not logged in",
          texto: "The November 30 report showed 538 registrants who had not entered the platform and 150 who entered without passing the first assessment."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai produced the course and its campaign, and follows up the cohort by segment",
      items: [
        {
          titulo: "24 videos from the scripts",
          texto: "We produced three videos for each of the 8 modules: the topic, the clinical case presentation and the case. The academic team delivered the scripts."
        },
        {
          titulo: "Course set up on the merahki.ai LMS",
          texto: "We set up the 8 modules with their assessments, sign-up through a form with immediate access and the participation certificate in POK."
        },
        {
          titulo: "A campaign without dates and within Merck's rules",
          texto: "We made the landing page, a one-pager in three options, a vertical video inviting physicians and 31 assets for social media, email and WhatsApp."
        },
        {
          titulo: "Follow-up by country and by stage",
          texto: "We deliver follow-up reports by country and by stage. Since December 1 we have sent 750 reminders to three segments, with 161 clicks."
        }
      ]
    },
    servicios: {
      titulo: "The course combined medical education, virtualization, the merahki.ai LMS and POK credentials",
      items: [
        {
          servicio: "educacion-medica",
          titulo: "A physician course sponsored by Merck",
          texto: "20 hours in 8 modules with clinical cases, online and free for physicians. The academic team delivered the content and Merck reviews every asset."
        },
        {
          servicio: "virtualizacion",
          titulo: "24 videos from the scripts",
          texto: "Three videos per module, produced from the expert's scripts."
        },
        {
          servicio: "lms",
          titulo: "Setup, sign-up and follow-up",
          texto: "The course runs on the merahki.ai LMS. We track who enters and who progresses, and send reminders to each segment."
        },
        {
          servicio: "credenciales-pok",
          titulo: "Participation certificate with POK",
          texto: "The certificate is already set up in POK. Those who pass all 8 assessments receive it once Merck approves the design."
        }
      ]
    },
    resultados: {
      titulo: "749 physicians registered in three weeks and 40 have already finished the course",
      items: [
        {
          valor: "40",
          etiqueta: "finished all 8 modules with their assessments passed",
          fuente: "Course tracking sheet, December 6, 2026",
          nivel: "aprendizaje"
        },
        {
          valor: "749",
          etiqueta: "physicians registered from Colombia, Peru and Ecuador",
          fuente: "Course follow-up report, November 30, 2026",
          nivel: "alcance"
        },
        {
          valor: "327",
          etiqueta: "entered the course on the merahki.ai LMS",
          fuente: "Course tracking sheet, December 6, 2026",
          nivel: "alcance"
        },
        {
          valor: "24",
          etiqueta: "videos produced for the 8 modules",
          fuente: "Project deliverables folder, 2026",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did Merck build the Hypothyroidism 360° course with?",
        a: "Merck built it with merahki.ai. merahki.ai produced the 24 videos, set up the course on the merahki.ai LMS, ran the campaign and follows the cohort by country. The scripts were written by the program's academic team."
      },
      {
        q: "What is Merck's Hypothyroidism 360°?",
        a: "It is an online hypothyroidism course for physicians, sponsored by Merck and free for the physician. It runs 20 hours in 8 modules, each with a clinical case. merahki.ai produced it and runs it."
      },
      {
        q: "Who did Merck train with Hypothyroidism 360°?",
        a: "Physicians from Colombia, Peru and Ecuador. General practitioners, family physicians, internists, gynecologists and endocrinologists registered for Merck's course. merahki.ai follows the cohort's progress by country and by stage."
      },
      {
        q: "Which merahki.ai services did Merck use?",
        a: "Merck used four merahki.ai services: continuing medical education, course virtualization, the merahki.ai LMS and credentials with POK. Together they delivered 24 videos, 8 modules with their assessment and the certificate of participation."
      },
      {
        q: "What results did Merck's Hypothyroidism 360° achieve?",
        a: "In three weeks, 749 physicians from three countries registered. As of December 6, 2026, 327 had entered Merck's course and 40 had finished it with their assessments passed. merahki.ai sends reminders to those who have not entered."
      },
      {
        q: "How is Merck's course certified?",
        a: "With a certificate of participation issued with POK. It goes to those who pass the 8 assessments of Merck's course. merahki.ai set up the issuing, and the certificate design is awaiting Merck's approval."
      }
    ],
    quienEs: "Merck is a global science and technology company with businesses in life science, healthcare and electronics.",
    audiencia: "General practitioners, family physicians, internists, gynecologists and endocrinologists from Colombia, Peru and Ecuador",
    medicion: "The course is measured by registrations, entries to the merahki.ai LMS and modules passed. Measurement reaches the learning level, as of December 6, 2026. The cohort is still open.",
    resumen: "Hypothyroidism 360° course: 24 videos in 8 modules on the merahki.ai LMS. 749 physicians from Colombia, Peru and Ecuador registered in three weeks."
  }
};
