import type { CasoSpec } from "./armar";

// Caso TAO Química (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/tao-quimica-interactivo-procesos.md
// Tres piezas de 2023 con evidencia en Drive: video del proceso de la salsa de tomate (1:58, 6-mar), interactivo de 11
// pantallas sobre la producción del queso (PDF del 27-abr) y video de recubrimientos para la maduración del queso en dos
// versiones (3:22 y 2:40, 22 y 23-jun). Sin precios, sin cifras de ahorro (son afirmaciones de TAO sobre su producto) y
// sin nombrar a los clientes de TAO.
export const caso: CasoSpec = {
  slug: "tao-quimica-interactivo-procesos",
  cliente: "TAO Química",
  grupo: "empresas",
  contexto: { es: "Industria de alimentos · 2023", en: "Food industry · 2023" },
  anio: 2023,
  servicioPrincipal: "contenido-interactivo",
  es: {
    seo: {
      title: "Caso TAO Química: interactivo y videos técnicos para la industria de alimentos | merahki.ai",
      description:
        "merahki.ai hizo para TAO Química un interactivo de 11 pantallas sobre la producción del queso y dos videos técnicos, a partir de la información de sus procesos y productos.",
    },
    titulo: "merahki.ai hizo para TAO Química un interactivo y dos videos que explican sus soluciones a la industria de alimentos",
    subtitulo:
      "El interactivo de 11 pantallas recorre la producción del queso y muestra dónde actúa la solución de TAO. Los videos tratan la salsa de tomate y los recubrimientos del queso.",
    puntos: [
      "TAO Química · insumos para la industria de alimentos",
      "Interactivo de 11 pantallas sobre la producción del queso",
      "Dos videos técnicos, entre marzo y junio de 2023",
    ],
    situacion: {
      titulo: "TAO Química necesitaba explicar a sus clientes dónde actúan sus productos en la planta",
      texto:
        "TAO Química desarrolla insumos para plantas de alimentos, como las de quesos y salsas. En 2023 trabajó con merahki.ai para explicar sus soluciones a los equipos de producción y calidad de sus clientes.",
      obstaculos: [
        {
          titulo: "Información técnica y científica",
          texto: "Cada producto actúa en una etapa precisa del proceso. Explicarlo exige mostrar ese proceso y la ciencia que lo respalda en un formato fácil de seguir.",
        },
        {
          titulo: "Una alternativa tradicional que comparar",
          texto: "Las plantas ya usan otros insumos. La herramienta tenía que mostrar los riesgos de lo que usan hoy y la diferencia al aplicar la solución de TAO.",
        },
        {
          titulo: "Una versión general y versiones por cliente",
          texto: "La versión general habla de categorías de producto. Para clientes específicos, TAO pidió nombrar las marcas que ese cliente usa.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai convirtió la información técnica de TAO en un interactivo y dos videos",
      items: [
        {
          titulo: "Estrategia de comunicación",
          texto: "En febrero de 2023 definimos con TAO qué explicar, a quién y en qué formato.",
        },
        {
          titulo: "Video del proceso de la salsa de tomate",
          texto: "Con el guion de la primera etapa del proceso, producimos en marzo de 2023 un video de 2 minutos.",
        },
        {
          titulo: "Interactivo de 11 pantallas sobre el queso",
          texto:
            "El usuario elige su industria y su producto y recorre las etapas de la producción del queso. Luego ve los riesgos del insumo tradicional y la solución de TAO.",
        },
        {
          titulo: "Video de recubrimientos para madurar el queso",
          texto: "Después de revisar los comentarios de TAO en mayo, entregamos en junio de 2023 dos versiones de un video sobre recubrimientos del queso.",
        },
      ],
    },
    servicios: {
      titulo: "El proyecto usó contenido interactivo y Customer Education para los clientes de TAO",
      items: [
        {
          servicio: "contenido-interactivo",
          titulo: "Interactivo de 11 pantallas",
          texto: "Pantallas diseñadas con la identidad de TAO y recorridos que el usuario elige según su industria, su producto y la etapa del proceso.",
        },
        {
          servicio: "customer-education",
          titulo: "Educación técnica para los clientes de TAO",
          texto: "El interactivo y los videos explican procesos e insumos a los equipos de producción y calidad de las plantas que le compran a TAO.",
        },
      ],
    },
    resultados: {
      titulo: "TAO Química recibió tres piezas técnicas entre marzo y junio de 2023",
      items: [
        { valor: "11", etiqueta: "pantallas en el interactivo sobre la producción del queso", fuente: "Interactivo entregado, abril de 2023" },
        { valor: "2", etiqueta: "videos técnicos: la salsa de tomate y los recubrimientos del queso", fuente: "Carpeta de entregables del proyecto, 2023" },
        { valor: "3", etiqueta: "procesos explicados: salsa de tomate, elaboración del queso y maduración del queso", fuente: "Guiones y entregables del proyecto, 2023" },
      ],
    },
    preguntas: [
      {
        q: "¿Quién aportó la información técnica?",
        a: "TAO Química. Entregó fichas técnicas, comparativos y videos y fotos de sus procesos en planta. merahki.ai la convirtió en guiones, pantallas y videos, y la ajustó con sus comentarios.",
      },
      {
        q: "¿Cómo se usa el interactivo?",
        a: "Se abre desde un enlace. El usuario elige su industria y su producto, y recorre a su ritmo las etapas del proceso y la solución de TAO.",
      },
      {
        q: "¿Hacen interactivos para otros productos técnicos?",
        a: "Sí. Partimos de la información técnica que entrega la empresa y la convertimos en recorridos interactivos y videos cortos para sus clientes.",
      },
    ],
    resumen: "Interactivo de 11 pantallas sobre la producción del queso y dos videos para los equipos de producción y calidad de sus clientes.",
  },
  en: {
    seo: {
      title: "TAO Química case: interactive and technical videos for the food industry | merahki.ai",
      description:
        "merahki.ai built an 11-screen interactive on cheese production and two technical videos for TAO Química, from the information on its processes and products.",
    },
    titulo: "merahki.ai built an interactive and two videos for TAO Química that explain its solutions to the food industry",
    subtitulo:
      "The 11-screen interactive walks through cheese production and shows where TAO's solution acts. The videos cover tomato sauce and cheese coatings.",
    puntos: [
      "TAO Química · inputs for the food industry",
      "11-screen interactive on cheese production",
      "Two technical videos, from March to June 2023",
    ],
    situacion: {
      titulo: "TAO Química needed to show its customers where its products act in the plant",
      texto:
        "TAO Química develops inputs for food plants, such as cheese and sauce plants. In 2023 it worked with merahki.ai to explain its solutions to its customers' production and quality teams.",
      obstaculos: [
        {
          titulo: "Technical and scientific information",
          texto: "Each product acts at a precise stage of the process. Explaining it means showing that process and the science behind it in an easy-to-follow format.",
        },
        {
          titulo: "A traditional alternative to compare",
          texto: "Plants already use other inputs. The tool had to show the risks of what they use today and the difference when applying TAO's solution.",
        },
        {
          titulo: "A general version and versions per customer",
          texto: "The general version talks about product categories. For specific customers, TAO asked to name the brands that customer uses.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai turned TAO's technical information into an interactive and two videos",
      items: [
        {
          titulo: "Communication strategy",
          texto: "In February 2023 we defined with TAO what to explain, to whom and in what format.",
        },
        {
          titulo: "Tomato sauce process video",
          texto: "From the script for the first stage of the process, we produced a 2-minute video in March 2023.",
        },
        {
          titulo: "11-screen interactive on cheese",
          texto:
            "The user picks an industry and a product and walks through the stages of cheese production. Then they see the risks of the traditional input and TAO's solution.",
        },
        {
          titulo: "Coatings video for cheese ripening",
          texto: "After reviewing TAO's comments in May, we delivered two versions of a video on cheese coatings in June 2023.",
        },
      ],
    },
    servicios: {
      titulo: "The project used interactive content and Customer Education for TAO's customers",
      items: [
        {
          servicio: "contenido-interactivo",
          titulo: "11-screen interactive",
          texto: "Screens designed with TAO's identity and paths the user chooses by industry, product and process stage.",
        },
        {
          servicio: "customer-education",
          titulo: "Technical education for TAO's customers",
          texto: "The interactive and the videos explain processes and inputs to the production and quality teams of the plants that buy from TAO.",
        },
      ],
    },
    resultados: {
      titulo: "TAO Química received three technical pieces between March and June 2023",
      items: [
        { valor: "11", etiqueta: "screens in the interactive on cheese production", fuente: "Delivered interactive, April 2023" },
        { valor: "2", etiqueta: "technical videos: tomato sauce and cheese coatings", fuente: "Project deliverables folder, 2023" },
        { valor: "3", etiqueta: "processes explained: tomato sauce, cheese making and cheese ripening", fuente: "Project scripts and deliverables, 2023" },
      ],
    },
    preguntas: [
      {
        q: "Who provided the technical information?",
        a: "TAO Química. It delivered technical sheets, comparisons and videos and photos of its plant processes. merahki.ai turned them into scripts, screens and videos, and adjusted them with TAO's comments.",
      },
      {
        q: "How is the interactive used?",
        a: "It opens from a link. The user picks an industry and a product and goes through the process stages and TAO's solution at their own pace.",
      },
      {
        q: "Do you build interactives for other technical products?",
        a: "Yes. We start from the technical information the company provides and turn it into interactive paths and short videos for its customers.",
      },
    ],
    resumen: "11-screen interactive on cheese production and two videos for its customers' production and quality teams.",
  },
};
