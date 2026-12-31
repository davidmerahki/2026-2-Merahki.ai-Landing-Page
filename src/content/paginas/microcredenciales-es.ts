import type { Medio, Pagina } from "./types";

// Microcredenciales para universidades (6-dic-2026, versión 2 con el marco de copy: StoryBrand para la página y lenguaje
// claro para cada frase). Vive en /es/microcredenciales. Los hechos salen de la versión anterior (copia en
// ~/.claude/work/mapa-sitio/antes-marco/). Homologación: guía del blog (Decreto 1330 de 2019), ahora en la tarjeta y en
// las preguntas. David pidió el 6-dic quitar los casos y hablar de taxonomías locales e internacionales (marcos de cualificaciones, catálogos de ocupaciones, ESCO, O*NET) en vez de solo CUOC y MNC. POK Skills Graphs pasó a la fila
// de la credencial. El contenido lo entrega la universidad (regla 25).
// 28-dic-2026: pasa a /es/microcredenciales y queda como página central del tema. Suma la definición en una fila,
// el índice de guías del blog, un título corto y los datos de servicio y de término definido.
// Marco: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)».
const V = "/home-universidades/video/fases";
const a = (href: string, texto: string) => `<a class="underline underline-offset-2" href="${href}">${texto}</a>`;
const fase = (n: number, alt: string, pie: string): Medio => ({ tipo: "video", src: `${V}/fase-${n}-720.mp4`, poster: `${V}/fase-${n}-poster.webp`, alt, pie });

