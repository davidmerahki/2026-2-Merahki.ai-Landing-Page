import type { Pagina } from "./types";

// merahki Vasari (16-dic-2026), el cuarto producto del ecosistema: la institución sube sus documentos y recibe el curso
// virtual hecho con el merahki model. Título, subtítulo, funciones y diferencias salen del README del ecosistema, sección
// «4. merahki Vasari», tal cual. Hacia afuera no se nombra ninguna otra herramienta ni de dónde sale el nombre.
// «Por proyecto» va en las funciones que dependen de los sistemas de cada institución (regla «Cómo se cuenta hacia afuera»).
// La implementación sigue el plan de tres meses de los otros tres productos (fee inicial y mensualidad desde el mes 3).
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
    titulo: "merahki Vasari es la plataforma de inteligencia artificial para universidades y empresas que quieren convertir sus documentos en un curso virtual en cuestión de horas",
    subtitulo: "Subes tus documentos, dices a quién va el curso y qué debe saber hacer la persona al terminar, y recibes el curso con diseño por competencias, lecciones, actividades interactivas, evaluación y credencial, listo para que tu experto lo revise y lo publiques en tu LMS.",
    puntos: ["Cada lección dice de qué documento sale", "Diseño por competencias", "Tu experto aprueba antes de publicar", "Se publica en tu LMS"],
    demo: "vasari",
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Un curso virtual tarda meses en salir, aunque lo que debe enseñar ya está en los documentos de tu institución",
      items: [
        { titulo: "El conocimiento está en documentos sueltos", texto: "Programas, presentaciones, manuales y grabaciones de clase quedan en carpetas distintas, y nadie los ha convertido en un curso." },
        { titulo: "El experto no tiene semanas para diseñar", texto: "Sabe del tema, pero armar los resultados de aprendizaje, las actividades y la evaluación le toma un tiempo que no tiene." },
        { titulo: "Cada curso sale distinto", texto: "Cada facultad o área diseña a su manera, y no es fácil saber qué competencia desarrolla cada curso." },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Tu experto recibe el curso armado con tus documentos para revisarlo y aprobarlo",
      cabecera: ["Hoy", "Con merahki Vasari"],
      filas: [
        ["El curso empieza en una hoja en blanco y tarda meses", "Subes tus documentos y en horas tienes la primera versión del curso"],
        ["No se sabe de dónde salió cada contenido", "Cada lección dice de qué documento y de qué página sale"],
        ["Lo que falta se rellena como se pueda", "Lo que no está en tus documentos aparece como «Falta en tus documentos» y lo completa tu experto"],
        ["Cada curso se diseña a su manera", "Todos se diseñan por competencias, con resultados de aprendizaje, evidencias y rúbrica"],
      ],
    },
    {
      t: "fila",
      id: "demo",
      kicker: "El demo",
      titulo: "El demo muestra cómo un curso de Power BI sale de los documentos de la docente",
      texto: "La docente sube su programa, dos presentaciones, la grabación de una clase y un archivo de datos de práctica. merahki Vasari pregunta lo que falta, arma el curso y la docente lo aprueba antes de publicarlo.",
      puntos: [
        "Cada lección muestra de qué documento sale",
        "Lo que falta aparece marcado como «Falta en tus documentos»",
        "En el demo, el armado va acelerado y la pantalla lo dice",
      ],
      demo: "vasari",
    },
    {
      t: "ruta",
      kicker: "Después de crear el curso",
      titulo: "El curso que crea merahki Vasari sigue el recorrido completo: merahki Tiziano lo recomienda, merahki Durero lo vende, merahki Forlí acompaña a cada estudiante y POK lo certifica",
      texto: "merahki Vasari trabaja antes del primer paso. El curso se publica en tu LMS o en el LMS merahki.ai, y desde ahí lo usan los demás productos.",
    },
    {
      t: "funciones",
      id: "funciones",
      kicker: "Funciones",
      titulo: "merahki Vasari recibe tus documentos, diseña el curso por competencias y lo deja listo para tu LMS",
      texto: "Contigo definimos cuáles entran en la primera versión, y las demás se agregan después. Las que dependen de los sistemas de tu institución van marcadas «Por proyecto».",
      columnas: 3,
      items: [
        { titulo: "Recibe tus documentos", texto: "Subes el material que ya tienes, del tipo que sea.", puntos: ["PDF, Word, PowerPoint y Excel", "Videos y audios de clase", "Enlaces de Google Drive o SharePoint"] },
        { titulo: "Pregunta lo que falta", texto: "Antes de diseñar, te pregunta a quién va el curso, qué debe saber hacer la persona al terminar, cuántas horas tiene, el nivel y el idioma. También puedes escoger un tipo de curso.", puntos: ["Curso corto o microcredencial", "Inducción o curso para clientes"] },
        { titulo: "Diseño por competencias", texto: "El curso sigue el merahki model: competencia, resultados de aprendizaje de saber, hacer y ser, y alineación con la CUOC o el MNC." },
        { titulo: "Evidencias y evaluación", texto: "Cada resultado de aprendizaje tiene su evidencia de desempeño, con rúbrica y evaluación." },
        { titulo: "Lecciones en varios formatos", texto: "Cada lección llega con lo que necesita para aprenderse.", puntos: ["Texto y presentación", "Video con presentador o narración", "Resumen en audio"] },
        { titulo: "Actividades interactivas", texto: "La persona practica lo que aprende en cada módulo.", puntos: ["Preguntas y arrastrar y soltar", "Escenarios ramificados y tarjetas de repaso", "Práctica de conversación con IA"] },
        { titulo: "Cada pieza muestra su fuente", texto: "La lección dice de qué documento y de qué página sale. Lo que falta aparece como «Falta en tus documentos» para que lo complete tu experto." },
        { titulo: "Tu experto aprueba", texto: "El experto edita cualquier pieza, comenta y aprueba cada módulo. Nada se publica sin su aprobación." },
        { titulo: "La marca de tu institución", etiqueta: "Por proyecto", texto: "El curso sale con el logo, los colores y el tono de tu institución." },
        { titulo: "Se publica donde quieras", etiqueta: "Por proyecto", texto: "Lo publicas en el LMS que ya tienes o lo compartes con un enlace.", puntos: ["SCORM o xAPI para cualquier LMS", "LMS merahki.ai", "Enlace"] },
        { titulo: "Credencial verificable con POK", etiqueta: "Por proyecto", texto: "Cuando la persona aprueba la evaluación, POK emite su credencial verificable." },
        { titulo: "Versión en inglés", texto: "El mismo curso, en inglés, para tus programas internacionales." },
        { titulo: "Avisa cuando cambia un documento", texto: "Si actualizas un documento, merahki Vasari marca qué lecciones quedaron desactualizadas." },
        { titulo: "Biblioteca de cursos", texto: "Todos los cursos de tu institución en un solo lugar, con permisos por rol." },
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
      titulo: "merahki Vasari diseña con el merahki model, el método del equipo que ha producido más de 20.000 horas de formación desde 2018",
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
        { q: "¿Ya funciona en otra institución?", a: "Sí, este tipo de capacidades ya funcionan en diferentes instituciones. merahki Vasari es nuevo, y serías una de las primeras instituciones en usarlo. Puedes ver el demo con datos de ejemplo." },
        { q: "¿merahki Vasari escribe el contenido del curso?", a: "No. El contenido sale de los documentos de tu institución, y cada lección dice de cuál y de qué página. Lo que el curso necesita y no está en tus documentos se marca como «Falta en tus documentos», y lo completa tu experto." },
        { q: "¿El curso se publica solo?", a: "No. Tu experto revisa, edita y aprueba cada módulo, y el curso se publica cuando todos están aprobados." },
        { q: "¿En qué se diferencia de merahki learn?", a: "merahki learn es el servicio que opera nuestro equipo y toma unas ocho semanas. merahki Vasari es la herramienta que usa tu propio equipo para tener la primera versión del curso en horas. Si quieres el programa completo con nuestro equipo, pasas a merahki learn." },
        { q: "¿Funciona con nuestro LMS?", a: "Sí. El curso sale en SCORM o xAPI, que reciben la mayoría de los LMS, o se publica en el LMS merahki.ai. En el primer mes revisamos con tu equipo de tecnología cómo se publica en el tuyo." },
        { q: "¿Qué pasa con nuestros documentos?", a: "Quedan en la cuenta de tu institución, sirven únicamente para armar sus cursos y cada rol ve lo que le corresponde. merahki Vasari está diseñado para que ningún modelo de inteligencia artificial se entrene con ellos. La propuesta dice por escrito qué proveedor se usa y su compromiso de no hacerlo." },
        { q: "Si el curso sale en horas, ¿por qué la implementación toma tres meses?", a: "Las horas son lo que tarda merahki Vasari en armar un curso. Los tres meses son para dejarlo listo en tu institución: en el primero revisamos cómo diseñan hoy, en el segundo un grupo de expertos crea sus primeros cursos y en el tercero queda abierto para todos." },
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
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
