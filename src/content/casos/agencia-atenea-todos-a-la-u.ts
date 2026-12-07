import type { CasoSpec } from "./armar";

// Caso Agencia Atenea (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/agencia-atenea-todos-a-la-u.md
// Fila soar[20] de la hoja («Todos a la U», 2023). La hoja pone a la universidad como cliente: el cliente final es la
// Agencia Atenea, dueña del programa de becas Todos a la U. merahki.ai trabajó como equipo de producción de una de las
// instituciones que dictaron los cursos. Se quitó el «7200 cupos» de la hoja (es de la tercera convocatoria, con otro
// operador) y no van nombres de facilitadores, del aula virtual ni montos.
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
      title: "Caso Agencia Atenea: videos y recursos gráficos para 11 cursos de Todos a la U | merahki.ai",
      description:
        "merahki.ai produjo 30 videos, cerca de 600 banners, 10 instructivos y 10 infografías para 11 cursos de tecnología y liderazgo de Todos a la U, el programa de becas de la Agencia Atenea.",
    },
    titulo: "merahki.ai produjo videos y recursos gráficos para 11 cursos de Todos a la U, de la Agencia Atenea",
    subtitulo:
      "En 2023 merahki.ai grabó 30 videos y diseñó cerca de 600 banners, 10 instructivos y 10 infografías. Ocho cursos quedaron publicados en el aula virtual del programa.",
    puntos: [
      "Agencia Atenea · Todos a la U, Bogotá, 2023",
      "11 cursos de tecnología y liderazgo",
      "Cerca de 600 banners en +1.200 secciones del aula",
    ],
    situacion: {
      titulo: "La Agencia Atenea otorgó 7.996 becas en la primera convocatoria de Todos a la U",
      texto:
        "Todos a la U es el programa de becas de la Agencia Atenea para que personas de Bogotá estudien gratis cursos de tecnología. La primera convocatoria recibió más de 22.000 postulaciones y repartió las becas entre varias instituciones de formación.",
      obstaculos: [
        {
          titulo: "El primer módulo arrancaba a las tres semanas",
          texto:
            "La producción empezó el 7 de febrero de 2023 y el primer módulo arrancaba el 27 de febrero. Buena parte del material se produjo con los cursos ya en marcha.",
        },
        {
          titulo: "Once cursos con facilitadores distintos",
          texto:
            "Software, nube, ciberseguridad, datos y marketing digital, en nivel básico e intermedio, más un curso de liderazgo. Cada curso llegaba con el syllabus de sus facilitadores.",
        },
        {
          titulo: "Una sola imagen para todos los cursos",
          texto:
            "Los cursos tenían que verse como parte de Todos a la U y respetar los manuales de marca de las entidades del programa.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai grabó 30 videos en 15 días y diseñó los recursos gráficos de 11 cursos",
      items: [
        {
          titulo: "Manual de estilo gráfico",
          texto:
            "Creamos el manual de estilo gráfico de los cursos de Todos a la U, con paleta, tipografías, estilo de imágenes y elementos gráficos.",
        },
        {
          titulo: "Guiones a partir del syllabus",
          texto:
            "Armamos el guion y la escaleta de los videos de bienvenida e introducción a partir del syllabus que entregó cada facilitador.",
        },
        {
          titulo: "30 videos en 15 días de grabación",
          texto:
            "Grabamos a 11 facilitadores con set, iluminación y teleprompter. Editamos 30 videos, entre 450 y 500 minutos en total, con la marca del programa.",
        },
        {
          titulo: "Banners, instructivos e infografías",
          texto:
            "Diseñamos cerca de 600 banners para más de 1.200 secciones del aula, 10 instructivos para entrar a las aplicaciones de los cursos y 10 infografías.",
        },
        {
          titulo: "Montaje y respuesta en menos de 24 horas",
          texto:
            "Subimos el material y dejamos publicados 8 cursos en el aula virtual. Respondimos cada solicitud de los facilitadores en menos de 24 horas, también domingos y festivos.",
        },
      ],
    },
    servicios: {
      titulo: "Todos a la U se produjo con dos servicios de merahki.ai",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "11 cursos con video, recursos gráficos y montaje",
          texto:
            "Guiones de los videos de introducción, grabación con 11 facilitadores, edición, manual de estilo gráfico, banners, instructivos, infografías y montaje en el aula virtual.",
        },
        {
          servicio: "lifelong-learning",
          titulo: "Equipo de producción dentro de una convocatoria pública",
          texto:
            "merahki.ai se sumó al equipo de una de las instituciones que dictaron los cursos y produjo el material al ritmo del calendario de la convocatoria.",
        },
      ],
    },
    resultados: {
      titulo: "merahki.ai entregó 30 videos, cerca de 600 banners y 8 cursos publicados",
      items: [
        {
          valor: "30",
          etiqueta: "videos grabados y editados, entre 450 y 500 minutos en total",
          fuente: "Informe de producción de merahki.ai, abril de 2023",
        },
        {
          valor: "+1.200",
          etiqueta: "secciones y subsecciones del aula con cerca de 600 banners del programa",
          fuente: "Informe de producción de merahki.ai, abril de 2023",
        },
        {
          valor: "11",
          etiqueta: "cursos con recursos gráficos del programa, 8 de ellos publicados por merahki.ai",
          fuente: "Informe de recursos de merahki.ai, agosto de 2023",
        },
        {
          valor: "20",
          etiqueta: "piezas de apoyo: 10 instructivos de aplicaciones y 10 infografías",
          fuente: "Informe de producción de merahki.ai, abril de 2023",
        },
      ],
    },
    preguntas: [
      {
        q: "¿Quién escribió el contenido de los cursos?",
        a: "Los facilitadores de cada curso, a partir de su syllabus. merahki.ai armó los guiones de los videos de introducción, grabó, editó, diseñó los recursos gráficos y montó el material en el aula virtual.",
      },
      {
        q: "¿Cuánto tiempo tomó la producción?",
        a: "Los 30 videos se grabaron en 15 días. La edición, el diseño y la posproducción tomaron 34 días más. El trabajo siguió hasta agosto de 2023 con banners, instructivos e infografías.",
      },
      {
        q: "¿Cómo se mantuvo una sola imagen en 11 cursos?",
        a: "Con un manual de estilo gráfico hecho para los cursos de Todos a la U. Define paleta, tipografías, estilo de imágenes y elementos gráficos, y se aplicó a cada video, banner, instructivo e infografía.",
      },
      {
        q: "¿Pueden producir cursos para otra convocatoria pública?",
        a: "Sí. Producimos cursos virtuales para programas públicos de formación: guiones de video, grabación, edición, recursos gráficos y montaje en el aula. Trabajamos con el contenido de los expertos de cada curso y las fechas de la convocatoria.",
      },
    ],
    resumen: "30 videos, cerca de 600 banners, 10 instructivos y 10 infografías para 11 cursos de Todos a la U, su programa de becas en Bogotá.",
  },
  en: {
    seo: {
      title: "Agencia Atenea case: videos and graphic resources for 11 Todos a la U courses | merahki.ai",
      description:
        "merahki.ai produced 30 videos, about 600 banners, 10 how-to guides and 10 infographics for 11 technology and leadership courses of Todos a la U, Agencia Atenea's scholarship program.",
    },
    titulo: "merahki.ai produced videos and graphic resources for 11 courses of Todos a la U, by Agencia Atenea",
    subtitulo:
      "In 2023 merahki.ai recorded 30 videos and designed about 600 banners, 10 how-to guides and 10 infographics. Eight courses went live on the program's virtual classroom.",
    puntos: [
      "Agencia Atenea · Todos a la U, Bogotá, 2023",
      "11 technology and leadership courses",
      "About 600 banners across 1,200+ classroom sections",
    ],
    situacion: {
      titulo: "Agencia Atenea awarded 7,996 scholarships in the first Todos a la U call",
      texto:
        "Todos a la U is Agencia Atenea's scholarship program that lets people in Bogotá take technology courses for free. The first call received more than 22,000 applications and split the scholarships among several training institutions.",
      obstaculos: [
        {
          titulo: "The first module started three weeks after kickoff",
          texto:
            "Production began on February 7, 2023, and the first module started on February 27. Much of the material was produced while the courses were already running.",
        },
        {
          titulo: "Eleven courses with different facilitators",
          texto:
            "Software, cloud, cybersecurity, data and digital marketing, at basic and intermediate levels, plus a leadership course. Each course came with its facilitators' syllabus.",
        },
        {
          titulo: "One look across every course",
          texto:
            "The courses had to look like part of Todos a la U and follow the brand guidelines of the program's partner entities.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai recorded 30 videos in 15 days and designed the graphics for 11 courses",
      items: [
        {
          titulo: "Graphic style guide",
          texto:
            "We created the graphic style guide for the Todos a la U courses, with color palette, typefaces, image style and graphic elements.",
        },
        {
          titulo: "Scripts based on the syllabus",
          texto:
            "We wrote the script and shot outline for the welcome and introduction videos, based on the syllabus each facilitator provided.",
        },
        {
          titulo: "30 videos in 15 shooting days",
          texto:
            "We recorded 11 facilitators with a full set, lighting and teleprompter. We edited 30 videos, between 450 and 500 minutes in total, with the program's branding.",
        },
        {
          titulo: "Banners, how-to guides and infographics",
          texto:
            "We designed about 600 banners for more than 1,200 classroom sections, 10 how-to guides for the course apps and 10 infographics.",
        },
        {
          titulo: "Course setup and replies within 24 hours",
          texto:
            "We uploaded the material and published 8 courses on the virtual classroom. We answered every facilitator request within 24 hours, including Sundays and holidays.",
        },
      ],
    },
    servicios: {
      titulo: "Todos a la U was produced with two merahki.ai services",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "11 courses with video, graphics and setup",
          texto:
            "Scripts for the introduction videos, recording with 11 facilitators, editing, graphic style guide, banners, how-to guides, infographics and setup on the virtual classroom.",
        },
        {
          servicio: "lifelong-learning",
          titulo: "Production team inside a public call",
          texto:
            "merahki.ai joined the team of one of the institutions that taught the courses and produced the material on the call's calendar.",
        },
      ],
    },
    resultados: {
      titulo: "merahki.ai delivered 30 videos, about 600 banners and 8 published courses",
      items: [
        {
          valor: "30",
          etiqueta: "videos recorded and edited, between 450 and 500 minutes in total",
          fuente: "merahki.ai production report, April 2023",
        },
        {
          valor: "1,200+",
          etiqueta: "classroom sections and subsections with about 600 program banners",
          fuente: "merahki.ai production report, April 2023",
        },
        {
          valor: "11",
          etiqueta: "courses with program graphics, 8 of them published by merahki.ai",
          fuente: "merahki.ai resources report, August 2023",
        },
        {
          valor: "20",
          etiqueta: "support pieces: 10 app how-to guides and 10 infographics",
          fuente: "merahki.ai production report, April 2023",
        },
      ],
    },
    preguntas: [
      {
        q: "Who wrote the course content?",
        a: "Each course's facilitators, based on their syllabus. merahki.ai wrote the scripts for the introduction videos, recorded, edited, designed the graphic resources and set up the material on the virtual classroom.",
      },
      {
        q: "How long did production take?",
        a: "The 30 videos were recorded in 15 days. Editing, design and post-production took 34 more days. The work continued until August 2023 with banners, how-to guides and infographics.",
      },
      {
        q: "How did 11 courses keep one look?",
        a: "With a graphic style guide made for the Todos a la U courses. It sets the palette, typefaces, image style and graphic elements, and it was applied to every video, banner, how-to guide and infographic.",
      },
      {
        q: "Can you produce courses for another public call?",
        a: "Yes. We produce online courses for public training programs: video scripts, recording, editing, graphic resources and classroom setup. We work with each course's expert content and the call's dates.",
      },
    ],
    resumen: "30 videos, about 600 banners, 10 how-to guides and 10 infographics for 11 courses of Todos a la U, its scholarship program in Bogotá.",
  },
};
