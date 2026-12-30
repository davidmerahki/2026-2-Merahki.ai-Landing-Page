import type { CasoSpec } from "./armar";

// Caso Hypnos (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/hypnos-video-uso-cojin.md
// Hypnos es el cojín de HED (hedexperience.com), que firmó el brief como «HYPNOS EXPERIENCE» el 30-mar-2023. Escaleta en
// seis versiones (jun-oct 2023), grabación del 2-sep-2023 y entrega del 20-nov-2023: versión larga de 3:06 y corta de 1:22.
// Sin nombres de usuarios ni de la especialista de los testimonios. Sin afirmaciones médicas: el cliente no quería quedar
// clasificado como dispositivo médico.
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "hypnos-video-uso-cojin",
  cliente: "Hypnos",
  grupo: "salud",
  contexto: {
    es: "Salud · 2023",
    en: "Health · 2023"
  },
  anio: 2023,
  servicioPrincipal: "customer-education",
  audiencias: ["clientes"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  fuenteQuienEs: "https://hedexperience.com/",
  principal: {
    es: {
      valor: "6",
      etiqueta: "situaciones de uso en un video de Customer Education"
    },
    en: {
      valor: "6",
      etiqueta: "use situations in one Customer Education video"
    }
  },
  catalogo: ["customer-education", "virtualizacion", "contenido-interactivo", "tiziano"],
  es: {
    seo: {
      title: "Caso Hypnos: Customer Education en video para enseñar a usar un cojín | merahki.ai",
      description: "merahki.ai produjo para Hypnos un video de Customer Education que enseña 6 situaciones de uso de su cojín a personas en recuperación y a sus cuidadores, en dos versiones."
    },
    titulo: "merahki.ai produjo para Hypnos un video de Customer Education con 6 situaciones de uso de su cojín",
    subtitulo: "El video enseña a usar el cojín a personas en recuperación y a sus cuidadores, solas o con ayuda. Hypnos recibió una versión de 3 minutos y otra de 1 minuto 22 segundos.",
    puntos: [
      "Hypnos · Customer Education para un cojín de descanso",
      "2 versiones: 3 minutos y 1 minuto 22 segundos",
      "6 situaciones de uso, con y sin cuidador"
    ],
    situacion: {
      titulo: "Hypnos necesitaba mostrar cómo se usa su cojín en la cama",
      texto: "Hypnos es un cojín en forma de cuña de HED, una empresa que diseña soluciones de salud con médicos, pacientes y cuidadores. En 2023 pidió un video para que se entienda cómo usarlo.",
      obstaculos: [
        {
          titulo: "El uso tiene un orden",
          texto: "Hay que ponerlo, ajustarlo sobre los muslos, girarse con él y quitarlo. Cada paso tiene su orden, como meter primero la pierna con menor movilidad."
        },
        {
          titulo: "Personas con y sin ayuda",
          texto: "Unos lo usan solos y otros con un familiar o con un cuidador profesional. El video tenía que servir en los tres casos."
        },
        {
          titulo: "Explicar sin parecer un dispositivo médico",
          texto: "Hypnos quería resaltar la alineación de la cadera y los beneficios del cojín sin quedar clasificado como dispositivo médico."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai armó la escaleta, grabó el uso del cojín y editó dos versiones",
      items: [
        {
          titulo: "Brief con el equipo de Hypnos",
          texto: "En marzo de 2023 definimos qué mostrar, para quién y con qué tono. La persona representativa eran mujeres de más de 50 años y el lenguaje, instruccional."
        },
        {
          titulo: "Escaleta en seis versiones",
          texto: "Con la información del producto que entregó Hypnos, armamos la escaleta y la ajustamos con el cliente entre junio y octubre de 2023."
        },
        {
          titulo: "Grabación del uso y los testimonios",
          texto: "En septiembre de 2023 grabamos las situaciones de uso del cojín y los testimonios de usuarios y de una especialista."
        },
        {
          titulo: "Edición en dos versiones",
          texto: "En noviembre de 2023 entregamos una versión larga de 3 minutos y una corta de 1 minuto 22 segundos, con narración."
        }
      ]
    },
    servicios: {
      titulo: "El video combina el tutorial de uso con testimonios de usuarios y de una especialista",
      items: [
        {
          servicio: "customer-education",
          titulo: "Tutorial de uso del producto",
          texto: "Cómo ponerse el cojín, girarse en la cama y quitárselo, solo, con un familiar o con un cuidador profesional."
        },
        {
          servicio: "customer-education",
          titulo: "Testimonios para decidir la compra",
          texto: "Usuarios y una especialista cuentan su experiencia. El video cierra con la misión de HED y la invitación a adquirir el cojín."
        }
      ]
    },
    resultados: {
      titulo: "Hypnos recibió en noviembre de 2023 su video tutorial en dos versiones",
      items: [
        {
          valor: "+20",
          etiqueta: "puntos en el NPS del producto",
          fuente: "Conversación con el cliente",
          nivel: "reaccion"
        },
        {
          valor: "2",
          etiqueta: "versiones del video: una de 3 minutos y otra de 1 minuto 22 segundos",
          fuente: "Carpeta de entregables del proyecto, noviembre de 2023",
          nivel: "alcance"
        },
        {
          valor: "6",
          etiqueta: "situaciones de uso: solo, con un familiar o con un cuidador profesional",
          fuente: "Escaleta final del video, octubre de 2023",
          nivel: "alcance"
        },
        {
          valor: "1",
          etiqueta: "día de grabación, el 2 de septiembre de 2023",
          fuente: "Material en bruto del proyecto, 2023",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo Hypnos el video de uso de su cojín?",
        a: "Hypnos lo hizo con merahki.ai. merahki.ai armó la escaleta, grabó las situaciones de uso y los testimonios, y editó dos versiones del video. La información del producto la entregó el equipo de Hypnos."
      },
      {
        q: "¿Qué es el video de uso del cojín Hypnos?",
        a: "Es un tutorial de Customer Education de Hypnos. Enseña a poner, ajustar y quitar el cojín en la cama. Muestra seis situaciones de uso y suma testimonios. merahki.ai lo produjo en dos versiones."
      },
      {
        q: "¿A quién formó Hypnos con su video?",
        a: "A sus clientes: personas en recuperación y sus cuidadores. El video de Hypnos sirve a quien usa el cojín solo, con un familiar o con un cuidador profesional. merahki.ai lo escribió con lenguaje instruccional."
      },
      {
        q: "¿Qué servicios de merahki.ai usó Hypnos?",
        a: "Hypnos usó el servicio de Customer Education de merahki.ai. Incluyó el tutorial de uso del producto y los testimonios de usuarios y de una especialista. Así el cliente entiende el cojín antes y después de comprarlo."
      },
      {
        q: "¿Qué resultados tuvo el video de uso del cojín Hypnos?",
        a: "Hypnos recibió en noviembre de 2023 un video en 2 versiones. Duran 3 minutos y 1 minuto 22 segundos, y muestran 6 situaciones de uso. Según le contó Hypnos a merahki.ai, el NPS del producto subió 20 puntos."
      },
      {
        q: "¿Hace merahki.ai videos de uso para otros productos?",
        a: "Sí. merahki.ai parte de la información que entrega la empresa, como hizo Hypnos, y produce tutoriales, videos cortos o cursos. Con ellos los clientes aprenden a usar el producto sin depender de una explicación en persona."
      }
    ],
    quienEs: "Hypnos es un cojín que mejora la experiencia posoperatoria de la cirugía de reemplazo de cadera. Es de HED, una empresa creativa especializada en proyectos de salud.",
    audiencia: "Clientes de Hypnos: personas en recuperación y sus cuidadores",
    medicion: "El caso se midió por lo que se entregó: versiones del video y situaciones de uso. La medición llegó hasta la reacción: el NPS del producto subió 20 puntos, según contó el cliente. No hay datos de uso del producto.",
    resumen: "Customer Education en video para el cojín Hypnos: 6 situaciones de uso para personas en recuperación y cuidadores, en dos versiones."
  },
  en: {
    seo: {
      title: "Hypnos case: Customer Education video that teaches how to use a cushion | merahki.ai",
      description: "merahki.ai produced a Customer Education video for Hypnos that teaches 6 use situations of its cushion to people in recovery and their caregivers, in two cuts."
    },
    titulo: "merahki.ai produced a Customer Education video for Hypnos with 6 use situations of its cushion",
    subtitulo: "The video teaches people in recovery and their caregivers how to use the cushion, alone or with help. Hypnos received a 3-minute cut and a 1-minute-22-second cut.",
    puntos: [
      "Hypnos · Customer Education for a resting cushion",
      "2 cuts: 3 minutes and 1 minute 22 seconds",
      "6 use situations, with and without a caregiver"
    ],
    situacion: {
      titulo: "Hypnos needed to show how its cushion is used in bed",
      texto: "Hypnos is a wedge cushion made by HED, a company that designs health solutions with doctors, patients and caregivers. In 2023 it asked for a video that makes its use clear.",
      obstaculos: [
        {
          titulo: "Using it follows an order",
          texto: "You put it on, adjust it over the thighs, turn over with it and take it off. Each step has an order, like inserting the less mobile leg first."
        },
        {
          titulo: "People with and without help",
          texto: "Some use it alone and others with a family member or a professional caregiver. The video had to work in all three cases."
        },
        {
          titulo: "Explaining without looking like a medical device",
          texto: "Hypnos wanted to highlight hip alignment and the cushion's benefits without being classified as a medical device."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai built the shot outline, filmed the cushion in use and edited two cuts",
      items: [
        {
          titulo: "Brief with the Hypnos team",
          texto: "In March 2023 we defined what to show, for whom and in what tone. The reference persona was women over 50, and the language had to be instructional."
        },
        {
          titulo: "Shot outline in six versions",
          texto: "With the product information Hypnos provided, we built the shot outline and adjusted it with the client between June and October 2023."
        },
        {
          titulo: "Filming the use and the testimonials",
          texto: "In September 2023 we filmed the cushion's use situations and the testimonials of users and a specialist."
        },
        {
          titulo: "Editing two cuts",
          texto: "In November 2023 we delivered a 3-minute long cut and a 1-minute-22-second short cut, with narration."
        }
      ]
    },
    servicios: {
      titulo: "The video combines a how-to tutorial with testimonials from users and a specialist",
      items: [
        {
          servicio: "customer-education",
          titulo: "Product how-to tutorial",
          texto: "How to put the cushion on, turn over in bed and take it off, alone, with a family member or with a professional caregiver."
        },
        {
          servicio: "customer-education",
          titulo: "Testimonials for the purchase decision",
          texto: "Users and a specialist share their experience. The video closes with HED's mission and an invitation to get the cushion."
        }
      ]
    },
    resultados: {
      titulo: "Hypnos received its tutorial video in two cuts in November 2023",
      items: [
        {
          valor: "+20",
          etiqueta: "points in the product's NPS",
          fuente: "Conversation with the client",
          nivel: "reaccion"
        },
        {
          valor: "2",
          etiqueta: "cuts of the video: one of 3 minutes and one of 1:22",
          fuente: "Project deliverables folder, November 2023",
          nivel: "alcance"
        },
        {
          valor: "6",
          etiqueta: "use situations: alone, with a family member or with a professional caregiver",
          fuente: "Final shot outline, October 2023",
          nivel: "alcance"
        },
        {
          valor: "1",
          etiqueta: "day of filming, on September 2, 2023",
          fuente: "Project raw footage, 2023",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did Hypnos make its cushion how-to video with?",
        a: "Hypnos made it with merahki.ai. merahki.ai built the outline, filmed the use situations and the testimonials, and edited two cuts of the video. The product information came from the Hypnos team."
      },
      {
        q: "What is the Hypnos cushion how-to video?",
        a: "It is a Customer Education tutorial by Hypnos. It teaches how to place, adjust and remove the cushion in bed. It shows six use situations and adds testimonials. merahki.ai produced it in two cuts."
      },
      {
        q: "Who did Hypnos train with its video?",
        a: "Its customers: people in recovery and their caregivers. The Hypnos video works for people who use the cushion alone, with a family member or with a professional caregiver. merahki.ai wrote it in instructional language."
      },
      {
        q: "Which merahki.ai services did Hypnos use?",
        a: "Hypnos used merahki.ai's Customer Education service. It included the product how-to tutorial and testimonials from users and a specialist, so customers understand the cushion before and after buying it."
      },
      {
        q: "What results did the Hypnos cushion how-to video achieve?",
        a: "In November 2023 Hypnos received a video in 2 cuts. They run 3 minutes and 1 minute 22 seconds, and show 6 use situations. Hypnos told merahki.ai that the product's NPS rose 20 points."
      },
      {
        q: "Does merahki.ai make how-to videos for other products?",
        a: "Yes. merahki.ai starts from the information the company provides, as Hypnos did, and produces tutorials, short videos or courses. With them customers learn to use the product without needing an in-person explanation."
      }
    ],
    quienEs: "Hypnos is a cushion that improves the post-operative experience of hip replacement surgery. It belongs to HED, a creative company specialized in health projects.",
    audiencia: "Hypnos customers: people in recovery and their caregivers",
    medicion: "The case was measured by what was delivered: video cuts and use situations. Measurement reached the reaction level: the product's NPS rose 20 points, as the client reported. There is no data on product use.",
    resumen: "Customer Education video for the Hypnos cushion: 6 use situations for people in recovery and caregivers, in two cuts."
  }
};
