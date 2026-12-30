import type { FiltroTarjeta, OpcionesFiltro, Pagina } from "./types";

// Casos (6-dic-2026, versión 3). Índice de los casos de clientes de merahki.ai, por sector.
// David, 6-dic: «sigue esa misma línea [la del caso Colsubsidio] para todos los siguientes proyectos […] menciona solo al
// cliente final, no menciones a la Universidad de los Andes». Cada caso con página vive en src/content/casos/<slug>.ts y sus
// tarjetas las escribe scripts/crear-rutas-casos.mjs entre las marcas <casos-generados> (no se editan a mano).
// Las tarjetas sin enlace son clientes que ya estaban en esta página y todavía no tienen caso propio.
// Colsubsidio conserva «con Uniandes»: así lo aprobó David para ese caso. Marco de copy: «Sitio merahki.ai - Marco de
// copy para páginas internas (2026-12-06)». Fuentes de cada caso: ~/.claude/work/casos-sitio/fuentes/<slug>.md.
const A = 'class="underline underline-offset-2"';

type Tarjeta = { cliente: string; contexto: string; texto: string; href?: string; enlace?: string; filtro?: FiltroTarjeta };
// <casos-generados> Lo escribe scripts/crear-rutas-casos.mjs desde src/content/casos: no editar a mano.
const TARJETAS: Record<string, Tarjeta[]> = {
  "salud": [
    {
      "cliente": "Clínica Shaio",
      "contexto": "Salud · 2026",
      "texto": "Aula virtual del curso de tecnologías digitales e IA: 7 unidades y dos grupos con 16 horas de sesiones cada uno, en 2026.",
      "href": "/es/case-studies/clinica-shaio-ia-profesionales-salud",
      "enlace": "Ver el caso completo",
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
      "contexto": "Salud · 2026",
      "texto": "Curso Hipotiroidismo 360°: 24 videos en 8 módulos en el LMS merahki.ai. 749 médicos de Colombia, Perú y Ecuador se inscribieron en tres semanas.",
      "href": "/es/case-studies/merck-hipotiroidismo-360",
      "enlace": "Ver el caso completo",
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
      "contexto": "Salud · 2023",
      "texto": "Customer Education en video para el cojín Hypnos: 6 situaciones de uso para personas en recuperación y cuidadores, en dos versiones.",
      "href": "/es/case-studies/hypnos-video-uso-cojin",
      "enlace": "Ver el caso completo",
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
      "contexto": "Salud · 2023-2026",
      "texto": "Curso de obesidad de 48 conferencias que certificó a 1.627 médicos en cinco cohortes, y curso de hemofilia de 29 videos.",
      "href": "/es/case-studies/novo-nordisk-obesidad-y-hemofilia",
      "enlace": "Ver el caso completo",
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
      "contexto": "Salud · 2022",
      "texto": "Curso virtual de insuficiencia cardíaca con 23 conferencias de 20 especialistas de Colombia y Perú. 100 inscritos y nota promedio de 9,2 sobre 10.",
      "href": "/es/case-studies/astrazeneca-insuficiencia-cardiaca",
      "enlace": "Ver el caso completo",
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
      "contexto": "Salud · 2022",
      "texto": "Curso virtual de espondiloartritis para atención primaria: 4 módulos, 9 conferencias de especialistas, lecturas de apoyo y evaluaciones.",
      "href": "/es/case-studies/novartis-espondiloartritis",
      "enlace": "Ver el caso completo",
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
      "contexto": "Salud · 2022-2024",
      "texto": "Programa de microbiota de 100 horas con 96 médicos certificados, curso de alergología de 12 conferencias y certificación de 214 invitados de un evento.",
      "href": "/es/case-studies/sanofi-educacion-medica",
      "enlace": "Ver el caso completo",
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
    }
  ],
  "cajas": [
    {
      "cliente": "Colsubsidio con Uniandes",
      "contexto": "Caja de compensación · 2026",
      "texto": "Diagnóstico de madurez, bitácoras y reportes para 85 MiPymes afiliadas. El equipo busca información en 90 % menos tiempo, y Colsubsidio recompró el programa para tres cohortes más.",
      "href": "/es/case-studies/colsubsidio-uniandes-gobierno-corporativo",
      "enlace": "Ver el caso completo",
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
      "contexto": "Fundaciones · 2026",
      "texto": "Programa de fiducia inmobiliaria para jueces y magistrados: cinco sesiones en vivo con diez expertos, 28 certificados y una guía de 74 páginas.",
      "href": "/es/case-studies/abacos-fiducia-360",
      "enlace": "Ver el caso completo",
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
      "contexto": "Fundaciones · 2025-2026",
      "texto": "Formación virtual Cuenta Conmigo en el LMS merahki.ai: cinco módulos y +100 participantes, 31 de ellos con los cinco completos.",
      "href": "/es/case-studies/operacion-sonrisa-cuenta-conmigo",
      "enlace": "Ver el caso completo",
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
      "contexto": "Fundaciones · 2023",
      "texto": "Curso virtual «Ciclo de Gestión de Proyectos» para organizaciones sociales: 18 videos, 3 podcasts, infografías y lecturas interactivas.",
      "href": "/es/case-studies/aflora-ciclo-de-gestion-de-proyectos",
      "enlace": "Ver el caso completo",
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
      "contexto": "Fundaciones · 2023",
      "texto": "+20 videos grabados, animados y editados para sus programas de emprendimiento y empleabilidad para personas migrantes, refugiadas y de comunidades de acogida.",
      "href": "/es/case-studies/drc-emprendimiento-y-empleabilidad",
      "enlace": "Ver el caso completo",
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
      "contexto": "Universidades · 2026",
      "texto": "Curso de estrategia y datos para el personal administrativo. Rediseño con el profesor, 12 videos y 6 módulos en el aula virtual, en 2026.",
      "href": "/es/case-studies/uniandes-estrategia-y-analisis-de-datos",
      "enlace": "Ver el caso completo",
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
    }
  ],
  "empresas": [
    {
      "cliente": "Cámara Colombo Japonesa",
      "contexto": "Cámara de comercio · 2025-2026",
      "texto": "Curso virtual de 20 horas en 5 módulos sobre cultura y negocios con Japón, después de montar en 2025 su plataforma para pymes.",
      "href": "/es/case-studies/camara-colombo-japonesa-ruta-a-japon",
      "enlace": "Ver el caso completo",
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
      "cliente": "Query",
      "contexto": "Software para pymes · 2025",
      "texto": "7 videos de menos de un minuto que muestran cómo su plataforma de gestión reemplaza el Excel en una pyme.",
      "href": "/es/case-studies/query-videos-de-producto",
      "enlace": "Ver el caso completo",
      "filtro": {
        "sector": "empresas",
        "audiencias": [
          "clientes"
        ],
        "servicios": [
          "customer-education"
        ]
      }
    },
    {
      "cliente": "Vásquez Kennedy",
      "contexto": "Empresas · 2024-2026",
      "texto": "+80 videos para siete cursos de desarrollo profesional, más las actividades interactivas y el demo de su plataforma Conekta.",
      "href": "/es/case-studies/vasquez-kennedy-siete-cursos-virtuales",
      "enlace": "Ver el caso completo",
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
      "contexto": "Centros comerciales · 2023-2024",
      "texto": "Customer Education en video: 21 minutos de inducción en seguridad para locatarios, contratistas y colaboradores de sus seis centros comerciales.",
      "href": "/es/case-studies/parque-arauco-induccion-seguridad",
      "enlace": "Ver el caso completo",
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
    },
    {
      "cliente": "TAO Química",
      "contexto": "Industria de alimentos · 2023",
      "texto": "Interactivo de 11 pantallas sobre la producción del queso y dos videos para los equipos de producción y calidad de sus clientes.",
      "href": "/es/case-studies/tao-quimica-interactivo-procesos",
      "enlace": "Ver el caso completo",
      "filtro": {
        "sector": "empresas",
        "audiencias": [
          "clientes"
        ],
        "servicios": [
          "contenido-interactivo",
          "customer-education"
        ]
      }
    }
  ],
  "gobierno": [
    {
      "cliente": "UNDP",
      "contexto": "Cooperación internacional · 2025",
      "texto": "Nueve videos grabados y editados y los banners del curso de inteligencia artificial para legisladores, montados antes de la primera clase.",
      "href": "/es/case-studies/undp-ia-y-procesos-legislativos",
      "enlace": "Ver el caso completo",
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
      "contexto": "Gobierno · 2024-2026",
      "texto": "65 videos grabados en set, 26 podcasts y 12 infografías para su curso virtual de políticas públicas para la productividad de Colombia.",
      "href": "/es/case-studies/bid-politicas-publicas-productividad",
      "enlace": "Ver el caso completo",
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
      "cliente": "Colombia Productiva",
      "contexto": "Gobierno · 2024",
      "texto": "Virtualización de las unidades de ODS y economía circular de su curso de sostenibilidad, que sumó 27 ediciones y +1.200 inscritos en 2024.",
      "href": "/es/case-studies/colombia-productiva-sostenibilidad",
      "enlace": "Ver el caso completo",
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
      "contexto": "Gobierno · 2024",
      "texto": "Videos y piezas del curso de IA de la Escuela Judicial. 1.400 servidores judiciales inscritos y 1.227 certificados.",
      "href": "/es/case-studies/rama-judicial-inteligencia-artificial",
      "enlace": "Ver el caso completo",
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
      "contexto": "Gobierno · 2024-2026",
      "texto": "Dos cursos virtuales para el sector cultural: marketing cultural, con 20 videos y un recorrido 360°, e información jurídica y contable para las ESAL.",
      "href": "/es/case-studies/secretaria-cultura-bogota-cursos-virtuales",
      "enlace": "Ver el caso completo",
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
      "contexto": "Gobierno · 2023",
      "texto": "1.600 minutos de video para 11 programas en tres semanas de producción, con operación del LMS, tableros y seguimiento de estudiantes por WhatsApp.",
      "href": "/es/case-studies/agencia-atenea-todos-a-la-u",
      "enlace": "Ver el caso completo",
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
    }
  ]
};
const FILTROS: OpcionesFiltro = {
  "sector": [
    {
      "clave": "salud",
      "nombre": "Salud"
    },
    {
      "clave": "gobierno",
      "nombre": "Gobierno"
    },
    {
      "clave": "cajas",
      "nombre": "Cajas de compensación"
    },
    {
      "clave": "empresas",
      "nombre": "Empresas"
    },
    {
      "clave": "fundaciones",
      "nombre": "Fundaciones y cooperación"
    },
    {
      "clave": "universidades",
      "nombre": "Universidades"
    }
  ],
  "audiencia": [
    {
      "clave": "clientes",
      "nombre": "Clientes"
    },
    {
      "clave": "aliados",
      "nombre": "Aliados y distribuidores"
    },
    {
      "clave": "equipo",
      "nombre": "Equipo interno"
    },
    {
      "clave": "profesionales-salud",
      "nombre": "Profesionales de la salud"
    },
    {
      "clave": "servidores-publicos",
      "nombre": "Servidores públicos"
    },
    {
      "clave": "estudiantes",
      "nombre": "Estudiantes"
    },
    {
      "clave": "ciudadania",
      "nombre": "Ciudadanía"
    }
  ],
  "servicio": [
    {
      "clave": "virtualizacion",
      "nombre": "Virtualización de cursos"
    },
    {
      "clave": "lms",
      "nombre": "LMS merahki.ai"
    },
    {
      "clave": "credenciales-pok",
      "nombre": "Credenciales con POK"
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
      "nombre": "Formación del equipo"
    },
    {
      "clave": "lifelong-learning",
      "nombre": "Lifelong Learning"
    },
    {
      "clave": "educacion-medica",
      "nombre": "Educación médica continua"
    },
    {
      "clave": "contenido-interactivo",
      "nombre": "Contenido interactivo"
    },
    {
      "clave": "desarrollo",
      "nombre": "Desarrollo a la medida"
    }
  ]
};
const CASOS_CON_PAGINA = 24;
// </casos-generados>

