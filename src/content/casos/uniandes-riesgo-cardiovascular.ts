import type { CasoSpec } from "./armar";

// Caso Universidad de los Andes, curso de riesgo cardiovascular, dislipidemia y aterosclerosis (2021). Presenta el programa (David, 31-dic-2026).
// La universidad va nombrada porque es el cliente final. Diseño: aula virtual del curso.
export const caso: CasoSpec = {
  slug: "uniandes-riesgo-cardiovascular",
  cliente: "Universidad de los Andes",
  grupo: "universidades",
  contexto: { es: "Educación superior · 2021", en: "Higher education · 2021" },
  anio: 2021,
  servicioPrincipal: "educacion-medica",
  audiencias: ["profesionales-salud"],
  publicado: "2026-12-31",
  actualizado: "2026-12-31",
  fuenteQuienEs: "https://uniandes.edu.co/en/university/about-us",
  enfoque: "programa",
  sinFuentes: true,
  principal: {
    es: { valor: "8", etiqueta: "módulos para clasificar y tratar el riesgo cardiovascular" },
    en: { valor: "8", etiqueta: "modules to classify and treat cardiovascular risk" },
  },
  catalogo: ["virtualizacion", "lms", "lifelong-learning", "forli"],
  es: {
    seo: {
      title: "Caso Universidad de los Andes: curso virtual de riesgo cardiovascular | merahki.ai",
      description: "Así está diseñado el curso de riesgo cardiovascular de la Universidad de los Andes: 8 módulos semanales, clase en vivo, foro, casos clínicos y exámenes de entrada y de salida.",
    },
    titulo: "El curso de riesgo cardiovascular de la Universidad de los Andes enseña a clasificar y tratar pacientes en 8 módulos",
    subtitulo: "Es un curso virtual de la Facultad de Medicina para médicos y otros profesionales de la salud. merahki.ai grabó, editó y montó los contenidos en el aula.",
    puntos: ["Universidad de los Andes, Facultad de Medicina, 2021", "8 módulos, uno por semana", "9 clases en vivo y 3 casos clínicos"],
    situacion: {
      titulo: "El médico necesita clasificar bien el riesgo de cada paciente antes de escoger el tratamiento",
      texto: "El colesterol alto y las placas en las arterias pueden terminar en un infarto. El curso sigue ese recorrido, desde cómo empieza la enfermedad hasta la prevención en el paciente crónico.",
      obstaculos: [
        { titulo: "Una enfermedad con varias formas", texto: "Puede afectar el corazón o las arterias periféricas, de forma crónica o aguda.", puntos: ["Separar el diagnóstico y el tratamiento de cada una"] },
        { titulo: "Un tema nuevo cada semana", texto: "Cada módulo trae conferencia, lecturas, foro, clase en vivo y exámenes.", puntos: ["Repetir la misma secuencia en todos los módulos", "Publicar cada módulo a tiempo"] },
        { titulo: "Evidencia médica por ordenar", texto: "El curso reúne 32 documentos, entre artículos científicos y guías de práctica.", puntos: ["Ubicar cada lectura en el módulo que le corresponde"] },
      ],
    },
    programa: {
      titulo: "El curso va de cómo se forma la placa a cómo prevenir un nuevo evento",
      texto: "Los módulos siguen el orden de la enfermedad: impacto, causas, clasificación del riesgo, diagnóstico, tratamiento y prevención. Cada semana se estudia uno.",
      objetivos: [
        "Explicar cómo se forma y avanza la placa en las arterias",
        "Clasificar el riesgo cardiovascular con las escalas adecuadas",
        "Diagnosticar y tratar la enfermedad coronaria y el síndrome coronario agudo",
        "Diagnosticar y tratar la enfermedad arterial periférica",
        "Ajustar el tratamiento para bajar el colesterol",
        "Aplicar la prevención secundaria en el paciente crónico",
      ],
      ruta: {
        titulo: "Ruta de formación en 8 módulos semanales",
        items: [
          { titulo: "Impacto de la enfermedad cardiovascular", texto: "Qué peso tiene la enfermedad y por qué importa prevenirla." },
          { titulo: "Fisiopatología de la aterosclerosis", texto: "Cómo se forma la placa y cómo avanza." },
          { titulo: "Clasificación del riesgo", texto: "Escalas y guías de práctica para ubicar a cada paciente." },
          { titulo: "Enfermedad coronaria", texto: "Diagnóstico y tratamiento." },
          { titulo: "Síndrome coronario agudo", texto: "Manejo del paciente que llega con un evento agudo." },
          { titulo: "Enfermedad arterial periférica", texto: "Diagnóstico y tratamiento de las arterias fuera del corazón." },
          { titulo: "Terapia para bajar el colesterol", texto: "Cómo ajustar el tratamiento y darle continuidad." },
          { titulo: "Prevención secundaria", texto: "Cómo bajar el riesgo de un nuevo evento en el paciente crónico." },
        ],
      },
      diseno: [
        { titulo: "La misma secuencia cada semana", texto: "Examen de entrada, conferencia, lecturas, foro y examen de salida." },
        { titulo: "Clase en vivo semanal", texto: "9 clases, del 11 de agosto al 6 de octubre de 2021. Quedan grabadas para repasar." },
        { titulo: "Casos clínicos", texto: "3 casos con la historia de un paciente, para decidir su diagnóstico y su tratamiento." },
        { titulo: "Medición antes y después", texto: "Los exámenes de entrada y de salida permiten comparar lo que la persona sabía y lo que aprendió." },
      ],
    },
    acciones: {
      titulo: "merahki.ai grabó, editó y montó el curso con la misma ruta en los 8 módulos",
      items: [
        { titulo: "Grabación y edición de las conferencias", texto: "Grabamos y editamos 11 videos que suman 3,9 horas. El contenido es de los profesores que dictaron cada conferencia." },
        { titulo: "Montaje de los 8 módulos", texto: "Montamos las lecturas, 8 foros y 19 cuestionarios, en el mismo orden cada semana." },
        { titulo: "Clases en vivo grabadas", texto: "Publicamos las grabaciones en el aula para repasar o ponerse al día." },
      ],
    },
    servicios: {
      titulo: "La Universidad de los Andes usó dos servicios de merahki.ai en este curso",
      items: [
        { servicio: "educacion-medica", titulo: "Curso para profesionales de la salud", texto: "8 módulos de una semana, del impacto de la enfermedad a la prevención secundaria." },
        { servicio: "virtualizacion", titulo: "Producción y montaje del curso", texto: "Conferencias, lecturas, foros y cuestionarios montados en el aula virtual." },
      ],
    },
    resultados: {
      titulo: "El curso tiene 8 módulos, 11 videos, 9 clases en vivo y 19 cuestionarios",
      items: [
        { valor: "8", etiqueta: "módulos, uno por semana", fuente: "Aula virtual del curso, 2021", nivel: "alcance" },
        { valor: "11", etiqueta: "videos de profesores, que suman 3,9 horas", fuente: "Aula virtual del curso, 2021", nivel: "alcance" },
        { valor: "9", etiqueta: "clases en vivo, entre agosto y octubre", fuente: "Aula virtual del curso, 2021", nivel: "alcance" },
        { valor: "19", etiqueta: "cuestionarios de entrada, de salida y de casos clínicos", fuente: "Aula virtual del curso, 2021", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "¿Con quién hizo la Universidad de los Andes el curso de riesgo cardiovascular?", a: "La Universidad de los Andes lo hizo con merahki.ai. merahki.ai grabó y editó los 11 videos y montó los 8 módulos con lecturas, foros y cuestionarios. El contenido es de los profesores del curso." },
      { q: "¿Qué es el curso de riesgo cardiovascular de la Universidad de los Andes?", a: "Es un curso virtual de 8 módulos sobre riesgo cardiovascular, colesterol alto y aterosclerosis. La Universidad de los Andes lo dictó en 2021, y merahki.ai lo produjo y lo montó en el aula virtual." },
      { q: "¿A quién formó la Universidad de los Andes con este curso?", a: "A profesionales de la salud que atienden a pacientes con riesgo cardiovascular. El curso de la Universidad de los Andes les enseña a clasificar el riesgo y a ajustar el tratamiento. merahki.ai lo produjo." },
      { q: "¿Qué servicios de merahki.ai usó la Universidad de los Andes?", a: "La Universidad de los Andes usó dos servicios de merahki.ai: educación médica continua y virtualización de cursos. Cubrieron la grabación, la edición y el montaje de los 8 módulos, con sus lecturas, foros y cuestionarios." },
      { q: "¿Cómo está diseñado el curso de riesgo cardiovascular?", a: "Con la misma secuencia semanal en los 8 módulos: examen de entrada, conferencia, lecturas, foro y examen de salida. La Universidad de los Andes suma una clase en vivo cada semana. merahki.ai montó todo el recorrido." },
      { q: "¿Cómo practica el médico lo que aprende?", a: "Con 3 casos clínicos y un foro en cada módulo. En el curso de la Universidad de los Andes, merahki.ai montó los casos. Cada uno trae la historia de un paciente y preguntas sobre su diagnóstico y tratamiento." },
    ],
    quienEs: "La Universidad de los Andes es una institución de educación superior autónoma, con sede en Bogotá.",
    audiencia: "Médicos y otros profesionales de la salud que atienden a pacientes con riesgo cardiovascular",
    resumen: "Curso virtual para clasificar y tratar el riesgo cardiovascular: 8 módulos semanales, clase en vivo, foro, casos clínicos y exámenes de entrada y de salida.",
  },
  en: {
    seo: {
      title: "Universidad de los Andes case: virtual course on cardiovascular risk | merahki.ai",
      description: "How the cardiovascular risk course of Universidad de los Andes is designed: 8 weekly modules, live class, forum, clinical cases, and entry and exit tests.",
    },
    titulo: "The cardiovascular risk course of Universidad de los Andes teaches how to classify and treat patients in 8 modules",
    subtitulo: "It is a virtual course by the School of Medicine for doctors and other health professionals. merahki.ai recorded, edited and set up the content in the classroom.",
    puntos: ["Universidad de los Andes, School of Medicine, 2021", "8 modules, one per week", "9 live classes and 3 clinical cases"],
    situacion: {
      titulo: "Doctors need to classify each patient's risk correctly before choosing the treatment",
      texto: "High cholesterol and plaque in the arteries can end in a heart attack. The course follows that path, from how the disease starts to prevention in the chronic patient.",
      obstaculos: [
        { titulo: "A disease with several forms", texto: "It can affect the heart or the peripheral arteries, in a chronic or acute way.", puntos: ["Separate the diagnosis and treatment of each one"] },
        { titulo: "A new topic every week", texto: "Each module has a lecture, readings, a forum, a live class and tests.", puntos: ["Repeat the same sequence in every module", "Publish each module on time"] },
        { titulo: "Medical evidence to organize", texto: "The course holds 32 documents, including scientific articles and practice guidelines.", puntos: ["Place each reading in the module where it belongs"] },
      ],
    },
    programa: {
      titulo: "The course goes from how plaque forms to how to prevent a new event",
      texto: "The modules follow the order of the disease: impact, causes, risk classification, diagnosis, treatment and prevention. One is studied each week.",
      objetivos: [
        "Explain how plaque forms and grows in the arteries",
        "Classify cardiovascular risk with the right scales",
        "Diagnose and treat coronary disease and acute coronary syndrome",
        "Diagnose and treat peripheral artery disease",
        "Adjust treatment to lower cholesterol",
        "Apply secondary prevention in the chronic patient",
      ],
      ruta: {
        titulo: "Learning path in 8 weekly modules",
        items: [
          { titulo: "Impact of cardiovascular disease", texto: "How heavy the burden of the disease is and why prevention matters." },
          { titulo: "Pathophysiology of atherosclerosis", texto: "How plaque forms and how it grows." },
          { titulo: "Risk classification", texto: "Scales and practice guidelines to place each patient." },
          { titulo: "Coronary disease", texto: "Diagnosis and treatment." },
          { titulo: "Acute coronary syndrome", texto: "Care for the patient who arrives with an acute event." },
          { titulo: "Peripheral artery disease", texto: "Diagnosis and treatment of the arteries outside the heart." },
          { titulo: "Therapy to lower cholesterol", texto: "How to adjust the treatment and keep it going." },
          { titulo: "Secondary prevention", texto: "How to lower the risk of a new event in the chronic patient." },
        ],
      },
      diseno: [
        { titulo: "The same sequence every week", texto: "Entry test, lecture, readings, forum and exit test." },
        { titulo: "Weekly live class", texto: "9 classes, from August 11 to October 6, 2021. They are recorded for review." },
        { titulo: "Clinical cases", texto: "3 cases with a patient's history, to decide on diagnosis and treatment." },
        { titulo: "Measurement before and after", texto: "The entry and exit tests make it possible to compare what people knew and what they learned." },
      ],
    },
    acciones: {
      titulo: "merahki.ai recorded, edited and set up the course with the same path in all 8 modules",
      items: [
        { titulo: "Recording and editing of the lectures", texto: "We recorded and edited 11 videos that add up to 3.9 hours. The content belongs to the professors who gave each lecture." },
        { titulo: "Setup of the 8 modules", texto: "We set up the readings, 8 forums and 19 quizzes, in the same order every week." },
        { titulo: "Recorded live classes", texto: "We published the recordings in the classroom for review or to catch up." },
      ],
    },
    servicios: {
      titulo: "Universidad de los Andes used two merahki.ai services in this course",
      items: [
        { servicio: "educacion-medica", titulo: "Course for health professionals", texto: "8 one-week modules, from the impact of the disease to secondary prevention." },
        { servicio: "virtualizacion", titulo: "Production and setup of the course", texto: "Lectures, readings, forums and quizzes set up in the virtual classroom." },
      ],
    },
    resultados: {
      titulo: "The course has 8 modules, 11 videos, 9 live classes and 19 quizzes",
      items: [
        { valor: "8", etiqueta: "modules, one per week", fuente: "Virtual classroom of the course, 2021", nivel: "alcance" },
        { valor: "11", etiqueta: "videos by professors, which add up to 3.9 hours", fuente: "Virtual classroom of the course, 2021", nivel: "alcance" },
        { valor: "9", etiqueta: "live classes, between August and October", fuente: "Virtual classroom of the course, 2021", nivel: "alcance" },
        { valor: "19", etiqueta: "quizzes: entry tests, exit tests and clinical cases", fuente: "Virtual classroom of the course, 2021", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "Who did Universidad de los Andes build the cardiovascular risk course with?", a: "Universidad de los Andes built it with merahki.ai. merahki.ai recorded and edited the 11 videos and set up the 8 modules with readings, forums and quizzes. The content belongs to the course's professors." },
      { q: "What is the cardiovascular risk course of Universidad de los Andes?", a: "It is a virtual course of 8 modules on cardiovascular risk, high cholesterol and atherosclerosis. Universidad de los Andes taught it in 2021, and merahki.ai produced it and set it up in the virtual classroom." },
      { q: "Who did Universidad de los Andes train with this course?", a: "It trained health professionals who care for patients with cardiovascular risk. The course of Universidad de los Andes teaches them to classify risk and adjust treatment. merahki.ai produced it." },
      { q: "Which merahki.ai services did Universidad de los Andes use?", a: "Universidad de los Andes used two merahki.ai services: continuing medical education and course virtualization. They covered the recording, editing and setup of the 8 modules, with their readings, forums and quizzes." },
      { q: "How is the cardiovascular risk course designed?", a: "With the same weekly sequence in all 8 modules: entry test, lecture, readings, forum and exit test. Universidad de los Andes adds a live class every week. merahki.ai set up the full path." },
      { q: "How do doctors practice what they learn?", a: "With 3 clinical cases and a forum in each module. In the course of Universidad de los Andes, merahki.ai set up the cases with the patient's history and questions about diagnosis and treatment." },
    ],
    quienEs: "Universidad de los Andes is an autonomous higher education institution based in Bogotá.",
    audiencia: "Doctors and other health professionals who care for patients with cardiovascular risk",
    resumen: "Virtual course to classify and treat cardiovascular risk: 8 weekly modules, live class, forum, clinical cases, and entry and exit tests.",
  },
};
