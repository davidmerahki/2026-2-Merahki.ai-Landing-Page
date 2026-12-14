import type { Pagina } from "./types";

// Ecosistema de productos de merahki.ai (14-dic-2026). El recorrido de seis pasos y las tarjetas de producto salen de
// src/content/ecosistema.ts. Arquitectura: una tarjeta por producto y la misma estructura en cada página.
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "ecosistema",
  lang: "es",
  path: "/es/ecosistema",
  altPath: "/ecosystem",
  seo: {
    title: "Ecosistema de productos para instituciones educativas | merahki.ai",
    description: "merahki Rembrandt responde, merahki Durero inscribe y merahki Forlí hace seguimiento. Se conectan con tu LMS, tu CRM y las credenciales verificables de POK.",
  },
  hero: {
    kicker: "Ecosistema de productos",
    titulo: "merahki.ai es el ecosistema de productos para instituciones educativas que quieren atender, formar y certificar a cada estudiante",
    subtitulo: "merahki Rembrandt responde, merahki Durero inscribe y merahki Forlí hace seguimiento. Se conectan con tu LMS, tu CRM y las credenciales de POK, y puedes empezar por uno solo.",
    puntos: ["Agente de inteligencia artificial", "E-commerce de tu oferta", "Seguimiento del estudiante", "Credenciales verificables con POK"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/ecosistema.webp", alt: "Pantallas de merahki Rembrandt, merahki Durero y merahki Forlí con la misma estudiante de ejemplo", pie: "Datos de ejemplo de una universidad ficticia." },
    transicion: { texto: "Ver los tres productos", href: "#productos" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Cada paso del estudiante queda en un sistema distinto",
      items: [
        { titulo: "La pregunta se queda en un chat", texto: "Quien preguntó por un programa no llega a un registro, y nadie le vuelve a escribir." },
        { titulo: "La inscripción depende de alguien", texto: "El pago, el comprobante y la matrícula pasan por personas y correos distintos." },
        { titulo: "El atraso se ve al final", texto: "Cuando el informe muestra quién no terminó, el curso ya cerró." },
      ],
    },
    {
      t: "ruta",
      id: "recorrido",
      kicker: "El recorrido completo",
      titulo: "Seis pasos llevan a una persona de su primera pregunta a su siguiente programa",
      texto: "Cada paso tiene una pieza que lo resuelve. Las que están en el estudio y en la certificación ya existen, y los tres productos nuevos completan lo que pasa antes y después.",
    },
    {
      t: "productos",
      id: "productos",
      kicker: "Los tres productos",
      titulo: "merahki Rembrandt atiende, merahki Durero vende y merahki Forlí hace seguimiento",
      productos: ["rembrandt", "durero", "forli"],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Tu institución ve a cada estudiante desde la primera pregunta hasta la credencial",
      cabecera: ["Hoy", "Con el ecosistema merahki.ai"],
      filas: [
        ["La persona espera a que alguien le conteste", "Recibe respuesta en el momento, con la información oficial"],
        ["La inscripción toma varios correos", "Paga y queda inscrita en el mismo recorrido"],
        ["El tutor descubre el atraso al cierre", "Recibe cada día la lista de quién necesita ayuda y por qué"],
        ["El certificado es un PDF", "POK emite una credencial verificable que dice qué competencia certifica"],
        ["La relación termina con el curso", "La persona recibe el siguiente programa de su ruta"],
      ],
    },
    {
      t: "funciones",
      id: "estudio",
      kicker: "Estudiar y certificar",
      titulo: "Cuatro piezas que ya existen cubren el curso y la credencial",
      columnas: 4,
      items: [
        { titulo: "merahki model", texto: `Siete fases para planear, diseñar, producir y medir cada programa. <a ${A} href="/es/merahki-model">Ver las siete fases</a>.` },
        { titulo: "merahki learn", texto: `Agentes de IA con revisión humana producen el curso con el material de tu institución. <a ${A} href="/es/merahki-learn">Ver merahki learn</a>.` },
        { titulo: "LMS merahki.ai", texto: `La plataforma donde aprenden tus participantes. También trabajamos en el LMS que ya tienes. <a ${A} href="/es/lms">Ver el LMS</a>.` },
        { titulo: "Credenciales con POK", texto: `POK emite la credencial verificable cuando la persona aprueba. <a ${A} href="/es/certification">Ver las credenciales</a>.` },
      ],
    },
    {
      t: "pasos",
      kicker: "Cómo empieza un proyecto",
      titulo: "Empiezas por el paso que más le cuesta a tu institución y sumas los demás",
      items: [
        { titulo: "Reunión y demo", texto: "Recorres los demos y nos cuentas en qué paso se pierden más personas." },
        { titulo: "Propuesta por fases", texto: "Recibes por escrito qué incluye cada fase, cuánto dura y qué necesita de tu equipo." },
        { titulo: "Primera fase", texto: "Se construye el producto que resuelve ese paso y se conecta con tus sistemas." },
        { titulo: "Siguientes fases", texto: "Se suman los demás productos cuando tu institución los necesite." },
      ],
    },
    {
      t: "cifras",
      kicker: "Quién lo hace",
      titulo: "Detrás del ecosistema está el equipo que diseña y opera formación desde 2018",
      items: [
        { valor: "+20.000", etiqueta: "horas de formación producidas por merahki.ai", fuente: "Proyectos de merahki.ai, 2018 a 2026" },
        { valor: "38", etiqueta: "organizaciones de 8 países han trabajado con merahki.ai", fuente: "Casos de merahki.ai", href: "/es/case-studies" },
        { valor: "+1.100", etiqueta: "organizaciones emiten sus credenciales con POK", fuente: "POK", href: "https://pok.tech" },
      ],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas preguntas ayudan a decidir por dónde empezar",
      items: [
        { q: "¿Los tres productos ya funcionan en otra institución?", a: "Sí, este tipo de capacidades ya funcionan en diferentes instituciones. Los tres productos son nuevos y las reúnen. Puedes ver los demos con datos de ejemplo, y cada implementación se define por fases y queda escrita en la propuesta." },
        { q: "¿Podemos empezar por un solo producto?", a: "Sí, la institución escoge lo que necesita. Cada producto resuelve un paso del recorrido y los demás se pueden sumar en otras fases." },
        { q: "¿Tenemos que cambiar nuestro LMS o nuestro CRM?", a: "No. Los productos se conectan con los sistemas que tu institución ya tiene. Cada integración se revisa contigo y queda en la propuesta." },
        { q: "¿Qué hace POK en el ecosistema?", a: "Emite la credencial verificable cuando la persona aprueba. merahki.ai es la mesa global de servicios de POK." },
        { q: "¿Quién pone el contenido de los programas?", a: "Tu institución. Entrega el material y sus expertos lo validan. merahki.ai hace el diseño instruccional y la producción." },
        { q: "¿Cuánto cuesta?", a: "Depende de los productos, las integraciones y las fases. El valor va en la propuesta y no hay precio de lista." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso es ver los demos en una reunión de 30 minutos",
    texto: "Nos cuentas cómo llega, se inscribe y estudia hoy una persona en tu institución. Te enviamos una propuesta por fases con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Recorres los demos con datos de ejemplo." },
      { title: "Propuesta por fases", desc: "Con lo que incluye cada una y cuánto dura." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
