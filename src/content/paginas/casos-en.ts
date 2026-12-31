import type { FiltroTarjeta, OpcionesFiltro, Pagina } from "./types";

// Case studies (Dec 6, 2026, version 3). English twin of casos-es.ts: index of merahki.ai's client cases, by sector.
// David, Dec 6: follow the Colsubsidio case for every other project and name only the end client, never Universidad de
// los Andes. Each case with a page lives in src/content/casos/<slug>.ts and its cards are written by
// scripts/crear-rutas-casos.mjs between the <casos-generados> markers (not edited by hand). Cards without a link are
// clients that were already on this page and do not have their own case yet. Colsubsidio keeps «with Uniandes», as David
// approved for that case.
const A = 'class="underline underline-offset-2"';

type Tarjeta = { cliente: string; contexto: string; texto: string; href?: string; enlace?: string; filtro?: FiltroTarjeta };
// <casos-generados> Lo escribe scripts/crear-rutas-casos.mjs desde src/content/casos: no editar a mano.
const TARJETAS: Record<string, Tarjeta[]> = {
  "salud": [
    {
      "cliente": "Clínica Shaio",
      "contexto": "Health · 2026",
      "texto": "Virtual classroom for the course on digital technologies and AI: 7 units and two groups with 16 hours of sessions each, in 2026.",
      "href": "/case-studies/clinica-shaio-ia-profesionales-salud",
      "enlace": "See the full case",
      "filtro": {
        "sector": "salud",
        "audiencias": [
          "profesionales-salud",
          "equipo"
        ],
        "servicios": [
          "educacion-medica",
          "formacion-equipo",
          "virtualizacion"
        ]
      }
    },
    {
      "cliente": "Merck",
      "contexto": "Health · 2026",
      "texto": "Hypothyroidism 360° course: 24 videos in 8 modules on the merahki.ai LMS. 749 physicians from Colombia, Peru and Ecuador registered in three weeks.",
      "href": "/case-studies/merck-hipotiroidismo-360",
      "enlace": "See the full case",
      "filtro": {
        "sector": "salud",
        "audiencias": [
          "profesionales-salud"
        ],
        "servicios": [
          "educacion-medica",
          "virtualizacion",
          "lms",
          "credenciales-pok"
        ]
      }
    },
    {
      "cliente": "Hypnos",
      "contexto": "Health · 2023",
      "texto": "Customer Education video for the Hypnos cushion: 6 use situations for people in recovery and caregivers, in two cuts.",
      "href": "/case-studies/hypnos-video-uso-cojin",
      "enlace": "See the full case",
      "filtro": {
        "sector": "salud",
        "audiencias": [
          "clientes"
        ],
        "servicios": [
          "customer-education"
        ]
      }
    },
    {
      "cliente": "Novo Nordisk",
      "contexto": "Health · 2023-2026",
      "texto": "48-lecture obesity course that certified 1,627 physicians across five cohorts, and a 29-video hemophilia course.",
      "href": "/case-studies/novo-nordisk-obesidad-y-hemofilia",
      "enlace": "See the full case",
      "filtro": {
        "sector": "salud",
        "audiencias": [
          "profesionales-salud"
        ],
        "servicios": [
          "educacion-medica",
          "virtualizacion",
          "customer-education"
        ]
      }
    },
    {
      "cliente": "AstraZeneca",
      "contexto": "Health · 2022",
      "texto": "Online heart failure course with 23 lectures by 20 specialists from Colombia and Peru. 100 enrollees and an average grade of 9.2 out of 10.",
      "href": "/case-studies/astrazeneca-insuficiencia-cardiaca",
      "enlace": "See the full case",
      "filtro": {
        "sector": "salud",
        "audiencias": [
          "profesionales-salud"
        ],
        "servicios": [
          "educacion-medica",
          "virtualizacion"
        ]
      }
    },
    {
      "cliente": "Novartis",
      "contexto": "Health · 2022",
      "texto": "Online spondyloarthritis course for primary care: 4 modules, 9 specialist lectures, reading materials and assessments.",
      "href": "/case-studies/novartis-espondiloartritis",
      "enlace": "See the full case",
      "filtro": {
        "sector": "salud",
        "audiencias": [
          "profesionales-salud"
        ],
        "servicios": [
          "educacion-medica",
          "virtualizacion"
        ]
      }
    },
    {
      "cliente": "Sanofi",
      "contexto": "Health · 2022-2024",
      "texto": "100-hour microbiota program with 96 certified physicians, a 12-lecture allergy course and certification for 214 guests at an event.",
      "href": "/case-studies/sanofi-educacion-medica",
      "enlace": "See the full case",
      "filtro": {
        "sector": "salud",
        "audiencias": [
          "profesionales-salud"
        ],
        "servicios": [
          "educacion-medica",
          "virtualizacion",
          "customer-education",
          "desarrollo"
        ]
      }
    },
    {
      "cliente": "Fundación Santa Fe de Bogotá",
      "contexto": "Health · 2021",
      "texto": "A 40-hour program in 3 phases to train breastfeeding counselors: virtual classes, practice in La Guajira, Cesar and Chocó, and follow-up. 29 professionals and 15 certified.",
      "href": "/case-studies/fundacion-santa-fe-lactancia-y-relactancia",
      "enlace": "See the full case",
      "filtro": {
        "sector": "salud",
        "audiencias": [
          "profesionales-salud"
        ],
        "servicios": [
          "educacion-medica",
          "virtualizacion"
        ]
      }
    },
    {
      "cliente": "Fundación Santa Fe de Bogotá",
      "contexto": "Health · 2021",
      "texto": "Virtual course on acute lymphoblastic leukemia for doctors, nurses and pharmacists: 8 modules with the same study path and 9 live sessions.",
      "href": "/case-studies/fundacion-santa-fe-leucemia-linfoblastica",
      "enlace": "See the full case",
      "filtro": {
        "sector": "salud",
        "audiencias": [
          "profesionales-salud"
        ],
        "servicios": [
          "educacion-medica",
          "virtualizacion"
        ]
      }
    },
    {
      "cliente": "Fundación Santa Fe de Bogotá",
      "contexto": "Health · 2021",
      "texto": "A 100-hour virtual program to create fracture prevention centers: 7 modules, 45 videos by specialists, clinical cases and a weekly live class.",
      "href": "/case-studies/fundacion-santa-fe-prevencion-de-fracturas",
      "enlace": "See the full case",
      "filtro": {
        "sector": "salud",
        "audiencias": [
          "profesionales-salud"
        ],
        "servicios": [
          "educacion-medica",
          "virtualizacion"
        ]
      }
    },
    {
      "cliente": "Abbott",
      "contexto": "Health · 2020",
      "texto": "A path in management, entrepreneurship and innovation for doctors: 3 micro-programs, 9 modules and live classes from 7 to 9 p.m. 150 doctors certified.",
      "href": "/case-studies/abbott-gestion-para-medicos",
      "enlace": "See the full case",
      "filtro": {
        "sector": "salud",
        "audiencias": [
          "profesionales-salud"
        ],
        "servicios": [
          "educacion-medica",
          "virtualizacion"
        ]
      }
    }
  ],
  "cajas": [
    {
      "cliente": "Colsubsidio with Uniandes",
      "contexto": "Family compensation fund · 2026",
      "texto": "Maturity assessment, logs and reports for 85 member SMEs. The team finds information in 90% less time, and Colsubsidio repurchased the program for three more cohorts.",
      "href": "/case-studies/colsubsidio-uniandes-gobierno-corporativo",
      "enlace": "See the full case",
      "filtro": {
        "sector": "cajas",
        "audiencias": [
          "clientes"
        ],
        "servicios": [
          "desarrollo"
        ]
      }
    }
  ],
  "fundaciones": [
    {
      "cliente": "Fundación Ábacos",
      "contexto": "Foundations · 2026",
      "texto": "Real estate trust program for judges and magistrates: five live sessions with ten experts, 28 certificates and a 74-page guide.",
      "href": "/case-studies/abacos-fiducia-360",
      "enlace": "See the full case",
      "filtro": {
        "sector": "fundaciones",
        "audiencias": [
          "servidores-publicos"
        ],
        "servicios": [
          "virtualizacion",
          "lms"
        ]
      }
    },
    {
      "cliente": "Operación Sonrisa",
      "contexto": "Foundations · 2025-2026",
      "texto": "Cuenta Conmigo online program on the merahki.ai LMS: five modules and 100+ participants, 31 of whom have completed all five.",
      "href": "/case-studies/operacion-sonrisa-cuenta-conmigo",
      "enlace": "See the full case",
      "filtro": {
        "sector": "fundaciones",
        "audiencias": [
          "profesionales-salud",
          "aliados"
        ],
        "servicios": [
          "lms",
          "virtualizacion",
          "contenido-interactivo",
          "credenciales-pok"
        ]
      }
    },
    {
      "cliente": "Aflora",
      "contexto": "Foundations · 2023",
      "texto": "Online course “Project Management Cycle” for social organizations: 18 videos, 3 podcasts, infographics and interactive readings.",
      "href": "/case-studies/aflora-ciclo-de-gestion-de-proyectos",
      "enlace": "See the full case",
      "filtro": {
        "sector": "fundaciones",
        "audiencias": [
          "clientes"
        ],
        "servicios": [
          "virtualizacion",
          "contenido-interactivo"
        ]
      }
    },
    {
      "cliente": "DRC",
      "contexto": "Foundations · 2023",
      "texto": "20+ videos filmed, animated and edited for its entrepreneurship and employability programs for migrants, refugees and host communities.",
      "href": "/case-studies/drc-emprendimiento-y-empleabilidad",
      "enlace": "See the full case",
      "filtro": {
        "sector": "fundaciones",
        "audiencias": [
          "ciudadania"
        ],
        "servicios": [
          "virtualizacion"
        ]
      }
    }
  ],
  "universidades": [
    {
      "cliente": "Universidad de los Andes",
      "contexto": "Universities · 2026",
      "texto": "Strategy and data course for administrative staff. Redesign with the professor, 12 videos and 6 modules in the virtual classroom, in 2026.",
      "href": "/case-studies/uniandes-estrategia-y-analisis-de-datos",
      "enlace": "See the full case",
      "filtro": {
        "sector": "universidades",
        "audiencias": [
          "equipo"
        ],
        "servicios": [
          "virtualizacion",
          "formacion-equipo"
        ]
      }
    },
    {
      "cliente": "Universidad de los Andes",
      "contexto": "Higher education · 2021",
      "texto": "Virtual course to classify and treat cardiovascular risk: 8 weekly modules, live class, forum, clinical cases, and entry and exit tests.",
      "href": "/case-studies/uniandes-riesgo-cardiovascular",
      "enlace": "See the full case",
      "filtro": {
        "sector": "universidades",
        "audiencias": [
          "profesionales-salud"
        ],
        "servicios": [
          "educacion-medica",
          "virtualizacion"
        ]
      }
    }
  ],
  "empresas": [
    {
      "cliente": "Cámara Colombo Japonesa",
      "contexto": "Chamber of commerce · 2025-2026",
      "texto": "20-hour online course in 5 modules on Japanese culture and business, after setting up its SME platform in 2025.",
      "href": "/case-studies/camara-colombo-japonesa-ruta-a-japon",
      "enlace": "See the full case",
      "filtro": {
        "sector": "empresas",
        "audiencias": [
          "clientes"
        ],
        "servicios": [
          "virtualizacion",
          "lms",
          "contenido-interactivo"
        ]
      }
    },
    {
      "cliente": "PMI Bogotá",
      "contexto": "Association · 2024-2026",
      "texto": "Three years designing, running and launching monetization vehicles: conference, learning paths, memberships, merchandising and demo days. More than 190,000 dollars in sales.",
      "href": "/case-studies/pmi-bogota-ruta-de-aprendizaje-congreso",
      "enlace": "See the full case",
      "filtro": {
        "sector": "empresas",
        "audiencias": [
          "clientes"
        ],
        "servicios": [
          "customer-education",
          "credenciales-pok"
        ]
      }
    },
    {
      "cliente": "Vásquez Kennedy",
      "contexto": "Companies · 2024-2026",
      "texto": "80+ videos for seven professional development courses, plus the interactive activities and the demo of its Conekta platform.",
      "href": "/case-studies/vasquez-kennedy-siete-cursos-virtuales",
      "enlace": "See the full case",
      "filtro": {
        "sector": "empresas",
        "audiencias": [
          "clientes"
        ],
        "servicios": [
          "virtualizacion",
          "contenido-interactivo",
          "desarrollo"
        ]
      }
    },
    {
      "cliente": "Parque Arauco",
      "contexto": "Shopping centers · 2023-2024",
      "texto": "Customer Education on video: a 21-minute safety induction for tenants, contractors and employees of its six shopping centers.",
      "href": "/case-studies/parque-arauco-induccion-seguridad",
      "enlace": "See the full case",
      "filtro": {
        "sector": "empresas",
        "audiencias": [
          "clientes",
          "aliados",
          "equipo"
        ],
        "servicios": [
          "customer-education",
          "partner-education",
          "formacion-equipo"
        ]
      }
    }
  ],
  "gobierno": [
    {
      "cliente": "UNDP",
      "contexto": "International development · 2025",
      "texto": "Nine videos recorded and edited and the banners of the artificial intelligence course for legislators, ready before the first class.",
      "href": "/case-studies/undp-ia-y-procesos-legislativos",
      "enlace": "See the full case",
      "filtro": {
        "sector": "gobierno",
        "audiencias": [
          "servidores-publicos"
        ],
        "servicios": [
          "virtualizacion"
        ]
      }
    },
    {
      "cliente": "BID",
      "contexto": "Government · 2024-2026",
      "texto": "65 videos filmed on set, 26 podcasts and 12 infographics for its online course on public policy for productivity in Colombia.",
      "href": "/case-studies/bid-politicas-publicas-productividad",
      "enlace": "See the full case",
      "filtro": {
        "sector": "gobierno",
        "audiencias": [
          "servidores-publicos"
        ],
        "servicios": [
          "virtualizacion",
          "contenido-interactivo"
        ]
      }
    },
    {
      "cliente": "iNNpulsa Colombia",
      "contexto": "Government · 2024",
      "texto": "Virtualization of the SDG and circular economy units of its sustainability course, which ran 27 editions with 1,200+ enrollees in 2024.",
      "href": "/case-studies/colombia-productiva-sostenibilidad",
      "enlace": "See the full case",
      "filtro": {
        "sector": "gobierno",
        "audiencias": [
          "clientes"
        ],
        "servicios": [
          "virtualizacion",
          "contenido-interactivo"
        ]
      }
    },
    {
      "cliente": "Rama Judicial",
      "contexto": "Government · 2024",
      "texto": "Videos and design pieces for the AI course of the Judicial School. 1,400 judicial employees enrolled and 1,227 certified.",
      "href": "/case-studies/rama-judicial-inteligencia-artificial",
      "enlace": "See the full case",
      "filtro": {
        "sector": "gobierno",
        "audiencias": [
          "equipo",
          "servidores-publicos"
        ],
        "servicios": [
          "virtualizacion",
          "contenido-interactivo"
        ]
      }
    },
    {
      "cliente": "Secretaría de Cultura de Bogotá",
      "contexto": "Government · 2024-2026",
      "texto": "Two online courses for the cultural sector: cultural marketing, with 20 videos and a 360° tour, and legal and accounting information for nonprofits.",
      "href": "/case-studies/secretaria-cultura-bogota-cursos-virtuales",
      "enlace": "See the full case",
      "filtro": {
        "sector": "gobierno",
        "audiencias": [
          "ciudadania"
        ],
        "servicios": [
          "virtualizacion",
          "contenido-interactivo"
        ]
      }
    },
    {
      "cliente": "Agencia Atenea",
      "contexto": "Government · 2023",
      "texto": "18 programs in technology, leadership and work skills. 1,600 minutes of video for 11 of them in three weeks, plus LMS operation and student follow-up on WhatsApp.",
      "href": "/case-studies/agencia-atenea-todos-a-la-u",
      "enlace": "See the full case",
      "filtro": {
        "sector": "gobierno",
        "audiencias": [
          "ciudadania",
          "estudiantes"
        ],
        "servicios": [
          "virtualizacion",
          "lifelong-learning",
          "desarrollo"
        ]
      }
    },
    {
      "cliente": "Alcaldía de Cali",
      "contexto": "Government · 2022",
      "texto": "A 120-hour program in 5 modules for city leaders: leadership, integrity, development planning, land use and innovation. 106 officials in the first cohort.",
      "href": "/case-studies/alcaldia-de-cali-escuela-de-buen-gobierno",
      "enlace": "See the full case",
      "filtro": {
        "sector": "gobierno",
        "audiencias": [
          "servidores-publicos",
          "equipo"
        ],
        "servicios": [
          "virtualizacion",
          "contenido-interactivo"
        ]
      }
    },
    {
      "cliente": "Juntos por la Transparencia",
      "contexto": "Government · 2022",
      "texto": "Virtual course on integrity and public management for municipal governments: 5 modules, 14 sessions and guides to go from a problem to a prototype.",
      "href": "/case-studies/juntos-por-la-transparencia-integridad-publica",
      "enlace": "See the full case",
      "filtro": {
        "sector": "gobierno",
        "audiencias": [
          "servidores-publicos"
        ],
        "servicios": [
          "virtualizacion",
          "contenido-interactivo"
        ]
      }
    }
  ]
};
const FILTROS: OpcionesFiltro = {
  "sector": [
    {
      "clave": "salud",
      "nombre": "Health"
    },
    {
      "clave": "gobierno",
      "nombre": "Government"
    },
    {
      "clave": "cajas",
      "nombre": "Family compensation funds"
    },
    {
      "clave": "empresas",
      "nombre": "Companies"
    },
    {
      "clave": "fundaciones",
      "nombre": "Foundations and development organizations"
    },
    {
      "clave": "universidades",
      "nombre": "Universities"
    }
  ],
  "audiencia": [
    {
      "clave": "clientes",
      "nombre": "Customers"
    },
    {
      "clave": "aliados",
      "nombre": "Partners and distributors"
    },
    {
      "clave": "equipo",
      "nombre": "Internal team"
    },
    {
      "clave": "profesionales-salud",
      "nombre": "Health professionals"
    },
    {
      "clave": "servidores-publicos",
      "nombre": "Public servants"
    },
    {
      "clave": "estudiantes",
      "nombre": "Students"
    },
    {
      "clave": "ciudadania",
      "nombre": "Citizens"
    }
  ],
  "servicio": [
    {
      "clave": "virtualizacion",
      "nombre": "Course virtualization"
    },
    {
      "clave": "lms",
      "nombre": "merahki.ai LMS"
    },
    {
      "clave": "credenciales-pok",
      "nombre": "Credentials with POK"
    },
    {
      "clave": "customer-education",
      "nombre": "Customer Education"
    },
    {
      "clave": "partner-education",
      "nombre": "Partner Education"
    },
    {
      "clave": "formacion-equipo",
      "nombre": "Team training"
    },
    {
      "clave": "lifelong-learning",
      "nombre": "Lifelong Learning"
    },
    {
      "clave": "educacion-medica",
      "nombre": "Continuing medical education"
    },
    {
      "clave": "contenido-interactivo",
      "nombre": "Interactive content"
    },
    {
      "clave": "desarrollo",
      "nombre": "Custom development"
    }
  ]
};
const CASOS_CON_PAGINA = 30;
// </casos-generados>

