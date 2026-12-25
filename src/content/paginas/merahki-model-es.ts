import type { Pagina } from "./types";

// Página del merahki model (6-dic-2026, versión 2 con el marco de copy: StoryBrand para la página y lenguaje claro para
// cada frase). Reemplaza /es/methodology. Fuente: «🚀 merahki.ai/Sistema merahki model (fases, procesos y skills)/01 merahki
// model v2.md» y la sección merahki model de los homes. Excepción del marco: aquí el plan son las siete fases.
// Se conservan la V (nivel → fase que lo planea y fase que lo demuestra), la tabla de qué cuenta y qué no en cada nivel,
// las cuatro condiciones de un indicador de nivel 4 y la aclaración de que no hay afiliación con Kirkpatrick Partners.
// Marco: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)».
const V = "/home-universidades/video";
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "merahki-model",
  lang: "es",
  path: "/es/merahki-model",
  altPath: "/merahki-model",
  seo: {
    title: "merahki model: siete fases y cuatro niveles para formación que se mide | merahki.ai",
    description: "El merahki model planea cada programa desde el resultado que quieres mover y deja la evidencia de los cuatro niveles del Modelo Kirkpatrick: reacción, aprendizaje, comportamiento y resultados.",
  },
  hero: {
    kicker: "merahki model",
    titulo: "Demuestra qué cambió en el trabajo después de cada programa de formación",
    subtitulo: "El merahki model es la ruta de siete fases con la que planeamos, producimos y medimos tu programa. Acordamos contigo el resultado al principio, y cada fase deja la evidencia de un nivel del nuevo Modelo Kirkpatrick, que merahki.ai adaptó.",
    puntos: ["7 fases", "4 niveles de Kirkpatrick", "Un entregable por fase", "Credenciales verificables con POK"],
    medio: { tipo: "video", src: `${V}/home-loop-vertical-720.mp4`, poster: `${V}/home-loop-vertical-poster.webp`, alt: "Las siete fases del merahki model, de la planeación al informe de resultados", pie: "El merahki model en siete fases." },
    transicion: { texto: "Ver las siete fases", href: "#fases" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "El programa termina y nadie puede mostrar qué cambió en el trabajo",
      remate: "Tú sabes que el programa sirvió, pero no tienes con qué probarlo. La formación que cambia el trabajo de la gente debería poder demostrarlo.",
      items: [
        { titulo: "El informe cuenta aprobados", texto: "Al cierre reportas cuántos terminaron y cuántos aprobaron. Ese número no dice si alguien hace algo distinto en su trabajo." },
        { titulo: "El indicador se busca al final", texto: "Te piden el impacto cuando el curso ya cerró, y no hay una medición de antes para comparar." },
        { titulo: "La encuesta solo dice si gustó", texto: "La encuesta de satisfacción sale bien. Quien aprueba el presupuesto pregunta qué indicador se movió y nadie tiene la respuesta." },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Con el merahki model el resultado se acuerda al principio y se demuestra al final",
      cabecera: ["Hoy", "Con el merahki model"],
      filas: [
        ["Nadie acordó el indicador antes de empezar", "El indicador y su medición se acuerdan en la planeación (si se pacta)"],
        ["El curso se arma a partir de los temas", "El diseño parte de lo que la persona debe hacer distinto en su trabajo"],
        ["Sabes quién terminó cuando el curso ya cerró", "Cada semana sabes quién participa, quién avanza y quién se atrasa"],
        ["El informe final cuenta aprobados y encuestas", "El informe muestra cómo contribuyó el programa a tu indicador (si se pacta)"],
      ],
    },
    {
      t: "pasos",
      id: "plan",
      kicker: "El plan",
      titulo: "Tu primer programa con el merahki model empieza en tres pasos",
      items: [
        { titulo: "Agenda una reunión de 30 minutos", texto: "Nos cuentas qué resultado quieres mover y a quién quieres formar." },
        { titulo: "Aprueba el plan y el diseño", texto: "Acordamos el indicador, las competencias y la credencial, y tus expertos validan el diseño." },
        { titulo: "Recibe la evidencia cada semana y al cierre", texto: "Cada semana ves quién avanza, y el informe final muestra qué logró el programa." },
      ],
    },
    {
      t: "recorrido",
      id: "fases",
      kicker: "Las siete fases",
      titulo: "Cada fase entrega algo concreto y deja la evidencia de un nivel",
      texto: "Las fases 1 a 3 se hacen una vez por programa. Las fases 4 a 7 se repiten con cada cohorte.",
      pie: "Entregables de ejemplo de cada fase.",
      items: [
        { fase: "Fase 1 · Planea el nivel 4", titulo: "Planeación: del resultado esperado al plan", texto: "Definimos contigo qué quieres lograr, con quién, qué competencias, en qué formato y con qué credencial. Si quieres medir resultados, aquí acordamos el indicador y cómo se mide.", video: { src: "/home-universidades/video/fases/fase-1-720.mp4", poster: "/home-universidades/video/fases/fase-1-poster.webp", alt: "Entregable de la fase 1: el plan de la ruta. Parte de lo que pide el cliente, fija el resultado esperado y las conductas observables, y ordena el cronograma de 8 semanas. Datos de ejemplo." } },
        { fase: "Fase 2 · Planea los niveles 3 y 2", titulo: "Diseño: de las conductas a las rúbricas", texto: "Tu experto y nuestro diseñador instruccional parten de las conductas observables. De ellas salen la competencia, los resultados de aprendizaje, las actividades y las rúbricas.", video: { src: "/home-universidades/video/fases/fase-2-720.mp4", poster: "/home-universidades/video/fases/fase-2-poster.webp", alt: "Entregable de la fase 2: el syllabus del programa. La competencia se abre en resultados de aprendizaje de saber, hacer y ser, y cada módulo trae sus actividades y una rúbrica atada a esos resultados. Datos de ejemplo." } },
        { fase: "Fase 3 · Planea el nivel 1", titulo: "Virtualización: producción y montaje del programa", texto: "Producimos video, animación y experiencias interactivas con el material que entrega tu organización. Montamos el programa en tu LMS con sus reglas de finalización y su encuesta de utilidad.", video: { src: "/home-universidades/video/fases/fase-3-720.mp4", poster: "/home-universidades/video/fases/fase-3-poster.webp", alt: "Entregable de la fase 3: el curso publicado en el LMS, con la lección en video de la experta del programa, una práctica de arrastrar y soltar, un escenario ramificado y un reto de realidad aumentada en la oficina. Datos de ejemplo." } },
        { fase: "Fase 4 · Demuestra el nivel 1", titulo: "Operación: soporte pactado e informe semanal", texto: "Inscripciones, mesa de ayuda con tiempos pactados y un informe semanal de quién participa, quién avanza y quién se atrasa.", video: { src: "/home-universidades/video/fases/fase-4-720.mp4", poster: "/home-universidades/video/fases/fase-4-poster.webp", alt: "Entregable de la fase 4: el informe semanal de la cohorte, con participantes activos, en riesgo, utilidad percibida y avance, y el recordatorio por WhatsApp a quien se atrasa. Datos de ejemplo." } },
        { fase: "Fase 5 · Demuestra el nivel 2", titulo: "Credencial: certifica lo aprendido con evidencia", texto: "Los evaluadores califican cada entrega con la rúbrica. POK emite la credencial verificable con Open Badges 3.0 y W3C Verifiable Credentials.", video: { src: "/home-universidades/video/fases/fase-5-720.mp4", poster: "/home-universidades/video/fases/fase-5-poster.webp", alt: "Entregable de la fase 5: la credencial verificable emitida con POK, que certifica los resultados de aprendizaje del syllabus y se comparte y verifica en LinkedIn. Datos de ejemplo." } },
        { fase: "Fase 6 · Demuestra el nivel 3", titulo: "Mapa: las competencias que aplica cada persona", texto: "POK Skills Graphs suma las credenciales. Si se pacta, entre 30 y 90 días después un observador confirma qué conductas aplica la persona en su trabajo.", video: { src: "/home-universidades/video/fases/fase-6-720.mp4", poster: "/home-universidades/video/fases/fase-6-poster.webp", alt: "Entregable de la fase 6: el perfil de competencias de cada persona y, cuando se pacta, el seguimiento a 60 días en el que su jefe confirma las conductas observables. Datos de ejemplo." } },
        { fase: "Fase 7 · Demuestra el nivel 4", titulo: "Resultados: qué logró el programa y qué sigue", texto: "Si se pactó la medición, el informe cruza tu indicador con el avance de las personas. Muestra cómo contribuyó el programa y propone la siguiente formación.", video: { src: "/home-universidades/video/fases/fase-7-720.mp4", poster: "/home-universidades/video/fases/fase-7-poster.webp", alt: "Ejemplo del informe de la fase 7 cuando se pacta la medición de resultados: el indicador frente a su meta, la brecha de aprendizaje antes y después, la cadena de evidencia del nivel 1 al 4 y la siguiente brecha. Datos de ejemplo." } },
      ],
    },
    {
      t: "cifras",
      kicker: "Por qué merahki.ai",
      titulo: "La mayoría de quienes nos piden propuesta quiere saber quién avanza y quién terminó",
      items: [
        { valor: "13 de 20", etiqueta: "empresas que nos pidieron propuesta quieren saber quién avanza", fuente: "Solicitudes de propuesta recibidas por merahki.ai" },
        { valor: "11 de 15", etiqueta: "entidades públicas que nos pidieron propuesta piden lo mismo", fuente: "Solicitudes de propuesta recibidas por merahki.ai" },
        { valor: "+20.000", etiqueta: "horas de formación virtualizadas desde 2018", fuente: "merahki.ai, proyectos de 2018 a 2026" },
      ],
    },
    {
      t: "fila",
      kicker: "La V",
      titulo: "Cada nivel se planea en una fase y se demuestra en otra",
      texto: "Las siete fases forman una V. La primera mitad planea del nivel 4 al 1 y la segunda lo demuestra del 1 al 4. Así ningún nivel queda sin fase y ninguno se cuenta dos veces.",
      puntos: [
        "<strong>Nivel 4 · Resultados:</strong> se planea en la Planeación y se demuestra en los Resultados.",
        "<strong>Nivel 3 · Comportamiento:</strong> se planea en el Diseño y se demuestra en el Mapa.",
        "<strong>Nivel 2 · Aprendizaje:</strong> se planea en el Diseño y se demuestra en la Credencial.",
        "<strong>Nivel 1 · Reacción:</strong> se planea en la Virtualización y se demuestra en la Operación.",
      ],
    },
    {
      t: "tabla",
      kicker: "Los cuatro niveles",
      titulo: "Cada nivel se demuestra con un dato distinto, para que ninguno se confunda con otro",
      cabecera: ["Nivel", "Qué mide", "Qué cuenta como evidencia", "Qué no cuenta"],
      filas: [
        ["4 · Resultados", "El indicador que el programa ayuda a mover, como la renovación de clientes o los errores en una tarea", "Un registro de tu organización que existiría aunque la cohorte no hubiera cursado", "Notas, aprobación, finalización, credenciales emitidas y encuestas"],
        ["3 · Comportamiento", "Las conductas que la persona aplica en su trabajo después del programa", "La confirmación de un observador distinto del participante, en una ventana pactada", "El desempeño dentro del curso y el autorreporte sin respaldo"],
        ["2 · Aprendizaje", "Lo que la persona sabe, sabe hacer y la disposición con que lo hace", "La evidencia aprobada con una rúbrica y certificada con una credencial", "La asistencia y la finalización"],
        ["1 · Reacción", "Si el programa le sirve a la persona, si participa y si lo termina", "La encuesta de utilidad y los datos de participación del LMS", "La opinión sobre el docente o la plataforma sin relación con la utilidad"],
      ],
    },
    {
      t: "funciones",
      id: "nivel-4",
      kicker: "El indicador de nivel 4",
      titulo: "Un indicador es de nivel 4 solo si cumple cuatro condiciones",
      columnas: 4,
      items: [
        { titulo: "Existe sin el programa", texto: "Tu organización ya lo mide, o puede medirlo, antes y después." },
        { titulo: "El curso no lo genera", texto: "La nota, la aprobación y la credencial emitida no sirven como indicador." },
        { titulo: "Le importa a tu organización", texto: "Tiene valor por sí mismo, con programa o sin él." },
        { titulo: "Mide lo que produce la conducta", texto: "En la formación de clientes, adoptar una función es una señal. El indicador es lo que esa adopción produce, como la renovación de la cuenta." },
      ],
    },
    {
      t: "fila",
      id: "quien-pone-que",
      kicker: "Quién pone qué",
      titulo: "Tu organización pone el conocimiento y merahki.ai pone el diseño, la producción y la medición",
      texto: `<a ${A} href="/es/merahki-learn">merahki learn</a> diseña y produce cada programa con agentes de IA y revisión humana. El programa corre en tu LMS o en el <a ${A} href="/es/lms">LMS merahki.ai</a>, con informe semanal en los dos casos.`,
      puntos: [
        "<strong>Tu organización:</strong> el material, los expertos que lo validan, el resultado que quiere mover y la convocatoria de participantes.",
        "<strong>merahki.ai:</strong> el diseño por competencias, la producción, el montaje, la operación, las credenciales con POK y el informe de resultados.",
      ],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen sobre el merahki model",
      items: [
        { q: "¿Tengo que medir los cuatro niveles?", a: "No. Los niveles 1 y 2 van en todo programa. Los niveles 3 y 4 se pactan en la planeación, y merahki.ai los ejecuta completos cuando el programa los contrata." },
        { q: "¿Funciona con nuestro LMS?", a: "Sí. El programa se monta en tu LMS en SCORM o xAPI, o en el LMS merahki.ai si no tienes uno." },
        { q: "¿El merahki model es una certificación de Kirkpatrick?", a: "No. Es una adaptación propia de merahki.ai del nuevo Modelo Kirkpatrick y no implica afiliación ni aval de Kirkpatrick Partners." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "Tu primer programa con el merahki model puede estar listo en unas ocho semanas",
    texto: "Nos cuentas qué resultado quieres mover y a quién quieres formar. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar tu programa." },
      { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
