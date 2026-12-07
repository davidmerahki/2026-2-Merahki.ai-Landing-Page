import type { Pagina } from "./types";

// Formación del equipo (6-dic-2026, versión 2 con el marco de copy: StoryBrand para la página y lenguaje claro para cada frase).
// Upskilling, reskilling, onboarding y certificación por competencias del equipo propio de una empresa o una entidad pública.
// Reemplaza la página «Training & Certification». Fuente de los hechos: la versión anterior de esta página (home de empresas y
// página del merahki model). Las siete fases del merahki model salen de aquí: el plan son cuatro pasos y el enlace lleva al modelo.
// Marco: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)». Gemela en inglés: team-training-en.ts.
const V = "/home-universidades/video/fases-emp";
const enlace = (href: string, texto: string) => `<a class="underline underline-offset-2" href="${href}">${texto}</a>`;
const SOLICITUDES = "Solicitudes de propuesta recibidas por merahki.ai";

export const pagina: Pagina = {
  clave: "formacion-equipo",
  lang: "es",
  path: "/es/training-certification",
  altPath: "/training-certification",
  seo: {
    title: "Formación del equipo: upskilling, reskilling y onboarding por cargo | merahki.ai",
    description: "merahki.ai diseña, produce, opera y certifica la formación de tu equipo a partir de las competencias de cada cargo, con un informe cada semana de quién avanza, quién se atrasa y quién terminó.",
  },
  hero: {
    kicker: "Formación del equipo",
    titulo: "Formación del equipo de merahki.ai es upskilling, reskilling y onboarding para empresas y entidades que quieren cerrar brechas de habilidades",
    subtitulo: "Tu empresa o entidad entrega el contenido y merahki.ai diseña la ruta de cada cargo. La producimos, la operamos con un informe semanal y certificamos lo aprendido con POK.",
    puntos: ["Rutas por cargo", "Informe semanal por persona", "En tu LMS o en el LMS merahki.ai", "Credenciales verificables con POK"],
    medio: { tipo: "video", src: `${V}/fase-2-720.mp4`, poster: `${V}/fase-2-poster.webp`, alt: "Syllabus de un programa para un cargo: la competencia se abre en resultados de aprendizaje de saber, hacer y ser, y cada módulo trae sus actividades y su rúbrica", pie: "Datos de ejemplo." },
    transicion: { texto: "Ver experiencias con demo", href: "/es/tipos-de-contenido-interactivo" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Cada persona aprende según quién le enseñe, y nadie sabe quién se atrasa",
      items: [
        { titulo: "Cada persona nueva aprende algo distinto", texto: "Según quién la reciba, aprende unos procesos u otros, y su jefe no sabe en qué paso va." },
        { titulo: "El saber está en tus expertos", texto: "Lo que hace funcionar tu operación lo saben pocas personas y no está en ningún curso." },
        { titulo: "El LMS solo dice «completado»", texto: "La gente se inscribe y no termina, y te enteras de quién se atrasó cuando el curso ya cerró." },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Con merahki.ai cada cargo tiene su ruta y cada semana sabes quién avanza",
      cabecera: ["Hoy", "Con merahki.ai"],
      filas: [
        ["Cada persona nueva aprende según quién la reciba", "Todos los que entran al mismo cargo siguen la misma ruta, con tus procesos"],
        ["El saber está en la cabeza de tus expertos", "Tus expertos entregan el material y lo volvemos cursos, prácticas y evaluaciones"],
        ["Sabes quién se atrasó cuando el curso ya cerró", "Cada semana llega el informe por persona, equipo y programa, y quien se atrasa recibe un recordatorio"],
        ["La formación tiene que entrar en tu SAP o en tu LMS", "El programa se instala en tu LMS o en el LMS merahki.ai, conectado a tu sistema de gestión humana (por proyecto)"],
        ["El certificado no prueba lo que la persona sabe hacer", "POK emite una credencial verificable que dice qué competencias certifica"],
      ],
    },
    {
      t: "cifras",
      kicker: "Por qué merahki.ai",
      titulo: "Quien forma a su equipo nos pide lo mismo: saber quién avanza",
      items: [
        { valor: "13 de 20", etiqueta: "empresas que nos pidieron propuesta quieren saber quién avanza", fuente: SOLICITUDES },
        { valor: "11 de 15", etiqueta: "entidades públicas que nos pidieron propuesta piden lo mismo", fuente: SOLICITUDES },
        { valor: "+20.000", etiqueta: "horas de formación producidas desde 2018", fuente: "Proyectos de merahki.ai, 2018 a 2026" },
        { valor: "+1.100", etiqueta: "organizaciones emiten credenciales con POK", fuente: "POK", href: "https://pok.tech" },
      ],
    },
    {
      t: "casos",
      kicker: "Casos",
      titulo: "Operación Sonrisa y Vásquez Kennedy forman a su gente con merahki.ai",
      texto: "La tercera tarjeta es un proyecto que una empresa nos pidió cotizar, y no publicamos su nombre.",
      items: [
        { cliente: "Operación Sonrisa", contexto: "Formación con gamificación · 2025 y 2026", texto: "Una formación virtual con gamificación, con el seguimiento de cada participante y un informe de avance que la fundación recibe cada semana." },
        { cliente: "Vásquez Kennedy", contexto: "Siete cursos profesionales · 2024 y 2025", texto: "Virtualizamos siete cursos profesionales con el material y el conocimiento de su equipo." },
        { cliente: "Empresa de telecomunicaciones", contexto: "Lo que nos piden · Universidad corporativa", texto: "Homologar lo que aprenden sus empleados y los aliados de su canal, con competencias por cargo, credenciales verificables e integración con SAP." },
      ],
    },
    {
      t: "pasos",
      kicker: "Cómo empezamos",
      titulo: "Tu programa puede quedar listo para su primera cohorte en unas ocho semanas",
      items: [
        { titulo: "Reunión de 30 minutos", texto: "Nos cuentas a quién quieres formar y qué resultado quieres mover." },
        { titulo: "Propuesta por escrito", texto: "Recibes el alcance, los entregables y el cronograma." },
        { titulo: "Diseño y producción con tus expertos", texto: "Tus expertos entregan el material y lo aprueban. Nosotros diseñamos la ruta de cada cargo y la producimos." },
        { titulo: "Primera cohorte con informe semanal", texto: "Cada semana sabes quién avanza, quién se atrasa y quién terminó." },
      ],
    },
    {
      t: "funciones",
      id: "que-incluye",
      kicker: "Qué incluye",
      titulo: "La formación del equipo cubre la ruta por cargo, el seguimiento y la credencial",
      texto: `Diseñamos cada programa con el ${enlace("/es/merahki-model", "merahki model")}. Lo marcado «por proyecto» se define contigo y queda escrito en la propuesta.`,
      items: [
        { etiqueta: "Upskilling y reskilling", titulo: "Rutas por cargo según la brecha", texto: "Partimos de las competencias de cada cargo y de lo que cada persona ya sabe. La ruta cubre lo que le falta, con tus procesos y tus casos." },
        { etiqueta: "Onboarding", titulo: "La misma ruta para todos en el cargo", texto: "Todos los que entran al mismo cargo siguen la misma ruta. El jefe y gestión humana ven cada semana en qué paso va cada persona." },
        { etiqueta: "Diseño y producción", titulo: "Cursos con el saber de tus expertos", texto: `Tus expertos entregan el material y lo aprueban. Con ${enlace("/es/merahki-learn", "merahki learn")}, que usa IA con revisión humana, lo volvemos video, escenarios ramificados y prácticas con rúbrica. ${enlace("/es/tipos-de-contenido-interactivo", "Ver el catálogo de experiencias")}.` },
        { etiqueta: "Seguimiento", titulo: "Informe semanal por persona, equipo y programa", texto: "Ves quién avanza, quién se atrasa y quién terminó. Quien se atrasa recibe un recordatorio por correo, y tu equipo no tiene que perseguir a nadie.", puntos: ["WhatsApp por la API oficial de Meta (por proyecto)"] },
        { etiqueta: "Certificación", titulo: "Credenciales verificables con POK", texto: `Cada persona recibe su credencial cuando su evidencia se aprueba con la rúbrica. Cualquiera la verifica en segundos. Más en ${enlace("/es/certification", "credenciales con POK")}.` },
        { etiqueta: "Perfil de competencias", titulo: "Lo que cada persona demuestra y le falta", texto: "Cada credencial suma al perfil de la persona en POK Skills Graphs. Si se pacta, entre 30 y 90 días después su jefe confirma qué conductas aplica en el trabajo." },
      ],
    },
    {
      t: "fila",
      id: "tu-lms",
      kicker: "Tu LMS",
      titulo: "Si tu organización ya tiene un LMS, montamos la ruta ahí",
      texto: `Lo montamos en SAP SuccessFactors, Moodle, Brightspace o el LMS que use tu equipo, en SCORM o xAPI. Si no tienes uno, va en el ${enlace("/es/lms", "LMS merahki.ai")}, con tu marca.`,
      puntos: [
        "<strong>Gestión humana:</strong> conectamos el LMS con tu sistema cuando el programa lo necesita (por proyecto).",
        "<strong>Propiedad:</strong> los contenidos, el diseño y la marca son de tu organización.",
        "<strong>En los dos casos:</strong> informe semanal y credenciales con POK.",
      ],
      medio: { tipo: "video", src: `${V}/fase-4-720.mp4`, poster: `${V}/fase-4-poster.webp`, alt: "Informe semanal de una cohorte con participantes activos, en riesgo, utilidad percibida y avance, y el recordatorio por WhatsApp a quien se atrasa", pie: "Datos de ejemplo." },
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen sobre la formación del equipo",
      items: [
        { q: "¿Qué diferencia hay entre upskilling, reskilling y onboarding?", a: "Upskilling forma a la persona para lo que cambia en su cargo. Reskilling la prepara para otro cargo. Onboarding es la ruta de quien llega nuevo. Diseñamos las tres desde las competencias de cada cargo." },
        { q: "¿Trabajan sobre el LMS que ya tenemos?", a: "Sí. El programa se instala en SAP SuccessFactors, Moodle, Brightspace o el LMS que use tu organización, en SCORM o xAPI. Si no tienes uno, lo montamos en el LMS merahki.ai." },
        { q: "¿Quién pone el contenido?", a: "Tu organización. Entrega el material y sus expertos lo validan. Nosotros lo adaptamos, lo producimos y lo operamos. Los contenidos, el diseño y la marca son de tu organización." },
        { q: "¿Se conecta con nuestro sistema de gestión humana?", a: "Sí, cuando el programa lo necesita. El alcance de la integración va en la propuesta." },
        { q: "¿Podemos empezar con un piloto?", a: "Sí. Puedes arrancar con un curso o una cohorte piloto con metas acordadas, y el resto se aprueba cuando el piloto las cumple." },
        { q: "¿Qué pasa después del curso?", a: "Depende de lo que se pacte. La credencial suma al perfil de competencias de cada persona. Si se acuerda, su jefe confirma qué conductas aplica entre 30 y 90 días después. Luego POK Skills Intelligence propone la formación para la siguiente brecha." },
        { q: "¿Cuánto tarda un programa?", a: "Unas ocho semanas hasta la primera cohorte. En ese tiempo el programa queda diseñado, producido y listo. El cronograma exacto va en la propuesta, según el alcance." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "La formación de tu equipo empieza con una reunión de 30 minutos",
    texto: "Nos cuentas a quién quieres formar y qué resultado quieres mover. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar tu programa." },
      { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
