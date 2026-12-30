import type { CasoSpec } from "./armar";

// Caso Colombia Productiva (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/colombia-productiva-sostenibilidad.md
// Filas soar[26], soar[31] y el texto de soar[32] (esa fila tiene el título del curso de IA para la justicia, pero su
// contenido es este curso). Sin nombrar a la universidad ni a su escuela ni a su aula virtual. merahki.ai virtualizó las
// unidades 2 (ODS para organizaciones) y 3 (economía circular y cadenas de valor sostenibles): propuesta de producción de
// enero de 2024 y orden de compra de marzo de 2024. Los profesores entregaron contenidos y respuestas de las evaluaciones.
// «27 ediciones» y «1.281 inscritos / más de 1.200» salen solo del registro de proyectos de merahki.ai: ver «Dudas para David».
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "colombia-productiva-sostenibilidad",
  cliente: "iNNpulsa Colombia",
  grupo: "gobierno",
  contexto: {
    es: "Gobierno · 2024",
    en: "Government · 2024"
  },
  anio: 2024,
  servicioPrincipal: "virtualizacion",
  audiencias: ["clientes"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  principal: {
    es: {
      valor: "27",
      etiqueta: "ediciones del curso de sostenibilidad en 2024"
    },
    en: {
      valor: "27",
      etiqueta: "editions of the sustainability course in 2024"
    }
  },
  catalogo: ["virtualizacion", "contenido-interactivo", "lms", "credenciales-pok"],
  es: {
    seo: {
      title: "Caso iNNpulsa Colombia: unidades virtuales del curso Sostenibilidad para las Organizaciones | merahki.ai",
      description: "merahki.ai virtualizó las unidades de ODS y de economía circular del curso Sostenibilidad para las Organizaciones de Colombia Productiva, proyecto de iNNpulsa Colombia, que sumó 27 ediciones y más de 1.200 inscritos en 2024."
    },
    titulo: "merahki.ai virtualizó para iNNpulsa Colombia dos unidades del curso de sostenibilidad de Colombia Productiva, que tuvo 27 ediciones en 2024",
    subtitulo: "merahki.ai virtualizó las unidades de ODS y de economía circular del curso. Produjo seis videos, la línea gráfica y el diseño de la guía de aplicabilidad, y montó las evaluaciones.",
    puntos: [
      "Curso para empresarios, gerentes y líderes de área",
      "Unidades 2 y 3: ODS y economía circular",
      "27 ediciones y más de 1.200 inscritos en 2024"
    ],
    situacion: {
      titulo: "iNNpulsa Colombia quería formar en sostenibilidad a empresas de todo el país",
      texto: "El curso de 19 horas combinó sesiones en vivo con unidades asincrónicas de autoestudio, para llegar sin barreras de lugar ni de horario.",
      obstaculos: [
        {
          titulo: "Un curso que se repite muchas veces",
          texto: "El curso tuvo 27 ediciones en 2024. Las unidades virtuales tenían que funcionar igual en cada una."
        },
        {
          titulo: "Contenido de los profesores",
          texto: "Los profesores entregaron los contenidos y las respuestas de las evaluaciones. Había que llevarlos a video, gráfica y aula virtual."
        },
        {
          titulo: "Una guía para aplicar lo aprendido",
          texto: "Para certificarse, cada participante debía asistir al 80 % de las sesiones y entregar un formato de aplicabilidad en su organización."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai virtualizó las unidades de ODS y economía circular del curso",
      items: [
        {
          titulo: "Diseño instruccional de las unidades 2 y 3",
          texto: "Definimos con los profesores la ruta de cada unidad: video de bienvenida, videos de contenido, recursos de apoyo, foro y evaluación."
        },
        {
          titulo: "Seis videos grabados y editados",
          texto: "Grabamos y editamos tres videos para la unidad de ODS y tres para la de economía circular."
        },
        {
          titulo: "Línea gráfica y guía de aplicabilidad",
          texto: "Diseñamos la línea gráfica del curso, el material gráfico de las dos unidades y las piezas de la guía de aplicabilidad de 8 páginas."
        },
        {
          titulo: "Montaje en el aula virtual",
          texto: "Montamos las evaluaciones de las dos unidades, un foro de networking y una presentación en Genially del equipo docente, con soporte en Brightspace."
        }
      ]
    },
    servicios: {
      titulo: "merahki.ai aportó la virtualización y el contenido interactivo de las unidades",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Unidades 2 y 3 en el aula virtual",
          texto: "Diseño instruccional, evaluaciones, unidad de la guía de aplicabilidad, foro de networking y soporte en la plataforma Brightspace."
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Videos y presentación interactiva",
          texto: "Seis videos de contenido y una presentación en Genially con el equipo docente del curso."
        }
      ]
    },
    resultados: {
      titulo: "El curso sumó 27 ediciones y más de 1.200 inscritos en 2024",
      items: [
        {
          valor: "27",
          etiqueta: "ediciones del curso finalizadas",
          fuente: "Registro de proyectos de merahki.ai, 2024",
          nivel: "alcance"
        },
        {
          valor: "+1.200",
          etiqueta: "participantes inscritos en esas ediciones",
          fuente: "Registro de proyectos de merahki.ai, 2024",
          nivel: "alcance"
        },
        {
          valor: "6",
          etiqueta: "videos para las unidades de ODS y de economía circular",
          fuente: "Propuesta de producción, enero de 2024",
          nivel: "alcance"
        },
        {
          valor: "19",
          etiqueta: "horas de curso, entre sesiones en vivo y unidades asincrónicas",
          fuente: "Propuesta de producción, enero de 2024",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo iNNpulsa Colombia las unidades virtuales del curso de sostenibilidad de Colombia Productiva?",
        a: "iNNpulsa Colombia las hizo con merahki.ai. merahki.ai produjo seis videos, la línea gráfica y el diseño de la guía de aplicabilidad, y montó las evaluaciones. El contenido lo entregaron los profesores del curso."
      },
      {
        q: "¿Qué es el curso de sostenibilidad de Colombia Productiva?",
        a: "Es un curso de 19 horas de Colombia Productiva, el proyecto de iNNpulsa Colombia, sobre sostenibilidad para las organizaciones. Combina sesiones en vivo con unidades asincrónicas de autoestudio. merahki.ai virtualizó las unidades de ODS y de economía circular."
      },
      {
        q: "¿A quién formó iNNpulsa Colombia con el curso de sostenibilidad de Colombia Productiva?",
        a: "A empresarios, gerentes y líderes de área de empresas de todo el país. El curso de iNNpulsa Colombia tuvo más de 1.200 inscritos en 2024. merahki.ai hizo las unidades que cada participante estudia por su cuenta."
      },
      {
        q: "¿Qué servicios de merahki.ai usó iNNpulsa Colombia?",
        a: "iNNpulsa Colombia usó dos servicios de merahki.ai: virtualización de cursos y contenido interactivo. Con ellos se hicieron las unidades 2 y 3 en el aula virtual, seis videos y una presentación interactiva del equipo docente."
      },
      {
        q: "¿Qué resultados tuvo el curso de sostenibilidad de Colombia Productiva?",
        a: "El curso de Colombia Productiva, de iNNpulsa Colombia, sumó 27 ediciones y más de 1.200 inscritos en 2024. Las dos unidades que virtualizó merahki.ai, con sus 6 videos, se usaron igual en cada edición."
      },
      {
        q: "¿Cómo se certificaba un participante del curso de Colombia Productiva?",
        a: "Con el 80 % de asistencia a las sesiones en vivo y el contenido asincrónico completo. Además, entregaba el formato de aplicabilidad en su organización. merahki.ai diseñó para iNNpulsa Colombia la guía de 8 páginas de ese formato."
      }
    ],
    audiencia: "Empresarios, gerentes y líderes de área de empresas de todo el país",
    medicion: "El curso se midió por ediciones e inscritos. La medición llegó hasta el alcance. No hay datos de cuántos participantes aplicaron lo aprendido en su organización.",
    resumen: "Virtualización de las unidades de ODS y economía circular de su curso de sostenibilidad, que sumó 27 ediciones y +1.200 inscritos en 2024."
  },
  en: {
    seo: {
      title: "iNNpulsa Colombia case: online units for the Sustainability for Organizations course | merahki.ai",
      description: "merahki.ai virtualized the SDG and circular economy units of the Sustainability for Organizations course of Colombia Productiva, an iNNpulsa Colombia project, which ran 27 editions with 1,200+ enrollees in 2024."
    },
    titulo: "merahki.ai virtualized for iNNpulsa Colombia two units of Colombia Productiva's sustainability course, which ran 27 editions in 2024",
    subtitulo: "merahki.ai virtualized the course's SDG and circular economy units. It produced six videos, the visual identity and the design of the application guide, and set up the assessments.",
    puntos: [
      "Course for business owners, managers and area leaders",
      "Units 2 and 3: SDGs and circular economy",
      "27 editions and 1,200+ enrollees in 2024"
    ],
    situacion: {
      titulo: "iNNpulsa Colombia wanted to train companies across the country in sustainability",
      texto: "The 19-hour course combined live sessions with asynchronous self-study units, to reach people regardless of location or schedule.",
      obstaculos: [
        {
          titulo: "A course that runs many times",
          texto: "The course ran 27 editions in 2024. The online units had to work the same way in each one."
        },
        {
          titulo: "Content from the professors",
          texto: "The professors delivered the content and the answers to the assessments. It had to become video, graphics and a virtual classroom."
        },
        {
          titulo: "A guide to apply what was learned",
          texto: "To earn the certificate, each participant had to attend 80% of the sessions and submit an application form for their organization."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai virtualized the course's SDG and circular economy units",
      items: [
        {
          titulo: "Instructional design for units 2 and 3",
          texto: "With the professors we defined the path of each unit: welcome video, content videos, support resources, forum and assessment."
        },
        {
          titulo: "Six videos filmed and edited",
          texto: "We filmed and edited three videos for the SDG unit and three for the circular economy unit."
        },
        {
          titulo: "Visual identity and application guide",
          texto: "We designed the course's visual identity, the graphic material for both units and the pieces of the 8-page application guide."
        },
        {
          titulo: "Setup in the virtual classroom",
          texto: "We set up the assessments for both units, a networking forum and a Genially presentation of the teaching team, with support on Brightspace."
        }
      ]
    },
    servicios: {
      titulo: "merahki.ai provided the virtualization and interactive content of the units",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Units 2 and 3 in the virtual classroom",
          texto: "Instructional design, assessments, the application guide unit, a networking forum and support on the Brightspace platform."
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Videos and an interactive presentation",
          texto: "Six content videos and a Genially presentation of the course's teaching team."
        }
      ]
    },
    resultados: {
      titulo: "The course ran 27 editions with 1,200+ enrollees in 2024",
      items: [
        {
          valor: "27",
          etiqueta: "editions of the course completed",
          fuente: "merahki.ai project record, 2024",
          nivel: "alcance"
        },
        {
          valor: "1,200+",
          etiqueta: "participants enrolled in those editions",
          fuente: "merahki.ai project record, 2024",
          nivel: "alcance"
        },
        {
          valor: "6",
          etiqueta: "videos for the SDG and circular economy units",
          fuente: "Production proposal, January 2024",
          nivel: "alcance"
        },
        {
          valor: "19",
          etiqueta: "course hours, between live sessions and asynchronous units",
          fuente: "Production proposal, January 2024",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did iNNpulsa Colombia virtualize the units of Colombia Productiva's sustainability course with?",
        a: "iNNpulsa Colombia virtualized them with merahki.ai. merahki.ai produced six videos, the visual identity and the design of the application guide, and set up the assessments. The content came from the course professors."
      },
      {
        q: "What is Colombia Productiva's sustainability course?",
        a: "It is a 19-hour course by Colombia Productiva, an iNNpulsa Colombia project, on sustainability for organizations. It combines live sessions with self-paced units. merahki.ai virtualized the SDG and circular economy units."
      },
      {
        q: "Who did iNNpulsa Colombia train with Colombia Productiva's sustainability course?",
        a: "Business owners, managers and area leaders at companies across Colombia. iNNpulsa Colombia's course had more than 1,200 enrollees in 2024. merahki.ai built the units each participant studies on their own."
      },
      {
        q: "Which merahki.ai services did iNNpulsa Colombia use?",
        a: "iNNpulsa Colombia used two merahki.ai services: course virtualization and interactive content. Together they delivered units 2 and 3 in the virtual classroom, six videos and an interactive presentation of the teaching team."
      },
      {
        q: "What results did Colombia Productiva's sustainability course achieve?",
        a: "Colombia Productiva's course, by iNNpulsa Colombia, reached 27 editions and more than 1,200 enrollees in 2024. The two units merahki.ai virtualized, with their 6 videos, were used the same way in every edition."
      },
      {
        q: "How did a participant in Colombia Productiva's course get certified?",
        a: "With 80% attendance at the live sessions and the self-paced content completed. They also submitted the application form for their organization. merahki.ai designed for iNNpulsa Colombia the 8-page guide for that form."
      }
    ],
    audiencia: "Business owners, managers and area leaders at companies across Colombia",
    medicion: "The course was measured by editions and enrollment. Measurement reached the reach level. There is no data on how many participants applied what they learned in their organization.",
    resumen: "Virtualization of the SDG and circular economy units of its sustainability course, which ran 27 editions with 1,200+ enrollees in 2024."
  }
};
