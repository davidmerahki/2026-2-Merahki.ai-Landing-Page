import type { Pagina } from "./types";

// merahki Durero (14-dic-2026), el e-commerce de la oferta académica. Título y subtítulo del README del ecosistema, tal cual.
// «Por proyecto» = por construir o por integrar según el README. Sin etiqueta = regla de diseño (el dinero) o algo que ya existe (POK).
// No se afirma qué documento puede expedir una institución según las horas del curso.
const A = 'class="underline underline-offset-2"';
const PP = "Por proyecto";

export const pagina: Pagina = {
  clave: "merahki-durero",
  lang: "es",
  path: "/es/merahki-durero",
  altPath: "/merahki-durero",
  seo: {
    title: "merahki Durero: e-commerce para instituciones educativas | merahki.ai",
    description: "E-commerce para vender en línea microcredenciales, cursos y diplomados. La persona compra, paga y queda inscrita en tu LMS, y cada venta llega a tu CRM.",
  },
  servicio: { nombre: "merahki Durero", tipo: "E-commerce de microcredenciales, cursos y diplomados", audiencia: "Instituciones educativas" },
  hero: {
    kicker: "merahki Durero",
    titulo: "merahki Durero es el e-commerce para instituciones educativas que quieren vender en línea sus microcredenciales, cursos y diplomados",
    subtitulo: "La persona compra, paga y queda inscrita en el LMS en un solo recorrido, y la institución ve cada venta en su CRM hasta la emisión de la credencial verificable con POK.",
    puntos: ["El pago entra a la cuenta de tu institución", "Inscripción inmediata en el LMS", "Cupos para empresas y convenios", "Credenciales verificables con POK"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/durero-1.webp", alt: "Tienda en línea de una universidad de ejemplo con sus microcredenciales, las horas y el precio de cada una", pie: "Datos de ejemplo de una universidad ficticia." },
    demo: "durero",
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Vender un curso todavía pasa por formularios, comprobantes y matrículas a mano",
      items: [
        { titulo: "La inscripción se hace a mano", texto: "La persona llena un formulario, paga por aparte y envía el comprobante. Después alguien la matricula en el LMS." },
        { titulo: "La compra se queda a medias", texto: "Quien no termina de pagar no recibe un recordatorio, y nadie sabe cuántas personas se quedaron ahí." },
        { titulo: "Cada facultad vende por su lado", texto: "Los programas están en páginas distintas y educación continua arma el total en una hoja de cálculo." },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "La persona compra y queda inscrita en el mismo recorrido, sin comprobantes ni correos",
      cabecera: ["Hoy", "Con merahki Durero"],
      filas: [
        ["Formulario, pago y matrícula van por separado", "La persona escoge, paga y queda inscrita en el mismo recorrido"],
        ["La empresa pide sus cupos por correo", "Compra los cupos con su orden de compra y carga a sus participantes"],
        ["El catálogo es una lista de cursos sueltos", "Las microcredenciales también se venden como ruta, con un solo precio"],
        ["Tesorería cruza los pagos y los inscritos a mano", "El reporte de ventas trae la conciliación y los datos para la factura electrónica"],
      ],
    },
    {
      t: "fila",
      id: "demo",
      kicker: "El demo",
      titulo: "El demo muestra la compra completa, desde la ficha del programa hasta la inscripción",
      texto: "Valeria llega desde su conversación con merahki Rembrandt, revisa la ficha del programa y paga. El pago del demo es simulado y la pantalla lo dice.",
      puntos: [
        "La ficha dice qué competencia certifica, horas, requisitos y precio",
        "La inscripción queda hecha apenas se aprueba el pago",
        "Una caja de compensación de ejemplo compra 40 cupos",
      ],
      medio: { tipo: "imagen", src: "/paginas/ecosistema/durero-2.webp", alt: "Compra aprobada de una microcredencial de ejemplo, con el pago recibido, la inscripción en el LMS, el registro en el CRM y el comprobante", pie: "Datos de ejemplo de una universidad ficticia. El pago es simulado." },
      invertir: true,
      demo: "durero",
    },
    {
      t: "ruta",
      kicker: "El recorrido del estudiante",
      titulo: "merahki Durero recibe a quien ya escogió un programa y lo deja inscrito",
      activos: [2, 6],
    },
    {
      t: "funciones",
      id: "funciones",
      kicker: "Funciones",
      titulo: "merahki Durero reúne el catálogo, el pago, la inscripción y el reporte de ventas",
      texto: "Las funciones marcadas «por proyecto» se definen contigo y quedan escritas en la propuesta.",
      columnas: 4,
      items: [
        { etiqueta: PP, titulo: "Catálogo con tu marca", texto: "La tienda lleva el nombre y el dominio de tu institución.", puntos: ["Buscador y filtros", "Ficha con competencia, horas, requisitos y docente", "Precio y credencial a la vista"] },
        { etiqueta: PP, titulo: "Rutas y cohortes", texto: "Un programa se vende suelto, dentro de una ruta o por cohorte.", puntos: ["Rutas con precio por la ruta completa", "Programas siempre abiertos", "Cohortes con fecha, mínimo de inscritos y lista de espera"] },
        { etiqueta: PP, titulo: "Pago en línea", texto: "La persona paga con el medio que ya usa.", puntos: ["PSE, tarjeta y billeteras", "La pasarela que escoja tu institución", "Recordatorio a quien dejó la compra a medias"] },
        { titulo: "El dinero entra a tu cuenta", texto: "El pago de cada venta llega a la cuenta de tu institución. merahki.ai no lo recibe ni lo retiene." },
        { etiqueta: PP, titulo: "Inscripción inmediata", texto: "Al aprobarse el pago, la persona ya puede entrar al curso.", puntos: ["Moodle, Brightspace, Canvas o el LMS merahki.ai", "Contacto, compra y avance en tu CRM"] },
        { etiqueta: PP, titulo: "Venta a empresas y convenios", texto: "Una organización compra cupos para su gente.", puntos: ["Orden de compra y carga de participantes", "Precios para egresados, afiliados y grupos", "Códigos de descuento"] },
        { etiqueta: PP, titulo: "Control para cada área", texto: "Cada quien ve lo que le corresponde.", puntos: ["Cada facultad administra su oferta", "Educación continua ve el total", "Ventas, conciliación y datos de factura para tesorería"] },
        { titulo: "Credencial con POK", texto: `POK emite la credencial verificable cuando la persona aprueba. <a ${A} href="/es/certification">Ver credenciales con POK</a>.` },
      ],
    },
    {
      t: "nota",
      titulo: "Si tu programa todavía no está en línea",
      html: `merahki.ai lo diseña y lo virtualiza con el material que entrega tu institución. Después queda a la venta en la tienda. <a ${A} href="/es/virtualizacion-de-cursos">Ver virtualización de cursos</a>.`,
    },
    {
      t: "pasos",
      kicker: "Cómo empieza un proyecto",
      titulo: "El proyecto empieza con pocos programas a la venta y crece por fases",
      items: [
        { titulo: "Reunión y demo", texto: "Recorres el demo y nos cuentas cómo se inscribe y paga hoy una persona." },
        { titulo: "Propuesta por fases", texto: "Recibes por escrito qué incluye cada fase, cuánto dura y qué necesita de tu equipo." },
        { titulo: "Primera fase", texto: "La tienda abre con los programas que escojas, tu pasarela de pago y la inscripción en tu LMS." },
        { titulo: "Siguientes fases", texto: "Se suman las rutas, la venta a empresas, los reportes para tesorería y las demás facultades." },
      ],
    },
    {
      t: "cifras",
      kicker: "Quién lo hace",
      titulo: "Detrás de merahki Durero está el equipo que diseña y opera formación desde 2018",
      items: [
        { valor: "+20.000", etiqueta: "horas de formación producidas por merahki.ai", fuente: "Proyectos de merahki.ai, 2018 a 2026" },
        { valor: "38", etiqueta: "organizaciones de 8 países han trabajado con merahki.ai", fuente: "Casos de merahki.ai", href: "/es/case-studies" },
        { valor: "+1.100", etiqueta: "organizaciones emiten sus credenciales con POK", fuente: "POK", href: "https://pok.tech" },
      ],
    },
    {
      t: "productos",
      kicker: "El ecosistema",
      titulo: "merahki Rembrandt trae a la persona interesada y merahki Forlí la acompaña hasta terminar",
      productos: ["rembrandt", "forli"],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas preguntas ayudan a decidir si merahki Durero le sirve a tu institución",
      items: [
        { q: "¿Ya funciona en otra institución?", a: "Sí, este tipo de capacidades ya funcionan en diferentes instituciones. merahki Durero es el producto nuevo que las reúne. Puedes ver el demo con datos de ejemplo, y cada implementación se define por fases y queda escrita en la propuesta." },
        { q: "¿Quién recibe el dinero de las ventas?", a: "Tu institución. El pago entra a su cuenta por la pasarela que ella escoja, y merahki.ai no lo recibe ni lo retiene." },
        { q: "¿En qué se diferencia de la venta de cursos del LMS merahki.ai?", a: "El LMS cobra por curso, por paquete o por suscripción dentro del campus. merahki Durero es una tienda con tu dominio, rutas, venta a empresas y reportes para tesorería." },
        { q: "¿Tenemos que cambiar de LMS?", a: "No. La persona queda inscrita en Moodle, Brightspace, Canvas o el LMS merahki.ai. La integración se define en el proyecto." },
        { q: "¿merahki Durero emite la factura electrónica?", a: "No. Le entrega a tesorería los datos de cada venta para que tu institución la emita en su sistema." },
        { q: "¿Quién hace los cursos que se venden?", a: "Tu institución entrega el material y decide qué certifica cada programa. merahki.ai los diseña y los virtualiza si lo necesitas." },
        { q: "¿Cuánto cuesta merahki Durero?", a: "Depende del número de programas, las integraciones y las fases. El valor va en la propuesta y no hay precio de lista." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso con merahki Durero es ver el demo en una reunión",
    texto: "Nos cuentas qué programas quieres vender, con qué pasarela y en qué LMS. Te enviamos una propuesta por fases con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Recorres el demo con datos de ejemplo." },
      { title: "Propuesta por fases", desc: "Con lo que incluye cada una y cuánto dura." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
