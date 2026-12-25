import type { Pagina } from "./types";

// merahki Durero. Octava vuelta (dic-2026): la portada dice qué logra la institución (lanzar su e-commerce) y el subtítulo dice qué es.
// «E-commerce» nombra el producto y «portal» queda para lo que ve la persona después de comprar.
// Orden: problema → cómo funciona (tres pasos) → demo guiado → antes y después → funciones → implementación → preguntas.
// El plazo sigue en tres meses: es el mismo de los cuatro productos y la suscripción empieza en el tercero.
// Fuentes: solo las que muestra el demo (CUOC 2025 del DANE y Future of Jobs Report 2025 del Foro Económico Mundial).
// No se afirma qué documento puede expedir una institución según las horas del curso.
// La tabla conserva cuatro filas en este orden: la página del ecosistema lee las filas 0, 1 y 3.
const A = 'class="underline underline-offset-2"';

export const pagina: Pagina = {
  clave: "merahki-durero",
  lang: "es",
  path: "/es/merahki-durero",
  altPath: "/merahki-durero",
  seo: {
    title: "merahki Durero: e-commerce de cursos y microcredenciales | merahki.ai",
    description: "E-commerce de marca blanca para vender en línea cursos, diplomados y microcredenciales. La persona paga y queda inscrita en tu LMS. El dinero entra a tu cuenta.",
  },
  servicio: { nombre: "merahki Durero", tipo: "Plataforma de e-commerce de marca blanca para vender cursos, diplomados y microcredenciales", audiencia: "Instituciones educativas" },
  hero: {
    kicker: "merahki Durero",
    titulo: "Lanza tu e-commerce de cursos, diplomados y microcredenciales",
    subtitulo: "merahki Durero es una plataforma de e-commerce de marca blanca para vender tu oferta académica en línea. La persona paga, queda inscrita en tu LMS y el dinero entra a tu cuenta.",
    puntos: ["Con tu marca y en tu dominio", "Credenciales verificables emitidas por POK"],
    medio: { tipo: "imagen", src: "/paginas/ecosistema/demo/dur-portada-v8.webp", alt: "E-commerce de una universidad de ejemplo con el curso destacado y el botón para inscribirse", pie: "Datos de ejemplo de una universidad ficticia." },
    demo: "durero",
  },
  bloques: [
    {
      t: "problema",
      kicker: "Lo que pasa hoy",
      titulo: "Hoy la persona llena un formulario, paga aparte y espera a que alguien la matricule",
      items: [
        { titulo: "La venta depende de pasos a mano", texto: "Formulario, pago por aparte, comprobante por correo y matrícula en el LMS. Cada paso lo hace una persona de tu equipo." },
        { titulo: "Armarlo por tu cuenta junta herramientas sueltas", texto: "Una página con el catálogo, un botón de pago y una hoja de cálculo no se conectan. Alguien sigue copiando los datos." },
        { titulo: "No sabes cuántas ventas se pierden", texto: "Quien deja la compra a medias no recibe un recordatorio. Tu equipo no ve cuántas personas llegaron hasta el pago y se fueron." },
      ],
      remate: "Tu equipo termina revisando comprobantes en lugar de mejorar la oferta. Quien ya decidió estudiar contigo debería poder pagar y quedar con su cupo sin esperar a nadie.",
    },
    {
      t: "pasos",
      id: "como-funciona",
      kicker: "Cómo funciona",
      titulo: "Con merahki Durero publicas tu oferta, la persona paga y tú ves cada venta",
      items: [
        { nivel: "Paso 1", titulo: "Publicas tu oferta con tu marca", texto: "Cargamos tus programas en un catálogo con el nombre y el dominio de tu institución. Cada uno tiene su ficha." },
        { nivel: "Paso 2", titulo: "La persona paga y queda inscrita", texto: "Paga con PSE, tarjeta o billetera. Cuando el pago se aprueba, entra al curso en tu LMS. Nadie de tu equipo tiene que matricularla." },
        { nivel: "Paso 3", titulo: "Tú ves cada venta", texto: "El dinero entra a la cuenta de tu institución. El panel muestra las ventas, los inscritos y las compras a medias, y tesorería recibe la conciliación." },
      ],
    },
    {
      t: "tabla",
      kicker: "Antes y después",
      titulo: "Con merahki Durero la venta deja de depender de comprobantes y correos",
      cabecera: ["Hoy", "Con merahki Durero"],
      filas: [
        ["Formulario, pago y matrícula van por separado", "La persona escoge, paga y queda inscrita en el mismo recorrido"],
        ["La empresa pide sus cupos por correo", "Compra los cupos con su orden de compra y carga a sus participantes"],
        ["Nadie sabe cuántas compras quedaron a medias", "El panel las muestra y la persona recibe un recordatorio"],
        ["Tesorería cruza los pagos y los inscritos a mano", "El reporte de ventas trae la conciliación y los datos para la factura electrónica"],
      ],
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
        { titulo: "Catálogo con tu marca", texto: "El e-commerce lleva el nombre y el dominio de tu institución.", puntos: ["Buscador y filtros", "Ficha con horas, requisitos, docente y precio"] },
        { titulo: "Pago en línea a tu cuenta", texto: "La persona paga con el medio que ya usa y el dinero llega a la cuenta de tu institución. merahki.ai no lo recibe ni lo retiene.", puntos: ["PSE, tarjeta y billeteras", "La pasarela que escoja tu institución"] },
        { titulo: "Inscripción inmediata", texto: "Al aprobarse el pago, la persona ya puede entrar al curso.", puntos: ["Moodle, Brightspace, Canvas o el LMS merahki.ai", "Contacto, compra y avance en tu CRM"] },
        { titulo: "Venta a empresas y convenios", texto: "Una organización compra cupos para su gente.", puntos: ["Orden de compra y carga de participantes", "Precios para egresados, afiliados y grupos"] },
        { titulo: "Control para cada área", texto: "Cada quien ve lo que le corresponde.", puntos: ["Cada facultad administra su oferta", "Ventas, conciliación y datos de factura para tesorería"] },
        { titulo: "Rutas y cohortes", texto: "Un programa se vende suelto, dentro de una ruta o por cohorte.", puntos: ["Rutas con precio por la ruta completa", "Cohortes con fecha, mínimo de inscritos y lista de espera"] },
        { titulo: "Mi ruta y Bienestar", texto: "La persona ve el avance de su ruta y reserva los espacios de bienestar de tu institución.", puntos: ["Siguiente paso y horas que faltan", "Talleres, apoyo psicológico y encuentros de la cohorte"] },
        { titulo: "Mi perfil con POK", texto: `POK emite la credencial verificable cuando la persona aprueba. En Mi perfil la guarda, la comparte y ve qué habilidades le faltan para la ocupación que busca. <a ${A} href="/es/certification">Ver credenciales con POK</a>.`, puntos: ["Billetera de credenciales con verificación", "Comparación con ocupaciones de la CUOC 2025 del DANE"] },
      ],
    },
    {
      t: "nota",
      titulo: "Si tu programa todavía no está en línea",
      html: `merahki.ai lo diseña y lo virtualiza con el material que entrega tu institución. Después queda a la venta en tu e-commerce. <a ${A} href="/es/virtualizacion-de-cursos">Ver virtualización de cursos</a>.`,
    },
    {
      t: "pasos",
      id: "implementacion",
      kicker: "Implementación en tres meses",
      titulo: "merahki Durero sale a producción en el tercer mes, después de una prueba piloto",
      items: [
        { nivel: "Mes 1", titulo: "Levantamiento de procesos", texto: "Revisamos con tu equipo cómo se inscribe y paga hoy una persona. Quedan listos los accesos al LMS, al CRM y a la pasarela." },
        { nivel: "Mes 2", titulo: "Primera versión con un grupo piloto", texto: "El e-commerce sale con tu marca y los programas que escojas. Un grupo de tu institución compra y entra al curso, y ajustamos lo que encuentre." },
        { nivel: "Mes 3", titulo: "Producción", texto: "El e-commerce abre al público en el dominio de tu institución, con la venta y la inscripción. Tu equipo recibe la capacitación y comienza la suscripción mensual." },
      ],
    },
    {
      t: "nota",
      titulo: "Qué se agrega después",
      html: "La primera versión cubre la venta y la inscripción. Después se agregan Mi ruta, Bienestar y Mi perfil, con la billetera de POK. También los códigos de descuento, la lista de espera, los recordatorios y los permisos por facultad. Si le vendes sobre todo a empresas o a cajas, empezamos por la compra de cupos.",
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
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas preguntas ayudan a decidir si merahki Durero le sirve a tu institución",
      items: [
        { q: "¿Qué significa que sea de marca blanca?", a: "El e-commerce lleva el nombre, los colores y el dominio de tu institución. Quien compra ve tu marca en todo el recorrido, desde el catálogo hasta el comprobante." },
        { q: "¿Quién recibe el dinero de las ventas?", a: "Tu institución. El pago entra a su cuenta por la pasarela que ella escoja, y merahki.ai no lo recibe ni lo retiene." },
        { q: "¿Tenemos que cambiar de LMS?", a: "No. La persona queda inscrita en Moodle, Brightspace, Canvas, el LMS merahki.ai u otro que permita la conexión. En el primer mes la revisamos con tu equipo de tecnología." },
        { q: "¿Cuánto toma la implementación?", a: "Tres meses desde la fecha de inicio que acordamos en la propuesta. En el segundo un grupo piloto prueba la primera versión, y en el tercero el e-commerce abre al público." },
        { q: "¿Ya funciona en otra institución?", a: "Sí, este tipo de capacidades ya funcionan en diferentes instituciones. merahki Durero es nuevo, y serías una de las primeras instituciones en usarlo." },
        { q: "¿En qué se diferencia de la venta de cursos del LMS merahki.ai?", a: "El LMS cobra por curso, por paquete o por suscripción dentro del campus. merahki Durero es un e-commerce con tu dominio, rutas, venta a empresas y reportes para tesorería." },
        { q: "¿merahki Durero emite la factura electrónica?", a: "No. Le entrega a tesorería los datos de cada venta para que tu institución la emita en su sistema." },
        { q: "¿De dónde salen las habilidades y las ocupaciones de Mi perfil?", a: "Las ocupaciones salen de la CUOC 2025 del DANE, y las familias del mapa son una agrupación de merahki.ai. Lo que la persona ya tiene sale de sus credenciales. La fila de 10 habilidades sigue el Future of Jobs Report 2025 del Foro Económico Mundial." },
        { q: "¿Cuánto cuesta merahki Durero?", a: "Es una suscripción mensual que empieza en el tercer mes, con el e-commerce en producción. Ese valor y el de la implementación van en la propuesta, y dependen del número de programas y de las integraciones." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "El primer paso es ver el demo de merahki Durero en una reunión",
    texto: "Nos cuentas qué programas quieres vender, con qué pasarela y en qué LMS. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Recorres el demo con datos de ejemplo." },
      { title: "Implementación en tres meses", desc: "Procesos, grupo piloto y producción." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
