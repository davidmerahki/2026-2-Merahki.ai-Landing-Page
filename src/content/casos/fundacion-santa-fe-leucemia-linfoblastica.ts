import type { CasoSpec } from "./armar";

// Caso Fundación Santa Fe de Bogotá, curso de leucemia linfoblástica aguda (2021). Presenta el programa (David, 31-dic-2026).
// Diseño: aula virtual del curso. Los videos son de la Fundación.
export const caso: CasoSpec = {
  slug: "fundacion-santa-fe-leucemia-linfoblastica",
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
    es: { valor: "8", etiqueta: "módulos de leucemia para medicina, enfermería y química farmacéutica" },
    en: { valor: "8", etiqueta: "leukemia modules for doctors, nurses and pharmacists" },
  },
  catalogo: ["virtualizacion", "lms", "tiziano", "forli"],
  es: {
    seo: {
      title: "Caso Fundación Santa Fe de Bogotá: curso de leucemia linfoblástica aguda | merahki.ai",
      description: "Así está diseñado el curso de leucemia linfoblástica aguda de la Fundación Santa Fe de Bogotá: 8 módulos para medicina, enfermería y química farmacéutica, con 9 encuentros en vivo.",
    },
    titulo: "El curso de leucemia de la Fundación Santa Fe de Bogotá prepara al equipo de salud en 8 módulos",
    subtitulo: "Es un curso virtual sobre leucemia linfoblástica aguda para medicina, enfermería y química farmacéutica. merahki.ai montó el aula con la misma ruta de estudio en cada módulo.",
    puntos: ["Fundación Santa Fe de Bogotá, 2021", "8 módulos, con temas propios por profesión", "24 videos y 9 encuentros en vivo"],
    situacion: {
      titulo: "Al paciente con leucemia lo atienden médicos, enfermeras y químicos farmacéuticos, y todos deben entender la enfermedad",
      texto: "Cada profesión hace una parte del tratamiento. El curso les explica cómo se diagnostica la leucemia, cómo se mide la respuesta del paciente y cómo se manejan los medicamentos.",
      obstaculos: [
        { titulo: "Tres profesiones en un curso", texto: "Cada una hace tareas distintas con el mismo paciente.", puntos: ["Enseñar una base común", "Darle a cada profesión sus propios temas"] },
        { titulo: "Niños y adultos se tratan distinto", texto: "La enfermedad cambia según la edad.", puntos: ["Separar la leucemia pediátrica de la de adultos"] },
        { titulo: "Participantes con poco tiempo fijo", texto: "Los horarios clínicos no dejan asistir a todas las sesiones.", puntos: ["Pedir 3 de los 9 encuentros en vivo", "Dejar la grabación para quien no asiste"] },
      ],
    },
    programa: {
      titulo: "El curso va del diagnóstico de la leucemia al cuidado y los medicamentos del paciente",
      texto: "Los primeros 6 módulos forman la base clínica y de laboratorio. Los últimos 2 tratan el trabajo de enfermería y de química farmacéutica.",
      objetivos: [
        "Reconocer cómo se presenta la leucemia en niños y en adultos",
        "Interpretar las pruebas de diagnóstico y sus marcadores",
        "Explicar qué es la enfermedad mínima residual y cómo se mide",
        "Escoger el tratamiento según el tipo de leucemia",
        "Dar los cuidados de enfermería que necesita el paciente",
        "Preparar y administrar los medicamentos de forma segura",
      ],
      ruta: {
        titulo: "Ruta de formación en 8 módulos",
        items: [
          { titulo: "Epidemiología", texto: "A quién afecta la enfermedad y con qué frecuencia." },
          { titulo: "Leucemia pediátrica", texto: "Cómo se presenta y se trata en los niños." },
          { titulo: "Fisiopatología y diagnóstico", texto: "Cómo se origina la enfermedad y qué pruebas la confirman." },
          { titulo: "Leucemia en adultos", texto: "Cómo cambia el tratamiento en esta población." },
          { titulo: "Enfermedad mínima residual en el laboratorio", texto: "Cómo se detectan las células que quedan después del tratamiento." },
          { titulo: "Enfermedad mínima residual en la clínica", texto: "Qué decisiones se toman con ese resultado." },
          { titulo: "Enfermería", texto: "Cuidado del paciente en dos partes, con casos clínicos." },
          { titulo: "Química farmacéutica", texto: "Tratamiento y administración de los medicamentos, en dos partes." },
        ],
      },
      diseno: [
        { titulo: "Examen diagnóstico", texto: "Cada módulo abre con un examen sin nota, para que la persona vea qué le falta aprender." },
        { titulo: "Conferencias y lecturas", texto: "Se abren al terminar el examen diagnóstico. Son 24 videos de especialistas, con lecturas y casos." },
        { titulo: "Tablero de discusión", texto: "Un espacio por módulo para preguntar y comentar los temas con los demás." },
        { titulo: "Evaluación y certificado", texto: "El certificado pide 80 % en cada examen final y asistir a 3 de los 9 encuentros en vivo." },
      ],
    },
    acciones: {
      titulo: "merahki.ai montó el curso con la misma ruta de estudio en cada módulo",
      items: [
        { titulo: "24 videos de especialistas", texto: "Montamos 24 videos que suman 8,4 horas. Los videos son de la Fundación y de los especialistas que dictan las conferencias." },
        { titulo: "19 cuestionarios y 8 tableros", texto: "Montamos los exámenes diagnósticos, los finales y los casos, con un tablero de discusión por módulo." },
        { titulo: "Contenido que se abre por pasos", texto: "Configuramos cada módulo para que las conferencias se abran después del examen diagnóstico." },
      ],
    },
    servicios: {
      titulo: "La Fundación Santa Fe de Bogotá usó dos servicios de merahki.ai en este curso",
      items: [
        { servicio: "educacion-medica", titulo: "Curso para el equipo que trata la leucemia", texto: "8 módulos con examen diagnóstico, conferencias, discusión y examen final." },
        { servicio: "virtualizacion", titulo: "24 videos montados en el aula virtual", texto: "Conferencias con sus lecturas, 19 cuestionarios y 8 tableros de discusión." },
      ],
    },
    resultados: {
      titulo: "El curso tiene 8 módulos, 24 videos, 19 cuestionarios y 9 encuentros en vivo",
      items: [
        { valor: "8", etiqueta: "módulos, de la epidemiología a los medicamentos", fuente: "Aula virtual del curso, 2021", nivel: "alcance" },
        { valor: "24", etiqueta: "videos de especialistas, que suman 8,4 horas", fuente: "Aula virtual del curso, 2021", nivel: "alcance" },
        { valor: "19", etiqueta: "cuestionarios, entre exámenes diagnósticos, finales y casos", fuente: "Aula virtual del curso, 2021", nivel: "alcance" },
        { valor: "9", etiqueta: "encuentros en vivo programados", fuente: "Aula virtual del curso, 2021", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "¿Con quién hizo la Fundación Santa Fe de Bogotá el curso de leucemia?", a: "La Fundación Santa Fe de Bogotá lo hizo con merahki.ai. merahki.ai montó los 8 módulos con sus videos, lecturas, cuestionarios y tableros. Los videos y el contenido son de la Fundación y de los especialistas del curso." },
      { q: "¿Qué es el curso de leucemia linfoblástica aguda?", a: "Es un curso virtual de 8 módulos sobre el diagnóstico y el tratamiento de esta leucemia en niños y adultos. La Fundación Santa Fe de Bogotá lo hizo en 2021, y merahki.ai montó el aula virtual." },
      { q: "¿A quién formó la Fundación Santa Fe de Bogotá con este curso?", a: "A médicos, enfermeras y químicos farmacéuticos que atienden a pacientes con leucemia. En el curso de la Fundación Santa Fe de Bogotá, merahki.ai montó una base común y módulos propios para enfermería y química farmacéutica." },
      { q: "¿Qué servicios de merahki.ai usó la Fundación Santa Fe de Bogotá?", a: "La Fundación Santa Fe de Bogotá usó dos servicios de merahki.ai: educación médica continua y virtualización de cursos. Cubrieron el montaje de los 8 módulos, con sus 24 videos, 19 cuestionarios y 8 tableros de discusión." },
      { q: "¿Cómo está diseñado el curso de leucemia?", a: "Con la misma ruta en cada módulo: examen diagnóstico, conferencias, lecturas, discusión y examen final. La Fundación Santa Fe de Bogotá suma 9 encuentros en vivo. merahki.ai montó ese recorrido en el aula virtual." },
      { q: "¿Cómo sabe cada participante qué le falta aprender?", a: "Con un examen diagnóstico antes de empezar cada módulo. En el curso de la Fundación Santa Fe de Bogotá, merahki.ai montó ese examen sin nota. Al terminarlo se abren las conferencias, las lecturas y los casos." },
    ],
    quienEs: "La Fundación Santa Fe de Bogotá es una entidad privada sin ánimo de lucro del sector salud.",
    audiencia: "Médicos, enfermeras y químicos farmacéuticos que atienden a pacientes con leucemia",
    resumen: "Curso virtual de leucemia linfoblástica aguda para medicina, enfermería y química farmacéutica: 8 módulos con la misma ruta de estudio y 9 encuentros en vivo.",
  },
  en: {
    seo: {
      title: "Fundación Santa Fe de Bogotá case: acute lymphoblastic leukemia course | merahki.ai",
      description: "How the acute lymphoblastic leukemia course of Fundación Santa Fe de Bogotá is designed: 8 modules for doctors, nurses and pharmacists, with 9 live sessions.",
    },
    titulo: "The leukemia course of Fundación Santa Fe de Bogotá prepares the health care team in 8 modules",
    subtitulo: "It is a virtual course on acute lymphoblastic leukemia for doctors, nurses and pharmacists. merahki.ai set up the classroom with the same study path in every module.",
    puntos: ["Fundación Santa Fe de Bogotá, 2021", "8 modules, with specific topics for each profession", "24 videos and 9 live sessions"],
    situacion: {
      titulo: "Doctors, nurses and pharmacists all care for the patient with leukemia and need to understand the disease",
      texto: "Each profession handles one part of the treatment. The course explains how leukemia is diagnosed, how the patient's response is measured and how the medication is handled.",
      obstaculos: [
        { titulo: "Three professions in one course", texto: "Each one does different tasks with the same patient.", puntos: ["Teach a common base", "Give each profession its own topics"] },
        { titulo: "Children and adults are treated differently", texto: "The disease changes with age.", puntos: ["Separate pediatric leukemia from adult leukemia"] },
        { titulo: "Participants with little fixed time", texto: "Clinical schedules make it hard to attend every session.", puntos: ["Ask for 3 of the 9 live sessions", "Leave the recording for those who miss a session"] },
      ],
    },
    programa: {
      titulo: "The course goes from diagnosing leukemia to the patient's care and medication",
      texto: "The first 6 modules build the clinical and laboratory base. The last 2 cover the work of nurses and pharmacists.",
      objetivos: [
        "Recognize how leukemia presents in children and adults",
        "Interpret diagnostic tests and their markers",
        "Explain what minimal residual disease is and how it is measured",
        "Choose the treatment according to the type of leukemia",
        "Provide the nursing care the patient needs",
        "Prepare and administer medication safely",
      ],
      ruta: {
        titulo: "Learning path in 8 modules",
        items: [
          { titulo: "Epidemiology", texto: "Who the disease affects and how often." },
          { titulo: "Pediatric leukemia", texto: "How it presents and is treated in children." },
          { titulo: "Pathophysiology and diagnosis", texto: "How the disease starts and which tests confirm it." },
          { titulo: "Leukemia in adults", texto: "How treatment changes in this population." },
          { titulo: "Minimal residual disease in the laboratory", texto: "How the cells that remain after treatment are detected." },
          { titulo: "Minimal residual disease in the clinic", texto: "Which decisions are made with that result." },
          { titulo: "Nursing", texto: "Patient care in two parts, with clinical cases." },
          { titulo: "Pharmacy", texto: "Treatment and administration of medication, in two parts." },
        ],
      },
      diseno: [
        { titulo: "Diagnostic test", texto: "Each module opens with an ungraded test, so people can see what they still need to learn." },
        { titulo: "Lectures and readings", texto: "They open after the diagnostic test. There are 24 videos by specialists, with readings and cases." },
        { titulo: "Discussion board", texto: "A space in each module to ask questions and discuss the topics with others." },
        { titulo: "Assessment and certificate", texto: "The certificate requires 80% on each final exam and attending 3 of the 9 live sessions." },
      ],
    },
    acciones: {
      titulo: "merahki.ai set up the course with the same study path in every module",
      items: [
        { titulo: "24 videos by specialists", texto: "We set up 24 videos that add up to 8.4 hours. The videos belong to the Foundation and the specialists who give the lectures." },
        { titulo: "19 quizzes and 8 boards", texto: "We set up the diagnostic tests, the final exams and the cases, with one discussion board per module." },
        { titulo: "Content that opens step by step", texto: "We configured each module so the lectures open after the diagnostic test." },
      ],
    },
    servicios: {
      titulo: "Fundación Santa Fe de Bogotá used two merahki.ai services in this course",
      items: [
        { servicio: "educacion-medica", titulo: "Course for the team that treats leukemia", texto: "8 modules with a diagnostic test, lectures, discussion and a final exam." },
        { servicio: "virtualizacion", titulo: "24 videos set up in the virtual classroom", texto: "Lectures with their readings, 19 quizzes and 8 discussion boards." },
      ],
    },
    resultados: {
      titulo: "The course has 8 modules, 24 videos, 19 quizzes and 9 live sessions",
      items: [
        { valor: "8", etiqueta: "modules, from epidemiology to medication", fuente: "Virtual classroom of the course, 2021", nivel: "alcance" },
        { valor: "24", etiqueta: "videos by specialists, which add up to 8.4 hours", fuente: "Virtual classroom of the course, 2021", nivel: "alcance" },
        { valor: "19", etiqueta: "quizzes, including diagnostic tests, final exams and cases", fuente: "Virtual classroom of the course, 2021", nivel: "alcance" },
        { valor: "9", etiqueta: "live sessions scheduled", fuente: "Virtual classroom of the course, 2021", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "Who did Fundación Santa Fe de Bogotá build the leukemia course with?", a: "Fundación Santa Fe de Bogotá built it with merahki.ai. merahki.ai set up the 8 modules with their videos, readings, quizzes and boards. The videos and content belong to the Foundation and the course's specialists." },
      { q: "What is the acute lymphoblastic leukemia course?", a: "It is a virtual course of 8 modules on the diagnosis and treatment of this leukemia in children and adults. Fundación Santa Fe de Bogotá ran it in 2021, and merahki.ai set up the virtual classroom." },
      { q: "Who did Fundación Santa Fe de Bogotá train with this course?", a: "It trained doctors, nurses and pharmacists who care for patients with leukemia. In the course of Fundación Santa Fe de Bogotá, merahki.ai set up a common base and specific modules for nursing and pharmacy." },
      { q: "Which merahki.ai services did Fundación Santa Fe de Bogotá use?", a: "Fundación Santa Fe de Bogotá used two merahki.ai services: continuing medical education and course virtualization. They covered the setup of the 8 modules, with their 24 videos, 19 quizzes and 8 discussion boards." },
      { q: "How is the leukemia course designed?", a: "With the same path in every module: diagnostic test, lectures, readings, discussion and final exam. Fundación Santa Fe de Bogotá adds 9 live sessions. merahki.ai set up that path in the virtual classroom." },
      { q: "How does each participant know what they still need to learn?", a: "With a diagnostic test before starting each module. In the course of Fundación Santa Fe de Bogotá, merahki.ai set up that ungraded test. When people finish it, the lectures, readings and cases open." },
    ],
    quienEs: "Fundación Santa Fe de Bogotá is a private nonprofit organization in the health sector.",
    audiencia: "Doctors, nurses and pharmacists who care for patients with leukemia",
    resumen: "Virtual course on acute lymphoblastic leukemia for doctors, nurses and pharmacists: 8 modules with the same study path and 9 live sessions.",
  },
};
