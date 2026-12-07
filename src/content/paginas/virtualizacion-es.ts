import type { Pagina } from "./types";

// Virtualización de cursos (rediseño del 6-dic-2026). David: «Ayudamos a instituciones educativas a dejar de vender
// contenido y empezar a vender resultados de negocio… muy B2B… son nuestras capacidades para que la universidad pueda
// atender al sector productivo», con animaciones, imágenes y menos texto. El H1 es su frase tal cual (copy explícito).
// Antes era un artículo (src/content/servicios/virtualizacion-es.ts, que queda como respaldo). Hechos que se conservan:
// 6 a 12 semanas, +20.000 horas desde 2018, LMS «Q10 o cualquier otro LMS», caso Novo Nordisk (1.627 médicos certificados; reemplazó el 6-dic al caso Uniandes × Sanofi CHC (8 semanas,
// +200 alergólogos de 8 países). El contenido lo entrega la universidad (regla 25): merahki.ai no escribe guiones.
// Fotos: Higgsfield SOUL v2 (⚙️ Meta/scripts/higgsfield/generar_fotos_paginas_internas.py). Videos: las siete fases del home.
// Gemela en inglés: course-virtualization-en.ts.
const F = "/paginas/virtualizacion";
const V = "/home-universidades/video/fases";
const video = (n: number, alt: string) => ({ src: `${V}/fase-${n}-720.mp4`, poster: `${V}/fase-${n}-poster.webp`, alt });

