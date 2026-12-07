import type { Pagina } from "./types";

// Partner Education (6-dic-2026, versión 2 con el marco de copy: StoryBrand para la página y lenguaje claro para cada frase).
// Formación y certificación de distribuidores, canal, prescriptores y proveedores. Reemplaza la página «Partner Academies».
// Fuente del mensaje: home de empresas (audiencias, fricciones, lo que nos piden y preguntas) y la página del merahki model.
// Lo que se configura en cada proyecto lleva «Por proyecto». Marco: «Sitio merahki.ai - Marco de copy para páginas internas
// (2026-12-06)». Gemela en inglés: partner-education-en.ts.
const V = "/home-universidades/video/fases-emp";
const enlace = (href: string, texto: string) => `<a class="underline underline-offset-2" href="${href}">${texto}</a>`;
const PP = "Por proyecto";

export const pagina: Pagina = {
  clave: "partner-education",
  lang: "es",
  path: "/es/partner-academies",
  altPath: "/partner-academies",
  seo: {
    title: "Partner Education: formación y certificación de distribuidores y aliados | merahki.ai",
    description: "merahki.ai diseña, produce y opera la formación de tus distribuidores, canales y aliados, con una ruta por tipo de aliado, credenciales verificables con POK y un informe cada semana de quién terminó.",
  },
  hero: {
    kicker: "Partner Education",
    titulo: "Partner Education de merahki.ai es la formación y certificación de tus aliados para que sepan vender y atender tu producto",
    subtitulo: "Cada distribuidor, prescriptor o proveedor sigue una ruta con tu marca y recibe una credencial verificable de POK al demostrar lo que sabe. Cada semana ves qué aliados terminaron.",
    puntos: ["Una ruta por tipo de aliado", "Cursos cortos desde el celular", "Credencial verificable con POK", "Informe semanal por aliado"],
    medio: { tipo: "video", src: `${V}/fase-5-720.mp4`, poster: `${V}/fase-5-poster.webp`, alt: "Credencial verificable emitida con POK que certifica los resultados de aprendizaje y se comparte y verifica en LinkedIn", pie: "Datos de ejemplo." },
    transicion: { texto: "Ver credenciales con POK", href: "/es/certification" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Cada aliado aprende distinto y no sabes cuál está preparado para vender tu producto",
      items: [
        { titulo: "Formas a cada aliado uno por uno", texto: "Tu equipo comercial y técnico capacita a cada aliado por separado, y la formación no alcanza para toda la red." },
        { titulo: "Tus aliados pasan el día en visitas", texto: "No tienen tiempo de sentarse frente a un computador a tomar un curso." },
        { titulo: "No puedes probar quién está certificado", texto: "No sabes qué aliados terminaron la formación, y tu cliente no tiene cómo comprobar quién está certificado para vender tu producto." },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Cada tipo de aliado sigue la misma ruta y tú ves quién se certificó",
      cabecera: ["Hoy", "Con Partner Education"],
      filas: [
        ["Formas a cada aliado uno por uno", "Rutas con tu marca forman a cientos de aliados a la vez"],
        ["Cada aliado aprende distinto según quién lo capacite", "Cada tipo de aliado sigue la misma ruta, con tus productos y tus casos"],
        ["Tus aliados no tienen tiempo de sentarse frente a un computador", "Toman cursos cortos desde el celular, y por WhatsApp (por proyecto)"],
        ["No sabes qué aliados terminaron", "Cada semana llega el informe por persona, aliado y programa"],
        ["Nadie puede comprobar quién está certificado", "Tu cliente verifica en segundos la credencial que emite POK"],
      ],
    },
    {
      t: "casos",
      kicker: "Casos y solicitudes",
      titulo: "Empresas, fundaciones y gremios nos piden formar a quienes trabajan con ellos",
      texto: "La Cámara Colombo Japonesa es cliente de merahki.ai. Los otros dos son proyectos que nos pidieron cotizar, y no publicamos su nombre.",
      items: [
        { cliente: "Empresa de telecomunicaciones", contexto: "Lo que nos piden · Universidad corporativa", texto: "Homologar lo que aprenden sus empleados y los aliados de su canal, con competencias por cargo, credenciales verificables e integración con SAP." },
        { cliente: "Fundación de salud", contexto: "Lo que nos piden · Personal de hospitales aliados", texto: "Una ruta virtual para el personal de los hospitales aliados, con el seguimiento de quién se inscribe y quién termina." },
        { cliente: "Cámara Colombo Japonesa", contexto: "Cultura y negocios con Japón · 2026", texto: "Formación sobre la cultura japonesa y la forma de hacer negocios con Japón." },
      ],
    },
    {
      t: "pasos",
      kicker: "Cómo empezamos",
      titulo: "Tu primera ruta para aliados se construye en cuatro pasos",
      items: [
        { titulo: "Reunión de 30 minutos", texto: "Nos cuentas qué tipos de aliado vas a formar y qué debe dominar cada uno." },
        { titulo: "Propuesta por escrito", texto: "Recibes las rutas, la credencial, el indicador que quieres mover y el cronograma." },
        { titulo: "Ruta con tu marca", texto: `merahki.ai adapta y produce el material de tu empresa con ${enlace("/es/merahki-learn", "merahki learn")}, en tu LMS, en el ${enlace("/es/lms", "LMS merahki.ai")} o para el celular.` },
        { titulo: "Operación con informe semanal", texto: "Cada semana ves qué aliados avanzan, y POK certifica a quien aprueba la evidencia." },
      ],
    },
    {
      t: "funciones",
      id: "incluye",
      kicker: "Qué incluye",
      titulo: "Partner Education incluye seis servicios, de la ruta por tipo de aliado a la medición",
      texto: "Lo marcado «por proyecto» se define contigo y queda escrito en la propuesta.",
      items: [
        { titulo: "Rutas por tipo de aliado", texto: "Diseñamos cada ruta desde lo que ese aliado debe dominar para vender y atender.", puntos: ["Distribuidores y canal: conocer, presentar y resolver dudas", "Prescriptores: cuándo y cómo recomendar tu producto", "Proveedores: instalar y atender con tu estándar"] },
        { titulo: "Onboarding de aliados nuevos", texto: "Quien entra a tu red sigue una ruta corta para empezar a vender, con seguimiento de cada paso." },
        { titulo: "Cursos cortos desde el celular", texto: `El aliado los toma entre una visita y otra. ${enlace("/es/tipos-de-contenido-interactivo", "Ver el catálogo de experiencias")}.`, puntos: ["Funcionan en el celular", "Por WhatsApp (por proyecto)"] },
        { titulo: "Certificación verificable con POK", texto: "POK emite la credencial cuando el aliado aprueba la evidencia. Sabes quién está certificado y tu cliente lo comprueba en segundos." },
        { titulo: "Informe semanal por aliado", texto: "Es lo que más nos piden: 13 de 20 empresas que nos pidieron propuesta quieren saber quién avanza.", puntos: ["Por persona, aliado y programa", "Recordatorios por correo, y por WhatsApp (por proyecto)", "Tu gerente de canal sabe a quién llamar"] },
        { etiqueta: PP, titulo: "Comparación de resultados", texto: "Comparamos los resultados de los aliados certificados con los de los demás, por ejemplo en las ventas del canal." },
      ],
    },
    {
      t: "fila",
      id: "mapa",
      kicker: "Mapa de competencias",
      titulo: "El mapa de competencias muestra qué sabe cada aliado y dónde reforzar",
      texto: "Cada credencial suma al perfil de la persona. POK Skills Graphs conecta los cursos y las credenciales con las competencias que desarrollan. Así ves qué domina tu red y qué le falta.",
      puntos: ["<strong>Por proyecto:</strong> entre 30 y 90 días después, alguien de tu equipo confirma qué aplica el aliado con tus clientes."],
      medio: { tipo: "video", src: `${V}/fase-6-720.mp4`, poster: `${V}/fase-6-poster.webp`, alt: "Perfil de competencias de una persona con su línea base y su nivel actual, y el seguimiento en el que se confirman las conductas que aplica", pie: "Datos de ejemplo." },
      invertir: true,
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen sobre Partner Education",
      items: [
        { q: "¿Qué es Partner Education?", a: "Es la formación que una empresa da a sus distribuidores, canal, prescriptores y proveedores. Sirve para que vendan, recomienden y atiendan su producto con el estándar de la marca." },
        { q: "¿Los aliados pueden formarse desde el celular?", a: "Sí. Las rutas funcionan en el celular y, cuando el proyecto lo incluye, algunos cursos cortos se toman por WhatsApp." },
        { q: "¿Cómo sabemos qué aliados están certificados?", a: "Por la credencial verificable de POK que recibe cada aliado al aprobar la evidencia. Tú ves la lista de certificados y tu cliente comprueba la credencial en segundos." },
        { q: "¿Los aliados ven la formación de nuestro equipo o de nuestros clientes?", a: "No. Cada audiencia tiene su propia ruta, con tu marca y sus propios datos." },
        { q: "¿Quién pone el contenido?", a: "Tu empresa. Entrega el material de sus productos y sus expertos lo validan. merahki.ai lo adapta, lo produce y lo opera. Los contenidos, el diseño y la marca son de tu empresa." },
        { q: "¿Podemos usar nuestro LMS?", a: "Sí. La ruta se instala en el LMS que usa tu empresa, en SCORM o xAPI. Si no tienes uno, queda en el LMS merahki.ai con tu marca." },
        { q: "¿Se conecta con nuestro CRM?", a: "Sí, cuando el programa lo necesita. El alcance de la integración va en la propuesta." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "La primera ruta para tus aliados puede estar lista en unas ocho semanas",
    texto: "Nos cuentas a qué aliados quieres formar y qué deben dominar para vender y atender tu producto. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar tu programa." },
      { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
