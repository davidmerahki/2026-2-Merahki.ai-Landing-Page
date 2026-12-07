import type { CasoSpec } from "./armar";

// Caso Operación Sonrisa (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/operacion-sonrisa-cuenta-conmigo.md
// Proyecto en curso (contrato de sep-2025 a ene-2027). Cifras de avance: hoja de seguimiento de participantes, corte 4-dic-2026.
export const caso: CasoSpec = {
  slug: "operacion-sonrisa-cuenta-conmigo",
  cliente: "Operación Sonrisa",
  grupo: "fundaciones",
  contexto: { es: "Fundaciones · 2025-2026", en: "Foundations · 2025-2026" },
  anio: 2025,
  servicioPrincipal: "lms",
  es: {
    seo: {
      title: "Caso Operación Sonrisa: formación virtual Cuenta Conmigo en el LMS merahki.ai | merahki.ai",
      description:
        "merahki.ai diseñó y opera la formación virtual Cuenta Conmigo de la Fundación Operación Sonrisa: cinco módulos en el LMS merahki.ai, más de 100 participantes, 31 con los cinco módulos completos y el avance de cada persona enviado a la fundación.",
    },
    titulo: "Operación Sonrisa forma a más de 100 personas en atención humanizada en salud con una formación virtual de merahki.ai",
    subtitulo:
      "merahki.ai diseñó los cinco módulos de Cuenta Conmigo, los opera en el LMS merahki.ai y le envía a la fundación el avance de cada participante. 31 personas ya completaron los cinco módulos.",
    puntos: ["Fundación Operación Sonrisa Colombia", "Cinco módulos y tres rutas en el LMS merahki.ai", "31 personas completaron los cinco módulos"],
    situacion: {
      titulo: "Operación Sonrisa quería complementar sus talleres de Cuenta Conmigo con una formación virtual",
      texto:
        "La fundación forma a personal de salud, artistas y voluntarios en la atención humanizada de pacientes con labio fisurado o paladar hendido. Quería una formación en línea que profundizara y certificara lo que enseña en sus talleres presenciales.",
      obstaculos: [
        {
          titulo: "El material era para leer y mirar",
          texto: "Cada módulo llegó como un documento, un video y un podcast de la fundación. Todas las actividades previstas eran de lectura u observación.",
        },
        {
          titulo: "Cada participante tenía una meta distinta",
          texto: "La fundación definió tres rutas: los cinco módulos, tres módulos o uno. La ruta de cada persona la asigna la fundación en sus listas.",
        },
        {
          titulo: "Certificar exigía saber quién avanza",
          texto: "Para certificar, la fundación necesita saber qué módulos y foros terminó cada persona y compararlo con la ruta que le asignó.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai convirtió el material de la fundación en cinco módulos con práctica y seguimiento",
      items: [
        {
          titulo: "Talleres y diagnóstico",
          texto: "Dos talleres de diseño con el equipo de la fundación en octubre de 2025. Después, un informe con la ruta de aprendizaje, la gamificación y la evaluación.",
        },
        {
          titulo: "Cinco módulos para practicar",
          texto: "Los videos se partieron por temas con preguntas y los podcasts en partes. Cada módulo sumó dos actividades interactivas y un foro de práctica.",
        },
        {
          titulo: "Montaje en el LMS merahki.ai",
          texto: "93 unidades en ocho secciones, con inscripción por invitación, formulario de caracterización y libertad para empezar por cualquier módulo.",
        },
        {
          titulo: "Piloto y apertura",
          texto: "Un piloto con unos 50 perfiles clave desde marzo de 2026 y, desde junio, la apertura a la base de participantes de la fundación.",
        },
        {
          titulo: "Seguimiento por correo",
          texto: "Una hoja con el avance de cada participante, módulo por módulo. La fundación recibió 24 envíos entre mayo y diciembre de 2026.",
        },
      ],
    },
    servicios: {
      titulo: "Cuenta Conmigo combina cuatro servicios de merahki.ai, con las credenciales en preparación",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Diseño instruccional de cinco módulos",
          texto: "Objetivo, temas, actividades y foro por módulo, a partir del material de la fundación. El equipo de la fundación revisó los cinco módulos.",
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Videos con preguntas y actividades",
          texto: "Preguntas dentro de los videos y dos actividades interactivas por módulo para practicar con situaciones del hospital.",
        },
        {
          servicio: "lms",
          titulo: "Formación en el LMS merahki.ai",
          texto: "Inscripción por invitación, acompañamiento por correo y WhatsApp y capacidad para atender hasta 450 participantes al mes.",
        },
        {
          servicio: "credenciales-pok",
          titulo: "Siete credenciales en preparación",
          texto: "La fundación y merahki.ai acordaron siete credenciales con POK: inscripción, una por módulo y la formación completa.",
        },
      ],
    },
    resultados: {
      titulo: "31 personas completaron los cinco módulos y la fundación recibe el avance de cada una",
      items: [
        { valor: "+100", etiqueta: "personas de la base de la fundación entraron a la formación", fuente: "Seguimiento de participantes, 4-dic-2026" },
        { valor: "47", etiqueta: "completaron al menos un módulo", fuente: "Seguimiento de participantes, 4-dic-2026" },
        { valor: "31", etiqueta: "completaron los cinco módulos", fuente: "Seguimiento de participantes, 4-dic-2026" },
        { valor: "24", etiqueta: "envíos de seguimiento a la fundación entre mayo y diciembre", fuente: "Registro de envíos de seguimiento, 4-dic-2026" },
      ],
    },
    preguntas: [
      {
        q: "¿Qué hizo merahki.ai y qué hizo la fundación?",
        a: "La fundación entregó el contenido de los cinco módulos y decide quién participa y en qué ruta. merahki.ai diseñó la formación, la montó en el LMS merahki.ai, acompaña a los participantes y envía el seguimiento.",
      },
      {
        q: "¿Por qué hay tres rutas?",
        a: "La fundación definió tres metas para sus participantes. La ruta 1 pide los cinco módulos, la ruta 2 tres y la ruta 3 uno. La fundación asigna la ruta de cada persona.",
      },
      {
        q: "¿Cuándo cuenta un módulo como completo?",
        a: "Cuando la persona termina las unidades de estudio del módulo y participa en su foro. Con esa regla se arma el seguimiento que recibe la fundación.",
      },
      {
        q: "¿El proyecto sigue en curso?",
        a: "Sí. El contrato va hasta enero de 2027. La fundación y merahki.ai preparan las credenciales con POK y conversan sobre convertir la formación en una academia permanente.",
      },
    ],
    resumen: "Formación virtual Cuenta Conmigo en el LMS merahki.ai: cinco módulos y +100 participantes, 31 de ellos con los cinco completos.",
  },
  en: {
    seo: {
      title: "Operación Sonrisa case: the Cuenta Conmigo online program on the merahki.ai LMS | merahki.ai",
      description:
        "merahki.ai designed and runs the Cuenta Conmigo online program of Fundación Operación Sonrisa: five modules on the merahki.ai LMS, 100+ participants, 31 who completed all five modules, and each person's progress sent to the foundation.",
    },
    titulo: "Operación Sonrisa trains 100+ people in humanized health care with an online program by merahki.ai",
    subtitulo:
      "merahki.ai designed the five Cuenta Conmigo modules, runs them on the merahki.ai LMS and sends the foundation each participant's progress. 31 people have completed all five modules.",
    puntos: ["Fundación Operación Sonrisa Colombia", "Five modules and three routes on the merahki.ai LMS", "31 people completed all five modules"],
    situacion: {
      titulo: "Operación Sonrisa wanted an online program to complement its Cuenta Conmigo workshops",
      texto:
        "The foundation trains health staff, artists and volunteers in the humanized care of patients with cleft lip or cleft palate. It wanted an online program that deepens and certifies what it teaches in its in-person workshops.",
      obstaculos: [
        {
          titulo: "The material was for reading and watching",
          texto: "Each module arrived as a document, a video and a podcast from the foundation. Every planned activity was reading or watching.",
        },
        {
          titulo: "Each participant had a different goal",
          texto: "The foundation set three routes: all five modules, three modules or one. The foundation assigns each person's route in its own lists.",
        },
        {
          titulo: "Certifying meant knowing who moves forward",
          texto: "To certify, the foundation needs to know which modules and forums each person finished and compare that with the route it assigned.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai turned the foundation's material into five modules with practice and tracking",
      items: [
        {
          titulo: "Workshops and assessment",
          texto: "Two design workshops with the foundation's team in October 2025 and a report with the learning path, the gamification and the evaluation plan.",
        },
        {
          titulo: "Five modules built for practice",
          texto: "Videos were split by topic with embedded questions and podcasts into parts. Each module added two interactive activities and a practice forum.",
        },
        {
          titulo: "Setup on the merahki.ai LMS",
          texto: "93 units in eight sections, with enrollment by invitation, an intake form and the freedom to start with any module.",
        },
        {
          titulo: "Pilot and launch",
          texto: "A pilot with about 50 key profiles from March 2026 and, from June, the launch to the foundation's participant base.",
        },
        {
          titulo: "Tracking by email",
          texto: "A sheet with each participant's progress, module by module. The foundation received 24 tracking emails between May and December 2026.",
        },
      ],
    },
    servicios: {
      titulo: "Cuenta Conmigo combines four merahki.ai services, with the credentials in preparation",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Instructional design of five modules",
          texto: "Objective, topics, activities and forum for each module, built from the foundation's material. The foundation's team reviewed all five modules.",
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Videos with questions and activities",
          texto: "Questions inside the videos and two interactive activities per module to practice with hospital situations.",
        },
        {
          servicio: "lms",
          titulo: "Program on the merahki.ai LMS",
          texto: "Enrollment by invitation, support by email and WhatsApp, and capacity for up to 450 participants a month.",
        },
        {
          servicio: "credenciales-pok",
          titulo: "Seven credentials in preparation",
          texto: "The foundation and merahki.ai agreed on seven credentials with POK: enrollment, one per module and the full program.",
        },
      ],
    },
    resultados: {
      titulo: "31 people completed all five modules and the foundation receives each person's progress",
      items: [
        { valor: "100+", etiqueta: "people from the foundation's base joined the program", fuente: "Participant tracking sheet, Dec 4, 2026" },
        { valor: "47", etiqueta: "completed at least one module", fuente: "Participant tracking sheet, Dec 4, 2026" },
        { valor: "31", etiqueta: "completed all five modules", fuente: "Participant tracking sheet, Dec 4, 2026" },
        { valor: "24", etiqueta: "tracking emails sent to the foundation from May to December", fuente: "Tracking email log, Dec 4, 2026" },
      ],
    },
    preguntas: [
      {
        q: "What did merahki.ai do and what did the foundation do?",
        a: "The foundation provided the content of the five modules and decides who takes part and on which route. merahki.ai designed the program, set it up on the merahki.ai LMS, supports the participants and sends the tracking.",
      },
      {
        q: "Why are there three routes?",
        a: "The foundation set three goals for its participants. Route 1 requires all five modules, route 2 three and route 3 one. The foundation assigns each person's route.",
      },
      {
        q: "When does a module count as complete?",
        a: "When the person finishes the module's study units and takes part in its forum. The tracking the foundation receives is built on that rule.",
      },
      {
        q: "Is the project still running?",
        a: "Yes. The contract runs until January 2027. The foundation and merahki.ai are preparing the credentials with POK and discussing turning the program into a permanent academy.",
      },
    ],
    resumen: "Cuenta Conmigo online program on the merahki.ai LMS: five modules and 100+ participants, 31 of whom have completed all five.",
  },
};
