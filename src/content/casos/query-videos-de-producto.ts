import type { CasoSpec } from "./armar";

// Caso Query (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/query-videos-de-producto.md
// No está en la hoja SOAR. Evidencia en Drive «27. QUERY» y Gmail: alcance de 5 videos confirmado el 23-jul-2025,
// escaletas enviadas el 1-ago, rodaje el viernes 15-ago y 7 videos entregados el 5-sep-2025 (de 0:27 a 0:51).
// Son videos de producto para prospectos («Solicita tu demo»): encuadre honesto en Customer Education antes de la venta.
// Sin las cifras de uso de Query del documento interno (son afirmaciones del cliente, no resultados de merahki.ai).
export const caso: CasoSpec = {
  slug: "query-videos-de-producto",
  cliente: "Query",
  grupo: "empresas",
  contexto: { es: "Software para pymes · 2025", en: "SME software · 2025" },
  anio: 2025,
  servicioPrincipal: "customer-education",
  es: {
    seo: {
      title: "Caso Query: 7 videos cortos que explican su plataforma a las pymes | merahki.ai",
      description:
        "merahki.ai produjo para Query 7 videos de 27 a 51 segundos que muestran cómo su plataforma de gestión reemplaza el Excel en una pyme, a partir de los guiones de Query.",
    },
    titulo: "merahki.ai produjo para Query 7 videos de menos de un minuto que muestran cómo funciona su plataforma",
    subtitulo:
      "A partir de los guiones de Query, merahki.ai armó las escaletas, grabó y editó cada video con las pantallas de la plataforma. Cada uno invita a pedir una demo.",
    puntos: ["Query · plataforma de gestión para pymes", "7 videos de 27 a 51 segundos", "Del alcance a la entrega en 6 semanas"],
    situacion: {
      titulo: "Query necesitaba explicar en menos de un minuto qué hace su plataforma",
      texto:
        "Query es una plataforma de gestión para pymes, con módulos de compras, ventas, contabilidad, producción, CRM y trabajo de campo. En 2025 quería videos cortos que llevaran a pedir una demo.",
      obstaculos: [
        {
          titulo: "Un producto con muchos módulos",
          texto: "Cada video tenía que mostrar una sola función, como los tableros, los permisos por rol o la app de campo, sin perder al espectador.",
        },
        {
          titulo: "Un comprador que trabaja en Excel",
          texto: "Muchas pymes manejan su operación en Excel y WhatsApp. Los videos tenían que mostrar que Query conserva la lógica de sus tablas.",
        },
        {
          titulo: "La comparación con un ERP tradicional",
          texto: "Query se presenta como una opción más simple y flexible que un ERP tradicional. Esa diferencia tenía que verse en pantalla.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai llevó los guiones de Query a 7 videos en seis semanas",
      items: [
        {
          titulo: "Escaletas de cada video",
          texto: "Pasamos cada guion a una escaleta con imagen, audio, texto y tiempo por escena. Query las recibió el 1 de agosto de 2025.",
        },
        {
          titulo: "Plan de rodaje y grabación",
          texto: "Planeamos el rodaje con Query y grabamos en su oficina el 15 de agosto de 2025, en una sola jornada.",
        },
        {
          titulo: "Edición con las pantallas del producto",
          texto: "El equipo de Query grabó las pantallas de la plataforma. Las editamos junto con el rodaje, los títulos y la música.",
        },
        {
          titulo: "Siete videos entregados",
          texto: "El 5 de septiembre de 2025 entregamos 7 videos de 27 a 51 segundos, algunos con una versión alterna.",
        },
      ],
    },
    servicios: {
      titulo: "Los videos explican el producto a las pymes antes de que pidan una demo",
      items: [
        {
          servicio: "customer-education",
          titulo: "Videos de producto",
          texto: "Cada video muestra una función de Query en menos de un minuto: tableros, permisos por rol, app de campo o automatizaciones sin código.",
        },
        {
          servicio: "customer-education",
          titulo: "Producción de principio a fin",
          texto: "Escaletas, plan de rodaje, grabación en la oficina del cliente, edición, títulos y música.",
        },
      ],
    },
    resultados: {
      titulo: "Query recibió 7 videos de producto seis semanas después de confirmar el alcance",
      items: [
        { valor: "7", etiqueta: "videos de producto de 27 a 51 segundos", fuente: "Carpeta de entregables del proyecto, septiembre de 2025" },
        { valor: "6 semanas", etiqueta: "de la confirmación del alcance a la entrega", fuente: "Correos y entregables del proyecto, 2025" },
        { valor: "1", etiqueta: "jornada de grabación en la oficina de Query", fuente: "Correos del rodaje, agosto de 2025" },
      ],
    },
    preguntas: [
      {
        q: "¿Quién escribió los guiones?",
        a: "El equipo de Query. merahki.ai los convirtió en escaletas, planeó y grabó el rodaje, y editó los videos con las grabaciones de pantalla que entregó Query.",
      },
      {
        q: "¿Para qué sirven los videos?",
        a: "Para explicar el producto a pymes que todavía manejan su operación en Excel. Cada video termina con la invitación a pedir una demo de Query.",
      },
      {
        q: "¿Cuánto dura cada video?",
        a: "Entre 27 y 51 segundos. Cada uno se centra en una función de la plataforma.",
      },
      {
        q: "¿Producen videos de producto para otras empresas de software?",
        a: "Sí. Partimos de los guiones o el material del cliente y producimos videos cortos, tutoriales o cursos para sus clientes.",
      },
    ],
    resumen: "7 videos de menos de un minuto que muestran cómo su plataforma de gestión reemplaza el Excel en una pyme.",
  },
  en: {
    seo: {
      title: "Query case: 7 short videos that explain its platform to SMEs | merahki.ai",
      description:
        "merahki.ai produced 7 videos of 27 to 51 seconds for Query that show how its management platform replaces spreadsheets in an SME, built from Query's own scripts.",
    },
    titulo: "merahki.ai produced 7 videos under one minute for Query that show how its platform works",
    subtitulo:
      "From Query's scripts, merahki.ai built the shot outlines, filmed and edited each video with the platform's screens. Each one invites viewers to request a demo.",
    puntos: ["Query · management platform for SMEs", "7 videos of 27 to 51 seconds", "From scope to delivery in 6 weeks"],
    situacion: {
      titulo: "Query needed to explain what its platform does in under a minute",
      texto:
        "Query is a management platform for SMEs, with modules for purchasing, sales, accounting, production, CRM and field work. In 2025 it wanted short videos that lead to a demo request.",
      obstaculos: [
        {
          titulo: "A product with many modules",
          texto: "Each video had to show a single feature, like dashboards, role-based permissions or the field app, without losing the viewer.",
        },
        {
          titulo: "A buyer who works in spreadsheets",
          texto: "Many SMEs run their operations on Excel and WhatsApp. The videos had to show that Query keeps the logic of their tables.",
        },
        {
          titulo: "The comparison with a traditional ERP",
          texto: "Query presents itself as a simpler, more flexible option than a traditional ERP. That difference had to show on screen.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai turned Query's scripts into 7 videos in six weeks",
      items: [
        {
          titulo: "A shot outline for each video",
          texto: "We turned each script into a shot outline with image, audio, text and timing per scene. Query received them on August 1, 2025.",
        },
        {
          titulo: "Shooting plan and filming",
          texto: "We planned the shoot with Query and filmed at its office on August 15, 2025, in a single day.",
        },
        {
          titulo: "Editing with the product screens",
          texto: "Query's team recorded the platform screens. We edited them together with the footage, titles and music.",
        },
        {
          titulo: "Seven videos delivered",
          texto: "On September 5, 2025 we delivered 7 videos of 27 to 51 seconds, some with an alternate version.",
        },
      ],
    },
    servicios: {
      titulo: "The videos explain the product to SMEs before they request a demo",
      items: [
        {
          servicio: "customer-education",
          titulo: "Product videos",
          texto: "Each video shows one Query feature in under a minute: dashboards, role-based permissions, the field app or no-code automations.",
        },
        {
          servicio: "customer-education",
          titulo: "Full production",
          texto: "Shot outlines, shooting plan, filming at the client's office, editing, titles and music.",
        },
      ],
    },
    resultados: {
      titulo: "Query received 7 product videos six weeks after confirming the scope",
      items: [
        { valor: "7", etiqueta: "product videos of 27 to 51 seconds", fuente: "Project deliverables folder, September 2025" },
        { valor: "6 weeks", etiqueta: "from scope confirmation to delivery", fuente: "Project emails and deliverables, 2025" },
        { valor: "1", etiqueta: "day of filming at Query's office", fuente: "Shoot emails, August 2025" },
      ],
    },
    preguntas: [
      {
        q: "Who wrote the scripts?",
        a: "Query's team. merahki.ai turned them into shot outlines, planned and filmed the shoot, and edited the videos with the screen recordings Query provided.",
      },
      {
        q: "What are the videos for?",
        a: "To explain the product to SMEs that still run their operations on spreadsheets. Each video ends with an invitation to request a Query demo.",
      },
      {
        q: "How long is each video?",
        a: "Between 27 and 51 seconds. Each one focuses on a single feature of the platform.",
      },
      {
        q: "Do you produce product videos for other software companies?",
        a: "Yes. We start from the client's scripts or materials and produce short videos, tutorials or courses for its customers.",
      },
    ],
    resumen: "7 videos under one minute that show how its management platform replaces spreadsheets in an SME.",
  },
};
