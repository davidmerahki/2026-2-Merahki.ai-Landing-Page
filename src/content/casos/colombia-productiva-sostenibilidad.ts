import type { CasoSpec } from "./armar";

// Caso Colombia Productiva (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/colombia-productiva-sostenibilidad.md
// Filas soar[26], soar[31] y el texto de soar[32] (esa fila tiene el título del curso de IA para la justicia, pero su
// contenido es este curso). Sin nombrar a la universidad ni a su escuela ni a su aula virtual. merahki.ai virtualizó las
// unidades 2 (ODS para organizaciones) y 3 (economía circular y cadenas de valor sostenibles): propuesta de producción de
// enero de 2024 y orden de compra de marzo de 2024. Los profesores entregaron contenidos y respuestas de las evaluaciones.
// «27 ediciones» y «1.281 inscritos / más de 1.200» salen solo del registro de proyectos de merahki.ai: ver «Dudas para David».
export const caso: CasoSpec = {
  slug: "colombia-productiva-sostenibilidad",
  cliente: "Colombia Productiva",
  grupo: "gobierno",
  contexto: {
    es: "Gobierno · 2024",
    en: "Government · 2024",
  },
  anio: 2024,
  servicioPrincipal: "virtualizacion",
  es: {
    seo: {
      title: "Caso Colombia Productiva: unidades virtuales del curso Sostenibilidad para las Organizaciones | merahki.ai",
      description: "merahki.ai virtualizó las unidades de ODS y de economía circular del curso Sostenibilidad para las Organizaciones de Colombia Productiva, que sumó 27 ediciones y más de 1.200 inscritos en 2024.",
    },
    titulo: "merahki.ai virtualizó las unidades de ODS y economía circular del curso de sostenibilidad de Colombia Productiva",
    subtitulo: "merahki.ai virtualizó las unidades de ODS y de economía circular del curso. Produjo seis videos, la línea gráfica y el diseño de la guía de aplicabilidad, y montó las evaluaciones.",
    puntos: [
      "Curso para empresarios, gerentes y líderes de área",
      "Unidades 2 y 3: ODS y economía circular",
      "27 ediciones y más de 1.200 inscritos en 2024",
    ],
    situacion: {
      titulo: "Colombia Productiva quería formar en sostenibilidad a empresas de todo el país",
      texto: "El curso de 19 horas combinó sesiones en vivo con unidades asincrónicas de autoestudio, para llegar sin barreras de lugar ni de horario.",
      obstaculos: [
        {
          titulo: "Un curso que se repite muchas veces",
          texto: "El curso tuvo 27 ediciones en 2024. Las unidades virtuales tenían que funcionar igual en cada una.",
        },
        {
          titulo: "Contenido de los profesores",
          texto: "Los profesores entregaron los contenidos y las respuestas de las evaluaciones. Había que llevarlos a video, gráfica y aula virtual.",
        },
        {
          titulo: "Una guía para aplicar lo aprendido",
          texto: "Para certificarse, cada participante debía asistir al 80 % de las sesiones y entregar un formato de aplicabilidad en su organización.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai virtualizó las unidades de ODS y economía circular del curso",
      items: [
        {
          titulo: "Diseño instruccional de las unidades 2 y 3",
          texto: "Definimos con los profesores la ruta de cada unidad: video de bienvenida, videos de contenido, recursos de apoyo, foro y evaluación.",
        },
        {
          titulo: "Seis videos grabados y editados",
          texto: "Grabamos y editamos tres videos para la unidad de ODS y tres para la de economía circular.",
        },
        {
          titulo: "Línea gráfica y guía de aplicabilidad",
          texto: "Diseñamos la línea gráfica del curso, el material gráfico de las dos unidades y las piezas de la guía de aplicabilidad de 8 páginas.",
        },
        {
          titulo: "Montaje en el aula virtual",
          texto: "Montamos las evaluaciones de las dos unidades, un foro de networking y una presentación en Genially del equipo docente, con soporte en Brightspace.",
        },
      ],
    },
    servicios: {
      titulo: "merahki.ai aportó la virtualización y el contenido interactivo de las unidades",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Unidades 2 y 3 en el aula virtual",
          texto: "Diseño instruccional, evaluaciones, unidad de la guía de aplicabilidad, foro de networking y soporte en la plataforma Brightspace.",
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Videos y presentación interactiva",
          texto: "Seis videos de contenido y una presentación en Genially con el equipo docente del curso.",
        },
      ],
    },
    resultados: {
      titulo: "El curso sumó 27 ediciones y más de 1.200 inscritos en 2024",
      items: [
        { valor: "27", etiqueta: "ediciones del curso finalizadas", fuente: "Registro de proyectos de merahki.ai, 2024" },
        { valor: "+1.200", etiqueta: "participantes inscritos en esas ediciones", fuente: "Registro de proyectos de merahki.ai, 2024" },
        { valor: "6", etiqueta: "videos para las unidades de ODS y de economía circular", fuente: "Propuesta de producción, enero de 2024" },
        { valor: "19", etiqueta: "horas de curso, entre sesiones en vivo y unidades asincrónicas", fuente: "Propuesta de producción, enero de 2024" },
      ],
    },
    preguntas: [
      {
        q: "¿Qué hizo merahki.ai en el curso?",
        a: "Virtualizó las unidades 2 y 3: ODS para organizaciones y economía circular. Produjo los videos, la línea gráfica y el diseño de la guía de aplicabilidad, y montó las evaluaciones en el aula virtual.",
      },
      {
        q: "¿Quién escribió el contenido?",
        a: "Los profesores del curso. Entregaron los contenidos y las respuestas de las evaluaciones, y merahki.ai los llevó a video, gráfica y aula virtual.",
      },
      {
        q: "¿Cómo se certificaba un participante?",
        a: "Con el 80 % de asistencia a las sesiones en vivo y el contenido asincrónico completo. Además, entregaba el formato de aplicabilidad en su organización.",
      },
    ],
    resumen: "Virtualización de las unidades de ODS y economía circular de su curso de sostenibilidad, que sumó 27 ediciones y +1.200 inscritos en 2024.",
  },
  en: {
    seo: {
      title: "Colombia Productiva case: online units for the Sustainability for Organizations course | merahki.ai",
      description: "merahki.ai virtualized the SDG and circular economy units of Colombia Productiva's Sustainability for Organizations course, which ran 27 editions with 1,200+ enrollees in 2024.",
    },
    titulo: "merahki.ai virtualized the SDG and circular economy units of Colombia Productiva's sustainability course",
    subtitulo: "merahki.ai virtualized the course's SDG and circular economy units. It produced six videos, the visual identity and the design of the application guide, and set up the assessments.",
    puntos: [
      "Course for business owners, managers and area leaders",
      "Units 2 and 3: SDGs and circular economy",
      "27 editions and 1,200+ enrollees in 2024",
    ],
    situacion: {
      titulo: "Colombia Productiva wanted to train companies across the country in sustainability",
      texto: "The 19-hour course combined live sessions with asynchronous self-study units, to reach people regardless of location or schedule.",
      obstaculos: [
        {
          titulo: "A course that runs many times",
          texto: "The course ran 27 editions in 2024. The online units had to work the same way in each one.",
        },
        {
          titulo: "Content from the professors",
          texto: "The professors delivered the content and the answers to the assessments. It had to become video, graphics and a virtual classroom.",
        },
        {
          titulo: "A guide to apply what was learned",
          texto: "To earn the certificate, each participant had to attend 80% of the sessions and submit an application form for their organization.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai virtualized the course's SDG and circular economy units",
      items: [
        {
          titulo: "Instructional design for units 2 and 3",
          texto: "With the professors we defined the path of each unit: welcome video, content videos, support resources, forum and assessment.",
        },
        {
          titulo: "Six videos filmed and edited",
          texto: "We filmed and edited three videos for the SDG unit and three for the circular economy unit.",
        },
        {
          titulo: "Visual identity and application guide",
          texto: "We designed the course's visual identity, the graphic material for both units and the pieces of the 8-page application guide.",
        },
        {
          titulo: "Setup in the virtual classroom",
          texto: "We set up the assessments for both units, a networking forum and a Genially presentation of the teaching team, with support on Brightspace.",
        },
      ],
    },
    servicios: {
      titulo: "merahki.ai provided the virtualization and interactive content of the units",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Units 2 and 3 in the virtual classroom",
          texto: "Instructional design, assessments, the application guide unit, a networking forum and support on the Brightspace platform.",
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Videos and an interactive presentation",
          texto: "Six content videos and a Genially presentation of the course's teaching team.",
        },
      ],
    },
    resultados: {
      titulo: "The course ran 27 editions with 1,200+ enrollees in 2024",
      items: [
        { valor: "27", etiqueta: "editions of the course completed", fuente: "merahki.ai project record, 2024" },
        { valor: "1,200+", etiqueta: "participants enrolled in those editions", fuente: "merahki.ai project record, 2024" },
        { valor: "6", etiqueta: "videos for the SDG and circular economy units", fuente: "Production proposal, January 2024" },
        { valor: "19", etiqueta: "course hours, between live sessions and asynchronous units", fuente: "Production proposal, January 2024" },
      ],
    },
    preguntas: [
      {
        q: "What did merahki.ai do in the course?",
        a: "It virtualized units 2 and 3: SDGs for organizations and circular economy. It produced the videos, the visual identity and the design of the application guide, and set up the assessments in the virtual classroom.",
      },
      {
        q: "Who wrote the content?",
        a: "The course professors. They delivered the content and the answers to the assessments, and merahki.ai turned them into video, graphics and a virtual classroom.",
      },
      {
        q: "How did a participant earn the certificate?",
        a: "With 80% attendance at the live sessions, the full asynchronous content and the application form for their organization.",
      },
    ],
    resumen: "Virtualization of the SDG and circular economy units of its sustainability course, which ran 27 editions with 1,200+ enrollees in 2024.",
  },
};
