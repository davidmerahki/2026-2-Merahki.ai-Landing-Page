import type { Pagina } from "./types";

// LMS merahki.ai (6-dic-2026, versión 2 con el marco de copy: StoryBrand para la página y lenguaje claro para cada frase).
// Reemplaza las nueve páginas de funciones (/es/flexible-courses, /es/interactive-video, /es/live-sessions, /es/ai-assistant,
// /es/mobile-app-builder, /es/website-builder, /es/analytics-reports, /es/survey-builder, /es/integrations).
// Las ocho categorías de funciones siguen la lista del LMS de Intellum que pasó David, con lo que el LMS merahki.ai hace hoy.
// Lo que se configura en cada proyecto lleva la etiqueta «Por proyecto». No se promete gamificación, SOC 2, BigQuery ni
// disponibilidad garantizada: no están verificados. Marco: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)».
const V = "/home-universidades/video";
const A = 'class="underline underline-offset-2"';
const PP = "Por proyecto";

export const pagina: Pagina = {
  clave: "lms",
  lang: "es",
  path: "/es/lms",
  altPath: "/lms",
  seo: {
    title: "LMS merahki.ai: cursos, informe semanal y credenciales con POK | merahki.ai",
    description: "El LMS merahki.ai es la plataforma donde aprenden tus participantes y tu equipo ve cada semana quién avanza. Para universidades, empresas y entidades públicas, con tu marca y credenciales verificables con POK.",
  },
  hero: {
    kicker: "LMS merahki.ai",
    titulo: "Abre tu campus virtual con tu marca y entérate cada semana de quién avanza",
    subtitulo: "El LMS merahki.ai es la plataforma donde aprenden tus participantes. Reúne cursos, sesiones en vivo, seguimiento por persona y credenciales verificables con POK, y nuestro equipo lo opera contigo. Para universidades, empresas y entidades públicas.",
    puntos: ["Informe semanal por persona", "Sesiones en Meet, Zoom y Teams", "Credenciales verificables con POK", "Con tu marca y tu dominio"],
    medio: { tipo: "video", src: `${V}/fases/fase-3-720.mp4`, poster: `${V}/fases/fase-3-poster.webp`, alt: "Curso publicado en el LMS merahki.ai con la lección en video de la experta, una práctica de arrastrar y soltar y un escenario ramificado", pie: "Datos de ejemplo." },
    transicion: { texto: "Ver lo que recibe tu equipo", href: "#recorrido" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "La plataforma dice «completado», pero nadie sabe quién se está atrasando",
      remate: "Tu equipo se entera del atraso cuando ya no puede hacer nada. Una plataforma debería avisarte a tiempo quién necesita ayuda.",
      items: [
        { titulo: "Ves quién se atrasó cuando ya es tarde", texto: "El informe llega cuando el curso cerró y ya no hay tiempo de recuperar a nadie." },
        { titulo: "Todos reciben el mismo curso", texto: "Una persona con diez años en el cargo hace la misma inducción que alguien que llegó ayer." },
        { titulo: "El certificado no se puede verificar", texto: "Es un PDF que cualquiera edita y que no dice qué competencias certifica ni con qué evidencia." },
      ],
    },
    {
      t: "recorrido",
      id: "recorrido",
      kicker: "Lo que recibe tu equipo",
      titulo: "Tu equipo ve el avance, la credencial y las competencias de cada persona",
      pie: "Datos de ejemplo.",
      items: [
        { fase: "Cada semana", titulo: "El informe dice quién participa, quién avanza y quién se atrasa", texto: "Quien se atrasa recibe un recordatorio y tu equipo sabe a quién llamar.", video: { src: "/home-universidades/video/fases/fase-4-720.mp4", poster: "/home-universidades/video/fases/fase-4-poster.webp", alt: "Entregable de la fase 4: el informe semanal de la cohorte, con participantes activos, en riesgo, utilidad percibida y avance, y el recordatorio por WhatsApp a quien se atrasa. Datos de ejemplo." } },
        { fase: "Al aprobar", titulo: "POK emite una credencial verificable por cada aprobación", texto: "Dice qué competencias certifica y cualquiera la comprueba con un enlace.", video: { src: "/home-universidades/video/fases/fase-5-720.mp4", poster: "/home-universidades/video/fases/fase-5-poster.webp", alt: "Entregable de la fase 5: la credencial verificable emitida con POK, que certifica los resultados de aprendizaje del syllabus y se comparte y verifica en LinkedIn. Datos de ejemplo." } },
        { fase: "Con el tiempo", titulo: "Las credenciales se suman en el mapa de competencias de cada persona", texto: "POK Skills Graphs muestra qué demuestra hoy cada una.", video: { src: "/home-universidades/video/fases/fase-6-720.mp4", poster: "/home-universidades/video/fases/fase-6-poster.webp", alt: "Entregable de la fase 6: el perfil de competencias de cada persona y, cuando se pacta, el seguimiento a 60 días en el que su jefe confirma las conductas observables. Datos de ejemplo." } },
      ],
    },
    {
      t: "pasos",
      kicker: "El plan",
      titulo: "Tu campus queda listo en unas ocho semanas, en tres pasos",
      items: [
        { titulo: "Agenda una reunión de 30 minutos", texto: "Nos cuentas a quién formas y qué necesitas saber cada semana. Después recibes la propuesta con alcance y cronograma." },
        { titulo: "Aprueba tu campus con tu marca", texto: "Montamos el campus y los cursos con el material de tu organización." },
        { titulo: "Recibe el informe cada semana", texto: "Sabes quién avanza, quién se atrasa y quién terminó." },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Con el LMS merahki.ai tu equipo ve cada semana lo que hoy no ve",
      cabecera: ["Hoy", "Con el LMS merahki.ai"],
      filas: [
        ["Sabes quién terminó cuando el curso ya cerró", "Cada semana llega el informe de quién participa, quién avanza y quién se atrasa"],
        ["A quien se atrasa nadie le escribe", "Quien se atrasa recibe un recordatorio y tu equipo sabe a quién llamar"],
        ["Todos reciben el mismo curso", "Una valoración de entrada asigna a cada persona sus cursos (por proyecto)"],
      ],
    },
    {
      t: "cifras",
      kicker: "Por qué merahki.ai",
      titulo: "Quien forma a cientos de personas nos pide lo mismo: saber quién avanza",
      items: [
        { valor: "13 de 20", etiqueta: "empresas que nos pidieron propuesta quieren saber quién avanza", fuente: "Solicitudes de propuesta recibidas por merahki.ai" },
        { valor: "11 de 15", etiqueta: "entidades públicas que nos pidieron propuesta piden lo mismo", fuente: "Solicitudes de propuesta recibidas por merahki.ai" },
        { valor: "1.000", etiqueta: "participantes con seguimiento personalizado en un solo curso", fuente: "Curso de obesidad de Novo Nordisk, 2026", href: "/es/case-studies/novo-nordisk-obesidad-y-hemofilia" },
        { valor: "+1.100", etiqueta: "organizaciones emiten credenciales con POK", fuente: "POK", href: "https://pok.tech" },
      ],
    },
    {
      t: "funciones",
      id: "funciones",
      kicker: "Funciones",
      titulo: "El LMS merahki.ai cubre la formación completa, de la inscripción a la credencial",
      texto: "Las funciones marcadas «por proyecto» se definen contigo y quedan escritas en la propuesta.",
      columnas: 4,
      items: [
        { titulo: "Gestión del aprendizaje", texto: "Tu equipo administra personas, cursos y permisos.", puntos: ["Registro con correo o documento", "Inscripción manual, masiva o automática", "Roles de administrador, operador y lector", "Rutas con prerrequisitos y nota mínima"] },
        { titulo: "Aprendizaje personalizado", texto: "Cada programa tiene su entrada y cada persona su ruta.", puntos: ["Páginas de registro por programa", "Campus con tu logo, colores y dominio", "Ruta según una valoración de entrada (por proyecto)"] },
        { titulo: "Cursos producidos con IA", texto: "merahki learn produce cada curso con el material de tu organización.", puntos: ["Agentes de IA con revisión humana", "Cinco aprobaciones antes de avanzar", "Diseño con el merahki model"] },
        { titulo: "Sesiones en vivo", texto: "Los encuentros quedan dentro del curso.", puntos: ["Google Meet, Zoom, Microsoft Teams y Webex", "Acceso solo para inscritos", "La grabación queda en el curso"] },
        { titulo: "Video interactivo y encuestas", texto: "La persona practica mientras ve el video.", puntos: ["Preguntas, capítulos y subtítulos", "Transcripción del video", "Encuestas de entrada, utilidad y satisfacción"] },
        { titulo: "Seguimiento y analítica", texto: "Ves el avance de cada persona y de cada cohorte.", puntos: ["Avance, tiempo y video visto", "Informe semanal por persona y cohorte", "Exportación a Excel o CSV"] },
        { titulo: "Evaluación y credenciales", texto: "Cada aprobación queda certificada con evidencia.", puntos: ["Evaluaciones con nota mínima", "Entregas calificadas con rúbrica", "Credencial verificable con POK"] },
        { titulo: "Comunidad y recordatorios", texto: "La cohorte conversa dentro del curso y quien se atrasa recibe aviso.", puntos: ["Comentarios y foro en cada unidad", "Recordatorios por correo", "WhatsApp por la API oficial de Meta (por proyecto)"] },
      ],
    },
    {
      t: "funciones",
      id: "agentes",
      kicker: "Agentes de IA",
      titulo: "Tres agentes de IA trabajan con revisión humana",
      columnas: 3,
      items: [
        { etiqueta: PP, titulo: "Asistente del participante", texto: "Responde solo con el contenido validado del curso. Cuando el tema lo pide, remite a la línea de atención que defina tu organización." },
        { etiqueta: "Para quien crea el curso", titulo: "merahki learn", texto: `<a ${A} href="/es/merahki-learn">merahki learn</a> diseña y produce cada curso con el material de tu organización. Una persona aprueba cada paso.` },
        { etiqueta: "Para el seguimiento", titulo: "Agente de seguimiento", texto: `Señala quién se atrasa y una persona de nuestro equipo decide qué hacer. merahki Forlí le da a cada tutor una lista diaria, con la razón y el mensaje por aprobar. <a ${A} href="/es/merahki-forli">Ver merahki Forlí</a>.` },
      ],
    },
    {
      t: "funciones",
      id: "extensiones",
      kicker: "Extensiones e integraciones",
      titulo: "POK, la venta de cursos y las integraciones amplían lo que hace el LMS",
      columnas: 4,
      items: [
        { titulo: "POK Skills Intelligence", texto: `POK emite cada credencial y las convierte en datos de habilidades de tu equipo. <a ${A} href="/es/certification">Ver credenciales con POK</a>.` },
        { etiqueta: PP, titulo: "Venta de cursos", texto: `Si tu programa se vende, el campus cobra por curso, por paquete o por suscripción. Para un e-commerce con tu dominio y venta a empresas, <a ${A} href="/es/merahki-durero">ver merahki Durero</a>.` },
        { etiqueta: PP, titulo: "Integraciones", texto: "API y webhooks, Zapier y Make, inicio de sesión único con SAML u OpenID, y paquetes SCORM y xAPI." },
        { etiqueta: PP, titulo: "Datos para tu análisis", texto: "Llevas los datos del LMS a tu CRM, a tu sistema de recursos humanos o a tu herramienta de análisis." },
      ],
    },
    {
      t: "fila",
      id: "tu-lms",
      kicker: "Tu LMS",
      titulo: "Si tu organización ya tiene un LMS, montamos el programa ahí",
      texto: "Lo montamos en Moodle, Brightspace, Blackboard, SAP SuccessFactors, Q10 o cualquier otro LMS, en SCORM o xAPI. POK emite las credenciales en los dos casos.",
      puntos: [
        "<strong>Con tu LMS:</strong> el programa queda en la plataforma que tu equipo ya usa.",
        "<strong>Con el LMS merahki.ai:</strong> el campus lleva tu marca y lo operamos contigo.",
        "<strong>En los dos casos:</strong> diseño con el merahki model e informe semanal.",
      ],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen sobre el LMS merahki.ai",
      items: [
        { q: "¿Para qué sirve un LMS?", a: "Para crear, entregar y hacer seguimiento a la formación en un solo lugar. Con el LMS merahki.ai formas a estudiantes, equipos, clientes y ciudadanos, y ves quién avanza." },
        { q: "¿Usamos nuestra plataforma o el LMS merahki.ai?", a: "Las dos opciones funcionan. Si ya tienes un LMS, montamos el programa ahí en SCORM o xAPI. Si no lo tienes, lo instalamos en el LMS merahki.ai con tu marca." },
        { q: "¿Cómo usa la IA el LMS merahki.ai?", a: "Con tres agentes, y en los tres revisa una persona. Uno produce los cursos, otro señala quién se atrasa y otro responde al participante si el proyecto lo incluye." },
        { q: "¿Es difícil pasarnos desde nuestro LMS actual?", a: "Depende de cuántos cursos y personas traigas. Los cursos en SCORM se importan y las personas se cargan desde un archivo. El plan de migración va en la propuesta." },
        { q: "¿Cómo se protegen los datos de los participantes?", a: "Tratamos los datos personales según la Ley 1581 de 2012 de Colombia. Cada rol ve solo lo que le corresponde y el lector consulta los informes sin poder editarlos." },
        { q: "¿El LMS funciona sin conexión?", a: "Sí, cuando el proyecto lo incluye. La persona instala el campus en su celular, guarda los cursos y los ve sin internet. Su avance se registra cuando vuelve la conexión." },
        { q: "¿Cuánto cuesta el LMS merahki.ai?", a: "Depende del alcance: cuántos participantes, qué funciones y qué integraciones. El valor va en la propuesta y no hay precio de lista." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "Tu programa puede quedar listo en el LMS merahki.ai en unas ocho semanas",
    texto: "Nos cuentas a quién quieres formar y qué necesitas saber cada semana. Te enviamos una propuesta con alcance, funciones, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar tu programa." },
      { title: "Propuesta en días", desc: "Con alcance, funciones y cronograma." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
