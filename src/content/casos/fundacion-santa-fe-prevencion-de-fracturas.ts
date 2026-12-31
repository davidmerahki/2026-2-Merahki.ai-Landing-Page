import type { CasoSpec } from "./armar";

// Caso Fundación Santa Fe de Bogotá, programa de centros de prevención de fracturas (2021). Presenta el programa (David, 31-dic-2026).
// Diseño: aula virtual del programa. Horas por módulo: registro de proyectos de merahki.ai. Los videos son de la Fundación.
export const caso: CasoSpec = {
  slug: "fundacion-santa-fe-prevencion-de-fracturas",
  cliente: "Fundación Santa Fe de Bogotá",
  grupo: "salud",
  contexto: { es: "Salud · 2021", en: "Health · 2021" },
  anio: 2021,
  servicioPrincipal: "educacion-medica",
  audiencias: ["profesionales-salud"],
  publicado: "2026-12-31",
  actualizado: "2026-12-31",
  fuenteQuienEs: "https://fundacionsantafedebogota.org/nosotros/quienes-somos",
  enfoque: "programa",
  sinFuentes: true,
  principal: {
    es: { valor: "100", etiqueta: "horas para aprender a crear un centro de prevención de fracturas" },
    en: { valor: "100", etiqueta: "hours to learn how to create a fracture prevention center" },
  },
  catalogo: ["virtualizacion", "lms", "tiziano", "forli"],
  es: {
    seo: {
      title: "Caso Fundación Santa Fe de Bogotá: programa de prevención de fracturas | merahki.ai",
      description: "Así está diseñado el programa de la Fundación Santa Fe de Bogotá para crear centros de prevención de fracturas: 100 horas, 7 módulos, casos clínicos y clase en vivo semanal.",
    },
    titulo: "El programa de fracturas de la Fundación Santa Fe de Bogotá enseña en 100 horas a crear centros de prevención",
    subtitulo: "Es un programa virtual para profesionales de la salud que atienden a pacientes con osteoporosis. merahki.ai montó los 7 módulos en el aula virtual.",
    puntos: ["Fundación Santa Fe de Bogotá, 2021", "100 horas en 7 módulos", "45 videos y una clase en vivo por semana"],
    situacion: {
      titulo: "Un paciente con osteoporosis que ya se fracturó necesita tratamiento para no fracturarse otra vez",
      texto: "Una fractura por fragilidad ocurre con un golpe leve en un hueso débil. Un centro de prevención identifica a ese paciente, lo trata y le hace seguimiento.",
      obstaculos: [
        { titulo: "Un tema que reúne varias áreas", texto: "El programa va de la densitometría a la cirugía de cadera y la atención del adulto mayor.", puntos: ["Ordenar las áreas en un solo recorrido"] },
        { titulo: "Participantes con turnos clínicos", texto: "El estudio debía caber junto al trabajo en el hospital.", puntos: ["Pedir unas 4 horas de estudio por semana", "Poner la clase en vivo de 7 a 9 de la noche"] },
        { titulo: "Un servicio por crear", texto: "Un centro necesita más que conocimiento clínico.", puntos: ["Enseñar a encontrar y registrar a los pacientes", "Definir indicadores para saber si funciona"] },
      ],
    },
    programa: {
      titulo: "El programa va del diagnóstico de la osteoporosis al montaje de un centro de prevención",
      texto: "Los primeros módulos explican el problema y cómo prevenir la primera fractura. Los siguientes tratan la cirugía, la prevención de una segunda fractura y la organización del centro.",
      objetivos: [
        "Reconocer el impacto económico y social de las fracturas",
        "Diagnosticar y manejar la osteoporosis",
        "Atender al paciente antes, durante y después de la cirugía de cadera",
        "Definir el tratamiento según el riesgo de fractura",
        "Diseñar un centro de prevención con sus indicadores",
        "Integrar el centro con la atención del adulto mayor",
      ],
      ruta: {
        titulo: "Ruta de formación en 7 módulos",
        items: [
          { titulo: "Economía e impacto de las fracturas", extension: "15 horas", texto: "Qué le cuestan las fracturas al paciente y al sistema de salud." },
          { titulo: "Generalidades de la osteoporosis", extension: "14 horas", texto: "Cómo se diagnostica y qué dice una densitometría." },
          { titulo: "Prevención primaria", extension: "14 horas", texto: "Cómo evitar la primera fractura.", temas: ["Dieta y ejercicio", "Calcio y vitamina D", "Medicamentos", "Pérdida de músculo"] },
          { titulo: "Cirugía de cadera", extension: "15 horas", texto: "Cómo atender al paciente antes, durante y después de la operación." },
          { titulo: "Prevención secundaria", extension: "14 horas", texto: "Cómo evitar una segunda fractura.", temas: ["Riesgo alto y muy alto", "Tratamiento en secuencia", "Prevención de caídas"] },
          { titulo: "Programas de prevención secundaria", extension: "14 horas", texto: "Cómo se organiza y se mide un centro.", temas: ["Captura de pacientes", "Indicadores", "Experiencia en Colombia", "Educación al paciente"] },
          { titulo: "Atención del adulto mayor con fractura", extension: "14 horas", texto: "Cómo trabajan juntos ortopedia y geriatría, con la experiencia de la Fundación." },
        ],
      },
      diseno: [
        { titulo: "Conferencias cortas", texto: "45 videos de especialistas, uno por tema, con lecturas de apoyo para estudiar a cualquier hora." },
        { titulo: "Clase en vivo semanal", texto: "Sesiones de 7 a 9 de la noche desde el 1 de julio de 2021. Quedan grabadas para repasar." },
        { titulo: "Práctica sin nota", texto: "7 talleres y casos clínicos para practicar antes de la evaluación." },
        { titulo: "Evaluación por módulo", texto: "El certificado pide aprobar con 80 % o más la evaluación de cada módulo." },
      ],
    },
    acciones: {
      titulo: "merahki.ai montó los 7 módulos del programa en el aula virtual",
      items: [
        { titulo: "45 videos de los especialistas", texto: "Montamos 45 videos que suman 13,7 horas. Los videos son de la Fundación y de los especialistas que dictan las conferencias." },
        { titulo: "14 cuestionarios", texto: "Montamos 7 evaluaciones, una por módulo, y 7 talleres y casos clínicos." },
        { titulo: "Clases en vivo grabadas", texto: "Publicamos 8 grabaciones para quienes no pudieron asistir." },
      ],
    },
    servicios: {
      titulo: "La Fundación Santa Fe de Bogotá usó dos servicios de merahki.ai en este programa",
      items: [
        { servicio: "educacion-medica", titulo: "Programa de 100 horas para personal clínico", texto: "7 módulos con evaluación, casos clínicos y clase en vivo semanal." },
        { servicio: "virtualizacion", titulo: "45 videos montados en el aula virtual", texto: "Conferencias con sus lecturas, evaluaciones, casos clínicos y clases grabadas." },
      ],
    },
    resultados: {
      titulo: "El programa tiene 100 horas, 7 módulos, 45 videos y 14 cuestionarios",
      items: [
        { valor: "100 h", etiqueta: "de formación para profesionales de la salud", fuente: "Registro de proyectos de merahki.ai, 2021", nivel: "alcance" },
        { valor: "7", etiqueta: "módulos, del diagnóstico al montaje del centro", fuente: "Aula virtual del programa, 2021", nivel: "alcance" },
        { valor: "45", etiqueta: "videos de especialistas, que suman 13,7 horas", fuente: "Aula virtual del programa, 2021", nivel: "alcance" },
        { valor: "14", etiqueta: "cuestionarios, entre evaluaciones y casos clínicos", fuente: "Aula virtual del programa, 2021", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "¿Con quién hizo la Fundación Santa Fe de Bogotá el programa de prevención de fracturas?", a: "La Fundación Santa Fe de Bogotá lo hizo con merahki.ai. merahki.ai montó los 7 módulos en el aula virtual, con 45 videos y 14 cuestionarios. Los videos y el contenido son de la Fundación y sus especialistas." },
      { q: "¿Qué es un centro de prevención de fracturas?", a: "Es un servicio que identifica, trata y sigue al paciente que ya tuvo una fractura por fragilidad. El programa de la Fundación Santa Fe de Bogotá, montado por merahki.ai, enseña a crearlo y a medirlo." },
      { q: "¿A quién formó la Fundación Santa Fe de Bogotá con este programa?", a: "A profesionales de la salud que atienden a pacientes con osteoporosis y fracturas. El programa de la Fundación Santa Fe de Bogotá les enseña a organizar un centro de prevención. merahki.ai montó el aula virtual." },
      { q: "¿Qué servicios de merahki.ai usó la Fundación Santa Fe de Bogotá?", a: "La Fundación Santa Fe de Bogotá usó dos servicios de merahki.ai: educación médica continua y virtualización de cursos. Cubrieron el montaje de los 7 módulos, con sus videos, lecturas, evaluaciones, casos clínicos y clases grabadas." },
      { q: "¿Cómo está diseñado el programa de prevención de fracturas?", a: "En 7 módulos de 14 o 15 horas, con conferencias, lecturas, casos y una evaluación. La Fundación Santa Fe de Bogotá suma una clase en vivo por semana. merahki.ai montó el recorrido en el aula virtual." },
      { q: "¿Cómo se obtiene el certificado del programa?", a: "Con 80 % o más en la evaluación de cada uno de los 7 módulos. Para practicar antes, merahki.ai montó 7 talleres y casos clínicos sin nota en el aula de la Fundación Santa Fe de Bogotá." },
    ],
    quienEs: "La Fundación Santa Fe de Bogotá es una entidad privada sin ánimo de lucro del sector salud.",
    audiencia: "Profesionales de la salud que atienden a pacientes con osteoporosis y fracturas",
    resumen: "Programa virtual de 100 horas para crear centros de prevención de fracturas: 7 módulos, 45 videos de especialistas, casos clínicos y clase en vivo semanal.",
  },
  en: {
    seo: {
      title: "Fundación Santa Fe de Bogotá case: fracture prevention program | merahki.ai",
      description: "How the program of Fundación Santa Fe de Bogotá to create fracture prevention centers is designed: 100 hours, 7 modules, clinical cases and a weekly live class.",
    },
    titulo: "The fracture program of Fundación Santa Fe de Bogotá teaches how to create prevention centers in 100 hours",
    subtitulo: "It is a virtual program for health professionals who care for patients with osteoporosis. merahki.ai set up the 7 modules in the virtual classroom.",
    puntos: ["Fundación Santa Fe de Bogotá, 2021", "100 hours in 7 modules", "45 videos and one live class per week"],
    situacion: {
      titulo: "A patient with osteoporosis who already had a fracture needs treatment to avoid another one",
      texto: "A fragility fracture happens after a minor impact on a weak bone. A prevention center identifies that patient, treats them and follows up.",
      obstaculos: [
        { titulo: "A topic that spans several fields", texto: "The program goes from bone density tests to hip surgery and care for older adults.", puntos: ["Organize the fields in a single path"] },
        { titulo: "Participants with clinical shifts", texto: "The studying had to fit alongside their work at the hospital.", puntos: ["Ask for about 4 hours of study per week", "Hold the live class from 7 to 9 p.m."] },
        { titulo: "A service to be created", texto: "A center needs more than clinical knowledge.", puntos: ["Teach how to find and register patients", "Define indicators to know if it works"] },
      ],
    },
    programa: {
      titulo: "The program goes from diagnosing osteoporosis to setting up a prevention center",
      texto: "The first modules explain the problem and how to prevent the first fracture. The next ones cover surgery, preventing a second fracture and organizing the center.",
      objetivos: [
        "Recognize the economic and social impact of fractures",
        "Diagnose and manage osteoporosis",
        "Care for the patient before, during and after hip surgery",
        "Define treatment according to fracture risk",
        "Design a prevention center with its indicators",
        "Integrate the center with care for older adults",
      ],
      ruta: {
        titulo: "Learning path in 7 modules",
        items: [
          { titulo: "Economics and impact of fractures", extension: "15 hours", texto: "What fractures cost the patient and the health system." },
          { titulo: "Osteoporosis basics", extension: "14 hours", texto: "How it is diagnosed and what a bone density test says." },
          { titulo: "Primary prevention", extension: "14 hours", texto: "How to avoid the first fracture.", temas: ["Diet and exercise", "Calcium and vitamin D", "Medication", "Muscle loss"] },
          { titulo: "Hip surgery", extension: "15 hours", texto: "How to care for the patient before, during and after the operation." },
          { titulo: "Secondary prevention", extension: "14 hours", texto: "How to avoid a second fracture.", temas: ["High and very high risk", "Sequential treatment", "Fall prevention"] },
          { titulo: "Secondary prevention programs", extension: "14 hours", texto: "How a center is organized and measured.", temas: ["Finding patients", "Indicators", "Experience in Colombia", "Patient education"] },
          { titulo: "Care for older adults with a fracture", extension: "14 hours", texto: "How orthopedics and geriatrics work together, with the Foundation's own experience." },
        ],
      },
      diseno: [
        { titulo: "Short lectures", texto: "45 videos by specialists, one per topic, with supporting readings to study at any time." },
        { titulo: "Weekly live class", texto: "Sessions from 7 to 9 p.m. starting July 1, 2021. They are recorded for review." },
        { titulo: "Ungraded practice", texto: "7 workshops and clinical cases to practice before the assessment." },
        { titulo: "Assessment per module", texto: "The certificate requires scoring 80% or more on the assessment of each module." },
      ],
    },
    acciones: {
      titulo: "merahki.ai set up the program's 7 modules in the virtual classroom",
      items: [
        { titulo: "45 videos by the specialists", texto: "We set up 45 videos that add up to 13.7 hours. The videos belong to the Foundation and the specialists who give the lectures." },
        { titulo: "14 quizzes", texto: "We set up 7 assessments, one per module, and 7 workshops and clinical cases." },
        { titulo: "Recorded live classes", texto: "We published 8 recordings for those who could not attend." },
      ],
    },
    servicios: {
      titulo: "Fundación Santa Fe de Bogotá used two merahki.ai services in this program",
      items: [
        { servicio: "educacion-medica", titulo: "100-hour program for clinical staff", texto: "7 modules with assessments, clinical cases and a weekly live class." },
        { servicio: "virtualizacion", titulo: "45 videos set up in the virtual classroom", texto: "Lectures with their readings, assessments, clinical cases and recorded classes." },
      ],
    },
    resultados: {
      titulo: "The program has 100 hours, 7 modules, 45 videos and 14 quizzes",
      items: [
        { valor: "100 h", etiqueta: "of training for health professionals", fuente: "merahki.ai project records, 2021", nivel: "alcance" },
        { valor: "7", etiqueta: "modules, from diagnosis to setting up the center", fuente: "Virtual classroom of the program, 2021", nivel: "alcance" },
        { valor: "45", etiqueta: "videos by specialists, which add up to 13.7 hours", fuente: "Virtual classroom of the program, 2021", nivel: "alcance" },
        { valor: "14", etiqueta: "quizzes, including assessments and clinical cases", fuente: "Virtual classroom of the program, 2021", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "Who did Fundación Santa Fe de Bogotá build the fracture prevention program with?", a: "Fundación Santa Fe de Bogotá built it with merahki.ai. merahki.ai set up the 7 modules in the virtual classroom, with 45 videos and 14 quizzes. The videos and content belong to the Foundation and its specialists." },
      { q: "What is a fracture prevention center?", a: "It is a service that identifies, treats and follows up with patients who already had a fragility fracture. The program of Fundación Santa Fe de Bogotá, set up by merahki.ai, teaches how to create it and measure it." },
      { q: "Who did Fundación Santa Fe de Bogotá train with this program?", a: "It trained health professionals who care for patients with osteoporosis and fractures. The program of Fundación Santa Fe de Bogotá teaches them to organize a prevention center. merahki.ai set up the virtual classroom." },
      { q: "Which merahki.ai services did Fundación Santa Fe de Bogotá use?", a: "Fundación Santa Fe de Bogotá used two merahki.ai services: continuing medical education and course virtualization. They covered the setup of the 7 modules, with their videos, readings, assessments, clinical cases and recorded classes." },
      { q: "How is the fracture prevention program designed?", a: "In 7 modules of 14 or 15 hours, with lectures, readings, cases and an assessment. Fundación Santa Fe de Bogotá adds one live class per week. merahki.ai set up the path in the virtual classroom." },
      { q: "How do people earn the program certificate?", a: "With 80% or more on the assessment of each of the 7 modules. To practice first, merahki.ai set up 7 ungraded workshops and clinical cases in the classroom of Fundación Santa Fe de Bogotá." },
    ],
    quienEs: "Fundación Santa Fe de Bogotá is a private nonprofit organization in the health sector.",
    audiencia: "Health professionals who care for patients with osteoporosis and fractures",
    resumen: "A 100-hour virtual program to create fracture prevention centers: 7 modules, 45 videos by specialists, clinical cases and a weekly live class.",
  },
};
