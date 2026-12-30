import type { CasoSpec } from "./armar";

// Caso AstraZeneca (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/astrazeneca-insuficiencia-cardiaca.md
// soar[7]: curso «Actualización en Insuficiencia Cardíaca», con el apoyo de AstraZeneca Perú. Estructura tomada del
// documento de montaje del curso (2 módulos, 17 + 6 conferencias, 20 conferencistas de Colombia y Perú). Cifras del reporte
// de calificaciones del aula virtual del 31-ene-2023: «Número total de inscritos: 100» (el listado trae 102 cuentas) y nota
// promedio de 9,2 sobre 10 en las 651 evaluaciones calificadas.
// Año: la hoja dice 2022 y el historial de proyectos dice 2021. Se dejó 2022 (ver «Dudas para David»).
// Sin la universidad, sin la institución aliada que coordinó el curso y sin nombres de conferencistas ni participantes.
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "astrazeneca-insuficiencia-cardiaca",
  cliente: "AstraZeneca",
  grupo: "salud",
  contexto: {
    es: "Salud · 2022",
    en: "Health · 2022"
  },
  anio: 2022,
  servicioPrincipal: "educacion-medica",
  audiencias: ["profesionales-salud"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  fuenteQuienEs: "https://www.astrazeneca.com/our-company.html",
  principal: {
    es: {
      valor: "23",
      etiqueta: "conferencias de insuficiencia cardíaca"
    },
    en: {
      valor: "23",
      etiqueta: "heart failure lectures"
    }
  },
  catalogo: ["virtualizacion", "lms", "tiziano", "forli"],
  es: {
    seo: {
      title: "Caso AstraZeneca: curso virtual de insuficiencia cardíaca con 23 conferencias | merahki.ai",
      description: "merahki.ai produjo para AstraZeneca un curso virtual de insuficiencia cardíaca con 23 conferencias de 20 especialistas de Colombia y Perú. Se inscribieron 100 participantes y la nota promedio fue 9,2 sobre 10."
    },
    titulo: "merahki.ai produjo para AstraZeneca un curso virtual de insuficiencia cardíaca con 23 conferencias y 100 inscritos",
    subtitulo: "Son 23 conferencias de 20 especialistas de Colombia y Perú, en 2 módulos. En las evaluaciones, la nota promedio fue 9,2 sobre 10.",
    puntos: [
      "Con el apoyo de AstraZeneca Perú",
      "23 conferencias de 20 especialistas de Colombia y Perú",
      "100 inscritos y nota promedio de 9,2 sobre 10"
    ],
    situacion: {
      titulo: "AstraZeneca Perú apoyó una actualización en insuficiencia cardíaca para profesionales de la salud",
      texto: "El curso cubre la insuficiencia cardíaca de la fisiopatología a los cuidados paliativos. Su segundo módulo enseña a planear y organizar una unidad de falla cardíaca.",
      obstaculos: [
        {
          titulo: "20 especialistas de dos países",
          texto: "Cardiólogos y otros especialistas de Colombia y Perú dictaron 23 conferencias, cada uno sobre su tema."
        },
        {
          titulo: "Un temario amplio",
          texto: "Fracción de eyección reducida y preservada, dispositivos, falla aguda, cardio-oncología, trasplante, comorbilidades y rehabilitación, en un solo curso."
        },
        {
          titulo: "Dos módulos con propósitos distintos",
          texto: "El primero actualiza el manejo clínico en 17 conferencias. El segundo, de 6 conferencias, enseña a organizar una unidad de falla cardíaca, con el rol de enfermería y el telemonitoreo."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai produjo y montó 23 conferencias con sus evaluaciones",
      items: [
        {
          titulo: "Producción de las conferencias",
          texto: "Grabamos y editamos las 23 conferencias de los 20 especialistas, con sus recursos gráficos."
        },
        {
          titulo: "Montaje en 2 módulos",
          texto: "Montamos el curso en el aula virtual, con la bienvenida, los coordinadores, el módulo clínico de 17 conferencias y el de unidades de falla cardíaca."
        },
        {
          titulo: "Evaluaciones y reporte de notas",
          texto: "Entregamos el reporte de calificaciones de todos los inscritos, con la nota de cada evaluación."
        }
      ]
    },
    servicios: {
      titulo: "AstraZeneca usó dos servicios de merahki.ai en 2022",
      items: [
        {
          servicio: "educacion-medica",
          titulo: "Actualización en insuficiencia cardíaca",
          texto: "Curso de 2 módulos para profesionales de la salud: manejo clínico de la insuficiencia cardíaca y organización de unidades de falla cardíaca."
        },
        {
          servicio: "virtualizacion",
          titulo: "23 conferencias producidas y montadas",
          texto: "Grabación, edición y montaje de las conferencias en el aula virtual, con evaluaciones y reporte de calificaciones."
        }
      ]
    },
    resultados: {
      titulo: "100 participantes se inscribieron y la nota promedio en las evaluaciones fue 9,2 sobre 10",
      items: [
        {
          valor: "9,2",
          etiqueta: "de nota promedio sobre 10 en las 651 evaluaciones presentadas",
          fuente: "Reporte de calificaciones del curso, enero de 2023",
          nivel: "aprendizaje"
        },
        {
          valor: "100",
          etiqueta: "participantes inscritos en el aula virtual del curso",
          fuente: "Reporte de calificaciones del curso, enero de 2023",
          nivel: "alcance"
        },
        {
          valor: "23",
          etiqueta: "conferencias de 20 especialistas de Colombia y Perú",
          fuente: "Documento de montaje del curso",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo AstraZeneca su curso de insuficiencia cardíaca?",
        a: "AstraZeneca lo hizo con merahki.ai. merahki.ai grabó y editó las 23 conferencias, montó el curso en 2 módulos y entregó el reporte de notas. El contenido es de los 20 especialistas que dictaron las conferencias."
      },
      {
        q: "¿Qué es el curso de insuficiencia cardíaca de AstraZeneca?",
        a: "Es un curso virtual de actualización para profesionales de la salud, con el apoyo de AstraZeneca Perú. Tiene 23 conferencias en 2 módulos, de la fisiopatología a los cuidados paliativos. merahki.ai lo produjo y lo montó."
      },
      {
        q: "¿A quién formó AstraZeneca con su curso de insuficiencia cardíaca?",
        a: "A profesionales de la salud. El curso de AstraZeneca tuvo 100 participantes inscritos en el aula virtual, que presentaron 651 evaluaciones. merahki.ai entregó el reporte con la nota de cada una."
      },
      {
        q: "¿Qué servicios de merahki.ai usó AstraZeneca?",
        a: "AstraZeneca usó dos servicios de merahki.ai: educación médica continua y virtualización de cursos. Con ellos se grabaron, editaron y montaron las 23 conferencias de los 20 especialistas, con sus evaluaciones y sus recursos gráficos."
      },
      {
        q: "¿Qué resultados tuvo el curso de insuficiencia cardíaca de AstraZeneca?",
        a: "Tuvo 100 participantes inscritos y una nota promedio de 9,2 sobre 10. La nota sale de las 651 evaluaciones presentadas, según el reporte de enero de 2023. merahki.ai produjo las 23 conferencias del curso de AstraZeneca."
      },
      {
        q: "¿Puede merahki.ai producir un curso así para otro laboratorio?",
        a: "Sí. merahki.ai produce cursos de educación médica patrocinados por laboratorios, como el de AstraZeneca. El laboratorio entrega el contenido de sus especialistas y define sus reglas de cumplimiento para cada pieza."
      }
    ],
    quienEs: "AstraZeneca es una compañía farmacéutica global, guiada por la ciencia y enfocada en los pacientes.",
    audiencia: "Profesionales de la salud",
    medicion: "El curso se midió por inscritos y por la nota de las evaluaciones. La medición llegó hasta el aprendizaje. No hay datos de cambios en la práctica clínica.",
    resumen: "Curso virtual de insuficiencia cardíaca con 23 conferencias de 20 especialistas de Colombia y Perú. 100 inscritos y nota promedio de 9,2 sobre 10."
  },
  en: {
    seo: {
      title: "AstraZeneca case: online heart failure course with 23 lectures | merahki.ai",
      description: "merahki.ai produced an online heart failure course for AstraZeneca with 23 lectures by 20 specialists from Colombia and Peru. 100 participants enrolled and the average grade was 9.2 out of 10."
    },
    titulo: "merahki.ai produced an online heart failure course for AstraZeneca with 23 lectures and 100 enrollees",
    subtitulo: "The course has 23 lectures by 20 specialists from Colombia and Peru, in 2 modules. On the assessments, the average grade was 9.2 out of 10.",
    puntos: [
      "Supported by AstraZeneca Peru",
      "23 lectures by 20 specialists from Colombia and Peru",
      "100 enrollees and an average grade of 9.2 out of 10"
    ],
    situacion: {
      titulo: "AstraZeneca Peru supported a heart failure update for health professionals",
      texto: "The course covers heart failure from pathophysiology to palliative care. Its second module teaches how to plan and organize a heart failure unit.",
      obstaculos: [
        {
          titulo: "20 specialists from two countries",
          texto: "Cardiologists and other specialists from Colombia and Peru gave 23 lectures, each on their own topic."
        },
        {
          titulo: "A broad syllabus",
          texto: "Reduced and preserved ejection fraction, devices, acute heart failure, cardio-oncology, transplant, comorbidities and rehabilitation, in a single course."
        },
        {
          titulo: "Two modules with different goals",
          texto: "The first updates clinical management in 17 lectures. The second, with 6 lectures, teaches how to organize a heart failure unit, including the nursing role and remote monitoring."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai produced and built 23 lectures with their assessments",
      items: [
        {
          titulo: "Lecture production",
          texto: "We recorded and edited the 23 lectures by the 20 specialists, with their graphic resources."
        },
        {
          titulo: "Course build in 2 modules",
          texto: "We built the course in the online classroom, with the welcome, the coordinators, the 17-lecture clinical module and the heart failure unit module."
        },
        {
          titulo: "Assessments and grade report",
          texto: "We delivered the grade report for all enrollees, with the score for each assessment."
        }
      ]
    },
    servicios: {
      titulo: "AstraZeneca used two merahki.ai services in 2022",
      items: [
        {
          servicio: "educacion-medica",
          titulo: "Heart failure update",
          texto: "A 2-module course for health professionals: clinical management of heart failure and organization of heart failure units."
        },
        {
          servicio: "virtualizacion",
          titulo: "23 lectures produced and built into the course",
          texto: "Recording, editing and building the lectures into the online classroom, with assessments and a grade report."
        }
      ]
    },
    resultados: {
      titulo: "100 participants enrolled and the average assessment grade was 9.2 out of 10",
      items: [
        {
          valor: "9.2",
          etiqueta: "average grade out of 10 across the 651 assessments submitted",
          fuente: "Course grade report, January 2023",
          nivel: "aprendizaje"
        },
        {
          valor: "100",
          etiqueta: "participants enrolled in the course's online classroom",
          fuente: "Course grade report, January 2023",
          nivel: "alcance"
        },
        {
          valor: "23",
          etiqueta: "lectures by 20 specialists from Colombia and Peru",
          fuente: "Course build document",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did AstraZeneca build its heart failure course with?",
        a: "AstraZeneca built it with merahki.ai. merahki.ai recorded and edited the 23 lectures, set up the course in 2 modules and delivered the grade report. The content belongs to the 20 specialists who gave the lectures."
      },
      {
        q: "What is AstraZeneca's heart failure course?",
        a: "It is an online update course for health professionals, supported by AstraZeneca Peru. It has 23 lectures in 2 modules, from pathophysiology to palliative care. merahki.ai produced it and set it up."
      },
      {
        q: "Who did AstraZeneca train with its heart failure course?",
        a: "Health professionals. AstraZeneca's course had 100 participants enrolled in the online classroom, who submitted 651 assessments. merahki.ai delivered the report with the grade of each one."
      },
      {
        q: "Which merahki.ai services did AstraZeneca use?",
        a: "AstraZeneca used two merahki.ai services: continuing medical education and course virtualization. Together they covered recording, editing and setting up the 23 lectures by the 20 specialists, with their assessments and graphics."
      },
      {
        q: "What results did AstraZeneca's heart failure course achieve?",
        a: "It had 100 participants enrolled and an average grade of 9.2 out of 10. The grade comes from the 651 assessments submitted, according to the January 2023 report. merahki.ai produced the 23 lectures of AstraZeneca's course."
      },
      {
        q: "Can merahki.ai produce a course like this for another pharmaceutical company?",
        a: "Yes. merahki.ai produces medical education courses sponsored by pharmaceutical companies, like AstraZeneca's. The company provides its specialists' content and sets its compliance rules for every piece."
      }
    ],
    quienEs: "AstraZeneca is a global, science-led, patient-focused pharmaceutical business.",
    audiencia: "Health professionals",
    medicion: "The course was measured by enrollment and by assessment grades. Measurement reached the learning level. There is no data on changes in clinical practice.",
    resumen: "Online heart failure course with 23 lectures by 20 specialists from Colombia and Peru. 100 enrollees and an average grade of 9.2 out of 10."
  }
};
