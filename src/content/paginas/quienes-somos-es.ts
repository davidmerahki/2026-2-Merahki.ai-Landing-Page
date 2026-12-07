import type { Pagina } from "./types";

// Quiénes somos (rediseño del 6-dic-2026). David: «no menciones a David González… preséntanos como la mesa global de
// servicios de POK… implementadores de la suite completa de POK… solucionamos las necesidades que tienen los clientes
// de POK antes de la credencial: diseño, virtualización, operación y credenciales digitales… y abajo: conoce el equipo
// global detrás de la infraestructura de POK, con un botón a pok.tech/team». Nombres oficiales de la suite: POK
// Credentials, POK Skills Graphs y POK Skills Intelligence. Cifras de POK verificadas en pok.tech el 6-dic-2026.
// POK = Skills Intelligence & Credential Infrastructure, nunca «plataforma de credenciales». Fondo del hero: Higgsfield
// SOUL v2 (la Tierra con una red de conexiones, sin personas). Gemela en inglés: about-en.ts.
const F = "/paginas/quienes-somos";
const I = "/home-universidades/img";

export const pagina: Pagina = {
  clave: "quienes-somos",
  lang: "es",
  path: "/es/quienes-somos",
  altPath: "/about",
  seo: {
    title: "Quiénes somos: merahki.ai, la mesa global de servicios de POK | merahki.ai",
    description: "merahki.ai implementa la suite completa de POK: POK Credentials, POK Skills Graphs y POK Skills Intelligence. Resolvemos lo que los clientes de POK necesitan antes de la credencial: diseño, virtualización, operación y credenciales digitales.",
  },
  hero: {
    kicker: "Quiénes somos",
    titulo: "merahki.ai es la mesa global de servicios de POK para las instituciones que quieren diseñar, operar y certificar su formación",
    subtitulo: "Implementamos la suite completa de POK: POK Credentials, POK Skills Graphs y POK Skills Intelligence. Resolvemos lo que sus clientes necesitan antes de la credencial.",
    puntos: ["Diseño", "Virtualización", "Operación", "Credenciales digitales con POK"],
    transicion: { texto: "Ver cómo trabajamos con POK", href: "#ecosistema" },
    fondo: { src: `${F}/hero.webp`, srcMovil: `${F}/hero-movil.webp`, alt: "La Tierra de noche con las ciudades de América encendidas en violeta", posicion: "80% 50%" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Antes de emitir una credencial, cada cliente de POK necesita un programa que la respalde",
      items: [
        { titulo: "No hay un programa diseñado", texto: "La institución tiene el saber de sus expertos, pero no un programa con competencias, evidencias y rúbricas." },
        { titulo: "El curso sigue siendo presencial", texto: "Para llegar a más personas hay que virtualizarlo, montarlo en el LMS y operarlo." },
        { titulo: "Nadie opera la cohorte", texto: "Inscripciones, recordatorios, mesa de ayuda e informes le quitan tiempo al equipo." },
      ],
    },
    {
      t: "ecosistema",
      id: "ecosistema",
      kicker: "El ecosistema",
      titulo: "merahki.ai resuelve lo previo a la credencial y POK lo convierte en datos de habilidades",
      servicios: {
        etiqueta: "Antes de la credencial",
        items: [
          { titulo: "Diseño", texto: "Programas por competencias con el material de tu institución." },
          { titulo: "Virtualización", texto: "Video, interactivos y montaje en tu LMS o en el LMS merahki.ai." },
          { titulo: "Operación", texto: "Inscripciones, mesa de ayuda e informe semanal de cada cohorte." },
          { titulo: "Credenciales digitales", texto: "Diseñamos cada credencial y la emitimos con POK." },
        ],
      },
      suite: {
        etiqueta: "La suite que implementamos",
        items: [
          { nombre: "POK Credentials", texto: "Emite credenciales verificables y muestra cuántas veces se ven, se validan y se comparten.", imagen: { src: `${I}/pok-foto-cr.webp`, alt: "Una graduada sonríe con su celular frente a su universidad" } },
          { nombre: "POK Skills Graphs", texto: "Conecta programas, cursos y credenciales con las competencias que desarrollan.", imagen: { src: `${I}/pok-foto-sg.webp`, alt: "Un estudiante con su morral en el campus" } },
          { nombre: "POK Skills Intelligence", texto: "Mide la brecha de cada persona frente a su cargo y propone qué formación sigue.", imagen: { src: `${I}/pok-foto-si.webp`, alt: "Una gerente con su tableta en una oficina" } },
        ],
      },
    },
    {
      t: "cifras",
      kicker: "En cifras",
      titulo: "Más de 1.100 instituciones de 19 países emiten sus credenciales con POK",
      items: [
        { valor: "+1.100", etiqueta: "instituciones emiten credenciales con POK", fuente: "POK", href: "https://pok.tech" },
        { valor: "19", etiqueta: "países donde opera POK", fuente: "POK", href: "https://pok.tech" },
        { valor: "+35", etiqueta: "personas en el equipo global de POK", fuente: "POK", href: "https://pok.tech/team" },
        { valor: "+20.000", etiqueta: "horas de formación producidas por merahki.ai desde 2018", fuente: "Proyectos de merahki.ai, 2018 a 2026" },
      ],
    },
    {
      t: "pasos",
      kicker: "Cómo empezamos",
      titulo: "Trabajar con merahki.ai toma cuatro pasos, y el primero es una reunión de 30 minutos",
      items: [
        { titulo: "Reunión de 30 minutos", texto: "Nos cuentas a quién quieres formar y qué resultado quieres mover." },
        { titulo: "Propuesta por escrito", texto: "Recibes el alcance, los entregables y el cronograma." },
        { titulo: "Diseño y producción", texto: "Tu institución entrega el material y sus expertos lo validan. Nosotros lo diseñamos y lo producimos." },
        { titulo: "Operación y credencial", texto: "Operamos el programa con un informe semanal y emitimos la credencial con POK." },
      ],
    },
    {
      t: "enlace",
      kicker: "El equipo",
      titulo: "Conoce el equipo global detrás de la infraestructura de POK",
      texto: "En la página de POK están las personas que construyen y operan la suite en cada país, también las de merahki.ai.",
      boton: { texto: "Ver el equipo en pok.tech", href: "https://pok.tech/team" },
      logos: ["pok"],
    },
    {
      t: "muro",
      kicker: "Clientes",
      titulo: "Universidades, empresas y entidades públicas que han trabajado con merahki.ai",
      claves: [],
    },
    {
      t: "tabla",
      id: "datos",
      kicker: "Datos de la empresa",
      titulo: "La razón social de merahki.ai es Meraki Media S.A.S., con sede en Bogotá",
      cabecera: ["Dato", "Detalle"],
      filas: [
        ["Razón social", "Meraki Media S.A.S."],
        ["NIT", "901402436-1"],
        ["Sede", "Bogotá, Colombia"],
        ["Tratamiento de datos", `Ley 1581 de 2012. <a class="underline underline-offset-2" href="/es/privacy-policy">Política de privacidad</a>`],
      ],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen sobre merahki.ai y POK",
      items: [
        { q: "¿merahki.ai y POK son la misma empresa?", a: "No. Son dos organizaciones que trabajan como un solo ecosistema. Nosotros diseñamos, virtualizamos y operamos los programas. POK emite las credenciales y las convierte en datos de habilidades." },
        { q: "¿Qué significa que merahki.ai sea la mesa global de servicios de POK?", a: "Que atendemos a los clientes de POK en lo que necesitan antes de la credencial. Eso es diseño, virtualización, operación y credenciales digitales, con la suite completa de POK." },
        { q: "¿Quién pone el contenido de los programas?", a: "Tu institución. Entrega el material y sus expertos lo validan. merahki.ai hace el diseño instruccional, lo adapta, lo produce y lo opera." },
        { q: "¿En qué países trabajan?", a: "merahki.ai tiene sede en Bogotá y ha trabajado con organizaciones de 7 países. POK opera en 19 países." },
        { q: "¿Cuánto cuesta trabajar con merahki.ai?", a: "Depende del alcance. El valor va en la propuesta y no hay precio de lista." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso con merahki.ai es una reunión de 30 minutos",
    texto: "Nos cuentas a quién quieres formar y qué resultado quieres mover. Te enviamos una propuesta con alcance, entregables y cronograma.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar tu programa." },
      { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
