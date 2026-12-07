import type { Medio, Pagina } from "./types";

// Educación médica continua (6-dic-2026, versión 2 con el marco de copy: StoryBrand para la página y lenguaje claro para cada frase).
// Vive en /es/medical-education. Casos: los seis de salud del home. Cifras del caso: /es/case-studies/sanofi-educacion-medica (6-dic-2026: sin Uniandes y solo cifras verificadas).
// Definiciones (ACCME, WFME, pirámide de Miller, Ley 1581): guía del blog educacion-medica-continua-virtual-diseno.
// El merahki model, merahki learn y «quién pone qué» quedaron dentro de las funciones y las preguntas para no pasar de diez bloques.
// Marco: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)». Gemela en inglés: medical-education-en.ts.
const V = "/home-universidades/video/fases";
const CASO = "/es/case-studies/sanofi-educacion-medica";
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
    transicion: { texto: "Ver el caso Sanofi", href: CASO },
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
      kicker: "Caso Sanofi",
      titulo: "El programa de microbiota de Sanofi certificó a 96 médicos de 8 países",
      items: [
        { valor: "96", etiqueta: "médicos certificados en el programa de microbiota de 100 horas", fuente: "Registro de proyectos de merahki.ai, 2022", href: CASO },
          { valor: "8", etiqueta: "países con médicos certificados en el programa de microbiota", fuente: "Video de cierre del programa, Sanofi, 2022", href: CASO },
          { valor: "206", etiqueta: "inscritos en el curso de alergología, la mayoría médicos generales y pediatras", fuente: "Formulario de inscripción del curso, 2024", href: CASO },
          { valor: "87 %", etiqueta: "de los invitados del evento de 2024 recibieron su certificado (214 de 246)", fuente: "Informe de asistencia y certificación del evento, abril de 2024", href: CASO },
      ],
    },
    {
      t: "casos",
      kicker: "Casos",
      titulo: "Farmacéuticas, clínicas y empresas de salud han hecho sus programas con merahki.ai",
      items: [
        { cliente: "Sanofi", contexto: "Salud · 2022-2024", texto: "Programa de microbiota de 100 horas con 96 médicos certificados, curso de alergología de 12 conferencias y certificación de 214 invitados de un evento.", href: "/es/case-studies/sanofi-educacion-medica", enlace: "Ver el caso completo" },
          { cliente: "Novo Nordisk", contexto: "Salud · 2023-2026", texto: "Curso de obesidad de 48 conferencias que certificó a 1.627 médicos en cinco cohortes, y curso de hemofilia de 29 videos.", href: "/es/case-studies/novo-nordisk-obesidad-y-hemofilia", enlace: "Ver el caso completo" },
          { cliente: "Merck", contexto: "Salud · 2026", texto: "Curso Hipotiroidismo 360°: 24 videos en 8 módulos en el LMS merahki.ai. 749 médicos de Colombia, Perú y Ecuador se inscribieron en tres semanas.", href: "/es/case-studies/merck-hipotiroidismo-360", enlace: "Ver el caso completo" },
          { cliente: "AstraZeneca", contexto: "Salud · 2022", texto: "Curso virtual de insuficiencia cardíaca con 23 conferencias de 20 especialistas de Colombia y Perú. 100 inscritos y nota promedio de 9,2 sobre 10.", href: "/es/case-studies/astrazeneca-insuficiencia-cardiaca", enlace: "Ver el caso completo" },
          { cliente: "Novartis", contexto: "Salud · 2022", texto: "Curso virtual de espondiloartritis para atención primaria: 4 módulos, 9 conferencias de especialistas, lecturas de apoyo y evaluaciones.", href: "/es/case-studies/novartis-espondiloartritis", enlace: "Ver el caso completo" },
          { cliente: "Clínica Shaio", contexto: "Salud · 2026", texto: "Aula virtual del curso de tecnologías digitales e IA: 7 unidades y dos grupos con 16 horas de sesiones cada uno, en 2026.", href: "/es/case-studies/clinica-shaio-ia-profesionales-salud", enlace: "Ver el caso completo" },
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
      texto: "El informe sale por participante, cohorte y programa mientras el curso corre. Quien se atrasa recibe un recordatorio. En el curso de obesidad de Novo Nordisk, merahki.ai preparó 56 correos de convocatoria y seguimiento, y se certificaron 1.627 médicos en cinco cohortes.",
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
        { q: "¿Puede un laboratorio farmacéutico patrocinar el programa?", a: "Sí, como aliado corporativo. Así participaron Sanofi, Novo Nordisk y Merck en sus programas. La institución académica y la sociedad científica responden por el contenido clínico, y el mensaje comercial queda fuera del programa." },
        { q: "¿Cómo se evalúa la competencia clínica en un curso virtual?", a: "Con evaluaciones que suben por la pirámide de Miller. Las preguntas miden lo que el médico sabe. Los casos con decisiones miden si sabe cómo actuar. Los casos ramificados y las simulaciones evalúan lo que demuestra. Las rúbricas hacen comparables las respuestas abiertas." },
        { q: "¿Qué lleva la credencial?", a: "Lleva el emisor, el aval académico, las competencias, los criterios, la intensidad horaria, la fecha y un enlace de verificación. Un hospital o una aseguradora la comprueba sin escribirle a la universidad." },
        { q: "¿Cómo se mide si el programa sirvió?", a: "Con los cuatro niveles de Kirkpatrick. Los niveles 1 y 2 van en todo programa: la utilidad percibida y el aprendizaje certificado. Los niveles 3 y 4 se miden cuando se pactan en la planeación. Son lo que el médico aplica en su práctica y el indicador que la organización quería mover." },
        { q: "¿Funciona con el LMS de nuestra facultad?", a: "Sí. El programa se instala en el LMS de tu institución, en SCORM o xAPI, o en el LMS merahki.ai si no tienen uno. El curso de Merck, por ejemplo, quedó en el LMS merahki.ai." },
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
