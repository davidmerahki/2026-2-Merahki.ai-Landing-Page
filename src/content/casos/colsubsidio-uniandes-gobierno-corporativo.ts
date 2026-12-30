import type { CasoSpec } from "./armar";

// Caso Colsubsidio con Uniandes (6-dic-2026; pasó a la plantilla de casos el 30-dic-2026, con el mismo slug y los mismos textos).
// Es la única excepción aprobada a «solo se nombra al cliente final»: conserva «con Uniandes».
// La lista de empresas no se publica, pero sí el impacto en trabajadores. Cifras: base de empresas del 14-oct-2026
// (85 empresas, 194 personas) y fichas técnicas de 69 de las 85 empresas (3.889 empleados directos, publicado como +3.800).
// Los resultados de la implementación los dio por comprobados la dirección de merahki.ai el 6-dic-2026.
// Nombre oficial del programa: «Gobierno Corporativo y/o Juntas Asesoras para MiPymes afiliadas a Colsubsidio».
// 30-dic-2026: sin foto de portada, con «¿Qué es Colsubsidio?» en los dos idiomas y la fuente «Resultados del programa».
export const caso: CasoSpec = {
  slug: "colsubsidio-uniandes-gobierno-corporativo",
  cliente: "Colsubsidio",
  tarjeta: {
    es: "Colsubsidio con Uniandes",
    en: "Colsubsidio with Uniandes"
  },
  grupo: "cajas",
  contexto: {
    es: "Caja de compensación · 2026",
    en: "Family compensation fund · 2026"
  },
  anio: 2026,
  servicioPrincipal: "desarrollo",
  audiencias: ["clientes"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  fuenteQuienEs: "https://www.colsubsidio.com/quienes-somos",
  principal: {
    es: {
      valor: "85",
      etiqueta: "MiPymes en el Programa de Gobierno Corporativo"
    },
    en: {
      valor: "85",
      etiqueta: "SMEs in the Corporate Governance Program"
    }
  },
  catalogo: ["customer-education", "lms", "forli", "credenciales-pok"],
  rotulos: {
    situacion: {
      es: "El reto",
      en: "The challenge"
    },
    acciones: {
      es: "Cómo funciona",
      en: "How it works"
    },
    servicios: {
      es: "Las herramientas",
      en: "The tools"
    }
  },
  cierre: {
    es: {
      kicker: "Primer paso",
      titulo: "El primer paso es una reunión de 30 minutos sobre el programa que quieres operar",
      texto: "Cuéntanos a cuántas empresas o personas acompaña tu programa y qué tiene que registrar tu equipo. Te respondemos con el alcance y el cronograma.",
      confianza: [
        {
          title: "Reunión de 30 minutos",
          desc: "Hablas directamente con quien va a diseñar las herramientas."
        },
        {
          title: "Propuesta en días",
          desc: "Con alcance, entregables y cronograma."
        },
        {
          title: "Sin precio de lista",
          desc: "El valor depende del alcance y va en la propuesta."
        }
      ]
    },
    en: {
      kicker: "First step",
      titulo: "The first step is a 30-minute meeting about the program you want to run",
      texto: "Tell us how many companies or people your program supports and what your team needs to record. We reply with the scope and the schedule.",
      confianza: [
        {
          title: "30-minute meeting",
          desc: "You talk directly with the person who will design the tools."
        },
        {
          title: "Proposal in days",
          desc: "With scope, deliverables and schedule."
        },
        {
          title: "No list price",
          desc: "The fee depends on the scope and comes in the proposal."
        }
      ]
    }
  },
  es: {
    seo: {
      title: "Caso Colsubsidio y Uniandes: herramientas del Programa de Gobierno Corporativo para 85 MiPymes | merahki.ai",
      description: "merahki.ai construyó el diagnóstico de madurez, las bitácoras y los reportes del Programa de Gobierno Corporativo de Colsubsidio y la Universidad de los Andes para 85 MiPymes: 90 % menos tiempo de búsqueda de información, 60 % menos tiempo de registro y recompra para tres cohortes más."
    },
    titulo: "Colsubsidio y Uniandes acompañan el gobierno corporativo de 85 MiPymes afiliadas con herramientas de merahki.ai",
    subtitulo: "merahki.ai construyó el diagnóstico de madurez, las bitácoras y los reportes del programa. Consultores y asesores registran su trabajo en 60 % menos tiempo, y Colsubsidio recompró el programa para tres cohortes más.",
    puntos: [
      "85 MiPymes afiliadas a Colsubsidio",
      "+3.800 trabajadores en esas empresas",
      "Recompra para tres cohortes más"
    ],
    informe: {
      titulo: "Programa de Gobierno Corporativo · 85 MiPymes",
      filas: [
        {
          etiqueta: "Ahorro de tiempo en la búsqueda de información",
          valor: 90,
          texto: "90 %"
        },
        {
          etiqueta: "Ahorro de tiempo en la generación de reportes",
          valor: 85,
          texto: "85 %"
        },
        {
          etiqueta: "Ahorro de tiempo en el registro de consultores y asesores",
          valor: 60,
          texto: "60 %"
        }
      ],
      pie: "Resultados del programa, 2026"
    },
    situacion: {
      titulo: "Colsubsidio necesitaba la evidencia del trabajo con cada una de las 85 MiPymes",
      obstaculos: [
        {
          titulo: "Cada empresa arranca en un nivel distinto",
          texto: "Primero hay que diagnosticar su nivel de madurez de gobierno corporativo para definir cómo se acompaña."
        },
        {
          titulo: "Muchas personas registran el trabajo",
          texto: "Mentores, coaches de junta, secretarios mentores y la coordinación de Uniandes registran cada sesión y cada junta."
        },
        {
          titulo: "Cada entregable lleva su soporte",
          texto: "Colsubsidio recibe los entregables por empresa, con la evidencia de lo que se hizo en cada sesión."
        }
      ]
    },
    acciones: {
      titulo: "Así recorre cada empresa el programa en la plataforma de merahki.ai",
      items: [
        {
          titulo: "Diagnóstico",
          texto: "La empresa responde el diagnóstico de 114 preguntas y recibe su nivel de madurez de gobierno corporativo."
        },
        {
          titulo: "Plan de trabajo",
          texto: "Con el diagnóstico, el equipo de Uniandes define el acompañamiento. La plataforma muestra el plan de trabajo de la empresa con sus hitos."
        },
        {
          titulo: "Mentorías y juntas",
          texto: "Cada sesión queda en su bitácora, con los compromisos, las fotos y el estado de cada hito."
        },
        {
          titulo: "Soporte para Colsubsidio",
          texto: "La coordinación descarga el expediente de cada empresa como soporte del entregable."
        }
      ]
    },
    servicios: {
      titulo: "merahki.ai construyó seis herramientas sobre una sola base de datos del programa",
      items: [
        {
          servicio: "desarrollo",
          titulo: "Diagnóstico de madurez en línea",
          texto: "La empresa responde 114 preguntas. La plataforma calcula su nivel de gobierno corporativo y genera su informe diagnóstico.",
          etiqueta: "Empresas"
        },
        {
          servicio: "desarrollo",
          titulo: "Base única del programa",
          texto: "Las 85 empresas y sus 194 directivos, cruzados por NIT. De ahí toman sus datos todas las demás herramientas.",
          etiqueta: "Coordinación"
        },
        {
          servicio: "desarrollo",
          titulo: "Bitácora de mentorías",
          texto: "Cada mentoría queda con sus compromisos, responsable, fecha y fotos, y con el avance de los hitos de la empresa.",
          etiqueta: "Mentorías"
        },
        {
          servicio: "desarrollo",
          titulo: "Bitácora del Consejo Asesor",
          texto: "El acta de cada junta de la empresa con su consejo asesor, en un solo formato para todas las empresas.",
          etiqueta: "Juntas"
        },
        {
          servicio: "desarrollo",
          titulo: "Bitácora de acompañamiento a juntas",
          texto: "Coaches de junta y secretarios mentores registran el ciclo de cada junta, con semáforo de avance y alertas a la coordinación.",
          etiqueta: "Juntas"
        },
        {
          servicio: "desarrollo",
          titulo: "Panel de coordinación",
          texto: "Asigna empresas a los mentores y descarga el Excel consolidado, el expediente en PDF de cada empresa y una presentación con todas.",
          etiqueta: "Coordinación"
        }
      ]
    },
    resultados: {
      titulo: "Colsubsidio recompró el programa para tres cohortes más después de implementar las herramientas",
      items: [
        {
          valor: "90 %",
          etiqueta: "menos tiempo buscando información del programa",
          fuente: "Resultados del programa, 2026",
          nivel: "negocio"
        },
        {
          valor: "85 %",
          etiqueta: "menos tiempo generando reportes",
          fuente: "Resultados del programa, 2026",
          nivel: "negocio"
        },
        {
          valor: "60 %",
          etiqueta: "menos tiempo de registro para consultores y asesores",
          fuente: "Resultados del programa, 2026",
          nivel: "negocio"
        },
        {
          valor: "+25",
          etiqueta: "puntos en la satisfacción de Colsubsidio como cliente",
          fuente: "Resultados del programa, 2026",
          nivel: "reaccion"
        },
        {
          valor: "85",
          etiqueta: "MiPymes afiliadas a Colsubsidio en el programa",
          fuente: "Base de empresas del programa, octubre de 2026",
          nivel: "alcance"
        },
        {
          valor: "+3.800",
          etiqueta: "trabajadores directos en las empresas del programa",
          fuente: "Fichas técnicas de 69 de las 85 empresas, noviembre de 2026",
          nivel: "alcance"
        },
        {
          valor: "194",
          etiqueta: "empresarios y directivos registrados",
          fuente: "Base de participantes del programa, octubre de 2026",
          nivel: "alcance"
        },
        {
          valor: "114",
          etiqueta: "preguntas en el diagnóstico de madurez",
          fuente: "Diagnóstico en la plataforma de merahki.ai",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo Colsubsidio las herramientas de su Programa de Gobierno Corporativo?",
        a: "Colsubsidio las hizo con merahki.ai, en alianza con la Universidad de los Andes. merahki.ai diseñó y construyó las herramientas digitales. La formación, las mentorías y las juntas las lidera el Centro de Estudios de Gobierno Corporativo de Uniandes."
      },
      {
        q: "¿Qué es el Programa de Gobierno Corporativo de Colsubsidio?",
        a: "Es un programa de Colsubsidio y la Universidad de los Andes que acompaña el gobierno corporativo de 85 MiPymes afiliadas. Cada empresa pasa por diagnóstico, plan de trabajo, mentorías y juntas. merahki.ai construyó sus herramientas."
      },
      {
        q: "¿Qué es Colsubsidio?",
        a: "Es una de las cajas de compensación familiar de Colombia. Las empresas se afilian a Colsubsidio, y la caja les ofrece a ellas y a sus trabajadores servicios como formación, recreación y vivienda. merahki.ai trabajó en su programa para MiPymes."
      },
      {
        q: "¿A quién formó Colsubsidio con el programa?",
        a: "A empresas del sector productivo colombiano. Son 85 MiPymes afiliadas a Colsubsidio, con 194 empresarios y directivos registrados. Esas empresas emplean a más de 3.800 trabajadores. merahki.ai no publica el nombre de ninguna."
      },
      {
        q: "¿Qué servicios de merahki.ai usó Colsubsidio?",
        a: "Colsubsidio usó el servicio de desarrollo a la medida de merahki.ai. Son seis herramientas sobre una sola base de datos: diagnóstico de madurez, base del programa, tres bitácoras y un panel de coordinación."
      },
      {
        q: "¿Qué resultados tuvo el Programa de Gobierno Corporativo de Colsubsidio?",
        a: "El equipo busca información en 90 % menos tiempo y genera reportes en 85 % menos. El registro de consultores y asesores toma 60 % menos tiempo. Colsubsidio recompró el programa para tres cohortes más, con las herramientas de merahki.ai."
      },
      {
        q: "¿Por qué no aparecen los nombres de las empresas del programa de Colsubsidio?",
        a: "Porque la base del programa es confidencial. merahki.ai publica solo cifras agregadas del programa de Colsubsidio, sin nombres ni datos de ninguna empresa. Por eso el caso habla de 85 MiPymes y no las lista."
      },
      {
        q: "¿Cómo se calculó el número de trabajadores?",
        a: "Con los empleados directos de la ficha técnica de 69 de las 85 empresas del programa de Colsubsidio. Las otras 16 no están sumadas, así que el número real es mayor. merahki.ai construyó la base donde están esas fichas."
      }
    ],
    quienEs: "Colsubsidio es una empresa social colombiana, integrada al Sistema de Subsidio Familiar y al Sistema de Seguridad Social.",
    audiencia: "Empresas del sector productivo colombiano: MiPymes afiliadas a Colsubsidio, con sus empresarios y directivos",
    medicion: "El programa se midió por el tiempo de búsqueda, de reportes y de registro, y por la satisfacción de Colsubsidio como cliente. La medición llegó hasta el resultado de negocio. La fuente son los resultados del programa de 2026.",
    resumen: "Diagnóstico de madurez, bitácoras y reportes para 85 MiPymes afiliadas. El equipo busca información en 90 % menos tiempo, y Colsubsidio recompró el programa para tres cohortes más."
  },
  en: {
    seo: {
      title: "Colsubsidio and Uniandes case: tools for a corporate governance program for 85 SMEs | merahki.ai",
      description: "merahki.ai built the maturity assessment, the logs and the reports of the Corporate Governance Program run by Colsubsidio and Universidad de los Andes for 85 SMEs: 90% less time searching for information, 60% less recording time and a repurchase for three more cohorts."
    },
    titulo: "Colsubsidio and Uniandes support corporate governance in 85 member SMEs with tools built by merahki.ai",
    subtitulo: "merahki.ai built the program's maturity assessment, logs and reports. Consultants and advisors record their work in 60% less time, and Colsubsidio repurchased the program for three more cohorts.",
    puntos: [
      "85 SMEs affiliated with Colsubsidio",
      "3,800+ workers in those companies",
      "Repurchased for three more cohorts"
    ],
    informe: {
      titulo: "Corporate Governance Program · 85 SMEs",
      filas: [
        {
          etiqueta: "Time saved searching for information",
          valor: 90,
          texto: "90%"
        },
        {
          etiqueta: "Time saved generating reports",
          valor: 85,
          texto: "85%"
        },
        {
          etiqueta: "Time saved recording consultants' and advisors' work",
          valor: 60,
          texto: "60%"
        }
      ],
      pie: "Program results, 2026"
    },
    situacion: {
      titulo: "Colsubsidio needed evidence of the work done with each of the 85 SMEs",
      obstaculos: [
        {
          titulo: "Each company starts at a different level",
          texto: "First its corporate governance maturity has to be assessed to decide how to support it."
        },
        {
          titulo: "Many people record the work",
          texto: "Mentors, board coaches, mentor secretaries and the Uniandes coordination team record every session and every board meeting."
        },
        {
          titulo: "Every deliverable needs its support",
          texto: "Colsubsidio receives the deliverables for each company, with evidence of what was done in each session."
        }
      ]
    },
    acciones: {
      titulo: "This is how each company moves through the program on the merahki.ai platform",
      items: [
        {
          titulo: "Assessment",
          texto: "The company answers the 114-question assessment and receives its corporate governance maturity level."
        },
        {
          titulo: "Work plan",
          texto: "With the assessment, the Uniandes team decides how to support the company. The platform shows its work plan with its milestones."
        },
        {
          titulo: "Mentoring and board meetings",
          texto: "Every session goes into its log, with the commitments, the photos and the status of each milestone."
        },
        {
          titulo: "Support for Colsubsidio",
          texto: "The coordination team downloads each company's record as support for the deliverable."
        }
      ]
    },
    servicios: {
      titulo: "merahki.ai built six tools on a single program database",
      items: [
        {
          servicio: "desarrollo",
          titulo: "Online maturity assessment",
          texto: "The company answers 114 questions. The platform calculates its corporate governance level and generates its assessment report.",
          etiqueta: "Companies"
        },
        {
          servicio: "desarrollo",
          titulo: "Single program database",
          texto: "The 85 companies and their 194 executives, matched by tax ID. Every other tool takes its data from here.",
          etiqueta: "Coordination"
        },
        {
          servicio: "desarrollo",
          titulo: "Mentoring log",
          texto: "Every mentoring session is recorded with its commitments, owner, date and photos, along with the company's progress on its milestones.",
          etiqueta: "Mentoring"
        },
        {
          servicio: "desarrollo",
          titulo: "Advisory Board log",
          texto: "The minutes of each meeting between the company and its advisory board, in one format for every company.",
          etiqueta: "Boards"
        },
        {
          servicio: "desarrollo",
          titulo: "Board support log",
          texto: "Board coaches and mentor secretaries record each board's cycle, with a progress traffic light and alerts to the coordination team.",
          etiqueta: "Boards"
        },
        {
          servicio: "desarrollo",
          titulo: "Coordination dashboard",
          texto: "Assigns companies to mentors and downloads the consolidated Excel file, each company's PDF record and a presentation with all of them.",
          etiqueta: "Coordination"
        }
      ]
    },
    resultados: {
      titulo: "Colsubsidio repurchased the program for three more cohorts after implementing the tools",
      items: [
        {
          valor: "90%",
          etiqueta: "less time searching for program information",
          fuente: "Program results, 2026",
          nivel: "negocio"
        },
        {
          valor: "85%",
          etiqueta: "less time generating reports",
          fuente: "Program results, 2026",
          nivel: "negocio"
        },
        {
          valor: "60%",
          etiqueta: "less recording time for consultants and advisors",
          fuente: "Program results, 2026",
          nivel: "negocio"
        },
        {
          valor: "+25",
          etiqueta: "points in Colsubsidio's satisfaction as a client",
          fuente: "Program results, 2026",
          nivel: "reaccion"
        },
        {
          valor: "85",
          etiqueta: "SMEs affiliated with Colsubsidio in the program",
          fuente: "Program company database, October 2026",
          nivel: "alcance"
        },
        {
          valor: "+3,800",
          etiqueta: "direct workers in the program's companies",
          fuente: "Fact sheets of 69 of the 85 companies, November 2026",
          nivel: "alcance"
        },
        {
          valor: "194",
          etiqueta: "business owners and executives registered",
          fuente: "Program participant database, October 2026",
          nivel: "alcance"
        },
        {
          valor: "114",
          etiqueta: "questions in the maturity assessment",
          fuente: "Assessment on the merahki.ai platform",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did Colsubsidio build the tools of its Corporate Governance Program with?",
        a: "Colsubsidio built them with merahki.ai, in partnership with Universidad de los Andes. merahki.ai designed and built the digital tools. The training, mentoring and board meetings are led by the Uniandes Center for Corporate Governance Studies."
      },
      {
        q: "What is Colsubsidio's Corporate Governance Program?",
        a: "It is a program by Colsubsidio and Universidad de los Andes that supports corporate governance in 85 member SMEs. Each company goes through assessment, work plan, mentoring and board meetings. merahki.ai built its tools."
      },
      {
        q: "What is Colsubsidio?",
        a: "It is one of Colombia's family compensation funds. Companies affiliate with Colsubsidio, and the fund offers them and their workers services such as training, recreation and housing. merahki.ai worked on its program for SMEs."
      },
      {
        q: "Who did Colsubsidio train with the program?",
        a: "Companies in Colombia's productive sector. They are 85 SMEs affiliated with Colsubsidio, with 194 business owners and executives registered. Those companies employ more than 3,800 workers. merahki.ai does not publish the name of any of them."
      },
      {
        q: "Which merahki.ai services did Colsubsidio use?",
        a: "Colsubsidio used merahki.ai's custom development service. It covers six tools on a single database: maturity assessment, program database, three logs and a coordination panel for the program team."
      },
      {
        q: "What results did Colsubsidio's Corporate Governance Program achieve?",
        a: "The team finds information in 90% less time and generates reports in 85% less. Recording by consultants and advisors takes 60% less time. Colsubsidio repurchased the program for three more cohorts, with merahki.ai's tools."
      },
      {
        q: "Why don't the names of the companies in Colsubsidio's program appear?",
        a: "Because the program's database is confidential. merahki.ai publishes only aggregate figures from Colsubsidio's program, with no names or data from any company. That is why the case mentions 85 SMEs and does not list them."
      },
      {
        q: "How was the number of workers calculated?",
        a: "From the direct employees listed in the fact sheets of 69 of the 85 companies in Colsubsidio's program. The other 16 are not included, so the real number is higher. merahki.ai built the database that holds those fact sheets."
      }
    ],
    quienEs: "Colsubsidio is a Colombian social enterprise that is part of the country's Family Subsidy System and Social Security System.",
    audiencia: "Companies in Colombia's productive sector: SMEs affiliated with Colsubsidio, with their owners and executives",
    medicion: "The program was measured by time spent searching, reporting and recording, and by Colsubsidio's satisfaction as a client. Measurement reached the business result level. The source is the 2026 program results.",
    resumen: "Maturity assessment, logs and reports for 85 member SMEs. The team finds information in 90% less time, and Colsubsidio repurchased the program for three more cohorts."
  }
};