/** Primero los casos con página, del más reciente al más antiguo, y después los clientes que todavía no la tienen. */
const grupo = (g: string, sinPagina: Tarjeta[] = []): Tarjeta[] => {
  const con = TARJETAS[g] ?? [];
  return [...con, ...sinPagina.filter((t) => !con.some((c) => c.cliente === t.cliente)).map((t) => ({ ...t, filtro: { sector: g } }))];
};

export const pagina: Pagina = {
  clave: "casos",
  lang: "es",
  path: "/es/case-studies",
  altPath: "/case-studies",
  seo: {
    title: "Casos de merahki.ai: programas de salud, gobierno, fundaciones y empresas | merahki.ai",
    description: "Casos de merahki.ai con Sanofi, Novo Nordisk, Merck, Colsubsidio, la Rama Judicial, el BID, UNDP, Operación Sonrisa, la Cámara Colombo Japonesa y otras organizaciones: qué hicimos y qué resultados dejó.",
  },
  hero: {
    kicker: "Casos",
    titulo: "Los casos de merahki.ai son programas de salud, gobierno y empresa para organizaciones que quieren ver ejemplos de su sector",
    subtitulo: `Aquí están los casos que podemos contar en público, agrupados por sector. Los ${CASOS_CON_PAGINA} que tienen página cuentan la situación, lo que hicimos, los servicios y los resultados.`,
    puntos: ["38 organizaciones en 8 países", "+20.000 horas desde 2018", "Salud, gobierno, cajas, fundaciones, universidades y empresas"],
    transicion: { texto: "Ver los casos de salud", href: "#salud" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "La duda",
      titulo: "Antes de contratar quieres saber si ya trabajamos con organizaciones como la tuya",
      items: [
        { titulo: "Cada sector pide cosas distintas", texto: "Formar médicos, servidores públicos o un equipo comercial pide reglas y tiempos distintos. Quieres un equipo que ya lo haya hecho." },
        { titulo: "Un logo no cuenta qué se hizo", texto: "Una lista de clientes no dice qué programa se hizo, con quién ni en qué año." },
        { titulo: "Tienes que defender la decisión", texto: "Tu jefe, tu comité o tu supervisor te va a preguntar quién más ha hecho un programa así." },
      ],
    },
    { t: "filtro", id: "filtros", opciones: FILTROS },
    {
      t: "casos",
      id: "salud",
      kicker: "Salud",
      titulo: "En salud produjimos educación médica y cursos para farmacéuticas, clínicas y empresas del sector",
      items: grupo("salud", [
        { cliente: "Abbott", contexto: "Salud · 2020", texto: "Programa con el que se certificaron 150 médicos." },
      ]),
    },
    {
      t: "casos",
      id: "cajas-de-compensacion",
      kicker: "Cajas de compensación",
      titulo: "Con Colsubsidio y Uniandes construimos las herramientas de un programa de gobierno corporativo para MiPymes",
      items: grupo("cajas"),
    },
    {
      t: "casos",
      id: "gobierno",
      kicker: "Gobierno y cooperación",
      titulo: "En gobierno y cooperación virtualizamos cursos para servidores públicos, jueces y ciudadanos",
      items: grupo("gobierno", [
        { cliente: "Secretaría de Educación de Bogotá", contexto: "Gobierno · 2026", texto: "Masterclass de liderazgo de 26 minutos para Espacio Maestro, el portal de docentes de la Secretaría." },
      ]),
    },
    {
      t: "casos",
      id: "fundaciones",
      kicker: "Fundaciones",
      titulo: "Con fundaciones produjimos formación para sus comunidades, sus equipos y sus beneficiarios",
      items: grupo("fundaciones"),
    },
    {
      t: "casos",
      id: "universidades",
      kicker: "Universidades",
      titulo: "Con la Universidad de los Andes formamos a su personal administrativo en estrategia y datos",
      items: grupo("universidades"),
    },
    {
      t: "casos",
      id: "empresas",
      kicker: "Empresas y gremios",
      titulo: "Con empresas y gremios produjimos cursos, inducciones y videos para sus equipos y sus clientes",
      items: grupo("empresas", [
        { cliente: "PMI Bogotá", contexto: "Gremio · 2024-2026", texto: "Congreso y contenidos." },
      ]),
    },
    {
      t: "cifras",
      kicker: "Cifras",
      titulo: "Llevamos más de 20.000 horas de formación producidas en 8 países desde 2018",
      items: [
        { valor: "38", etiqueta: "organizaciones de salud, gobierno, educación y empresa", fuente: "Proyectos de merahki.ai, 2018 a 2026" },
        { valor: "+20.000", etiqueta: "horas de formación producidas en 8 países desde 2018", fuente: "Proyectos de merahki.ai, 2018 a 2026" },
        { valor: "1.627", etiqueta: "médicos certificados en el curso de obesidad de Novo Nordisk", fuente: "Informe de cierre de las cohortes 2024 a 2026" },
        { valor: "+1.100", etiqueta: "organizaciones emiten credenciales con POK", fuente: "POK", href: "https://pok.tech" },
      ],
    },
    {
      t: "pasos",
      kicker: "Cómo empezamos",
      titulo: "Tu programa queda en marcha en cuatro pasos",
      items: [
        { titulo: "Reunión de 30 minutos", texto: "Nos cuentas a quién quieres formar y qué resultado quieres mover." },
        { titulo: "Propuesta por escrito", texto: "Recibes el alcance, los entregables y el cronograma." },
        { titulo: "Diseño con el merahki model", texto: `El <a ${A} href="/es/merahki-model">merahki model</a> planea el programa desde el resultado que tu organización quiere mover, con el material que entrega tu equipo.` },
        { titulo: "Programa y credenciales", texto: `El programa queda en tu LMS o en el <a ${A} href="/es/lms">LMS merahki.ai</a>, y POK emite las credenciales verificables.` },
      ],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen sobre los casos de merahki.ai",
      items: [
        { q: "¿Estos son todos los casos de merahki.ai?", a: "No. 38 organizaciones han trabajado con merahki.ai. Aquí están los casos que podemos contar en público." },
        { q: "¿Qué cuenta cada caso?", a: "La situación del cliente, lo que hicimos, los servicios de merahki.ai y los resultados, cada uno con su fuente." },
        { q: "¿Qué quiere decir «con Uniandes»?", a: "Que el programa se hizo en alianza con la Universidad de los Andes, como el de Colsubsidio." },
        { q: "¿Trabajan solo en salud?", a: "No. Hay casos en salud, gobierno y cooperación, cajas de compensación, fundaciones, universidades y empresas." },
        { q: "¿Quién pone el contenido de los cursos?", a: "La organización y sus expertos. merahki.ai hace el diseño instruccional, adapta el material, lo produce y lo monta en la plataforma." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "Tu programa empieza con una reunión de 30 minutos con quien lo diseña",
    texto: "Nos cuentas a quién quieres formar y qué resultado quieres mover. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar tu programa." },
      { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
