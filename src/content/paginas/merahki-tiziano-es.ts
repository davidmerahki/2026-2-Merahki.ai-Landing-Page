import type { Pagina } from "./types";

// merahki Tiziano (14-dic-2026), el agente para interesados en la oferta académica. Título y subtítulo del README del
// ecosistema, tal cual: pasan el presupuesto de palabras del revisor y se dejan así porque los fijó esa nota.
// Las funciones van sin etiqueta «por proyecto» (14-dic-2026). Qué entra primero y qué se agrega después sale de la ficha del producto y va debajo de los tres meses.
// No se dice que otra institución usa el producto, ni cuántas, ni resultados. Sí se dice que este tipo de capacidades
// ya funcionan en diferentes instituciones (respuesta de David, 14-dic-2026).
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "merahki-tiziano",
  lang: "es",
  path: "/es/merahki-tiziano",
  altPath: "/merahki-tiziano",
  seo: {
    title: "merahki Tiziano: agente de IA para admisiones | merahki.ai",
    description: "Agente de inteligencia artificial que responde por WhatsApp y en la web a cada persona interesada en tu oferta académica, con la información oficial de tu institución.",
  },
  servicio: { nombre: "merahki Tiziano", tipo: "Agente de inteligencia artificial para admisiones", audiencia: "Instituciones educativas" },
  hero: {
    kicker: "merahki Tiziano",
    titulo: "merahki Tiziano es el agente de inteligencia artificial para instituciones educativas que quieren responder a cada persona interesada en su oferta académica",
    subtitulo: "Atiende por WhatsApp y en la página web con la información oficial de cada programa, recomienda el que le sirve a la persona y le entrega al equipo de admisiones el contacto con el resumen de la conversación.",
    puntos: ["Responde a cualquier hora", "Usa solo información publicada", "Español e inglés", "Una persona revisa y toma el relevo"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/tiz-recomendacion-v8.webp", alt: "Conversación en la que merahki Tiziano recomienda empezar por Excel antes de Power BI con la información oficial del catálogo", pie: "Datos de ejemplo de una universidad ficticia." },
    demo: "tiziano",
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
      cabecera: ["Hoy", "Con merahki Tiziano"],
      filas: [
        ["Quien escribe de noche espera hasta el día siguiente", "Recibe respuesta en el momento, a cualquier hora"],
        ["Cada asesor responde con lo que recuerda o alcanza a buscar", "La respuesta sale del catálogo y del reglamento, y se ve qué documento consultó el agente"],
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
      medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/tiz-panel-v8.webp", alt: "Panel de admisiones con las conversaciones del mes, las preguntas sin respuesta y los programas que la gente pide", pie: "Datos de ejemplo de una universidad ficticia." },
      invertir: true,
      demo: "tiziano",
    },
    {
      t: "ruta",
      kicker: "El recorrido del estudiante",
      titulo: "merahki Tiziano atiende la primera pregunta y vuelve cuando la persona busca otro programa",
      activos: [1, 6],
    },
    {
      t: "funciones",
      id: "funciones",
      kicker: "Funciones",
      titulo: "merahki Tiziano responde, recomienda y le entrega el contacto a tu equipo",
      texto: "Contigo definimos cuáles entran en la primera versión. Las demás se agregan después.",
      columnas: 4,
      items: [
        { titulo: "Responde con tu información oficial", texto: "El agente contesta solo con lo que tu institución le entrega.", puntos: ["Catálogo, precios, fechas y reglamento", "El documento que consultó en cada respuesta"] },
        { titulo: "Atiende donde la persona escribe", texto: "La conversación empieza en el canal que ella ya usa.", puntos: ["WhatsApp, por la API oficial de Meta", "Página web y correo", "Notas de voz", "Español e inglés"] },
        { titulo: "Recomienda un programa", texto: "Pregunta antes de recomendar y explica la razón.", puntos: ["Según lo que sabe, su meta, su tiempo y su presupuesto", "Comparación entre programas", "Ruta de microcredenciales"] },
        { titulo: "Le pasa el contacto a tu equipo", texto: "El asesor empieza con el contexto completo.", puntos: ["Contacto en el CRM con programa de interés y temperatura", "Llamada agendada con un asesor", "Relevo a una persona, con el resumen"] },
        { titulo: "Lleva a la inscripción", texto: `El agente conecta con el portal de aprendizaje de <a ${A} href="/es/merahki-durero">merahki Durero</a>.`, puntos: ["Enlace de inscripción y pago", "Mensaje a quien no terminó, con su permiso"] },
        { titulo: "Atiende a empresas y cajas", texto: "Recibe a quien pide cupos para un grupo.", puntos: ["Empresas y cajas de compensación", "Solicitud completa para el área de convenios"] },
        { titulo: "Muestra qué pide la gente", texto: "Admisiones ve en un panel lo que pasa en las conversaciones.", puntos: ["Conversaciones y contactos", "Preguntas sin respuesta", "Programas que piden y todavía no ofreces"] },
        { titulo: "Sigue las reglas de tu institución", texto: "Tú decides cómo habla el agente y quién lo revisa.", puntos: ["Tono y temas que no toca", "Autorización de datos antes de guardar (Ley 1581 de 2012)"] },
      ],
    },
    {
      t: "nota",
      titulo: "Lo que merahki Tiziano no hace",
      html: "El agente no promete cupos, becas ni descuentos que tu institución no haya publicado. Tampoco da consejo legal ni de visas. En esos casos lo dice y le pasa la conversación a una persona de tu equipo.",
    },
    {
      t: "pasos",
      id: "implementacion",
      kicker: "Implementación en tres meses",
      titulo: "merahki Tiziano sale a producción en el tercer mes, después de una prueba piloto",
      items: [
        { nivel: "Mes 1", titulo: "Levantamiento de procesos", texto: "Revisamos con tu equipo de admisiones cómo llegan y se atienden hoy las preguntas. Reunimos el catálogo, los precios, las fechas y el reglamento." },
        { nivel: "Mes 2", titulo: "Primera versión con un grupo piloto", texto: "El agente responde en un canal, con la información de los programas que escojas. Un grupo de tu institución lo prueba y ajustamos lo que encuentre." },
        { nivel: "Mes 3", titulo: "Producción", texto: "El agente se abre al público. Tu equipo recibe la capacitación para manejar el panel y comienza la suscripción mensual." },
      ],
    },
    {
      t: "nota",
      titulo: "Qué se agrega después",
      html: "Los demás canales, la conexión con tu CRM, la agenda de los asesores y las notas de voz. También la atención en inglés, los recordatorios, las rutas y las solicitudes de empresas. Tu institución escoge el orden.",
    },
    {
      t: "cifras",
      kicker: "Quién lo hace",
      titulo: "Detrás de merahki Tiziano está el equipo que diseña y opera formación desde 2018",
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
      titulo: "Estas preguntas ayudan a decidir si merahki Tiziano le sirve a tu institución",
      items: [
        { q: "¿Ya funciona en otra institución?", a: "Sí, este tipo de capacidades ya funcionan en diferentes instituciones. merahki Tiziano es nuevo, y serías una de las primeras instituciones en usarlo. Puedes ver el demo con datos de ejemplo." },
        { q: "¿De dónde saca el agente las respuestas?", a: "Del catálogo, los precios, las fechas y el reglamento que entrega tu institución. Cuando el dato no está ahí, lo dice y le pasa la conversación a una persona." },
        { q: "¿Reemplaza a los asesores de admisiones?", a: "No. Responde las preguntas que se repiten y le entrega al asesor el contacto con el resumen. El asesor llama, acompaña y cierra la inscripción." },
        { q: "¿Es el mismo asistente del LMS merahki.ai?", a: "No. merahki Tiziano atiende a quien todavía no se ha inscrito. El asistente del LMS responde a los participantes con el contenido del curso." },
        { q: "¿Qué pasa con los datos de quien escribe?", a: "El agente pide la autorización antes de guardar el contacto, según la Ley 1581 de 2012 de Colombia. Tu institución define qué datos se guardan y quién los ve." },
        { q: "¿Se conecta con nuestro CRM?", a: "Sí, con HubSpot o con otro CRM que permita la conexión. En el primer mes la revisamos con tu equipo de tecnología." },
        { q: "¿Cuánto toma la implementación?", a: "Tres meses desde la fecha de inicio que acordamos en la propuesta. En el primero revisamos tus procesos y en el segundo un grupo piloto prueba la primera versión. En el tercero el agente se abre al público." },
        { q: "¿Cuánto cuesta merahki Tiziano?", a: "Es una suscripción mensual que empieza en el tercer mes, con el agente en producción. Ese valor y el de la implementación van en la propuesta, y dependen de los canales, las integraciones y el número de programas." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso con merahki Tiziano es ver el demo en una reunión",
    texto: "Nos cuentas por dónde te escriben las personas interesadas y cómo las atienden hoy. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Recorres el demo con datos de ejemplo." },
      { title: "Implementación en tres meses", desc: "Procesos, grupo piloto y producción." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
