import type { CasoSpec } from "./armar";

// Caso DRC (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/drc-emprendimiento-y-empleabilidad.md
// Junta las filas soar[19] (Programa virtual de emprendimiento) y soar[24] (Programa de empleabilidad), las dos de 2023.
// Conteo en Drive: emprendimiento 11 videos con facilitadores y 7 animados (así lo dice el flujo del programa del DRC),
// empleabilidad 3 con facilitadores y 3 animados. Total 24, se publica «+20». La hoja dice 13 y 5. Los guiones son del DRC.
// El cliente se nombra «DRC» (patrón del logo) y la primera vez «Consejo Danés para Refugiados (DRC)».
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "drc-emprendimiento-y-empleabilidad",
  cliente: "DRC",
  grupo: "fundaciones",
  contexto: {
    es: "Fundaciones · 2023",
    en: "Foundations · 2023"
  },
  anio: 2023,
  servicioPrincipal: "virtualizacion",
  audiencias: ["ciudadania"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  fuenteQuienEs: "https://drc.ngo/about-us/",
  principal: {
    es: {
      valor: "+20",
      etiqueta: "videos de emprendimiento y empleo para personas migrantes"
    },
    en: {
      valor: "20+",
      etiqueta: "videos on entrepreneurship and employment for migrants"
    }
  },
  catalogo: ["virtualizacion", "lms", "credenciales-pok", "vasari"],
  es: {
    seo: {
      title: "Caso DRC: videos de dos programas virtuales para personas migrantes en Colombia | merahki.ai",
      description: "merahki.ai grabó, animó y editó +20 videos para los programas virtuales de emprendimiento y empleabilidad del Consejo Danés para Refugiados (DRC) en Colombia."
    },
    titulo: "El DRC enseña emprendimiento y empleo a personas migrantes en Colombia con +20 videos producidos por merahki.ai",
    subtitulo: "merahki.ai grabó, animó y editó los videos de dos programas virtuales del DRC. Incluyen casos dramatizados de buenas y malas prácticas en una entrevista y en un discurso de inversión.",
    puntos: [
      "DRC, Consejo Danés para Refugiados",
      "2 programas: emprendimiento y empleabilidad",
      "+20 videos grabados y animados en 2023"
    ],
    situacion: {
      titulo: "El DRC quería formar a personas migrantes en emprendimiento y empleo con programas virtuales",
      texto: "El Consejo Danés para Refugiados (DRC) atiende en Colombia a personas migrantes, refugiadas y de comunidades de acogida. En 2023 armó dos programas virtuales: uno de emprendimiento y otro de empleabilidad.",
      obstaculos: [
        {
          titulo: "Temas técnicos para cualquier participante",
          texto: "El programa de emprendimiento va de la mentalidad emprendedora al plan de inversión. Había que explicarlo claro a personas con contextos y estudios muy distintos."
        },
        {
          titulo: "Pensado para el celular",
          texto: "Cada módulo de emprendimiento dura máximo 30 minutos y se sigue desde el celular. Los videos tenían que entenderse en una pantalla pequeña."
        },
        {
          titulo: "Dos formatos que debían verse como uno",
          texto: "Unos videos se grababan con facilitadores y otros eran animados. Todos tenían que mantener la misma línea visual del DRC."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai grabó, animó y editó los videos de los dos programas en 2023",
      items: [
        {
          titulo: "Preproducción con los guiones del DRC",
          texto: "El DRC escribió los guiones de cada módulo. Preparamos el rodaje, el set y las piezas gráficas con la marca del DRC."
        },
        {
          titulo: "Grabación con facilitadores",
          texto: "Grabamos con facilitadores los módulos del programa de emprendimiento y la introducción del programa de empleabilidad."
        },
        {
          titulo: "Animaciones con voz en off",
          texto: "Animamos los temas más técnicos, como SCAMPER, objetivos SMART, plan financiero, derechos laborales y proceso de selección. Compusimos música original para tres animaciones de emprendimiento."
        },
        {
          titulo: "Casos dramatizados",
          texto: "Dramatizamos un discurso de inversión bien hecho y otro mal hecho, y la misma entrevista de trabajo sin preparación y con preparación."
        },
        {
          titulo: "Edición y entregas",
          texto: "Editamos cada video con la marca del DRC y lo entregamos en una versión en alta resolución y otra liviana. Ajustamos lo que pidió el DRC en cada ronda."
        }
      ]
    },
    servicios: {
      titulo: "El DRC usó la virtualización de merahki.ai en tres formatos de video",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Videos con facilitadores",
          texto: "Rodaje de los módulos con facilitadores y edición con la marca del DRC, listos para la plataforma de cada programa."
        },
        {
          servicio: "virtualizacion",
          titulo: "Animaciones de los temas técnicos",
          texto: "Videos animados con voz en off para explicar métodos y herramientas paso a paso."
        },
        {
          servicio: "virtualizacion",
          titulo: "Casos dramatizados",
          texto: "Buenas y malas prácticas actuadas, para que el participante vea el error y el acierto en la misma situación."
        }
      ]
    },
    resultados: {
      titulo: "El DRC recibió +20 videos para sus dos programas virtuales en 2023",
      items: [
        {
          valor: "+20",
          etiqueta: "videos grabados, animados y editados",
          fuente: "Entregables de los dos programas, 2023",
          nivel: "alcance"
        },
        {
          valor: "2",
          etiqueta: "programas virtuales: emprendimiento y empleabilidad",
          fuente: "Entregables de los dos programas, 2023",
          nivel: "alcance"
        },
        {
          valor: "8",
          etiqueta: "módulos de máximo 30 minutos en el programa de emprendimiento",
          fuente: "Flujo del programa de emprendimiento del DRC, 2023",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo el DRC los videos de sus programas de emprendimiento y empleo?",
        a: "El DRC los hizo con merahki.ai. merahki.ai grabó, animó y editó los videos de los dos programas. Los guiones y el diseño de cada programa son del DRC."
      },
      {
        q: "¿Qué son los programas de emprendimiento y empleabilidad del DRC?",
        a: "Son dos programas virtuales del DRC, el Consejo Danés para Refugiados. Uno acompaña a las personas a armar su negocio y otro a buscar empleo formal. merahki.ai produjo sus videos en 2023."
      },
      {
        q: "¿A quién formó el DRC con sus programas virtuales?",
        a: "A personas migrantes, refugiadas y de comunidades de acogida en Colombia. El DRC las atiende en el país. merahki.ai animó para ellas los temas más técnicos, como el plan financiero y los derechos laborales."
      },
      {
        q: "¿Qué servicios de merahki.ai usó el DRC?",
        a: "El DRC usó el servicio de virtualización de cursos de merahki.ai. Incluyó videos con facilitadores, animaciones de los temas técnicos y casos dramatizados de una entrevista de trabajo y de un discurso de inversión."
      },
      {
        q: "¿Qué resultados tuvieron los programas del DRC?",
        a: "El DRC recibió +20 videos para sus 2 programas virtuales en 2023. El de emprendimiento tiene 8 módulos de máximo 30 minutos. merahki.ai no tiene datos de participantes ni de empleos."
      },
      {
        q: "¿Por qué dramatizó merahki.ai buenas y malas prácticas?",
        a: "Porque ver el error y el acierto en la misma situación deja claro qué cambiar. Los videos del DRC muestran una entrevista sin preparación y otra con preparación. merahki.ai también dramatizó un discurso de inversión bien y mal hecho."
      }
    ],
    quienEs: "DRC, el Consejo Danés para Refugiados, es la ONG más grande de Dinamarca.",
    audiencia: "Personas migrantes, refugiadas y de comunidades de acogida en Colombia",
    medicion: "El caso se midió por lo que se produjo: videos, programas y módulos. La medición llegó hasta el alcance. No hay datos de participantes, de negocios creados ni de empleos.",
    resumen: "+20 videos grabados, animados y editados para sus programas de emprendimiento y empleabilidad para personas migrantes, refugiadas y de comunidades de acogida."
  },
  en: {
    seo: {
      title: "DRC case: videos for two online programs for migrants in Colombia | merahki.ai",
      description: "merahki.ai filmed, animated and edited 20+ videos for the online entrepreneurship and employability programs of the Danish Refugee Council (DRC) in Colombia."
    },
    titulo: "DRC teaches entrepreneurship and employability to migrants in Colombia with 20+ videos produced by merahki.ai",
    subtitulo: "merahki.ai filmed, animated and edited the videos for two DRC online programs. They include role-played good and bad practices in a job interview and an investment pitch.",
    puntos: [
      "DRC, Danish Refugee Council",
      "2 programs: entrepreneurship and employability",
      "20+ videos filmed and animated in 2023"
    ],
    situacion: {
      titulo: "DRC wanted to train migrants in entrepreneurship and employment with online programs",
      texto: "The Danish Refugee Council (DRC) serves migrants, refugees and host communities in Colombia. In 2023 it built two online programs: one on entrepreneurship and one on employability.",
      obstaculos: [
        {
          titulo: "Technical topics for every learner",
          texto: "The entrepreneurship program goes from an entrepreneurial mindset to an investment plan. It had to be clear for people with very different backgrounds and schooling."
        },
        {
          titulo: "Built for the phone",
          texto: "Each entrepreneurship module lasts 30 minutes at most and is taken on a phone. The videos had to work on a small screen."
        },
        {
          titulo: "Two formats that had to look like one",
          texto: "Some videos were filmed with facilitators and others were animated. All of them had to keep the same DRC look."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai filmed, animated and edited the videos for both programs in 2023",
      items: [
        {
          titulo: "Pre-production with DRC scripts",
          texto: "DRC wrote the scripts for each module. We planned the shoot, the set and the graphics with the DRC brand."
        },
        {
          titulo: "Filming with facilitators",
          texto: "We filmed the entrepreneurship modules with facilitators, plus the introduction to the employability program."
        },
        {
          titulo: "Animations with voice-over",
          texto: "We animated the most technical topics, such as SCAMPER, SMART goals, the financial plan, labor rights and the hiring process. We composed original music for three entrepreneurship animations."
        },
        {
          titulo: "Role-played cases",
          texto: "We role-played a good and a bad investment pitch, and the same job interview without and with preparation."
        },
        {
          titulo: "Editing and delivery",
          texto: "We edited each video with the DRC brand and delivered it in a high-resolution and a lightweight version. We made the changes DRC asked for in each round."
        }
      ]
    },
    servicios: {
      titulo: "DRC used merahki.ai course virtualization in three video formats",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Videos with facilitators",
          texto: "Filming of the modules with facilitators and editing with the DRC brand, ready for each program's platform."
        },
        {
          servicio: "virtualizacion",
          titulo: "Animations of technical topics",
          texto: "Animated videos with voice-over that explain methods and tools step by step."
        },
        {
          servicio: "virtualizacion",
          titulo: "Role-played cases",
          texto: "Good and bad practices acted out, so learners see the mistake and the right move in the same situation."
        }
      ]
    },
    resultados: {
      titulo: "DRC received 20+ videos for its two online programs in 2023",
      items: [
        {
          valor: "20+",
          etiqueta: "videos filmed, animated and edited",
          fuente: "Deliverables of both programs, 2023",
          nivel: "alcance"
        },
        {
          valor: "2",
          etiqueta: "online programs: entrepreneurship and employability",
          fuente: "Deliverables of both programs, 2023",
          nivel: "alcance"
        },
        {
          valor: "8",
          etiqueta: "modules of 30 minutes at most in the entrepreneurship program",
          fuente: "DRC entrepreneurship program flow, 2023",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did DRC make the videos for its entrepreneurship and employment programs with?",
        a: "DRC made them with merahki.ai. merahki.ai filmed, animated and edited the videos of the two programs. The scripts and the design of each program belong to DRC."
      },
      {
        q: "What are DRC's entrepreneurship and employability programs?",
        a: "They are two online programs by DRC, the Danish Refugee Council. One helps people set up their business and the other helps them look for formal employment. merahki.ai produced their videos in 2023."
      },
      {
        q: "Who did DRC train with its online programs?",
        a: "Migrants, refugees and host community members in Colombia. DRC serves them in the country. merahki.ai animated the most technical topics for them, such as the financial plan and labor rights."
      },
      {
        q: "Which merahki.ai services did DRC use?",
        a: "DRC used merahki.ai's course virtualization service. It included videos with facilitators, animations of the technical topics and role-play cases of a job interview and an investment pitch."
      },
      {
        q: "What results did DRC's programs achieve?",
        a: "DRC received 20+ videos for its 2 online programs in 2023. The entrepreneurship program has 8 modules of up to 30 minutes. merahki.ai has no data on participants or jobs."
      },
      {
        q: "Why did merahki.ai role-play good and bad practices?",
        a: "Because seeing the mistake and the right way in the same situation makes clear what to change. DRC's videos show one interview without preparation and one with it. merahki.ai also role-played a good and a poor investment pitch."
      }
    ],
    quienEs: "DRC Danish Refugee Council is Denmark's largest NGO.",
    audiencia: "Migrants, refugees and host community members in Colombia",
    medicion: "The case was measured by what was produced: videos, programs and modules. Measurement reached the reach level. There is no data on participants, businesses created or jobs.",
    resumen: "20+ videos filmed, animated and edited for its entrepreneurship and employability programs for migrants, refugees and host communities."
  }
};
