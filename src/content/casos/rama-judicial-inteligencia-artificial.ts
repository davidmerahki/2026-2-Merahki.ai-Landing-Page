import type { CasoSpec } from "./armar";

// Caso Rama Judicial (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/rama-judicial-inteligencia-artificial.md
// Filas soar[25] y soar[32]. Cliente final: Escuela Judicial del Consejo Superior de la Judicatura
// (Rama Judicial). Sin nombrar a la universidad ni a su escuela ni a su aula virtual. Las cifras de inscritos, certificados,
// satisfacción y uso de IA salen del documento de trabajo público sobre el curso (junio de 2025). La hoja decía «+100
// inscritos» y el «27 ediciones y 1.281» de soar[32] es de Colombia Productiva (texto pegado por error en esa fila).
// merahki.ai editó los videos asincrónicos y diseñó las piezas gráficas: las clases en vivo y el contenido son de los profesores.
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "rama-judicial-inteligencia-artificial",
  cliente: "Rama Judicial",
  grupo: "gobierno",
  contexto: {
    es: "Gobierno · 2024",
    en: "Government · 2024"
  },
  anio: 2024,
  servicioPrincipal: "virtualizacion",
  nombreEn: "Judicial Branch",
  audiencias: ["equipo", "servidores-publicos"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  principal: {
    es: {
      valor: "1.227",
      etiqueta: "servidores judiciales certificados en IA"
    },
    en: {
      valor: "1,227",
      etiqueta: "judicial employees certified in AI"
    }
  },
  catalogo: ["virtualizacion", "formacion-equipo", "lms", "credenciales-pok"],
  es: {
    seo: {
      title: "Caso Rama Judicial: curso de inteligencia artificial para 1.400 servidores judiciales | merahki.ai",
      description: "merahki.ai editó los videos y diseñó las piezas gráficas del curso de inteligencia artificial de la Escuela Judicial. Se inscribieron 1.400 servidores judiciales y se certificaron 1.227."
    },
    titulo: "merahki.ai produjo los videos y piezas del curso de IA de la Rama Judicial, que certificó a 1.227 servidores judiciales",
    subtitulo: "1.400 servidores judiciales se inscribieron en el curso de la Escuela Judicial. merahki.ai editó los videos de las sesiones asincrónicas y diseñó las piezas del aula virtual.",
    puntos: [
      "Escuela Judicial de la Rama Judicial",
      "1.400 inscritos, casi el 4 % de los servidores judiciales",
      "1.227 servidores judiciales certificados (88 %)"
    ],
    informe: {
      titulo: "Curso de IA para la administración de justicia · 2024",
      filas: [
        {
          etiqueta: "Inscritos que se certificaron",
          valor: 88,
          texto: "88 %"
        },
        {
          etiqueta: "Encuestados satisfechos o algo satisfechos con el curso",
          valor: 92.6,
          texto: "92,6 %"
        },
        {
          etiqueta: "Encuestados que lo recomendarían activamente",
          valor: 78,
          texto: "78 %"
        }
      ],
      pie: "Documento de trabajo sobre el curso, junio de 2025"
    },
    situacion: {
      titulo: "La Rama Judicial quería que sus servidores usaran la IA con criterio ético y legal",
      texto: "El curso tenía 50 horas y tres módulos. Cubría los fundamentos de la IA, sus aplicaciones en la justicia y las buenas prácticas de uso.",
      obstaculos: [
        {
          titulo: "1.400 inscritos de todas las regiones",
          texto: "Magistrados, jueces y empleados de la Rama se inscribieron de forma voluntaria. El curso combinaba 35 horas de sesiones en vivo y 15 horas asincrónicas."
        },
        {
          titulo: "Un tema técnico para un público jurídico",
          texto: "Los contenidos de IA tenían que llegar en un lenguaje claro a personas sin formación en tecnología."
        },
        {
          titulo: "La identidad de la Escuela Judicial",
          texto: "Cada video y cada pieza del aula virtual debía seguir el manual de marca de la Escuela Judicial."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai editó los videos asincrónicos y diseñó las piezas del curso",
      items: [
        {
          titulo: "Edición de los videos asincrónicos",
          texto: "Editamos los videos de las sesiones asincrónicas con cortinillas, nombre y cargo de cada profesor e imágenes de apoyo. Los profesores del curso entregaron el contenido."
        },
        {
          titulo: "Serie de entrevistas",
          texto: "Para el taller de buenas prácticas editamos una serie de entrevistas con funcionarios judiciales y académicos. También editamos el video de bienvenida de la directora de la Escuela."
        },
        {
          titulo: "Piezas gráficas del aula virtual",
          texto: "Diseñamos los banners de bienvenida, de los 3 módulos y de las 18 sesiones, con el manual de marca de la Escuela Judicial."
        },
        {
          titulo: "Rondas de ajustes con el equipo académico",
          texto: "Cada video pasó por rondas de ajustes con la coordinación académica del curso en enero y febrero de 2024."
        }
      ]
    },
    servicios: {
      titulo: "merahki.ai aportó la virtualización y la producción audiovisual del curso",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Piezas del aula virtual",
          texto: "Banners de bienvenida, módulos y sesiones para el aula virtual, alineados con el manual de marca de la Escuela Judicial."
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Videos de las sesiones asincrónicas",
          texto: "Edición de los videos de los profesores y de la serie de entrevistas del taller de buenas prácticas."
        }
      ]
    },
    resultados: {
      titulo: "El curso certificó a 1.227 de los 1.400 servidores judiciales inscritos",
      items: [
        {
          valor: "44 %",
          etiqueta: "usaba IA generativa al final del curso, frente al 26 % al inicio",
          fuente: "Documento de trabajo sobre el curso, junio de 2025",
          nivel: "comportamiento"
        },
        {
          valor: "92,6 %",
          etiqueta: "de los encuestados, satisfechos o algo satisfechos con el curso",
          fuente: "Documento de trabajo sobre el curso, junio de 2025",
          nivel: "reaccion"
        },
        {
          valor: "1.400",
          etiqueta: "servidores judiciales inscritos, casi el 4 % del total del país",
          fuente: "Documento de trabajo sobre el curso, junio de 2025",
          nivel: "alcance"
        },
        {
          valor: "1.227",
          etiqueta: "servidores judiciales certificados, el 88 % de los inscritos",
          fuente: "Documento de trabajo sobre el curso, junio de 2025",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo la Rama Judicial los videos de su curso de IA?",
        a: "La Rama Judicial los hizo con merahki.ai. merahki.ai editó los videos de las sesiones asincrónicas y diseñó las piezas del aula virtual. Las sesiones en vivo y el contenido estuvieron a cargo de los profesores del curso."
      },
      {
        q: "¿Qué es el curso de IA de la Rama Judicial?",
        a: "Es un curso de 50 horas de la Escuela Judicial de la Rama Judicial. Cubre los fundamentos de la IA, sus aplicaciones en la justicia y las buenas prácticas de uso. merahki.ai produjo sus videos y piezas gráficas."
      },
      {
        q: "¿A quién formó la Rama Judicial con su curso de IA?",
        a: "A magistrados, jueces y empleados de la Rama Judicial, que se inscribieron de forma voluntaria. Fueron 1.400 inscritos de todas las regiones, casi el 4 % de los servidores judiciales. merahki.ai hizo las piezas que ellos vieron."
      },
      {
        q: "¿Qué servicios de merahki.ai usó la Rama Judicial?",
        a: "La Rama Judicial usó dos servicios de merahki.ai: virtualización de cursos y contenido interactivo. Con ellos se editaron los videos asincrónicos y una serie de entrevistas, y se diseñaron los banners de los 3 módulos y las 18 sesiones."
      },
      {
        q: "¿Qué resultados tuvo el curso de IA de la Rama Judicial?",
        a: "Certificó a 1.227 de los 1.400 inscritos, el 88 %. El 92,6 % de los encuestados quedó satisfecho o algo satisfecho. El uso de IA generativa en la Rama Judicial pasó de 26 % a 44 %. merahki.ai produjo los videos."
      },
      {
        q: "¿Cómo se certificaron los servidores de la Rama Judicial?",
        a: "Con asistencia a 9 de las 12 sesiones en vivo, el 75 %, y la revisión del contenido asincrónico. En la Rama Judicial se certificaron 1.227 personas. merahki.ai editó los videos de ese contenido asincrónico."
      }
    ],
    audiencia: "Magistrados, jueces y empleados de la Rama Judicial",
    medicion: "El curso se midió por inscritos, certificados, satisfacción y uso de IA generativa antes y después. La medición llegó hasta el comportamiento. Las dos encuestas tienen tamaños distintos, así que el cambio sirve como señal.",
    resumen: "Videos y piezas del curso de IA de la Escuela Judicial. 1.400 servidores judiciales inscritos y 1.227 certificados."
  },
  en: {
    seo: {
      title: "Rama Judicial case: artificial intelligence course for 1,400 judicial employees | merahki.ai",
      description: "merahki.ai edited the videos and designed the visual pieces of the artificial intelligence course of the Judicial School of Colombia's Judicial Branch. 1,400 judicial employees enrolled and 1,227 earned the certificate."
    },
    titulo: "merahki.ai produced the videos and visual pieces of an AI course that certified 1,227 employees of Colombia's Judicial Branch",
    subtitulo: "1,400 judicial employees enrolled in the course of the Judicial School. merahki.ai edited the videos for the asynchronous sessions and designed the pieces of the virtual classroom.",
    puntos: [
      "Judicial School of the Judicial Branch",
      "1,400 enrolled, almost 4% of Colombia's judicial employees",
      "1,227 judicial employees certified (88%)"
    ],
    informe: {
      titulo: "AI course for the administration of justice · 2024",
      filas: [
        {
          etiqueta: "Enrolled employees who earned the certificate",
          valor: 88,
          texto: "88%"
        },
        {
          etiqueta: "Respondents fully or somewhat satisfied with the course",
          valor: 92.6,
          texto: "92.6%"
        },
        {
          etiqueta: "Respondents who would actively recommend it",
          valor: 78,
          texto: "78%"
        }
      ],
      pie: "Working paper on the course, June 2025"
    },
    situacion: {
      titulo: "The Judicial Branch wanted its employees to use AI with ethical and legal judgment",
      texto: "The course had 50 hours and three modules. It covered AI fundamentals, its applications in the justice sector and good practices for its use.",
      obstaculos: [
        {
          titulo: "1,400 enrolled from every region",
          texto: "Magistrates, judges and court staff enrolled voluntarily. The course combined 35 hours of live sessions with 15 asynchronous hours."
        },
        {
          titulo: "A technical subject for a legal audience",
          texto: "The AI content had to reach people without technology training in clear language."
        },
        {
          titulo: "The Judicial School's identity",
          texto: "Every video and every piece of the virtual classroom had to follow the brand manual of the Judicial School."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai edited the asynchronous videos and designed the course pieces",
      items: [
        {
          titulo: "Editing the asynchronous videos",
          texto: "We edited the videos for the asynchronous sessions with title cards, each professor's name and position, and supporting footage. The course professors provided the content."
        },
        {
          titulo: "An interview series",
          texto: "For the good-practices workshop we edited a series of interviews with judicial officials and academics. We also edited the welcome video by the School's director."
        },
        {
          titulo: "Visual pieces for the virtual classroom",
          texto: "We designed the banners for the welcome, the 3 modules and the 18 sessions, following the Judicial School's brand manual."
        },
        {
          titulo: "Review rounds with the academic team",
          texto: "Each video went through rounds of adjustments with the course's academic coordination in January and February 2024."
        }
      ]
    },
    servicios: {
      titulo: "merahki.ai provided the course's virtualization and audiovisual production",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Virtual classroom pieces",
          texto: "Welcome, module and session banners for the virtual classroom, aligned with the Judicial School's brand manual."
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Asynchronous session videos",
          texto: "Editing of the professors' videos and of the interview series for the good-practices workshop."
        }
      ]
    },
    resultados: {
      titulo: "The course certified 1,227 of the 1,400 judicial employees who enrolled",
      items: [
        {
          valor: "44%",
          etiqueta: "used generative AI at the end, up from 26% at the start",
          fuente: "Working paper on the course, June 2025",
          nivel: "comportamiento"
        },
        {
          valor: "92.6%",
          etiqueta: "of respondents fully or somewhat satisfied with the course",
          fuente: "Working paper on the course, June 2025",
          nivel: "reaccion"
        },
        {
          valor: "1,400",
          etiqueta: "judicial employees enrolled, almost 4% of the country's total",
          fuente: "Working paper on the course, June 2025",
          nivel: "alcance"
        },
        {
          valor: "1,227",
          etiqueta: "judicial employees certified, 88% of those enrolled",
          fuente: "Working paper on the course, June 2025",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did Colombia's Judicial Branch produce its AI course videos with?",
        a: "The Judicial Branch produced them with merahki.ai. merahki.ai edited the videos of the self-paced sessions and designed the pieces of the virtual classroom. The live sessions and the content were led by the course professors."
      },
      {
        q: "What is the Judicial Branch's AI course?",
        a: "It is a 50-hour course by the Judicial School of Colombia's Judicial Branch. It covers the foundations of AI, its uses in justice and good practices. merahki.ai produced its videos and visual pieces."
      },
      {
        q: "Who did the Judicial Branch train with its AI course?",
        a: "Magistrates, judges and employees of the Judicial Branch, who enrolled voluntarily. There were 1,400 enrollees from every region, almost 4% of judicial employees. merahki.ai made the pieces they watched."
      },
      {
        q: "Which merahki.ai services did the Judicial Branch use?",
        a: "The Judicial Branch used two merahki.ai services: course virtualization and interactive content. Together they covered editing the self-paced videos and an interview series, and designing the banners for the 3 modules and 18 sessions."
      },
      {
        q: "What results did the Judicial Branch's AI course achieve?",
        a: "It certified 1,227 of the 1,400 enrollees, or 88%. In the survey, 92.6% were satisfied or somewhat satisfied. Generative AI use in the Judicial Branch went from 26% to 44%. merahki.ai produced the videos."
      },
      {
        q: "How were Judicial Branch employees certified?",
        a: "By attending 9 of the 12 live sessions, or 75%, and reviewing the self-paced content. In the Judicial Branch, 1,227 people were certified. merahki.ai edited the videos of that self-paced content."
      }
    ],
    audiencia: "Magistrates, judges and employees of Colombia's Judicial Branch",
    medicion: "The course was measured by enrollment, certificates, satisfaction and generative AI use before and after. Measurement reached the behavior level. The two surveys differ in size, so the change works as a signal.",
    resumen: "Videos and design pieces for the AI course of the Judicial School. 1,400 judicial employees enrolled and 1,227 certified."
  }
};
