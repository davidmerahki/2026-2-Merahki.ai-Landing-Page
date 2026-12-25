import type { Pagina } from "./types";

// merahki Forlí (14-dic-2026), el seguimiento del estudiante hasta la credencial. Desde el 24-dic-2026 el título dice lo que logra la institución y la definición va en el subtítulo.
// Las funciones van sin etiqueta «por proyecto» (14-dic-2026). Qué entra primero y qué se agrega después sale de la ficha del producto y va debajo de los tres meses.

export const pagina: Pagina = {
  clave: "merahki-forli",
  lang: "es",
  path: "/es/merahki-forli",
  altPath: "/merahki-forli",
  seo: {
    title: "merahki Forlí: seguimiento de estudiantes con CRM | merahki.ai",
    description: "Detecta a tiempo a cada estudiante que se atrasa. merahki Forlí le dice a cada tutor a quién contactar hoy y por qué, y prepara el mensaje que una persona aprueba.",
  },
  servicio: { nombre: "merahki Forlí", tipo: "Seguimiento de estudiantes", audiencia: "Instituciones educativas" },
  hero: {
    kicker: "merahki Forlí · Seguimiento de estudiantes",
    titulo: "Detecta a tiempo a cada estudiante que se atrasa y ayúdale a terminar",
    subtitulo: "merahki Forlí es el servicio de seguimiento que le dice a cada tutor a quién contactar hoy y por qué. Prepara el mensaje y una persona de tu equipo lo aprueba.",
    puntos: ["Alertas que explican la razón del atraso", "Lista del día para cada tutor", "Una persona aprueba cada mensaje", "Trabaja con tu LMS y tu CRM"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/for-lista-del-dia-v8.webp", alt: "Lista del día de un tutor con los estudiantes que necesitan ayuda y la razón de cada alerta", pie: "Datos de ejemplo de una universidad ficticia." },
    demo: "forli",
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Cuando el informe muestra quién no terminó, el curso ya cerró",
      items: [
        { titulo: "El atraso se descubre al cierre", texto: "El avance está en el LMS y nadie alcanza a mirarlo cada día. Cuando alguien lo revisa, ya no queda tiempo de ayudar." },
        { titulo: "La historia está repartida", texto: "Las preguntas quedan en un chat, el pago en tesorería y el avance en el LMS. Nadie ve a la persona completa." },
        { titulo: "Cada tutor adivina a quién llamar", texto: "Con decenas de estudiantes a cargo, reparte su tiempo sin saber quién lo necesita hoy. Al final, a todos les llega el mismo recordatorio." },
        { titulo: "La respuesta toma días", texto: "La rectoría, la empresa o el financiador preguntan cuántas personas van a terminar. Armar esa respuesta toma días de hojas de cálculo." },
      ],
      remate: "Una persona que se inscribió y empezó no debería abandonar solo porque nadie se dio cuenta a tiempo. merahki Forlí avisa cuando todavía se le puede ayudar.",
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
      medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/for-ficha-valeria-v8.webp", alt: "Ficha de ejemplo de Valeria Ospina: la razón de la alerta, el mensaje propuesto y cómo le llega por WhatsApp", pie: "Datos de ejemplo de una universidad ficticia." },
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
      texto: "Contigo definimos cuáles entran en la primera versión, y las demás se agregan después. Las encuestas, los permisos por rol y la exportación a Excel ya vienen en el LMS merahki.ai.",
      columnas: 3,
      items: [
        { titulo: "Ficha única por estudiante", texto: "Tu equipo ve a la persona completa en una sola pantalla.", puntos: ["Preguntas, compras y avance", "Mensajes y credenciales"] },
        { titulo: "Alertas que explican la razón", texto: "Cada alerta dice qué pasó, para saber cómo ayudar.", puntos: ["No ha ingresado", "Dejó una entrega", "Bajó la nota"] },
        { titulo: "Lista del día para cada tutor", texto: "El tutor abre su lista y ve a quién llamar y por qué, en orden de urgencia." },
        { titulo: "Mensajes que una persona aprueba", texto: "El mensaje llega redactado y sale cuando alguien de tu equipo lo aprueba.", puntos: ["WhatsApp, por la API oficial de Meta", "Correo"] },
        { titulo: "Informe semanal y de toda la institución", texto: "Cada semana ves quién avanza, quién se atrasa y quién terminó. El informe de toda la institución va del registro a la credencial y muestra por dónde llegó cada persona y de qué ciudad es.", puntos: ["Por persona y por cohorte", "Por empresa y por financiador"] },
        { titulo: "Conexión con tus sistemas", texto: "Trabaja con el LMS y el CRM que tu institución ya tiene." },
      ],
    },
    {
      t: "pasos",
      id: "como-funciona",
      kicker: "Cómo funciona",
      titulo: "Así ayuda merahki Forlí a que una estudiante atrasada termine, en cuatro pasos",
      texto: "El demo que está justo debajo muestra estos cuatro pasos con Valeria, una estudiante de ejemplo.",
      items: [
        { nivel: "Paso 1", titulo: "La lista del día", texto: "Cada tutor abre su lista y ve a quién contactar primero y la razón: no ha ingresado, dejó una entrega o bajó la nota." },
        { nivel: "Paso 2", titulo: "La ficha", texto: "Una sola pantalla reúne la historia de la persona, desde su primera pregunta hasta hoy." },
        { nivel: "Paso 3", titulo: "El mensaje", texto: "El mensaje llega redactado. El tutor lo ajusta, lo aprueba y sale por correo, o por WhatsApp cuando tu institución lo activa." },
        { nivel: "Paso 4", titulo: "La credencial", texto: "La persona se pone al día y termina. Recibe su credencial, emitida con POK, y el siguiente programa de su ruta." },
      ],
    },
    {
      t: "pasos",
      id: "implementacion",
      kicker: "Implementación en tres meses",
      titulo: "merahki Forlí sale a producción en el tercer mes, después de una prueba piloto",
      items: [
        { nivel: "Mes 1", titulo: "Levantamiento de procesos", texto: "Revisamos con tus tutores y con tecnología cómo siguen hoy a los estudiantes. Acordamos las reglas de alerta y quedan listos los accesos al LMS." },
        { nivel: "Mes 2", titulo: "Primera versión con un grupo piloto", texto: "Conectamos el avance de una cohorte. Sus tutores reciben la lista del día y aprueban los mensajes por correo, y ajustamos lo que encuentren." },
        { nivel: "Mes 3", titulo: "Producción", texto: "El seguimiento pasa a la operación diaria, con el informe semanal. Tu equipo recibe la capacitación y comienza la suscripción mensual." },
      ],
    },
    {
      t: "nota",
      titulo: "Qué se agrega después",
      html: "La conexión con tu CRM, los mensajes por WhatsApp y la credencial de POK en la ficha. También la recomendación del siguiente programa, la comparación entre cohortes y el informe de toda la institución. Tu institución escoge el orden.",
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
      titulo: "merahki Tiziano responde la primera pregunta y merahki Durero deja inscrita a la persona",
      productos: ["tiziano", "durero"],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas preguntas ayudan a decidir si merahki Forlí le sirve a tu institución",
      items: [
        { q: "¿Ya funciona en otra institución?", a: "merahki Forlí es nuevo y tu institución sería de las primeras en usarlo. El LMS merahki.ai, que ya está en uso, muestra el avance y señala quién se atrasa. merahki Forlí agrega la razón de cada alerta, la ficha y el mensaje. Puedes probar el demo con datos de ejemplo." },
        { q: "¿En qué se diferencia del seguimiento del LMS merahki.ai?", a: "El LMS muestra el avance y señala quién se atrasa. merahki Forlí explica la razón, reúne la historia completa en un CRM y prepara el mensaje." },
        { q: "¿Los mensajes salen solos?", a: "No. merahki Forlí prepara el mensaje y una persona del equipo lo aprueba antes de enviarlo." },
        { q: "¿Quién hace el seguimiento, nuestro equipo o merahki.ai?", a: "Lo hace tu equipo de tutores, o merahki.ai como parte de la operación del programa. La propuesta dice quién se encarga de cada cosa." },
        { q: "¿Funciona con nuestro LMS y nuestro CRM?", a: "Sí, con los que permitan la conexión. En el primer mes revisamos con tu equipo de tecnología qué datos entrega cada sistema. La conexión con el CRM se agrega después del LMS." },
        { q: "¿Cómo se protegen los datos de los estudiantes?", a: "Tratamos los datos personales según la Ley 1581 de 2012 de Colombia. Cada rol ve solo lo que le corresponde." },
        { q: "¿Cuánto toma la implementación?", a: "Tres meses desde la fecha de inicio que acordamos en la propuesta. En el primero revisamos tus procesos y en el segundo un grupo piloto prueba la primera versión. En el tercero pasa a la operación diaria." },
        { q: "¿Cuánto cuesta merahki Forlí?", a: "Es una suscripción mensual que empieza en el tercer mes, con el seguimiento en producción. Ese valor y el de la implementación van en la propuesta, y dependen del número de estudiantes, las integraciones y quién hace el seguimiento." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso con merahki Forlí es ver el demo en una reunión",
    texto: "Nos cuentas cuántos estudiantes tienes, en qué LMS y quién les hace seguimiento hoy. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Recorres el demo con datos de ejemplo." },
      { title: "Implementación en tres meses", desc: "Procesos, grupo piloto y producción." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
