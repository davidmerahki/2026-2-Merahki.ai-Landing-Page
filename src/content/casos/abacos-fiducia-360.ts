import type { CasoSpec } from "./armar";

// Caso Fundación Ábacos (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/abacos-fiducia-360.md
// Solo el cliente final: no se nombra a la universidad que contrató a merahki.ai ni a la Escuela Judicial.
export const caso: CasoSpec = {
  slug: "abacos-fiducia-360",
  cliente: "Fundación Ábacos",
  grupo: "fundaciones",
  contexto: { es: "Fundaciones · 2026", en: "Foundations · 2026" },
  anio: 2026,
  servicioPrincipal: "virtualizacion",
  es: {
    seo: {
      title: "Caso Fundación Ábacos: Fiducia 360, programa de fiducia inmobiliaria para jueces | merahki.ai",
      description:
        "merahki.ai produjo y operó Fiducia 360, el programa de la Fundación Ábacos en fiducia inmobiliaria para jueces y magistrados: cinco sesiones en vivo con diez expertos, curso en el LMS merahki.ai, guía académica de 74 páginas y 28 certificados.",
    },
    titulo: "merahki.ai produjo el programa de fiducia inmobiliaria de la Fundación Ábacos para jueces, en el que se certificaron 28 participantes",
    subtitulo:
      "merahki.ai produjo y transmitió las cinco sesiones en vivo, montó el curso en el LMS merahki.ai y entregó videos, podcasts, infografías y la guía académica. 28 participantes se certificaron.",
    puntos: ["Fundación Ábacos · jueces y magistrados de la jurisdicción civil", "5 sesiones en vivo con 10 expertos invitados", "28 participantes certificados en 2026"],
    situacion: {
      titulo: "La Fundación Ábacos quería actualizar a jueces y magistrados en fiducia inmobiliaria",
      texto:
        "Cerca de cuatro de cada cinco proyectos inmobiliarios en Colombia se estructuran con una fiducia, según los expertos del programa. Cuando un proyecto falla, la controversia llega a un juez civil.",
      obstaculos: [
        {
          titulo: "Una norma recién expedida",
          texto: "El Decreto 510 de 2026 reglamentó los negocios fiduciarios en mayo, menos de tres meses antes de la primera sesión.",
        },
        {
          titulo: "Diez expertos en cinco sesiones",
          texto: "Cada sesión reunía a los profesores con dos expertos invitados. Lo que dijeran tenía que quedar en piezas para consultar después.",
        },
        {
          titulo: "Funcionarios en ejercicio",
          texto: "Los participantes son jueces y magistrados en ejercicio. El programa combinó sesiones en vivo de 90 minutos, los martes a las 6 de la tarde, con material en línea.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai produjo el programa completo, de la plataforma a la guía académica",
      items: [
        {
          titulo: "Identidad y plataforma",
          texto: "Identidad visual Fiducia 360, curso en el LMS merahki.ai, manual de acceso, correos de bienvenida y mensajes por WhatsApp a los participantes.",
        },
        {
          titulo: "Videos antes de empezar",
          texto: "Un video de bienvenida y uno de introducción para cada sesión, seis en total.",
        },
        {
          titulo: "Cinco sesiones en vivo",
          texto: "merahki.ai produjo y transmitió las cinco sesiones, del 4 de agosto al 1 de septiembre de 2026, y entregó sus grabaciones.",
        },
        {
          titulo: "Podcasts e infografías",
          texto: "Diez podcasts de conversación con los expertos invitados y siete infografías con los temas centrales de las sesiones.",
        },
        {
          titulo: "Métricas y guía académica",
          texto: "Un informe de métricas del curso y una guía académica de 74 páginas: el escrito de los profesores y una parte de consulta rápida.",
        },
      ],
    },
    servicios: {
      titulo: "Fiducia 360 usó la virtualización de cursos y el LMS de merahki.ai",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Producción del programa",
          texto: "Seis videos, diez podcasts, siete infografías y la producción y transmisión de las cinco sesiones, con la identidad Fiducia 360.",
        },
        {
          servicio: "lms",
          titulo: "Curso en el LMS merahki.ai",
          texto: "Inscripción, acceso, materiales de cada sesión y métricas de participación por actividad y por sesión.",
        },
        {
          servicio: "virtualizacion",
          titulo: "Guía académica de 74 páginas",
          texto: "Edición y diagramación del escrito de los profesores, con ruta de lectura, tablas de consulta y preguntas para la reflexión.",
        },
      ],
    },
    resultados: {
      titulo: "28 participantes se certificaron con asistencia a por lo menos cuatro de cinco sesiones",
      items: [
        { valor: "28", etiqueta: "participantes certificados", fuente: "Métricas del curso, corte 10-sep-2026" },
        { valor: "44", etiqueta: "personas distintas asistieron a las sesiones 2 a 5", fuente: "Métricas del curso, corte 10-sep-2026" },
        { valor: "10", etiqueta: "expertos invitados en cinco sesiones en vivo", fuente: "Programa de sesiones Fiducia 360, 2026" },
        { valor: "74", etiqueta: "páginas de la guía académica final", fuente: "Guía académica Fiducia 360, octubre de 2026" },
      ],
    },
    preguntas: [
      {
        q: "¿Quién escribió el contenido?",
        a: "Los profesores del programa y los expertos invitados. merahki.ai produjo las piezas a partir de sus sesiones y de su escrito, y editó la guía sin cambiar el texto de los profesores.",
      },
      {
        q: "¿Cómo se obtenía el certificado?",
        a: "Con asistencia a por lo menos cuatro de las cinco sesiones en vivo, es decir el 80 % del programa.",
      },
      {
        q: "¿Qué contiene la guía académica?",
        a: "Tiene dos partes. La primera es el escrito de los profesores. La segunda es una consulta rápida con ruta de lectura, tablas, preguntas para la reflexión y la relación de materiales.",
      },
      {
        q: "¿Pueden producir un programa así para otra organización?",
        a: "Sí. Producimos las sesiones en vivo, las piezas del curso y la plataforma, con el contenido que entregan los expertos de la organización.",
      },
    ],
    resumen: "Programa de fiducia inmobiliaria para jueces y magistrados: cinco sesiones en vivo con diez expertos, 28 certificados y una guía de 74 páginas.",
  },
  en: {
    seo: {
      title: "Fundación Ábacos case: Fiducia 360, a real estate trust program for judges | merahki.ai",
      description:
        "merahki.ai produced and ran Fiducia 360, Fundación Ábacos's program on real estate trusts for judges and magistrates: five live sessions with ten experts, a course on the merahki.ai LMS, a 74-page academic guide and 28 certificates.",
    },
    titulo: "merahki.ai produced Fundación Ábacos's real estate trust program for judges, in which 28 participants were certified",
    subtitulo:
      "merahki.ai produced and streamed the five live sessions, set up the course on the merahki.ai LMS and delivered videos, podcasts, infographics and the academic guide. 28 participants were certified.",
    puntos: ["Fundación Ábacos · civil court judges and magistrates", "5 live sessions with 10 guest experts", "28 participants certified in 2026"],
    situacion: {
      titulo: "Fundación Ábacos wanted to update judges and magistrates on real estate trusts",
      texto:
        "About four in five real estate projects in Colombia are structured through a trust, according to the program's experts. When a project fails, the dispute reaches a civil judge.",
      obstaculos: [
        {
          titulo: "A brand-new regulation",
          texto: "Decree 510 of 2026 regulated trust business in May, less than three months before the first session.",
        },
        {
          titulo: "Ten experts in five sessions",
          texto: "Each session brought the professors together with two guest experts. What they said had to become material participants could consult later.",
        },
        {
          titulo: "Sitting judges",
          texto: "The participants are sitting judges and magistrates. The program combined 90-minute live sessions, on Tuesdays at 6 p.m., with online material.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai produced the whole program, from the platform to the academic guide",
      items: [
        {
          titulo: "Identity and platform",
          texto: "The Fiducia 360 visual identity, the course on the merahki.ai LMS, an access manual, welcome emails and WhatsApp messages to participants.",
        },
        {
          titulo: "Videos before the start",
          texto: "A welcome video and an introduction video for each session, six in total.",
        },
        {
          titulo: "Five live sessions",
          texto: "merahki.ai produced and streamed the five sessions, from August 4 to September 1, 2026, and delivered their recordings.",
        },
        {
          titulo: "Podcasts and infographics",
          texto: "Ten podcasts of conversations with the guest experts and seven infographics on the core topics of the sessions.",
        },
        {
          titulo: "Metrics and academic guide",
          texto: "A course metrics report and a 74-page academic guide: the professors' text plus a quick-reference section.",
        },
      ],
    },
    servicios: {
      titulo: "Fiducia 360 used merahki.ai course virtualization and the merahki.ai LMS",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Program production",
          texto: "Six videos, ten podcasts, seven infographics and the production and streaming of the five sessions, with the Fiducia 360 identity.",
        },
        {
          servicio: "lms",
          titulo: "Course on the merahki.ai LMS",
          texto: "Enrollment, access, materials for each session and participation metrics by activity and by session.",
        },
        {
          servicio: "virtualizacion",
          titulo: "74-page academic guide",
          texto: "Editing and layout of the professors' text, with a reading path, reference tables and reflection questions.",
        },
      ],
    },
    resultados: {
      titulo: "28 participants were certified after attending at least four of the five sessions",
      items: [
        { valor: "28", etiqueta: "certified participants", fuente: "Course metrics, Sep 10, 2026" },
        { valor: "44", etiqueta: "different people attended sessions 2 to 5", fuente: "Course metrics, Sep 10, 2026" },
        { valor: "10", etiqueta: "guest experts across five live sessions", fuente: "Fiducia 360 session program, 2026" },
        { valor: "74", etiqueta: "pages in the final academic guide", fuente: "Fiducia 360 academic guide, October 2026" },
      ],
    },
    preguntas: [
      {
        q: "Who wrote the content?",
        a: "The program's professors and the guest experts. merahki.ai produced the materials from their sessions and their text, and edited the guide without changing the professors' text.",
      },
      {
        q: "How did participants earn the certificate?",
        a: "By attending at least four of the five live sessions, which is 80% of the program.",
      },
      {
        q: "What is in the academic guide?",
        a: "It has two parts. The first is the professors' text. The second is a quick-reference section with a reading path, tables, reflection questions and the list of materials.",
      },
      {
        q: "Can you produce a program like this for another organization?",
        a: "Yes. We produce the live sessions, the course materials and the platform, with the content the organization's experts provide.",
      },
    ],
    resumen: "Real estate trust program for judges and magistrates: five live sessions with ten experts, 28 certificates and a 74-page guide.",
  },
};
