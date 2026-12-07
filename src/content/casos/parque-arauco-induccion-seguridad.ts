import type { CasoSpec } from "./armar";

// Caso Parque Arauco (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/parque-arauco-induccion-seguridad.md
// Las filas de la hoja (soar[10], general 25 y 34) hablan de videos de activaciones y eventos de 2023. Eso es cubrimiento
// de mercadeo sin propósito formativo y queda fuera. El caso se centra en el único proyecto de formación con evidencia:
// el video de inducción en seguridad y salud en el trabajo (guion de Parque Arauco, versión final del 5-abr-2024, 21:18).
export const caso: CasoSpec = {
  slug: "parque-arauco-induccion-seguridad",
  cliente: "Parque Arauco",
  grupo: "empresas",
  contexto: { es: "Centros comerciales · 2023-2024", en: "Shopping centers · 2023-2024" },
  anio: 2023,
  servicioPrincipal: "formacion-equipo",
  es: {
    seo: {
      title: "Caso Parque Arauco: video de inducción en seguridad y salud en el trabajo | merahki.ai",
      description:
        "merahki.ai produjo el video de inducción en seguridad y salud en el trabajo de Parque Arauco en Colombia: 21 minutos para colaboradores, contratistas y locatarios, a partir del guion de la compañía.",
    },
    titulo: "Parque Arauco renovó su inducción en seguridad y salud en el trabajo con un video producido por merahki.ai",
    subtitulo:
      "merahki.ai convirtió el guion de Parque Arauco en un video de 21 minutos para colaboradores, contratistas y locatarios. Actualizó la inducción anterior y presenta los seis centros comerciales de la compañía.",
    puntos: [
      "Parque Arauco · seis centros comerciales en Colombia",
      "Video de 21 minutos, entregado en abril de 2024",
      "Para colaboradores, contratistas, locatarios y visitantes",
    ],
    situacion: {
      titulo: "Parque Arauco necesitaba actualizar la inducción de seguridad de sus seis centros comerciales",
      texto:
        "La compañía tenía un video de 18 minutos de inducción en seguridad, salud en el trabajo y medio ambiente. A finales de 2023 entregó un guion actualizado para hacer uno nuevo.",
      obstaculos: [
        {
          titulo: "Un video para públicos distintos",
          texto:
            "Lo ven colaboradores, contratistas, locatarios y visitantes. Todos deben conocer las políticas, y quienes hacen obras o trabajos de alto riesgo también sus procedimientos.",
        },
        {
          titulo: "Mucho contenido normativo",
          texto:
            "El guion cubre las políticas de seguridad y salud en el trabajo y de no consumo. Suma el COPASST, el comité de convivencia, el plan de emergencias y los aspectos ambientales.",
        },
        {
          titulo: "Los permisos de trabajo se piden en línea",
          texto: "Los contratistas tramitan sus permisos en la plataforma de la compañía. La inducción tenía que mostrar cómo se hace ese trámite.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai convirtió el guion de Parque Arauco en un video de 21 minutos",
      items: [
        {
          titulo: "Del guion a la voz en off",
          texto: "Parque Arauco entregó el guion con los temas y el tiempo de cada secuencia. merahki.ai lo adaptó a un guion de voz en off.",
        },
        {
          titulo: "Material de la compañía",
          texto: "Usamos tomas aéreas de los centros comerciales, el mensaje del gerente general y grabaciones de pantalla del trámite de permisos.",
        },
        {
          titulo: "Tres versiones de revisión",
          texto: "Entre enero y febrero de 2024 la compañía revisó tres versiones del video. Cada una incorporó sus ajustes.",
        },
        {
          titulo: "Versión final de 21 minutos",
          texto: "La versión final quedó lista en abril de 2024, con toda la inducción en un solo video.",
        },
      ],
    },
    servicios: {
      titulo: "La inducción combina la formación del equipo con la de contratistas y locatarios",
      items: [
        {
          servicio: "formacion-equipo",
          titulo: "Inducción para colaboradores",
          texto: "Las políticas de seguridad y salud en el trabajo, los comités y el plan de emergencias que todo colaborador debe conocer.",
        },
        {
          servicio: "partner-education",
          titulo: "Inducción para contratistas y locatarios",
          texto:
            "Los procedimientos para obras, trabajos en alturas y trabajos eléctricos, y el trámite de los permisos de trabajo en la plataforma de la compañía.",
        },
      ],
    },
    resultados: {
      titulo: "Parque Arauco recibió en abril de 2024 su inducción en un video de 21 minutos",
      items: [
        { valor: "21 min", etiqueta: "de video con la inducción de seguridad, salud en el trabajo y medio ambiente", fuente: "Versión final del video, abril de 2024" },
        { valor: "6", etiqueta: "centros comerciales de la compañía en Colombia presentados en la inducción", fuente: "Guion de la inducción, 2024" },
        { valor: "4", etiqueta: "versiones del video revisadas con la compañía hasta la final", fuente: "Carpeta de entregables del proyecto, 2024" },
      ],
    },
    preguntas: [
      {
        q: "¿Quién escribió el contenido de la inducción?",
        a: "Parque Arauco. La compañía entregó el guion con sus políticas y procedimientos. merahki.ai lo adaptó a video, lo editó y lo ajustó con la compañía en cada versión.",
      },
      {
        q: "¿Qué temas cubre el video?",
        a: "Las políticas, los comités y los procedimientos de seguridad de la compañía. Incluye el mensaje del gerente general, el plan de emergencias, el trámite de permisos de trabajo y los aspectos ambientales.",
      },
      {
        q: "¿merahki.ai hizo otros proyectos con Parque Arauco?",
        a: "Sí. Entre 2023 y 2024 cubrimos activaciones y eventos en sus centros comerciales. Este caso se centra en la inducción porque es el proyecto de formación.",
      },
      {
        q: "¿Pueden producir la inducción de otra empresa?",
        a: "Sí. Partimos del guion y los procedimientos que entrega la empresa y los convertimos en video, curso virtual o contenido interactivo, según quién tiene que verlos.",
      },
    ],
    resumen: "Video de 21 minutos de inducción en seguridad y salud en el trabajo para colaboradores, contratistas y locatarios de sus seis centros comerciales.",
  },
  en: {
    seo: {
      title: "Parque Arauco case: occupational health and safety induction video | merahki.ai",
      description:
        "merahki.ai produced Parque Arauco's occupational health and safety induction video in Colombia: 21 minutes for employees, contractors and tenants, built from the company's own script.",
    },
    titulo: "Parque Arauco renewed its occupational health and safety induction with a video produced by merahki.ai",
    subtitulo:
      "merahki.ai turned Parque Arauco's script into a 21-minute video for employees, contractors and tenants. It updated the previous induction and presents the company's six shopping centers.",
    puntos: [
      "Parque Arauco · six shopping centers in Colombia",
      "21-minute video, delivered in April 2024",
      "For employees, contractors, tenants and visitors",
    ],
    situacion: {
      titulo: "Parque Arauco needed to update the safety induction for its six shopping centers",
      texto:
        "The company had an 18-minute induction video on safety, occupational health and the environment. In late 2023 it delivered an updated script to produce a new one.",
      obstaculos: [
        {
          titulo: "One video for different audiences",
          texto:
            "Employees, contractors, tenants and visitors watch it. Everyone must know the policies, and those doing construction or high-risk work also need the procedures.",
        },
        {
          titulo: "A lot of regulatory content",
          texto:
            "The script covers the occupational health and safety policy and the no-consumption policy. It adds the joint safety committee, the workplace coexistence committee, the emergency plan and environmental aspects.",
        },
        {
          titulo: "Work permits are requested online",
          texto: "Contractors request their permits on the company's platform. The induction had to show how that process works.",
        },
      ],
    },
    acciones: {
      titulo: "merahki.ai turned Parque Arauco's script into a 21-minute video",
      items: [
        {
          titulo: "From script to voice-over",
          texto: "Parque Arauco delivered the script with the topics and the timing of each sequence. merahki.ai adapted it into a voice-over script.",
        },
        {
          titulo: "The company's own footage",
          texto: "We used aerial shots of the shopping centers, the general manager's message and screen recordings of the permit process.",
        },
        {
          titulo: "Three review versions",
          texto: "Between January and February 2024 the company reviewed three versions of the video. Each one included its changes.",
        },
        {
          titulo: "21-minute final version",
          texto: "The final version was ready in April 2024, with the whole induction in a single video.",
        },
      ],
    },
    servicios: {
      titulo: "The induction combines team training with training for contractors and tenants",
      items: [
        {
          servicio: "formacion-equipo",
          titulo: "Induction for employees",
          texto: "The occupational health and safety policies, the committees and the emergency plan that every employee must know.",
        },
        {
          servicio: "partner-education",
          titulo: "Induction for contractors and tenants",
          texto: "The procedures for construction, work at heights and electrical work, and how to request work permits on the company's platform.",
        },
      ],
    },
    resultados: {
      titulo: "Parque Arauco received its induction as a 21-minute video in April 2024",
      items: [
        { valor: "21 min", etiqueta: "of video covering the safety, occupational health and environment induction", fuente: "Final version of the video, April 2024" },
        { valor: "6", etiqueta: "company shopping centers in Colombia presented in the induction", fuente: "Induction script, 2024" },
        { valor: "4", etiqueta: "versions of the video reviewed with the company up to the final one", fuente: "Project deliverables folder, 2024" },
      ],
    },
    preguntas: [
      {
        q: "Who wrote the content of the induction?",
        a: "Parque Arauco. The company delivered the script with its policies and procedures. merahki.ai adapted it to video, edited it and adjusted it with the company in each version.",
      },
      {
        q: "What topics does the video cover?",
        a: "The company's safety policies, committees and procedures. It includes the general manager's message, the emergency plan, the work permit process and environmental aspects.",
      },
      {
        q: "Did merahki.ai do other projects with Parque Arauco?",
        a: "Yes. In 2023 and 2024 we covered activations and events at its shopping centers. This case focuses on the induction because it is the training project.",
      },
      {
        q: "Can you produce another company's induction?",
        a: "Yes. We start from the script and procedures the company provides. We turn them into a video, an online course or interactive content, depending on who needs to see them.",
      },
    ],
    resumen: "21-minute occupational health and safety induction video for employees, contractors and tenants of its six shopping centers.",
  },
};