/** Cases with a page first, newest to oldest, then the clients that do not have one yet. */
const grupo = (g: string, sinPagina: Tarjeta[] = []): Tarjeta[] => {
  const con = TARJETAS[g] ?? [];
  return [...con, ...sinPagina.filter((t) => !con.some((c) => c.cliente === t.cliente)).map((t) => ({ ...t, filtro: { sector: g } }))];
};

export const pagina: Pagina = {
  clave: "casos",
  lang: "en",
  path: "/case-studies",
  altPath: "/es/case-studies",
  seo: {
    title: "merahki.ai case studies: health, government, foundation and business programs | merahki.ai",
    description: "merahki.ai case studies with Sanofi, Novo Nordisk, Merck, Colsubsidio, Colombia's Judicial Branch, the IDB, UNDP, Operación Sonrisa, the Colombian-Japanese Chamber and other organizations: what we did and what it delivered.",
  },
  hero: {
    kicker: "Case studies",
    titulo: "merahki.ai's case studies are health, government and business programs for organizations that want examples from their sector",
    subtitulo: `These are the cases we can share publicly, grouped by sector. The ${CASOS_CON_PAGINA} with their own page cover the situation, what we did, the services and the results.`,
    transicion: { texto: "See the health cases", href: "#health" },
  },
  bloques: [
    {
      t: "cifras",
      id: "figures",
      kicker: "merahki.ai in figures",
      titulo: "More than 7,000 professionals have trained in programs we built with our clients",
      items: [
        { valor: "7,000+", etiqueta: "professionals trained in health, government, culture and business", fuente: "Sum of participants in 11 programs, 2022 to 2026, events not included" },
        { valor: "3,400+", etiqueta: "healthcare professionals trained", fuente: "Sum of participants in 5 health programs, 2022 to 2026, events not included" },
        { valor: "20,000+", etiqueta: "hours of content produced", fuente: "merahki.ai projects, 2018 to 2026" },
        { valor: "40", etiqueta: "organizations served", fuente: "merahki.ai projects, 2018 to 2026" },
        { valor: "6", etiqueta: "sectors: health, government, family compensation funds, companies, foundations and universities", fuente: "Case studies published on this page" },
        { valor: "7", etiqueta: "countries with programs produced", fuente: "merahki.ai projects, 2018 to 2026" },
      ],
    },
    {
      t: "problema",
      kicker: "The question",
      titulo: "Before you hire us, you want to know we have worked with organizations like yours",
      items: [
        { titulo: "Every sector has its own needs", texto: "Training physicians, public servants or a sales team calls for different rules and timelines. You want a team that has done it before." },
        { titulo: "A logo does not explain the work", texto: "A client list does not say which program was built, with whom or in what year." },
        { titulo: "You have to defend the decision", texto: "Your manager, your committee or your supervisor will ask who else has built a program like this." },
      ],
    },
    { t: "filtro", id: "filtros", opciones: FILTROS },
    {
      t: "casos",
      id: "health",
      kicker: "Health",
      titulo: "In health we produced medical education and courses for pharmaceutical companies, clinics and health businesses",
      items: grupo("salud", [
      ]),
    },
    {
      t: "casos",
      id: "compensation-funds",
      kicker: "Family compensation funds",
      titulo: "With Colsubsidio and Uniandes we built the tools of a corporate governance program for SMEs",
      items: grupo("cajas"),
    },
    {
      t: "casos",
      id: "government",
      kicker: "Government and development",
      titulo: "In government and development we virtualized courses for public servants, judges and citizens",
      items: grupo("gobierno", [
        { cliente: "Bogotá Department of Education", contexto: "Government · 2026", texto: "A 26-minute leadership masterclass for Espacio Maestro, the Department's teacher portal." },
      ]),
    },
    {
      t: "casos",
      id: "foundations",
      kicker: "Foundations",
      titulo: "With foundations we produced training for their communities, their teams and their beneficiaries",
      items: grupo("fundaciones"),
    },
    {
      t: "casos",
      id: "universities",
      kicker: "Universities",
      titulo: "With Universidad de los Andes we trained its administrative staff in strategy and data",
      items: grupo("universidades"),
    },
    {
      t: "casos",
      id: "companies",
      kicker: "Companies and associations",
      titulo: "With companies and associations we produced courses, onboarding and videos for their teams and clients",
      items: grupo("empresas", [
        { cliente: "PMI Bogotá", contexto: "Association · 2024-2026", texto: "Conference and content." },
      ]),
    },
    {
      t: "pasos",
      kicker: "How we start",
      titulo: "Your program gets up and running in four steps",
      items: [
        { titulo: "30-minute meeting", texto: "You tell us who you want to train and what result you want to move." },
        { titulo: "Written proposal", texto: "You receive the scope, the deliverables and the timeline." },
        { titulo: "Design with the merahki model", texto: `The <a ${A} href="/merahki-model">merahki model</a> plans the program from the result your organization wants to move, using the material your team provides.` },
        { titulo: "Program and credentials", texto: `The program runs in your LMS or in the <a ${A} href="/lms">merahki.ai LMS</a>, and POK issues the verifiable credentials.` },
      ],
    },
    {
      t: "preguntas",
      kicker: "Questions",
      titulo: "These are the questions we hear most about merahki.ai's case studies",
      items: [
        { q: "Are these all of merahki.ai's cases?", a: "No. 40 organizations have worked with merahki.ai. Here are the cases we can share publicly." },
        { q: "What does each case cover?", a: "The client's situation, what we did, the merahki.ai services and the results, each with its source." },
        { q: "What does “with Uniandes” mean?", a: "That the program was built in partnership with Universidad de los Andes, as in the Colsubsidio case." },
        { q: "Do you only work in health?", a: "No. There are cases in health, government and development, family compensation funds, foundations, universities and companies." },
        { q: "Who provides the course content?", a: "The organization and its experts. merahki.ai does the instructional design, adapts the material, produces it and sets it up on the platform." },
      ],
    },
  ],
  cierre: {
    kicker: "First step",
    titulo: "Your program starts with a 30-minute meeting with the person who designs it",
    texto: "Tell us who you want to train and what result you want to move. We will send you a proposal with scope, timeline and payment terms.",
    confianza: [
      { title: "30-minute meeting", desc: "You talk directly with the person who will design your program." },
      { title: "Proposal in days", desc: "With scope, deliverables and timeline." },
      { title: "No list price", desc: "The price depends on the scope and goes in the proposal." },
    ],
  },
};
