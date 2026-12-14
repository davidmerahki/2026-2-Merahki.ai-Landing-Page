import type { Pagina } from "./types";

// merahki Rembrandt (14-dic-2026), el agente para interesados en la oferta académica. Título y subtítulo del README del
// ecosistema, tal cual: pasan el presupuesto de palabras del revisor y se dejan así porque los fijó esa nota.
// Regla de etiquetas: «Por proyecto» = por construir o por integrar según el README. Las ocho la llevan: responder con la información oficial solo está probado en un prototipo.
// No se dice que otra institución usa el producto, ni cuántas, ni resultados. Sí se dice que este tipo de capacidades
// ya funcionan en diferentes instituciones (respuesta de David, 14-dic-2026).
const A = 'class="underline underline-offset-2"';
const PP = "Por proyecto";

export const pagina: Pagina = {
  clave: "merahki-rembrandt",
  lang: "es",
  path: "/es/merahki-rembrandt",
  altPath: "/merahki-rembrandt",
  seo: {
    title: "merahki Rembrandt: agente de IA para admisiones | merahki.ai",
    description: "Agente de inteligencia artificial que responde por WhatsApp y en la web a cada persona interesada en tu oferta académica, con la información oficial de tu institución.",
  },
  servicio: { nombre: "merahki Rembrandt", tipo: "Agente de inteligencia artificial para admisiones", audiencia: "Instituciones educativas" },
  hero: {
    kicker: "merahki Rembrandt",
    titulo: "merahki Rembrandt es el agente de inteligencia artificial para instituciones educativas que quieren responder a cada persona interesada en su oferta académica",
    subtitulo: "Atiende por WhatsApp y en la página web con la información oficial de cada programa, recomienda el que le sirve a la persona y le entrega al equipo de admisiones el contacto con el resumen de la conversación.",
    puntos: ["Responde a cualquier hora", "Muestra de dónde sale cada dato", "Español e inglés", "Una persona revisa y toma el relevo"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/rembrandt-1.webp", alt: "Conversación en la que merahki Rembrandt recomienda empezar por Excel antes de Power BI y muestra de dónde sale cada dato", pie: "Datos de ejemplo de una universidad ficticia." },
    demo: "rembrandt",
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Las preguntas llegan a toda hora y tu equipo las responde cuando puede",
      items: [
        { titulo: "La respuesta llega al otro día", texto: "Una persona escribe el domingo en la noche. Cuando alguien le contesta el lunes, ya preguntó en otra institución." },
        { titulo: "Las mismas preguntas se repiten", texto: "Precio, horario, requisitos y fechas. Responderlas todos los días le quita a tu equipo el tiempo para asesorar." },
        { titulo: "Nadie sabe qué está pidiendo la gente", texto: "Las conversaciones quedan en chats y correos sueltos, sin un registro de los programas que más se piden." },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Cada persona recibe respuesta en el momento y admisiones recibe el contacto",
      cabecera: ["Hoy", "Con merahki Rembrandt"],
      filas: [
        ["Quien escribe de noche espera hasta el día siguiente", "Recibe respuesta en el momento, a cualquier hora"],
        ["Cada asesor responde con lo que recuerda o alcanza a buscar", "La respuesta sale del catálogo y del reglamento, y muestra la fuente"],
        ["La persona escoge el programa sin ayuda", "Recibe una recomendación según lo que sabe, su meta, su tiempo y su presupuesto"],
        ["El contacto se queda en un chat", "Llega al CRM con el programa de interés y el resumen de la conversación"],
      ],
    },
    {
      t: "fila",
      id: "demo",
      kicker: "El demo",
      titulo: "El demo muestra una conversación completa, desde la pregunta hasta el enlace de inscripción",
      texto: "Valeria sabe Excel básico, quiere aprender Power BI y tiene cinco horas a la semana. El agente le recomienda por cuál curso empezar y le explica por qué.",
      puntos: [
        "Pide la autorización de datos antes de guardar el contacto",
        "Cuando no sabe algo, lo dice y llama a una persona",
        "Admisiones ve las preguntas que quedaron sin respuesta",
      ],
      medio: { tipo: "imagen", src: "/paginas/ecosistema/rembrandt-2.webp", alt: "Panel de admisiones con las conversaciones del mes, las preguntas sin respuesta y los programas que la gente pide", pie: "Datos de ejemplo de una universidad ficticia." },
      invertir: true,
      demo: "rembrandt",
    },
    {
      t: "ruta",
      kicker: "El recorrido del estudiante",
      titulo: "merahki Rembrandt atiende la primera pregunta y vuelve cuando la persona busca otro programa",
      activos: [1, 6],
    },
    {
      t: "funciones",
      id: "funciones",
      kicker: "Funciones",
      titulo: "merahki Rembrandt responde, recomienda y le entrega el contacto a tu equipo",
      texto: "Las funciones marcadas «por proyecto» se definen contigo y quedan escritas en la propuesta.",
      columnas: 4,
      items: [
        { etiqueta: PP, titulo: "Responde con tu información oficial", texto: "El agente contesta solo con lo que tu institución le entrega.", puntos: ["Catálogo, precios, fechas y reglamento", "La fuente de cada dato a la vista"] },
        { etiqueta: PP, titulo: "Atiende donde la persona escribe", texto: "La conversación empieza en el canal que ella ya usa.", puntos: ["WhatsApp, por la API oficial de Meta", "Página web y correo", "Notas de voz", "Español e inglés"] },
        { etiqueta: PP, titulo: "Recomienda un programa", texto: "Pregunta antes de recomendar y explica la razón.", puntos: ["Según lo que sabe, su meta, su tiempo y su presupuesto", "Comparación entre programas", "Ruta de microcredenciales"] },
        { etiqueta: PP, titulo: "Le pasa el contacto a tu equipo", texto: "El asesor empieza con el contexto completo.", puntos: ["Contacto en el CRM con programa de interés y temperatura", "Llamada agendada con un asesor", "Relevo a una persona, con el resumen"] },
        { etiqueta: PP, titulo: "Lleva a la inscripción", texto: `El agente conecta con la tienda de <a ${A} href="/es/merahki-durero">merahki Durero</a>.`, puntos: ["Enlace de inscripción y pago", "Mensaje a quien no terminó, con su permiso"] },
        { etiqueta: PP, titulo: "Atiende a empresas y cajas", texto: "Recibe a quien pide cupos para un grupo.", puntos: ["Empresas y cajas de compensación", "Solicitud completa para el área de convenios"] },
        { etiqueta: PP, titulo: "Muestra qué pide la gente", texto: "Admisiones ve en un panel lo que pasa en las conversaciones.", puntos: ["Conversaciones y contactos", "Preguntas sin respuesta", "Programas que piden y todavía no ofreces"] },
        { etiqueta: PP, titulo: "Sigue las reglas de tu institución", texto: "Tú decides cómo habla el agente y quién lo revisa.", puntos: ["Tono y temas que no toca", "Autorización de datos antes de guardar (Ley 1581 de 2012)"] },
      ],
    },
    {
      t: "nota",
      titulo: "Lo que merahki Rembrandt no hace",
      html: "El agente no promete cupos, becas ni descuentos que tu institución no haya publicado. Tampoco da consejo legal ni de visas. En esos casos lo dice y le pasa la conversación a una persona de tu equipo.",
    },
    {
      t: "pasos",
      kicker: "Cómo empieza un proyecto",
      titulo: "El proyecto empieza en un canal, con los programas que escojas, y crece por fases",
      items: [
        { titulo: "Reunión y demo", texto: "Recorres el demo y nos cuentas cómo atienden hoy a las personas interesadas." },
        { titulo: "Propuesta por fases", texto: "Recibes por escrito qué incluye cada fase, cuánto dura y qué necesita de tu equipo." },
        { titulo: "Primera fase", texto: "El agente responde en un canal con la información de los programas que escojas. Tu equipo lo prueba antes de abrirlo al público." },
        { titulo: "Siguientes fases", texto: "Se suman otros canales, el CRM, el calendario y el enlace de inscripción, en el orden que definas." },
      ],
    },
    {
      t: "cifras",
      kicker: "Quién lo hace",
      titulo: "Detrás de merahki Rembrandt está el equipo que diseña y opera formación desde 2018",
      items: [
        { valor: "+20.000", etiqueta: "horas de formación producidas por merahki.ai", fuente: "Proyectos de merahki.ai, 2018 a 2026" },
        { valor: "38", etiqueta: "organizaciones de 8 países han trabajado con merahki.ai", fuente: "Casos de merahki.ai", href: "/es/case-studies" },
        { valor: "+1.100", etiqueta: "organizaciones emiten sus credenciales con POK", fuente: "POK", href: "https://pok.tech" },
      ],
    },
    {
      t: "productos",
      kicker: "El ecosistema",
      titulo: "merahki Durero recibe a quien ya decidió y merahki Forlí lo acompaña hasta terminar",
      productos: ["durero", "forli"],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas preguntas ayudan a decidir si merahki Rembrandt le sirve a tu institución",
      items: [
        { q: "¿Ya funciona en otra institución?", a: "Sí, este tipo de capacidades ya funcionan en diferentes instituciones. merahki Rembrandt es el producto nuevo que las reúne. Puedes ver el demo con datos de ejemplo, y cada implementación se define por fases y queda escrita en la propuesta." },
        { q: "¿De dónde saca el agente las respuestas?", a: "Del catálogo, los precios, las fechas y el reglamento que entrega tu institución. Cuando el dato no está ahí, lo dice y le pasa la conversación a una persona." },
        { q: "¿Reemplaza a los asesores de admisiones?", a: "No. Responde las preguntas que se repiten y le entrega al asesor el contacto con el resumen. El asesor llama, acompaña y cierra la inscripción." },
        { q: "¿Es el mismo asistente del LMS merahki.ai?", a: "No. merahki Rembrandt atiende a quien todavía no se ha inscrito. El asistente del LMS responde a los participantes con el contenido del curso." },
        { q: "¿Qué pasa con los datos de quien escribe?", a: "El agente pide la autorización antes de guardar el contacto, según la Ley 1581 de 2012 de Colombia. Tu institución define qué datos se guardan y quién los ve." },
        { q: "¿Se conecta con nuestro CRM?", a: "Sí, como parte del proyecto. Puede ser HubSpot u otro CRM. Revisamos contigo la integración y queda escrita en la propuesta." },
        { q: "¿Cuánto cuesta merahki Rembrandt?", a: "Depende de los canales, las integraciones y el número de programas. El valor va en la propuesta y no hay precio de lista." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso con merahki Rembrandt es ver el demo en una reunión",
    texto: "Nos cuentas por dónde te escriben las personas interesadas y cómo las atienden hoy. Te enviamos una propuesta por fases con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Recorres el demo con datos de ejemplo." },
      { title: "Propuesta por fases", desc: "Con lo que incluye cada una y cuánto dura." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
