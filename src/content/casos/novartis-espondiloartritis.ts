import type { CasoSpec } from "./armar";

// Caso Novartis (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/novartis-espondiloartritis.md
// soar[4]: curso «Dolor Lumbar y Espondiloartritis» (2022), patrocinado por Novartis de Colombia. Estructura tomada del
// documento de montaje del curso: 4 módulos, 9 conferencias, lecturas de apoyo, evaluaciones en los módulos 1, 3 y 4,
// leyenda de material no promocional y código de aprobación de Novartis (14-sep-2022) en cada sección.
// Se dejó fuera «+300 médicos formados»: solo aparece en la hoja «Cursos Virtualizados.xlsx» y no se encontró otra fuente.
// Si David la confirma, va al H1, a los puntos y a resultados (ver «Dudas para David» en el archivo de fuentes).
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "novartis-espondiloartritis",
  cliente: "Novartis",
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
  fuenteQuienEs: "https://www.novartis.com/about",
  principal: {
    es: {
      valor: "4",
      etiqueta: "módulos de espondiloartritis para atención primaria"
    },
    en: {
      valor: "4",
      etiqueta: "spondyloarthritis modules for primary care"
    }
  },
  catalogo: ["virtualizacion", "lms", "tiziano", "forli"],
  es: {
    seo: {
      title: "Caso Novartis: curso virtual de espondiloartritis para atención primaria | merahki.ai",
      description: "merahki.ai produjo para Novartis un curso virtual de dolor lumbar y espondiloartritis para profesionales de atención primaria: 4 módulos, 9 conferencias de especialistas, lecturas de apoyo y evaluaciones."
    },
    titulo: "merahki.ai produjo para Novartis un curso virtual de espondiloartritis de 4 módulos para profesionales de atención primaria",
    subtitulo: "El curso reúne 9 conferencias de especialistas sobre epidemiología, manifestaciones clínicas, diagnóstico y tratamiento. Enseña a sospechar la espondiloartritis a tiempo en el paciente con dolor lumbar.",
    puntos: [
      "Curso patrocinado por Novartis de Colombia",
      "4 módulos y 9 conferencias de especialistas",
      "3 evaluaciones para profesionales de atención primaria"
    ],
    situacion: {
      titulo: "Novartis patrocinó un curso para detectar a tiempo la espondiloartritis en el dolor lumbar",
      texto: "La espondiloartritis suele diagnosticarse tarde. El curso enseña a los profesionales de atención primaria a sospecharla en el paciente con dolor lumbar crónico o inflamatorio.",
      obstaculos: [
        {
          titulo: "Una enfermedad que se diagnostica tarde",
          texto: "El curso debía mostrar la evolución de la enfermedad, la demora en el diagnóstico y las imágenes clave para el médico de atención primaria."
        },
        {
          titulo: "Cada sección cumple las reglas de Novartis",
          texto: "Cada sección lleva la leyenda de material no promocional y el código de aprobación de Novartis, de septiembre de 2022."
        },
        {
          titulo: "Conferencias, artículos y evaluaciones en un solo recorrido",
          texto: "Los 4 módulos reúnen 9 conferencias de especialistas, artículos científicos de apoyo y evaluaciones, en orden de la epidemiología al tratamiento."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai produjo las 9 conferencias y montó el curso en 4 módulos",
      items: [
        {
          titulo: "Producción de las conferencias",
          texto: "Grabamos y editamos las 9 conferencias de los especialistas y el video de bienvenida del curso."
        },
        {
          titulo: "Montaje en 4 módulos",
          texto: "Montamos cada módulo con su introducción, sus conferencias y sus lecturas de apoyo, más las evaluaciones y las páginas de bienvenida y de facilitadores."
        },
        {
          titulo: "Cumplimiento de Novartis",
          texto: "Montamos en cada sección la leyenda de material no promocional y el código de aprobación de Novartis."
        }
      ]
    },
    servicios: {
      titulo: "Novartis usó dos servicios de merahki.ai en 2022",
      items: [
        {
          servicio: "educacion-medica",
          titulo: "Curso de espondiloartritis para atención primaria",
          texto: "4 módulos sobre epidemiología, manifestaciones clínicas, diagnóstico y tratamiento, con foco en el paciente con dolor lumbar."
        },
        {
          servicio: "virtualizacion",
          titulo: "9 conferencias producidas y montadas",
          texto: "Grabación, edición, video de bienvenida y montaje del curso con lecturas de apoyo, evaluaciones y la leyenda de cumplimiento de Novartis."
        }
      ]
    },
    resultados: {
      titulo: "El curso de espondiloartritis quedó con 4 módulos, 9 conferencias y 3 evaluaciones",
      items: [
        {
          valor: "4",
          etiqueta: "módulos: epidemiología, manifestaciones clínicas, diagnóstico y tratamiento",
          fuente: "Documento de montaje del curso, 2022",
          nivel: "alcance"
        },
        {
          valor: "9",
          etiqueta: "conferencias de especialistas",
          fuente: "Documento de montaje del curso, 2022",
          nivel: "alcance"
        },
        {
          valor: "3",
          etiqueta: "evaluaciones de módulo",
          fuente: "Documento de montaje del curso, 2022",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo Novartis su curso de espondiloartritis?",
        a: "Novartis lo hizo con merahki.ai. merahki.ai grabó y editó las 9 conferencias y montó el curso en 4 módulos, con sus lecturas y evaluaciones. El contenido es de los especialistas que dictaron las conferencias."
      },
      {
        q: "¿Qué es el curso de espondiloartritis de Novartis?",
        a: "Es un curso virtual patrocinado por Novartis de Colombia. Enseña a sospechar la espondiloartritis a tiempo en el paciente con dolor lumbar, en 4 módulos, de la epidemiología al tratamiento. merahki.ai lo produjo y lo montó."
      },
      {
        q: "¿A quién formó Novartis con su curso de espondiloartritis?",
        a: "A profesionales de atención primaria. El curso de Novartis los prepara para sospechar la enfermedad en el paciente con dolor lumbar y evitar que el diagnóstico llegue tarde. merahki.ai lo montó con 3 evaluaciones de módulo."
      },
      {
        q: "¿Qué servicios de merahki.ai usó Novartis?",
        a: "Novartis usó dos servicios de merahki.ai: educación médica continua y virtualización de cursos. Con ellos se produjeron las 9 conferencias y el video de bienvenida, y se montaron los 4 módulos con sus lecturas de apoyo."
      },
      {
        q: "¿Qué resultados tuvo el curso de espondiloartritis de Novartis?",
        a: "Novartis recibió un curso de 4 módulos, 9 conferencias y 3 evaluaciones, según el documento de montaje de 2022. merahki.ai no tiene datos de inscritos ni de aprendizaje de este curso."
      },
      {
        q: "¿Cómo cumplió merahki.ai las reglas de Novartis?",
        a: "Con la leyenda y el código de aprobación de Novartis en cada sección. La leyenda indica que el material es para profesionales de la salud y no es promocional. merahki.ai montó el código, que es de septiembre de 2022."
      }
    ],
    quienEs: "Novartis es una compañía de medicamentos innovadores.",
    audiencia: "Profesionales de atención primaria",
    medicion: "El caso se midió por lo que se produjo: módulos, conferencias y evaluaciones. La medición llegó hasta el alcance. No hay datos de inscritos ni de aprendizaje.",
    resumen: "Curso virtual de espondiloartritis para atención primaria: 4 módulos, 9 conferencias de especialistas, lecturas de apoyo y evaluaciones."
  },
  en: {
    seo: {
      title: "Novartis case: online spondyloarthritis course for primary care | merahki.ai",
      description: "merahki.ai produced an online course on low back pain and spondyloarthritis for Novartis, aimed at primary care professionals: 4 modules, 9 specialist lectures, reading materials and assessments."
    },
    titulo: "merahki.ai produced a 4-module online spondyloarthritis course for Novartis, aimed at primary care professionals",
    subtitulo: "The course brings together 9 specialist lectures on epidemiology, clinical features, diagnosis and treatment. It teaches how to suspect spondyloarthritis early in patients with low back pain.",
    puntos: [
      "Course sponsored by Novartis Colombia",
      "4 modules and 9 specialist lectures",
      "3 assessments for primary care professionals"
    ],
    situacion: {
      titulo: "Novartis sponsored a course to detect spondyloarthritis early in low back pain",
      texto: "Spondyloarthritis is often diagnosed late. The course teaches primary care professionals to suspect it in patients with chronic or inflammatory low back pain.",
      obstaculos: [
        {
          titulo: "A disease that is diagnosed late",
          texto: "The course had to cover how the disease progresses, the diagnostic delay and the images a primary care physician should be able to recognize."
        },
        {
          titulo: "Every section follows Novartis rules",
          texto: "Every section carries the non-promotional notice for health professionals and Novartis's approval code, dated September 2022."
        },
        {
          titulo: "Lectures, articles and assessments in one path",
          texto: "The 4 modules bring together 9 specialist lectures, supporting scientific articles and assessments, in order from epidemiology to treatment."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai produced the 9 lectures and built the course in 4 modules",
      items: [
        {
          titulo: "Lecture production",
          texto: "We recorded and edited the 9 specialist lectures and the course welcome video."
        },
        {
          titulo: "Course build in 4 modules",
          texto: "We built each module with its introduction, lectures and reading materials, plus the assessments and the welcome and faculty pages."
        },
        {
          titulo: "Novartis compliance",
          texto: "We placed the non-promotional notice and Novartis's approval code in every section."
        }
      ]
    },
    servicios: {
      titulo: "Novartis used two merahki.ai services in 2022",
      items: [
        {
          servicio: "educacion-medica",
          titulo: "Spondyloarthritis course for primary care",
          texto: "4 modules on epidemiology, clinical features, diagnosis and treatment, focused on patients with low back pain."
        },
        {
          servicio: "virtualizacion",
          titulo: "9 lectures produced and built into the course",
          texto: "Recording, editing, welcome video and course build with reading materials, assessments and Novartis's compliance notice."
        }
      ]
    },
    resultados: {
      titulo: "The spondyloarthritis course has 4 modules, 9 lectures and 3 assessments",
      items: [
        {
          valor: "4",
          etiqueta: "modules: epidemiology, clinical features, diagnosis and treatment",
          fuente: "Course build document, 2022",
          nivel: "alcance"
        },
        {
          valor: "9",
          etiqueta: "specialist lectures",
          fuente: "Course build document, 2022",
          nivel: "alcance"
        },
        {
          valor: "3",
          etiqueta: "module assessments",
          fuente: "Course build document, 2022",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did Novartis build its spondyloarthritis course with?",
        a: "Novartis built it with merahki.ai. merahki.ai recorded and edited the 9 lectures and set up the course in 4 modules, with readings and assessments. The content belongs to the specialists who gave the lectures."
      },
      {
        q: "What is Novartis's spondyloarthritis course?",
        a: "It is an online course sponsored by Novartis Colombia. It teaches how to suspect spondyloarthritis early in patients with low back pain, in 4 modules, from epidemiology to treatment. merahki.ai produced it and set it up."
      },
      {
        q: "Who did Novartis train with its spondyloarthritis course?",
        a: "Primary care professionals. Novartis's course prepares them to suspect the disease in patients with low back pain and avoid a late diagnosis. merahki.ai set it up with 3 module assessments."
      },
      {
        q: "Which merahki.ai services did Novartis use?",
        a: "Novartis used two merahki.ai services: continuing medical education and course virtualization. Together they delivered the 9 lectures and the welcome video, and the 4 modules with their supporting readings."
      },
      {
        q: "What results did Novartis's spondyloarthritis course achieve?",
        a: "Novartis received a course with 4 modules, 9 lectures and 3 assessments, according to the 2022 setup document. merahki.ai has no enrollment or learning data for this course."
      },
      {
        q: "How did merahki.ai meet Novartis's rules?",
        a: "With Novartis's notice and approval code in every section. The notice states that the material is for health professionals and is not promotional. merahki.ai placed the code, which dates from September 2022."
      }
    ],
    quienEs: "Novartis is an innovative medicines company.",
    audiencia: "Primary care professionals",
    medicion: "The case was measured by what was produced: modules, lectures and assessments. Measurement reached the reach level. There is no data on enrollment or learning.",
    resumen: "Online spondyloarthritis course for primary care: 4 modules, 9 specialist lectures, reading materials and assessments."
  }
};
