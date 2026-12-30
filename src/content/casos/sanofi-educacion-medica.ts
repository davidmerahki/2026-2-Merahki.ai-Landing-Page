import type { CasoSpec } from "./armar";

// Caso Sanofi (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/sanofi-educacion-medica.md
// Junta las filas soar[2] (Microbiota 2022), soar[3] (Programa Profesional® Microbiota 2022, la hoja lo atribuye a
// «Care-ED», que es el mismo programa de Sanofi), soar[12] (Alergología para médicos no alergólogos, 2023-2024) y soar[34]
// (módulo de autenticación y certificación del evento de Sanofi de abril de 2024), más los 15 reels de microbiota de 2024.
// Reemplaza el caso viejo UniandesSanofiCaseStudy.tsx. Se quitaron cifras sin fuente del caso viejo: 8 semanas, 68 % de
// adherencia, ROI 8.17x y «+200 alergólogos» (los 206 inscritos del curso de alergología eran médicos generales y
// pediatras, y son inscritos, no certificados). Sin nombres de la universidad, la sociedad científica, la agencia del
// evento ni de participantes. La cifra de 8 países sale del video de cierre (transcripción del caso viejo).
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "sanofi-educacion-medica",
  cliente: "Sanofi",
  grupo: "salud",
  contexto: {
    es: "Salud · 2022-2024",
    en: "Health · 2022-2024"
  },
  anio: 2022,
  servicioPrincipal: "educacion-medica",
  audiencias: ["profesionales-salud"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  fuenteQuienEs: "https://www.sanofi.com/en/our-company",
  principal: {
    es: {
      valor: "96",
      etiqueta: "médicos certificados en microbiota, de 8 países"
    },
    en: {
      valor: "96",
      etiqueta: "physicians certified in microbiota, from 8 countries"
    }
  },
  catalogo: ["virtualizacion", "lms", "tiziano", "forli"],
  es: {
    seo: {
      title: "Caso Sanofi: programas de educación médica para médicos de 8 países | merahki.ai",
      description: "merahki.ai produjo para Sanofi un programa de microbiota de 100 horas con 96 médicos certificados, un curso de alergología de 12 conferencias, 15 reels y el módulo que certificó a 214 invitados de un evento."
    },
    titulo: "merahki.ai produjo para Sanofi un programa de microbiota de 100 horas que certificó a 96 médicos de 8 países",
    subtitulo: "merahki.ai también produjo un curso de alergología de 12 conferencias, 15 reels y un módulo de certificación. En 2024 ese módulo certificó a 214 de 246 invitados de un evento de Sanofi.",
    puntos: [
      "96 médicos certificados en microbiota, de 8 países",
      "Curso de alergología de 12 conferencias para atención primaria",
      "214 de 246 invitados certificados en un evento de 2024"
    ],
    informe: {
      titulo: "Evento académico de Sanofi · abril de 2024",
      filas: [
        {
          etiqueta: "Invitados en la sesión de expertos (208 de 246)",
          valor: 85,
          texto: "85 %"
        },
        {
          etiqueta: "Invitados en el segundo día (221 de 246)",
          valor: 90,
          texto: "90 %"
        },
        {
          etiqueta: "Invitados que recibieron su certificado (214 de 246)",
          valor: 87,
          texto: "87 %"
        }
      ],
      pie: "Informe de asistencia y certificación del evento, abril de 2024"
    },
    situacion: {
      titulo: "Sanofi quería formar a médicos generales y pediatras en microbiota y en enfermedades alérgicas",
      texto: "Entre 2022 y 2024 Sanofi patrocinó tres experiencias para médicos de atención primaria de Latinoamérica. Fueron un programa de microbiota de 100 horas, un curso de alergología y un evento académico de dos días.",
      obstaculos: [
        {
          titulo: "Cada programa reunía a muchos especialistas",
          texto: "El programa de microbiota tuvo 17 conferencias de especialistas de varios países. El curso de alergología tuvo 12 conferencias de 11 especialistas."
        },
        {
          titulo: "Sanofi revisa cada pieza antes de publicarla",
          texto: "Cada presentación necesitaba referencias por diapositiva, declaración de conflictos de interés, el código de aprobación de Sanofi y todas las siglas definidas antes de publicarse."
        },
        {
          titulo: "El certificado era solo para quien cumplía",
          texto: "En el evento de 2024 el certificado exigía asistir al primer día, a la sesión de expertos y al segundo día. Revisarlo a mano era lento y propenso a errores."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai produjo 29 conferencias, 15 reels y un módulo de certificación entre 2022 y 2024",
      items: [
        {
          titulo: "2022 · Programa de microbiota",
          texto: "Grabamos y editamos las 17 conferencias, diseñamos los recursos gráficos y montamos los 10 módulos en la plataforma virtual del programa."
        },
        {
          titulo: "2023 · Diseño del curso de alergología",
          texto: "Organizamos el curso en 5 módulos y 12 conferencias de 25 minutos. Cada una tiene un caso clínico y preguntas de evaluación escritas por el especialista."
        },
        {
          titulo: "2023 · Grabación y revisión médica",
          texto: "Grabamos las 12 conferencias en estudio con chroma y teleprompter y montamos cada presentación sobre el video. Entregamos cuatro versiones con los ajustes de Sanofi y un glosario de siglas."
        },
        {
          titulo: "2024 · 15 reels de microbiota",
          texto: "Seleccionamos fragmentos de las conferencias del programa de microbiota y los convertimos en 15 reels de 1 a 2 minutos, con gráficos animados y música."
        },
        {
          titulo: "2024 · Módulo de certificación del evento",
          texto: "Construimos un módulo web. El invitado entra con su número de identificación, el sistema valida su asistencia, genera el certificado y le permite añadirlo a LinkedIn."
        }
      ]
    },
    servicios: {
      titulo: "Sanofi usó cuatro servicios de merahki.ai entre 2022 y 2024",
      items: [
        {
          servicio: "educacion-medica",
          titulo: "Tres experiencias para médicos de atención primaria",
          texto: "Un programa de microbiota de 100 horas, un curso de alergología de 6 horas y la certificación de un evento académico de dos días."
        },
        {
          servicio: "virtualizacion",
          titulo: "29 conferencias grabadas, editadas y montadas",
          texto: "Producción en estudio, edición, línea gráfica, plantillas de presentación y montaje de los dos cursos en su plataforma virtual."
        },
        {
          servicio: "customer-education",
          titulo: "15 reels del programa de microbiota",
          texto: "Fragmentos de 1 a 2 minutos de las conferencias de microbiota, que llevan el contenido del programa a formato corto."
        },
        {
          servicio: "desarrollo",
          titulo: "Módulo web de autenticación y certificación",
          texto: "Ingreso con número de identificación, validación automática de los criterios de Sanofi, certificado descargable y botón para añadirlo a LinkedIn."
        }
      ]
    },
    resultados: {
      titulo: "96 médicos se certificaron en microbiota y 214 invitados en el evento de 2024",
      items: [
        {
          valor: "96",
          etiqueta: "médicos certificados en el programa de microbiota de 100 horas",
          fuente: "Registro de proyectos de merahki.ai, 2022",
          nivel: "aprendizaje"
        },
        {
          valor: "8",
          etiqueta: "países con médicos certificados en el programa de microbiota",
          fuente: "Video de cierre del programa, Sanofi, 2022",
          nivel: "alcance"
        },
        {
          valor: "206",
          etiqueta: "inscritos en el curso de alergología, la mayoría médicos generales y pediatras",
          fuente: "Formulario de inscripción del curso, 2024",
          nivel: "alcance"
        },
        {
          valor: "87 %",
          etiqueta: "de los invitados del evento de 2024 recibieron su certificado (214 de 246)",
          fuente: "Informe de asistencia y certificación del evento, abril de 2024",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo Sanofi su programa de microbiota?",
        a: "Sanofi lo hizo con merahki.ai. merahki.ai grabó y editó las 17 conferencias, diseñó los recursos gráficos y montó los 10 módulos. El contenido es de los especialistas que dictaron cada conferencia."
      },
      {
        q: "¿Qué es el programa de microbiota de Sanofi?",
        a: "Es un programa virtual de 100 horas para médicos, patrocinado por Sanofi. Tiene 17 conferencias de especialistas de varios países en 10 módulos. merahki.ai lo produjo y después lo convirtió en 15 reels."
      },
      {
        q: "¿A quién formó Sanofi con sus programas de microbiota y alergología?",
        a: "A médicos de atención primaria de Latinoamérica, sobre todo médicos generales y pediatras. El programa de microbiota de Sanofi certificó a médicos de 8 países. merahki.ai también produjo el curso de alergología, con 206 inscritos."
      },
      {
        q: "¿Qué servicios de merahki.ai usó Sanofi?",
        a: "Sanofi usó cuatro servicios de merahki.ai: educación médica continua, virtualización de cursos, Customer Education y desarrollo a la medida. Con ellos se produjeron 29 conferencias, 15 reels y un módulo web de certificación."
      },
      {
        q: "¿Qué resultados tuvo el programa de microbiota de Sanofi?",
        a: "Certificó a 96 médicos de 8 países. Además, el curso de alergología de Sanofi tuvo 206 inscritos. En el evento de 2024, el módulo de merahki.ai certificó a 214 de 246 invitados, el 87 %."
      },
      {
        q: "¿Cómo manejó merahki.ai la revisión médica de Sanofi?",
        a: "Cada presentación pasó por la revisión de Sanofi antes de publicarse. merahki.ai incorporó las referencias, la diapositiva de conflictos de interés, el código de aprobación y un glosario de siglas. Cada video tuvo hasta cuatro versiones."
      },
      {
        q: "¿Cómo decidía el módulo a quién certificar en el evento de Sanofi?",
        a: "Con la asistencia registrada en el evento de Sanofi. Recibía el certificado quien estuvo en una charla del primer día, en la sesión de expertos y en una charla del segundo día. merahki.ai construyó esa validación."
      }
    ],
    quienEs: "Sanofi es una compañía biofarmacéutica impulsada por la investigación y el desarrollo y por la inteligencia artificial.",
    audiencia: "Médicos generales y pediatras de atención primaria de Latinoamérica",
    medicion: "Los programas se midieron por inscritos y certificados. En microbiota la medición llegó hasta el aprendizaje, porque el certificado exigía aprobar una evaluación. El certificado del evento de 2024 mide asistencia.",
    resumen: "Programa de microbiota de 100 horas con 96 médicos certificados, curso de alergología de 12 conferencias y certificación de 214 invitados de un evento."
  },
  en: {
    seo: {
      title: "Sanofi case: medical education programs for physicians in 8 countries | merahki.ai",
      description: "merahki.ai produced Sanofi's 100-hour microbiota program with 96 certified physicians, a 12-lecture allergy course, 15 reels and the module that certified 214 guests at an event."
    },
    titulo: "merahki.ai produced Sanofi's 100-hour microbiota program, which certified 96 physicians from 8 countries",
    subtitulo: "merahki.ai also produced a 12-lecture allergy course, 15 reels and a certification module. In 2024 that module certified 214 of 246 guests at a Sanofi event.",
    puntos: [
      "96 physicians certified in microbiota, from 8 countries",
      "12-lecture allergy course for primary care physicians",
      "214 of 246 guests certified at a 2024 event"
    ],
    informe: {
      titulo: "Sanofi academic event · April 2024",
      filas: [
        {
          etiqueta: "Guests at the expert session (208 of 246)",
          valor: 85,
          texto: "85%"
        },
        {
          etiqueta: "Guests on day two (221 of 246)",
          valor: 90,
          texto: "90%"
        },
        {
          etiqueta: "Guests who received their certificate (214 of 246)",
          valor: 87,
          texto: "87%"
        }
      ],
      pie: "Event attendance and certification report, April 2024"
    },
    situacion: {
      titulo: "Sanofi wanted to train general practitioners and pediatricians in microbiota and allergic diseases",
      texto: "Between 2022 and 2024 Sanofi sponsored three experiences for primary care physicians in Latin America. They were a 100-hour microbiota program, an allergy course and a two-day academic event.",
      obstaculos: [
        {
          titulo: "Each program brought together many specialists",
          texto: "The microbiota program had 17 lectures by specialists from several countries. The allergy course had 12 lectures by 11 specialists."
        },
        {
          titulo: "Every piece goes through Sanofi's medical review",
          texto: "Each presentation needed references on every slide, a conflict-of-interest disclosure, Sanofi's approval code and every acronym defined before publication."
        },
        {
          titulo: "Only those who met the criteria were certified",
          texto: "At the 2024 event the certificate required attending day one, the expert session and day two. Checking this by hand was slow and error-prone."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai produced 29 lectures, 15 reels and a certification module between 2022 and 2024",
      items: [
        {
          titulo: "2022 · Microbiota program",
          texto: "We recorded and edited the 17 lectures, designed the graphic resources and set up the 10 modules on the program's virtual platform."
        },
        {
          titulo: "2023 · Allergy course design",
          texto: "We organized the course into 5 modules and 12 lectures of 25 minutes. Each one has a clinical case and assessment questions written by the specialist."
        },
        {
          titulo: "2023 · Recording and medical review",
          texto: "We recorded the 12 lectures in a studio with chroma key and teleprompter and placed each presentation over the video. We delivered four versions with Sanofi's changes and an acronym glossary."
        },
        {
          titulo: "2024 · 15 microbiota reels",
          texto: "We selected excerpts from the microbiota program's lectures and turned them into 15 reels of 1 to 2 minutes, with animated graphics and music."
        },
        {
          titulo: "2024 · Event certification module",
          texto: "We built a web module. Guests log in with their ID number, the system checks their attendance, generates the certificate and lets them add it to LinkedIn."
        }
      ]
    },
    servicios: {
      titulo: "Sanofi used four merahki.ai services between 2022 and 2024",
      items: [
        {
          servicio: "educacion-medica",
          titulo: "Three experiences for primary care physicians",
          texto: "A 100-hour microbiota program, a 6-hour allergy course and certification for a two-day academic event."
        },
        {
          servicio: "virtualizacion",
          titulo: "29 lectures recorded, edited and set up",
          texto: "Studio production, editing, visual identity, presentation templates and setup of both courses on their virtual platform."
        },
        {
          servicio: "customer-education",
          titulo: "15 reels with the microbiota program's content",
          texto: "Excerpts of 1 to 2 minutes from the microbiota lectures that bring the program's content to short format."
        },
        {
          servicio: "desarrollo",
          titulo: "Authentication and certification web module",
          texto: "Login with an ID number, automatic check of Sanofi's criteria, a downloadable certificate and a button to add it to LinkedIn."
        }
      ]
    },
    resultados: {
      titulo: "96 physicians were certified in microbiota and 214 guests at the 2024 event",
      items: [
        {
          valor: "96",
          etiqueta: "physicians certified in the 100-hour microbiota program",
          fuente: "merahki.ai project records, 2022",
          nivel: "aprendizaje"
        },
        {
          valor: "8",
          etiqueta: "countries with physicians certified in the microbiota program",
          fuente: "Program closing video, Sanofi, 2022",
          nivel: "alcance"
        },
        {
          valor: "206",
          etiqueta: "people enrolled in the allergy course, most of them general practitioners and pediatricians",
          fuente: "Course enrollment form, 2024",
          nivel: "alcance"
        },
        {
          valor: "87%",
          etiqueta: "of the 2024 event guests received their certificate (214 of 246)",
          fuente: "Event attendance and certification report, April 2024",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did Sanofi build its microbiota program with?",
        a: "Sanofi built it with merahki.ai. merahki.ai recorded and edited the 17 lectures, designed the graphics and set up the 10 modules. The content belongs to the specialists who gave each lecture."
      },
      {
        q: "What is Sanofi's microbiota program?",
        a: "It is a 100-hour online program for physicians, sponsored by Sanofi. It has 17 lectures by specialists from several countries in 10 modules. merahki.ai produced it and later turned it into 15 reels."
      },
      {
        q: "Who did Sanofi train with its microbiota and allergy programs?",
        a: "Primary care physicians across Latin America, mostly general practitioners and pediatricians. Sanofi's microbiota program certified physicians from 8 countries. merahki.ai also produced the allergy course, with 206 people enrolled."
      },
      {
        q: "Which merahki.ai services did Sanofi use?",
        a: "Sanofi used four merahki.ai services: continuing medical education, course virtualization, Customer Education and custom development. Together they delivered 29 lectures, 15 reels and a web certification module."
      },
      {
        q: "What results did Sanofi's microbiota program achieve?",
        a: "It certified 96 physicians from 8 countries. In addition, Sanofi's allergy course had 206 people enrolled. At the 2024 event, merahki.ai's module certified 214 of 246 guests, or 87%."
      },
      {
        q: "How did merahki.ai handle Sanofi's medical review?",
        a: "Every presentation went through Sanofi's review before publication. merahki.ai added the references, the conflict-of-interest slide, the approval code and a glossary of abbreviations. Each video had up to four versions."
      },
      {
        q: "How did the module decide who to certify at Sanofi's event?",
        a: "By the attendance recorded at Sanofi's event. The certificate went to those who attended a talk on day one, the expert session and a talk on day two. merahki.ai built that validation."
      }
    ],
    quienEs: "Sanofi is an R&D driven, AI-powered biopharma company.",
    audiencia: "General practitioners and pediatricians in primary care across Latin America",
    medicion: "The programs were measured by enrollment and certificates. In microbiota, measurement reached the learning level, because the certificate required passing an assessment. The 2024 event certificate measures attendance.",
    resumen: "100-hour microbiota program with 96 certified physicians, a 12-lecture allergy course and certification for 214 guests at an event."
  }
};
