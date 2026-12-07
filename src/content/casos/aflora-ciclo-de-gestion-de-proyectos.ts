import type { CasoSpec } from "./armar";

// Caso Aflora (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/aflora-ciclo-de-gestion-de-proyectos.md
// Fila soar[11]. Aflora es un programa de la Fundación Bolívar Davivienda. El cliente se nombra «Aflora» en todo el texto
// porque su logo ya es el lockup «Aflora · Un programa de Fundación Bolívar Davivienda»: si el texto nombrara también a la
// fundación, saldrían dos logos de la misma organización. La cotización dice «CLIENTE: AFLORA- Fundación Bolívar».
// Se quitó «miles de organizaciones» (no verificado para el curso) y el montaje en plataforma: según el cronograma, lo hizo
// el área de formación del cliente. El contenido es de los expertos del curso (regla 25). Sin nombrar al intermediario.
export const caso: CasoSpec = {
  slug: "aflora-ciclo-de-gestion-de-proyectos",
  cliente: "Aflora",
  grupo: "fundaciones",
  contexto: { es: "Fundaciones · 2023", en: "Foundations · 2023" },
  anio: 2023,
  servicioPrincipal: "virtualizacion",
  es: {
    seo: {
      title: "Caso Aflora: curso virtual de gestión de proyectos sociales con 18 videos y 3 podcasts | merahki.ai",
      description: "merahki.ai produjo el curso virtual «Ciclo de Gestión de Proyectos» de Aflora para organizaciones sociales: 18 videos, 3 podcasts, infografías y 3 lecturas interactivas en cuatro etapas.",
    },
    titulo: "merahki.ai produjo el curso virtual de gestión de proyectos de Aflora para organizaciones sociales: 18 videos y 3 podcasts",
    subtitulo: "merahki.ai produjo los videos, los podcasts y las piezas gráficas del curso «Ciclo de Gestión de Proyectos». Aflora lo creó para que las organizaciones sociales formulen, ejecuten y evalúen sus proyectos.",
    puntos: [
      "Aflora, programa para organizaciones sociales",
      "Cuatro etapas: formulación, diseño, ejecución y evaluación",
      "18 videos, 3 podcasts e infografías",
    ],
    situacion: {
      titulo: "El curso de Aflora tenía expertos y contenido, pero no un equipo para producirlo",
      texto: "Aflora trabaja con organizaciones sociales y comunidades. En 2023 preparó el curso «Ciclo de Gestión de Proyectos», en cuatro etapas: formulación, diseño, ejecución y evaluación.",
      obstaculos: [
        {
          titulo: "Varias piezas por etapa",
          texto: "Cada etapa llevaba videos, podcast, infografías, resúmenes y lecturas, con un cuestionario al final.",
        },
        {
          titulo: "Organizaciones de todo tipo",
          texto: "El curso es para organizaciones sociales y comunidades con equipos y experiencias muy distintos. Cada pieza tenía que ser clara para todas.",
        },
        {
          titulo: "Una sola línea gráfica",
          texto: "Todas las piezas tenían que seguir el manual de marca y la línea gráfica de Aflora.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai produjo 18 videos, 3 podcasts y las piezas gráficas del curso",
      items: [
        {
          titulo: "Diseño instruccional con los expertos",
          texto: "Acompañamos a los expertos del curso en el diseño instruccional con el modelo ADDIE y en los guiones de los videos y los podcasts.",
        },
        {
          titulo: "Grabación con los facilitadores",
          texto: "Grabamos a los facilitadores del curso, módulo por módulo, en las cuatro etapas.",
        },
        {
          titulo: "Podcasts, infografías y lecturas interactivas",
          texto: "Producimos tres podcasts con voz de apertura y cierre, diseñamos las infografías y armamos tres lecturas interactivas en Genially.",
        },
        {
          titulo: "Edición con la marca de Aflora",
          texto: "Editamos cada video con cortinillas, banners y textos en pantalla. Ajustamos lo que pidieron Aflora y los expertos.",
        },
      ],
    },
    servicios: {
      titulo: "Aflora usó dos servicios de merahki.ai para producir su curso",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Un curso virtual en cuatro etapas",
          texto: "Diseño instruccional con los expertos, grabación con los facilitadores y edición de 18 videos y 3 podcasts.",
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Lecturas interactivas e infografías",
          texto: "Tres lecturas interactivas en Genially y las infografías del curso.",
        },
      ],
    },
    resultados: {
      titulo: "El curso de Aflora quedó con 18 videos y 3 podcasts en cuatro etapas",
      items: [
        { valor: "18", etiqueta: "videos grabados y editados", fuente: "Entregables del curso, junio de 2023" },
        { valor: "3", etiqueta: "podcasts producidos", fuente: "Entregables del curso, junio de 2023" },
        { valor: "3", etiqueta: "lecturas interactivas en Genially", fuente: "Entregables del curso, junio de 2023" },
        { valor: "4", etiqueta: "etapas, de la formulación a la evaluación", fuente: "Propuesta del curso, 2023" },
      ],
    },
    preguntas: [
      {
        q: "¿Qué hizo merahki.ai en este curso?",
        a: "Acompañó el diseño instruccional y produjo los videos, los podcasts, las infografías y las lecturas interactivas. El contenido es de los expertos del curso, y el área de formación del cliente lo cargó en su plataforma.",
      },
      {
        q: "¿Qué temas cubre el curso?",
        a: "Marco lógico, análisis de contexto y de actores, árbol de objetivos, financiación, indicadores, seguimiento y evaluación. Todo aplicado a proyectos sociales.",
      },
      {
        q: "¿Para quién es el curso?",
        a: "Para organizaciones sociales y comunidades que quieren formular, ejecutar y evaluar proyectos con impacto social. Es asincrónico: cada persona avanza a su ritmo.",
      },
      {
        q: "¿Pueden producir el curso de mi fundación?",
        a: "Sí. Tu equipo y tus expertos entregan el contenido, y merahki.ai diseña, graba y produce las piezas para tu plataforma o para el LMS merahki.ai.",
      },
    ],
    resumen: "Curso virtual «Ciclo de Gestión de Proyectos» para organizaciones sociales: 18 videos, 3 podcasts, infografías y lecturas interactivas.",
  },
  en: {
    seo: {
      title: "Aflora case: online course on social project management with 18 videos and 3 podcasts | merahki.ai",
      description: "merahki.ai produced Aflora's online course “Project Management Cycle” for social organizations: 18 videos, 3 podcasts, infographics and 3 interactive readings in four stages.",
    },
    titulo: "merahki.ai produced Aflora's online project management course for social organizations: 18 videos and 3 podcasts",
    subtitulo: "merahki.ai produced the videos, podcasts and graphics for the “Project Management Cycle” course. Aflora created it so social organizations can plan, run and evaluate their projects.",
    puntos: [
      "Aflora, a program for social organizations",
      "Four stages: formulation, design, execution and evaluation",
      "18 videos, 3 podcasts and infographics",
    ],
    situacion: {
      titulo: "Aflora's course had experts and content, but no team to produce it",
      texto: "Aflora works with social organizations and communities. In 2023 it prepared the “Project Management Cycle” course in four stages: formulation, design, execution and evaluation.",
      obstaculos: [
        {
          titulo: "Several pieces per stage",
          texto: "Each stage had videos, a podcast, infographics, summaries and readings, with a quiz at the end.",
        },
        {
          titulo: "All kinds of organizations",
          texto: "The course is for social organizations and communities with very different teams and experience. Every piece had to be clear for all of them.",
        },
        {
          titulo: "One visual identity",
          texto: "Every piece had to follow Aflora's brand manual and visual identity.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai produced 18 videos, 3 podcasts and the course graphics",
      items: [
        {
          titulo: "Instructional design with the experts",
          texto: "We supported the course experts in the instructional design with the ADDIE model and in the scripts for the videos and podcasts.",
        },
        {
          titulo: "Filming with the facilitators",
          texto: "We filmed the course facilitators, module by module, across the four stages.",
        },
        {
          titulo: "Podcasts, infographics and interactive readings",
          texto: "We produced three podcasts with an opening and closing voice-over, designed the infographics and built three interactive readings in Genially.",
        },
        {
          titulo: "Editing with the Aflora brand",
          texto: "We edited each video with bumpers, banners and on-screen text. We made the changes Aflora and the experts asked for.",
        },
      ],
    },
    servicios: {
      titulo: "Aflora used two merahki.ai services to produce its course",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "An online course in four stages",
          texto: "Instructional design with the experts, filming with the facilitators and editing of 18 videos and 3 podcasts.",
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Interactive readings and infographics",
          texto: "Three interactive readings in Genially and the course infographics.",
        },
      ],
    },
    resultados: {
      titulo: "Aflora's course ended up with 18 videos and 3 podcasts in four stages",
      items: [
        { valor: "18", etiqueta: "videos filmed and edited", fuente: "Course deliverables, June 2023" },
        { valor: "3", etiqueta: "podcasts produced", fuente: "Course deliverables, June 2023" },
        { valor: "3", etiqueta: "interactive readings in Genially", fuente: "Course deliverables, June 2023" },
        { valor: "4", etiqueta: "stages, from formulation to evaluation", fuente: "Course proposal, 2023" },
      ],
    },
    preguntas: [
      {
        q: "What did merahki.ai do in this course?",
        a: "It supported the instructional design and produced the videos, podcasts, infographics and interactive readings. The content belongs to the course experts, and the client's training area uploaded it to its platform.",
      },
      {
        q: "What topics does the course cover?",
        a: "Logical framework, context and stakeholder analysis, objective trees, funding, indicators, monitoring and evaluation. All of it applied to social projects.",
      },
      {
        q: "Who is the course for?",
        a: "For social organizations and communities that want to plan, run and evaluate projects with social impact. It is self-paced: each person moves at their own speed.",
      },
      {
        q: "Can you produce my foundation's course?",
        a: "Yes. Your team and your experts deliver the content, and merahki.ai designs, films and produces the pieces for your platform or for the merahki.ai LMS.",
      },
    ],
    resumen: "Online course “Project Management Cycle” for social organizations: 18 videos, 3 podcasts, infographics and interactive readings.",
  },
};