export const pagina: Pagina = {
  clave: "virtualizacion",
  lang: "es",
  path: "/es/virtualizacion-de-cursos",
  altPath: "/course-virtualization",
  seo: {
    title: "Virtualización de cursos para universidades que venden formación a empresas | merahki.ai",
    description: "merahki.ai le da a tu universidad el diseño, la virtualización, la operación y la medición para vender programas a empresas con resultados de negocio. Credenciales digitales con POK.",
  },
  hero: {
    kicker: "Virtualización de cursos para empresas",
    titulo: "Ayudamos a instituciones educativas a dejar de vender contenido y empezar a vender resultados de negocio",
    subtitulo: "merahki.ai pone sus capacidades al servicio de tu universidad para atender al sector productivo. Diseñamos, virtualizamos, operamos y medimos programas a la medida de cada cliente corporativo.",
    puntos: ["De la planeación a la primera cohorte en 6 a 12 semanas", "En tu LMS o en el LMS merahki.ai", "Credenciales digitales con POK"],
    transicion: { texto: "Ver cómo se ve un programa", href: "#recorrido" },
    fondo: { src: `${F}/hero.webp`, srcMovil: `${F}/hero-movil.webp`, alt: "Una directora de educación continua presenta un programa de formación a los directivos de una empresa" },
    informe: {
      kicker: "Informe para tu cliente corporativo",
      titulo: "Analítica de Datos para la Toma de Decisiones · 40 analistas",
      filas: [
        { etiqueta: "Participantes activos", valor: 95, texto: "38 de 40" },
        { etiqueta: "Evidencias aprobadas", valor: 85, texto: "34 de 40" },
        { etiqueta: "Conductas aplicadas en el trabajo", valor: 67, texto: "2 de 3" },
        { etiqueta: "Días para cerrar el informe mensual", valor: 68, texto: "5 → 3,4" },
      ],
      pie: "Datos de ejemplo",
    },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "La empresa compra horas de curso y no sabe qué cambió en su operación",
      items: [
        { titulo: "Se vende el contenido", texto: "La propuesta lista temas y horas. La empresa la compara por precio con cualquier otro proveedor." },
        { titulo: "Nadie mide el resultado", texto: "El informe final dice cuántos asistieron. No dice si bajaron los errores o subieron las ventas." },
        { titulo: "La relación termina con el curso", texto: "Sin un resultado que mostrar, la universidad no tiene con qué proponer la siguiente cohorte." },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Con merahki.ai tu universidad le vende a la empresa un resultado medido",
      cabecera: ["Vender contenido", "Vender resultados de negocio"],
      filas: [
        ["Temas y horas de curso", "Un indicador del negocio pactado con la empresa"],
        ["El sílabo del docente", "Competencias del cargo, con evidencias y rúbricas"],
        ["Un salón y un horario", "Virtual, para todas las sedes de la empresa"],
        ["Lista de asistencia", "Informe semanal de quién avanza y quién está en riesgo"],
        ["Certificado en PDF", "Credencial digital emitida con POK"],
        ["Encuesta de satisfacción", "Informe del indicador que la empresa pactó"],
      ],
    },
    {
      t: "capacidades",
      kicker: "Nuestras capacidades",
      titulo: "merahki.ai le da a tu universidad seis capacidades para atender al sector productivo",
      items: [
        { titulo: "Pacto de resultados", texto: "Traducimos lo que pide la empresa a un indicador de su negocio y a las conductas que lo mueven.", imagen: { src: `${F}/propuesta.webp`, alt: "Un gerente de cuenta de una universidad revisa una propuesta con la directora de talento humano de una empresa" } },
        { titulo: "Diseño por competencias", texto: "Con tu experto definimos competencias, resultados de aprendizaje, evidencias y rúbricas.", imagen: { src: `${F}/diseno.webp`, alt: "Un diseñador instruccional y un ingeniero planean un curso frente a una pared de notas" } },
        { titulo: "Producción con IA", texto: "Tu universidad entrega el contenido. Lo convertimos en video, interactivos y simuladores.", imagen: { src: `${F}/produccion.webp`, alt: "Una experta temática graba un video de formación en un estudio" } },
        { titulo: "Operación de cohortes", texto: "Inscripciones, mesa de ayuda, recordatorios e informe semanal, en la oficina o en la planta.", imagen: { src: `${F}/operacion.webp`, alt: "Trabajadores con casco y chaleco hacen un curso en tabletas dentro de una planta" } },
        { titulo: "Credenciales digitales", texto: "Cada persona que cumple recibe una credencial verificable, emitida con POK.", imagen: { src: `${F}/credencial.webp`, alt: "Una trabajadora de logística sonríe al ver su credencial en el celular" } },
        { titulo: "Informe de resultados", texto: "Le muestras a la empresa cómo se movió el indicador que pactó, con la evidencia de cada nivel.", imagen: { src: `${F}/resultados.webp`, alt: "Una gerente de talento humano y un director de programa revisan un tablero de indicadores" } },
      ],
    },
    {
      t: "recorrido",
      id: "recorrido",
      kicker: "Cómo se ve",
      titulo: "Así se ve un programa de tu universidad para un cliente corporativo, fase por fase",
      pie: "Datos de ejemplo: una universidad y su cliente del sector financiero.",
      items: [
        { fase: "Fase 1 · Planeación", titulo: "El resultado que la empresa quiere mover", texto: "Plan de la ruta con el indicador, las conductas y el cronograma, acordado con el cliente.", video: video(1, "Plan de la ruta de un programa, con el resultado esperado y el cronograma") },
        { fase: "Fase 2 · Diseño", titulo: "Un syllabus por competencias", texto: "Resultados de aprendizaje, actividades y rúbrica, aprobados por tu experto.", video: video(2, "Syllabus con resultados de aprendizaje de saber, hacer y ser y una rúbrica") },
        { fase: "Fase 3 · Virtualización", titulo: "El curso publicado en el LMS", texto: "En Moodle, Blackboard, Brightspace, SAP, Q10 o cualquier otro LMS, o en el LMS merahki.ai.", video: video(3, "Curso publicado en el LMS con video, interactivos y realidad aumentada") },
        { fase: "Fase 4 · Operación", titulo: "Un informe cada semana", texto: "Activos, en riesgo y avance de la cohorte, con recordatorios a quien se atrasa.", video: video(4, "Informe semanal de la cohorte con participantes activos, en riesgo y avance") },
        { fase: "Fase 5 · Credencial", titulo: "Una credencial que se verifica en segundos", texto: "POK la emite y la persona la comparte en su perfil profesional.", video: video(5, "Credencial verificable emitida con POK y compartida en una red profesional") },
        { fase: "Fase 6 · Mapa", titulo: "Las competencias que aplica cada persona", texto: "POK Skills Graphs suma las credenciales. Si se pacta, el jefe confirma qué conductas aplica.", video: video(6, "Perfil de competencias de una analista, con la confirmación de su jefe") },
        { fase: "Fase 7 · Resultados", titulo: "El informe que le entregas a tu cliente", texto: "Cómo se movió el indicador del negocio, con la evidencia de cada nivel.", video: video(7, "Informe de resultados del programa con el indicador antes y después") },
      ],
    },
    {
      t: "cifras",
      kicker: "Por qué merahki.ai",
      titulo: "merahki.ai ha virtualizado más de 20.000 horas de formación desde 2018",
      items: [
        { valor: "+20.000", etiqueta: "horas de formación virtualizadas desde 2018", fuente: "Proyectos de merahki.ai, 2018 a 2026" },
        { valor: "6 a 12", etiqueta: "semanas de la planeación a la primera cohorte", fuente: "Cronogramas de merahki.ai" },
        { valor: "1.627", etiqueta: "médicos certificados en el curso virtual de obesidad de Novo Nordisk", fuente: "Caso Novo Nordisk, cohortes 2024 a 2026", href: "/es/case-studies/novo-nordisk-obesidad-y-hemofilia" },
      ],
    },
    {
      t: "muro",
      kicker: "Clientes",
      titulo: "Universidades, empresas y entidades públicas que han trabajado con merahki.ai",
      claves: [],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen sobre la virtualización de cursos",
      items: [
        { q: "¿Qué diferencia hay entre virtualizar un curso y grabar las clases?", a: "Grabar deja el mismo curso presencial en video. Virtualizar lo rediseña con resultados de aprendizaje, actividades, evidencias y seguimiento de cada participante." },
        { q: "¿Quién pone el contenido?", a: "Tu universidad. Tu experto entrega el material y valida cada pieza. merahki.ai hace el diseño instruccional, lo adapta y lo produce." },
        { q: "¿Cuánto tarda virtualizar un curso?", a: "Entre 6 y 12 semanas desde la planeación hasta la primera cohorte. Depende de las horas, los módulos, los medios y la disponibilidad del experto." },
        { q: "¿Pueden montar el curso en el LMS de mi universidad?", a: "Sí. Lo montamos en Moodle, Blackboard, Brightspace, SAP, Q10 o cualquier otro LMS. Si no tienes uno, usamos el LMS merahki.ai." },
        { q: "¿Cómo se mide el resultado de negocio?", a: "Con el indicador que la empresa pacta antes del diseño. Al cierre recibe un informe de cómo se movió, con la evidencia de cada nivel." },
        { q: "¿Cómo se cotiza la virtualización?", a: "Con la solicitud de cotización a la medida. Nos cuentas el programa, para cuántas personas es y la fecha límite, y preparamos el alcance y el cronograma." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso es una reunión de 30 minutos sobre el cliente que quieres atender",
    texto: "Cuéntanos qué empresa quiere formar a su gente, para cuántas personas es y para cuándo. Te respondemos con el alcance y el cronograma.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar el programa." },
      { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
      { title: "El contenido es de tu universidad", desc: "Tu experto lo entrega y lo valida. Nosotros lo diseñamos y lo producimos." },
    ],
  },
};
