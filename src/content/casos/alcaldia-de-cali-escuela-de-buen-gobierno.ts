import type { CasoSpec } from "./armar";

// Caso Alcaldía de Cali, Escuela de Buen Gobierno (2022). Presenta el programa (David, 31-dic-2026).
// Cohorte y horas: Alcaldía de Cali, cali.gov.co/publicaciones/171025. Diseño: aula virtual de la primera cohorte. Sin logo todavía.
export const caso: CasoSpec = {
  slug: "alcaldia-de-cali-escuela-de-buen-gobierno",
  cliente: "Alcaldía de Cali",
  grupo: "gobierno",
  contexto: { es: "Gobierno · 2022", en: "Government · 2022" },
  anio: 2022,
  servicioPrincipal: "virtualizacion",
  audiencias: ["servidores-publicos", "equipo"],
  publicado: "2026-12-31",
  actualizado: "2026-12-31",
  fuenteQuienEs: "https://www.cali.gov.co/publicaciones/2292/mision-y-vision/",
  enfoque: "programa",
  sinFuentes: true,
  principal: {
    es: { valor: "106", etiqueta: "funcionarios en la primera cohorte de la Escuela de Buen Gobierno" },
    en: { valor: "106", etiqueta: "officials in the first cohort of the Escuela de Buen Gobierno" },
  },
  catalogo: ["virtualizacion", "contenido-interactivo", "lms", "forli"],
  es: {
    seo: {
      title: "Caso Alcaldía de Cali: programa de la Escuela de Buen Gobierno | merahki.ai",
      description: "Así está diseñado el programa de la Escuela de Buen Gobierno de la Alcaldía de Cali: 120 horas, 5 módulos y 24 sesiones para directivos, con recursos interactivos de merahki.ai.",
    },
    titulo: "La Escuela de Buen Gobierno de la Alcaldía de Cali reunió a 106 funcionarios en un programa de 5 módulos",
    subtitulo: "Es un programa de 120 horas para directivos de la ciudad, sobre liderazgo, integridad, plan de desarrollo, territorio e innovación. merahki.ai produjo y montó los recursos virtuales.",
    puntos: ["Alcaldía de Cali, Escuela de Buen Gobierno, 2022", "106 funcionarios en la primera cohorte", "5 módulos y 24 sesiones"],
    situacion: {
      titulo: "La Alcaldía de Cali creó una escuela para formar a sus directivos en gobierno y política pública",
      texto: "Buscaba mejorar su relación con la ciudadanía y la forma como diseña y ejecuta la política pública. La primera cohorte reunió a secretarios, directores de departamentos administrativos y directivos de entidades descentralizadas.",
      obstaculos: [
        { titulo: "Directivos en ejercicio", texto: "Los participantes siguen en su cargo mientras estudian.", puntos: ["Repartir las horas entre agosto y octubre", "Dejar las clases grabadas para repasar"] },
        { titulo: "Cinco temas de gobierno", texto: "El programa va de la ética pública al ordenamiento del territorio.", puntos: ["Reunir el material de expertos distintos", "Ordenar cada tema por sesiones"] },
        { titulo: "Paso de Cali a distrito especial", texto: "Esta categoría cambia la forma de organizar la Alcaldía.", puntos: ["Explicar ese cambio a quienes lo van a dirigir", "Incluir los procedimientos de la propia Alcaldía"] },
      ],
    },
    programa: {
      titulo: "El programa lleva al directivo del liderazgo público al diseño de políticas en 5 módulos",
      texto: "Cada módulo trata una tarea de gobierno y se divide en sesiones. El último va de la formulación de una política a los experimentos para probarla.",
      objetivos: [
        "Relacionar el liderazgo político con las políticas públicas",
        "Aplicar normas de integridad, contratación y rendición de cuentas",
        "Hacer seguimiento al plan de desarrollo con indicadores",
        "Entender el paso de Cali a distrito especial",
        "Diseñar políticas públicas con experimentos y pensamiento de diseño",
      ],
      ruta: {
        titulo: "Ruta de formación en 5 módulos y 24 sesiones",
        items: [
          { titulo: "Liderazgo público y políticas públicas", texto: "Cómo gobernar una ciudad en relación con la Nación, el departamento y la ciudadanía.", temas: ["Liderazgo político", "Gobernanza multinivel", "Diálogo social"] },
          { titulo: "Integridad, transparencia y rendición de cuentas", texto: "Qué normas y prácticas cuidan los recursos públicos.", temas: ["Cultura organizacional", "Procedimientos de la Alcaldía", "Compra pública", "Conflicto de intereses"] },
          { titulo: "Plan de desarrollo, proyectos y evaluación", texto: "Cómo pasar de un plan a proyectos con financiación y seguimiento.", temas: ["Monitoreo y evaluación", "Indicadores y líneas de base", "Proyectos de inversión", "Financiación"] },
          { titulo: "Ordenamiento territorial y transformación institucional", texto: "Cómo se organiza la ciudad al convertirse en distrito especial.", temas: ["Distrito especial", "Asociatividad territorial", "Ajuste de la organización", "Descentralización"] },
          { titulo: "Innovación en la gestión pública", texto: "Cómo diseñar una política y probarla con experimentos.", temas: ["Diseño de políticas", "Pensamiento de diseño", "Experimentos", "Innovación social"] },
        ],
      },
      diseno: [
        { titulo: "Recursos cortos por tema", texto: "Las sesiones reúnen guías, infografías interactivas, videos y audios cortos, para estudiar fuera de clase." },
        { titulo: "Clases grabadas", texto: "23 clases, del 24 de agosto al 19 de octubre de 2022, quedan en el aula para repasar." },
        { titulo: "Contenido aplicado a Cali", texto: "Los materiales tratan los procedimientos de la Alcaldía y el paso de la ciudad a distrito especial." },
        { titulo: "Ejercicios y evaluación", texto: "El directivo hace ejercicios como el mapa de actores de un proyecto. Cada módulo tiene su evaluación." },
      ],
    },
    acciones: {
      titulo: "merahki.ai produjo los recursos de las sesiones y los montó en 5 módulos",
      items: [
        { titulo: "20 infografías interactivas", texto: "Las diseñamos a partir del material de los expertos, sobre temas como la gobernanza, la integridad y los indicadores." },
        { titulo: "5 videos y 23 audios", texto: "Suman más de hora y media y sirven para repasar los temas fuera de clase." },
        { titulo: "Montaje de las 24 sesiones", texto: "Organizamos documentos, recursos, clases grabadas y evaluaciones en el aula virtual." },
      ],
    },
    servicios: {
      titulo: "La Alcaldía de Cali usó dos servicios de merahki.ai en 2022",
      items: [
        { servicio: "virtualizacion", titulo: "5 módulos en el aula virtual", texto: "Sesiones con documentos, videos, audios, evaluaciones y clases grabadas." },
        { servicio: "contenido-interactivo", titulo: "Infografías interactivas", texto: "Piezas para recorrer en pantalla los conceptos de cada tema, a partir del material de los expertos." },
      ],
    },
    resultados: {
      titulo: "La primera cohorte tuvo 106 funcionarios, 120 horas de formación y 5 módulos",
      items: [
        { valor: "106", etiqueta: "funcionarios en la primera cohorte", fuente: "Alcaldía de Cali, agosto de 2022", nivel: "alcance" },
        { valor: "120 h", etiqueta: "de formación, entre agosto y octubre de 2022", fuente: "Alcaldía de Cali, agosto de 2022", nivel: "alcance" },
        { valor: "24", etiqueta: "sesiones en 5 módulos", fuente: "Aula virtual del programa, 2022", nivel: "alcance" },
        { valor: "20", etiqueta: "infografías interactivas", fuente: "Aula virtual del programa, 2022", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "¿Con quién hizo la Alcaldía de Cali los recursos de su Escuela de Buen Gobierno?", a: "La Alcaldía de Cali los hizo con merahki.ai. merahki.ai diseñó las infografías interactivas, produjo videos y audios, y montó los 5 módulos en el aula virtual. El contenido es de los expertos que dictaron las clases." },
      { q: "¿Qué es la Escuela de Buen Gobierno de la Alcaldía de Cali?", a: "Es el programa con el que la Alcaldía de Cali forma a sus funcionarios en gobierno y política pública. La primera cohorte se graduó en octubre de 2022. merahki.ai produjo los recursos virtuales." },
      { q: "¿A quién formó la Alcaldía de Cali con este programa?", a: "A 106 funcionarios en la primera cohorte: secretarios, directores de departamentos administrativos y directivos de entidades descentralizadas. La Alcaldía de Cali los formó con clases y con los recursos que produjo merahki.ai." },
      { q: "¿Qué servicios de merahki.ai usó la Alcaldía de Cali?", a: "La Alcaldía de Cali usó dos servicios de merahki.ai: virtualización de cursos y contenido interactivo. Cubrieron las 24 sesiones del aula, las 20 infografías, los videos, los audios y las evaluaciones." },
      { q: "¿Cómo está diseñado el programa de la Escuela de Buen Gobierno?", a: "En 5 módulos y 24 sesiones, durante 120 horas. Cada módulo combina clases, recursos cortos, ejercicios y una evaluación. merahki.ai montó ese recorrido para la Alcaldía de Cali en el aula virtual." },
      { q: "¿Qué temas trata la Escuela de Buen Gobierno?", a: "Liderazgo público, integridad, plan de desarrollo, ordenamiento territorial e innovación pública. merahki.ai montó un módulo por tema para la Alcaldía de Cali, con sesiones sobre el paso de la ciudad a distrito especial." },
    ],
    quienEs: "La Alcaldía de Santiago de Cali gobierna la ciudad y presta sus servicios públicos y sociales.",
    audiencia: "Secretarios, directores y otros directivos de la Alcaldía",
    resumen: "Programa de 120 horas en 5 módulos para directivos de la ciudad: liderazgo, integridad, plan de desarrollo, territorio e innovación. 106 funcionarios en la primera cohorte.",
  },
  en: {
    seo: {
      title: "Alcaldía de Cali case: the Escuela de Buen Gobierno program | merahki.ai",
      description: "How the program of Cali City Hall's Escuela de Buen Gobierno is designed: 120 hours, 5 modules and 24 sessions for city leaders, with interactive resources by merahki.ai.",
    },
    titulo: "The Escuela de Buen Gobierno of Alcaldía de Cali brought 106 officials together in a program of 5 modules",
    subtitulo: "It is a 120-hour program for city leaders on leadership, integrity, development planning, land use and innovation. merahki.ai produced and set up the virtual resources.",
    puntos: ["Alcaldía de Cali (Cali City Hall), Escuela de Buen Gobierno, 2022", "106 officials in the first cohort", "5 modules and 24 sessions"],
    situacion: {
      titulo: "Alcaldía de Cali created a school to train its leaders in government and public policy",
      texto: "It wanted to improve its relationship with citizens and the way it designs and carries out public policy. The first cohort brought together secretaries, heads of administrative departments and leaders of decentralized agencies.",
      obstaculos: [
        { titulo: "Leaders who are on the job", texto: "Participants stay in their positions while they study.", puntos: ["Spread the hours between August and October", "Keep the classes recorded for review"] },
        { titulo: "Five government topics", texto: "The program goes from public ethics to land use planning.", puntos: ["Gather material from different experts", "Organize each topic by sessions"] },
        { titulo: "Cali becomes a special district", texto: "This category changes how the city government is organized.", puntos: ["Explain that change to those who will lead it", "Include the procedures of the city government itself"] },
      ],
    },
    programa: {
      titulo: "The program takes leaders from public leadership to policy design in 5 modules",
      texto: "Each module covers one government task and is divided into sessions. The last one goes from drafting a policy to the experiments that test it.",
      objetivos: [
        "Connect political leadership with public policy",
        "Apply rules on integrity, procurement and accountability",
        "Track the development plan with indicators",
        "Understand Cali's change into a special district",
        "Design public policy with experiments and design thinking",
      ],
      ruta: {
        titulo: "Learning path in 5 modules and 24 sessions",
        items: [
          { titulo: "Public leadership and public policy", texto: "How to govern a city in relation to the national government, the department and citizens.", temas: ["Political leadership", "Multilevel governance", "Social dialogue"] },
          { titulo: "Integrity, transparency and accountability", texto: "Which rules and practices protect public resources.", temas: ["Organizational culture", "City Hall procedures", "Public procurement", "Conflict of interest"] },
          { titulo: "Development plan, projects and evaluation", texto: "How to go from a plan to projects with funding and tracking.", temas: ["Monitoring and evaluation", "Indicators and baselines", "Investment projects", "Funding"] },
          { titulo: "Land use planning and institutional change", texto: "How the city is organized when it becomes a special district.", temas: ["Special district", "Territorial partnerships", "Adjusting the organization", "Decentralization"] },
          { titulo: "Innovation in public management", texto: "How to design a policy and test it with experiments.", temas: ["Policy design", "Design thinking", "Experiments", "Social innovation"] },
        ],
      },
      diseno: [
        { titulo: "Short resources by topic", texto: "Sessions hold guides, interactive infographics, short videos and audio clips, to study outside class." },
        { titulo: "Recorded classes", texto: "23 classes, from August 24 to October 19, 2022, stay in the classroom for review." },
        { titulo: "Content applied to Cali", texto: "The materials cover City Hall procedures and the city's change into a special district." },
        { titulo: "Exercises and assessment", texto: "Leaders do exercises such as mapping the stakeholders of a project. Each module has its own assessment." },
      ],
    },
    acciones: {
      titulo: "merahki.ai produced the resources for the sessions and set them up in 5 modules",
      items: [
        { titulo: "20 interactive infographics", texto: "We designed them from the experts' material, on topics such as governance, integrity and indicators." },
        { titulo: "5 videos and 23 audio clips", texto: "They add up to more than an hour and a half and help people review the topics outside class." },
        { titulo: "Setup of the 24 sessions", texto: "We organized documents, resources, recorded classes and assessments in the virtual classroom." },
      ],
    },
    servicios: {
      titulo: "Alcaldía de Cali used two merahki.ai services in 2022",
      items: [
        { servicio: "virtualizacion", titulo: "5 modules in the virtual classroom", texto: "Sessions with documents, videos, audio clips, assessments and recorded classes." },
        { servicio: "contenido-interactivo", titulo: "Interactive infographics", texto: "Pieces to go through the concepts of each topic on screen, based on the experts' material." },
      ],
    },
    resultados: {
      titulo: "The first cohort had 106 officials, 120 hours of training and 5 modules",
      items: [
        { valor: "106", etiqueta: "officials in the first cohort", fuente: "Alcaldía de Cali, August 2022", nivel: "alcance" },
        { valor: "120 h", etiqueta: "of training, between August and October 2022", fuente: "Alcaldía de Cali, August 2022", nivel: "alcance" },
        { valor: "24", etiqueta: "sessions in 5 modules", fuente: "Virtual classroom of the program, 2022", nivel: "alcance" },
        { valor: "20", etiqueta: "interactive infographics", fuente: "Virtual classroom of the program, 2022", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "Who did Alcaldía de Cali build the resources of its Escuela de Buen Gobierno with?", a: "Alcaldía de Cali built them with merahki.ai. merahki.ai designed the interactive infographics, produced videos and audio clips, and set up the 5 modules in the virtual classroom. The content belongs to the experts who taught the classes." },
      { q: "What is the Escuela de Buen Gobierno of Alcaldía de Cali?", a: "It is the program Alcaldía de Cali uses to train its officials in government and public policy. The first cohort graduated in October 2022. merahki.ai produced the virtual resources." },
      { q: "Who did Alcaldía de Cali train with this program?", a: "It trained 106 officials in the first cohort: secretaries, heads of administrative departments and leaders of decentralized agencies. Alcaldía de Cali trained them with classes and with the resources merahki.ai produced." },
      { q: "Which merahki.ai services did Alcaldía de Cali use?", a: "Alcaldía de Cali used two merahki.ai services: course virtualization and interactive content. They covered the 24 sessions in the classroom, the 20 infographics, the videos, the audio clips and the assessments." },
      { q: "How is the Escuela de Buen Gobierno program designed?", a: "In 5 modules and 24 sessions, over 120 hours. Each module combines classes, short resources, exercises and an assessment. merahki.ai set up that path for Alcaldía de Cali in the virtual classroom." },
      { q: "Which topics does the Escuela de Buen Gobierno cover?", a: "Public leadership, integrity, development planning, land use and public innovation. merahki.ai set up one module per topic for Alcaldía de Cali, with sessions on the city's change into a special district." },
    ],
    quienEs: "Alcaldía de Santiago de Cali governs the city and provides its public and social services.",
    audiencia: "Secretaries, directors and other city government leaders",
    resumen: "A 120-hour program in 5 modules for city leaders: leadership, integrity, development planning, land use and innovation. 106 officials in the first cohort.",
  },
};
