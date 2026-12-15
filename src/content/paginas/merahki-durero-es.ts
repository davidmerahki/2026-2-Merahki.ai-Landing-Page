import type { Pagina } from "./types";

// merahki Durero (14-dic-2026), el e-commerce de la oferta académica. Título y subtítulo del README del ecosistema, tal cual.
// Las funciones van sin etiqueta «por proyecto» (14-dic-2026). Qué entra primero y qué se agrega después sale de la ficha del producto y va debajo de los tres meses.
// No se afirma qué documento puede expedir una institución según las horas del curso.
const A = 'class="underline underline-offset-2"';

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
      texto: "Valeria llega desde su conversación con merahki Tiziano, revisa la ficha del programa y paga. El pago del demo es simulado y la pantalla lo dice.",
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
      texto: "Contigo definimos cuáles entran en la primera versión. Las demás se agregan después.",
      columnas: 4,
      items: [
        { titulo: "Catálogo con tu marca", texto: "La tienda lleva el nombre y el dominio de tu institución.", puntos: ["Buscador y filtros", "Ficha con competencia, horas, requisitos y docente", "Precio y credencial a la vista"] },
        { titulo: "Rutas y cohortes", texto: "Un programa se vende suelto, dentro de una ruta o por cohorte.", puntos: ["Rutas con precio por la ruta completa", "Programas siempre abiertos", "Cohortes con fecha, mínimo de inscritos y lista de espera"] },
        { titulo: "Pago en línea", texto: "La persona paga con el medio que ya usa.", puntos: ["PSE, tarjeta y billeteras", "La pasarela que escoja tu institución", "Recordatorio a quien dejó la compra a medias"] },
        { titulo: "El dinero entra a tu cuenta", texto: "El pago de cada venta llega a la cuenta de tu institución. merahki.ai no lo recibe ni lo retiene." },
        { titulo: "Inscripción inmediata", texto: "Al aprobarse el pago, la persona ya puede entrar al curso.", puntos: ["Moodle, Brightspace, Canvas o el LMS merahki.ai", "Contacto, compra y avance en tu CRM"] },
        { titulo: "Venta a empresas y convenios", texto: "Una organización compra cupos para su gente.", puntos: ["Orden de compra y carga de participantes", "Precios para egresados, afiliados y grupos", "Códigos de descuento"] },
        { titulo: "Control para cada área", texto: "Cada quien ve lo que le corresponde.", puntos: ["Cada facultad administra su oferta", "Educación continua ve el total", "Ventas, conciliación y datos de factura para tesorería"] },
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
      id: "implementacion",
      kicker: "Implementación en tres meses",
      titulo: "merahki Durero sale a producción en el tercer mes, después de una prueba piloto",
      items: [
        { nivel: "Mes 1", titulo: "Levantamiento de procesos", texto: "Revisamos con educación continua, tecnología y tesorería cómo se inscribe y paga hoy una persona. Quedan listos los accesos al LMS, al CRM y a la pasarela." },
        { nivel: "Mes 2", titulo: "Primera versión con un grupo piloto", texto: "La tienda sale con tu marca y los programas que escojas. Un grupo de tu institución compra y entra al curso, y ajustamos lo que encuentre." },
        { nivel: "Mes 3", titulo: "Producción", texto: "La tienda abre al público en el dominio de tu institución. Tu equipo recibe la capacitación y comienza la suscripción mensual." },
      ],
    },
    {
      t: "nota",
      titulo: "Qué se agrega después",
      html: "Las rutas con precio propio, los códigos de descuento, la lista de espera y el cruce con el banco. También los recordatorios, los permisos por facultad y más conexiones. Si le vendes sobre todo a empresas o a cajas, empezamos por la compra de cupos con orden de compra. El pago en línea va después.",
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
      titulo: "merahki Tiziano trae a la persona interesada y merahki Forlí la acompaña hasta terminar",
      productos: ["tiziano", "forli"],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas preguntas ayudan a decidir si merahki Durero le sirve a tu institución",
      items: [
        { q: "¿Ya funciona en otra institución?", a: "Sí, este tipo de capacidades ya funcionan en diferentes instituciones. merahki Durero es nuevo, y serías una de las primeras instituciones en usarlo. Puedes ver el demo con datos de ejemplo." },
        { q: "¿Quién recibe el dinero de las ventas?", a: "Tu institución. El pago entra a su cuenta por la pasarela que ella escoja, y merahki.ai no lo recibe ni lo retiene." },
        { q: "¿En qué se diferencia de la venta de cursos del LMS merahki.ai?", a: "El LMS cobra por curso, por paquete o por suscripción dentro del campus. merahki Durero es una tienda con tu dominio, rutas, venta a empresas y reportes para tesorería." },
        { q: "¿Tenemos que cambiar de LMS?", a: "No. La persona queda inscrita en Moodle, Brightspace, Canvas, el LMS merahki.ai u otro que permita la conexión. En el primer mes la revisamos con tu equipo de tecnología." },
        { q: "¿merahki Durero emite la factura electrónica?", a: "No. Le entrega a tesorería los datos de cada venta para que tu institución la emita en su sistema." },
        { q: "¿Quién hace los cursos que se venden?", a: "Tu institución entrega el material y decide qué certifica cada programa. merahki.ai los diseña y los virtualiza si lo necesitas." },
        { q: "¿Cuánto toma la implementación?", a: "Tres meses desde la fecha de inicio que acordamos en la propuesta. En el primero revisamos tus procesos y en el segundo un grupo piloto prueba la primera versión. En el tercero la tienda abre al público." },
        { q: "¿Cuánto cuesta merahki Durero?", a: "Es una suscripción mensual que empieza en el tercer mes, con la tienda en producción. Ese valor y el de la implementación van en la propuesta, y dependen del número de programas y de las integraciones." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso con merahki Durero es ver el demo en una reunión",
    texto: "Nos cuentas qué programas quieres vender, con qué pasarela y en qué LMS. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Recorres el demo con datos de ejemplo." },
      { title: "Implementación en tres meses", desc: "Procesos, grupo piloto y producción." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
