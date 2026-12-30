import type { CasoSpec } from "./armar";

// Caso Novo Nordisk (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/novo-nordisk-obesidad-y-hemofilia.md
// Junta soar[13] (Curso Multidisciplinario en Gestión de la Atención de la Hemofilia, 2023-2024) y soar[14] (Manejo
// Multidisciplinario Actual de la Obesidad, cohortes 2024-2026). Cifras del «Informe de Cierre Consolidado, Cohortes 1 a
// 5» (17-sep-2026): 3.277 inscritos, 2.743 ingresaron, 1.627 certificados. Reemplaza los 768 de la hoja (eran solo las
// cohortes 1 a 3) y los «1.000 participantes» del sitio (era el alcance contratado para 2026, no el resultado).
// Sin el nombre de la universidad ni de su plataforma, sin conferencistas, contactos ni precios.
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
// El certificado exigía aprobar una evaluación (David, 30-dic), por eso los certificados son nivel de aprendizaje.
export const caso: CasoSpec = {
  slug: "novo-nordisk-obesidad-y-hemofilia",
  cliente: "Novo Nordisk",
  grupo: "salud",
  contexto: {
    es: "Salud · 2023-2026",
    en: "Health · 2023-2026"
  },
  anio: 2023,
  servicioPrincipal: "educacion-medica",
  audiencias: ["profesionales-salud"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  fuenteQuienEs: "https://www.novonordisk.com/news-and-media/novo-nordisk-in-brief.html",
  principal: {
    es: { valor: "1.627", etiqueta: "médicos certificados en obesidad" },
    en: { valor: "1,627", etiqueta: "physicians certified in obesity" }
  },
  catalogo: ["virtualizacion", "lms", "tiziano", "forli"],
  es: {
    seo: {
      title: "Caso Novo Nordisk: curso de obesidad con 1.627 médicos certificados y curso de hemofilia | merahki.ai",
      description: "merahki.ai diseñó y operó para Novo Nordisk un curso de obesidad de 48 conferencias: 3.277 médicos inscritos y 1.627 certificados en cinco cohortes. También produjo un curso de hemofilia de 29 videos."
    },
    titulo: "merahki.ai diseñó y operó para Novo Nordisk un curso de obesidad que certificó a 1.627 médicos en cinco cohortes",
    subtitulo: "merahki.ai produjo 48 conferencias de obesidad y 29 videos de hemofilia. Sus recordatorios subieron la finalización de 41 % en la primera cohorte a 67,6 % en la segunda.",
    puntos: [
      "1.627 médicos certificados en obesidad entre 2024 y 2026",
      "3.277 médicos inscritos en cinco cohortes",
      "Curso de hemofilia de 29 videos para EPS e IPS"
    ],
    informe: {
      titulo: "Curso de obesidad · cohortes 1 a 5, 2024-2026",
      filas: [
        {
          etiqueta: "Inscritos que entraron al curso (2.743 de 3.277)",
          valor: 84,
          texto: "84 %"
        },
        {
          etiqueta: "Activos que terminaron y se certificaron (1.627 de 2.743)",
          valor: 59,
          texto: "59 %"
        },
        {
          etiqueta: "Promotores del curso en la encuesta de la cohorte 2025-2",
          valor: 93,
          texto: "93 %"
        }
      ],
      pie: "Informes de cierre del curso, 2025 y 2026"
    },
    situacion: {
      titulo: "Novo Nordisk quería formar a médicos en obesidad y a equipos de salud en hemofilia",
      texto: "Desde 2023 Novo Nordisk patrocinó dos cursos virtuales. El de obesidad dura 40 horas y es para médicos. El de hemofilia es para el personal médico y no médico de EPS e IPS de Colombia.",
      obstaculos: [
        {
          titulo: "Cohortes grandes y baja finalización al inicio",
          texto: "La quinta cohorte tuvo 1.161 inscritos. En la primera, solo el 41 % de quienes entraron al curso lo terminó."
        },
        {
          titulo: "Solo los médicos podían inscribirse",
          texto: "La convocatoria era abierta. Cada inscrito tenía que demostrar que era médico, y Novo Nordisk daba el aval final a la lista de participantes."
        },
        {
          titulo: "Novo Nordisk revisaba cada conferencia antes de publicarla",
          texto: "En 2026 el curso sumó 8 conferencias nuevas. Antes de publicarse, pasaron por el departamento médico de Novo Nordisk."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai produjo dos cursos y acompañó cinco cohortes entre 2023 y 2026",
      items: [
        {
          titulo: "2023 · Diseño instruccional",
          texto: "Con el contenido de los especialistas hicimos el diseño instruccional de cada capítulo y módulo. También rediseñamos sus presentaciones y produjimos los videos de bienvenida."
        },
        {
          titulo: "2023-2024 · Curso de hemofilia",
          texto: "Produjimos 29 videos en 4 módulos con 11 conferencistas, sobre clínica, datos en salud, contratación basada en valor y humanización. El cuarto módulo incluye dramatizados de buena y mala atención al paciente."
        },
        {
          titulo: "2023-2026 · 48 conferencias de obesidad",
          texto: "Produjimos 30 conferencias para la primera versión, 10 del capítulo de adiposopatía en 2025 y 8 nuevas en 2026. También grabamos testimonios de pacientes y tutoriales de acceso."
        },
        {
          titulo: "2024-2026 · Acompañamiento de las cohortes",
          texto: "Respondimos dudas de acceso, enviamos recordatorios por correo y WhatsApp y entregamos informes de avance. Desde 2025 también validamos que cada inscrito fuera médico."
        },
        {
          titulo: "2026 · Convocatoria de la quinta cohorte",
          texto: "Preparamos 56 correos de convocatoria y seguimiento, 7 carruseles y 7 reels. La quinta cohorte fue la más grande, con 1.161 inscritos y 587 médicos certificados."
        }
      ]
    },
    servicios: {
      titulo: "Novo Nordisk usó tres servicios de merahki.ai entre 2023 y 2026",
      items: [
        {
          servicio: "educacion-medica",
          titulo: "Dos cursos para médicos y equipos de salud",
          texto: "Un curso de obesidad de 40 horas para médicos, en cinco cohortes. El de hemofilia tiene 4 módulos y es para el personal de EPS e IPS."
        },
        {
          servicio: "virtualizacion",
          titulo: "48 conferencias y 29 videos producidos",
          texto: "Diseño instruccional, rediseño de presentaciones, grabación y edición, videos de bienvenida, testimonios de pacientes y dramatizados de atención al paciente."
        },
        {
          servicio: "customer-education",
          titulo: "Acompañamiento de los médicos hasta el certificado",
          texto: "Validación de inscritos, recordatorios por correo y WhatsApp, soporte de acceso, campañas de convocatoria e informes de avance para Novo Nordisk."
        }
      ]
    },
    resultados: {
      titulo: "1.627 médicos terminaron el curso de obesidad y se certificaron entre 2024 y 2026",
      items: [
        {
          valor: "1.627",
          etiqueta: "médicos certificados en las cinco cohortes del curso de obesidad",
          fuente: "Informe de cierre consolidado del curso, septiembre de 2026",
          nivel: "aprendizaje"
        },
        {
          valor: "93 %",
          etiqueta: "de promotores en la encuesta de cierre de la cohorte 2025-2 (102 respuestas)",
          fuente: "Informe de cierre de año del curso, 2025",
          nivel: "reaccion"
        },
        {
          valor: "3.277",
          etiqueta: "médicos inscritos entre 2024 y 2026",
          fuente: "Informe de cierre consolidado del curso, septiembre de 2026",
          nivel: "alcance"
        },
        {
          valor: "67,6 %",
          etiqueta: "de finalización en la segunda cohorte con recordatorios, frente a 41 % en la primera",
          fuente: "Informe de cierre consolidado del curso, septiembre de 2026",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo Novo Nordisk su curso de obesidad para médicos?",
        a: "Novo Nordisk lo hizo con merahki.ai. Entre 2023 y 2026, merahki.ai hizo el diseño instruccional, produjo las 48 conferencias y acompañó las cinco cohortes. El contenido es de los especialistas que dictaron cada conferencia."
      },
      {
        q: "¿Qué es el curso de obesidad de Novo Nordisk?",
        a: "Es un curso virtual de 40 horas para médicos, patrocinado por Novo Nordisk. Tiene 48 conferencias de especialistas y se dictó en cinco cohortes entre 2024 y 2026. merahki.ai lo diseñó, lo produjo y acompañó a los inscritos."
      },
      {
        q: "¿A quién formó Novo Nordisk con sus cursos de obesidad y hemofilia?",
        a: "A médicos y a equipos de salud de EPS e IPS de Colombia. El curso de obesidad de Novo Nordisk tuvo 3.277 médicos inscritos. El de hemofilia es para personal médico y no médico. Desde 2025, merahki.ai validó que cada inscrito fuera médico."
      },
      {
        q: "¿Qué servicios de merahki.ai usó Novo Nordisk?",
        a: "Novo Nordisk usó tres servicios de merahki.ai: educación médica continua, virtualización de cursos y Customer Education. Con ellos se produjeron 48 conferencias y 29 videos, y se acompañó a los médicos de cinco cohortes hasta el certificado."
      },
      {
        q: "¿Qué resultados tuvo el curso de obesidad de Novo Nordisk?",
        a: "Certificó a 1.627 de los 2.743 médicos que entraron al curso entre 2024 y 2026. Por cohorte fueron 160, 355, 253, 272 y 587. Con los recordatorios de merahki.ai, la finalización de Novo Nordisk pasó de 41 % a 67,6 %."
      },
      {
        q: "¿Quién escribió el contenido de los cursos de Novo Nordisk?",
        a: "Los especialistas que dictaron cada conferencia. merahki.ai hizo el diseño instruccional, rediseñó las presentaciones y produjo los videos. Las conferencias nuevas de 2026 pasaron por la revisión del departamento médico de Novo Nordisk."
      },
      {
        q: "¿Puede merahki.ai operar un curso así para otro laboratorio?",
        a: "Sí. merahki.ai diseña, produce y opera cursos de educación médica patrocinados por laboratorios, como el de Novo Nordisk. El laboratorio entrega el contenido de sus especialistas y hace la revisión médica de cada pieza."
      }
    ],
    quienEs: "Novo Nordisk es una compañía global de salud con sede en Dinamarca.",
    audiencia: "Médicos, y personal médico y no médico de EPS e IPS de Colombia",
    medicion: "El curso de obesidad se midió por inscritos, finalización, certificados y recomendación. La medición llegó hasta el aprendizaje, porque el certificado exigía aprobar una evaluación. No hay datos de cambios en la práctica clínica.",
    resumen: "Curso de obesidad de 48 conferencias que certificó a 1.627 médicos en cinco cohortes, y curso de hemofilia de 29 videos."
  },
  en: {
    seo: {
      title: "Novo Nordisk case: obesity course with 1,627 certified physicians and a hemophilia course | merahki.ai",
      description: "merahki.ai designed and ran a 48-lecture obesity course for Novo Nordisk: 3,277 physicians enrolled and 1,627 certified across five cohorts. It also produced a 29-video hemophilia course."
    },
    titulo: "merahki.ai designed and ran Novo Nordisk's obesity course, which certified 1,627 physicians across five cohorts",
    subtitulo: "merahki.ai produced 48 obesity lectures and 29 hemophilia videos. Its reminders raised completion from 41% in the first cohort to 67.6% in the second.",
    puntos: [
      "1,627 physicians certified in obesity from 2024 to 2026",
      "3,277 physicians enrolled across five cohorts",
      "29-video hemophilia course for Colombian insurers and providers"
    ],
    informe: {
      titulo: "Obesity course · cohorts 1 to 5, 2024-2026",
      filas: [
        {
          etiqueta: "Enrollees who started the course (2,743 of 3,277)",
          valor: 84,
          texto: "84%"
        },
        {
          etiqueta: "Active participants who finished and were certified (1,627 of 2,743)",
          valor: 59,
          texto: "59%"
        },
        {
          etiqueta: "Promoters in the 2025-2 cohort survey",
          valor: 93,
          texto: "93%"
        }
      ],
      pie: "Course closing reports, 2025 and 2026"
    },
    situacion: {
      titulo: "Novo Nordisk wanted to train physicians in obesity and health teams in hemophilia",
      texto: "Since 2023 Novo Nordisk has sponsored two online courses. The obesity course runs 40 hours and is for physicians. The hemophilia course is for clinical and non-clinical staff at Colombian insurers and providers (EPS and IPS).",
      obstaculos: [
        {
          titulo: "Large cohorts and low completion at the start",
          texto: "The fifth cohort had 1,161 enrollees. In the first one, only 41% of those who started the course finished it."
        },
        {
          titulo: "Only physicians could enroll",
          texto: "Registration was open. Each enrollee had to prove they were a physician, and Novo Nordisk gave final approval to the participant list."
        },
        {
          titulo: "Lectures went through Novo Nordisk's medical review",
          texto: "In 2026 the course added 8 new lectures. Before going live, they went through Novo Nordisk's medical department."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai produced two courses and supported five cohorts from 2023 to 2026",
      items: [
        {
          titulo: "2023 · Instructional design",
          texto: "With the specialists' content, we built the instructional design of every chapter and module. We also redesigned their slides and produced the welcome videos."
        },
        {
          titulo: "2023-2024 · Hemophilia course",
          texto: "We produced 29 videos in 4 modules with 11 speakers, covering clinical care, health data, value-based contracting and humanized care. Module four includes role-play videos of good and poor patient care."
        },
        {
          titulo: "2023-2026 · 48 obesity lectures",
          texto: "We produced 30 lectures for the first version, 10 for the adiposopathy chapter in 2025 and 8 new ones in 2026. We also recorded patient testimonials and access tutorials."
        },
        {
          titulo: "2024-2026 · Cohort support",
          texto: "We answered access questions, sent reminders by email and WhatsApp and delivered progress reports. From 2025 we also verified that every enrollee was a physician."
        },
        {
          titulo: "2026 · Fifth cohort outreach",
          texto: "We prepared 56 outreach and follow-up emails, 7 carousels and 7 reels. The fifth cohort was the largest, with 1,161 enrollees and 587 certified physicians."
        }
      ]
    },
    servicios: {
      titulo: "Novo Nordisk used three merahki.ai services from 2023 to 2026",
      items: [
        {
          servicio: "educacion-medica",
          titulo: "Two courses for physicians and health teams",
          texto: "A 40-hour obesity course for physicians, run in five cohorts. The hemophilia course has 4 modules and is for staff at insurers and providers."
        },
        {
          servicio: "virtualizacion",
          titulo: "48 lectures and 29 videos produced",
          texto: "Instructional design, slide redesign, recording and editing, welcome videos, patient testimonials and patient-care role-play videos."
        },
        {
          servicio: "customer-education",
          titulo: "Physician support all the way to the certificate",
          texto: "Enrollee verification, email and WhatsApp reminders, access support, outreach campaigns and progress reports for Novo Nordisk."
        }
      ]
    },
    resultados: {
      titulo: "1,627 physicians finished the obesity course and were certified from 2024 to 2026",
      items: [
        {
          valor: "1,627",
          etiqueta: "physicians certified across the five cohorts of the obesity course",
          fuente: "Consolidated course closing report, September 2026",
          nivel: "aprendizaje"
        },
        {
          valor: "93%",
          etiqueta: "promoters in the 2025-2 cohort closing survey (102 responses)",
          fuente: "Course year-end report, 2025",
          nivel: "reaccion"
        },
        {
          valor: "3,277",
          etiqueta: "physicians enrolled from 2024 to 2026",
          fuente: "Consolidated course closing report, September 2026",
          nivel: "alcance"
        },
        {
          valor: "67.6%",
          etiqueta: "completion in the second cohort with regular reminders, up from 41% in the first",
          fuente: "Consolidated course closing report, September 2026",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did Novo Nordisk build its obesity course for physicians with?",
        a: "Novo Nordisk built it with merahki.ai. From 2023 to 2026, merahki.ai did the instructional design, produced the 48 lectures and supported the five cohorts. The content belongs to the specialists who gave each lecture."
      },
      {
        q: "What is Novo Nordisk's obesity course?",
        a: "It is a 40-hour online course for physicians, sponsored by Novo Nordisk. It has 48 lectures by specialists and ran in five cohorts from 2024 to 2026. merahki.ai designed it, produced it and supported the enrollees."
      },
      {
        q: "Who did Novo Nordisk train with its obesity and hemophilia courses?",
        a: "Physicians and health teams at Colombian insurers and providers. Novo Nordisk's obesity course had 3,277 physicians enrolled. The hemophilia course is for clinical and non-clinical staff. From 2025, merahki.ai verified that every enrollee was a physician."
      },
      {
        q: "Which merahki.ai services did Novo Nordisk use?",
        a: "Novo Nordisk used three merahki.ai services: continuing medical education, course virtualization and Customer Education. Together they delivered 48 lectures and 29 videos, and supported physicians in five cohorts all the way to the certificate."
      },
      {
        q: "What results did Novo Nordisk's obesity course achieve?",
        a: "It certified 1,627 of the 2,743 physicians who started the course from 2024 to 2026. By cohort it was 160, 355, 253, 272 and 587. With merahki.ai's reminders, Novo Nordisk's completion rate went from 41% to 67.6%."
      },
      {
        q: "Who wrote the content of Novo Nordisk's courses?",
        a: "The specialists who gave each lecture. merahki.ai did the instructional design, redesigned the slides and produced the videos. The new 2026 lectures went through the review of Novo Nordisk's medical department."
      },
      {
        q: "Can merahki.ai run a course like this for another pharmaceutical company?",
        a: "Yes. merahki.ai designs, produces and runs medical education courses sponsored by pharmaceutical companies, like Novo Nordisk's. The company provides its specialists' content and does the medical review of every piece."
      }
    ],
    quienEs: "Novo Nordisk is a global healthcare company headquartered in Denmark.",
    audiencia: "Physicians, and clinical and non-clinical staff at Colombian insurers and providers",
    medicion: "The obesity course was measured by enrollment, completion, certificates and recommendation. Measurement reached the learning level, because the certificate required passing an assessment. There is no data on changes in clinical practice.",
    resumen: "48-lecture obesity course that certified 1,627 physicians across five cohorts, and a 29-video hemophilia course."
  }
};
