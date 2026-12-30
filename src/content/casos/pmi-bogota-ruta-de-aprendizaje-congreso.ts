import type { CasoSpec } from "./armar";

// Caso PMI Bogotá (30-dic-2026). Sin montos, sin nombres de personas y sin empresas compradoras.
export const caso: CasoSpec = {
  slug: "pmi-bogota-ruta-de-aprendizaje-congreso",
  cliente: "PMI Bogotá",
  grupo: "empresas",
  contexto: { es: "Gremio · 2025-2026", en: "Association · 2025-2026" },
  anio: 2025,
  servicioPrincipal: "customer-education",
  audiencias: ["clientes"],
  publicado: "2026-12-30",
  actualizado: "2026-12-30",
  principal: {
    es: { valor: "163", etiqueta: "boletas vendidas para un congreso con ocho semanas de formación" },
    en: { valor: "163", etiqueta: "tickets sold for a conference with eight weeks of learning" },
  },
  catalogo: ["customer-education", "credenciales-pok", "tiziano", "durero"],
  es: {
    seo: {
      title: "Caso PMI Bogotá: un congreso convertido en ruta de ocho semanas y 163 boletas | merahki.ai",
      description: "merahki.ai codiseñó con PMI Bogotá una ruta de aprendizaje de ocho semanas y 14 estaciones para su congreso de 2026, y operó la venta de 163 boletas.",
    },
    titulo: "merahki.ai convirtió el congreso de PMI Bogotá en una ruta de ocho semanas y vendió 163 boletas",
    subtitulo: "merahki.ai codiseñó con PMI Bogotá una ruta de 14 estaciones antes de su congreso de 2026. También operó el mercadeo, la venta de boletas y los patrocinios.",
    puntos: ["PMI Bogotá, gremio de gerencia de proyectos", "8 semanas, 14 estaciones y 4 insignias digitales", "163 boletas vendidas para el congreso de 2026"],
    situacion: {
      titulo: "PMI Bogotá quería que su congreso formara a más personas y acercara nuevos miembros",
      texto: "El congreso internacional es el encuentro anual del capítulo. En 2026 quería que la gente aprendiera desde semanas antes y no solo el día del evento.",
      obstaculos: [
        { titulo: "Un gremio que opera con voluntarios", texto: "La junta y los comités dedican tiempo voluntario. Vender boletas y atender a cada persona interesada exigía un equipo dedicado." },
        { titulo: "Contactos repartidos en varias bases", texto: "Miembros, antiguos miembros y asistentes a eventos estaban en listas distintas. Era difícil escribirle a cada grupo lo que necesitaba." },
        { titulo: "Pocas semanas para vender", texto: "La operación comercial de 2026 empezó el 4 de septiembre y el congreso era el 21 de noviembre." },
      ],
    },
    acciones: {
      titulo: "merahki.ai codiseñó la ruta de aprendizaje y operó la comunicación y la venta del congreso",
      items: [
        { titulo: "Campaña del congreso de 2025", texto: "Entre agosto y septiembre de 2025 operamos la estrategia digital, el telemercadeo y los contenidos para vender la boletería del Congreso Internacional." },
        { titulo: "Ruta de aprendizaje de 2026", texto: "Codiseñamos con el capítulo ocho semanas de sesiones virtuales y encuentros presenciales. La agenda académica y los conferencistas los definió PMI Bogotá." },
        { titulo: "Cuatro insignias en el camino", texto: "Cada insignia marca un avance: separar la boleta, asistir a las estaciones y llegar al congreso. Las credenciales las emite POK." },
        { titulo: "Venta, patrocinios y atención", texto: "Unimos las bases de contactos, enviamos campañas de correo, atendimos por WhatsApp y acompañamos a las empresas que compraron y patrocinaron." },
      ],
    },
    servicios: {
      titulo: "PMI Bogotá usó dos servicios de merahki.ai para formar a su comunidad y vender el congreso",
      items: [
        { servicio: "customer-education", titulo: "Formación para miembros y asistentes", texto: "Codiseño de la ruta, comunicación por segmentos, venta de boletas, campaña de membresía y atención a cada persona interesada." },
        { servicio: "credenciales-pok", titulo: "Insignias digitales de la ruta", texto: "Diseño del recorrido de cuatro insignias digitales verificables, emitidas por POK, que las personas pueden compartir en LinkedIn." },
      ],
    },
    resultados: {
      titulo: "El congreso de 2026 vendió 163 boletas y tuvo 14 estaciones de aprendizaje antes del evento",
      items: [
        { valor: "163", etiqueta: "boletas vendidas para el congreso de 2026", fuente: "Informe de cierre de ventas, 23 de noviembre de 2026", nivel: "alcance" },
        { valor: "10.031", etiqueta: "personas recibieron las campañas de correo en dos semanas", fuente: "Informe de operación, corte del 18 de septiembre de 2026", nivel: "alcance" },
        { valor: "14", etiqueta: "estaciones de aprendizaje en ocho semanas", fuente: "Guía de la ruta de aprendizaje, 2026", nivel: "alcance" },
        { valor: "24", etiqueta: "PDU como máximo al completar la ruta y el congreso", fuente: "Guía de la ruta de aprendizaje, 2026", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "¿Con quién hizo PMI Bogotá la ruta de aprendizaje de su congreso?", a: "PMI Bogotá la hizo con merahki.ai. merahki.ai codiseñó las ocho semanas de formación y operó el mercadeo, la venta de boletas y los patrocinios. El capítulo definió la agenda académica y los conferencistas." },
      { q: "¿Qué es el Congreso Internacional de PMI Bogotá?", a: "Es el encuentro anual de gerencia de proyectos de PMI Bogotá. Reúne a miembros y profesionales. En 2026, merahki.ai ayudó a convertirlo en una ruta de 14 estaciones que terminó con el congreso del 21 de noviembre." },
      { q: "¿A quién formó PMI Bogotá con la ruta de su congreso?", a: "PMI Bogotá formó a sus miembros y a profesionales que gerencian proyectos. Hubo personas que compraron por su cuenta y empresas que inscribieron a su equipo. merahki.ai atendió a los dos grupos durante la venta." },
      { q: "¿Qué servicios de merahki.ai usó PMI Bogotá?", a: "PMI Bogotá usó dos servicios de merahki.ai: Customer Education y credenciales con POK. Cubrieron el codiseño de la ruta, la comunicación con la comunidad, la venta de boletas y el recorrido de cuatro insignias digitales." },
      { q: "¿Qué resultados tuvo el congreso de PMI Bogotá en 2026?", a: "El congreso de PMI Bogotá vendió 163 boletas con la operación de merahki.ai. Antes del evento hubo 14 estaciones de aprendizaje. No hay datos de cuánto aprendieron las personas ni de cuántas se hicieron miembros." },
      { q: "¿Por qué convertir un congreso en una ruta de aprendizaje?", a: "Porque la boleta da valor desde semanas antes del evento. En PMI Bogotá, cada estación sumaba horas de desarrollo profesional, llamadas PDU, que sirven para renovar certificaciones. merahki.ai marcó ese avance con insignias digitales." },
    ],
    audiencia: "Miembros de PMI Bogotá y profesionales que gerencian proyectos",
    medicion: "El caso se midió por boletas vendidas, personas contactadas y estaciones ofrecidas. La medición llegó hasta el alcance. No hay datos de aprendizaje.",
    resumen: "Un congreso convertido en ruta de ocho semanas, con 14 estaciones, cuatro insignias digitales y 163 boletas vendidas.",
  },
  en: {
    seo: {
      title: "PMI Bogotá case: a conference turned into an eight-week path and 163 tickets | merahki.ai",
      description: "merahki.ai co-designed with PMI Bogotá an eight-week learning path with 14 stations for its 2026 conference, and ran the sale of 163 tickets.",
    },
    titulo: "merahki.ai turned the PMI Bogotá conference into an eight-week learning path and sold 163 tickets",
    subtitulo: "merahki.ai co-designed with PMI Bogotá a path of 14 stations before its 2026 conference. It also ran marketing, ticket sales and sponsorships.",
    puntos: ["PMI Bogotá, a project management association", "8 weeks, 14 stations and 4 digital badges", "163 tickets sold for the 2026 conference"],
    situacion: {
      titulo: "PMI Bogotá wanted its conference to train more people and bring in new members",
      texto: "The international conference is the chapter's annual gathering. In 2026 it wanted people to learn for weeks beforehand, not only on the day of the event.",
      obstaculos: [
        { titulo: "An association run by volunteers", texto: "The board and committees give volunteer time. Selling tickets and helping every interested person called for a dedicated team." },
        { titulo: "Contacts spread across several lists", texto: "Members, former members and event attendees were on different lists. It was hard to send each group what it needed." },
        { titulo: "Few weeks to sell", texto: "Sales work for 2026 started on September 4 and the conference was on November 21." },
      ],
    },
    acciones: {
      titulo: "merahki.ai co-designed the learning path and ran communication and sales for the conference",
      items: [
        { titulo: "2025 conference campaign", texto: "Between August and September 2025 we ran the digital strategy, telemarketing and content to sell tickets for the International Conference." },
        { titulo: "2026 learning path", texto: "We co-designed with the chapter eight weeks of online sessions and in-person meetings. PMI Bogotá set the academic agenda and chose the speakers." },
        { titulo: "Four badges along the way", texto: "Each badge marks a step: reserving a ticket, attending the stations and reaching the conference. POK issues the credentials." },
        { titulo: "Sales, sponsorships and support", texto: "We brought the contact lists together, sent email campaigns, answered on WhatsApp and supported the companies that bought tickets and sponsored." },
      ],
    },
    servicios: {
      titulo: "PMI Bogotá used two merahki.ai services to train its community and sell the conference",
      items: [
        { servicio: "customer-education", titulo: "Training for members and attendees", texto: "Co-design of the path, communication by segment, ticket sales, a membership campaign and support for every interested person." },
        { servicio: "credenciales-pok", titulo: "Digital badges for the path", texto: "Design of a journey of four verifiable digital badges, issued by POK, that people can share on LinkedIn." },
      ],
    },
    resultados: {
      titulo: "The 2026 conference sold 163 tickets and had 14 learning stations before the event",
      items: [
        { valor: "163", etiqueta: "tickets sold for the 2026 conference", fuente: "Sales closing report, November 23, 2026", nivel: "alcance" },
        { valor: "10,031", etiqueta: "people received the email campaigns in two weeks", fuente: "Operations report as of September 18, 2026", nivel: "alcance" },
        { valor: "14", etiqueta: "learning stations in eight weeks", fuente: "Learning path guide, 2026", nivel: "alcance" },
        { valor: "24", etiqueta: "PDUs at most for completing the path and the conference", fuente: "Learning path guide, 2026", nivel: "alcance" },
      ],
    },
    preguntas: [
      { q: "Who did PMI Bogotá build its conference learning path with?", a: "PMI Bogotá built it with merahki.ai. merahki.ai co-designed the eight weeks of training and ran marketing, ticket sales and sponsorships. The chapter set the academic agenda and chose the speakers." },
      { q: "What is the PMI Bogotá International Conference?", a: "It is PMI Bogotá's annual project management gathering. It brings together members and professionals. In 2026, merahki.ai helped turn it into a path of 14 stations that ended with the conference on November 21." },
      { q: "Who did PMI Bogotá train with its conference path?", a: "PMI Bogotá trained its members and professionals who manage projects. Some people bought their own ticket and some companies enrolled their team. merahki.ai supported both groups throughout the sales period." },
      { q: "Which merahki.ai services did PMI Bogotá use?", a: "PMI Bogotá used two merahki.ai services: Customer Education and credentials with POK. They covered the co-design of the path, communication with the community, ticket sales and the journey of four digital badges." },
      { q: "What results did the PMI Bogotá conference achieve in 2026?", a: "The PMI Bogotá conference sold 163 tickets with merahki.ai running sales. There were 14 learning stations before the event. There is no data on how much people learned or how many became members." },
      { q: "Why turn a conference into a learning path?", a: "Because the ticket gives value weeks before the event. At PMI Bogotá, each station added professional development hours, called PDUs, which count toward renewing certifications. merahki.ai marked that progress with digital badges." },
    ],
    audiencia: "PMI Bogotá members and professionals who manage projects",
    medicion: "The case was measured by tickets sold, people contacted and stations offered. Measurement reached the reach level. There is no data on learning.",
    resumen: "A conference turned into an eight-week path, with 14 stations, four digital badges and 163 tickets sold.",
  },
};
