import type { Pagina } from "./types";

// merahki Forlí (14-dic-2026), el seguimiento del estudiante hasta la credencial. Título y subtítulo del README del ecosistema, tal cual.
// «Por proyecto» = por construir o por integrar según el README. Sin etiqueta = existe hoy en el LMS merahki.ai.
const PP = "Por proyecto";

export const pagina: Pagina = {
  clave: "merahki-forli",
  lang: "es",
  path: "/es/merahki-forli",
  altPath: "/merahki-forli",
  seo: {
    title: "merahki Forlí: seguimiento de estudiantes con CRM | merahki.ai",
    description: "Servicio de seguimiento que reúne en un CRM la historia de cada estudiante, avisa quién necesita ayuda y prepara el mensaje que una persona de tu equipo aprueba.",
  },
  servicio: { nombre: "merahki Forlí", tipo: "Seguimiento de estudiantes", audiencia: "Instituciones educativas" },
  hero: {
    kicker: "merahki Forlí",
    titulo: "merahki Forlí es el servicio de seguimiento para instituciones educativas que quieren saber quién avanza, quién se atrasa y quién termina",
    subtitulo: "Reúne en un CRM la historia de cada estudiante desde su primera pregunta hasta su credencial, avisa quién necesita ayuda y prepara el mensaje que una persona del equipo aprueba.",
    puntos: ["Alertas que explican la razón del atraso", "Lista del día para cada tutor", "Una persona aprueba cada mensaje", "Trabaja con tu LMS y tu CRM"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/forli-1.webp", alt: "Lista del día de un tutor con los estudiantes que necesitan ayuda y la razón de cada alerta", pie: "Datos de ejemplo de una universidad ficticia." },
    demo: "forli",
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "El avance está en el LMS y nadie alcanza a mirarlo a tiempo",
      items: [
        { titulo: "La historia está repartida", texto: "Las preguntas quedan en un chat, el pago en tesorería y el avance en el LMS. Nadie ve a la persona completa." },
        { titulo: "El atraso se descubre al cierre", texto: "Cuando el informe muestra quién no terminó, el curso ya cerró y no queda tiempo de ayudarle." },
        { titulo: "Todos reciben el mismo recordatorio", texto: "A quien nunca ingresó y a quien le falta una entrega les llega el mismo correo." },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Cada tutor sabe a quién llamar hoy y por qué",
      cabecera: ["Hoy", "Con merahki Forlí"],
      filas: [
        ["Para conocer a un estudiante hay que abrir varios sistemas", "Una ficha reúne sus preguntas, compras, avance, mensajes y credenciales"],
        ["El informe dice quién va atrasado", "La alerta explica la razón: no ha ingresado, dejó una entrega o bajó la nota"],
        ["El tutor redacta y envía uno por uno", "El mensaje ya está preparado y una persona lo aprueba antes de enviarlo"],
        ["La relación se acaba cuando termina el curso", "Al certificarse, la persona recibe el siguiente programa de su ruta"],
      ],
    },
    {
      t: "fila",
      id: "demo",
      kicker: "El demo",
      titulo: "El demo muestra la lista del día del tutor y la ficha de una estudiante",
      texto: "En el mes de ejemplo hay 120 inscritos: 96 están al día, 17 van atrasados y 7 no han ingresado. La lista dice a quién contactar primero y por qué.",
      puntos: [
        "Valeria lleva ocho días sin ingresar y tiene una entrega pendiente",
        "El tutor lee el mensaje preparado, lo ajusta y lo aprueba",
        "La ficha guarda su historia desde la primera pregunta",
      ],
      medio: { tipo: "imagen", src: "/paginas/ecosistema/forli-2.webp", alt: "Ficha de una estudiante de ejemplo con su recorrido por semanas, la razón de la alerta y el mensaje propuesto", pie: "Datos de ejemplo de una universidad ficticia." },
      invertir: true,
      demo: "forli",
    },
    {
      t: "ruta",
      kicker: "El recorrido del estudiante",
      titulo: "merahki Forlí acompaña a la persona desde su primer ingreso hasta su siguiente programa",
      activos: [4, 6],
    },
    {
      t: "funciones",
      id: "funciones",
      kicker: "Funciones",
      titulo: "merahki Forlí reúne la historia, explica el atraso y prepara el mensaje",
      texto: "Las funciones marcadas «por proyecto» se definen contigo y quedan escritas en la propuesta. Las demás ya vienen en el LMS merahki.ai.",
      columnas: 3,
      items: [
        { etiqueta: PP, titulo: "Ficha única por estudiante", texto: "Tu equipo ve a la persona completa en una sola pantalla.", puntos: ["Preguntas, compras y avance", "Mensajes y credenciales"] },
        { etiqueta: PP, titulo: "Alertas que explican la razón", texto: "Cada alerta dice qué pasó, para saber cómo ayudar.", puntos: ["No ha ingresado", "Dejó una entrega", "Bajó la nota"] },
        { etiqueta: PP, titulo: "Lista del día para cada tutor", texto: "El tutor abre su lista y ve a quién llamar y por qué, en orden de urgencia." },
        { etiqueta: PP, titulo: "Mensajes que una persona aprueba", texto: "El mensaje llega redactado y sale cuando alguien de tu equipo lo aprueba.", puntos: ["WhatsApp, por la API oficial de Meta", "Correo"] },
        { titulo: "Informe semanal", texto: "Cada semana ves quién avanza, quién se atrasa y quién terminó.", puntos: ["Por persona y por cohorte", "Por empresa y por financiador (por proyecto)"] },
        { titulo: "Encuestas", texto: "Sabes cómo llega la persona, si el programa le sirvió y qué tan satisfecha queda.", puntos: ["De entrada, de utilidad y de satisfacción"] },
        { titulo: "Permisos y exportación", texto: "Cada rol ve lo que le corresponde y los datos salen a Excel cuando los necesitas." },
        { etiqueta: PP, titulo: "Siguiente programa de la ruta", texto: "Al certificarse, la persona recibe la recomendación del programa que sigue en su ruta." },
        { etiqueta: PP, titulo: "Conexión con tus sistemas", texto: "Trabaja con el LMS y el CRM que tu institución ya tiene." },
      ],
    },
    {
      t: "pasos",
      kicker: "Cómo empieza un proyecto",
      titulo: "El proyecto empieza con una cohorte y crece por fases",
      items: [
        { titulo: "Reunión y demo", texto: "Recorres el demo y nos cuentas cómo siguen hoy a sus estudiantes." },
        { titulo: "Propuesta por fases", texto: "Recibes por escrito qué incluye cada fase, cuánto dura y qué necesita de tu equipo." },
        { titulo: "Primera fase", texto: "Conectamos el avance de una cohorte, y tu equipo recibe las alertas y el informe semanal." },
        { titulo: "Siguientes fases", texto: "Se suman el CRM, WhatsApp, la lista por tutor y las demás cohortes." },
      ],
    },
    {
      t: "cifras",
      kicker: "Por qué existe",
      titulo: "Más de la mitad de las organizaciones que nos piden propuesta quiere saber quién avanza",
      items: [
        { valor: "13 de 20", etiqueta: "empresas que nos pidieron propuesta quieren saber quién avanza", fuente: "Solicitudes de propuesta recibidas por merahki.ai" },
        { valor: "11 de 15", etiqueta: "entidades públicas que nos pidieron propuesta piden lo mismo", fuente: "Solicitudes de propuesta recibidas por merahki.ai" },
        { valor: "+20.000", etiqueta: "horas de formación producidas por merahki.ai", fuente: "Proyectos de merahki.ai, 2018 a 2026" },
      ],
    },
    {
      t: "productos",
      kicker: "El ecosistema",
      titulo: "merahki Rembrandt responde la primera pregunta y merahki Durero deja inscrita a la persona",
      productos: ["rembrandt", "durero"],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas preguntas ayudan a decidir si merahki Forlí le sirve a tu institución",
      items: [
        { q: "¿Ya funciona en otra institución?", a: "Sí, este tipo de capacidades ya funcionan en diferentes instituciones. merahki Forlí es el producto nuevo que las reúne. Puedes ver el demo con datos de ejemplo, y cada implementación se define por fases y queda escrita en la propuesta." },
        { q: "¿En qué se diferencia del seguimiento del LMS merahki.ai?", a: "El LMS muestra el avance y señala quién se atrasa. merahki Forlí explica la razón, reúne la historia completa en un CRM y prepara el mensaje." },
        { q: "¿Los mensajes salen solos?", a: "No. merahki Forlí prepara el mensaje y una persona del equipo lo aprueba antes de enviarlo." },
        { q: "¿Quién hace el seguimiento, nuestro equipo o merahki.ai?", a: "Lo hace tu equipo de tutores, o merahki.ai como parte de la operación del programa. La propuesta dice quién se encarga de cada cosa." },
        { q: "¿Funciona con nuestro LMS y nuestro CRM?", a: "Sí, como integración del proyecto. Revisamos contigo qué datos entrega cada sistema y la conexión queda escrita en la propuesta." },
        { q: "¿Cómo se protegen los datos de los estudiantes?", a: "Tratamos los datos personales según la Ley 1581 de 2012 de Colombia. Cada rol ve solo lo que le corresponde." },
        { q: "¿Cuánto cuesta merahki Forlí?", a: "Depende del número de estudiantes, las integraciones y quién hace el seguimiento. El valor va en la propuesta y no hay precio de lista." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso con merahki Forlí es ver el demo en una reunión",
    texto: "Nos cuentas cuántos estudiantes tienes, en qué LMS y quién les hace seguimiento hoy. Te enviamos una propuesta por fases con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Recorres el demo con datos de ejemplo." },
      { title: "Propuesta por fases", desc: "Con lo que incluye cada una y cuánto dura." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
