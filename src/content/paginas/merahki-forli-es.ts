import type { Pagina } from "./types";

// merahki Forlí. Desde el 25-dic-2026 (David) es el tablero de la oferta académica para la dirección de educación continua:
// cada indicador entra si cambia una decisión y la navegación va de la institución al estudiante. Antes era el seguimiento
// diario del tutor; la lista del día, los roles, el editor de reglas, el registro y los informes en Excel ya no se prometen.
// Las cifras del demo son de ejemplo: no se presentan como resultados.

export const pagina: Pagina = {
  clave: "merahki-forli",
  lang: "es",
  path: "/es/merahki-forli",
  altPath: "/merahki-forli",
  seo: {
    title: "merahki Forlí: tablero de la oferta académica | merahki.ai",
    description: "Decide qué programas crecen, cuáles se ajustan y cuáles se cierran. merahki Forlí reúne ingresos, margen, demanda y avance, y llega hasta el estudiante en riesgo.",
  },
  servicio: { nombre: "merahki Forlí", tipo: "Tablero de la oferta académica", audiencia: "Instituciones educativas" },
  hero: {
    kicker: "merahki Forlí · Tablero de oferta académica",
    titulo: "Decide qué programas crecen, cuáles se ajustan y cuáles se cierran",
    subtitulo: "merahki Forlí es el tablero de la oferta académica para la dirección de educación continua. Va de la institución al portafolio, al curso, a la cohorte y al estudiante en riesgo.",
    puntos: ["Cada indicador dice qué decisión ayuda a tomar", "De la institución al estudiante", "Riesgo de deserción con una regla escrita", "Mapa de estudiantes por país y ciudad"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/for-tab-institucion.webp", alt: "Tablero de ejemplo de la dirección de educación continua: seis indicadores de la institución y los asuntos que necesitan una decisión", pie: "Datos de ejemplo de una universidad ficticia." },
    demo: "forli",
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Los datos de la oferta están en varios sistemas y la decisión se toma a ojo",
      items: [
        { titulo: "Nadie sabe qué programa deja margen", texto: "Los ingresos están en tesorería, los inscritos en el e-commerce y el avance en el LMS. Cruzarlos toma días de hojas de cálculo." },
        { titulo: "Se abren cohortes que no cubren costos", texto: "El punto de equilibrio se calcula una vez, al diseñar el programa. Después nadie lo compara con los inscritos de hoy." },
        { titulo: "Cada quien entiende «en riesgo» a su manera", texto: "Sin una regla escrita, la lista de estudiantes que van mal cambia según quién la arme." },
        { titulo: "El informe llega cuando el curso ya cerró", texto: "Cuando la dirección ve quién no terminó, ya no queda tiempo de llamar a esa persona." },
      ],
      remate: "La dirección de educación continua debería decidir con los datos de hoy. merahki Forlí pone cada indicador junto a la decisión que ayuda a tomar.",
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "La dirección decide con los datos de hoy, de la institución al estudiante",
      cabecera: ["Hoy", "Con merahki Forlí"],
      filas: [
        ["Los ingresos, los inscritos y el avance están en sistemas distintos", "Un tablero los reúne y va de la institución al estudiante"],
        ["El informe trae decenas de cifras", "Cada indicador entra solo si cambia una decisión, y dice cuál"],
        ["Cada persona entiende «en riesgo» a su manera", "La regla está escrita: con dos de tres señales, el estudiante se marca"],
        ["Se sabe cuántas personas terminaron", "Se ve quién terminó y todavía no tiene su credencial de POK"],
      ],
    },
    {
      t: "fila",
      id: "demo",
      kicker: "El demo",
      titulo: "El demo recorre el tablero de una universidad de ejemplo, de la institución a una estudiante",
      texto: "En el ejemplo hay 17 programas abiertos y 1.500 estudiantes activos. El tablero muestra qué programas tienen demanda y margen, y qué cohortes no cubren sus costos.",
      puntos: [
        "Cada círculo de la matriz es un programa, con su demanda, su margen y sus ingresos",
        "La cohorte actual se compara con las cuatro anteriores",
        "Valeria aparece en riesgo: lleva 7 días sin entrar y debe una evaluación",
      ],
      medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/for-tab-portafolio.webp", alt: "Matriz de ejemplo del portafolio: cada círculo es un programa, ubicado por inscritos y margen de contribución", pie: "Datos de ejemplo de una universidad ficticia." },
      invertir: true,
      demo: "forli",
    },
    {
      t: "ruta",
      kicker: "El recorrido del estudiante",
      titulo: "merahki Forlí reúne los datos de todo el recorrido y avisa cuando una persona está en riesgo",
      activos: [4],
    },
    {
      t: "funciones",
      id: "funciones",
      kicker: "Funciones",
      titulo: "merahki Forlí ordena los indicadores en seis vistas, de la institución al estudiante",
      texto: "Contigo definimos cuáles entran en la primera versión, según los datos que tu institución ya tiene. Las demás se agregan después.",
      columnas: 3,
      items: [
        { titulo: "Institución", texto: "Cuánto pesa educación continua en los ingresos y cómo va frente a la meta del año.", puntos: ["Oferta abierta frente a corporativa", "Concentración en pocos clientes"] },
        { titulo: "Portafolio", texto: "Una matriz ubica cada programa por demanda, margen e ingresos, para decidir cuál crece y cuál se rediseña.", puntos: ["Margen de contribución por programa", "Habilidades que enseñas frente a las que pide el mercado"] },
        { titulo: "Comercial y caja", texto: "El embudo de lead a inscrito y a pagado, por programa y por canal, junto al recaudo y la cartera.", puntos: ["Inscritos frente al punto de equilibrio", "Costo por inscrito"] },
        { titulo: "Curso y cohorte", texto: "Una fila por cohorte muestra si el curso mejora o se desgasta.", puntos: ["Inscritos y finalización", "Certificados con POK, NPS y margen"] },
        { titulo: "Estudiante en riesgo", texto: "La cohorte actual lista a cada persona con su avance y su estado: al día, en riesgo o certificado. merahki Forlí propone el mensaje y una persona lo aprueba." },
        { titulo: "Mapa", texto: "Estudiantes activos por país y, al hacer clic, por ciudad, con los cursos que se toman allí." },
      ],
    },
    {
      t: "pasos",
      id: "como-funciona",
      kicker: "Cómo funciona",
      titulo: "merahki Forlí se navega de lo general a lo particular, en cuatro pasos",
      texto: "El demo que está justo debajo recorre estos pasos con una universidad de ejemplo.",
      items: [
        { nivel: "Paso 1", titulo: "La institución", texto: "La dirección ve cómo va educación continua frente a su meta y qué asuntos necesitan una decisión." },
        { nivel: "Paso 2", titulo: "El portafolio", texto: "Una matriz muestra qué programas tienen demanda y margen. Un clic abre el programa." },
        { nivel: "Paso 3", titulo: "El curso y su cohorte", texto: "La cohorte actual aparece junto a las anteriores, y la lista de estudiantes dice quién está en riesgo." },
        { nivel: "Paso 4", titulo: "El estudiante", texto: "Su página muestra las tres señales de riesgo y el mensaje propuesto, que una persona de tu equipo aprueba." },
      ],
    },
    {
      t: "pasos",
      id: "implementacion",
      kicker: "Implementación en tres meses",
      titulo: "merahki Forlí sale a producción en el tercer mes, después de una prueba piloto",
      items: [
        { nivel: "Mes 1", titulo: "Levantamiento de procesos", texto: "Revisamos con la dirección qué decisiones toma y con qué datos. Acordamos los indicadores, la regla de riesgo y los accesos a cada sistema." },
        { nivel: "Mes 2", titulo: "Primera versión con un grupo de programas", texto: "Conectamos los datos de algunos programas. La dirección usa el tablero en sus reuniones y ajustamos lo que encuentre." },
        { nivel: "Mes 3", titulo: "Producción", texto: "El tablero cubre toda la oferta. Tu equipo recibe la capacitación y comienza la suscripción mensual." },
      ],
    },
    {
      t: "nota",
      titulo: "Qué se agrega después",
      html: "Los indicadores que dependen de fuentes externas, como las habilidades que pide el mercado y la movilidad laboral de los egresados. También los mensajes por WhatsApp a estudiantes en riesgo y la conexión con tu CRM. Tu institución escoge el orden.",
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
        { q: "¿Ya funciona en otra institución?", a: "merahki Forlí es nuevo y tu institución sería de las primeras en usarlo. Puedes probar el demo con datos de ejemplo." },
        { q: "¿De dónde salen los datos?", a: "Del LMS, del sistema donde las personas se inscriben y pagan, y de POK para las credenciales. En el primer mes revisamos con tu equipo de tecnología qué datos entrega cada sistema. Un indicador sin fuente queda para después." },
        { q: "¿Cómo se define un estudiante en riesgo?", a: "Con una regla escrita, igual para todas las personas. En el demo son tres señales: 7 días o más sin entrar, 15 puntos o más bajo el ritmo esperado, o una evaluación vencida. Con dos de las tres, el estudiante se marca. Los umbrales se acuerdan con tu institución." },
        { q: "¿Los mensajes a estudiantes salen solos?", a: "No. merahki Forlí propone el mensaje y una persona del equipo lo aprueba antes de enviarlo." },
        { q: "¿En qué se diferencia de los informes del LMS?", a: "El LMS muestra el avance de cada curso. merahki Forlí lo cruza con los ingresos, el margen, los inscritos y las credenciales, y lo ordena por la decisión que ayuda a tomar." },
        { q: "¿Cómo se protegen los datos de los estudiantes?", a: "Tratamos los datos personales según la Ley 1581 de 2012 de Colombia." },
        { q: "¿Cuánto toma la implementación?", a: "Tres meses desde la fecha de inicio que acordamos en la propuesta. En el primero revisamos tus procesos y en el segundo la dirección prueba la primera versión con algunos programas. En el tercero el tablero cubre toda la oferta." },
        { q: "¿Cuánto cuesta merahki Forlí?", a: "Es una suscripción mensual que empieza en el tercer mes, con el tablero en producción. Ese valor y el de la implementación van en la propuesta, y dependen del número de programas y estudiantes y de las integraciones." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso con merahki Forlí es ver el demo en una reunión",
    texto: "Nos cuentas cuántos programas y estudiantes tienes y en qué sistemas están sus datos. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Recorres el demo con datos de ejemplo." },
      { title: "Implementación en tres meses", desc: "Procesos, grupo piloto y producción." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
