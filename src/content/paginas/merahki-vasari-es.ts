import type { Pagina } from "./types";

// merahki Vasari, el cuarto producto del ecosistema: la institución sube sus documentos y recibe el curso virtual hecho con
// el merahki model. Copy del 25-dic-2026: el título dice el resultado, el subtítulo dice qué es, y siguen problema, plan y demo.
// Hacia afuera no se nombra ninguna otra herramienta ni de dónde sale el nombre.
// «Por proyecto» va en las funciones que dependen de los sistemas de cada institución (regla «Cómo se cuenta hacia afuera»).
// La implementación sigue el plan de tres meses de los otros tres productos (fee inicial y mensualidad desde el mes 3).
// La página del ecosistema lee por posición las filas 0, 1 y 3 de la tabla: las nuevas van al final.
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "merahki-vasari",
  lang: "es",
  path: "/es/merahki-vasari",
  altPath: "/merahki-vasari",
  seo: {
    title: "merahki Vasari: cursos virtuales a partir de tus documentos | merahki.ai",
    description: "Plataforma de inteligencia artificial que convierte los documentos de tu universidad o empresa en un curso virtual por competencias, listo para que tu experto lo revise y lo publiques en tu LMS.",
  },
  servicio: { nombre: "merahki Vasari", tipo: "Creación de cursos virtuales con inteligencia artificial", audiencia: "Universidades y empresas" },
  hero: {
    kicker: "merahki Vasari",
    titulo: "Crea un curso virtual con los documentos que ya tienes, en cuestión de horas",
    subtitulo: "merahki Vasari es la plataforma de inteligencia artificial que arma el curso con tus programas, presentaciones y grabaciones. Tu experto lo revisa, lo aprueba y lo publicas en tu LMS.",
    puntos: ["Cada lección muestra su fuente", "Tu experto aprueba antes de publicar", "Funciona con tu LMS"],
    demo: "vasari",
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Tu institución ya tiene el conocimiento, pero convertirlo en un curso virtual tarda meses",
      texto: "Mientras el curso no sale, tus estudiantes y clientes lo buscan en otra parte.",
      remate: "Y tú respondes por una oferta que no crece al ritmo que te piden. Lo que tu institución sabe no debería tardar meses en llegar a quien lo necesita.",
      items: [
        { titulo: "El conocimiento se queda en carpetas", texto: "Programas, presentaciones, manuales y grabaciones de clase ya existen, pero nadie los ha convertido en un curso." },
        { titulo: "El curso depende del tiempo de tu experto", texto: "Sabe del tema, pero diseñar resultados de aprendizaje, actividades y evaluación le toma semanas que no tiene." },
        { titulo: "Nadie firma un curso que no puede verificar", texto: "Un chat de inteligencia artificial escribe rápido, pero no dice de dónde sacó cada afirmación. Tu experto termina revisando todo desde cero." },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Tu experto pasa de diseñar desde cero a revisar un curso ya armado",
      cabecera: ["Hoy", "Con merahki Vasari"],
      filas: [
        ["El curso empieza en una hoja en blanco y tarda meses", "Subes tus documentos y en horas tienes la primera versión del curso"],
        ["No se sabe de dónde salió cada contenido", "Cada lección dice de qué documento y de qué página sale"],
        ["Lo que falta se rellena como se pueda", "Lo que no está en tus documentos aparece como «Falta en tus documentos» y lo completa tu experto"],
        ["Cada curso se diseña a su manera", "Todos se diseñan por competencias, con resultados de aprendizaje, evidencias y rúbrica"],
        ["Los cursos pendientes se acumulan en una lista de espera", "Tu equipo publica más cursos con los mismos expertos"],
      ],
    },
    {
      t: "ruta",
      kicker: "Después de crear el curso",
      titulo: "El curso que crea merahki Vasari entra al recorrido completo de tus estudiantes",
      texto: "merahki Tiziano lo recomienda, merahki Durero lo vende, merahki Forlí muestra cómo va cada cohorte y POK lo certifica.",
    },
    {
      t: "funciones",
      id: "funciones",
      kicker: "Funciones",
      titulo: "merahki Vasari recibe tus documentos, diseña el curso y lo deja listo para tu LMS",
      texto: "Contigo definimos cuáles entran en la primera versión. Las que dependen de los sistemas de tu institución van marcadas «Por proyecto».",
      columnas: 3,
      items: [
        { titulo: "Recibe tus documentos", texto: "Subes el material que ya tienes, del tipo que sea.", puntos: ["PDF, Word, PowerPoint y Excel", "Videos y audios de clase", "Enlaces de Google Drive o SharePoint"] },
        { titulo: "Pregunta lo que falta", texto: "Antes de diseñar, te pregunta a quién va el curso y qué debe saber hacer la persona al terminar. También las horas, el nivel, el idioma y el tipo de curso.", puntos: ["Curso corto o microcredencial", "Inducción o curso para clientes"] },
        { titulo: "Diseño por competencias", texto: "El curso sigue el merahki model: competencia, resultados de aprendizaje de saber, hacer y ser, y evidencias con rúbrica. Se alinea con los marcos de ocupaciones y cualificaciones de Colombia (CUOC y MNC)." },
        { titulo: "Lecciones y actividades", texto: "Cada lección llega en texto, presentación, video y resumen en audio. La persona practica con actividades interactivas.", puntos: ["Preguntas y arrastrar y soltar", "Escenarios ramificados y tarjetas de repaso", "Práctica de conversación con IA", "Versión en inglés del mismo curso"] },
        { titulo: "Cada pieza muestra su fuente", texto: "La lección dice de qué documento y de qué página sale. Si actualizas un documento, merahki Vasari marca qué lecciones quedaron desactualizadas." },
        { titulo: "Tu experto aprueba", texto: "El experto edita cualquier pieza, comenta y aprueba cada módulo. Nada se publica sin su aprobación.", puntos: ["Biblioteca de cursos con permisos por rol"] },
        { titulo: "Se publica donde quieras", etiqueta: "Por proyecto", texto: "El curso sale con el logo, los colores y el tono de tu institución, en el LMS que ya tienes o con un enlace.", puntos: ["SCORM o xAPI para cualquier LMS", "LMS merahki.ai", "Enlace"] },
        { titulo: "Credencial verificable con POK", etiqueta: "Por proyecto", texto: "Cuando la persona aprueba la evaluación, POK emite su credencial verificable." },
        { titulo: "Privacidad de tus documentos", texto: "Quedan en la cuenta de tu institución y se usan solo para armar sus cursos. La propuesta dice por escrito qué proveedor de inteligencia artificial se usa y su compromiso de no entrenar con ellos." },
      ],
    },
    {
      t: "pasos",
      id: "implementacion",
      kicker: "Implementación en tres meses",
      titulo: "merahki Vasari sale a producción en el tercer mes, después de una prueba piloto",
      items: [
        { nivel: "Mes 1", titulo: "Levantamiento de procesos", texto: "Revisamos con tu equipo cómo se diseñan hoy los cursos, qué tipos de curso necesitan, quién los aprueba y dónde se publican. Queda lista la marca de tu institución." },
        { nivel: "Mes 2", titulo: "Primera versión con un grupo piloto", texto: "Un grupo de expertos sube sus documentos y crea sus primeros cursos. Revisamos con ellos cada curso y ajustamos lo que encuentren." },
        { nivel: "Mes 3", titulo: "Producción", texto: "merahki Vasari queda abierto para los equipos que crean cursos. Tu equipo recibe la capacitación y comienza la suscripción mensual." },
      ],
    },
    {
      t: "nota",
      titulo: "Si prefieres que nuestro equipo haga el curso",
      html: `<a ${A} href="/es/merahki-learn">merahki learn</a> es el servicio en el que nuestro equipo diseña y produce el programa contigo. Parte del indicador que quieres mover, pasa por cinco aprobaciones y toma unas ocho semanas. Con merahki Vasari, tu propio equipo tiene la primera versión del curso en horas. Los dos trabajan con el merahki model.`,
    },
    {
      t: "cifras",
      kicker: "El método detrás",
      titulo: "merahki Vasari diseña con el método de un equipo con más de 20.000 horas producidas",
      items: [
        { valor: "+20.000", etiqueta: "horas de formación producidas por merahki.ai", fuente: "Proyectos de merahki.ai, 2018 a 2026" },
        { valor: "7", etiqueta: "fases del merahki model, de la planeación a la medición", fuente: "merahki model", href: "/es/merahki-model" },
        { valor: "38", etiqueta: "organizaciones de 8 países han trabajado con merahki.ai", fuente: "Casos de merahki.ai", href: "/es/case-studies" },
      ],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas preguntas ayudan a decidir si merahki Vasari le sirve a tu institución",
      items: [
        { q: "¿Ya funciona en otra institución?", a: "merahki Vasari es nuevo, y tu institución sería de las primeras en usarlo. El método con el que diseña sí tiene trayectoria: es el merahki model. Con él, nuestro equipo ha producido más de 20.000 horas de formación." },
        { q: "¿Qué documentos necesito para empezar?", a: "Los que ya tienes: el programa del curso, presentaciones, manuales o grabaciones de clase. Si falta algo, merahki Vasari te lo pregunta o lo marca para que tu experto lo complete." },
        { q: "¿merahki Vasari escribe el contenido del curso?", a: "No. El contenido sale de los documentos de tu institución, y cada lección dice de cuál y de qué página. Lo que el curso necesita y no está en tus documentos se marca como «Falta en tus documentos», y lo completa tu experto." },
        { q: "¿En qué se diferencia de merahki learn?", a: "merahki learn es el servicio que opera nuestro equipo y toma unas ocho semanas. merahki Vasari es la herramienta que usa tu propio equipo para tener la primera versión del curso en horas." },
        { q: "¿Funciona con nuestro LMS?", a: "Sí. El curso sale en SCORM o xAPI, que reciben la mayoría de los LMS, o se publica en el LMS merahki.ai. En el primer mes revisamos con tu equipo de tecnología cómo se publica en el tuyo." },
        { q: "¿Qué pasa con nuestros documentos?", a: "Quedan en la cuenta de tu institución y sirven únicamente para armar sus cursos. Cada rol ve lo que le corresponde. merahki Vasari está diseñado para que ningún modelo de inteligencia artificial se entrene con ellos. La propuesta dice por escrito qué proveedor se usa y su compromiso de no hacerlo." },
        { q: "Si el curso sale en horas, ¿por qué la implementación toma tres meses?", a: "Las horas son lo que tarda merahki Vasari en armar un curso. Los tres meses son para dejarlo listo en tu institución. En el primero revisamos cómo diseñan hoy, en el segundo un grupo de expertos crea sus cursos y en el tercero se abre a todos." },
        { q: "¿Cuánto cuesta merahki Vasari?", a: "Es una suscripción mensual que empieza en el tercer mes, con la herramienta en producción. Ese valor y el de la implementación van en la propuesta, y dependen del número de cursos, los equipos que lo usan y las integraciones." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso con merahki Vasari es ver el demo en una reunión",
    texto: "Nos cuentas qué cursos necesitas, qué documentos tienes y en qué LMS publicas. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Recorres el demo con datos de ejemplo." },
      { title: "Implementación en tres meses", desc: "Procesos, grupo piloto y producción." },
      { title: "Propuesta a la medida", desc: "Alcance, cronograma y forma de pago por escrito." },
    ],
  },
};
