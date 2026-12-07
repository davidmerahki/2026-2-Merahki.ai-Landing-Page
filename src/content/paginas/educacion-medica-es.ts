import type { Medio, Pagina } from "./types";

// Educación médica continua (6-dic-2026, versión 2 con el marco de copy: StoryBrand para la página y lenguaje claro para cada frase).
// Vive en /es/medical-education. Casos: los seis de salud del home. Cifras del caso: /es/case-studies/uniandes-sanofi-microbiota.
// Definiciones (ACCME, WFME, pirámide de Miller, Ley 1581): guía del blog educacion-medica-continua-virtual-diseno.
// El merahki model, merahki learn y «quién pone qué» quedaron dentro de las funciones y las preguntas para no pasar de diez bloques.
// Marco: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)». Gemela en inglés: medical-education-en.ts.
const V = "/home-universidades/video/fases";
const CASO = "/es/case-studies/uniandes-sanofi-microbiota";
const F = "merahki.ai, caso Uniandes × Sanofi CHC";
const a = (href: string, texto: string) => `<a class="underline underline-offset-2" href="${href}">${texto}</a>`;
const fase = (n: number, alt: string, pie: string): Medio => ({ tipo: "video", src: `${V}/fase-${n}-720.mp4`, poster: `${V}/fase-${n}-poster.webp`, alt, pie });

