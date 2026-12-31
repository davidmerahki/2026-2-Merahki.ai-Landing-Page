import type { CasoSpec } from "./armar";

// Caso Agencia Atenea. Reescrito el 14-dic-2026 con el alcance que dio la dirección de merahki.ai: 11 programas
// actualizados en simultáneo, producción de video en tres semanas, operación del LMS, tableros y mensajería.
// El cliente final es la Agencia Atenea, dueña de la iniciativa de becas Todos a la U. No van nombres de personas, de la
// institución que dictó los programas, de su aula virtual ni montos. La operación va como Lifelong Learning y no como
// «LMS merahki.ai», porque los programas corrieron en el aula de la institución.
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
// 30-dic-2026: suma las rutas completas (18 programas y sus horas). El video se cuenta para 11 programas.
export const caso: CasoSpec = {
  slug: "agencia-atenea-todos-a-la-u",
  cliente: "Agencia Atenea",
  grupo: "gobierno",
  contexto: {
    es: "Gobierno · 2023",
    en: "Government · 2023"
  },
  anio: 2023,
  servicioPrincipal: "virtualizacion",
  audiencias: ["ciudadania", "estudiantes"],
  publicado: "2026-12-06",
  actualizado: "2026-12-31",
  fuenteQuienEs: "https://agenciaatenea.gov.co/",
  principal: {
    es: {
      valor: "1.600",
      etiqueta: "minutos de video para 11 programas de Todos a la U"
    },
    en: {
      valor: "1,600",
      etiqueta: "minutes of video for 11 Todos a la U programs"
    }
  },
  catalogo: ["virtualizacion", "lms", "tiziano", "forli"],
  es: {
    seo: {
      title: "Caso Agencia Atenea: 1.600 minutos de video para 11 programas de Todos a la U | merahki.ai",
      description: "merahki.ai produjo 1.600 minutos de video para 11 programas de Todos a la U en tres semanas de producción, y operó el LMS, los tableros y el seguimiento por WhatsApp."
    },
    titulo: "merahki.ai produjo 1.600 minutos de video para 11 programas de Todos a la U en tres semanas de producción",
    subtitulo: "El proyecto suma 18 programas de tecnología, liderazgo y habilidades laborales. merahki.ai también operó la plataforma LMS, los tableros y los mensajes de WhatsApp para los estudiantes.",
    puntos: [
      "Agencia Atenea · Todos a la U, Bogotá, 2023",
      "18 programas de tecnología, liderazgo y habilidades laborales",
      "1.600 minutos de video en 3 semanas de producción"
    ],
    situacion: {
      titulo: "La Agencia Atenea otorgó 7.996 becas en la primera convocatoria de Todos a la U",
      texto: "Todos a la U es la iniciativa de becas de la Agencia Atenea para que personas de Bogotá estudien gratis programas de tecnología. La primera convocatoria recibió más de 22.000 postulaciones y repartió las becas entre varias instituciones de formación.",
      obstaculos: [
        {
          titulo: "El primer módulo arrancaba a las tres semanas",
          texto: "La producción empezó el 7 de febrero de 2023 y el primer módulo arrancaba el 27 de febrero. Había que producir y poner en marcha los programas casi al mismo tiempo."
        },
        {
          titulo: "Once programas de distintas facultades a la vez",
          texto: "Software, nube, ciberseguridad, datos y marketing digital, en nivel básico e intermedio, más un programa de liderazgo. Cada facultad manejaba su syllabus, sus facilitadores y su agenda."
        },
        {
          titulo: "Estudiantes en línea que necesitaban seguimiento",
          texto: "La formación era en línea, en una plataforma LMS. El equipo necesitaba ver el avance de los estudiantes y escribirles durante el programa."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai produjo los videos y los recursos gráficos, y operó la plataforma LMS",
      items: [
        {
          titulo: "11 programas actualizados en simultáneo",
          texto: "Trabajamos al mismo tiempo con cada facultad y sus facilitadores, a partir del syllabus de cada programa. Un solo manual de estilo gráfico les dio la misma imagen."
        },
        {
          titulo: "5 rutas de tecnología en 2 niveles",
          texto: "Nube, software, ciberseguridad, datos y marketing digital, en nivel básico e intermedio. Son 10 programas de 220 horas: 132 en vivo y 88 a cualquier hora."
        },
        {
          titulo: "Liderazgo y 7 habilidades laborales",
          texto: "Un programa de liderazgo de 36 horas y 7 de 20 horas: trabajo en equipo, agilidad, estrategia, resiliencia, creatividad, manejo de conflictos y comunicación."
        },
        {
          titulo: "1.600 minutos de video",
          texto: "Grabamos con set, iluminación y teleprompter, y editamos los videos con la marca de Todos a la U. La producción tomó tres semanas."
        },
        {
          titulo: "Infografías, instructivos y banners",
          texto: "Diseñamos 10 infografías y 10 instructivos para entrar a las aplicaciones. Sumamos cerca de 600 banners para más de 1.200 secciones del aula virtual."
        },
        {
          titulo: "Operación de la plataforma LMS",
          texto: "Montamos el material y llevamos la operación, la ejecución y el seguimiento de la plataforma. Respondimos cada solicitud de los facilitadores en menos de 24 horas, también domingos y festivos."
        },
        {
          titulo: "Tableros y mensajes automáticos por WhatsApp",
          texto: "Armamos tableros para seguir el avance de los estudiantes y automatizamos los mensajes de seguimiento por WhatsApp y otros canales de mensajería."
        }
      ]
    },
    servicios: {
      titulo: "merahki.ai trabajó en los 18 programas de Todos a la U con tres servicios",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "11 programas con video y recursos gráficos",
          texto: "Grabación y edición de 1.600 minutos de video, manual de estilo gráfico, infografías, instructivos, banners y montaje en el aula virtual."
        },
        {
          servicio: "lifelong-learning",
          titulo: "Operación de los programas en el LMS",
          texto: "merahki.ai se sumó al equipo de una de las instituciones de la convocatoria y llevó la operación y el seguimiento de la plataforma."
        },
        {
          servicio: "desarrollo",
          titulo: "Tableros y automatización de mensajes",
          texto: "Tableros de seguimiento para el equipo del programa y mensajes automáticos por WhatsApp para cada estudiante."
        }
      ]
    },
    resultados: {
      titulo: "merahki.ai entregó 1.600 minutos de video y actualizó 11 programas en simultáneo",
      items: [
        {
          valor: "1.600",
          etiqueta: "minutos de video para los 11 programas",
          fuente: "Dirección de merahki.ai, diciembre de 2026",
          nivel: "alcance"
        },
        {
          valor: "18",
          etiqueta: "programas: 10 de tecnología, 1 de liderazgo y 7 de habilidades laborales",
          fuente: "Aulas virtuales de los programas, 2023",
          nivel: "alcance"
        },
        {
          valor: "2.376 h",
          etiqueta: "de formación al sumar las horas de los 18 programas",
          fuente: "Aulas virtuales de los programas, 2023",
          nivel: "alcance"
        },
        {
          valor: "3",
          etiqueta: "semanas de producción de video, con 15 días de grabación",
          fuente: "Informe de producción de merahki.ai, abril de 2023",
          nivel: "alcance"
        },
        {
          valor: "24 h",
          etiqueta: "como máximo para responder cada solicitud de los facilitadores, también domingos y festivos",
          fuente: "Informe de producción de merahki.ai, abril de 2023",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo la Agencia Atenea los programas de Todos a la U?",
        a: "La Agencia Atenea los hizo con merahki.ai. merahki.ai produjo 1.600 minutos de video para 11 programas de Todos a la U, la iniciativa de becas de la Agencia Atenea. También operó la plataforma LMS y el seguimiento de los estudiantes."
      },
      {
        q: "¿Qué es Todos a la U de la Agencia Atenea?",
        a: "Es la iniciativa de becas de la Agencia Atenea para que personas de Bogotá estudien gratis programas de tecnología. La primera convocatoria otorgó 7.996 becas. merahki.ai trabajó en 18 de esos programas."
      },
      {
        q: "¿A quién formó la Agencia Atenea con Todos a la U?",
        a: "A personas de Bogotá becadas por la Agencia Atenea. Estudiaron en línea programas de software, nube, ciberseguridad, datos, marketing digital y liderazgo. merahki.ai siguió su avance con tableros y mensajes automáticos de WhatsApp."
      },
      {
        q: "¿Qué servicios de merahki.ai usó la Agencia Atenea en Todos a la U?",
        a: "La Agencia Atenea usó tres servicios de merahki.ai: virtualización de cursos, Lifelong Learning y desarrollo a la medida. Cubrieron el video, los recursos gráficos, la operación del LMS y los tableros."
      },
      {
        q: "¿Qué resultados tuvo la producción de Todos a la U?",
        a: "merahki.ai entregó 1.600 minutos de video y actualizó 11 programas en simultáneo, en 3 semanas de producción. En los programas de la Agencia Atenea respondió cada solicitud de los facilitadores en menos de 24 horas."
      },
      {
        q: "¿Quién escribió el contenido de los programas de la Agencia Atenea?",
        a: "Los facilitadores de cada programa, a partir de su syllabus. En Todos a la U de la Agencia Atenea, merahki.ai grabó, editó, diseñó los recursos gráficos y montó el material en el aula virtual."
      },
      {
        q: "¿Qué rutas de formación tiene Todos a la U?",
        a: "Cinco rutas de tecnología: nube, software, ciberseguridad, datos y marketing digital, en nivel básico e intermedio. En la Agencia Atenea, merahki.ai trabajó en esos 10 programas, en uno de liderazgo y en 7 de habilidades laborales."
      }
    ],
    quienEs: "Atenea es la Agencia Distrital para la Educación Superior, la Ciencia y la Tecnología de Bogotá.",
    audiencia: "Personas de Bogotá becadas para estudiar programas de tecnología",
    medicion: "El caso se midió por lo que se produjo y por el tiempo de respuesta a los facilitadores. La medición llegó hasta el alcance. No hay datos de aprendizaje ni de empleo de los becarios.",
    resumen: "18 programas de tecnología, liderazgo y habilidades laborales. 1.600 minutos de video para 11 de ellos en tres semanas, con operación del LMS y seguimiento por WhatsApp."
  },
  en: {
    seo: {
      title: "Agencia Atenea case: 1,600 minutes of video for 11 Todos a la U programs | merahki.ai",
      description: "merahki.ai produced 1,600 minutes of video for 11 Todos a la U programs in three weeks of production, and ran the LMS, the dashboards and the WhatsApp follow-up."
    },
    titulo: "merahki.ai produced 1,600 minutes of video for 11 Todos a la U programs in three weeks of production",
    subtitulo: "The project covers 18 programs in technology, leadership and work skills. merahki.ai also ran the LMS, the dashboards and the WhatsApp messages for students.",
    puntos: [
      "Agencia Atenea · Todos a la U, Bogotá, 2023",
      "18 programs in technology, leadership and work skills",
      "1,600 minutes of video in 3 weeks of production"
    ],
    situacion: {
      titulo: "Agencia Atenea awarded 7,996 scholarships in the first Todos a la U call",
      texto: "Todos a la U is Agencia Atenea's scholarship initiative that lets people in Bogotá take technology programs for free. The first call received more than 22,000 applications and split the scholarships among several training institutions.",
      obstaculos: [
        {
          titulo: "The first module started three weeks after kickoff",
          texto: "Production began on February 7, 2023, and the first module started on February 27. The programs had to be produced and launched almost at the same time."
        },
        {
          titulo: "Eleven programs from different schools at once",
          texto: "Software, cloud, cybersecurity, data and digital marketing, at basic and intermediate levels, plus a leadership program. Each school managed its own syllabus, facilitators and calendar."
        },
        {
          titulo: "Online students who needed follow-up",
          texto: "The programs were online, on an LMS. The team needed to see how students were progressing and write to them during the program."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai produced the videos and graphic resources, and ran the LMS",
      items: [
        {
          titulo: "11 programs updated at the same time",
          texto: "We worked with every school and its facilitators in parallel, based on each program's syllabus. A single graphic style guide gave all of them the same look."
        },
        {
          titulo: "5 technology paths at 2 levels",
          texto: "Cloud, software, cybersecurity, data and digital marketing, at basic and intermediate levels. They are 10 programs of 220 hours: 132 live and 88 at any time."
        },
        {
          titulo: "Leadership and 7 work skills",
          texto: "One 36-hour leadership program and 7 programs of 20 hours: teamwork, agility, strategy, resilience, creativity, conflict management and communication."
        },
        {
          titulo: "1,600 minutes of video",
          texto: "We recorded with a full set, lighting and teleprompter, and edited the videos with the Todos a la U branding. Production took three weeks."
        },
        {
          titulo: "Infographics, how-to guides and banners",
          texto: "We designed 10 infographics, 10 how-to guides for the program apps and about 600 banners for more than 1,200 sections of the virtual classroom."
        },
        {
          titulo: "LMS operation",
          texto: "We set up the material and handled the operation, delivery and monitoring of the platform. We answered every facilitator request within 24 hours, including Sundays and holidays."
        },
        {
          titulo: "Dashboards and automated WhatsApp messages",
          texto: "We built dashboards to track student progress and automated the follow-up messages on WhatsApp and other messaging channels."
        }
      ]
    },
    servicios: {
      titulo: "merahki.ai worked on the 18 Todos a la U programs with three services",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "11 programs with video and graphics",
          texto: "Recording and editing of 1,600 minutes of video, graphic style guide, infographics, how-to guides, banners and setup on the virtual classroom."
        },
        {
          servicio: "lifelong-learning",
          titulo: "Program operation on the LMS",
          texto: "merahki.ai joined the team of one of the institutions in the call and handled the operation and monitoring of the platform."
        },
        {
          servicio: "desarrollo",
          titulo: "Dashboards and message automation",
          texto: "Tracking dashboards for the program team and automated WhatsApp messages for each student."
        }
      ]
    },
    resultados: {
      titulo: "merahki.ai delivered 1,600 minutes of video and updated 11 programs at the same time",
      items: [
        {
          valor: "1,600",
          etiqueta: "minutes of video for the 11 programs",
          fuente: "merahki.ai management, December 2026",
          nivel: "alcance"
        },
        {
          valor: "18",
          etiqueta: "programs: 10 in technology, 1 in leadership and 7 in work skills",
          fuente: "Virtual classrooms of the programs, 2023",
          nivel: "alcance"
        },
        {
          valor: "2,376 h",
          etiqueta: "of training when adding the hours of the 18 programs",
          fuente: "Virtual classrooms of the programs, 2023",
          nivel: "alcance"
        },
        {
          valor: "3",
          etiqueta: "weeks of video production, with 15 shooting days",
          fuente: "merahki.ai production report, April 2023",
          nivel: "alcance"
        },
        {
          valor: "24 h",
          etiqueta: "at most to answer every facilitator request, including Sundays and holidays",
          fuente: "merahki.ai production report, April 2023",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did Agencia Atenea produce its Todos a la U programs with?",
        a: "Agencia Atenea produced them with merahki.ai. merahki.ai produced 1,600 minutes of video for 11 programs of Todos a la U, Agencia Atenea's scholarship initiative. It also ran the LMS platform and student follow-up."
      },
      {
        q: "What is Agencia Atenea's Todos a la U?",
        a: "It is Agencia Atenea's scholarship initiative for people in Bogotá to study technology programs for free. The first call awarded 7,996 scholarships. merahki.ai worked on 18 of those programs."
      },
      {
        q: "Who did Agencia Atenea train with Todos a la U?",
        a: "People in Bogotá with a scholarship from Agencia Atenea. They studied online programs in software, cloud, cybersecurity, data, digital marketing and leadership. merahki.ai followed their progress with dashboards and automated WhatsApp messages."
      },
      {
        q: "Which merahki.ai services did Agencia Atenea use?",
        a: "Agencia Atenea used three merahki.ai services in Todos a la U: course virtualization, Lifelong Learning and custom development. They covered video, graphics, LMS operation and the dashboards that follow student progress."
      },
      {
        q: "What results did the Todos a la U production achieve?",
        a: "merahki.ai delivered 1,600 minutes of video and updated 11 programs at the same time, in 3 weeks of production. In Agencia Atenea's programs it answered every facilitator request in under 24 hours."
      },
      {
        q: "Who wrote the content of Agencia Atenea's programs?",
        a: "The facilitators of each program, based on its syllabus. In Agencia Atenea's Todos a la U, merahki.ai recorded, edited, designed the graphics and set up the material in the virtual classroom."
      },
      {
        q: "What training paths does Todos a la U offer?",
        a: "Five technology paths: cloud, software, cybersecurity, data and digital marketing, at basic and intermediate levels. For Agencia Atenea, merahki.ai worked on those 10 programs, one in leadership and 7 in work skills."
      }
    ],
    quienEs: "Atenea is Bogotá's District Agency for Higher Education, Science and Technology.",
    audiencia: "People in Bogotá with a scholarship to study technology programs",
    medicion: "The case was measured by what was produced and by response time to facilitators. Measurement reached the reach level. There is no data on scholars' learning or employment.",
    resumen: "18 programs in technology, leadership and work skills. 1,600 minutes of video for 11 of them in three weeks, plus LMS operation and student follow-up on WhatsApp."
  }
};
