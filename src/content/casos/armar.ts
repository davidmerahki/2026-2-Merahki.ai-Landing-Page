import type { Html, Lang, Pagina, Bloque } from "../paginas/types";

// Casos de clientes con el marco Situación, Obstáculo, Acciones (6-dic-2026).
// David: «sigue esa misma línea [la del caso Colsubsidio] para todos los siguientes proyectos […] menciona solo al
// cliente final, no menciones a la Universidad de los Andes […] metodología de Situación Obstáculo Acciones, servicios y
// desarrollos de merahki implementados y resultados […] cada caso alineado con los servicios de HOY de merahki […]
// incluye logos siempre». Fuentes: «Cursos Virtualizados.xlsx» (hojas SOAR y General), las carpetas de Drive de cada
// proyecto, correos y HubSpot. Cada caso vive en src/content/casos/<slug>.ts y exporta `caso: CasoSpec`.
// Las rutas /case-studies/<slug> y /es/case-studies/<slug> las crea scripts/crear-rutas-casos.mjs.
// Las páginas se arman con la misma estructura del caso Colsubsidio: hero con la tarjeta de resultados, situación y
// obstáculos, acciones, servicios de merahki.ai, resultados con fuente, enlace al servicio, preguntas y cierre.

/** Los servicios de merahki.ai que se venden hoy, con su página. «desarrollo» = herramientas y plataformas a la medida. */
export type Servicio =
  | "virtualizacion" | "merahki-model" | "merahki-learn" | "lms" | "microcredenciales" | "credenciales-pok"
  | "customer-education" | "partner-education" | "formacion-equipo" | "lifelong-learning" | "educacion-medica"
  | "contenido-interactivo" | "desarrollo";

export const SERVICIOS: Record<Servicio, Record<Lang, { nombre: string; href?: string }>> = {
  virtualizacion: { es: { nombre: "Virtualización de cursos", href: "/es/virtualizacion-de-cursos" }, en: { nombre: "Course virtualization", href: "/course-virtualization" } },
  "merahki-model": { es: { nombre: "merahki model", href: "/es/merahki-model" }, en: { nombre: "merahki model", href: "/merahki-model" } },
  "merahki-learn": { es: { nombre: "merahki learn", href: "/es/merahki-learn" }, en: { nombre: "merahki learn", href: "/merahki-learn" } },
  lms: { es: { nombre: "LMS merahki.ai", href: "/es/lms" }, en: { nombre: "merahki.ai LMS", href: "/lms" } },
  microcredenciales: { es: { nombre: "Microcredenciales", href: "/es/microcredenciales" }, en: { nombre: "Microcredentials", href: "/micro-credentials" } },
  "credenciales-pok": { es: { nombre: "Credenciales con POK", href: "/es/certification" }, en: { nombre: "Credentials with POK", href: "/certification" } },
  "customer-education": { es: { nombre: "Customer Education", href: "/es/customer-education" }, en: { nombre: "Customer Education", href: "/customer-education" } },
  "partner-education": { es: { nombre: "Partner Education", href: "/es/partner-academies" }, en: { nombre: "Partner Education", href: "/partner-academies" } },
  "formacion-equipo": { es: { nombre: "Formación del equipo", href: "/es/training-certification" }, en: { nombre: "Team training", href: "/training-certification" } },
  "lifelong-learning": { es: { nombre: "Lifelong Learning", href: "/es/lifelong-learning" }, en: { nombre: "Lifelong Learning", href: "/lifelong-learning" } },
  "educacion-medica": { es: { nombre: "Educación médica continua", href: "/es/medical-education" }, en: { nombre: "Continuing medical education", href: "/medical-education" } },
  "contenido-interactivo": { es: { nombre: "Contenido interactivo", href: "/es/tipos-de-contenido-interactivo" }, en: { nombre: "Interactive content", href: "/interactive-content-types" } },
  desarrollo: { es: { nombre: "Desarrollo a la medida" }, en: { nombre: "Custom development" } },
};

/** Grupo del caso en la página de Casos. Es también el sector de la ficha y del filtro. */
export type Grupo = "salud" | "gobierno" | "cajas" | "empresas" | "fundaciones" | "universidades";

export const SECTORES: Record<Grupo, Record<Lang, string>> = {
  salud: { es: "Salud", en: "Health" },
  gobierno: { es: "Gobierno", en: "Government" },
  cajas: { es: "Cajas de compensación", en: "Family compensation funds" },
  empresas: { es: "Empresas", en: "Companies" },
  fundaciones: { es: "Fundaciones y cooperación", en: "Foundations and development organizations" },
  universidades: { es: "Universidades", en: "Universities" },
};

