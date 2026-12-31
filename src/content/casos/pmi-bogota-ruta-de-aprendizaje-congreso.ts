import type { CasoSpec } from "./armar";

// Caso PMI Bogotá (31-dic-2026): estrategia de tres años, de 2024 a 2026. Sin nombres de personas y sin empresas compradoras.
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
  principal: {
    es: { valor: "+190.000", etiqueta: "dólares en ventas en tres años de congresos" },
    en: { valor: "+190,000", etiqueta: "dollars in sales over three years of conferences" },
  },
  catalogo: ["customer-education", "credenciales-pok", "tiziano", "durero"],
  es: {
    seo: {
      title: "Caso PMI Bogotá: estrategia de tres años y más de 190.000 dólares en ventas | merahki.ai",
      description: "merahki.ai trabajó tres años con PMI Bogotá en sus congresos de 2024, 2025 y 2026, con marca, sitio web, ruta de aprendizaje y más de 190.000 dólares en ventas.",
    },
    titulo: "merahki.ai ayudó durante tres años a PMI Bogotá a diseñar su congreso y generar más de 190.000 dólares en ventas",
    subtitulo: "El proyecto duró tres años, de 2024 a 2026. Cada año sumó una pieza: el sitio con pago en línea, la venta asistida y una ruta de aprendizaje de 14 estaciones.",
    puntos: ["PMI Bogotá, gremio de gerencia de proyectos", "Proyecto de tres años, de 2024 a 2026", "Más de 190.000 dólares en ventas del congreso"],
    situacion: {
      titulo: "PMI Bogotá quería que su congreso anual formara a la comunidad y le diera ingresos",
      texto: "El congreso es el encuentro del año para quienes gerencian proyectos. Ahí el capítulo comparte conocimiento, recibe a sus miembros y se acerca a profesionales que todavía no lo son.",
      obstaculos: [
        { titulo: "Un gremio que opera con voluntarios", texto: "La junta y los comités dedican tiempo voluntario. Vender boletas y atender a cada persona interesada exigía un equipo dedicado." },
        { titulo: "Interés alto con barreras para asistir", texto: "En el estudio de 2025, el 95 % de los miembros que respondieron quería asistir. Para el 24 %, la decisión dependía del dinero." },
        { titulo: "Contactos repartidos en varias bases", texto: "Miembros, antiguos miembros y asistentes a eventos estaban en listas distintas. Era difícil escribirle a cada grupo lo que necesitaba." },
      ],
    },
    acciones: {
      titulo: "En tres años, merahki.ai sumó cada año una pieza nueva al congreso de PMI Bogotá",
      items: [
        { titulo: "2024: marca, sitio web y venta digital", texto: "Diseñamos la identidad del congreso, el montaje y un sitio web con pago en línea. Con la pauta en Google y Meta se vendieron 220 boletas por canales digitales." },
        { titulo: "2025: estudio con miembros y venta asistida", texto: "Llamamos a los miembros para saber qué temas esperaban y qué les impedía ir. Luego operamos la pauta, un agente digital, el telemercadeo y la invitación a un webinar previo." },
        { titulo: "2026: ruta de aprendizaje, membresía y patrocinios", texto: "Codiseñamos con el capítulo 14 estaciones, desde ocho semanas antes del congreso. Invitamos a afiliarse y acompañamos a empresas y patrocinadores. PMI Bogotá definió la agenda académica y los conferencistas." },
      ],
    },
    servicios: {
      titulo: "PMI Bogotá usó dos servicios de merahki.ai para formar a su comunidad y vender el congreso",
      items: [
        { servicio: "customer-education", titulo: "Formación para miembros y asistentes", texto: "Estudio con los miembros, codiseño de la ruta, comunicación por segmentos, venta de boletas y atención a cada persona interesada." },
        { servicio: "credenciales-pok", titulo: "Insignias digitales de la ruta", texto: "Diseño de un recorrido de cuatro insignias digitales verificables, con POK, que las personas pueden compartir en LinkedIn." },
      ],
    },
    resultados: {
      titulo: "En tres años, los congresos de PMI Bogotá generaron más de 190.000 dólares en ventas",
      items: [
        { valor: "+190.000", etiqueta: "dólares en ventas de los congresos de 2024, 2025 y 2026", fuente: "Ventas de cada año en pesos, convertidas con la tasa oficial del 30 de diciembre de 2026", nivel: "negocio" },
        { valor: "220", etiqueta: "boletas vendidas por canales digitales para el congreso de 2024", fuente: "Informe de merahki.ai al capítulo, junio de 2025", nivel: "alcance" },
        { valor: "169", etiqueta: "personas en la lista de asistentes del congreso de 2026", fuente: "Lista de asistentes de PMI Bogotá, diciembre de 2026", nivel: "alcance" },
        { valor: "1.694", etiqueta: "miembros activos en agosto de 2026, frente a 923 en septiembre de 2024", fuente: "Sitio web de PMI Bogotá (2024) y lista de miembros del capítulo (2026)", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "¿Con quién hizo PMI Bogotá la estrategia de su congreso anual?", a: "PMI Bogotá la hizo con merahki.ai en 2024, 2025 y 2026. merahki.ai trabajó la marca, el sitio web, la venta y la ruta de aprendizaje. El capítulo definió la agenda académica y los conferencistas." },
      { q: "¿Qué es el Congreso Internacional de PMI Bogotá?", a: "Es el encuentro anual de gerencia de proyectos de PMI Bogotá. Reúne a miembros del capítulo y a otros profesionales. En 2026 incluyó una ruta de 14 estaciones, codiseñada con merahki.ai, que empezó ocho semanas antes del evento." },
      { q: "¿A quién formó PMI Bogotá con su congreso?", a: "PMI Bogotá formó a sus miembros y a profesionales que gerencian proyectos. Hubo personas que compraron por su cuenta y empresas que inscribieron a su equipo. merahki.ai atendió a los dos grupos durante la venta." },
      { q: "¿Qué servicios de merahki.ai usó PMI Bogotá?", a: "PMI Bogotá usó dos servicios de merahki.ai: Customer Education y credenciales con POK. Cubrieron el estudio con los miembros, la ruta de aprendizaje, la venta de boletas y el diseño de cuatro insignias digitales." },
      { q: "¿Qué resultados tuvieron los congresos de PMI Bogotá?", a: "Los tres congresos de PMI Bogotá con merahki.ai generaron más de 190.000 dólares en ventas. El capítulo también creció en miembros activos, por varias causas que este caso no mide." },
      { q: "¿Cómo se convierte un congreso en una experiencia de formación?", a: "Se empieza a enseñar antes del evento. En PMI Bogotá, cada estación sumaba horas de desarrollo profesional, llamadas PDU, que sirven para renovar certificaciones. La ruta que codiseñó merahki.ai daba hasta 24 PDU." },
    ],
    quienEs: "PMI Bogotá es el capítulo del Project Management Institute que ayuda a personas y organizaciones en la gestión de proyectos.",
    audiencia: "Miembros de PMI Bogotá y profesionales que gerencian proyectos",
    medicion: "El caso se midió por ventas, boletas y asistentes. El crecimiento de miembros tiene varias causas que no se midieron. No hay datos de aprendizaje.",
    resumen: "Estrategia de tres años para el congreso anual, con marca, venta digital y una ruta de aprendizaje. Generó más de 190.000 dólares en ventas.",
  },
  en: {
    seo: {
      title: "PMI Bogotá case: a three-year strategy and more than 190,000 dollars in sales | merahki.ai",
      description: "merahki.ai worked with PMI Bogotá for three years on its 2024, 2025 and 2026 conferences, with branding, a website, a learning path and more than 190,000 dollars in sales.",
    },
    titulo: "For three years, merahki.ai helped PMI Bogotá design its annual conference and generate more than 190,000 dollars in sales",
    subtitulo: "The project ran for three years, from 2024 to 2026. Each year added one piece: a website with online payment, assisted sales and a learning path of 14 stations.",
    puntos: ["PMI Bogotá, a project management association", "Three-year project, from 2024 to 2026", "More than 190,000 dollars in conference sales"],
    situacion: {
      titulo: "PMI Bogotá wanted its annual conference to train the community and bring in income",
      texto: "The conference is the main gathering of the year for people who manage projects. There the chapter shares knowledge, hosts its members and meets professionals who have not joined yet.",
      obstaculos: [
        { titulo: "An association run by volunteers", texto: "The board and committees give volunteer time. Selling tickets and helping every interested person called for a dedicated team." },
        { titulo: "High interest, with barriers to attending", texto: "In the 2025 study, 95% of the members who answered wanted to attend. For 24%, the decision depended on money." },
        { titulo: "Contacts spread across several lists", texto: "Members, former members and event attendees were on different lists. It was hard to send each group what it needed." },
      ],
    },
    acciones: {
      titulo: "Over three years, merahki.ai added a new piece to the PMI Bogotá conference every year",
      items: [
        { titulo: "2024: branding, website and digital sales", texto: "We designed the conference identity, the venue setup and a website with online payment. With Google and Meta ads, 220 tickets were sold through digital channels." },
        { titulo: "2025: member study and assisted sales", texto: "We called members to learn which topics they expected and what kept them from going. Then we ran ads, a digital agent, telemarketing and the invitation to a webinar beforehand." },
        { titulo: "2026: learning path, membership and sponsorships", texto: "We co-designed 14 stations with the chapter, starting eight weeks before the conference. We invited people to join and supported companies and sponsors. PMI Bogotá set the academic agenda and chose the speakers." },
      ],
    },
    servicios: {
      titulo: "PMI Bogotá used two merahki.ai services to train its community and sell the conference",
      items: [
        { servicio: "customer-education", titulo: "Training for members and attendees", texto: "Member study, co-design of the path, communication by segment, ticket sales and support for every interested person." },
        { servicio: "credenciales-pok", titulo: "Digital badges for the path", texto: "Design of a journey of four verifiable digital badges, with POK, that people can share on LinkedIn." },
      ],
    },
    resultados: {
      titulo: "Over three years, the PMI Bogotá conferences generated more than 190,000 dollars in sales",
      items: [
        { valor: "+190,000", etiqueta: "dollars in sales from the 2024, 2025 and 2026 conferences", fuente: "Each year's sales in pesos, converted at the official rate of December 30, 2026", nivel: "negocio" },
        { valor: "220", etiqueta: "tickets sold through digital channels for the 2024 conference", fuente: "merahki.ai report to the chapter, June 2025", nivel: "alcance" },
        { valor: "169", etiqueta: "people on the attendance list of the 2026 conference", fuente: "PMI Bogotá attendance list, December 2026", nivel: "alcance" },
        { valor: "1,694", etiqueta: "active members in August 2026, up from 923 in September 2024", fuente: "PMI Bogotá website (2024) and chapter member list (2026)", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "Who did PMI Bogotá build its annual conference strategy with?", a: "PMI Bogotá built it with merahki.ai in 2024, 2025 and 2026. merahki.ai worked on branding, the website, sales and the learning path. The chapter set the academic agenda and chose the speakers." },
      { q: "What is the PMI Bogotá International Conference?", a: "It is PMI Bogotá's annual project management gathering. It brings together chapter members and other professionals. In 2026 it included a path of 14 stations, co-designed with merahki.ai, that started eight weeks before the event." },
      { q: "Who did PMI Bogotá train with its conference?", a: "PMI Bogotá trained its members and professionals who manage projects. Some people bought their own ticket and some companies enrolled their team. merahki.ai supported both groups throughout the sales period." },
      { q: "Which merahki.ai services did PMI Bogotá use?", a: "PMI Bogotá used two merahki.ai services: Customer Education and credentials with POK. They covered the member study, the learning path, ticket sales and the design of four digital badges." },
      { q: "What results did the PMI Bogotá conferences achieve?", a: "The three PMI Bogotá conferences with merahki.ai generated more than 190,000 dollars in sales. The chapter also grew in active members, for several reasons that this case does not measure." },
      { q: "How does a conference become a learning experience?", a: "Teaching starts before the event. At PMI Bogotá, each station added professional development hours, called PDUs, which count toward renewing certifications. The path co-designed with merahki.ai gave up to 24 PDUs." },
    ],
    quienEs: "PMI Bogotá is the Project Management Institute chapter that helps people and organizations with project management.",
    audiencia: "PMI Bogotá members and professionals who manage projects",
    medicion: "The case was measured by sales, tickets and attendees. Member growth has several causes that were not measured. There is no data on learning.",
    resumen: "A three-year strategy for the annual conference, with branding, digital sales and a learning path. It generated more than 190,000 dollars in sales.",
  },
};
