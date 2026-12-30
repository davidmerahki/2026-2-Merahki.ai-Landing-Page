import type { CasoSpec } from "./armar";

// Caso UNDP (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/undp-ia-y-procesos-legislativos.md
// Proyecto de 2025. El negocio 62716751163 (Evalmax, lote PNUD) es una propuesta y no entra aquí.
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "undp-ia-y-procesos-legislativos",
  cliente: "UNDP",
  grupo: "gobierno",
  contexto: {
    es: "Cooperación internacional · 2025",
    en: "International development · 2025"
  },
  anio: 2025,
  servicioPrincipal: "virtualizacion",
  audiencias: ["servidores-publicos"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  fuenteQuienEs: "https://www.undp.org/about-us",
  principal: {
    es: {
      valor: "17",
      etiqueta: "días para producir los nueve videos del curso"
    },
    en: {
      valor: "17",
      etiqueta: "days to produce the course's nine videos"
    }
  },
  catalogo: ["virtualizacion", "lms", "vasari", "credenciales-pok"],
  es: {
    seo: {
      title: "Caso UNDP: componente en línea del curso de IA y procesos legislativos | merahki.ai",
      description: "merahki.ai grabó y editó nueve videos, diseñó los banners y montó el componente en línea del curso de UNDP sobre inteligencia artificial y procesos legislativos, en 17 días y antes de la primera clase."
    },
    titulo: "merahki.ai produjo en 17 días los nueve videos del curso de UNDP sobre inteligencia artificial para legisladores",
    subtitulo: "merahki.ai grabó y editó los videos, diseñó los banners y montó todo en la plataforma antes de la primera clase. El curso tenía cupo para 40 legisladores, asesores y personal parlamentario.",
    puntos: [
      "UNDP · legisladores de América Latina y el Caribe",
      "9 videos y banners del componente en línea",
      "Montado antes de la primera clase, el 10 de septiembre"
    ],
    situacion: {
      titulo: "UNDP necesitaba el componente en línea de un curso de 30 horas para legisladores",
      texto: "El curso enseña a legisladores, asesores y personal parlamentario a usar la inteligencia artificial con responsabilidad y a liderar su regulación. Tenía 20 horas en vivo y 10 en línea.",
      obstaculos: [
        {
          titulo: "Cinco clases sin sesión en vivo",
          texto: "Las clases 4, 7, 10, 12 y 14 eran en línea. Cada una necesitaba un video del profesor para que el participante avanzara a su ritmo."
        },
        {
          titulo: "16 días hasta la primera clase",
          texto: "La grabación fue el 25 de agosto de 2025 y el curso empezaba el 10 de septiembre."
        },
        {
          titulo: "Un manual de marca que respetar",
          texto: "Cada video y cada banner tenía que seguir el manual de marca de UNDP."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai grabó, editó y montó el componente en línea en 17 días",
      items: [
        {
          titulo: "Una jornada de grabación",
          texto: "El 25 de agosto de 2025 se grabaron con el profesor las introducciones y las cinco clases en línea."
        },
        {
          titulo: "Nueve videos editados",
          texto: "Una introducción al curso, tres introducciones de módulo y cinco videos de clase, con cortinilla de entrada."
        },
        {
          titulo: "Banners del curso",
          texto: "Banners del curso, de los módulos y de las clases, con el manual de marca de UNDP."
        },
        {
          titulo: "Ajustes hasta el visto bueno",
          texto: "Versión preliminar el 3 de septiembre, ajustes el 4 y el 5, y ajustes a las clases 10 y 14 el 9."
        },
        {
          titulo: "Montaje en la plataforma",
          texto: "Videos y banners generales subidos el 4 de septiembre y el resto de los banners el 8, antes de la primera clase."
        }
      ]
    },
    servicios: {
      titulo: "merahki.ai aportó la producción de video, el diseño gráfico y el montaje del curso",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Producción de video",
          texto: "Grabación y edición de nueve videos, unos 29 minutos en total, con cortinilla de entrada."
        },
        {
          servicio: "virtualizacion",
          titulo: "Diseño gráfico y montaje",
          texto: "Banners del curso, de cada módulo y de cada clase, subidos con los videos a la plataforma del curso."
        }
      ]
    },
    resultados: {
      titulo: "El componente en línea quedó montado antes de la primera clase del curso",
      items: [
        {
          valor: "9",
          etiqueta: "videos: introducción, tres de módulo y cinco de clase",
          fuente: "Carpeta de entregables del curso, septiembre de 2025",
          nivel: "alcance"
        },
        {
          valor: "17",
          etiqueta: "días de la grabación al visto bueno de todos los contenidos",
          fuente: "Correos de entrega y aprobación, agosto y septiembre de 2025",
          nivel: "alcance"
        },
        {
          valor: "40",
          etiqueta: "cupos para legisladores, asesores y personal parlamentario",
          fuente: "Documento del curso, 2025",
          nivel: "alcance"
        },
        {
          valor: "30",
          etiqueta: "horas de curso: 20 en vivo y 10 en línea",
          fuente: "Documento del curso, 2025",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo UNDP el componente en línea de su curso de IA para legisladores?",
        a: "UNDP lo hizo con merahki.ai. merahki.ai grabó y editó los videos, diseñó los banners y montó todo en la plataforma. Las clases en vivo y el contenido estuvieron a cargo del equipo académico del curso."
      },
      {
        q: "¿Qué es el curso de UNDP sobre inteligencia artificial para legisladores?",
        a: "Es un curso de 30 horas de UNDP, con 20 en vivo y 10 en línea. Enseña a usar la inteligencia artificial con responsabilidad y a liderar su regulación. merahki.ai produjo el componente en línea."
      },
      {
        q: "¿A quién formó UNDP con su curso de IA?",
        a: "A legisladores, asesores y personal parlamentario de América Latina y el Caribe. UNDP los seleccionó por aplicación, con balance de género, diversidad geográfica y representación multipartidaria. merahki.ai produjo las clases que vieron en línea."
      },
      {
        q: "¿Qué servicios de merahki.ai usó UNDP?",
        a: "UNDP usó el servicio de virtualización de cursos de merahki.ai. Incluyó la producción de los nueve videos. También el diseño de los banners del curso, de los módulos y de las clases, con el manual de marca de UNDP."
      },
      {
        q: "¿Qué resultados tuvo el curso de IA de UNDP?",
        a: "El componente en línea quedó montado antes de la primera clase. merahki.ai entregó a UNDP 9 videos en 17 días, del 25 de agosto al 11 de septiembre de 2025. El curso tenía 30 horas y 40 cupos."
      },
      {
        q: "¿Puede merahki.ai producir el componente en línea de otro curso?",
        a: "Sí. merahki.ai graba al experto, edita los videos, diseña las piezas gráficas y monta el curso, como hizo con UNDP. El montaje se hace en la plataforma del cliente o en el LMS merahki.ai."
      }
    ],
    quienEs: "El PNUD es la agencia líder de las Naciones Unidas en desarrollo internacional.",
    audiencia: "Legisladores, asesores y personal parlamentario de América Latina y el Caribe",
    medicion: "El caso se midió por lo que se produjo y por el tiempo de entrega. La medición llegó hasta el alcance. No hay datos de aprendizaje de los legisladores.",
    resumen: "Nueve videos grabados y editados y los banners del curso de inteligencia artificial para legisladores, montados antes de la primera clase."
  },
  en: {
    seo: {
      title: "UNDP case: the online component of the AI and legislative processes course | merahki.ai",
      description: "merahki.ai recorded and edited nine videos, designed the banners and set up the online component of UNDP's course on artificial intelligence and legislative processes, in 17 days and before the first class."
    },
    titulo: "merahki.ai produced the nine videos of UNDP's course on artificial intelligence for legislators in 17 days",
    subtitulo: "merahki.ai recorded and edited the videos, designed the banners and set everything up on the platform before the first class. The course had 40 seats for legislators, advisors and parliamentary staff.",
    puntos: [
      "UNDP · legislators from Latin America and the Caribbean",
      "9 videos and banners for the online component",
      "Set up before the first class on September 10"
    ],
    situacion: {
      titulo: "UNDP needed the online component of a 30-hour course for legislators",
      texto: "The course teaches legislators, advisors and parliamentary staff to use artificial intelligence responsibly and to lead its regulation. It had 20 live hours and 10 online hours.",
      obstaculos: [
        {
          titulo: "Five classes without a live session",
          texto: "Classes 4, 7, 10, 12 and 14 were online. Each one needed a video of the professor so participants could move at their own pace."
        },
        {
          titulo: "16 days to the first class",
          texto: "Recording took place on August 25, 2025, and the course started on September 10."
        },
        {
          titulo: "A brand manual to follow",
          texto: "Every video and banner had to follow UNDP's brand manual."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai recorded, edited and set up the online component in 17 days",
      items: [
        {
          titulo: "One recording day",
          texto: "On August 25, 2025, the introductions and the five online classes were recorded with the professor."
        },
        {
          titulo: "Nine edited videos",
          texto: "A course introduction, three module introductions and five class videos, with an opening bumper."
        },
        {
          titulo: "Course banners",
          texto: "Banners for the course, the modules and the classes, following UNDP's brand manual."
        },
        {
          titulo: "Revisions up to sign-off",
          texto: "A preliminary version on September 3, revisions on the 4th and 5th, and revisions to classes 10 and 14 on the 9th."
        },
        {
          titulo: "Platform setup",
          texto: "Videos and general banners uploaded on September 4 and the remaining banners on the 8th, before the first class."
        }
      ]
    },
    servicios: {
      titulo: "merahki.ai provided video production, graphic design and the course setup",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Video production",
          texto: "Recording and editing of nine videos, about 29 minutes in total, with an opening bumper."
        },
        {
          servicio: "virtualizacion",
          titulo: "Graphic design and setup",
          texto: "Banners for the course, each module and each class, uploaded with the videos to the course platform."
        }
      ]
    },
    resultados: {
      titulo: "The online component was set up before the course's first class",
      items: [
        {
          valor: "9",
          etiqueta: "videos: introduction, three module videos and five class videos",
          fuente: "Course deliverables folder, September 2025",
          nivel: "alcance"
        },
        {
          valor: "17",
          etiqueta: "days from recording to sign-off on all content",
          fuente: "Delivery and approval emails, August and September 2025",
          nivel: "alcance"
        },
        {
          valor: "40",
          etiqueta: "seats for legislators, advisors and parliamentary staff",
          fuente: "Course document, 2025",
          nivel: "alcance"
        },
        {
          valor: "30",
          etiqueta: "course hours: 20 live and 10 online",
          fuente: "Course document, 2025",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did UNDP build the online component of its AI course for legislators with?",
        a: "UNDP built it with merahki.ai. merahki.ai filmed and edited the videos, designed the banners and set everything up on the platform. The live classes and the content were led by the course's academic team."
      },
      {
        q: "What is UNDP's course on artificial intelligence for legislators?",
        a: "It is a 30-hour UNDP course, with 20 hours live and 10 online. It teaches how to use artificial intelligence responsibly and how to lead its regulation. merahki.ai produced the online component."
      },
      {
        q: "Who did UNDP train with its AI course?",
        a: "Legislators, advisors and parliamentary staff from Latin America and the Caribbean. UNDP selected them by application, with gender balance, geographic diversity and multiparty representation. merahki.ai produced the classes they watched online."
      },
      {
        q: "Which merahki.ai services did UNDP use?",
        a: "UNDP used merahki.ai's course virtualization service. It included producing the nine videos and designing the banners for the course, the modules and the classes, following UNDP's brand manual."
      },
      {
        q: "What results did UNDP's AI course achieve?",
        a: "The online component was set up before the first class. merahki.ai delivered 9 videos to UNDP in 17 days, from August 25 to September 11, 2025. The course had 30 hours and 40 seats."
      },
      {
        q: "Can merahki.ai produce the online component of another course?",
        a: "Yes. merahki.ai films the expert, edits the videos, designs the graphics and sets up the course, as it did with UNDP. The setup is done on the client's platform or on the merahki.ai LMS."
      }
    ],
    quienEs: "UNDP is the United Nations' lead agency on international development.",
    audiencia: "Legislators, advisors and parliamentary staff from Latin America and the Caribbean",
    medicion: "The case was measured by what was produced and by delivery time. Measurement reached the reach level. There is no data on the legislators' learning.",
    resumen: "Nine videos recorded and edited and the banners of the artificial intelligence course for legislators, ready before the first class."
  }
};
