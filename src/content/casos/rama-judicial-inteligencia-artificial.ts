import type { CasoSpec } from "./armar";

// Caso Rama Judicial (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/rama-judicial-inteligencia-artificial.md
// Filas soar[25] y soar[32]. Cliente final: Escuela Judicial Rodrigo Lara Bonilla del Consejo Superior de la Judicatura
// (Rama Judicial). Sin nombrar a la universidad ni a su escuela ni a su aula virtual. Las cifras de inscritos, certificados,
// satisfacción y uso de IA salen del documento de trabajo público sobre el curso (junio de 2025). La hoja decía «+100
// inscritos» y el «27 ediciones y 1.281» de soar[32] es de Colombia Productiva (texto pegado por error en esa fila).
// merahki.ai editó los videos asincrónicos y diseñó las piezas gráficas: las clases en vivo y el contenido son de los profesores.
export const caso: CasoSpec = {
  slug: "rama-judicial-inteligencia-artificial",
  cliente: "Rama Judicial",
  grupo: "gobierno",
  contexto: {
    es: "Gobierno · 2024",
    en: "Government · 2024",
  },
  anio: 2024,
  servicioPrincipal: "virtualizacion",
  es: {
    seo: {
      title: "Caso Rama Judicial: curso de inteligencia artificial para 1.400 servidores judiciales | merahki.ai",
      description: "merahki.ai editó los videos y diseñó las piezas gráficas del curso de inteligencia artificial de la Escuela Judicial Rodrigo Lara Bonilla. Se inscribieron 1.400 servidores judiciales y se certificaron 1.227.",
    },
    titulo: "merahki.ai produjo los videos y piezas del curso de IA de la Rama Judicial, que certificó a 1.227 servidores judiciales",
    subtitulo: "1.400 servidores judiciales se inscribieron en el curso de la Escuela Judicial Rodrigo Lara Bonilla. merahki.ai editó los videos de las sesiones asincrónicas y diseñó las piezas del aula virtual.",
    puntos: [
      "Escuela Judicial Rodrigo Lara Bonilla, Rama Judicial",
      "1.400 inscritos, casi el 4 % de los servidores judiciales",
      "1.227 servidores judiciales certificados (88 %)",
    ],
    informe: {
      titulo: "Curso de IA para la administración de justicia · 2024",
      filas: [
        { etiqueta: "Inscritos que se certificaron", valor: 88, texto: "88 %" },
        { etiqueta: "Encuestados satisfechos o algo satisfechos con el curso", valor: 92.6, texto: "92,6 %" },
        { etiqueta: "Encuestados que lo recomendarían activamente", valor: 78, texto: "78 %" },
      ],
      pie: "Documento de trabajo sobre el curso, junio de 2025",
    },
    situacion: {
      titulo: "La Rama Judicial quería que sus servidores usaran la IA con criterio ético y legal",
      texto: "El curso tenía 50 horas y tres módulos. Cubría los fundamentos de la IA, sus aplicaciones en la justicia y las buenas prácticas de uso.",
      obstaculos: [
        {
          titulo: "1.400 inscritos de todas las regiones",
          texto: "Magistrados, jueces y empleados de la Rama se inscribieron de forma voluntaria. El curso combinaba 35 horas de sesiones en vivo y 15 horas asincrónicas.",
        },
        {
          titulo: "Un tema técnico para un público jurídico",
          texto: "Los contenidos de IA tenían que llegar en un lenguaje claro a personas sin formación en tecnología.",
        },
        {
          titulo: "La identidad de la Escuela Judicial",
          texto: "Cada video y cada pieza del aula virtual debía seguir el manual de marca de la Escuela Judicial Rodrigo Lara Bonilla.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai editó los videos asincrónicos y diseñó las piezas del curso",
      items: [
        {
          titulo: "Edición de los videos asincrónicos",
          texto: "Editamos los videos de las sesiones asincrónicas con cortinillas, nombre y cargo de cada profesor e imágenes de apoyo. Los profesores del curso entregaron el contenido.",
        },
        {
          titulo: "Serie de entrevistas",
          texto: "Para el taller de buenas prácticas editamos una serie de entrevistas con funcionarios judiciales y académicos. También editamos el video de bienvenida de la directora de la Escuela.",
        },
        {
          titulo: "Piezas gráficas del aula virtual",
          texto: "Diseñamos los banners de bienvenida, de los 3 módulos y de las 18 sesiones, con el manual de marca de la Escuela Judicial.",
        },
        {
          titulo: "Rondas de ajustes con el equipo académico",
          texto: "Cada video pasó por rondas de ajustes con la coordinación académica del curso en enero y febrero de 2024.",
        },
      ],
    },
    servicios: {
      titulo: "merahki.ai aportó la virtualización y la producción audiovisual del curso",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Piezas del aula virtual",
          texto: "Banners de bienvenida, módulos y sesiones para el aula virtual, alineados con el manual de marca de la Escuela Judicial.",
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Videos de las sesiones asincrónicas",
          texto: "Edición de los videos de los profesores y de la serie de entrevistas del taller de buenas prácticas.",
        },
      ],
    },
    resultados: {
      titulo: "El curso certificó a 1.227 de los 1.400 servidores judiciales inscritos",
      items: [
        { valor: "1.400", etiqueta: "servidores judiciales inscritos, casi el 4 % del total del país", fuente: "Documento de trabajo sobre el curso, junio de 2025" },
        { valor: "1.227", etiqueta: "servidores judiciales certificados, el 88 % de los inscritos", fuente: "Documento de trabajo sobre el curso, junio de 2025" },
        { valor: "92,6 %", etiqueta: "de los encuestados, satisfechos o algo satisfechos con el curso", fuente: "Documento de trabajo sobre el curso, junio de 2025" },
        { valor: "44 %", etiqueta: "usaba IA generativa al final del curso, frente al 26 % al inicio", fuente: "Documento de trabajo sobre el curso, junio de 2025" },
      ],
    },
    preguntas: [
      {
        q: "¿Qué hizo merahki.ai en este curso?",
        a: "Editó los videos de las sesiones asincrónicas y diseñó las piezas gráficas del aula virtual. Las sesiones en vivo y el contenido académico estuvieron a cargo de los profesores del curso.",
      },
      {
        q: "¿Quién definió el contenido?",
        a: "Los profesores y la coordinación académica del curso. merahki.ai llevó ese material a video y a piezas gráficas, con el manual de marca de la Escuela Judicial.",
      },
      {
        q: "¿Cómo se certificaron los servidores judiciales?",
        a: "Con asistencia a 9 de las 12 sesiones en vivo, el 75 %, y la revisión del contenido asincrónico. Se certificaron 1.227, el 88 % de los inscritos.",
      },
      {
        q: "¿Cambió el uso de la IA después del curso?",
        a: "En la encuesta de inicio, el 26 % dijo usar IA generativa. En la de cierre, el 44 %. Las dos encuestas tienen tamaños distintos, por eso la comparación sirve solo como señal.",
      },
    ],
    resumen: "Videos y piezas del curso de IA de la Escuela Judicial Rodrigo Lara Bonilla. 1.400 servidores judiciales inscritos y 1.227 certificados.",
  },
  en: {
    seo: {
      title: "Rama Judicial case: artificial intelligence course for 1,400 judicial employees | merahki.ai",
      description: "merahki.ai edited the videos and designed the visual pieces of the artificial intelligence course of the Rodrigo Lara Bonilla Judicial School of Colombia's Judicial Branch. 1,400 judicial employees enrolled and 1,227 earned the certificate.",
    },
    titulo: "merahki.ai produced the videos and visual pieces of an AI course that certified 1,227 employees of Colombia's Judicial Branch",
    subtitulo: "1,400 judicial employees enrolled in the course of the Rodrigo Lara Bonilla Judicial School. merahki.ai edited the videos for the asynchronous sessions and designed the pieces of the virtual classroom.",
    puntos: [
      "Rodrigo Lara Bonilla Judicial School, Judicial Branch",
      "1,400 enrolled, almost 4% of Colombia's judicial employees",
      "1,227 judicial employees certified (88%)",
    ],
    informe: {
      titulo: "AI course for the administration of justice · 2024",
      filas: [
        { etiqueta: "Enrolled employees who earned the certificate", valor: 88, texto: "88%" },
        { etiqueta: "Respondents fully or somewhat satisfied with the course", valor: 92.6, texto: "92.6%" },
        { etiqueta: "Respondents who would actively recommend it", valor: 78, texto: "78%" },
      ],
      pie: "Working paper on the course, June 2025",
    },
    situacion: {
      titulo: "The Judicial Branch wanted its employees to use AI with ethical and legal judgment",
      texto: "The course had 50 hours and three modules. It covered AI fundamentals, its applications in the justice sector and good practices for its use.",
      obstaculos: [
        {
          titulo: "1,400 enrolled from every region",
          texto: "Magistrates, judges and court staff enrolled voluntarily. The course combined 35 hours of live sessions with 15 asynchronous hours.",
        },
        {
          titulo: "A technical subject for a legal audience",
          texto: "The AI content had to reach people without technology training in clear language.",
        },
        {
          titulo: "The Judicial School's identity",
          texto: "Every video and every piece of the virtual classroom had to follow the brand manual of the Rodrigo Lara Bonilla Judicial School.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai edited the asynchronous videos and designed the course pieces",
      items: [
        {
          titulo: "Editing the asynchronous videos",
          texto: "We edited the videos for the asynchronous sessions with title cards, each professor's name and position, and supporting footage. The course professors provided the content.",
        },
        {
          titulo: "An interview series",
          texto: "For the good-practices workshop we edited a series of interviews with judicial officials and academics. We also edited the welcome video by the School's director.",
        },
        {
          titulo: "Visual pieces for the virtual classroom",
          texto: "We designed the banners for the welcome, the 3 modules and the 18 sessions, following the Judicial School's brand manual.",
        },
        {
          titulo: "Review rounds with the academic team",
          texto: "Each video went through rounds of adjustments with the course's academic coordination in January and February 2024.",
        },
      ],
    },
    servicios: {
      titulo: "merahki.ai provided the course's virtualization and audiovisual production",
      items: [
        {
          servicio: "virtualizacion",
          titulo: "Virtual classroom pieces",
          texto: "Welcome, module and session banners for the virtual classroom, aligned with the Judicial School's brand manual.",
        },
        {
          servicio: "contenido-interactivo",
          titulo: "Asynchronous session videos",
          texto: "Editing of the professors' videos and of the interview series for the good-practices workshop.",
        },
      ],
    },
    resultados: {
      titulo: "The course certified 1,227 of the 1,400 judicial employees who enrolled",
      items: [
        { valor: "1,400", etiqueta: "judicial employees enrolled, almost 4% of the country's total", fuente: "Working paper on the course, June 2025" },
        { valor: "1,227", etiqueta: "judicial employees certified, 88% of those enrolled", fuente: "Working paper on the course, June 2025" },
        { valor: "92.6%", etiqueta: "of respondents fully or somewhat satisfied with the course", fuente: "Working paper on the course, June 2025" },
        { valor: "44%", etiqueta: "used generative AI at the end, up from 26% at the start", fuente: "Working paper on the course, June 2025" },
      ],
    },
    preguntas: [
      {
        q: "What did merahki.ai do in this course?",
        a: "It edited the videos for the asynchronous sessions and designed the visual pieces of the virtual classroom. The course professors led the live sessions and the academic content.",
      },
      {
        q: "Who defined the content?",
        a: "The course professors and its academic coordination. merahki.ai turned that material into videos and visual pieces, following the Judicial School's brand manual.",
      },
      {
        q: "How did judicial employees earn the certificate?",
        a: "By attending 75% of the live sessions, that is 9 of 12, and reviewing the asynchronous content. 1,227 were certified, 88% of those enrolled.",
      },
      {
        q: "Did the use of AI change after the course?",
        a: "In the opening survey, 26% said they used generative AI. In the closing survey, 44% did. The two surveys have different sizes, so the comparison works only as a signal.",
      },
    ],
    resumen: "Videos and design pieces for the AI course of the Rodrigo Lara Bonilla Judicial School. 1,400 judicial employees enrolled and 1,227 certified.",
  },
};
