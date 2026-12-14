import type { CasoSpec } from "./armar";

// Caso Agencia Atenea. Reescrito el 14-dic-2026 con el alcance que dio la dirección de merahki.ai: 11 programas
// actualizados en simultáneo, producción de video en tres semanas, operación del LMS, tableros y mensajería.
// El cliente final es la Agencia Atenea, dueña de la iniciativa de becas Todos a la U. No van nombres de personas, de la
// institución que dictó los programas, de su aula virtual ni montos. La operación va como Lifelong Learning y no como
// «LMS merahki.ai», porque los programas corrieron en el aula de la institución.
export const caso: CasoSpec = {
  slug: "agencia-atenea-todos-a-la-u",
  cliente: "Agencia Atenea",
  grupo: "gobierno",
  contexto: {
    es: "Gobierno · 2023",
    en: "Government · 2023",
  },
  anio: 2023,
  servicioPrincipal: "virtualizacion",
  es: {
    seo: {
      title: "Caso Agencia Atenea: 1.600 minutos de video para 11 programas de Todos a la U | merahki.ai",
      description:
        "merahki.ai produjo 1.600 minutos de video para 11 programas de Todos a la U en tres semanas de producción, y operó el LMS, los tableros y el seguimiento por WhatsApp.",
    },
    titulo: "merahki.ai produjo 1.600 minutos de video para 11 programas de Todos a la U en tres semanas de producción",
    subtitulo:
      "merahki.ai actualizó en simultáneo 11 programas de distintas facultades. También operó la plataforma LMS, los tableros de seguimiento y los mensajes automáticos de WhatsApp para los estudiantes.",
    puntos: [
      "Agencia Atenea · Todos a la U, Bogotá, 2023",
      "11 programas de distintas facultades en simultáneo",
      "Producción, operación del LMS y seguimiento de estudiantes",
    ],
    situacion: {
      titulo: "La Agencia Atenea otorgó 7.996 becas en la primera convocatoria de Todos a la U",
      texto:
        "Todos a la U es la iniciativa de becas de la Agencia Atenea para que personas de Bogotá estudien gratis programas de tecnología. La primera convocatoria recibió más de 22.000 postulaciones y repartió las becas entre varias instituciones de formación.",
      obstaculos: [
        {
          titulo: "El primer módulo arrancaba a las tres semanas",
          texto:
            "La producción empezó el 7 de febrero de 2023 y el primer módulo arrancaba el 27 de febrero. Había que producir y poner en marcha los programas casi al mismo tiempo.",
        },
        {
          titulo: "Once programas de distintas facultades a la vez",
          texto:
            "Software, nube, ciberseguridad, datos y marketing digital, en nivel básico e intermedio, más un programa de liderazgo. Cada facultad manejaba su syllabus, sus facilitadores y su agenda.",
        },
        {
          titulo: "Estudiantes en línea que necesitaban seguimiento",
          texto:
            "La formación era en línea, en una plataforma LMS. El equipo necesitaba ver el avance de los estudiantes y escribirles durante el programa.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai produjo los videos y los recursos gráficos, y operó la plataforma LMS",
      items: [
        {
          titulo: "11 programas actualizados en simultáneo",
          texto:
            "Trabajamos al mismo tiempo con cada facultad y sus facilitadores, a partir del syllabus de cada programa. Un solo manual de estilo gráfico les dio la misma imagen.",
        },
        {
          titulo: "1.600 minutos de video",
          texto:
            "Grabamos con set, iluminación y teleprompter, y editamos los videos con la marca de Todos a la U. La producción tomó tres semanas.",
        },
        {
          titulo: "Infografías, instructivos y banners",
          texto:
            "Diseñamos 10 infografías y 10 instructivos para entrar a las aplicaciones. Sumamos cerca de 600 banners para más de 1.200 secciones del aula virtual.",
        },
        {
          titulo: "Operación de la plataforma LMS",
          texto:
            "Montamos el material y llevamos la operación, la ejecución y el seguimiento de la plataforma. Respondimos cada solicitud de los facilitadores en menos de 24 horas, también domingos y festivos.",
        },
        {
          titulo: "Tableros y mensajes automáticos por WhatsApp",
          texto:
            "Armamos tableros para seguir el avance de los estudiantes y automatizamos los mensajes de seguimiento por WhatsApp y otros canales de mensajería.",
        },
      ],
    },
    servicios: {
      titulo: "merahki.ai trabajó en Todos a la U con tres servicios",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "11 programas con video y recursos gráficos",
          texto:
            "Grabación y edición de 1.600 minutos de video, manual de estilo gráfico, infografías, instructivos, banners y montaje en el aula virtual.",
        },
        {
          servicio: "lifelong-learning",
          titulo: "Operación de los programas en el LMS",
          texto:
            "merahki.ai se sumó al equipo de una de las instituciones de la convocatoria y llevó la operación y el seguimiento de la plataforma.",
        },
        {
          servicio: "desarrollo",
          titulo: "Tableros y automatización de mensajes",
          texto:
            "Tableros de seguimiento para el equipo del programa y mensajes automáticos por WhatsApp para cada estudiante.",
        },
      ],
    },
    resultados: {
      titulo: "merahki.ai entregó 1.600 minutos de video y actualizó 11 programas en simultáneo",
      items: [
        {
          valor: "1.600",
          etiqueta: "minutos de video para los 11 programas",
          fuente: "Dirección de merahki.ai, diciembre de 2026",
        },
        {
          valor: "11",
          etiqueta: "programas de tecnología y liderazgo, en nivel básico e intermedio",
          fuente: "Informe de recursos de merahki.ai, agosto de 2023",
        },
        {
          valor: "3",
          etiqueta: "semanas de producción de video, con 15 días de grabación",
          fuente: "Informe de producción de merahki.ai, abril de 2023",
        },
        {
          valor: "24 h",
          etiqueta: "como máximo para responder cada solicitud de los facilitadores, también domingos y festivos",
          fuente: "Informe de producción de merahki.ai, abril de 2023",
        },
      ],
    },
    preguntas: [
      {
        q: "¿Quién escribió el contenido de los programas?",
        a: "Los facilitadores de cada programa, a partir de su syllabus. merahki.ai grabó, editó, diseñó los recursos gráficos y montó el material en el aula virtual.",
      },
      {
        q: "¿Cuánto tiempo tomó la producción?",
        a: "La producción de los videos tomó tres semanas, con 15 días de grabación. El trabajo siguió hasta agosto de 2023 con banners, instructivos e infografías.",
      },
      {
        q: "¿Cómo se hizo el seguimiento a los estudiantes?",
        a: "Con tableros que mostraban el avance en la plataforma y con mensajes automáticos por WhatsApp. merahki.ai también llevó la operación del LMS.",
      },
      {
        q: "¿Cómo se mantuvo una sola imagen en 11 programas?",
        a: "Con un manual de estilo gráfico hecho para Todos a la U. Define paleta, tipografías, estilo de imágenes y elementos gráficos, y se aplicó a los videos, banners, instructivos e infografías.",
      },
      {
        q: "¿Pueden producir varios programas al mismo tiempo para otra convocatoria?",
        a: "Sí. Grabamos, editamos, diseñamos los recursos gráficos, montamos los programas en el LMS y llevamos su operación y el seguimiento de los estudiantes. Trabajamos con el contenido de los expertos y las fechas de la convocatoria.",
      },
    ],
    resumen:
      "1.600 minutos de video para 11 programas en tres semanas de producción, con operación del LMS, tableros y seguimiento de estudiantes por WhatsApp.",
  },
  en: {
    seo: {
      title: "Agencia Atenea case: 1,600 minutes of video for 11 Todos a la U programs | merahki.ai",
      description:
        "merahki.ai produced 1,600 minutes of video for 11 Todos a la U programs in three weeks of production, and ran the LMS, the dashboards and the WhatsApp follow-up.",
    },
    titulo: "merahki.ai produced 1,600 minutes of video for 11 Todos a la U programs in three weeks of production",
    subtitulo:
      "merahki.ai updated 11 programs from different schools at the same time. It also ran the LMS, the tracking dashboards and the automated WhatsApp messages for students.",
    puntos: [
      "Agencia Atenea · Todos a la U, Bogotá, 2023",
      "11 programs from different schools at the same time",
      "Production, LMS operation and student follow-up",
    ],
    situacion: {
      titulo: "Agencia Atenea awarded 7,996 scholarships in the first Todos a la U call",
      texto:
        "Todos a la U is Agencia Atenea's scholarship initiative that lets people in Bogotá take technology programs for free. The first call received more than 22,000 applications and split the scholarships among several training institutions.",
      obstaculos: [
        {
          titulo: "The first module started three weeks after kickoff",
          texto:
            "Production began on February 7, 2023, and the first module started on February 27. The programs had to be produced and launched almost at the same time.",
        },
        {
          titulo: "Eleven programs from different schools at once",
          texto:
            "Software, cloud, cybersecurity, data and digital marketing, at basic and intermediate levels, plus a leadership program. Each school managed its own syllabus, facilitators and calendar.",
        },
        {
          titulo: "Online students who needed follow-up",
          texto:
            "The programs were online, on an LMS. The team needed to see how students were progressing and write to them during the program.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai produced the videos and graphic resources, and ran the LMS",
      items: [
        {
          titulo: "11 programs updated at the same time",
          texto:
            "We worked with every school and its facilitators in parallel, based on each program's syllabus. A single graphic style guide gave all of them the same look.",
        },
        {
          titulo: "1,600 minutes of video",
          texto:
            "We recorded with a full set, lighting and teleprompter, and edited the videos with the Todos a la U branding. Production took three weeks.",
        },
        {
          titulo: "Infographics, how-to guides and banners",
          texto:
            "We designed 10 infographics, 10 how-to guides for the program apps and about 600 banners for more than 1,200 sections of the virtual classroom.",
        },
        {
          titulo: "LMS operation",
          texto:
            "We set up the material and handled the operation, delivery and monitoring of the platform. We answered every facilitator request within 24 hours, including Sundays and holidays.",
        },
        {
          titulo: "Dashboards and automated WhatsApp messages",
          texto:
            "We built dashboards to track student progress and automated the follow-up messages on WhatsApp and other messaging channels.",
        },
      ],
    },
    servicios: {
      titulo: "merahki.ai worked on Todos a la U with three services",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "11 programs with video and graphics",
          texto:
            "Recording and editing of 1,600 minutes of video, graphic style guide, infographics, how-to guides, banners and setup on the virtual classroom.",
        },
        {
          servicio: "lifelong-learning",
          titulo: "Program operation on the LMS",
          texto:
            "merahki.ai joined the team of one of the institutions in the call and handled the operation and monitoring of the platform.",
        },
        {
          servicio: "desarrollo",
          titulo: "Dashboards and message automation",
          texto:
            "Tracking dashboards for the program team and automated WhatsApp messages for each student.",
        },
      ],
    },
    resultados: {
      titulo: "merahki.ai delivered 1,600 minutes of video and updated 11 programs at the same time",
      items: [
        {
          valor: "1,600",
          etiqueta: "minutes of video for the 11 programs",
          fuente: "merahki.ai management, December 2026",
        },
        {
          valor: "11",
          etiqueta: "technology and leadership programs, at basic and intermediate levels",
          fuente: "merahki.ai resources report, August 2023",
        },
        {
          valor: "3",
          etiqueta: "weeks of video production, with 15 shooting days",
          fuente: "merahki.ai production report, April 2023",
        },
        {
          valor: "24 h",
          etiqueta: "at most to answer every facilitator request, including Sundays and holidays",
          fuente: "merahki.ai production report, April 2023",
        },
      ],
    },
    preguntas: [
      {
        q: "Who wrote the program content?",
        a: "Each program's facilitators, based on their syllabus. merahki.ai recorded, edited, designed the graphic resources and set up the material on the virtual classroom.",
      },
      {
        q: "How long did production take?",
        a: "Video production took three weeks, with 15 shooting days. The work continued until August 2023 with banners, how-to guides and infographics.",
      },
      {
        q: "How were students followed up?",
        a: "With dashboards that showed progress on the platform and automated WhatsApp messages. merahki.ai also handled the operation of the LMS.",
      },
      {
        q: "How did 11 programs keep one look?",
        a: "With a graphic style guide made for Todos a la U. It sets the palette, typefaces, image style and graphic elements, and it was applied to the videos, banners, how-to guides and infographics.",
      },
      {
        q: "Can you produce several programs at the same time for another call?",
        a: "Yes. We record, edit, design the graphic resources, set up the programs on the LMS and handle their operation and student follow-up. We work with the experts' content and the call's dates.",
      },
    ],
    resumen:
      "1,600 minutes of video for 11 programs in three weeks of production, plus LMS operation, dashboards and student follow-up on WhatsApp.",
  },
};
