import type { Pagina } from "./types";

// Credenciales verificables con POK (6-dic-2026, versión 2 con el marco de copy: StoryBrand para la página y lenguaje
// claro para cada frase). Página transversal a universidades, empresas y gobiernos. Reemplaza «Certification at Scale».
// POK = Skills Intelligence & Credential Infrastructure: la emisión es la puerta de entrada gratuita y el producto son
// los datos de habilidades (nota «POK — Skills Intelligence (posicionamiento 2026)»). Nunca «la plataforma global de
// credenciales digitales». POK emite desde el LMS que la organización ya usa o desde el LMS merahki.ai.
// Reglas de copy: ~/.claude/work/mapa-sitio/spec.md. Marco: «Sitio merahki.ai - Marco de copy para páginas internas
// (2026-12-06)». Gemela en inglés: pok-credentials-en.ts.
const V = "/home-universidades/video/fases-emp";
const enlace = (href: string, texto: string) => `<a class="underline underline-offset-2" href="${href}">${texto}</a>`;

export const pagina: Pagina = {
  clave: "credenciales-pok",
  lang: "es",
  path: "/es/certification",
  altPath: "/certification",
  seo: {
    title: "Credenciales verificables con POK: certificación por competencias y datos de habilidades | merahki.ai",
    description: "merahki.ai diseña qué certifica cada credencial y POK la emite con Open Badges 3.0 y W3C Verifiable Credentials. Cada credencial se vuelve un dato de habilidades: la brecha de cada persona frente a su cargo.",
  },
  hero: {
    kicker: "Credenciales verificables con POK",
    titulo: "Certifica lo que tu gente sabe hacer con credenciales que cualquiera verifica en segundos",
    subtitulo: "merahki.ai diseña qué certifica cada credencial y con qué evidencia. POK la emite desde el LMS que ya usas y la convierte en datos de habilidades: qué domina cada persona y qué le falta.",
    puntos: ["+1.100 organizaciones emiten con POK", "Open Badges 3.0 y W3C Verifiable Credentials", "Verificación en segundos", "Emisión desde tu LMS"],
    medio: { tipo: "video", src: `${V}/fase-5-720.mp4`, poster: `${V}/fase-5-poster.webp`, alt: "Credencial verificable emitida con POK que certifica los resultados de aprendizaje del programa y se comparte y verifica en LinkedIn", pie: "Datos de ejemplo." },
    transicion: { texto: "Ver una credencial de ejemplo", href: "#ejemplo" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "El certificado en PDF no prueba qué sabe hacer la persona ni deja datos",
      remate: "Entregas cientos de certificados y no puedes decir qué sabe hacer tu gente. Lo que una persona aprendió debería poder comprobarse sin llamar a nadie.",
      items: [
        { titulo: "No dice qué certifica", texto: "El diseño es bonito, pero el PDF no menciona competencias ni evidencia." },
        { titulo: "Comprobarlo exige llamar a quien lo emitió", texto: "Nadie confirma que es auténtico sin preguntarle a tu organización, y cualquiera puede editar el archivo." },
        { titulo: "Emitirlo cierra el proceso sin dejar datos", texto: "Terminas el programa sin saber qué competencias tiene tu gente ni cuáles le faltan para su cargo." },
      ],
    },
    {
      t: "recorrido",
      id: "ejemplo",
      kicker: "Un ejemplo paso a paso",
      titulo: "Cada credencial se emite, se suma al perfil de la persona y muestra la brecha que sigue",
      texto: "POK es Skills Intelligence & Credential Infrastructure. Emitir es la puerta de entrada gratuita, y el producto son los datos de habilidades. <strong>merahki.ai estructura y orquesta</strong> la credencial, y POK la emite y la convierte en datos.",
      pie: "Datos de ejemplo.",
      items: [
        { fase: "1 · Emite", titulo: "POK emite la credencial cuando el evaluador aprueba la evidencia", texto: "Lleva la marca de tu organización, dice qué competencias certifica y la persona la comparte en LinkedIn.", video: { src: "/home-universidades/video/fases/fase-5-720.mp4", poster: "/home-universidades/video/fases/fase-5-poster.webp", alt: "Entregable de la fase 5: la credencial verificable emitida con POK, que certifica los resultados de aprendizaje del syllabus y se comparte y verifica en LinkedIn. Datos de ejemplo." } },
        { fase: "2 · Suma", titulo: "POK Skills Graphs suma las credenciales al perfil de cada persona", texto: "Muestra qué competencias demuestra hoy, con evidencia. Si se pacta, entre 30 y 90 días después un observador confirma qué conductas aplica en el trabajo.", video: { src: "/home-universidades/video/fases-emp/fase-6-720.mp4", poster: "/home-universidades/video/fases-emp/fase-6-poster.webp", alt: "Perfil de competencias de una analista en POK Skills Graphs, con su línea base, su nivel actual y el seguimiento en el que su jefe confirma las conductas que aplica" } },
        { fase: "3 · Compara", titulo: "POK Skills Intelligence compara a cada persona con su cargo y propone qué formación sigue", texto: "El informe muestra la brecha antes y después del programa. Los datos de cada organización quedan en su propio espacio y ninguna otra los ve.", video: { src: "/home-universidades/video/fases-emp/fase-7-720.mp4", poster: "/home-universidades/video/fases-emp/fase-7-poster.webp", alt: "Ejemplo de informe de resultados con la brecha de aprendizaje antes y después, la cadena de evidencia del nivel 1 al 4 y la siguiente brecha" } },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Con POK, cada credencial se verifica en segundos y deja datos de habilidades",
      cabecera: ["Con un certificado en PDF", "Con una credencial de POK"],
      filas: [
        ["No prueba lo que la persona sabe hacer", "Dice qué competencias certifica, con qué evidencia y con qué criterio"],
        ["Para comprobarlo hay que llamar a quien lo emitió", "Cualquier persona la verifica en segundos con un enlace"],
        ["Se queda en un correo y nadie lo ve", "La persona la comparte en LinkedIn con la marca de tu organización"],
        ["Cada sistema lo guarda en un formato distinto", "Sigue estándares abiertos que cualquier sistema compatible lee"],
        ["Después de emitirlo no queda ningún dato", "Alimenta el perfil de competencias de la persona y el mapa de tu organización"],
      ],
    },
    {
      t: "pasos",
      kicker: "Cómo empezamos",
      titulo: "Certificar con POK toma cuatro pasos, y el primero es una reunión de 30 minutos",
      texto: `Los pasos siguen las fases del ${enlace("/es/merahki-model", "merahki model")}.`,
      items: [
        { titulo: "Reunión de 30 minutos", texto: "Nos cuentas qué quieres certificar y a quién. Después recibes la propuesta con alcance, cronograma y forma de pago." },
        { nivel: "Fase 2 · Diseño", titulo: "merahki.ai define qué certifica", texto: "La competencia, los resultados de aprendizaje y la evidencia con su rúbrica, validados por tus expertos." },
        { nivel: "Fase 5 · Credencial", titulo: "POK emite al aprobar la evidencia", texto: "Con la marca de tu organización y con estándares abiertos, lista para compartir y verificar." },
        { nivel: "Fases 6 y 7 · Datos", titulo: "POK muestra qué domina y qué falta", texto: "POK Skills Graphs suma las credenciales al perfil de cada persona. POK Skills Intelligence muestra la brecha que sigue." },
      ],
    },
    {
      t: "cifras",
      kicker: "Por qué POK",
      titulo: "Más de 1.100 organizaciones ya emiten sus credenciales con POK",
      items: [
        { valor: "+1.100", etiqueta: "organizaciones emiten credenciales con POK", fuente: "POK", href: "https://pok.tech" },
        { valor: "Convenio 500", etiqueta: "de la Agencia Atenea: merahki.ai y POK están certificadas para diseñar microcredenciales de empleabilidad", fuente: "Agencia Atenea" },
      ],
    },
    {
      t: "funciones",
      kicker: "Qué incluye",
      titulo: "El servicio incluye cinco capacidades, desde el diseño de la credencial hasta los datos",
      items: [
        { etiqueta: "Diseño", titulo: "Credenciales diseñadas por competencias", texto: "merahki.ai define la competencia, los resultados de aprendizaje y la evidencia que la persona debe aprobar. Si el programa lo pide, alinea la credencial con la CUOC o el Marco Nacional de Cualificaciones." },
        { etiqueta: "Emisión", titulo: "Emisión automática al aprobar la evidencia", texto: "Cuando el evaluador aprueba la evidencia con la rúbrica, POK emite la credencial con tu marca. Si un proceso lo exige, también sale como el certificado de tu plataforma." },
        { etiqueta: "Verificación", titulo: "Verificación en segundos con estándares abiertos", texto: "Cada credencial cumple Open Badges 3.0, W3C Verifiable Credentials, CLR 2.0 y Europass. Cualquier persona la comprueba con un enlace. La verificación en blockchain es opcional." },
        { etiqueta: "Rutas", titulo: "Credenciales apilables en una ruta", texto: "Varias credenciales cortas se suman hacia una certificación mayor. Cada persona avanza por etapas y lleva la prueba de cada una." },
        { etiqueta: "Datos de habilidades", titulo: "POK Skills Intelligence y POK Skills Graphs", texto: "Skills Intelligence mide la brecha de cada persona frente a su cargo. Skills Graphs conecta programas, cursos y credenciales con las competencias que desarrollan." },
      ],
    },
    {
      t: "enlace",
      kicker: "Pruébalo",
      titulo: "Recorre la demo de POK Skills Intelligence con datos de ejemplo",
      texto: "El recorrido toma unos diez minutos y se abre en pok.tech. Ahí también está el de POK Skills Graphs.",
      boton: { texto: "Empezar el recorrido", href: "https://www.pok.tech/skillsmanagement/skillsintelligence/" },
    },
    {
      t: "audiencias",
      kicker: "Para quién",
      titulo: "Universidades, empresas y gobiernos certifican con POK, cada uno con su propio uso",
      items: [
        { titulo: "Universidades", texto: `Microcredenciales apilables con la marca de la universidad, alineadas con el Marco Nacional de Cualificaciones cuando el programa lo pide. Más en ${enlace("/es/growth-for-universities", "microcredenciales")}.` },
        { titulo: "Empresas", texto: `La certificación de tu equipo por las competencias de cada cargo, y la de tu producto para ${enlace("/es/customer-education", "tus clientes")} y ${enlace("/es/partner-academies", "tus aliados")}.` },
        { titulo: "Gobiernos", texto: `La certificación de servidores, beneficiarios y docentes, con el informe que pide el supervisor del contrato. Más en ${enlace("/es/gobiernos", "merahki.ai para gobiernos")}.` },
      ],
    },
    {
      t: "casos",
      kicker: "Lo que nos piden",
      titulo: "Las organizaciones nos piden credenciales que prueben competencias y se conecten con sus sistemas",
      texto: "Son proyectos que nos pidieron cotizar. No publicamos el nombre de la organización.",
      items: [
        { cliente: "Empresa de telecomunicaciones", contexto: "Universidad corporativa", texto: "Credenciales por competencias para sus empleados y los aliados de su canal, conectadas con su sistema de gestión humana." },
        { cliente: "Caja de compensación", contexto: "Microcredenciales para empresas afiliadas", texto: "Microcredenciales con retos aplicados en cada empresa afiliada y seguimiento a los tres meses." },
        { cliente: "Organización social", contexto: "Certificación de microempresas", texto: "Formar gratis a microempresas hasta su certificación y darles una insignia verificable." },
      ],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen sobre las credenciales verificables con POK",
      items: [
        { q: "¿Qué es una credencial verificable?", a: "Es un registro digital firmado de lo que una persona logró. Dice quién la emitió, a quién, cuándo, qué competencias certifica y con qué evidencia. Cualquiera la comprueba en segundos." },
        { q: "¿Qué hace POK además de emitir?", a: "Convierte cada credencial en datos de habilidades. POK Skills Intelligence mide la brecha de cada persona frente a su cargo. POK Skills Graphs conecta programas, cursos y credenciales con las competencias que desarrollan." },
        { q: "¿Funciona con nuestro LMS?", a: "Sí. POK emite desde el LMS de tu organización o desde el LMS merahki.ai. La credencial sale cuando la persona cumple." },
        { q: "¿Qué estándares usa?", a: "Open Badges 3.0 y W3C Verifiable Credentials, además de CLR 2.0 y Europass. La credencial se lee en cualquier sistema compatible." },
        { q: "¿Tenemos que usar blockchain?", a: "No. La verificación en blockchain es opcional, y hay una versión gratuita que no la usa." },
        { q: "¿Quién define qué certifica la credencial?", a: "merahki.ai, con tus expertos. Define la competencia, los resultados de aprendizaje y la evidencia. Tu organización aprueba el diseño y la credencial lleva su marca." },
        { q: "¿Cómo se protegen los datos?", a: "Se tratan según la Ley 1581 de 2012. En Skills Intelligence, los datos de cada organización quedan en su propio espacio y ninguna otra organización los ve." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "Tu primera cohorte puede empezar en unas ocho semanas, con la credencial diseñada",
    texto: "Nos cuentas qué quieres certificar y a quién. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar tu programa." },
      { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
