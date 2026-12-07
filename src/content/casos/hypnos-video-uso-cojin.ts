import type { CasoSpec } from "./armar";

// Caso Hypnos (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/hypnos-video-uso-cojin.md
// Hypnos es el cojín de HED (hedexperience.com), que firmó el brief como «HYPNOS EXPERIENCE» el 30-mar-2023. Escaleta en
// seis versiones (jun-oct 2023), grabación del 2-sep-2023 y entrega del 20-nov-2023: versión larga de 3:06 y corta de 1:22.
// Sin nombres de usuarios ni de la especialista de los testimonios. Sin afirmaciones médicas: el cliente no quería quedar
// clasificado como dispositivo médico.
export const caso: CasoSpec = {
  slug: "hypnos-video-uso-cojin",
  cliente: "Hypnos",
  grupo: "salud",
  contexto: { es: "Salud · 2023", en: "Health · 2023" },
  anio: 2023,
  servicioPrincipal: "customer-education",
  es: {
    seo: {
      title: "Caso Hypnos: video que enseña a usar el cojín, solo o con un cuidador | merahki.ai",
      description:
        "merahki.ai produjo el video que enseña a usar el cojín Hypnos a personas en recuperación y a sus cuidadores: seis situaciones de uso, testimonios y dos versiones, de 3 minutos y de 1 minuto 22 segundos.",
    },
    titulo: "merahki.ai produjo el video que enseña a usar el cojín Hypnos a personas en recuperación y a sus cuidadores",
    subtitulo:
      "El video muestra seis situaciones de uso, de la persona sola a la que tiene un cuidador profesional. Hypnos recibió una versión de 3 minutos y otra de 1 minuto 22 segundos.",
    puntos: ["Hypnos · cojín para descansar en la cama", "Dos versiones: 3 minutos y 1 minuto 22 segundos", "Seis situaciones de uso, con y sin cuidador"],
    situacion: {
      titulo: "Hypnos necesitaba mostrar cómo se usa su cojín en la cama",
      texto:
        "Hypnos es un cojín en forma de cuña de HED, una empresa que diseña soluciones de salud con médicos, pacientes y cuidadores. En 2023 pidió un video para que se entienda cómo usarlo.",
      obstaculos: [
        {
          titulo: "El uso tiene un orden",
          texto: "Hay que ponerlo, ajustarlo sobre los muslos, girarse con él y quitarlo. Cada paso tiene su orden, como meter primero la pierna con menor movilidad.",
        },
        {
          titulo: "Personas con y sin ayuda",
          texto: "Unos lo usan solos y otros con un familiar o con un cuidador profesional. El video tenía que servir en los tres casos.",
        },
        {
          titulo: "Explicar sin parecer un dispositivo médico",
          texto: "Hypnos quería resaltar la alineación de la cadera y los beneficios del cojín sin quedar clasificado como dispositivo médico.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai armó la escaleta, grabó el uso del cojín y editó dos versiones",
      items: [
        {
          titulo: "Brief con el equipo de Hypnos",
          texto:
            "En marzo de 2023 definimos qué mostrar, para quién y con qué tono. La persona representativa eran mujeres de más de 50 años y el lenguaje, instruccional.",
        },
        {
          titulo: "Escaleta en seis versiones",
          texto: "Con la información del producto que entregó Hypnos, armamos la escaleta y la ajustamos con el cliente entre junio y octubre de 2023.",
        },
        {
          titulo: "Grabación del uso y los testimonios",
          texto: "En septiembre de 2023 grabamos las situaciones de uso del cojín y los testimonios de usuarios y de una especialista.",
        },
        {
          titulo: "Edición en dos versiones",
          texto: "En noviembre de 2023 entregamos una versión larga de 3 minutos y una corta de 1 minuto 22 segundos, con narración.",
        },
      ],
    },
    servicios: {
      titulo: "El video combina el tutorial de uso con testimonios de usuarios y de una especialista",
      items: [
        {
          servicio: "customer-education",
          titulo: "Tutorial de uso del producto",
          texto: "Cómo ponerse el cojín, girarse en la cama y quitárselo, solo, con un familiar o con un cuidador profesional.",
        },
        {
          servicio: "customer-education",
          titulo: "Testimonios para decidir la compra",
          texto: "Usuarios y una especialista cuentan su experiencia. El video cierra con la misión de HED y la invitación a adquirir el cojín.",
        },
      ],
    },
    resultados: {
      titulo: "Hypnos recibió en noviembre de 2023 su video tutorial en dos versiones",
      items: [
        { valor: "2", etiqueta: "versiones del video: una de 3 minutos y otra de 1 minuto 22 segundos", fuente: "Carpeta de entregables del proyecto, noviembre de 2023" },
        { valor: "6", etiqueta: "situaciones de uso: solo, con un familiar o con un cuidador profesional", fuente: "Escaleta final del video, octubre de 2023" },
        { valor: "1", etiqueta: "día de grabación, el 2 de septiembre de 2023", fuente: "Material en bruto del proyecto, 2023" },
      ],
    },
    preguntas: [
      {
        q: "¿Quién aportó la información del producto?",
        a: "Hypnos. Su equipo entregó cómo se usa el cojín, sus beneficios y el público al que va dirigido. merahki.ai armó la escaleta, grabó, editó y ajustó el video con el cliente.",
      },
      {
        q: "¿Cuánto tardó el proyecto?",
        a: "Unos ocho meses. El brief es de marzo de 2023, la escaleta se ajustó entre junio y octubre, la grabación fue en septiembre y la entrega en noviembre.",
      },
      {
        q: "¿Hacen videos de uso para otros productos?",
        a: "Sí. Partimos de la información que entrega la empresa y producimos tutoriales, videos cortos o cursos para que sus clientes aprendan a usar el producto.",
      },
    ],
    resumen: "Video que enseña a usar el cojín, solo o con un cuidador: seis situaciones de uso, testimonios y dos versiones.",
  },
  en: {
    seo: {
      title: "Hypnos case: a video that teaches how to use the cushion, alone or with a caregiver | merahki.ai",
      description:
        "merahki.ai produced the video that teaches people in recovery and their caregivers how to use the Hypnos cushion: six use situations, testimonials and two cuts, of 3 minutes and 1 minute 22 seconds.",
    },
    titulo: "merahki.ai produced the video that teaches people in recovery and their caregivers how to use the Hypnos cushion",
    subtitulo:
      "The video shows six use situations, from a person alone to one with a professional caregiver. Hypnos received a 3-minute cut and a 1-minute-22-second cut.",
    puntos: ["Hypnos · a cushion for resting in bed", "Two cuts: 3 minutes and 1 minute 22 seconds", "Six use situations, with and without a caregiver"],
    situacion: {
      titulo: "Hypnos needed to show how its cushion is used in bed",
      texto:
        "Hypnos is a wedge cushion made by HED, a company that designs health solutions with doctors, patients and caregivers. In 2023 it asked for a video that makes its use clear.",
      obstaculos: [
        {
          titulo: "Using it follows an order",
          texto: "You put it on, adjust it over the thighs, turn over with it and take it off. Each step has an order, like inserting the less mobile leg first.",
        },
        {
          titulo: "People with and without help",
          texto: "Some use it alone and others with a family member or a professional caregiver. The video had to work in all three cases.",
        },
        {
          titulo: "Explaining without looking like a medical device",
          texto: "Hypnos wanted to highlight hip alignment and the cushion's benefits without being classified as a medical device.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai built the shot outline, filmed the cushion in use and edited two cuts",
      items: [
        {
          titulo: "Brief with the Hypnos team",
          texto:
            "In March 2023 we defined what to show, for whom and in what tone. The reference persona was women over 50, and the language had to be instructional.",
        },
        {
          titulo: "Shot outline in six versions",
          texto: "With the product information Hypnos provided, we built the shot outline and adjusted it with the client between June and October 2023.",
        },
        {
          titulo: "Filming the use and the testimonials",
          texto: "In September 2023 we filmed the cushion's use situations and the testimonials of users and a specialist.",
        },
        {
          titulo: "Editing two cuts",
          texto: "In November 2023 we delivered a 3-minute long cut and a 1-minute-22-second short cut, with narration.",
        },
      ],
    },
    servicios: {
      titulo: "The video combines a how-to tutorial with testimonials from users and a specialist",
      items: [
        {
          servicio: "customer-education",
          titulo: "Product how-to tutorial",
          texto: "How to put the cushion on, turn over in bed and take it off, alone, with a family member or with a professional caregiver.",
        },
        {
          servicio: "customer-education",
          titulo: "Testimonials for the purchase decision",
          texto: "Users and a specialist share their experience. The video closes with HED's mission and an invitation to get the cushion.",
        },
      ],
    },
    resultados: {
      titulo: "Hypnos received its tutorial video in two cuts in November 2023",
      items: [
        { valor: "2", etiqueta: "cuts of the video: one of 3 minutes and one of 1:22", fuente: "Project deliverables folder, November 2023" },
        { valor: "6", etiqueta: "use situations: alone, with a family member or with a professional caregiver", fuente: "Final shot outline, October 2023" },
        { valor: "1", etiqueta: "day of filming, on September 2, 2023", fuente: "Project raw footage, 2023" },
      ],
    },
    preguntas: [
      {
        q: "Who provided the product information?",
        a: "Hypnos. Its team explained how the cushion is used, its benefits and its audience. merahki.ai built the shot outline, filmed, edited and adjusted the video with the client.",
      },
      {
        q: "How long did the project take?",
        a: "About eight months. The brief dates from March 2023, the shot outline was adjusted from June to October, filming was in September and delivery in November.",
      },
      {
        q: "Do you make how-to videos for other products?",
        a: "Yes. We start from the information the company provides and produce tutorials, short videos or courses so its customers learn to use the product.",
      },
    ],
    resumen: "Video that teaches how to use the cushion, alone or with a caregiver: six use situations, testimonials and two cuts.",
  },
};
