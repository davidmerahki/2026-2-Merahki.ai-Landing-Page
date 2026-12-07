import type { CasoSpec } from "./armar";

// Caso Merck (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/merck-hipotiroidismo-360.md
// Proyecto en operación: la cohorte sigue abierta y el certificado en POK espera la aprobación de Merck. Las cifras de
// inscripción salen del informe de seguimiento del 30-nov (749 inscritos únicos) y las de avance de la hoja de seguimiento
// del 6-dic (327 entraron, 40 terminaron). Sin nombre de la universidad que contrató, sin nombre del medicamento, sin
// nombres de la experta ni de participantes, sin montos.
export const caso: CasoSpec = {
  slug: "merck-hipotiroidismo-360",
  cliente: "Merck",
  grupo: "salud",
  contexto: { es: "Salud · 2026", en: "Health · 2026" },
  anio: 2026,
  servicioPrincipal: "educacion-medica",
  es: {
    seo: {
      title: "Caso Merck: curso de hipotiroidismo para 749 médicos de tres países | merahki.ai",
      description:
        "merahki.ai produjo los 24 videos del curso Hipotiroidismo 360° de Merck, lo montó en el LMS merahki.ai y sigue a 749 médicos inscritos de Colombia, Perú y Ecuador.",
    },
    titulo: "749 médicos de Colombia, Perú y Ecuador se inscribieron en el curso de hipotiroidismo de Merck producido por merahki.ai",
    subtitulo:
      "merahki.ai produjo los 24 videos del curso, lo montó en el LMS merahki.ai y sigue a la cohorte por país. Al 6 de diciembre, 327 habían entrado y 40 lo habían terminado.",
    puntos: [
      "Merck · Hipotiroidismo 360°, 20 horas en 8 módulos",
      "24 videos, landing, one-pager y 31 piezas de campaña",
      "749 médicos inscritos de 3 países en 3 semanas",
    ],
    informe: {
      titulo: "Inscritos por país al 30 de noviembre de 2026",
      filas: [
        { etiqueta: "Colombia", valor: 55, texto: "411 · 55 %" },
        { etiqueta: "Perú", valor: 24, texto: "182 · 24 %" },
        { etiqueta: "Ecuador", valor: 21, texto: "156 · 21 %" },
      ],
      pie: "Informe de seguimiento del curso, 30 de noviembre de 2026. 749 inscritos únicos.",
    },
    situacion: {
      titulo: "Merck quería llevar un curso de hipotiroidismo a médicos de Colombia, Perú y Ecuador",
      texto:
        "El curso Hipotiroidismo 360° tiene 20 horas en 8 módulos, cada uno con un caso clínico. Es virtual y sin costo para el médico. Los guiones los escribió el equipo académico del programa, con una endocrinóloga como experta.",
      obstaculos: [
        {
          titulo: "Cada pieza pasa por la revisión de Merck",
          texto: "Las piezas no nombran el medicamento y Merck pidió quitarles las fechas. Merck revisa cada pieza y le asigna su código de material antes de publicarla.",
        },
        {
          titulo: "Una cohorte de tres países y varias especialidades",
          texto: "Se inscribieron médicos generales, de familia, internistas, ginecólogos y endocrinólogos de Colombia, Perú y Ecuador. Cada país avanza a un ritmo distinto.",
        },
        {
          titulo: "7 de cada 10 inscritos no habían entrado",
          texto: "El informe del 30 de noviembre mostró 538 inscritos sin entrar a la plataforma y 150 que entraron sin aprobar la primera evaluación.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai produjo el curso y su campaña, y sigue a la cohorte por segmento",
      items: [
        {
          titulo: "24 videos a partir de los guiones",
          texto: "Produjimos tres videos para cada uno de los 8 módulos: el tema, la presentación del caso clínico y el caso. Los guiones los entregó el equipo académico.",
        },
        {
          titulo: "Curso montado en el LMS merahki.ai",
          texto: "Montamos los 8 módulos con su evaluación, la inscripción por formulario con acceso inmediato y el certificado de participación en POK.",
        },
        {
          titulo: "Campaña permanente con las reglas de Merck",
          texto: "Hicimos la landing, un one-pager en tres opciones, un video vertical para invitar a los médicos y 31 piezas para redes, correo y WhatsApp.",
        },
        {
          titulo: "Seguimiento por país y por etapa",
          texto: "Entregamos informes de seguimiento por país y por etapa. Desde el 1 de diciembre enviamos 750 recordatorios a tres segmentos, con 161 clics.",
        },
      ],
    },
    servicios: {
      titulo: "El curso combinó educación médica, virtualización, LMS merahki.ai y credenciales con POK",
      items: [
        {
          servicio: "educacion-medica",
          titulo: "Curso para médicos patrocinado por Merck",
          texto: "20 horas en 8 módulos con casos clínicos, virtual y sin costo para el médico. El contenido lo entregó el equipo académico y Merck revisa cada pieza.",
        },
        {
          servicio: "virtualizacion",
          titulo: "24 videos a partir de los guiones",
          texto: "Tres videos por módulo, producidos a partir de los guiones de la experta.",
        },
        {
          servicio: "lms",
          titulo: "Montaje, inscripción y seguimiento",
          texto: "El curso corre en el LMS merahki.ai. Medimos quién entra y quién avanza, y enviamos recordatorios a cada segmento.",
        },
        {
          servicio: "credenciales-pok",
          titulo: "Certificado de participación con POK",
          texto: "El certificado ya está montado en POK. Lo recibe quien apruebe las 8 evaluaciones, cuando Merck apruebe el diseño.",
        },
      ],
    },
    resultados: {
      titulo: "749 médicos se inscribieron en tres semanas y 40 ya terminaron el curso",
      items: [
        { valor: "749", etiqueta: "médicos inscritos de Colombia, Perú y Ecuador", fuente: "Informe de seguimiento del curso, 30 de noviembre de 2026" },
        { valor: "327", etiqueta: "entraron al curso en el LMS merahki.ai", fuente: "Hoja de seguimiento del curso, 6 de diciembre de 2026" },
        { valor: "40", etiqueta: "terminaron los 8 módulos con sus evaluaciones aprobadas", fuente: "Hoja de seguimiento del curso, 6 de diciembre de 2026" },
        { valor: "24", etiqueta: "videos producidos para los 8 módulos", fuente: "Carpeta de entregables del proyecto, 2026" },
      ],
    },
    preguntas: [
      {
        q: "¿Quién escribió el contenido del curso?",
        a: "El equipo académico del programa, con una endocrinóloga como experta. merahki.ai adaptó los guiones a video, produjo los videos, montó el curso y opera la cohorte. Merck revisa y aprueba cada pieza antes de publicarla.",
      },
      {
        q: "¿Cómo llegaron los médicos al curso?",
        a: "Casi 6 de cada 10 llegaron por un representante de Merck. Otros 3 de cada 10 llegaron por un colega, según el formulario de inscripción. La inscripción es un formulario de una sola página y da acceso inmediato.",
      },
      {
        q: "¿Qué pasa con quien se inscribe y no entra?",
        a: "Recibe un recordatorio con su enlace directo. El seguimiento divide a la cohorte en tres segmentos: quien no ha entrado, quien entró sin aprobar una evaluación y quien va en progreso. Cada segmento recibe su propio mensaje.",
      },
      {
        q: "¿Cómo se certifica el curso?",
        a: "Con un certificado de participación que se emite con POK. Lo recibe quien apruebe las 8 evaluaciones del curso. El diseño del certificado espera la aprobación de Merck.",
      },
    ],
    resumen: "Curso Hipotiroidismo 360°: 24 videos en 8 módulos en el LMS merahki.ai. 749 médicos de Colombia, Perú y Ecuador se inscribieron en tres semanas.",
  },
  en: {
    seo: {
      title: "Merck case: hypothyroidism course for 749 physicians in three countries | merahki.ai",
      description:
        "merahki.ai produced the 24 videos of Merck's Hypothyroidism 360° course, set it up on the merahki.ai LMS and follows 749 registered physicians from Colombia, Peru and Ecuador.",
    },
    titulo: "749 physicians from Colombia, Peru and Ecuador signed up for Merck's hypothyroidism course produced by merahki.ai",
    subtitulo:
      "merahki.ai produced the course's 24 videos, set it up on the merahki.ai LMS and tracks the cohort by country. By December 6, 327 had entered and 40 had finished it.",
    puntos: [
      "Merck · Hypothyroidism 360°, 20 hours in 8 modules",
      "24 videos, landing page, one-pager and 31 campaign assets",
      "749 physicians registered from 3 countries in 3 weeks",
    ],
    informe: {
      titulo: "Registrants by country as of November 30, 2026",
      filas: [
        { etiqueta: "Colombia", valor: 55, texto: "411 · 55%" },
        { etiqueta: "Peru", valor: 24, texto: "182 · 24%" },
        { etiqueta: "Ecuador", valor: 21, texto: "156 · 21%" },
      ],
      pie: "Course follow-up report, November 30, 2026. 749 unique registrants.",
    },
    situacion: {
      titulo: "Merck wanted to bring a hypothyroidism course to physicians in Colombia, Peru and Ecuador",
      texto:
        "The Hypothyroidism 360° course has 20 hours in 8 modules, each with a clinical case. It is online and free for physicians. The program's academic team wrote the scripts, with an endocrinologist as the expert.",
      obstaculos: [
        {
          titulo: "Every asset goes through Merck's review",
          texto: "The assets do not name the drug and Merck asked to remove the dates. Merck reviews each asset and assigns its material code before it goes out.",
        },
        {
          titulo: "A cohort across three countries and several specialties",
          texto: "General practitioners, family physicians, internists, gynecologists and endocrinologists registered from Colombia, Peru and Ecuador. Each country moves at a different pace.",
        },
        {
          titulo: "7 in 10 registrants had not logged in",
          texto: "The November 30 report showed 538 registrants who had not entered the platform and 150 who entered without passing the first assessment.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai produced the course and its campaign, and follows up the cohort by segment",
      items: [
        {
          titulo: "24 videos from the scripts",
          texto: "We produced three videos for each of the 8 modules: the topic, the clinical case presentation and the case. The academic team delivered the scripts.",
        },
        {
          titulo: "Course set up on the merahki.ai LMS",
          texto: "We set up the 8 modules with their assessments, sign-up through a form with immediate access and the participation certificate in POK.",
        },
        {
          titulo: "A campaign without dates and within Merck's rules",
          texto: "We made the landing page, a one-pager in three options, a vertical video inviting physicians and 31 assets for social media, email and WhatsApp.",
        },
        {
          titulo: "Follow-up by country and by stage",
          texto: "We deliver follow-up reports by country and by stage. Since December 1 we have sent 750 reminders to three segments, with 161 clicks.",
        },
      ],
    },
    servicios: {
      titulo: "The course combined medical education, virtualization, the merahki.ai LMS and POK credentials",
      items: [
        {
          servicio: "educacion-medica",
          titulo: "A physician course sponsored by Merck",
          texto: "20 hours in 8 modules with clinical cases, online and free for physicians. The academic team delivered the content and Merck reviews every asset.",
        },
        {
          servicio: "virtualizacion",
          titulo: "24 videos from the scripts",
          texto: "Three videos per module, produced from the expert's scripts.",
        },
        {
          servicio: "lms",
          titulo: "Setup, sign-up and follow-up",
          texto: "The course runs on the merahki.ai LMS. We track who enters and who progresses, and send reminders to each segment.",
        },
        {
          servicio: "credenciales-pok",
          titulo: "Participation certificate with POK",
          texto: "The certificate is already set up in POK. Those who pass all 8 assessments receive it once Merck approves the design.",
        },
      ],
    },
    resultados: {
      titulo: "749 physicians registered in three weeks and 40 have already finished the course",
      items: [
        { valor: "749", etiqueta: "physicians registered from Colombia, Peru and Ecuador", fuente: "Course follow-up report, November 30, 2026" },
        { valor: "327", etiqueta: "entered the course on the merahki.ai LMS", fuente: "Course tracking sheet, December 6, 2026" },
        { valor: "40", etiqueta: "finished all 8 modules with their assessments passed", fuente: "Course tracking sheet, December 6, 2026" },
        { valor: "24", etiqueta: "videos produced for the 8 modules", fuente: "Project deliverables folder, 2026" },
      ],
    },
    preguntas: [
      {
        q: "Who wrote the course content?",
        a: "The program's academic team, with an endocrinologist as the expert. merahki.ai adapted the scripts to video, produced the videos, set up the course and runs the cohort. Merck reviews and approves every asset before it goes out.",
      },
      {
        q: "How did physicians find the course?",
        a: "Almost 6 in 10 came through a Merck representative. Another 3 in 10 came through a colleague, according to the sign-up form. Sign-up is a one-page form with immediate access.",
      },
      {
        q: "What happens to people who sign up but do not enter?",
        a: "They get a reminder with their direct link. The follow-up splits the cohort into three segments: not entered, entered without passing an assessment, and in progress. Each segment gets its own message.",
      },
      {
        q: "How is the course certified?",
        a: "With a participation certificate issued with POK. Those who pass all 8 assessments receive it. The certificate design is waiting for Merck's approval.",
      },
    ],
    resumen: "Hypothyroidism 360° course: 24 videos in 8 modules on the merahki.ai LMS. 749 physicians from Colombia, Peru and Ecuador registered in three weeks.",
  },
};
