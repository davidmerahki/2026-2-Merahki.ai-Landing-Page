import type { Pagina } from "./types";

// LMS merahki.ai (6-dic-2026, versión 2 con el marco de copy: StoryBrand para la página y lenguaje claro para cada frase).
// Reemplaza las nueve páginas de funciones (/es/flexible-courses, /es/interactive-video, /es/live-sessions, /es/ai-assistant,
// /es/mobile-app-builder, /es/website-builder, /es/analytics-reports, /es/survey-builder, /es/integrations).
// Versión 3 (25-dic-2026, David: «el UX/UI no es claro»): la página muestra el LMS en una vista interactiva con dos papeles
// y agrupa las funciones por quien las usa. Lo que se configura en cada proyecto dice «(por proyecto)». No se promete gamificación, SOC 2, BigQuery ni
// disponibilidad garantizada: no están verificados. Marco: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)».
const A = 'class="underline underline-offset-2"';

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
    titulo: "Un LMS donde cada estudiante sabe qué sigue y tu equipo sabe a quién ayudar",
    subtitulo: "El LMS merahki.ai es la plataforma donde aprenden tus participantes. Lleva tu marca y te muestra quién va al día, quién está en riesgo y quién ya tiene su credencial. Para universidades, empresas y entidades públicas.",
    puntos: ["Informe semanal por persona", "Credenciales verificables con POK", "Con tu marca y tu dominio"],
    medio: { tipo: "imagen", src: "/lms/equipo-es.webp", alt: "Lista de personas de una cohorte en el LMS merahki.ai, con su avance y su estado: en riesgo, al día o certificado", pie: "Datos de ejemplo." },
    transicion: { texto: "Probar el LMS aquí", href: "#demo" },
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
      t: "lms",
      id: "demo",
      kicker: "Pruébalo aquí",
      titulo: "Entra como estudiante y después como tu equipo",
      texto: "Una burbuja te sugiere dónde hacer clic. También puedes recorrerlo como quieras.",
      pie: "Vista de ejemplo con personas y datos ficticios.",
    },
    {
      t: "cursos",
      id: "cursos",
      kicker: "Cursos de muestra",
      titulo: "Abre un curso y haz el módulo 1 completo",
      texto: "Son cinco cursos de temas distintos. El módulo 1 de cada uno tiene un video, un video interactivo, una actividad y un ejercicio.",
      pie: "Personas y voces creadas con inteligencia artificial. Los casos son inventados.",
      boton: { texto: "Ver los cursos en el LMS", href: "https://merahki-forli.vercel.app/aula/cursos" },
      items: [
        { area: "Ciberseguridad", titulo: "Ciberseguridad: reconoce un fraude digital", texto: "Aprende a detectar un correo falso antes de tocar el botón.", duracion: "Módulo 1, 12 min", imagen: { src: "/lms/cursos/fraude-digital.webp", alt: "Mujer que mira un mensaje en su celular" }, href: "https://merahki-forli.vercel.app/aula/curso/fraude-digital" },
        { area: "Bienestar", titulo: "Bienestar: dormir mejor", texto: "Acompaña a Sandra una noche y decide qué hace para volver a dormir.", duracion: "Módulo 1, 11 min", imagen: { src: "/lms/cursos/dormir-mejor.webp", alt: "Mujer despierta en la cama durante la noche" }, href: "https://merahki-forli.vercel.app/aula/curso/dormir-mejor" },
        { area: "Analítica", titulo: "Estrategia y modelo de datos", texto: "Pasa de una pregunta del negocio a las tablas que la responden.", duracion: "Módulo 1, 12 min", imagen: { src: "/lms/cursos/estrategia-datos.webp", alt: "Instructor que habla a la cámara" }, href: "https://merahki-forli.vercel.app/aula/curso/estrategia-datos" },
        { area: "Servicio", titulo: "Atención de incidentes en seguros", texto: "Calma a una clienta que acaba de chocar, ubícala y registra el caso.", duracion: "Módulo 1, 9 min", imagen: { src: "/lms/cursos/incidentes-seguros.webp", alt: "Carro chocado en una calle y su conductora al lado, en una simulación" }, href: "https://merahki-forli.vercel.app/aula/curso/incidentes-seguros" },
        { area: "Productividad", titulo: "Excel básico desde cero", texto: "Escribe tus primeras fórmulas en una hoja que funciona de verdad.", duracion: "Módulo 1, 14 min", imagen: { src: "/lms/cursos/excel-basico.webp", alt: "Instructora que habla a la cámara" }, href: "https://merahki-forli.vercel.app/aula/curso/excel-basico" },
      ],
    },
    {
      t: "funciones",
      id: "en-riesgo",
      kicker: "Quién está en riesgo",
      titulo: "Con dos de estas tres señales, la persona queda en riesgo",
      texto: "Todo tu equipo lee «en riesgo» de la misma manera. El límite de cada señal se define contigo para cada programa.",
      columnas: 3,
      items: [
        { titulo: "Lleva días sin entrar", texto: "Pasó más días sin abrir el campus de los que permite el programa." },
        { titulo: "Avanza por debajo del ritmo", texto: "Ha terminado menos lecciones de las que se esperan a la fecha." },
        { titulo: "Tiene evaluaciones sin entregar", texto: "Se venció al menos una evaluación y no la ha entregado." },
      ],
    },
    {
      t: "funciones",
      id: "funciones",
      kicker: "Qué incluye",
      titulo: "Esto es lo que recibe cada parte",
      texto: "Lo marcado «por proyecto» se define contigo y queda escrito en la propuesta.",
      columnas: 3,
      items: [
        { titulo: "Quien estudia", texto: "Encuentra en un solo lugar lo que necesita para terminar.", puntos: ["Video con preguntas, subtítulos y transcripción", "Sesiones en Google Meet, Zoom, Microsoft Teams o Webex", "Foro y comentarios en cada unidad", "Ruta según una valoración de entrada (por proyecto)", "Credencial verificable con POK al aprobar", "Asistente de IA y uso sin conexión (por proyecto)"] },
        { titulo: "Quien administra", texto: "Sabe cómo va cada persona sin armar informes a mano.", puntos: ["Informe semanal por persona y cohorte", "Recordatorios por correo, y por WhatsApp (por proyecto)", "Inscripción manual, masiva o automática", "Roles de administrador, operador y lector", "Exportación a Excel o CSV"] },
        { titulo: "Tu organización", texto: "Tiene un campus propio, conectado con lo que ya usa.", puntos: ["Tu logo, tus colores y tu dominio", `Cursos producidos con <a ${A} href="/es/merahki-learn">merahki learn</a>`, "SAML, OpenID, SCORM, xAPI y API (por proyecto)", `Venta de cursos con <a ${A} href="/es/merahki-durero">merahki Durero</a> (por proyecto)`, `Tablero de la oferta académica con <a ${A} href="/es/merahki-forli">merahki Forlí</a>`] },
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
