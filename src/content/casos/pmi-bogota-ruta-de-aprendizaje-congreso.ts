import type { CasoSpec } from "./armar";

// Caso PMI Bogotá (31-dic-2026): tres años de vehículos de monetización educativa. Enfoque y vehículos dictados por David.
// Sin nombres de personas y sin empresas compradoras.
export const caso: CasoSpec = {
  slug: "pmi-bogota-ruta-de-aprendizaje-congreso",
  cliente: "PMI Bogotá",
  grupo: "empresas",
  contexto: { es: "Gremio · 2024-2026", en: "Association · 2024-2026" },
  anio: 2024,
  servicioPrincipal: "customer-education",
  audiencias: ["clientes"],
  publicado: "2026-12-30",
  actualizado: "2026-12-31",
  fuenteQuienEs: "https://pmicolombia.org/quienes-somos/",
  sinFuentes: true,
  principal: {
    es: { valor: "+190.000", etiqueta: "dólares en ventas con cinco vehículos de monetización" },
    en: { valor: "+190,000", etiqueta: "dollars in sales with five monetization vehicles" },
  },
  catalogo: ["customer-education", "credenciales-pok", "tiziano", "durero"],
  es: {
    seo: {
      title: "Caso PMI Bogotá: cinco vehículos de monetización y más de 190.000 dólares en ventas | merahki.ai",
      description: "merahki.ai diseñó, operó y lanzó durante tres años los productos educativos de PMI Bogotá: congreso, rutas de aprendizaje, membresías, merchandising y demo days.",
    },
    titulo: "merahki.ai ayudó durante tres años a PMI Bogotá a diseñar su congreso y generar más de 190.000 dólares en ventas",
    subtitulo: "El proyecto duró tres años, de 2024 a 2026. merahki.ai diseñó, operó y lanzó los vehículos de monetización del capítulo, con el congreso educativo como eje.",
    puntos: ["PMI Bogotá, gremio de gerencia de proyectos", "Cinco vehículos de monetización", "+190.000 dólares de ARR para el capítulo de Bogotá, Colombia"],
    situacion: {
      titulo: "PMI Bogotá tenía el desafío de aumentar el lifetime value de sus miembros con productos educativos sostenibles",
      texto: "PMI es un instituto global que promueve las buenas prácticas de gerencia de proyectos. Su capítulo de Bogotá, Colombia, necesitaba productos educativos alineados con su sostenibilidad y su monetización. Al mismo tiempo, debía agregar más valor a sus miembros asociados.",
      indicadores: {
        titulo: "Indicadores que el capítulo quería mover",
        items: ["Lifetime value por miembro", "Experiencia de compra de productos digitales", "Upsell y cross-sell de productos locales y globales", "Canales de soporte"],
      },
      obstaculos: [
        { titulo: "Un gremio que opera con voluntarios", texto: "El 100 % del talento operativo y directivo del capítulo trabaja con un esquema de voluntariado.", puntos: ["Tiempo limitado para diseñar, vender y dar soporte", "Procesos que dependían de la disponibilidad de cada persona", "Ningún equipo dedicado a la monetización"] },
        { titulo: "Interés alto con barreras de compra", texto: "El 95 % de los miembros encuestados quería asistir al congreso. Para el 24 %, la decisión dependía del dinero.", puntos: ["Ofertas y formas de pago para cada perfil", "Una compra digital fácil de completar", "Acompañamiento hasta el cierre de la venta"] },
        { titulo: "Datos de miembros en bases separadas", texto: "Miembros activos, antiguos miembros y asistentes a eventos vivían en listas distintas.", puntos: ["Segmentar la oferta según la relación con el capítulo", "Ofrecer upsell y cross-sell en el momento adecuado", "Ordenar los canales de soporte"] },
      ],
    },
    acciones: {
      titulo: "merahki.ai diseñó, operó y lanzó los vehículos de monetización de PMI Bogotá durante tres años",
      items: [
        { anio: "2024", titulo: "Marca, sitio web y vehículos de monetización", texto: "Diseño, operación y lanzamiento de vehículos de monetización, con identidad propia, un sitio con pago en línea y pauta en Google y Meta.", burbujas: ["Congreso", "Demo days", "Actividades del capítulo"] },
        { anio: "2025", titulo: "Estudio con miembros y vehículos de monetización", texto: "Diseño, operación y lanzamiento de vehículos de monetización a partir de lo que pidieron los miembros, con pauta, un agente digital y telemercadeo.", burbujas: ["Congreso", "Demo days", "Webinar previo", "Actividades del capítulo"] },
        { anio: "2026", titulo: "Ruta de aprendizaje y vehículos de monetización", texto: "Diseño, operación y lanzamiento de vehículos de monetización alrededor de una ruta de 14 estaciones. PMI Bogotá definió la agenda académica y los conferencistas.", burbujas: ["Congreso", "Ruta de aprendizaje", "Membresías", "Merchandising", "Demo days"] },
      ],
    },
    servicios: {
      titulo: "PMI Bogotá usó dos servicios de merahki.ai para formar a su comunidad y monetizar sus productos educativos",
      items: [
        { servicio: "customer-education", titulo: "Productos educativos para miembros y asistentes", texto: "Estudio con los miembros, codiseño de la ruta, oferta por segmentos, venta y soporte para cada persona interesada." },
        { servicio: "credenciales-pok", titulo: "Insignias digitales de la ruta", texto: "Diseño de un recorrido de cuatro insignias digitales verificables, con POK, que las personas pueden compartir en LinkedIn." },
      ],
    },
    resultados: {
      titulo: "Cinco vehículos de monetización generaron más de 190.000 dólares en ventas para el capítulo en tres años",
      items: [
        { valor: "+190.000 USD", etiqueta: "de ARR construidos para el capítulo de Bogotá, Colombia", burbujas: ["Rutas de aprendizaje", "Congreso educativo", "Membresías", "Merchandising", "Demo days"], fuente: "Ventas de los tres años en pesos, convertidas con la tasa oficial del 30 de diciembre de 2026", nivel: "negocio" },
        { valor: "+1.600", etiqueta: "miembros activos a cierre de 2026", nota: "Frente a 923 en septiembre de 2024", fuente: "Sitio web de PMI Bogotá (2024) y lista de miembros del capítulo (2026)", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "¿Con quién hizo PMI Bogotá su estrategia de monetización educativa?", a: "PMI Bogotá la hizo con merahki.ai durante tres años. merahki.ai diseñó, operó y lanzó los vehículos de monetización del capítulo. PMI Bogotá definió la agenda académica y los conferencistas." },
      { q: "¿Qué es PMI Bogotá?", a: "PMI Bogotá es el capítulo local del Project Management Institute, un instituto global de gerencia de proyectos. Reúne a profesionales que quieren formarse y conectarse con sus colegas. merahki.ai trabajó con el capítulo en sus productos educativos." },
      { q: "¿A quién formó PMI Bogotá con sus productos educativos?", a: "PMI Bogotá formó a sus miembros y a profesionales que gerencian proyectos. Unos compraron por su cuenta y a otros los inscribió su empresa. merahki.ai acompañó a los dos grupos durante la compra." },
      { q: "¿Qué servicios de merahki.ai usó PMI Bogotá?", a: "PMI Bogotá usó dos servicios de merahki.ai: Customer Education y credenciales con POK. Cubrieron el estudio con los miembros, la ruta de aprendizaje, la operación de la venta y el diseño de cuatro insignias digitales." },
      { q: "¿Qué resultados tuvieron los productos educativos de PMI Bogotá?", a: "Los productos educativos de PMI Bogotá con merahki.ai generaron más de 190.000 dólares en ventas en tres años. El capítulo cerró 2026 con más de 1.600 miembros activos, frente a 923 en septiembre de 2024." },
      { q: "¿Cómo se convierte un congreso en una experiencia de formación?", a: "Se empieza a enseñar antes del evento. En PMI Bogotá, cada estación sumaba horas de desarrollo profesional, llamadas PDU, que sirven para renovar certificaciones. La ruta que codiseñó merahki.ai daba hasta 24 PDU." },
    ],
    quienEs: "PMI Bogotá es el capítulo local del Project Management Institute, un instituto global que promueve las buenas prácticas de gerencia de proyectos.",
    audiencia: "Miembros de PMI Bogotá y profesionales que gerencian proyectos",
    medicion: "El ARR de este caso es la suma de las ventas de los tres años. El crecimiento de miembros también tiene causas externas al proyecto.",
    resumen: "Tres años de diseño, operación y lanzamiento de vehículos de monetización: congreso, rutas de aprendizaje, membresías, merchandising y demo days. Más de 190.000 dólares en ventas.",
  },
  en: {
    seo: {
      title: "PMI Bogotá case: five monetization vehicles and more than 190,000 dollars in sales | merahki.ai",
      description: "For three years, merahki.ai designed, ran and launched PMI Bogotá's education products: conference, learning paths, memberships, merchandising and demo days.",
    },
    titulo: "For three years, merahki.ai helped PMI Bogotá design its annual conference and generate more than 190,000 dollars in sales",
    subtitulo: "The project ran for three years, from 2024 to 2026. merahki.ai designed, ran and launched the chapter's monetization vehicles, with the educational conference at the center.",
    puntos: ["PMI Bogotá, a project management association", "Five monetization vehicles", "+190,000 dollars in ARR for the Bogotá, Colombia chapter"],
    situacion: {
      titulo: "PMI Bogotá faced the challenge of raising member lifetime value with education products that sustain the chapter",
      texto: "PMI is a global institute that promotes good project management practices. Its chapter in Bogotá, Colombia, needed education products aligned with its sustainability and monetization. At the same time, it had to add more value for its members.",
      indicadores: {
        titulo: "Indicators the chapter wanted to move",
        items: ["Lifetime value per member", "Purchase experience for digital products", "Upsell and cross-sell of local and global products", "Support channels"],
      },
      obstaculos: [
        { titulo: "An association run by volunteers", texto: "100% of the chapter's operating and leadership talent works on a volunteer basis.", puntos: ["Limited time to design, sell and give support", "Processes that depended on each person's availability", "No team dedicated to monetization"] },
        { titulo: "High interest, with barriers to buying", texto: "95% of the members surveyed wanted to attend the conference. For 24%, the decision depended on money.", puntos: ["Offers and payment options for each profile", "A digital purchase that is easy to complete", "Support until the sale is closed"] },
        { titulo: "Member data in separate lists", texto: "Active members, former members and event attendees were kept in different lists.", puntos: ["Segment the offer by relationship with the chapter", "Offer upsell and cross-sell at the right time", "Put the support channels in order"] },
      ],
    },
    acciones: {
      titulo: "merahki.ai designed, ran and launched PMI Bogotá's monetization vehicles for three years",
      items: [
        { anio: "2024", titulo: "Branding, website and monetization vehicles", texto: "Design, operation and launch of monetization vehicles, with their own identity, a website with online payment and ads on Google and Meta.", burbujas: ["Conference", "Demo days", "Chapter activities"] },
        { anio: "2025", titulo: "Member study and monetization vehicles", texto: "Design, operation and launch of monetization vehicles based on what members asked for, with ads, a digital agent and telemarketing.", burbujas: ["Conference", "Demo days", "Pre-event webinar", "Chapter activities"] },
        { anio: "2026", titulo: "Learning path and monetization vehicles", texto: "Design, operation and launch of monetization vehicles around a path of 14 stations. PMI Bogotá set the academic agenda and chose the speakers.", burbujas: ["Conference", "Learning path", "Memberships", "Merchandising", "Demo days"] },
      ],
    },
    servicios: {
      titulo: "PMI Bogotá used two merahki.ai services to train its community and monetize its education products",
      items: [
        { servicio: "customer-education", titulo: "Education products for members and attendees", texto: "Member study, co-design of the path, offers by segment, sales and support for every interested person." },
        { servicio: "credenciales-pok", titulo: "Digital badges for the path", texto: "Design of a journey of four verifiable digital badges, with POK, that people can share on LinkedIn." },
      ],
    },
    resultados: {
      titulo: "Five monetization vehicles generated more than 190,000 dollars in sales for the chapter over three years",
      items: [
        { valor: "+190,000 USD", etiqueta: "in ARR built for the Bogotá, Colombia chapter", burbujas: ["Learning paths", "Educational conference", "Memberships", "Merchandising", "Demo days"], fuente: "Three years of sales in pesos, converted at the official rate of December 30, 2026", nivel: "negocio" },
        { valor: "+1,600", etiqueta: "active members at the close of 2026", nota: "Up from 923 in September 2024", fuente: "PMI Bogotá website (2024) and chapter member list (2026)", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "Who did PMI Bogotá build its education monetization strategy with?", a: "PMI Bogotá built it with merahki.ai over three years. merahki.ai designed, ran and launched the chapter's monetization vehicles. PMI Bogotá set the academic agenda and chose the conference speakers." },
      { q: "What is PMI Bogotá?", a: "PMI Bogotá is the local chapter of the Project Management Institute, a global project management institute. It brings together professionals who want to learn and connect with their peers. merahki.ai worked with the chapter on its education products." },
      { q: "Who did PMI Bogotá train with its education products?", a: "PMI Bogotá trained its members and professionals who manage projects. Some bought on their own and others were enrolled by their company. merahki.ai supported both groups throughout the purchase." },
      { q: "Which merahki.ai services did PMI Bogotá use?", a: "PMI Bogotá used two merahki.ai services: Customer Education and credentials with POK. They covered the member study, the learning path, the sales operation and the design of four digital badges." },
      { q: "What results did PMI Bogotá's education products achieve?", a: "PMI Bogotá's education products with merahki.ai generated more than 190,000 dollars in sales over three years. The chapter closed 2026 with more than 1,600 active members, up from 923 in September 2024." },
      { q: "How does a conference become a learning experience?", a: "Teaching starts before the event. At PMI Bogotá, each station added professional development hours, called PDUs, which count toward renewing certifications. The path co-designed with merahki.ai gave up to 24 PDUs." },
    ],
    quienEs: "PMI Bogotá is the local chapter of the Project Management Institute, a global institute that promotes good project management practices.",
    audiencia: "PMI Bogotá members and professionals who manage projects",
    medicion: "The ARR in this case is the sum of sales over the three years. Member growth also has causes outside the project.",
    resumen: "Three years designing, running and launching monetization vehicles: conference, learning paths, memberships, merchandising and demo days. More than 190,000 dollars in sales.",
  },
};