export const pagina: Pagina = {
  clave: "microcredenciales",
  lang: "es",
  path: "/es/microcredenciales",
  altPath: "/micro-credentials",
  seo: {
    title: "Microcredenciales para universidades | merahki.ai",
    description: "merahki.ai diseña microcredenciales por competencias, las produce con tu experto y POK las emite verificables, en rutas apilables con la marca de tu universidad.",
  },
  servicio: { nombre: "Microcredenciales para universidades", tipo: "Diseño y producción de microcredenciales", audiencia: "Universidades e instituciones de educación superior", fueraDelEcosistema: true },
  termino: { nombre: "Microcredencial", definicion: "Una microcredencial es el registro verificable de un aprendizaje corto y evaluado. Certifica una competencia concreta, que la persona demostró con una evidencia y que se calificó con una rúbrica." },
  hero: {
    kicker: "Microcredenciales",
    titulo: "Las microcredenciales de merahki.ai son rutas apilables para universidades que quieren certificar competencias con su propia marca",
    subtitulo: "Diseñamos cada microcredencial en función de taxonomías locales, como marcos nacionales de cualificaciones y catálogos de ocupaciones, e internacionales, como ESCO y O*NET. La producimos con el material de tu experto.",
    puntos: ["Diseño con taxonomías locales e internacionales", "Rutas apilables con tu marca", "Credenciales digitales con {pok}", "Homologación si tu universidad lo decide"],
    medio: fase(2, "Syllabus de un programa con la competencia, los resultados de aprendizaje de saber, hacer y ser y una rúbrica por módulo", "Entregable de la fase 2. Datos de ejemplo."),
    transicion: { texto: "Ver credenciales con POK", href: "/es/certification" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Un certificado de asistencia no le dice al sector productivo qué competencia demostró cada persona",
      texto: "Las empresas que contratan a tu universidad quieren saber qué sabe hacer cada persona al terminar.",
      items: [
        { titulo: "El certificado solo dice que asistió", texto: "Es un PDF que se puede editar. No dice qué competencia demostró la persona ni con qué evidencia, y nadie lo verifica." },
        { titulo: "Cada curso se diseña suelto", texto: "No suma hacia una ruta con niveles. La homologación en créditos se discute cuando el curso ya está hecho." },
        { titulo: "El equipo académico es pequeño", texto: "Diseñar, producir y certificar recae en pocas personas. Alinear cada programa con marcos de cualificaciones y catálogos de ocupaciones las recarga más." },
      ],
    },
    {
      t: "fila",
      id: "que-es",
      kicker: "Definición",
      titulo: "Una microcredencial es el registro verificable de un aprendizaje corto y evaluado",
      texto: `Certifica una competencia concreta, que la persona demostró con una evidencia y que se calificó con una rúbrica. Puede valer sola o sumarse a un diplomado o a un título. ${a("/es/blog/microcredenciales-que-son-como-disenarlas", "Qué es una microcredencial y cómo se diseña")}.`,
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Con merahki.ai cada microcredencial certifica una competencia que cualquier empleador verifica",
      cabecera: ["Hoy", "Con merahki.ai"],
      filas: [
        ["El curso corto termina con un certificado de asistencia", "Cada microcredencial certifica una competencia, con su evidencia y su rúbrica"],
        ["Cada curso se diseña suelto", "Los módulos se apilan en una ruta con niveles, y cada nivel tiene su credencial"],
        ["Una empresa cliente pide microcredenciales para sus cargos", "Las diseñamos sobre las competencias de esos cargos y las instalamos en su LMS"],
        ["Alinear con marcos de cualificaciones y catálogos de ocupaciones recarga al equipo académico", "El diseño sale alineado, y la matriz de competencias sirve de insumo para el registro calificado"],
        ["El certificado en PDF se edita y nadie lo verifica", "POK emite la credencial en Open Badges 3.0 y cualquier empleador la verifica en segundos"],
        ["La homologación se discute con el curso ya hecho", "Si tu universidad decide homologar, la equivalencia se diseña antes de producir"],
      ],
    },
    {
      t: "cifras",
      kicker: "Experiencia",
      titulo: "Más de 1.100 organizaciones emiten sus credenciales con POK",
      items: [
        { valor: "+1.100", etiqueta: "organizaciones emiten sus credenciales con POK", fuente: "POK" },
        { valor: "+20.000", etiqueta: "horas de formación virtualizadas desde 2018", fuente: "merahki.ai" },
        { valor: "40", etiqueta: "organizaciones en 7 países han trabajado con merahki.ai y POK", fuente: "merahki.ai y POK" },
        { valor: "1.000", etiqueta: "participantes con seguimiento personalizado en el curso de Obesidad 2026", fuente: "Curso de obesidad de Novo Nordisk, 2026", href: "/es/case-studies/novo-nordisk-obesidad-y-hemofilia" },
      ],
    },
    {
      t: "pasos",
      kicker: "Cómo empezamos",
      titulo: "Tu primera microcredencial se diseña, se produce y se emite en cuatro pasos",
      items: [
        { titulo: "Reunión de 30 minutos", texto: "Nos cuentas qué competencia quieres certificar y para quién." },
        { titulo: "Propuesta por escrito", texto: "Recibes el alcance, los entregables y el cronograma." },
        { titulo: "Diseño y producción", texto: "Tu experto entrega el material y aprueba cada entregable. Nosotros diseñamos con las taxonomías que apliquen y producimos cada pieza." },
        { titulo: "Cohorte y credencial", texto: "Cada persona que cumple recibe su credencial verificable, emitida con POK." },
      ],
    },
    {
      t: "funciones",
      kicker: "Lo que hacemos",
      titulo: "merahki.ai diseña y produce, POK emite y tu universidad decide qué ofrece",
      items: [
        { etiqueta: "Diseño", titulo: "Diseño con taxonomías locales e internacionales", texto: "Partimos de taxonomías locales, como marcos de cualificaciones y catálogos de ocupaciones, e internacionales, como ESCO y O*NET. Con tu experto definimos la competencia, los resultados de aprendizaje, la evidencia y la rúbrica." },
        { etiqueta: "Rutas", titulo: "Rutas apilables con tu marca", texto: "Ordenamos los módulos en niveles que se suman. Cada nivel tiene su credencial y la ruta completa tiene la suya, con la identidad gráfica de tu universidad." },
        { etiqueta: "Producción", titulo: "Producción en el LMS que se necesite", texto: "Producimos video, animación y actividades interactivas con el material de tu experto. La microcredencial queda en tu LMS, en el de tu cliente o en el LMS merahki.ai." },
        { etiqueta: "Credencial", titulo: "Emisión con POK en Open Badges 3.0", texto: "POK emite cada credencial cuando la persona cumple. Lleva el emisor, los criterios, la evidencia y la fecha, y la persona la comparte en LinkedIn." },
        { etiqueta: "Homologación", titulo: "Créditos cuando tu universidad lo decide", texto: `Si la ruta debe sumar en un programa formal, diseñamos la equivalencia desde el inicio. La decisión académica es de tu universidad. ${a("/es/blog/homologacion-de-microcredenciales-creditos-academicos", "Guía de homologación")}.` },
      ],
    },
    {
      t: "fila",
      kicker: "Credencial con POK",
      titulo: "La credencial dice qué competencia certifica, con qué evidencia y quién la emite",
      texto: `Tu universidad es la emisora y POK la emite con estándares abiertos (Open Badges 3.0 y W3C Verifiable Credentials). Cualquier empleador la verifica en segundos, sin escribirle a la universidad. ${a("/es/certification", "Ver credenciales con POK")}.`,
      puntos: [
        "POK la emite sola cuando la persona cumple, y nadie la tramita a mano.",
        "Hay una versión gratuita que no usa blockchain.",
        "<strong>POK Skills Graphs</strong> muestra qué competencias certifica cada programa de tu universidad y cuáles faltan.",
      ],
      medio: fase(5, "Credencial verificable emitida con POK y compartida en LinkedIn", "Entregable de la fase 5. Datos de ejemplo."),
      invertir: true,
    },
    {
      t: "fila",
      kicker: "Cómo lo hacemos",
      titulo: "El merahki model parte de lo que la persona debe hacer en su trabajo",
      texto: `Es nuestra adaptación del nuevo Modelo Kirkpatrick, en siete fases. La credencial certifica el aprendizaje, que es el nivel 2. Si tu cliente lo pacta, medimos también lo que la persona aplica en su trabajo y el resultado de la empresa. ${a("/es/merahki-model", "Ver las siete fases del merahki model")}.`,
      puntos: [
        `<strong>Con IA:</strong> ${a("/es/merahki-learn", "merahki learn")} propone la alineación con las taxonomías, los resultados de aprendizaje y las rúbricas.`,
        "<strong>Con revisión humana:</strong> un diseñador de merahki.ai y tu experto revisan y aprueban cada entregable antes de seguir.",
      ],
      medio: fase(1, "Plan de la ruta de un programa, con el resultado esperado y el cronograma", "Entregable de la fase 1. Datos de ejemplo."),
    },
    {
      t: "funciones",
      id: "guias",
      kicker: "Guías",
      titulo: "Siete guías explican cómo se diseñan, se homologan y se regulan las microcredenciales",
      columnas: 3,
      items: [
        { titulo: "Qué es una microcredencial", texto: `Las definiciones de UNESCO y la Unión Europea y quién puede emitirlas. ${a("/es/blog/microcredenciales-que-son-como-disenarlas", "Leer la guía")}.` },
        { titulo: "Cómo diseñar una microcredencial", texto: `Las cinco decisiones del diseño y un ejemplo resuelto. ${a("/es/blog/como-disenar-una-microcredencial", "Ver la plantilla")}.` },
        { titulo: "Microcredencial, diplomado o certificado", texto: `Qué acredita cada uno y cuándo conviene usarlo. ${a("/es/blog/diferencia-microcredencial-diplomado-certificado", "Ver las diferencias")}.` },
        { titulo: "Homologación en créditos académicos", texto: `Cómo se reconoce una microcredencial dentro de un programa formal. ${a("/es/blog/homologacion-de-microcredenciales-creditos-academicos", "Leer la guía de homologación")}.` },
        { titulo: "Colombia y América Latina", texto: `Qué normas existen y qué cifras dan los estudios de la OEI y UNESCO IESALC. ${a("/es/blog/microcredenciales-en-colombia-y-america-latina", "Ver la regulación y las cifras")}.` },
        { titulo: "Dividir un diplomado en microcredenciales", texto: `Qué módulos se certifican por separado. ${a("/es/blog/tres-preguntas-para-dividir-un-diplomado-en-microcredenciales", "Leer las tres preguntas")}.` },
        { titulo: "Informe de Coursera 2026", texto: `Lo que valoran estudiantes y empleadores. ${a("/es/blog/informe-microcredenciales-coursera-2026", "Leer el resumen")}.` },
      ],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen las universidades sobre microcredenciales",
      items: [
        { q: "¿Qué es una microcredencial?", a: "Es el registro verificable de un aprendizaje corto y evaluado. Certifica una competencia concreta, demostrada con evidencia y calificada con una rúbrica." },
        { q: "¿En qué se diferencia de un diplomado o de un certificado de asistencia?", a: "Acredita una competencia evaluada, y cualquiera la puede verificar en línea. Un certificado de asistencia solo dice que la persona estuvo." },
        { q: "¿Con qué taxonomías se alinea el diseño?", a: "Con taxonomías locales e internacionales. Las locales son los marcos nacionales de cualificaciones y los catálogos de ocupaciones de cada país. Las internacionales son ESCO, de la Unión Europea, y O*NET, de Estados Unidos. La matriz de competencias queda como insumo para el registro calificado y la acreditación." },
        { q: "¿Las microcredenciales se pueden homologar en créditos académicos?", a: "Sí, si tu universidad lo decide. No encontramos una norma nacional específica: cada universidad aplica sus reglas y la definición de crédito del Decreto 1330 de 2019. Los resultados de aprendizaje deben cubrir los del curso que reemplaza, y la instancia académica aprueba la equivalencia." },
        { q: "¿Quién emite la credencial?", a: "Tu universidad, con su marca. POK (Skills Intelligence & Credential Infrastructure) es nuestra empresa aliada: emite la credencial y permite verificarla." },
        { q: "¿Tenemos que usar blockchain?", a: "No. Hay una versión gratuita que no usa blockchain." },
        { q: "¿Funciona con el LMS de nuestro cliente corporativo?", a: "Sí. La microcredencial se instala en el LMS que use la empresa, en SCORM o xAPI, o en el LMS merahki.ai." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "Tu primera microcredencial puede estar lista para su primera cohorte en unas ocho semanas",
    texto: "Nos cuentas qué competencia quieres certificar y para quién, y te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar tu programa." },
      { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
