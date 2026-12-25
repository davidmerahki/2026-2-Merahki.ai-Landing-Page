import type { Pagina } from "./types";

// Página de merahki learn (6-dic-2026, versión 2 con el marco de copy: StoryBrand para la página y lenguaje claro para
// cada frase). merahki learn es un servicio que opera el equipo de merahki.ai, no una herramienta con usuario o licencia
// para el cliente. El contenido lo entrega la organización cliente (regla 25). Los 15 agentes quedan agrupados por fase:
// el orquestador va en el texto del bloque y los otros 14 en los puntos de cada tarjeta. Fuentes: «🚀 merahki.ai/Sistema
// merahki model (fases, procesos y skills)/01 merahki model v2.md» y «02 Mapa de fases, procesos y skills.md».
// Marco: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)».
const V = "/home-universidades/video";
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "merahki-learn",
  lang: "es",
  path: "/es/merahki-learn",
  altPath: "/merahki-learn",
  seo: {
    title: "merahki learn: diseño y producción de programas formativos con agentes de IA y revisión humana | merahki.ai",
    description: "merahki learn es el sistema con el que el equipo de merahki.ai diseña y produce programas formativos siguiendo el merahki model: 15 agentes de IA especializados, un expediente por programa y cinco aprobaciones de personas antes de avanzar.",
  },
  hero: {
    kicker: "merahki learn",
    titulo: "Convierte tu material en un curso listo para su primera cohorte en unas ocho semanas",
    subtitulo: "merahki learn es el servicio con el que nuestro equipo diseña y produce tu curso. Quince agentes de IA preparan cada entregable con tu material, y tu patrocinador, tu experto y la organización emisora aprueban cinco entregables antes de seguir.",
    puntos: ["15 agentes de IA especializados", "5 aprobaciones de personas", "Cada pieza sale de tu material", "Un expediente por programa"],
    medio: { tipo: "video", src: `${V}/fases/fase-2-720.mp4`, poster: `${V}/fases/fase-2-poster.webp`, alt: "Syllabus de un programa con la competencia, los resultados de aprendizaje de saber, hacer y ser y una rúbrica por módulo", pie: "Diseño del programa. Datos de ejemplo." },
    transicion: { texto: "Ver cómo se aprueba cada paso", href: "#revision-humana" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Tu experto tiene el conocimiento, pero no el tiempo para volverlo un curso",
      remate: "Quieres producir más rápido con IA, pero respondes por lo que se publica con el nombre de tu organización. Usar IA no debería obligarte a publicar algo que nadie revisó.",
      items: [
        { titulo: "Tu experto no tiene tiempo de diseñar", texto: "Tiene el contenido en presentaciones y documentos, pero su agenda no le alcanza para volverlo un curso con prácticas y evaluación." },
        { titulo: "La IA escribe y nadie revisa", texto: "Una herramienta de IA arma la lección y nadie de tu organización sabe de qué fuente salió ni si es correcta." },
        { titulo: "El curso tarda meses en salir", texto: "Entre la agenda del experto, el diseño y la producción, el programa llega cuando la necesidad ya cambió." },
      ],
    },
    {
      t: "nota",
      titulo: "merahki learn o merahki Vasari",
      html: `Con <strong>merahki learn</strong>, nuestro equipo diseña y produce el curso por ti. Con <a ${A} href="/es/merahki-vasari">merahki Vasari</a>, tu propio equipo arma la primera versión del curso en una plataforma, a partir de sus documentos.`,
    },
    {
      t: "pasos",
      kicker: "El plan",
      titulo: "Tu programa llega a su primera cohorte en tres pasos",
      items: [
        { titulo: "Agenda una reunión de 30 minutos", texto: "Nos cuentas a quién quieres formar, con qué material cuentas y qué resultado quieres mover. Después recibes la propuesta por escrito." },
        { titulo: "Aprueba el diseño", texto: "Los agentes preparan cada entregable. Tu patrocinador, tu experto y la organización emisora aprueban lo que les corresponde." },
        { titulo: "Recibe el curso montado y verificado", texto: "Producimos las piezas con tu material, montamos el curso y lo verificamos contra el diseño." },
      ],
    },
    {
      t: "fila",
      id: "revision-humana",
      kicker: "Agentes con revisión humana",
      titulo: "Los agentes de IA preparan cada entregable y las personas lo revisan antes de seguir",
      texto: "Cada agente ejecuta un proceso del merahki model y nuestro equipo responde por su trabajo. Cada entregable pasa tres controles: un script revisa la forma, otro su vínculo con el anterior y una lista de cotejo el criterio. En los entregables de más peso, un segundo agente hace una revisión aparte.",
      puntos: [
        "<strong>Tu patrocinador</strong> aprueba el indicador que el programa debe mover y las conductas que lo producen.",
        "<strong>Tu experto</strong> valida los resultados de aprendizaje y las evidencias que los demuestran.",
        "<strong>La organización emisora</strong> aprueba qué certifica cada credencial antes de que POK la emita.",
      ],
      medio: { tipo: "video", src: `${V}/fases/fase-3-720.mp4`, poster: `${V}/fases/fase-3-poster.webp`, alt: "Curso publicado en el LMS con la lección en video de la experta, una práctica de arrastrar y soltar y un escenario ramificado", pie: "Curso montado en el LMS. Datos de ejemplo." },
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Con merahki learn sabes de dónde sale cada pieza y qué indicador debe moverse",
      cabecera: ["Hoy", "Con merahki learn"],
      filas: [
        ["El curso se diseña desde la lista de temas", "El diseño parte del indicador que tu patrocinador quiere mover, con su línea base y su meta"],
        ["Nadie sabe de qué fuente salió cada texto", "Cada pieza dice de qué parte de tu material sale"],
        ["Lo que produce la IA se publica sin aprobación", "Nada avanza sin las cinco aprobaciones de tu patrocinador, tu experto y la organización emisora"],
        ["El informe solo cuenta quién terminó", "El informe de resultados muestra qué aportó el programa al indicador o en qué paso falló"],
        ["Cada cohorte nueva vuelve a empezar", "Cada cohorte reutiliza el diseño y el sistema marca lo que quedó desactualizado"],
      ],
    },
    {
      t: "cifras",
      kicker: "Experiencia",
      titulo: "merahki learn reúne lo que aprendimos en más de 20.000 horas producidas desde 2018",
      items: [
        { valor: "+20.000", etiqueta: "horas de formación virtual producidas desde 2018", fuente: "merahki.ai, proyectos 2018 a 2026" },
        { valor: "38", etiqueta: "organizaciones en 8 países han trabajado con el ecosistema", fuente: "merahki.ai, proyectos 2018 a 2026" },
        { valor: "1.000", etiqueta: "participantes con seguimiento personalizado en un solo curso", fuente: "Curso de obesidad de Novo Nordisk, 2026", href: "/es/case-studies/novo-nordisk-obesidad-y-hemofilia" },
        { valor: "96", etiqueta: "médicos de 8 países certificados en el programa de microbiota de Sanofi", fuente: "Caso Sanofi, 2022", href: "/es/case-studies/sanofi-educacion-medica" },
      ],
    },
    {
      t: "funciones",
      id: "ecosistema",
      kicker: "merahki learn, LMS y POK",
      titulo: "merahki learn diseña el programa, el LMS merahki.ai lo opera y POK emite las credenciales",
      texto: "El diseño de merahki learn define lo que el LMS mide y lo que POK certifica.",
      columnas: 3,
      items: [
        { etiqueta: "Diseña y produce", titulo: "merahki learn", texto: `Diseña el programa con las siete fases del <a ${A} href="/es/merahki-model">merahki model</a>, produce las piezas con tu material y deja el curso montado y verificado.` },
        { etiqueta: "Opera y mide", titulo: "LMS merahki.ai", texto: `El <a ${A} href="/es/lms">LMS merahki.ai</a> es la plataforma donde aprenden los participantes. Cada semana muestra quién participa, quién avanza y quién se atrasa.` },
        { etiqueta: "Emite y certifica", titulo: "POK", texto: `<a ${A} href="/es/certification">POK</a> es Skills Intelligence & Credential Infrastructure. Emite las credenciales verificables con la evidencia aprobada, a nombre de tu organización.` },
      ],
    },
    {
      t: "funciones",
      id: "agentes",
      kicker: "Los 15 agentes",
      titulo: "merahki learn tiene un agente para cada proceso del merahki model",
      texto: "Todos trabajan sobre el mismo expediente del programa. El decimoquinto agente, el orquestador, dice qué sigue, qué aprobación falta y qué quedó desactualizado.",
      columnas: 4,
      items: [
        { etiqueta: "Fase 1", titulo: "Planeación", texto: "Reúne lo que existe y acuerda con tu patrocinador el indicador que el programa debe mover.", puntos: ["Levantamiento de fuentes, requisitos y roles", "Pacto de resultados con línea base y meta", "Alineación con la CUOC, el MNC u otro marco"] },
        { etiqueta: "Fase 2", titulo: "Diseño", texto: "Convierte el resultado en conductas observables y define cómo se demuestra cada una.", puntos: ["Conductas críticas y plan de soporte al desempeño", "Resultados de aprendizaje a la profundidad pactada", "Evidencias de desempeño con su rúbrica", "Credenciales con habilidades del catálogo de POK"] },
        { etiqueta: "Fase 3", titulo: "Virtualización", texto: "Decide qué practica la persona antes de cada evidencia y produce las piezas con tu material.", puntos: ["Experiencias interactivas y módulos con sus horas","Plan de piezas: existe, se adapta o se produce", "Montaje en el LMS verificado contra el diseño"] },
        { etiqueta: "Fases 4 a 7", titulo: "Operación y resultados", texto: "Acompaña cada cohorte hasta el informe de resultados y recomienda la formación siguiente.", puntos: ["Operación: quién se atrasa en cada corte", "Emisión con POK de las entregas aprobadas", "Aplicación en el trabajo confirmada por un observador", "Brechas y siguiente programa"] },
      ],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen sobre merahki learn",
      items: [
        { q: "¿Tengo que aprender a usar una herramienta nueva?", a: "No. merahki learn lo opera nuestro equipo. Tú recibes los entregables de cada fase, los revisas y apruebas los que te corresponden." },
        { q: "¿Quién escribe el contenido?", a: "Tu organización. Tu experto entrega el material y valida que es correcto. Nuestro equipo lo diseña, lo adapta y lo produce. Cada pieza dice de qué parte de tu material sale." },
        { q: "¿La IA toma decisiones sobre mi programa?", a: "No. Los agentes preparan y revisan cada entregable, y las decisiones las toman personas. Sin las cinco aprobaciones de tu patrocinador, tu experto y la organización emisora, el programa no avanza." },
        { q: "¿merahki learn envía mensajes o emite credenciales por su cuenta?", a: "No. Deja listos los mensajes a participantes, observadores y patrocinadores, y los envía una persona. Ninguna credencial se emite sin una entrega aprobada que la respalde." },
        { q: "¿Funciona con nuestro LMS?", a: "Sí. El programa se monta en tu LMS en SCORM o xAPI. Si no tienes uno, va en el LMS merahki.ai, o como sesiones y entregables cuando no usa plataforma." },
        { q: "¿Qué pasa con los datos de los participantes?", a: "El expediente del programa no guarda datos personales. Cada participante aparece con un identificador seudónimo. La tabla que lo relaciona con la persona la custodia el coordinador de operación, fuera del expediente." },
        { q: "¿Con qué marcos de cualificaciones se alinea?", a: "Con la CUOC, el MNC, la CINE, ESCO y el EQF, o con el marco propio de tu organización. El sistema propone cada correspondencia con su código tal como aparece en la fuente, y una persona elige." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "Tu primer programa con merahki learn puede estar listo en unas ocho semanas",
    texto: "Nos cuentas a quién quieres formar, con qué material cuentas y qué resultado quieres mover. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar tu programa." },
      { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
