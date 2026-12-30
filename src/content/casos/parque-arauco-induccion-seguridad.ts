import type { CasoSpec } from "./armar";

// Caso Parque Arauco (6-dic-2026). Fuentes: ver ~/.claude/work/casos-sitio/fuentes/parque-arauco-induccion-seguridad.md
// Las filas de la hoja (soar[10], general 25 y 34) hablan de videos de activaciones y eventos de 2023. Eso es cubrimiento
// de mercadeo sin propósito formativo y queda fuera. El caso se centra en el único proyecto de formación con evidencia:
// el video de inducción en seguridad y salud en el trabajo (guion de Parque Arauco, versión final del 5-abr-2024, 21:18).
// 30-dic-2026, playbook de casos: ficha, nivel de cada resultado, línea de medición y las cinco preguntas fijas.
export const caso: CasoSpec = {
  slug: "parque-arauco-induccion-seguridad",
  cliente: "Parque Arauco",
  grupo: "empresas",
  contexto: {
    es: "Centros comerciales · 2023-2024",
    en: "Shopping centers · 2023-2024"
  },
  anio: 2023,
  servicioPrincipal: "customer-education",
  audiencias: ["clientes", "aliados", "equipo"],
  publicado: "2026-12-06",
  actualizado: "2026-12-30",
  fuenteQuienEs: "https://www.parauco.com/nosotros/",
  principal: {
    es: {
      valor: "21",
      etiqueta: "minutos de inducción en seguridad para locatarios y contratistas"
    },
    en: {
      valor: "21",
      etiqueta: "minutes of safety induction for tenants and contractors"
    }
  },
  catalogo: ["customer-education", "partner-education", "formacion-equipo", "lms"],
  es: {
    seo: {
      title: "Caso Parque Arauco: Customer Education en video para la inducción en seguridad | merahki.ai",
      description: "merahki.ai produjo para Parque Arauco un video de 21 minutos de inducción en seguridad y salud en el trabajo para locatarios, contratistas y colaboradores de sus seis centros comerciales en Colombia."
    },
    titulo: "Parque Arauco enseña seguridad a locatarios, contratistas y colaboradores con un video de 21 minutos producido por merahki.ai",
    subtitulo: "merahki.ai convirtió el guion de Parque Arauco en una pieza de Customer Education para locatarios, contratistas y colaboradores. Actualizó la inducción anterior y presenta los seis centros comerciales de la compañía.",
    puntos: [
      "Parque Arauco · 6 centros comerciales en Colombia",
      "Video de 21 minutos, entregado en abril de 2024",
      "Customer Education para locatarios, contratistas y colaboradores"
    ],
    situacion: {
      titulo: "Parque Arauco necesitaba actualizar la inducción de seguridad de sus seis centros comerciales",
      texto: "La compañía tenía un video de 18 minutos de inducción en seguridad, salud en el trabajo y medio ambiente. A finales de 2023 entregó un guion actualizado para hacer uno nuevo.",
      obstaculos: [
        {
          titulo: "Un video para públicos distintos",
          texto: "Lo ven colaboradores, contratistas, locatarios y visitantes. Todos deben conocer las políticas, y quienes hacen obras o trabajos de alto riesgo también sus procedimientos."
        },
        {
          titulo: "Mucho contenido normativo",
          texto: "El guion cubre las políticas de seguridad y salud en el trabajo y de no consumo. Suma el COPASST, el comité de convivencia, el plan de emergencias y los aspectos ambientales."
        },
        {
          titulo: "Los permisos de trabajo se piden en línea",
          texto: "Los contratistas tramitan sus permisos en la plataforma de la compañía. La inducción tenía que mostrar cómo se hace ese trámite."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai convirtió el guion de Parque Arauco en un video de 21 minutos",
      items: [
        {
          titulo: "Del guion a la voz en off",
          texto: "Parque Arauco entregó el guion con los temas y el tiempo de cada secuencia. merahki.ai lo adaptó a un guion de voz en off."
        },
        {
          titulo: "Material de la compañía",
          texto: "Usamos tomas aéreas de los centros comerciales, el mensaje del gerente general y grabaciones de pantalla del trámite de permisos."
        },
        {
          titulo: "Tres versiones de revisión",
          texto: "Entre enero y febrero de 2024 la compañía revisó tres versiones del video. Cada una incorporó sus ajustes."
        },
        {
          titulo: "Versión final de 21 minutos",
          texto: "La versión final quedó lista en abril de 2024, con toda la inducción en un solo video."
        }
      ]
    },
    servicios: {
      titulo: "La inducción es Customer Education para quienes trabajan en los centros comerciales",
      items: [
        {
          servicio: "customer-education",
          titulo: "Inducción para locatarios y visitantes",
          texto: "Las políticas de seguridad, el plan de emergencias y los aspectos ambientales. Es lo que debe conocer quien opera un local o visita el centro comercial."
        },
        {
          servicio: "partner-education",
          titulo: "Inducción para contratistas",
          texto: "Los procedimientos para obras, trabajos en alturas y trabajos eléctricos, y el trámite de los permisos de trabajo en la plataforma de la compañía."
        },
        {
          servicio: "formacion-equipo",
          titulo: "Inducción para colaboradores",
          texto: "Las políticas de seguridad y salud en el trabajo, los comités y el plan de emergencias que todo colaborador debe conocer."
        }
      ]
    },
    resultados: {
      titulo: "Parque Arauco recibió en abril de 2024 su inducción en un video de 21 minutos",
      items: [
        {
          valor: "21 min",
          etiqueta: "de video con la inducción de seguridad, salud en el trabajo y medio ambiente",
          fuente: "Versión final del video, abril de 2024",
          nivel: "alcance"
        },
        {
          valor: "6",
          etiqueta: "centros comerciales de la compañía en Colombia presentados en la inducción",
          fuente: "Guion de la inducción, 2024",
          nivel: "alcance"
        },
        {
          valor: "4",
          etiqueta: "versiones del video revisadas con la compañía hasta la final",
          fuente: "Carpeta de entregables del proyecto, 2024",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "¿Con quién hizo Parque Arauco su video de inducción en seguridad?",
        a: "Parque Arauco lo hizo con merahki.ai. merahki.ai adaptó el guion a voz en off, editó el video y lo ajustó con la compañía en cada versión. El guion, con sus políticas y procedimientos, lo entregó Parque Arauco."
      },
      {
        q: "¿Qué es la inducción en seguridad de Parque Arauco?",
        a: "Es un video de 21 minutos sobre seguridad, salud en el trabajo y medio ambiente. Lo ven quienes trabajan en los centros comerciales de Parque Arauco. Incluye el plan de emergencias y el trámite de permisos de trabajo. merahki.ai lo produjo."
      },
      {
        q: "¿A quién formó Parque Arauco con su video de inducción?",
        a: "A locatarios, contratistas, colaboradores y visitantes de sus centros comerciales. Parque Arauco necesita que todos conozcan las políticas y que quienes hacen obras conozcan sus procedimientos. merahki.ai lo resolvió en un solo video."
      },
      {
        q: "¿Qué servicios de merahki.ai usó Parque Arauco?",
        a: "Parque Arauco usó tres servicios de merahki.ai. Customer Education para locatarios y visitantes, Partner Education para contratistas y formación del equipo para colaboradores. Los tres están en el mismo video de inducción."
      },
      {
        q: "¿Qué resultados tuvo el video de inducción de Parque Arauco?",
        a: "Parque Arauco recibió en abril de 2024 un video de 21 minutos que presenta sus 6 centros comerciales. merahki.ai revisó 4 versiones con la compañía. No hay datos de cuántas personas lo han visto."
      },
      {
        q: "¿Puede merahki.ai producir la inducción de otra empresa?",
        a: "Sí. merahki.ai parte del guion y los procedimientos que entrega la empresa, como hizo Parque Arauco. Los convierte en video, curso virtual o contenido interactivo, según quién tiene que verlos."
      }
    ],
    quienEs: "Parque Arauco es un desarrollador y operador de activos inmobiliarios multiformato con presencia en Chile, Perú y Colombia.",
    audiencia: "Locatarios, contratistas, colaboradores y visitantes de sus centros comerciales",
    medicion: "El caso se midió por lo que se entregó: duración del video y versiones revisadas. La medición llegó hasta el alcance. No hay datos de cuántas personas vieron la inducción ni de accidentes.",
    resumen: "Customer Education en video: 21 minutos de inducción en seguridad para locatarios, contratistas y colaboradores de sus seis centros comerciales."
  },
  en: {
    seo: {
      title: "Parque Arauco case: Customer Education video for the safety induction | merahki.ai",
      description: "merahki.ai produced a 21-minute occupational health and safety induction video for Parque Arauco, for tenants, contractors and employees of its six shopping centers in Colombia."
    },
    titulo: "Parque Arauco teaches safety to tenants, contractors and employees with a 21-minute video produced by merahki.ai",
    subtitulo: "merahki.ai turned Parque Arauco's script into a Customer Education piece for tenants, contractors and employees. It updated the previous induction and presents the company's six shopping centers.",
    puntos: [
      "Parque Arauco · 6 shopping centers in Colombia",
      "21-minute video, delivered in April 2024",
      "Customer Education for tenants, contractors and employees"
    ],
    situacion: {
      titulo: "Parque Arauco needed to update the safety induction for its six shopping centers",
      texto: "The company had an 18-minute induction video on safety, occupational health and the environment. In late 2023 it delivered an updated script to produce a new one.",
      obstaculos: [
        {
          titulo: "One video for different audiences",
          texto: "Employees, contractors, tenants and visitors watch it. Everyone must know the policies, and those doing construction or high-risk work also need the procedures."
        },
        {
          titulo: "A lot of regulatory content",
          texto: "The script covers the occupational health and safety policy and the no-consumption policy. It adds the joint safety committee, the workplace coexistence committee, the emergency plan and environmental aspects."
        },
        {
          titulo: "Work permits are requested online",
          texto: "Contractors request their permits on the company's platform. The induction had to show how that process works."
        }
      ]
    },
    acciones: {
      titulo: "merahki.ai turned Parque Arauco's script into a 21-minute video",
      items: [
        {
          titulo: "From script to voice-over",
          texto: "Parque Arauco delivered the script with the topics and the timing of each sequence. merahki.ai adapted it into a voice-over script."
        },
        {
          titulo: "The company's own footage",
          texto: "We used aerial shots of the shopping centers, the general manager's message and screen recordings of the permit process."
        },
        {
          titulo: "Three review versions",
          texto: "Between January and February 2024 the company reviewed three versions of the video. Each one included its changes."
        },
        {
          titulo: "21-minute final version",
          texto: "The final version was ready in April 2024, with the whole induction in a single video."
        }
      ]
    },
    servicios: {
      titulo: "The induction is Customer Education for the people who work in the shopping centers",
      items: [
        {
          servicio: "customer-education",
          titulo: "Induction for tenants and visitors",
          texto: "The safety policies, the emergency plan and the environmental aspects. It is what anyone running a store or visiting the shopping center must know."
        },
        {
          servicio: "partner-education",
          titulo: "Induction for contractors",
          texto: "The procedures for construction, work at heights and electrical work, and how to request work permits on the company's platform."
        },
        {
          servicio: "formacion-equipo",
          titulo: "Induction for employees",
          texto: "The occupational health and safety policies, the committees and the emergency plan that every employee must know."
        }
      ]
    },
    resultados: {
      titulo: "Parque Arauco received its induction as a 21-minute video in April 2024",
      items: [
        {
          valor: "21 min",
          etiqueta: "of video covering the safety, occupational health and environment induction",
          fuente: "Final version of the video, April 2024",
          nivel: "alcance"
        },
        {
          valor: "6",
          etiqueta: "company shopping centers in Colombia presented in the induction",
          fuente: "Induction script, 2024",
          nivel: "alcance"
        },
        {
          valor: "4",
          etiqueta: "versions of the video reviewed with the company up to the final one",
          fuente: "Project deliverables folder, 2024",
          nivel: "alcance"
        }
      ]
    },
    preguntas: [
      {
        q: "Who did Parque Arauco make its safety induction video with?",
        a: "Parque Arauco made it with merahki.ai. merahki.ai adapted the script to voice-over, edited the video and adjusted it with the company in every version. The script, with its policies and procedures, came from Parque Arauco."
      },
      {
        q: "What is Parque Arauco's safety induction?",
        a: "It is a 21-minute video on safety, occupational health and the environment at Parque Arauco's shopping centers. It includes the emergency plan and the work permit process. merahki.ai produced it."
      },
      {
        q: "Who did Parque Arauco train with its induction video?",
        a: "Tenants, contractors, employees and visitors at its shopping centers. Parque Arauco needs everyone to know the policies, and those doing construction work to know their procedures. merahki.ai solved it in a single video."
      },
      {
        q: "Which merahki.ai services did Parque Arauco use?",
        a: "Parque Arauco used three merahki.ai services. Customer Education for tenants and visitors, Partner Education for contractors and team training for employees. All three are in the same induction video."
      },
      {
        q: "What results did Parque Arauco's induction video achieve?",
        a: "In April 2024 Parque Arauco received a 21-minute video that presents its 6 shopping centers. merahki.ai reviewed 4 versions with the company. There is no data on how many people have watched it."
      },
      {
        q: "Can merahki.ai produce another company's induction?",
        a: "Yes. merahki.ai starts from the script and procedures the company provides, as Parque Arauco did. It turns them into video, an online course or interactive content, depending on who needs to see them."
      }
    ],
    quienEs: "Parque Arauco is a developer and operator of multi-format real estate assets in Chile, Peru and Colombia.",
    audiencia: "Tenants, contractors, employees and visitors at its shopping centers",
    medicion: "The case was measured by what was delivered: video length and versions reviewed. Measurement reached the reach level. There is no data on how many people watched the induction or on accidents.",
    resumen: "Customer Education on video: a 21-minute safety induction for tenants, contractors and employees of its six shopping centers."
  }
};
