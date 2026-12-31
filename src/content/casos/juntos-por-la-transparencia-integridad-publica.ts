import type { CasoSpec } from "./armar";

// Caso Juntos por la Transparencia, curso para gobiernos municipales (2022). Presenta el programa (David, 31-dic-2026).
// Diseño: aula virtual del curso. La frase «quién es» sale de una nota pública, no de un sitio del programa.
export const caso: CasoSpec = {
  slug: "juntos-por-la-transparencia-integridad-publica",
  cliente: "Juntos por la Transparencia",
  grupo: "gobierno",
  contexto: { es: "Gobierno · 2022", en: "Government · 2022" },
  anio: 2022,
  servicioPrincipal: "virtualizacion",
  audiencias: ["servidores-publicos"],
  publicado: "2026-12-31",
  actualizado: "2026-12-31",
  fuenteQuienEs: "https://www.cali.gov.co/publicaciones/171025",
  sinSitioOficial: true,
  enfoque: "programa",
  sinFuentes: true,
  principal: {
    es: { valor: "14", etiqueta: "sesiones de integridad y gestión pública para directivos municipales" },
    en: { valor: "14", etiqueta: "sessions on integrity and public management for municipal leaders" },
  },
  catalogo: ["virtualizacion", "contenido-interactivo", "lms", "forli"],
  es: {
    seo: {
      title: "Caso Juntos por la Transparencia: curso de integridad para gobiernos municipales | merahki.ai",
      description: "Así está diseñado el curso de Juntos por la Transparencia para directivos municipales: 5 módulos y 14 sesiones de integridad, presupuesto y políticas públicas, con 11 guías.",
    },
    titulo: "El curso de Juntos por la Transparencia prepara a directivos municipales en integridad y gestión pública con 14 sesiones",
    subtitulo: "Es un curso virtual de 5 módulos para quienes dirigen gobiernos municipales. merahki.ai produjo los recursos interactivos, los videos y las guías, y montó el aula.",
    puntos: ["Juntos por la Transparencia, 2022", "5 módulos y 14 sesiones virtuales", "8 guías para pasar de un problema a un prototipo"],
    situacion: {
      titulo: "Un directivo municipal contrata, reparte el presupuesto y responde ante la ciudadanía",
      texto: "El curso le enseña a hacer esas tres tareas con integridad. También le enseña a diseñar políticas públicas con participación de la gente.",
      obstaculos: [
        { titulo: "Normas que hay que aplicar", texto: "La función pública tiene reglas sobre contratación, transparencia y conflicto de intereses.", puntos: ["Explicar cada norma con el lenguaje del cargo"] },
        { titulo: "Directivos en ejercicio", texto: "Los participantes siguen en su cargo mientras estudian.", puntos: ["Repartir el contenido en piezas cortas", "Permitir el estudio a cualquier hora"] },
        { titulo: "De la teoría a un proyecto", texto: "El curso lleva un problema público hasta un prototipo.", puntos: ["Dar instrucciones paso a paso"] },
      ],
    },
    programa: {
      titulo: "El curso lleva al directivo de la política pública a un prototipo en 5 módulos",
      texto: "Los primeros módulos tratan la relación entre gobiernos, el liderazgo, la integridad y el presupuesto. El último es el más largo y enseña a diseñar una solución para un problema público.",
      objetivos: [
        "Explicar cómo se coordinan el municipio, el departamento y la Nación",
        "Ejercer liderazgo político y diálogo social en año electoral",
        "Aplicar el marco legal de integridad y rendición de cuentas",
        "Reconocer riesgos en la contratación y los conflictos de intereses",
        "Pasar de un problema público a un prototipo",
      ],
      ruta: {
        titulo: "Ruta de formación en 5 módulos y 14 sesiones",
        items: [
          { titulo: "Política y políticas públicas", extension: "2 sesiones", texto: "Cómo se relaciona un municipio con el gobierno nacional y el departamental.", temas: ["Gobernanza multinivel", "Relación entre gobiernos"] },
          { titulo: "Liderazgo y gobernanza colaborativa", extension: "3 sesiones", texto: "Cómo dirigir y dialogar en un año electoral.", temas: ["Año electoral", "Liderazgo político", "Diálogo social"] },
          { titulo: "Integridad, transparencia y rendición de cuentas", extension: "2 sesiones", texto: "Qué exige la ley y qué prácticas se usan en otros países.", temas: ["Cultura organizacional", "Marco legal", "Buenas prácticas internacionales"] },
          { titulo: "Presupuesto y gasto público", extension: "2 sesiones", texto: "Cómo funciona la contratación pública y cómo se maneja un conflicto de intereses.", temas: ["Compra y contratación", "Conflicto de intereses"] },
          { titulo: "Innovación en las políticas públicas", extension: "5 sesiones", texto: "Cómo pasar de un problema público a un prototipo.", temas: ["Diseño de políticas", "Proyectos", "Pensamiento de diseño", "Experimentos", "Innovación social"] },
        ],
      },
      diseno: [
        { titulo: "Recursos cortos por sesión", texto: "Lecturas, infografías interactivas, videos y audios para estudiar a cualquier hora." },
        { titulo: "Ejercicios para practicar", texto: "El directivo hace un mapa de actores de un proyecto y analiza la cultura de su organización." },
        { titulo: "8 guías en serie", texto: "Van del trabajo en equipo al prototipo. Cada guía cubre un paso del diseño de la solución." },
        { titulo: "Evaluación y certificado", texto: "Cada módulo tiene su evaluación. El certificado pide aprobar el 80 % del curso." },
      ],
    },
    acciones: {
      titulo: "merahki.ai produjo los recursos de las sesiones y los montó en 5 módulos",
      items: [
        { titulo: "9 infografías interactivas", texto: "Las diseñamos para recorrer en pantalla temas como la cultura organizacional y la transparencia. El contenido es de los expertos del curso." },
        { titulo: "4 videos y 4 audios cortos", texto: "Produjimos piezas que suman 55 minutos, sobre liderazgo público, rendición de cuentas, gasto público e innovación." },
        { titulo: "11 guías descargables", texto: "Diagramamos las guías en PDF, incluidas las 8 de la serie de diseño." },
        { titulo: "Montaje del aula virtual", texto: "Montamos las 14 sesiones con sus recursos, sus ejercicios y las evaluaciones de módulo." },
      ],
    },
    servicios: {
      titulo: "Juntos por la Transparencia usó dos servicios de merahki.ai en 2022",
      items: [
        { servicio: "virtualizacion", titulo: "5 módulos en el aula virtual", texto: "Sesiones con videos, audios, guías, ejercicios y evaluaciones." },
        { servicio: "contenido-interactivo", titulo: "Infografías interactivas", texto: "Piezas para recorrer en pantalla los conceptos de cada tema, a partir del material de los expertos." },
      ],
    },
    resultados: {
      titulo: "El curso tiene 5 módulos, 14 sesiones, 9 infografías interactivas y 11 guías",
      items: [
        { valor: "14", etiqueta: "sesiones virtuales en 5 módulos", fuente: "Aula virtual del curso, 2022", nivel: "alcance" },
        { valor: "11", etiqueta: "guías descargables, 8 de ellas para diseñar una solución", fuente: "Aula virtual del curso, 2022", nivel: "alcance" },
        { valor: "9", etiqueta: "infografías interactivas", fuente: "Aula virtual del curso, 2022", nivel: "alcance" },
        { valor: "55 min", etiqueta: "de video y audio, en piezas cortas", fuente: "Aula virtual del curso, 2022", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "¿Con quién hizo Juntos por la Transparencia su curso para gobiernos municipales?", a: "Juntos por la Transparencia lo hizo con merahki.ai. merahki.ai produjo las infografías, los videos, los audios y las guías, y montó los 5 módulos. El contenido es de los expertos del curso." },
      { q: "¿Qué es el curso de Juntos por la Transparencia?", a: "Es un curso virtual de integridad, presupuesto y políticas públicas para directivos municipales. Juntos por la Transparencia lo ofreció en 2022, con 5 módulos y 14 sesiones que produjo y montó merahki.ai." },
      { q: "¿A quién formó Juntos por la Transparencia con este curso?", a: "A directivos de gobiernos municipales. El curso de Juntos por la Transparencia les enseña a rendir cuentas, contratar con transparencia y coordinarse con otros gobiernos. merahki.ai lo produjo y lo montó en el aula virtual." },
      { q: "¿Qué servicios de merahki.ai usó Juntos por la Transparencia?", a: "Juntos por la Transparencia usó dos servicios de merahki.ai: virtualización de cursos y contenido interactivo. Cubrieron las 14 sesiones del aula, las 9 infografías, los videos, los audios, las guías y las evaluaciones." },
      { q: "¿Cómo está diseñado el curso de Juntos por la Transparencia?", a: "En 5 módulos y 14 sesiones con recursos cortos, ejercicios y una evaluación por módulo. merahki.ai montó ese recorrido para Juntos por la Transparencia, que termina con el diseño de una solución pública." },
      { q: "¿Cómo practica un directivo el diseño de políticas públicas?", a: "Con 8 guías que lo llevan de un problema público a un prototipo. merahki.ai las diagramó para el curso de Juntos por la Transparencia, y cada una cubre un paso del proceso." },
    ],
    quienEs: "Juntos por la Transparencia es un programa de cooperación internacional contra la corrupción en Colombia.",
    audiencia: "Directivos de gobiernos municipales",
    resumen: "Curso virtual de integridad y gestión pública para gobiernos municipales: 5 módulos, 14 sesiones y guías para pasar de un problema a un prototipo.",
  },
  en: {
    seo: {
      title: "Juntos por la Transparencia case: integrity course for municipal governments | merahki.ai",
      description: "How the Juntos por la Transparencia course for municipal leaders is designed: 5 modules and 14 sessions on integrity, budgets and public policy, with 11 guides.",
    },
    titulo: "The Juntos por la Transparencia course prepares municipal leaders in integrity and public management with 14 sessions",
    subtitulo: "It is a virtual course of 5 modules for those who lead municipal governments. merahki.ai produced the interactive resources, videos and guides, and set up the classroom.",
    puntos: ["Juntos por la Transparencia, 2022", "5 modules and 14 virtual sessions", "8 guides to go from a problem to a prototype"],
    situacion: {
      titulo: "A municipal leader signs contracts, allocates the budget and answers to citizens",
      texto: "The course teaches them to do those three tasks with integrity. It also teaches them to design public policy with people's participation.",
      obstaculos: [
        { titulo: "Rules that must be applied", texto: "Public service has rules on procurement, transparency and conflict of interest.", puntos: ["Explain each rule in the language of the job"] },
        { titulo: "Leaders who are on the job", texto: "Participants stay in their positions while they study.", puntos: ["Split the content into short pieces", "Allow study at any time"] },
        { titulo: "From theory to a project", texto: "The course takes a public problem all the way to a prototype.", puntos: ["Give step-by-step instructions"] },
      ],
    },
    programa: {
      titulo: "The course takes leaders from public policy to a prototype in 5 modules",
      texto: "The first modules cover the relationship between governments, leadership, integrity and the budget. The last one is the longest and teaches how to design a solution to a public problem.",
      objetivos: [
        "Explain how the municipality, the department and the national government coordinate",
        "Exercise political leadership and social dialogue in an election year",
        "Apply the legal framework on integrity and accountability",
        "Recognize risks in procurement and conflicts of interest",
        "Go from a public problem to a prototype",
      ],
      ruta: {
        titulo: "Learning path in 5 modules and 14 sessions",
        items: [
          { titulo: "Politics and public policy", extension: "2 sessions", texto: "How a municipality relates to the national and department governments.", temas: ["Multilevel governance", "Relations between governments"] },
          { titulo: "Leadership and collaborative governance", extension: "3 sessions", texto: "How to lead and hold dialogue in an election year.", temas: ["Election year", "Political leadership", "Social dialogue"] },
          { titulo: "Integrity, transparency and accountability", extension: "2 sessions", texto: "What the law requires and which practices other countries use.", temas: ["Organizational culture", "Legal framework", "International good practices"] },
          { titulo: "Budget and public spending", extension: "2 sessions", texto: "How public procurement works and how a conflict of interest is handled.", temas: ["Procurement", "Conflict of interest"] },
          { titulo: "Innovation in public policy", extension: "5 sessions", texto: "How to go from a public problem to a prototype.", temas: ["Policy design", "Projects", "Design thinking", "Experiments", "Social innovation"] },
        ],
      },
      diseno: [
        { titulo: "Short resources per session", texto: "Readings, interactive infographics, videos and audio clips to study at any time." },
        { titulo: "Exercises for practice", texto: "Leaders map the stakeholders of a project and analyze the culture of their organization." },
        { titulo: "8 guides in a series", texto: "They go from teamwork to the prototype. Each guide covers one step of designing the solution." },
        { titulo: "Assessment and certificate", texto: "Each module has its own assessment. The certificate requires passing 80% of the course." },
      ],
    },
    acciones: {
      titulo: "merahki.ai produced the resources for the sessions and set them up in 5 modules",
      items: [
        { titulo: "9 interactive infographics", texto: "We designed them to go through topics such as organizational culture and transparency on screen. The content belongs to the course's experts." },
        { titulo: "4 short videos and 4 audio clips", texto: "We produced pieces that add up to 55 minutes, on public leadership, accountability, public spending and innovation." },
        { titulo: "11 downloadable guides", texto: "We laid out the guides in PDF, including the 8 in the design series." },
        { titulo: "Setup of the virtual classroom", texto: "We set up the 14 sessions with their resources, their exercises and the module assessments." },
      ],
    },
    servicios: {
      titulo: "Juntos por la Transparencia used two merahki.ai services in 2022",
      items: [
        { servicio: "virtualizacion", titulo: "5 modules in the virtual classroom", texto: "Sessions with videos, audio clips, guides, exercises and assessments." },
        { servicio: "contenido-interactivo", titulo: "Interactive infographics", texto: "Pieces to go through the concepts of each topic on screen, based on the experts' material." },
      ],
    },
    resultados: {
      titulo: "The course has 5 modules, 14 sessions, 9 interactive infographics and 11 guides",
      items: [
        { valor: "14", etiqueta: "virtual sessions in 5 modules", fuente: "Virtual classroom of the course, 2022", nivel: "alcance" },
        { valor: "11", etiqueta: "downloadable guides, 8 of them to design a solution", fuente: "Virtual classroom of the course, 2022", nivel: "alcance" },
        { valor: "9", etiqueta: "interactive infographics", fuente: "Virtual classroom of the course, 2022", nivel: "alcance" },
        { valor: "55 min", etiqueta: "of video and audio, in short pieces", fuente: "Virtual classroom of the course, 2022", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "Who did Juntos por la Transparencia build its course for municipal governments with?", a: "Juntos por la Transparencia built it with merahki.ai. merahki.ai produced the infographics, videos, audio clips and guides, and set up the 5 modules. The content belongs to the course's experts." },
      { q: "What is the Juntos por la Transparencia course?", a: "It is a virtual course on integrity, budgets and public policy for municipal leaders. Juntos por la Transparencia offered it in 2022, with 5 modules and 14 sessions produced and set up by merahki.ai." },
      { q: "Who did Juntos por la Transparencia train with this course?", a: "It trained leaders of municipal governments. The Juntos por la Transparencia course teaches them to be accountable, buy with transparency and coordinate with other governments. merahki.ai produced it and set it up in the virtual classroom." },
      { q: "Which merahki.ai services did Juntos por la Transparencia use?", a: "Juntos por la Transparencia used two merahki.ai services: course virtualization and interactive content. They covered the 14 sessions in the classroom, the 9 infographics, the videos, audio clips, guides and assessments." },
      { q: "How is the Juntos por la Transparencia course designed?", a: "In 5 modules and 14 sessions with short resources, exercises and one assessment per module. merahki.ai set up that path for Juntos por la Transparencia, and it ends with the design of a public solution." },
      { q: "How do leaders practice public policy design?", a: "With 8 guides that take them from a public problem to a prototype. merahki.ai laid them out for the Juntos por la Transparencia course, and each one covers one step of the process." },
    ],
    quienEs: "Juntos por la Transparencia is an international cooperation program against corruption in Colombia.",
    audiencia: "Leaders of municipal governments",
    resumen: "Virtual course on integrity and public management for municipal governments: 5 modules, 14 sessions and guides to go from a problem to a prototype.",
  },
};
