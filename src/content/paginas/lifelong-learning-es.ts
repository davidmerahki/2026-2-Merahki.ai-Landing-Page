import type { Medio, Pagina } from "./types";

// Lifelong Learning: educación continua B2B para universidades (6-dic-2026, versión 2 con el marco de copy: StoryBrand
// para la página y lenguaje claro para cada frase). El comprador es quien dirige la educación continua. Los hechos salen de
// la versión anterior (copia en ~/.claude/work/mapa-sitio/antes-marco/). Casos: los públicos del home, con el objeto de
// cada orden de compra según la relación de experiencia de Meraki Media (15-oct-2026). El contenido lo entrega la
// universidad (regla 25). Marco: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)».
const V = "/home-universidades/video/fases";
const a = (href: string, texto: string) => `<a class="underline underline-offset-2" href="${href}">${texto}</a>`;
const fase = (n: number, alt: string, pie: string): Medio => ({ tipo: "video", src: `${V}/fase-${n}-720.mp4`, poster: `${V}/fase-${n}-poster.webp`, alt, pie });

export const pagina: Pagina = {
  clave: "lifelong-learning",
  lang: "es",
  path: "/es/lifelong-learning",
  altPath: "/lifelong-learning",
  seo: {
    title: "Educación continua B2B para universidades: propuesta en días y programas a la medida | merahki.ai",
    description: "merahki.ai diseña, produce y opera los programas que tu educación continua vende a empresas y entidades públicas, con informe semanal y credenciales POK.",
  },
  hero: {
    kicker: "Educación continua B2B",
    titulo: "Lifelong Learning de merahki.ai es diseño, producción y operación de programas para la educación continua que quiere vender a empresas",
    subtitulo: "Respondes a la empresa o a la convocatoria con una propuesta lista para radicar en días. Nuestro equipo se suma al tuyo y tu unidad no tiene que crecer.",
    puntos: ["Propuesta lista para radicar en días", "Programas a la medida de tu cliente", "Informe semanal para tu cliente", "Credenciales verificables con POK"],
    medio: fase(1, "Plan de la ruta de un programa, con el resultado esperado y el cronograma", "Entregable de la fase 1. Datos de ejemplo."),
    transicion: { texto: "Ver casos", href: "/es/case-studies" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Los proyectos de educación continua se frenan por plazos cortos y equipos pequeños",
      texto: "Tu universidad tiene los expertos, la marca y los clientes. Lo difícil pasa entre la solicitud de la empresa y la primera cohorte.",
      items: [
        { titulo: "La propuesta se pide en pocos días", texto: "El pliego o la empresa da poco plazo, y cada componente se cotiza con un proveedor distinto." },
        { titulo: "Tu equipo es de dos o tres personas", texto: "Ya está ocupado, y cada proyecto nuevo le suma diseño, producción y operación." },
        { titulo: "La empresa pide cuentas cada semana", texto: "Quiere un programa hecho para su gente y saber quién avanza. El certificado en PDF no dice qué aprendió cada persona." },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Con merahki.ai tu unidad responde en días y le muestra al cliente quién avanza",
      cabecera: ["Hoy", "Con merahki.ai"],
      filas: [
        ["Tienes pocos días para presentar la propuesta", "Armamos contigo la propuesta técnica y económica, lista para radicar en días"],
        ["Cada componente se cotiza con un proveedor distinto", "Una sola propuesta cubre diseño, producción, plataforma, operación y credenciales"],
        ["Tu equipo hace todo con dos o tres personas", "Nuestro equipo se suma al tuyo durante todo el proyecto"],
        ["La empresa pide un programa hecho para ella", "El diseño parte de lo que la empresa necesita que su gente haga en el trabajo"],
        ["Tu cliente pregunta cada semana quién avanza", "Cada semana le envías un informe por persona, cohorte y programa"],
        ["El certificado en PDF no dice qué aprendió la persona", "POK emite una credencial verificable que dice qué competencias certifica"],
      ],
      nota: `Cómo una unidad de educación continua organiza rutas, microcredenciales y servicios para empresas: ${a("/es/blog/lifelong-learning-universidades-educacion-continua", "guía de Lifelong Learning en universidades")}.`,
    },
    {
      t: "cifras",
      kicker: "Por qué merahki.ai",
      titulo: "Quien contrata formación nos pide lo mismo: saber cada semana quién avanza",
      items: [
        { valor: "13 de 20", etiqueta: "empresas que nos pidieron propuesta quieren saber quién avanza", fuente: "Solicitudes de propuesta recibidas por merahki.ai" },
        { valor: "11 de 15", etiqueta: "entidades públicas que nos pidieron propuesta piden lo mismo", fuente: "Solicitudes de propuesta recibidas por merahki.ai" },
        { valor: "+20.000", etiqueta: "horas de formación virtualizadas desde 2018", fuente: "merahki.ai" },
        { valor: "38", etiqueta: "organizaciones en 8 países han trabajado con merahki.ai y POK", fuente: "merahki.ai y POK" },
      ],
    },
    {
      t: "casos",
      kicker: "Casos",
      titulo: "Farmacéuticas, entidades públicas y organismos de cooperación forman a sus públicos con cursos de merahki.ai",
      items: [
        { cliente: "Novo Nordisk", contexto: "Salud · 2023-2026", texto: "Curso de obesidad de 48 conferencias que certificó a 1.627 médicos en cinco cohortes.", href: "/es/case-studies/novo-nordisk-obesidad-y-hemofilia", enlace: "Ver el caso completo" },
        { cliente: "Merck", contexto: "Salud · 2026", texto: "Curso Hipotiroidismo 360° de 24 videos en 8 módulos. 749 médicos de Colombia, Perú y Ecuador se inscribieron en tres semanas.", href: "/es/case-studies/merck-hipotiroidismo-360", enlace: "Ver el caso completo" },
        { cliente: "Colombia Productiva", contexto: "Gobierno · 2024", texto: "Curso de sostenibilidad para empresas que sumó 27 ediciones y +1.200 inscritos en 2024.", href: "/es/case-studies/colombia-productiva-sostenibilidad", enlace: "Ver el caso completo" },
        { cliente: "UNDP", contexto: "Cooperación internacional · 2025", texto: "Nueve videos y los banners del curso de inteligencia artificial para legisladores, listos antes de la primera clase.", href: "/es/case-studies/undp-ia-y-procesos-legislativos", enlace: "Ver el caso completo" },
      ],
    },
    {
      t: "pasos",
      kicker: "Cómo empezamos",
      titulo: "Del pliego a la primera cohorte hay cuatro pasos",
      items: [
        { titulo: "Reunión de 30 minutos", texto: "Nos cuentas qué empresa, convocatoria o pliego quieres atender." },
        { titulo: "Propuesta lista para radicar", texto: "La armamos contigo en días, con tu marca, el alcance, el cronograma y el nivel de servicio." },
        { titulo: "Diseño y producción", texto: "Tu experto entrega el material y aprueba cada entregable. Nosotros diseñamos, producimos y montamos el programa." },
        { titulo: "Cohorte con informe semanal", texto: "Tu cliente sabe cada semana quién avanza, y POK emite la credencial si el proyecto la incluye." },
      ],
    },
    {
      t: "funciones",
      kicker: "Lo que hacemos",
      titulo: "merahki.ai cubre cinco frentes del proyecto, de la propuesta a la credencial",
      texto: "Tu equipo se queda con la relación con el cliente y con el contenido. Nosotros nos sumamos en lo demás, con un solo responsable.",
      items: [
        { etiqueta: "Propuesta", titulo: "Propuesta lista para radicar en días", texto: "Leemos el pliego o la solicitud y armamos contigo el alcance, los entregables, el cronograma y el nivel de servicio. Va con la marca de tu universidad." },
        { etiqueta: "Diseño", titulo: "Programas a la medida de tu cliente", texto: "Tu experto y nuestro diseñador instruccional parten de lo que la empresa necesita que su gente haga distinto. El diseño se alinea con la CUOC y el MNC." },
        { etiqueta: "Producción", titulo: "Producción y montaje en el LMS", texto: "Producimos video, animación y actividades interactivas con el material de tu experto. El programa queda en tu LMS o en el LMS merahki.ai, con tu identidad gráfica." },
        { etiqueta: "Operación", titulo: "Operación con informe semanal", texto: "Hacemos las inscripciones y la mesa de ayuda con tiempos pactados, y cada semana te entregamos el informe listo para tu cliente." },
        { etiqueta: "Credencial", titulo: "Credenciales verificables con POK", texto: `Si el proyecto la necesita, POK la emite cuando la persona cumple y cualquier empleador la verifica en segundos. Hay una versión gratuita sin blockchain. ${a("/es/certification", "Ver credenciales con POK")}.` },
      ],
    },
    {
      t: "fila",
      kicker: "Informe semanal",
      titulo: "Tu cliente ve cada semana quién participa, quién avanza y quién se atrasa",
      texto: "El informe sale por persona, cohorte y programa. Quien se atrasa recibe un recordatorio, y tu unidad llega a la renovación con los datos de cada cohorte.",
      puntos: [
        "La mesa de ayuda responde con tiempos pactados.",
        "Un agente de IA atiende las preguntas frecuentes y pasa lo demás a una persona.",
      ],
      medio: fase(4, "Informe semanal de una cohorte con participantes activos y en riesgo", "Entregable de la fase 4. Datos de ejemplo."),
    },
    {
      t: "fila",
      kicker: "Cómo lo hacemos",
      titulo: "El merahki model planea cada programa desde el resultado que espera tu cliente",
      texto: `Es nuestra adaptación del nuevo Modelo Kirkpatrick, en siete fases. Las tres primeras se hacen una vez por programa y las otras cuatro se repiten con cada cohorte. ${a("/es/merahki-model", "Ver las siete fases del merahki model")}.`,
      puntos: [
        "<strong>Una vez por programa:</strong> el plan de la ruta, el diseño por competencias y el montaje en el LMS.",
        "<strong>Con cada cohorte:</strong> operación con informe semanal, credencial con POK, mapa de competencias y, si se pacta, informe de resultados.",
        `<strong>Con IA y revisión humana:</strong> ${a("/es/merahki-learn", "merahki learn")} prepara cada entregable, un diseñador lo revisa y tu experto lo aprueba.`,
      ],
      medio: fase(2, "Syllabus de un programa con la competencia, los resultados de aprendizaje de saber, hacer y ser y una rúbrica por módulo", "Entregable de la fase 2. Datos de ejemplo."),
      invertir: true,
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen las unidades de educación continua",
      items: [
        { q: "¿Podemos presentar la propuesta con la marca de nuestra universidad?", a: "Sí. La propuesta y el programa van con la marca de tu universidad, y merahki.ai aparece como tecnología de respaldo." },
        { q: "¿La propuesta cumple los requisitos técnicos del pliego?", a: "Sí. Incluye y costea lo que pida el pliego, como accesibilidad, usuarios simultáneos, informes periódicos o tiempo de disponibilidad." },
        { q: "¿Quién pone el contenido?", a: "Tu universidad. El experto entrega el material y aprueba cada entregable. merahki.ai hace el diseño instruccional, adapta el material y lo produce. Los contenidos, el diseño y la marca son de tu universidad." },
        { q: "¿Trabajan sobre el LMS que ya tenemos?", a: "Sí. El programa se instala en Moodle o en cualquier otro LMS que usen tu universidad o tu cliente, en SCORM o xAPI. Si no tienen uno, va en el LMS merahki.ai." },
        { q: "¿Cuánto tarda la primera cohorte?", a: "Unas ocho semanas para que un programa quede diseñado, producido y listo. El cronograma exacto va en la propuesta, según el alcance." },
        { q: "¿merahki.ai es proveedor nacional?", a: "Sí. Es una empresa colombiana: factura en Colombia y entrega los documentos que pide la contratación pública." },
        { q: "¿Cuánto cuesta?", a: "Depende del alcance. Después de la primera reunión te enviamos una propuesta con el valor, el cronograma y la forma de pago." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "Tu próximo programa B2B puede estar listo para su primera cohorte en unas ocho semanas",
    texto: "Nos cuentas qué empresa, convocatoria o pliego quieres atender, y te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar tu programa." },
      { title: "Propuesta en días", desc: "Con alcance, entregables, cronograma y nivel de servicio." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