/**
 * Nivel de cada resultado (playbook de casos, 30-dic-2026), del más bajo al más alto. Ante la duda va el más bajo.
 * Los resultados de un caso se muestran del nivel más alto al más bajo.
 */
export type Nivel = "alcance" | "reaccion" | "aprendizaje" | "comportamiento" | "negocio";
export const ORDEN_NIVEL: Nivel[] = ["alcance", "reaccion", "aprendizaje", "comportamiento", "negocio"];
export const NIVELES: Record<Nivel, Record<Lang, string>> = {
  alcance: { es: "Alcance", en: "Reach" },
  reaccion: { es: "Reacción", en: "Reaction" },
  aprendizaje: { es: "Aprendizaje", en: "Learning" },
  comportamiento: { es: "Comportamiento", en: "Behavior" },
  negocio: { es: "Resultado de negocio", en: "Business result" },
};

/** A quién formó el cliente: el filtro de audiencia de la página de Casos. */
export type Audiencia = "clientes" | "aliados" | "equipo" | "profesionales-salud" | "servidores-publicos" | "estudiantes" | "ciudadania";
export const AUDIENCIAS: Record<Audiencia, Record<Lang, string>> = {
  clientes: { es: "Clientes", en: "Customers" },
  aliados: { es: "Aliados y distribuidores", en: "Partners and distributors" },
  equipo: { es: "Equipo interno", en: "Internal team" },
  "profesionales-salud": { es: "Profesionales de la salud", en: "Health professionals" },
  "servidores-publicos": { es: "Servidores públicos", en: "Public servants" },
  estudiantes: { es: "Estudiantes", en: "Students" },
  ciudadania: { es: "Ciudadanía", en: "Citizens" },
};

/** Tarjetas del catálogo del final del caso: productos y servicios de merahki.ai (src/content/casos/catalogo.ts). */
export type ClaveCatalogo = Servicio | "tiziano" | "durero" | "forli" | "vasari";

export interface TextoCaso {
  seo: { title: string; description: string };
  /** H1, regla 19: qué hizo merahki.ai, para quién y con qué resultado. Máximo 20 palabras. */
  titulo: string;
  /** Dos frases, máximo 32 palabras: qué construyó merahki.ai y el resultado principal. */
  subtitulo: Html;
  /** Tres chips de máximo 12 palabras: cliente, alcance y resultado. */
  puntos: string[];
  /** Tarjeta del hero con barras (valor 0 a 100). Solo cifras verificadas. */
  informe?: { titulo: string; filas: { etiqueta: string; valor: number; texto: string }[]; pie: string };
  /** Situación (lo que el cliente quería lograr) y obstáculos (lo que lo hacía difícil). */
  situacion: { titulo: string; texto?: Html; /** Indicadores que el cliente quería mover, como burbujas. */ indicadores?: { titulo: string; items: string[] }; obstaculos: { titulo: string; texto: Html; /** Lo que ese obstáculo le exigía al proyecto. */ puntos?: string[] }[] };
  /**
   * El programa: objetivos de aprendizaje, ruta de formación y diseño instruccional (David, 31-dic-2026: «hablamos es del
   * programa […] esta fue una ruta de formación de tantas fases, se diseñó de esta manera, estos son los objetivos»).
   */
  programa?: {
    titulo: string;
    texto?: Html;
    /** Lo que la persona puede hacer al terminar, máximo 12 palabras cada uno. */
    objetivos: string[];
    /** Fases o módulos, en orden. `extension`: horas, días o sesiones. `temas`: burbujas. */
    ruta: { titulo: string; items: { titulo: string; texto: Html; extension?: string; temas?: string[] }[] };
    /** Cómo se aprende y cómo se evalúa. */
    diseno: { titulo: string; texto: Html }[];
  };
  /** Acciones: lo que hizo merahki.ai, en orden. */
  acciones: { titulo: string; items: { titulo: string; texto: Html; /** Año, en vez del número del paso. */ anio?: string; /** Lo que se lanzó, como burbujas. */ burbujas?: string[] }[] };
  /** Servicios y desarrollos de merahki.ai que se usaron, con el nombre de hoy. */
  servicios: { titulo: string; items: { servicio: Servicio; titulo: string; texto: Html; /** Rótulo propio en vez del nombre del servicio. */ etiqueta?: string }[] };
  /** Resultados, cada uno con su fuente. */
  resultados: { titulo: string; items: { valor: string; etiqueta: string; /** Segunda línea, para comparar. */ nota?: string; /** De qué se compone la cifra. */ burbujas?: string[]; fuente: string; nivel?: Nivel }[] };
  /** Cinco preguntas fijas y una o dos propias. Cada respuesta tiene de 25 a 45 palabras y su primera frase responde sola. */
  preguntas: { q: string; a: string }[];
  /** Ficha: quién es el cliente, en una frase tomada de su sitio oficial (la dirección va en `fuenteQuienEs`). */
  quienEs?: string;
  /** Ficha: a quién formó, con las palabras del caso. */
  audiencia?: string;
  /** Línea de medición: qué se midió y hasta qué nivel llegó la medición. */
  medicion?: string;
  /** Frase del cliente, máximo 30 palabras, firmada solo con cargo y organización. Nunca se escribe una: llega del cliente. */
  frase?: { texto: string; cargo: string };
  /** Imagen real de lo que recibió el cliente en este proyecto. Sin imagen real, el campo queda vacío. */
  imagen?: { src: string; alt: string; ancho: number; alto: number; pie?: string };
  /** Línea de la tarjeta en la página de Casos (máximo 35 palabras). */
  resumen: string;
}

