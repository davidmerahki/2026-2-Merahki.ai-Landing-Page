import type { Pagina } from "./types";

// Ecosistema de productos de merahki.ai (14-dic-2026). El recorrido de seis pasos y las tarjetas de producto salen de
// src/content/ecosistema.ts. Arquitectura: una tarjeta por producto y la misma estructura en cada página.
// merahki Vasari se sumó el 16-dic-2026. Desde el 17-dic-2026 (David) va de cuarto, en el orden de los demos: Tiziano, Durero, Forlí y Vasari.
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "ecosistema",
  lang: "es",
  path: "/es/ecosistema",
  altPath: "/ecosystem",
  seo: {
    title: "Ecosistema de productos para instituciones educativas | merahki.ai",
    description: "merahki Tiziano responde, merahki Durero inscribe, merahki Forlí hace seguimiento y merahki Vasari crea el curso con tus documentos. Se conectan con tu LMS, tu CRM y las credenciales verificables de POK.",
  },
  hero: {
    kicker: "Ecosistema de productos",
    titulo: "Atiende, inscribe, acompaña y certifica a cada estudiante, desde su primera pregunta hasta su credencial",
    subtitulo: "merahki.ai es un ecosistema de cuatro productos para instituciones educativas. merahki Tiziano responde, merahki Durero inscribe, merahki Forlí hace seguimiento y merahki Vasari crea el curso con tus documentos. Se conectan con tu LMS y puedes empezar por uno solo.",
    puntos: ["Agente de inteligencia artificial", "E-commerce de tu oferta académica", "Seguimiento del estudiante", "Cursos a partir de tus documentos", "Credenciales verificables con POK"],
    transicion: { texto: "Ver los demos", href: "#demos" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Cada paso del estudiante queda en un sistema distinto y nadie lo ve completo",
      remate: "Tu equipo responde por los cupos, la permanencia y los ingresos, y arma a mano la historia de cada estudiante. Una persona que quiso estudiar no debería perderse porque nadie le contestó a tiempo.",
      items: [
        { titulo: "La pregunta se queda en un chat", texto: "Quien preguntó por un programa a las nueve de la noche recibe respuesta al otro día, o no la recibe." },
        { titulo: "La inscripción depende de correos", texto: "El pago, el comprobante y la matrícula pasan por personas distintas, y cada cupo toma días en confirmarse." },
        { titulo: "El atraso se ve con el curso cerrado", texto: "El informe muestra quién no terminó cuando ya no hay tiempo de ayudarle." },
        { titulo: "El curso nuevo tarda meses", texto: "Lo que debe enseñar ya está en los documentos de tus docentes, pero volverlo un curso virtual hace fila detrás de otros proyectos." },
      ],
    },
    {
      t: "ruta",
      id: "recorrido",
      kicker: "El recorrido completo",
      titulo: "Seis pasos llevan a una persona de su primera pregunta a su siguiente programa",
      texto: "Cada paso tiene una pieza que lo resuelve.",
    },
    {
      t: "productos",
      id: "productos",
      kicker: "Los cuatro productos",
      titulo: "merahki Tiziano atiende, merahki Durero vende, merahki Forlí hace seguimiento y merahki Vasari crea el curso",
      productos: ["tiziano", "durero", "forli", "vasari"],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Tu institución ve a cada estudiante completo y tiene la primera versión de un curso en horas",
      cabecera: ["Hoy", "Con el ecosistema merahki.ai"],
      filas: [
        ["Un curso nuevo tarda meses en salir", "La primera versión sale en horas, a partir de tus documentos"],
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
      titulo: "merahki.ai también diseña el curso, pone la plataforma y certifica con POK",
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
      id: "implementacion",
      kicker: "El plan",
      titulo: "Empiezas con una reunión de 30 minutos y el producto queda en producción en el tercer mes",
      items: [
        { nivel: "Hoy", titulo: "Agenda una reunión de 30 minutos", texto: "Nos cuentas cómo llega, se inscribe y estudia hoy una persona en tu institución, y recorres los demos." },
        { nivel: "Meses 1 y 2", titulo: "Prueba el producto con un grupo piloto", texto: "Revisamos tus procesos, conectamos tus sistemas y un grupo de tu institución usa la primera versión con datos reales." },
        { nivel: "Mes 3", titulo: "Ábrelo a toda tu institución", texto: "El producto sale a producción, tu equipo recibe la capacitación y comienza la suscripción mensual." },
      ],
    },
    {
      t: "nota",
      titulo: "Puedes empezar por un solo producto",
      html: "La institución escoge lo que necesita. Los demás productos se suman después, cada uno con su propio plan de tres meses.",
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
        { q: "¿Los cuatro productos ya funcionan en otra institución?", a: "Sí, este tipo de capacidades ya funcionan en diferentes instituciones. Los cuatro productos son nuevos, y serías una de las primeras instituciones en usarlos. Puedes ver los demos con datos de ejemplo." },
        { q: "¿Podemos empezar por un solo producto?", a: "Sí, la institución escoge lo que necesita. Cada producto resuelve un paso del recorrido y los demás se pueden sumar después." },
        { q: "¿Tenemos que cambiar nuestro LMS o nuestro CRM?", a: "No. Los productos se conectan con los sistemas que tu institución ya tiene, si permiten la conexión. En el primer mes la revisamos con tu equipo de tecnología." },
        { q: "¿Qué hace POK en el ecosistema?", a: "Emite la credencial verificable cuando la persona aprueba. merahki.ai es la mesa global de servicios de POK." },
        { q: "¿Quién pone el contenido de los programas?", a: "Tu institución. Entrega el material y sus expertos lo validan. merahki.ai hace el diseño instruccional y la producción. Con merahki Vasari, tu propio equipo arma la primera versión del curso a partir de esos documentos." },
        { q: "¿Cuánto toma la implementación?", a: "Tres meses por producto, desde la fecha de inicio que acordamos en la propuesta. En el primero revisamos tus procesos y en el segundo un grupo piloto prueba la primera versión. En el tercero sale a producción." },
        { q: "¿Hay un producto para empresas?", a: "Sí. merahki Mantegna es la plataforma de entrenamiento en realidad virtual con inteligencia artificial para equipos de empresas. Tiene su propia página en el menú Productos." },
        { q: "¿Cuánto cuesta?", a: "Cada producto es una suscripción mensual que empieza en el tercer mes, cuando sale a producción. Ese valor y el de la implementación van en la propuesta, y dependen de los productos y las integraciones." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "Agenda 30 minutos y recorre los demos con alguien de nuestro equipo",
    texto: "Nos cuentas cómo crean hoy sus cursos y cómo llega, se inscribe y estudia una persona en tu institución. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Recorres los demos con datos de ejemplo." },
      { title: "Implementación en tres meses", desc: "Procesos, grupo piloto y producción." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