export const pagina: Pagina = {
  clave: "educacion-medica",
  lang: "es",
  path: "/es/medical-education",
  altPath: "/medical-education",
  seo: {
    title: "Educación médica continua: programas con casos clínicos, trazabilidad y credenciales verificables | merahki.ai",
    description: "merahki.ai diseña, produce y opera educación médica continua para facultades, sociedades científicas y farmacéuticas, con informe semanal y credenciales verificables con POK.",
  },
  hero: {
    kicker: "Educación médica continua",
    titulo: "Educación médica continua de merahki.ai es el servicio para facultades, sociedades científicas y farmacéuticas que quieren formar médicos con trazabilidad",
    subtitulo: "Tu comité académico entrega el contenido y los casos clínicos, y merahki.ai diseña y produce el programa. Seguimos cada semana el avance de cada participante y certificamos con POK.",
    puntos: ["Casos clínicos que evalúan la decisión", "Informe semanal para el patrocinador", "Trazabilidad de cada participante", "Credenciales verificables con POK"],
    medio: fase(3, "Curso publicado en el LMS con una lección en video, una práctica de arrastrar y soltar y un escenario ramificado", "Entregable de la fase 3. Datos de ejemplo."),
    transicion: { texto: "Ver el caso Sanofi con Uniandes", href: CASO },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "El médico deja el curso a la mitad y el patrocinador no sabe quién avanza",
      items: [
        { titulo: "Los módulos largos no caben en su agenda", texto: "El médico tiene consulta, turnos y guardias. Un módulo largo se queda a la mitad." },
        { titulo: "La evaluación solo mide memoria", texto: "Las preguntas de memoria no muestran qué haría el médico frente al paciente." },
        { titulo: "Nadie tiene el dato de quién avanza", texto: "El patrocinador pregunta cada semana cuántos médicos avanzan. Si llega una auditoría, hay que reconstruir quién hizo qué y cuándo." },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Con merahki.ai el programa le sirve al médico, al comité y al patrocinador",
      cabecera: ["Hoy", "Con merahki.ai"],
      filas: [
        ["El médico deja a la mitad los módulos largos", "Los módulos son breves y asincrónicos, y el experto da sesiones en vivo puntuales"],
        ["La evaluación mide lo que el médico recuerda", "Los casos clínicos evalúan lo que el médico haría frente al paciente"],
        ["El patrocinador pregunta cada semana quién avanza", "El patrocinador recibe un informe semanal por participante, cohorte y programa"],
        ["Una auditoría obliga a reconstruir quién hizo qué", "El LMS registra la inscripción, el avance, las evaluaciones, la asistencia y la credencial"],
        ["El certificado en PDF no dice qué se evaluó", "La credencial de POK muestra el emisor, el aval, los criterios y la fecha"],
      ],
      nota: `Cómo se diseña un programa así: ${a("/es/blog/educacion-medica-continua-virtual-diseno", "guía de educación médica continua virtual")}.`,
    },
    {
      t: "cifras",
      kicker: "Caso Sanofi con Uniandes",
      titulo: "El programa de Sanofi con Uniandes pasó de producción a lanzamiento en ocho semanas",
      items: [
        { valor: "8 semanas", etiqueta: "de la producción al lanzamiento", fuente: F, href: CASO },
        { valor: "+95", etiqueta: "insignias digitales para médicos generales y pediatras en la primera fase", fuente: F, href: CASO },
        { valor: "8 países", etiqueta: "de América Latina alcanzados", fuente: F, href: CASO },
        { valor: "+200", etiqueta: "alergólogos capacitados en la segunda fase, con la misma base de módulos", fuente: F, href: CASO },
      ],
    },
    {
      t: "casos",
      kicker: "Casos",
      titulo: "Facultades, farmacéuticas y clínicas han hecho sus programas de salud con merahki.ai",
      items: [
        { cliente: "Sanofi con Uniandes", contexto: "Salud · 2022", texto: "Programa de microbiota y probióticos de la Facultad de Medicina de Uniandes, con el aval de la Sociedad Iberoamericana de Microbiota, Probióticos y Prebióticos.", href: CASO, enlace: "Ver el caso completo" },
        { cliente: "AstraZeneca", contexto: "Salud · 2022", texto: "Programa de formación médica sobre insuficiencia cardíaca, hecho con la Universidad de los Andes." },
        { cliente: "Novo Nordisk con Uniandes", contexto: "Salud · 2025 y 2026", texto: "Curso de obesidad de la Dirección de Educación Continua de Uniandes. En 2026, merahki.ai hizo el seguimiento personalizado a 1.000 participantes." },
        { cliente: "Merck", contexto: "Salud · 2026", texto: "Curso Hipotiroidismo 360°, producido con la Facultad de Medicina de Uniandes, con Merck como patrocinador." },
        { cliente: "Clínica Shaio", contexto: "Salud · 2026", texto: "Curso sobre inteligencia artificial para profesionales de la salud." },
        { cliente: "Abbott", contexto: "Salud · 2020", texto: "Programa de formación para médicos que terminó con 150 profesionales certificados." },
      ],
    },
    {
      t: "pasos",
      kicker: "Cómo empezamos",
      titulo: "Tu programa puede estar listo para su primera cohorte en unas ocho semanas",
      items: [
        { titulo: "Reunión de 30 minutos", texto: "Nos cuentas el tema clínico, el público y quién avala y patrocina." },
        { titulo: "Propuesta por escrito", texto: "Recibes el alcance, los entregables y el cronograma." },
        { titulo: "Diseño y producción con tu comité", texto: "Tu comité entrega el contenido y los casos. Nosotros diseñamos y producimos, y tu comité aprueba cada entregable." },
        { titulo: "Primera cohorte con informe semanal", texto: "La universidad y el patrocinador ven cada semana quién avanza, quién se atrasa y quién terminó." },
      ],
    },
    {
      t: "funciones",
      id: "que-hacemos",
      kicker: "Lo que hacemos",
      titulo: "merahki.ai diseña, produce y certifica el programa con tu comité académico",
      texto: "Tu institución pone el contenido clínico, los expertos que lo validan, el aval académico y la convocatoria de participantes.",
      columnas: 4,
      items: [
        { etiqueta: "Diseño", titulo: "Diseño desde las competencias clínicas", texto: `Con tu experto partimos del problema clínico que el médico enfrenta en consulta. De ahí salen los resultados de aprendizaje y su evaluación, con el ${a("/es/merahki-model", "merahki model")}.` },
        { etiqueta: "Evaluación", titulo: "Casos clínicos que evalúan la decisión", texto: "Producimos los casos que entrega tu comité como casos ramificados, simulaciones y videos. La retroalimentación de cada caso cita la evidencia." },
        { etiqueta: "Producción", titulo: "Producción con IA y revisión humana", texto: `${a("/es/merahki-learn", "merahki learn")} prepara con agentes de IA la primera versión de cada entregable. Un diseñador instruccional la revisa y tu comité académico la aprueba.` },
        { etiqueta: "Credencial", titulo: "Credenciales verificables con POK", texto: `POK emite la credencial en Open Badges 3.0 y W3C Verifiable Credentials. Un hospital o una aseguradora la verifica en segundos. ${a("/es/certification", "Ver credenciales con POK")}.` },
      ],
    },
    {
      t: "fila",
      id: "trazabilidad",
      kicker: "Operación y trazabilidad",
      titulo: "Cada semana la universidad y el patrocinador ven quién avanza y quién se atrasa",
      texto: "El informe sale por participante, cohorte y programa mientras el curso corre. Quien se atrasa recibe un recordatorio. En el curso de Obesidad 2026 de Novo Nordisk con Uniandes, merahki.ai hizo el seguimiento personalizado a 1.000 participantes.",
      puntos: [
        "El LMS registra la inscripción, el avance, los intentos, la asistencia y la credencial de cada participante.",
        "La mesa de ayuda responde con tiempos pactados y un agente de IA atiende las preguntas frecuentes.",
        "Los datos personales se tratan según la Ley 1581 de 2012 y los casos clínicos se anonimizan.",
      ],
      medio: fase(4, "Informe semanal de una cohorte con participantes activos y en riesgo", "Entregable de la fase 4. Datos de ejemplo."),
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen facultades, sociedades y farmacéuticas",
      items: [
        { q: "¿Qué es la educación médica continua?", a: "Es la formación con la que el médico mantiene y amplía lo que usa con sus pacientes, según el ACCME. Abarca conocimientos, habilidades y desempeño profesional. La Federación Mundial de Educación Médica la llama desarrollo profesional continuo." },
        { q: "¿Quién escribe los casos clínicos y las preguntas de evaluación?", a: "Tu comité académico y tus expertos. Nosotros diseñamos cómo se evalúa cada resultado de aprendizaje, adaptamos el material al formato de cada pieza y lo producimos." },
        { q: "¿Puede un laboratorio farmacéutico patrocinar el programa?", a: "Sí, como aliado corporativo. Así participó Sanofi CHC en el programa con Uniandes. La universidad y la sociedad científica responden por el contenido clínico, y el mensaje comercial queda fuera del programa." },
        { q: "¿Cómo se evalúa la competencia clínica en un curso virtual?", a: "Con evaluaciones que suben por la pirámide de Miller. Las preguntas miden lo que el médico sabe. Los casos con decisiones miden si sabe cómo actuar. Los casos ramificados y las simulaciones evalúan lo que demuestra. Las rúbricas hacen comparables las respuestas abiertas." },
        { q: "¿Qué lleva la credencial?", a: "Lleva el emisor, el aval académico, las competencias, los criterios, la intensidad horaria, la fecha y un enlace de verificación. Un hospital o una aseguradora la comprueba sin escribirle a la universidad." },
        { q: "¿Cómo se mide si el programa sirvió?", a: "Con los cuatro niveles de Kirkpatrick. Los niveles 1 y 2 van en todo programa: la utilidad percibida y el aprendizaje certificado. Los niveles 3 y 4 se miden cuando se pactan en la planeación. Son lo que el médico aplica en su práctica y el indicador que la organización quería mover." },
        { q: "¿Funciona con el LMS de nuestra facultad?", a: "Sí. El programa se instala en el LMS de tu institución, en SCORM o xAPI, o en el LMS merahki.ai si no tienen uno. El de Sanofi con Uniandes se montó en el LMS de la universidad." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "Tu próximo programa de educación médica empieza con una reunión de 30 minutos",
    texto: "Nos cuentas el tema clínico, el público y quién avala y patrocina. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar tu programa." },
      { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