export interface CasoSpec {
  slug: string;
  cliente: string;
  grupo: Grupo;
  /** «Salud · 2023», «Gobierno · 2024». */
  contexto: Record<Lang, string>;
  /** Año del primer proyecto, para ordenar. */
  anio: number;
  servicioPrincipal: Servicio;
  fondo?: { src: string; srcMovil?: string; alt: Record<Lang, string> };
  /** Nombre en la tarjeta de la página de Casos, cuando no es el del cliente («Colsubsidio con Uniandes»). */
  tarjeta?: Record<Lang, string>;
  /** Cómo se nombra al cliente en los textos en inglés, cuando cambia («Judicial Branch», «UNDP»). */
  nombreEn?: string;
  /** El caso no formó a un grupo (videos o piezas de producto): no lleva la pregunta «¿A quién formó…?» ni esa fila de la ficha. */
  sinPreguntaAudiencia?: boolean;
  /** Página nueva de caso (playbook del 30-dic-2026). Con `publicado`, el caso usa CasoPage. */
  audiencias?: Audiencia[];
  /** Fecha de publicación (primer commit del archivo) y de la última actualización, AAAA-MM-DD. */
  publicado?: string;
  actualizado?: string;
  /** Página del sitio oficial del cliente de donde sale la frase «quién es». */
  fuenteQuienEs?: string;
  /** Cifra principal, la del título: sale en la imagen para compartir. */
  principal?: Record<Lang, { valor: string; etiqueta: string }>;
  /** Productos y servicios de merahki.ai del catálogo del final del caso, en orden. */
  catalogo?: ClaveCatalogo[];
  /** Las tarjetas de resultados van sin fuente ni nivel (David, 31-dic-2026). La fuente se sigue escribiendo aquí. */
  sinFuentes?: boolean;
  /**
   * El caso presenta el programa y no sus resultados (David, 31-dic-2026). Exige `programa`: el botón de la portada lleva a
   * esa sección, las cifras se llaman «El programa en cifras» y la sección de resultados solo sale si hay `medicion`.
   */
  enfoque?: "programa";
  /** La frase «quién es» sale de una fuente que no es el sitio del cliente: no va como su dirección en los datos estructurados. */
  sinSitioOficial?: boolean;
  /** Rótulos propios de las secciones, cuando el caso no sigue los de la plantilla (Colsubsidio). */
  rotulos?: Partial<Record<"situacion" | "acciones" | "servicios", Record<Lang, string>>>;
  /** Cierre propio del caso. Sin él va el cierre común. */
  cierre?: Record<Lang, Pagina["cierre"]>;
  es: TextoCaso;
  en: TextoCaso;
}

