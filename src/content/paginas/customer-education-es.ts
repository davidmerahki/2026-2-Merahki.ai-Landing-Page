import type { Pagina } from "./types";

// Customer Education (6-dic-2026, versión 2 con el marco de copy: StoryBrand para la página y lenguaje claro para cada frase).
// Absorbe Adopción de producto (/es/product-adoption) y Education-Led Growth (/education-led-growth), que redirigen aquí.
// Fuente del mensaje: home de empresas, página del merahki model, nota «Education-Led Growth (ELG)» y
// «Forrester - Drive Business Success Through Customer Education (2024)». Regla del nivel 4 del merahki model: la adopción
// de una función es la señal y el indicador es lo que produce (la renovación de la cuenta). Las cifras de Forrester van solo
// con su fuente. Marco: «Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06)». Gemela: customer-education-en.ts.
const V = "/home-universidades/video/fases-emp";
const FORRESTER = "https://thoughtleadership.forrester.com/go/intellum/customer_education_ebook/47";
const enlace = (href: string, texto: string) => `<a class="underline underline-offset-2" href="${href}">${texto}</a>`;
const PP = "Por proyecto";

export const pagina: Pagina = {
  clave: "customer-education",
  lang: "es",
  path: "/es/customer-education",
  altPath: "/customer-education",
  seo: {
    title: "Customer Education: la academia que forma a tus clientes en tu producto | merahki.ai",
    description: "merahki.ai diseña, produce y opera la academia de tus clientes: onboarding, adopción de producto y certificación con POK, con un informe cada semana de qué cuentas avanzan y cuáles se atrasan.",
  },
  hero: {
    kicker: "Customer Education",
    titulo: "Customer Education de merahki.ai es la academia que forma a tus clientes para que usen tu producto y lo renueven",
    subtitulo: "Tus clientes aprenden a usar tu producto con tu marca, y cada semana ves qué cuentas avanzan. Tu empresa entrega el material y merahki.ai diseña, produce, opera y certifica con POK.",
    puntos: ["Onboarding de clientes por rol", "Adopción de producto", "Certificación de tu producto con POK", "Informe semanal por cuenta"],
    medio: { tipo: "video", src: `${V}/fase-3-720.mp4`, poster: `${V}/fase-3-poster.webp`, alt: "Curso publicado en el LMS con la marca de la empresa, con una lección en video, una práctica de arrastrar y soltar, un escenario ramificado y un reto de realidad aumentada", pie: "Datos de ejemplo." },
    transicion: { texto: "Ver experiencias con demo", href: "/es/tipos-de-contenido-interactivo" },
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "El cliente compra tu producto, entra un par de veces y deja de usarlo",
      items: [
        { titulo: "El onboarding se repite con cada cliente", texto: "Tu equipo de customer success explica lo mismo a cada cuenta nueva y no alcanza a llegar a todas." },
        { titulo: "Lanzas una función y casi nadie la usa", texto: "Publicas la nota de versión y las cuentas que necesitan esa función siguen trabajando como antes." },
        { titulo: "El LMS solo dice «completado»", texto: "No sabes qué cuentas aprendieron ni a cuál llamar antes de que deje de usar el producto." },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "La academia forma a cientos de clientes y muestra cada semana qué cuentas se atrasan",
      cabecera: ["Hoy", "Con la academia de clientes"],
      filas: [
        ["Tu equipo repite el onboarding con cada cliente", "Rutas por rol, con tu marca, forman a cientos de clientes a la vez"],
        ["El cliente entra un par de veces y se detiene", "La ruta lo lleva a las funciones que le dan valor y le envía un recordatorio cuando se detiene"],
        ["Lanzas una función y casi nadie la usa", "Un módulo corto explica cada versión a las cuentas que la van a usar"],
        ["El LMS dice «completado» y no sabes qué cuentas aprendieron", "Cada semana ves quién avanza, quién se atrasa y quién terminó, por cuenta"],
        ["Un certificado de participación no prueba que el cliente domina tu producto", "POK emite la certificación de tu producto con una credencial verificable"],
      ],
    },
    {
      t: "cifras",
      kicker: "La evidencia",
      titulo: "Las empresas que forman a sus clientes reportan en promedio 38,3 % más adopción, según Forrester",
      items: [
        { valor: "38,3 %", etiqueta: "más adopción del producto en el que se formó al cliente", fuente: "Forrester Consulting para Intellum, 2024", href: FORRESTER },
        { valor: "26,2 %", etiqueta: "más satisfacción de los clientes", fuente: "Forrester Consulting para Intellum, 2024", href: FORRESTER },
        { valor: "22,3 %", etiqueta: "más retención de clientes", fuente: "Forrester Consulting para Intellum, 2024", href: FORRESTER },
        { valor: "86 %", etiqueta: "de las empresas encuestadas reporta un retorno positivo", fuente: "Forrester Consulting para Intellum, 2024", href: FORRESTER },
      ],
    },
    {
      t: "nota",
      titulo: "De dónde salen estas cifras",
      html: `Intellum, una empresa de plataformas de formación, le encargó el estudio a Forrester Consulting. Forrester encuestó a 300 decisores de customer education en Estados Unidos entre febrero y marzo de 2024. La mitad son empresas de software B2B. Las cifras son la mejora promedio que reportan. <a class="underline underline-offset-2" href="${FORRESTER}" target="_blank" rel="noopener">Leer el estudio de Forrester</a>.`,
    },
    {
      t: "pasos",
      kicker: "Cómo empezamos",
      titulo: "Empezamos con una ruta, y la academia crece cuando el dato lo justifica",
      items: [
        { titulo: "Reunión de 30 minutos", texto: "Nos cuentas qué deben lograr tus clientes con tu producto y qué indicador quieres mover." },
        { titulo: "Propuesta por escrito", texto: "Recibes las rutas por rol, el indicador, el alcance y el cronograma." },
        { titulo: "Primera ruta con tu marca", texto: `Tu empresa entrega el material del producto. merahki.ai lo adapta y lo produce con ${enlace("/es/merahki-learn", "merahki learn")}, en tu plataforma o en el ${enlace("/es/lms", "LMS merahki.ai")}.` },
        { titulo: "Informe semanal y comparación", texto: "Cada semana ves qué cuentas avanzan. Si se pacta, a los 30, 60 y 90 días comparamos a los clientes formados con los demás." },
      ],
    },
    {
      t: "funciones",
      id: "incluye",
      kicker: "Qué incluye",
      titulo: "La academia de clientes incluye cinco servicios, del onboarding a la medición",
      texto: "Lo marcado «por proyecto» se define contigo y queda escrito en la propuesta.",
      items: [
        { titulo: "Onboarding por rol", texto: "El cliente nuevo aprende solo, y tu equipo de customer success atiende los casos que necesitan a una persona.", puntos: ["Quien decide la compra: qué resultado le da tu producto", "Quien administra: configurar y resolver lo más frecuente", "Quien lo usa: las funciones que necesita en su trabajo"] },
        { titulo: "Adopción de producto", texto: "Cada ruta parte de lo que el cliente debe lograr con tu producto.", puntos: ["Rutas hacia las funciones que le dan valor", "Un módulo corto por cada versión nueva", "Recordatorio cuando el cliente se detiene"] },
        { titulo: "Certificación de tu producto", texto: `POK emite la credencial cuando el cliente aprueba la evidencia. ${enlace("/es/certification", "Ver credenciales con POK")}.`, puntos: ["El cliente la comparte en LinkedIn con tu marca", "Cualquiera la verifica en segundos"] },
        { titulo: "Informe semanal por cuenta", texto: "Es lo que más nos piden: 13 de 20 empresas que nos pidieron propuesta quieren saber quién avanza.", puntos: ["Por persona, cuenta y programa", "Recordatorios por correo, y por WhatsApp (por proyecto)", "Tu equipo ve qué cuenta necesita una llamada"] },
        { etiqueta: PP, titulo: "Medición del indicador", texto: "Cruzamos el avance de cada cuenta con tu indicador, como la renovación, y comparamos a los clientes formados con los demás." },
      ],
    },
    {
      t: "fila",
      id: "education-led-growth",
      kicker: "Education-Led Growth",
      titulo: "Medimos lo que produce la adopción, como la renovación de la cuenta",
      texto: `Nuestra tesis es que el cliente que aprende a usar tu producto lo adopta más y lo renueva más. Por eso acordamos el indicador contigo desde la planeación, con el ${enlace("/es/merahki-model", "merahki model")}.`,
      puntos: [
        "<strong>La señal:</strong> el cliente usa las funciones que aprendió.",
        "<strong>El indicador:</strong> lo que produce ese uso, como la renovación de la cuenta o menos consultas de soporte.",
        "<strong>La comparación (por proyecto):</strong> clientes formados frente a los demás, a los 30, 60 y 90 días.",
      ],
      medio: { tipo: "video", src: `${V}/fase-7-720.mp4`, poster: `${V}/fase-7-poster.webp`, alt: "Ejemplo de informe de resultados con el indicador frente a su meta, la brecha de aprendizaje antes y después y la cadena de evidencia del nivel 1 al 4", pie: "Datos de ejemplo." },
      invertir: true,
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen sobre Customer Education",
      items: [
        { q: "¿Qué es Customer Education?", a: "Es la formación que una empresa da a sus clientes para que usen bien su producto. Incluye el onboarding, las rutas por rol, los cursos de cada versión nueva y la certificación." },
        { q: "¿Qué es Education-Led Growth?", a: "Es la tesis de que formar a los clientes es un canal de crecimiento. El cliente que aprende a usar el producto lo adopta más y lo renueva más. Por eso cada programa de merahki.ai parte de un indicador de negocio." },
        { q: "¿Customer Education incluye la adopción de producto?", a: "Sí. La adopción es uno de los objetivos de la academia, junto con el onboarding y la certificación. Los tres llevan el mismo informe semanal." },
        { q: "¿Tenemos que montar la academia completa de una vez?", a: "No. Recomendamos empezar con una ruta y comparar a los clientes formados con los demás. La academia crece cuando el dato lo justifica." },
        { q: "¿Quién pone el contenido?", a: "Tu empresa. Entrega el material de su producto y sus expertos lo validan. merahki.ai lo adapta, lo produce y lo opera. Los contenidos, el diseño y la marca son de tu empresa." },
        { q: "¿En qué plataforma queda la academia?", a: "Depende de lo que ya uses. Queda en tu plataforma o en el LMS merahki.ai, con tu marca. Tus clientes, tu equipo y tus aliados tienen rutas separadas, cada una con sus propios datos." },
        { q: "¿Se conecta con nuestro CRM?", a: "Sí, cuando el programa lo necesita. Así tu equipo ve el avance de cada cuenta. El alcance de la integración va en la propuesta." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "La primera ruta de tu academia de clientes puede estar lista en unas ocho semanas",
    texto: "Nos cuentas qué deben lograr tus clientes con tu producto y qué indicador quieres mover. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar tu programa." },
      { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
