import type { Pagina } from "./types";

// merahki Durero (14-dic-2026). Séptima vuelta (15-dic-2026): la tienda pasa a ser el portal de aprendizaje del demo, con Cursos,
// Mi ruta, Bienestar y Mi perfil. El título conserva el del README y cambia «el e-commerce» por «el portal de aprendizaje».
// Fuentes: solo las que muestra el demo (CUOC 2025 del DANE y Future of Jobs Report 2025 del Foro Económico Mundial).
// La primera versión de la ficha es la venta y la inscripción: Mi ruta, Bienestar y Mi perfil van en «Qué se agrega después».
// Las funciones van sin etiqueta «por proyecto» (14-dic-2026). Qué entra primero y qué se agrega después sale de la ficha del producto y va debajo de los tres meses.
// No se afirma qué documento puede expedir una institución según las horas del curso.
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "merahki-durero",
  lang: "es",
  path: "/es/merahki-durero",
  altPath: "/merahki-durero",
  seo: {
    title: "merahki Durero: portal de aprendizaje para instituciones educativas | merahki.ai",
    description: "Portal de aprendizaje para vender en línea microcredenciales, cursos y diplomados. La persona paga, queda inscrita en tu LMS y ve su ruta y sus credenciales de POK.",
  },
  servicio: { nombre: "merahki Durero", tipo: "Portal de aprendizaje y venta en línea de microcredenciales, cursos y diplomados", audiencia: "Instituciones educativas" },
  hero: {
    kicker: "merahki Durero",
    titulo: "merahki Durero es el portal de aprendizaje para instituciones educativas que quieren vender en línea sus microcredenciales, cursos y diplomados",
    subtitulo: "La persona compra, paga y queda inscrita en el LMS en un solo recorrido. Después ve en el portal su ruta, sus credenciales de POK, las habilidades que le faltan para una ocupación de la CUOC 2025 y los cursos que las desarrollan.",
    puntos: ["El pago entra a la cuenta de tu institución", "Inscripción inmediata en el LMS", "Ruta, bienestar y perfil de cada estudiante", "Credenciales verificables con POK"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/dur-portada-v8.webp", alt: "Portal de aprendizaje de una universidad de ejemplo con el curso destacado y el menú de Cursos, Mi ruta, Bienestar y Mi perfil", pie: "Datos de ejemplo de una universidad ficticia." },
    demo: "durero",
  },
  bloques: [
    {
      t: "problema",
      kicker: "El problema",
      titulo: "Vender un curso todavía pasa por formularios y matrículas a mano, y después de la compra la persona no ve qué sigue",
      items: [
        { titulo: "La inscripción se hace a mano", texto: "La persona llena un formulario, paga por aparte y envía el comprobante. Después alguien la matricula en el LMS." },
        { titulo: "La compra se queda a medias", texto: "Quien no termina de pagar no recibe un recordatorio, y nadie sabe cuántas personas se quedaron ahí." },
        { titulo: "Nadie le muestra el siguiente curso", texto: "La persona termina un curso y no tiene dónde ver su ruta, sus credenciales ni lo que le falta para el cargo que quiere. Volver a inscribirse depende de ella." },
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
        ["El catálogo es una lista de cursos sueltos", "El portal ordena los cursos por ruta y por habilidad, y cada persona ve su siguiente paso"],
        ["Tesorería cruza los pagos y los inscritos a mano", "El reporte de ventas trae la conciliación y los datos para la factura electrónica"],
      ],
    },
    {
      t: "fila",
      id: "demo",
      kicker: "El demo",
      titulo: "El demo muestra el portal de una universidad ficticia, desde la portada hasta el perfil de habilidades de la estudiante",
      texto: "Valeria llega desde su conversación con merahki Tiziano, revisa la ficha del programa y paga. Después abre Mi perfil y ve cuánto le falta para una ocupación de la CUOC 2025. El pago del demo es simulado y la pantalla lo dice.",
      puntos: [
        "La portada abre con el video de un curso y filas por ruta y por habilidad",
        "La inscripción queda hecha apenas se aprueba el pago",
        "Mi perfil compara sus credenciales con una ocupación de la CUOC 2025",
      ],
      medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/dur-inscripcion-v8.webp", alt: "Compra aprobada de una microcredencial de ejemplo, con el pago recibido, la inscripción en el LMS, el registro en el CRM y el comprobante", pie: "Datos de ejemplo de una universidad ficticia. El pago es simulado." },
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
      titulo: "merahki Durero reúne el catálogo, el pago, la inscripción, el portal del estudiante y el reporte de ventas",
      texto: "Contigo definimos cuáles entran en la primera versión. Las demás se agregan después.",
      columnas: 4,
      items: [
        { titulo: "Catálogo con tu marca", texto: "El portal lleva el nombre y el dominio de tu institución.", puntos: ["Portada con video y filas por ruta y por habilidad", "Buscador y filtros", "Ficha con competencia, horas, requisitos, docente y precio"] },
        { titulo: "Rutas y cohortes", texto: "Un programa se vende suelto, dentro de una ruta o por cohorte.", puntos: ["Rutas con precio por la ruta completa", "Programas siempre abiertos", "Cohortes con fecha, mínimo de inscritos y lista de espera"] },
        { titulo: "Pago en línea a tu cuenta", texto: "La persona paga con el medio que ya usa y el dinero llega a la cuenta de tu institución. merahki.ai no lo recibe ni lo retiene.", puntos: ["PSE, tarjeta y billeteras", "La pasarela que escoja tu institución", "Recordatorio a quien dejó la compra a medias"] },
        { titulo: "Inscripción inmediata", texto: "Al aprobarse el pago, la persona ya puede entrar al curso.", puntos: ["Moodle, Brightspace, Canvas o el LMS merahki.ai", "Contacto, compra y avance en tu CRM"] },
        { titulo: "Venta a empresas y convenios", texto: "Una organización compra cupos para su gente.", puntos: ["Orden de compra y carga de participantes", "Precios para egresados, afiliados y grupos", "Códigos de descuento"] },
        { titulo: "Control para cada área", texto: "Cada quien ve lo que le corresponde.", puntos: ["Cada facultad administra su oferta", "Educación continua ve el total", "Ventas, conciliación y datos de factura para tesorería"] },
        { titulo: "Mi ruta y Bienestar", texto: "La persona ve el avance de su ruta y reserva los espacios de bienestar de tu institución.", puntos: ["Siguiente paso, horas que faltan y tiempo estimado", "La credencial de cada paso de la ruta", "Pausas activas, apoyo psicológico, talleres y encuentros de la cohorte"] },
        { titulo: "Mi perfil con POK", texto: `POK emite la credencial verificable cuando la persona aprueba. En Mi perfil la guarda, la comparte y ve sus habilidades frente a una ocupación de la CUOC 2025. <a ${A} href="/es/certification">Ver credenciales con POK</a>.`, puntos: ["Billetera de credenciales con verificación", "Mapa de habilidades armado con sus credenciales", "Afinidad con ocupaciones de la CUOC 2025 y lo que le falta"] },
      ],
    },
    {
      t: "nota",
      titulo: "Si tu programa todavía no está en línea",
      html: `merahki.ai lo diseña y lo virtualiza con el material que entrega tu institución. Después queda a la venta en el portal. <a ${A} href="/es/virtualizacion-de-cursos">Ver virtualización de cursos</a>.`,
    },
    {
      t: "pasos",
      id: "implementacion",
      kicker: "Implementación en tres meses",
      titulo: "merahki Durero sale a producción en el tercer mes, después de una prueba piloto",
      items: [
        { nivel: "Mes 1", titulo: "Levantamiento de procesos", texto: "Revisamos con educación continua, tecnología y tesorería cómo se inscribe y paga hoy una persona. Quedan listos los accesos al LMS, al CRM y a la pasarela." },
        { nivel: "Mes 2", titulo: "Primera versión con un grupo piloto", texto: "El portal sale con tu marca y los programas que escojas. Un grupo de tu institución compra y entra al curso, y ajustamos lo que encuentre." },
        { nivel: "Mes 3", titulo: "Producción", texto: "El portal abre al público en el dominio de tu institución, con la venta y la inscripción. Tu equipo recibe la capacitación y comienza la suscripción mensual." },
      ],
    },
    {
      t: "nota",
      titulo: "Qué se agrega después",
      html: "La primera versión cubre la venta y la inscripción. Después se agregan Mi ruta, Bienestar y Mi perfil, con la billetera de POK y la comparación con la CUOC 2025. También las rutas con precio propio, los códigos de descuento, la lista de espera, el cruce con el banco, los recordatorios, los permisos por facultad y más conexiones. Si le vendes sobre todo a empresas o a cajas, empezamos por la compra de cupos con orden de compra. El pago en línea va después.",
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
        { q: "¿En qué se diferencia de la venta de cursos del LMS merahki.ai?", a: "El LMS cobra por curso, por paquete o por suscripción dentro del campus. merahki Durero es un portal con tu dominio, rutas, venta a empresas, el perfil de habilidades de cada estudiante y reportes para tesorería." },
        { q: "¿Tenemos que cambiar de LMS?", a: "No. La persona queda inscrita en Moodle, Brightspace, Canvas, el LMS merahki.ai u otro que permita la conexión. En el primer mes la revisamos con tu equipo de tecnología." },
        { q: "¿merahki Durero emite la factura electrónica?", a: "No. Le entrega a tesorería los datos de cada venta para que tu institución la emita en su sistema." },
        { q: "¿Quién hace los cursos que se venden?", a: "Tu institución entrega el material y decide qué certifica cada programa. merahki.ai los diseña y los virtualiza si lo necesitas." },
        { q: "¿De dónde salen las habilidades y las ocupaciones que muestra el portal?", a: "Las ocupaciones y el perfil de cada una salen de la CUOC 2025 del DANE, Resolución 1241 de 2025. Las familias del mapa son una agrupación de merahki sobre esa clasificación, y lo que la persona ya tiene sale de las competencias de sus credenciales. La fila de las 10 habilidades sigue el orden del Future of Jobs Report 2025 del Foro Económico Mundial, y cada curso de la fila es la propuesta de tu institución para esa habilidad." },
        { q: "¿Cuánto toma la implementación?", a: "Tres meses desde la fecha de inicio que acordamos en la propuesta. En el primero revisamos tus procesos y en el segundo un grupo piloto prueba la primera versión. En el tercero el portal abre al público." },
        { q: "¿Cuánto cuesta merahki Durero?", a: "Es una suscripción mensual que empieza en el tercer mes, con el portal en producción. Ese valor y el de la implementación van en la propuesta, y dependen del número de programas y de las integraciones." },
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
