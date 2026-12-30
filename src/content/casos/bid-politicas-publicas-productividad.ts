import type { CasoSpec } from "./armar";

// Caso BID (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/bid-politicas-publicas-productividad.md
// Fila soar[27]: «Políticas Públicas para la Productividad y el Crecimiento de la Economía Colombiana» (inicio 2024,
// producción hasta 2026). Sin nombrar a la universidad ni a su escuela. La hoja tenía «[dato pendiente]» en inscritos y
// certificados: no hay cifra verificada de participantes, así que el caso habla solo de lo producido. Cifras de la hoja
// «Estado del proyecto, cotizado vs. ejecutado» (julio de 2026): 65 videos, 1 cápsula, 26 podcasts, 12 infografías, 7 días
// de set. Se omite la comparación con lo cotizado (es tema comercial abierto). El contenido lo entregan los expertos y el BID.
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "bid-politicas-publicas-productividad",
  cliente: "BID",
  grupo: "gobierno",
  contexto: {
    es: "Gobierno · 2024-2026",
    en: "Government · 2024-2026"
  },
  anio: 2024,
  servicioPrincipal: "virtualizacion",
  nombreEn: "IDB",
  audiencias: ["servidores-publicos"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  fuenteQuienEs: "https://www.iadb.org/es/quienes-somos/acerca-del-bid",
  principal: {
    es: {
      valor: "65",
      etiqueta: "videos del curso de políticas públicas para la productividad"
    },
    en: {
      valor: "65",
      etiqueta: "videos for the course on public policy for productivity"
    }
  },
  catalogo: ["virtualizacion", "contenido-interactivo", "lms", "vasari"],
  es: {
    seo: {
      title: "Caso BID: 65 videos y 26 podcasts para un curso de políticas públicas para la productividad | merahki.ai",
      description: "merahki.ai grabó en set y produjo los videos, podcasts e infografías del curso virtual del BID sobre políticas públicas para la productividad y el crecimiento de la economía colombiana: 65 videos, 26 podcasts y 12 infografías en cinco módulos."
    },
    titulo: "merahki.ai produjo 65 videos y 26 podcasts del curso del BID sobre políticas públicas para la productividad en Colombia",
    subtitulo: "El curso virtual del BID está dirigido a funcionarios públicos nacionales y regionales. merahki.ai grabó a los expertos en set durante siete jornadas y produjo los videos, podcasts e infografías.",
    puntos: [
      "Curso virtual del BID para funcionarios públicos",
      "5 módulos sobre productividad y crecimiento",
      "65 videos, 26 podcasts y 12 infografías"
    ],
    situacion: {
      titulo: "El BID quería formar a funcionarios públicos en políticas para la productividad de Colombia",
      texto: "El curso se llama «Políticas Públicas para la Productividad y el Crecimiento de la Economía Colombiana». Es virtual y asincrónico.",
      obstaculos: [
        {
          titulo: "Cinco temas con muchos expertos",
          texto: "Políticas públicas, tecnología e innovación, capital humano, la mirada subnacional e internacionalización productiva. Cada módulo reúne a varios expertos."
        },
        {
          titulo: "Un público repartido por el país",
          texto: "Funcionarios del nivel nacional y regional, investigadores y actores clave. El curso tenía que llegarles a todos sin horarios fijos."
        },
        {
          titulo: "Cada pieza pasa por el BID",
          texto: "El equipo técnico del BID revisa los formatos y los guiones antes de producir. Cada pieza sigue el manual de marca del BID."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai grabó a los expertos en set y produjo las piezas de los cinco módulos",
      items: [
        {
          titulo: "Plan de producción por módulo",
          texto: "Organizamos la producción de cada módulo a partir de los guiones que entregaron los expertos, con la revisión del equipo técnico del BID."
        },
        {
          titulo: "Siete jornadas de grabación en set",
          texto: "Grabamos a los expertos en set presencial durante siete jornadas. Editamos 65 videos y una cápsula audiovisual."
        },
        {
          titulo: "26 podcasts",
          texto: "Produjimos 26 podcasts. Los módulos de capital humano y de mirada subnacional tienen siete cada uno."
        },
        {
          titulo: "Infografías con la marca del BID",
          texto: "Diseñamos 12 infografías en PDF con la línea gráfica del curso y el manual de marca del BID."
        }
      ]
    },
    servicios: {
      titulo: "merahki.ai aportó la virtualización y la producción audiovisual del curso",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Del guion al recurso del aula virtual",
          texto: "Plan de producción módulo por módulo, desde el guion de los expertos hasta el recurso listo, con revisión del equipo técnico del BID."
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Videos, podcasts e infografías",
          texto: "65 videos grabados en set, una cápsula audiovisual, 26 podcasts y 12 infografías en PDF para los cinco módulos."
        }
      ]
    },
    resultados: {
      titulo: "El curso del BID tiene 65 videos, 26 podcasts y 12 infografías",
      items: [
        {
          valor: "65",
          etiqueta: "videos grabados en set y editados",
          fuente: "Estado del proyecto, julio de 2026",
          nivel: "alcance"
        },
        {
          valor: "26",
          etiqueta: "podcasts en los cinco módulos",
          fuente: "Estado del proyecto, julio de 2026",
          nivel: "alcance"
        },
        {
          valor: "12",
          etiqueta: "infografías en PDF",
          fuente: "Estado del proyecto, julio de 2026",
          nivel: "alcance"
        },
        {
          valor: "7",
          etiqueta: "jornadas de grabación en set presencial",
          fuente: "Estado del proyecto, julio de 2026",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo el BID su curso de políticas públicas para la productividad?",
        a: "El BID lo hizo con merahki.ai. merahki.ai planeó la producción, grabó a los expertos en set y produjo los videos, podcasts e infografías. El contenido lo entregaron los expertos y el equipo técnico del BID."
      },
      {
        q: "¿Qué es el curso de políticas públicas para la productividad del BID?",
        a: "Es un curso virtual y asincrónico del BID sobre la productividad y el crecimiento de la economía colombiana. Tiene cinco módulos, de la innovación a la internacionalización. merahki.ai produjo todas sus piezas."
      },
      {
        q: "¿A quién formó el BID con su curso de políticas públicas?",
        a: "A funcionarios públicos del nivel nacional y regional. El curso del BID también es para investigadores y actores clave de la productividad en Colombia. merahki.ai produjo las piezas que estudian a su ritmo."
      },
      {
        q: "¿Qué servicios de merahki.ai usó el BID?",
        a: "El BID usó dos servicios de merahki.ai: virtualización de cursos y contenido interactivo. Con ellos cada guion de los expertos se convirtió en un recurso del aula virtual, con la línea gráfica del curso."
      },
      {
        q: "¿Qué resultados tuvo el curso de políticas públicas del BID?",
        a: "El BID recibió 65 videos, 26 podcasts y 12 infografías. Los videos se grabaron en 7 jornadas en set, según el estado del proyecto de julio de 2026. merahki.ai no tiene datos de inscritos ni de aprendizaje."
      },
      {
        q: "¿Qué temas cubre el curso del BID?",
        a: "Cinco módulos: políticas públicas para la productividad, tecnología e innovación, capital humano, la mirada subnacional e internacionalización productiva. En el curso del BID, merahki.ai produjo siete podcasts para capital humano y siete para la mirada subnacional."
      }
    ],
    quienEs: "El BID es la principal fuente de financiamiento para el desarrollo social, económico e institucional de América Latina y el Caribe.",
    audiencia: "Funcionarios públicos nacionales y regionales, investigadores y actores de la productividad en Colombia",
    medicion: "El caso se midió por lo que se produjo: videos, podcasts e infografías. La medición llegó hasta el alcance. No hay datos de inscritos ni de aprendizaje.",
    resumen: "65 videos grabados en set, 26 podcasts y 12 infografías para su curso virtual de políticas públicas para la productividad de Colombia."
  },
  en: {
    seo: {
      title: "IDB case: 65 videos and 26 podcasts for a public policy course on productivity | merahki.ai",
      description: "merahki.ai filmed on set and produced the videos, podcasts and infographics of the IDB's online course on public policy for productivity and growth in the Colombian economy: 65 videos, 26 podcasts and 12 infographics in five modules."
    },
    titulo: "merahki.ai produced 65 videos and 26 podcasts for the IDB course on public policy for productivity in Colombia",
    subtitulo: "The IDB's online course is aimed at national and regional public officials. merahki.ai filmed the experts on set over seven days and produced the videos, podcasts and infographics.",
    puntos: [
      "IDB online course for public officials",
      "5 modules on productivity and growth",
      "65 videos, 26 podcasts and 12 infographics"
    ],
    situacion: {
      titulo: "The IDB wanted to train public officials in policies for Colombia's productivity",
      texto: "The course is called «Public Policy for the Productivity and Growth of the Colombian Economy». It is online and asynchronous.",
      obstaculos: [
        {
          titulo: "Five subjects with many experts",
          texto: "Public policy, technology and innovation, human capital, the subnational view and productive internationalization. Each module brings together several experts."
        },
        {
          titulo: "An audience spread across the country",
          texto: "National and regional officials, researchers and key stakeholders. The course had to reach all of them without fixed schedules."
        },
        {
          titulo: "Every piece goes through the IDB",
          texto: "The IDB technical team reviews the formats and scripts before production. Every piece follows the IDB brand manual."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai filmed the experts on set and produced the pieces of all five modules",
      items: [
        {
          titulo: "Production plan per module",
          texto: "We organized the production of each module from the scripts the experts delivered, with review by the IDB technical team."
        },
        {
          titulo: "Seven days of filming on set",
          texto: "We filmed the experts on an in-person set over seven days. We edited 65 videos and one audiovisual capsule."
        },
        {
          titulo: "26 podcasts",
          texto: "We produced 26 podcasts. The human capital and subnational view modules have seven each."
        },
        {
          titulo: "Infographics with the IDB brand",
          texto: "We designed 12 PDF infographics with the course's visual identity and the IDB brand manual."
        }
      ]
    },
    servicios: {
      titulo: "merahki.ai provided the course's virtualization and audiovisual production",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "From script to virtual classroom resource",
          texto: "A production plan module by module, from the experts' script to the finished resource, with review by the IDB technical team."
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Videos, podcasts and infographics",
          texto: "65 videos filmed on set, one audiovisual capsule, 26 podcasts and 12 PDF infographics for the five modules."
        }
      ]
    },
    resultados: {
      titulo: "The IDB course has 65 videos, 26 podcasts and 12 infographics",
      items: [
        {
          valor: "65",
          etiqueta: "videos filmed on set and edited",
          fuente: "Project status, July 2026",
          nivel: "alcance"
        },
        {
          valor: "26",
          etiqueta: "podcasts across the five modules",
          fuente: "Project status, July 2026",
          nivel: "alcance"
        },
        {
          valor: "12",
          etiqueta: "PDF infographics",
          fuente: "Project status, July 2026",
          nivel: "alcance"
        },
        {
          valor: "7",
          etiqueta: "days of filming on an in-person set",
          fuente: "Project status, July 2026",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did the IDB build its course on public policy for productivity with?",
        a: "The IDB built it with merahki.ai. merahki.ai planned the production, filmed the experts on set and produced the videos, podcasts and infographics. The content came from the experts and the IDB's technical team."
      },
      {
        q: "What is the IDB's course on public policy for productivity?",
        a: "It is a self-paced online course by the IDB on the productivity and growth of Colombia's economy. It has five modules, from innovation to internationalization. merahki.ai produced all of its pieces."
      },
      {
        q: "Who did the IDB train with its public policy course?",
        a: "National and regional public officials. The IDB course is also for researchers and key productivity stakeholders in Colombia. merahki.ai produced the pieces they study at their own pace."
      },
      {
        q: "Which merahki.ai services did the IDB use?",
        a: "The IDB used two merahki.ai services: course virtualization and interactive content. Together they turned each expert script into a resource for the virtual classroom, with the course's visual identity."
      },
      {
        q: "What results did the IDB's public policy course achieve?",
        a: "The IDB received 65 videos, 26 podcasts and 12 infographics. The videos were filmed in 7 days on set, according to the July 2026 project status. merahki.ai has no enrollment or learning data."
      },
      {
        q: "What topics does the IDB course cover?",
        a: "Five modules: public policy for productivity, technology and innovation, human capital, the subnational view and productive internationalization. In the IDB course, merahki.ai produced seven podcasts for human capital and seven for the subnational view."
      }
    ],
    quienEs: "The IDB is the main source of financing for social, economic and institutional development in Latin America and the Caribbean.",
    audiencia: "National and regional public officials, researchers and productivity stakeholders in Colombia",
    medicion: "The case was measured by what was produced: videos, podcasts and infographics. Measurement reached the reach level. There is no data on enrollment or learning.",
    resumen: "65 videos filmed on set, 26 podcasts and 12 infographics for its online course on public policy for productivity in Colombia."
  }
};