const T = {
  es: {
    caso: "Caso", resultados: "Resultados", verResultados: "Ver los resultados", verPrograma: "Ver el programa", programa: "El programa",
    objetivos: "Objetivos de aprendizaje", diseno: "Diseño instruccional", enCifras: "El programa en cifras", situacion: "La situación", acciones: "Lo que hicimos",
    servicios: "Servicios de merahki.ai", servicio: "El servicio", verServicio: "Ver el servicio", preguntas: "Preguntas",
    preguntasTitulo: "Estas son las preguntas que más nos hacen sobre este caso",
    cierre: {
      kicker: "Primer paso",
      titulo: "El primer paso es una reunión de 30 minutos sobre el programa que quieres lograr",
      texto: "Cuéntanos a quién quieres formar o acompañar y qué resultado quieres mover. Te respondemos con el alcance y el cronograma.",
      confianza: [
        { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar el proyecto." },
        { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
        { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
      ],
    },
    servicioTexto: (n: string) => `Así trabajamos el servicio de ${n} con cada organización: alcance, entregables y cronograma.`,
  },
  en: {
    caso: "Case", resultados: "Results", verResultados: "See the results", verPrograma: "See the program", programa: "The program",
    objetivos: "Learning objectives", diseno: "Instructional design", enCifras: "The program in numbers", situacion: "The situation", acciones: "What we did",
    servicios: "merahki.ai services", servicio: "The service", verServicio: "See the service", preguntas: "Questions",
    preguntasTitulo: "These are the questions we hear most about this case",
    cierre: {
      kicker: "First step",
      titulo: "The first step is a 30-minute meeting about the program you want to deliver",
      texto: "Tell us who you want to train or support and what result you want to move. We reply with the scope and the schedule.",
      confianza: [
        { title: "30-minute meeting", desc: "You talk directly with the person who will design the project." },
        { title: "Proposal in days", desc: "With scope, deliverables and schedule." },
        { title: "No list price", desc: "The fee depends on the scope and comes in the proposal." },
      ],
    },
    servicioTexto: (n: string) => `This is how we deliver ${n} for each organization: scope, deliverables and schedule.`,
  },
};

export const rutaCaso = (slug: string, lang: Lang) => (lang === "es" ? `/es/case-studies/${slug}` : `/case-studies/${slug}`);

export function armarCaso(c: CasoSpec, lang: Lang): Pagina {
  const x = c[lang];
  const t = T[lang];
  const otro: Lang = lang === "es" ? "en" : "es";
  const sp = SERVICIOS[c.servicioPrincipal][lang];
  const bloques: Bloque[] = [
    { t: "problema", id: "situacion", kicker: c.rotulos?.situacion?.[lang] ?? t.situacion, titulo: x.situacion.titulo, texto: x.situacion.texto, items: x.situacion.obstaculos },
    ...(x.programa ? [
      { t: "funciones" as const, id: "programa", kicker: t.programa, titulo: x.programa.titulo, texto: x.programa.texto, items: [{ titulo: t.objetivos, texto: "", puntos: x.programa.objetivos }] },
      { t: "pasos" as const, titulo: x.programa.ruta.titulo, items: x.programa.ruta.items },
      { t: "funciones" as const, titulo: t.diseno, items: x.programa.diseno },
    ] : []),
    { t: "pasos", id: "acciones", kicker: c.rotulos?.acciones?.[lang] ?? t.acciones, titulo: x.acciones.titulo, items: x.acciones.items },
    {
      t: "funciones",
      id: "servicios",
      kicker: c.rotulos?.servicios?.[lang] ?? t.servicios,
      titulo: x.servicios.titulo,
      columnas: x.servicios.items.length % 3 === 0 ? 3 : 2,
      items: x.servicios.items.map((s) => ({ etiqueta: s.etiqueta ?? SERVICIOS[s.servicio][lang].nombre, titulo: s.titulo, texto: s.texto })),
    },
    { t: "cifras", id: "resultados", kicker: c.enfoque === "programa" ? t.enCifras : t.resultados, titulo: x.resultados.titulo, items: x.resultados.items },
  ];
  if (sp.href) bloques.push({ t: "enlace", kicker: t.servicio, titulo: sp.nombre, texto: t.servicioTexto(sp.nombre), boton: { texto: t.verServicio, href: sp.href } });
  bloques.push({ t: "preguntas", kicker: t.preguntas, titulo: t.preguntasTitulo, items: x.preguntas });
  return {
    clave: `caso-${c.slug}`,
    lang,
    path: rutaCaso(c.slug, lang),
    altPath: rutaCaso(c.slug, otro),
    seo: x.seo,
    hero: {
      kicker: `${t.caso} · ${c.cliente}`,
      titulo: x.titulo,
      subtitulo: x.subtitulo,
      puntos: x.puntos,
      transicion: c.enfoque === "programa" ? { texto: t.verPrograma, href: "#programa" } : { texto: t.verResultados, href: "#resultados" },
      fondo: c.fondo ? { src: c.fondo.src, srcMovil: c.fondo.srcMovil, alt: c.fondo.alt[lang] } : undefined,
      informe: x.informe ? { kicker: t.resultados, ...x.informe } : undefined,
    },
    bloques,
    cierre: c.cierre?.[lang] ?? t.cierre,
  };
}
