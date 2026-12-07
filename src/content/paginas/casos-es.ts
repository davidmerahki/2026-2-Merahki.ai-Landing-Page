import type { Pagina } from "./types";

// Casos (6-dic-2026, versión 2 con el marco de copy: StoryBrand para la página y lenguaje claro para cada frase).
// Reemplaza el índice delgado de /es/case-studies. Solo los casos que ya son públicos en la sección Experiencia del
// home, con las mismas líneas: no se agregan resultados. El caso detallado de Sanofi con Uniandes sigue en
// /es/case-studies/uniandes-sanofi-microbiota. Nada de casos fuera de esta lista (spec.md). Sin bloque «tabla»: en un
// índice de casos el antes → después lo dan los casos mismos. Marco: «Sitio merahki.ai - Marco de copy para páginas
// internas (2026-12-06)». Excepción pedida por David el 6-dic: el caso Colsubsidio con Uniandes (herramientas del
// Programa de Gobierno Corporativo), con su propia página.
const A = 'class="underline underline-offset-2"';
const SANOFI = "/es/case-studies/uniandes-sanofi-microbiota";
const COLSUBSIDIO = "/es/case-studies/colsubsidio-uniandes-gobierno-corporativo";

export const pagina: Pagina = {
  clave: "casos",
  lang: "es",
  path: "/es/case-studies",
  altPath: "/case-studies",
  seo: {
    title: "Casos de merahki.ai: programas de salud, gobierno y empresa, muchos con Uniandes | merahki.ai",
    description: "Programas formativos en los que trabajó merahki.ai con Sanofi, Colsubsidio, Novo Nordisk, Merck, UNDP, BID, la Secretaría de Educación de Bogotá, Operación Sonrisa y otras organizaciones, muchos con la Universidad de los Andes.",
  },
  hero: {
    kicker: "Casos",
    titulo: "Los casos de merahki.ai son programas de salud, gobierno y empresa para organizaciones que quieren ver ejemplos de su sector",
    subtitulo: "Uniandes y otras 36 organizaciones han trabajado con el ecosistema merahki.ai y POK. Aquí están los casos que podemos contar en público, agrupados por sector.",
    puntos: ["37 organizaciones en 7 países", "+20.000 horas desde 2018", "Salud, gobierno, cajas de compensación y empresas", "Muchos con la Universidad de los Andes"],
    transicion: { texto: "Ver el caso completo de Sanofi con Uniandes", href: SANOFI },
  },
  bloques: [
    {
      t: "problema",
      kicker: "La duda",
      titulo: "Antes de contratar quieres saber si ya trabajamos con organizaciones como la tuya",
      items: [
        { titulo: "Cada sector pide cosas distintas", texto: "Formar médicos, servidores públicos o un equipo comercial pide reglas y tiempos distintos. Quieres un equipo que ya lo haya hecho." },
        { titulo: "Un logo no cuenta qué se hizo", texto: "Una lista de clientes no dice qué programa se hizo, con quién ni en qué año." },
        { titulo: "Tienes que defender la decisión", texto: "Tu jefe, tu comité o tu supervisor te va a preguntar quién más ha hecho un programa así." },
      ],
    },
    {
      t: "casos",
      id: "cajas-de-compensacion",
      kicker: "Cajas de compensación",
      titulo: "Con Colsubsidio y Uniandes construimos las herramientas de un programa de gobierno corporativo para MiPymes",
      items: [
        { cliente: "Colsubsidio con Uniandes", contexto: "Caja de compensación · 2026", texto: "Diagnóstico de madurez, bitácoras y reportes para 85 MiPymes afiliadas. El equipo busca información en 90 % menos tiempo, y Colsubsidio recompró el programa para tres cohortes más.", href: COLSUBSIDIO, enlace: "Ver el caso completo" },
      ],
    },
    {
      t: "casos",
      id: "salud",
      kicker: "Salud",
      titulo: "En salud hicimos programas de educación médica con farmacéuticas y con la Clínica Shaio",
      items: [
        { cliente: "Sanofi con Uniandes", contexto: "Salud · 2022", texto: "Programas sobre microbiota y probióticos para médicos, con la Facultad de Medicina de la Universidad de los Andes.", href: SANOFI, enlace: "Ver el caso completo" },
        { cliente: "AstraZeneca", contexto: "Salud · 2022", texto: "Formación sobre insuficiencia cardíaca." },
        { cliente: "Novo Nordisk con Uniandes", contexto: "Salud · 2025-2026", texto: "Curso de obesidad con seguimiento personalizado a 1.000 participantes." },
        { cliente: "Merck", contexto: "Salud · 2026", texto: "Programa de hipotiroidismo 360°." },
        { cliente: "Clínica Shaio", contexto: "Salud · 2026", texto: "Formación en inteligencia artificial para profesionales de la salud." },
        { cliente: "Abbott", contexto: "Salud · 2020", texto: "Programa con el que se certificaron 150 médicos." },
      ],
    },
    {
      t: "casos",
      id: "gobierno",
      kicker: "Gobierno y cooperación",
      titulo: "En gobierno y cooperación, todos los casos públicos se hicieron con Uniandes",
      items: [
        { cliente: "UNDP con Uniandes", contexto: "Gobierno y cooperación · 2025", texto: "Formación en inteligencia artificial y procesos legislativos." },
        { cliente: "Colombia Productiva con Uniandes", contexto: "Gobierno y cooperación · 2024", texto: "Programa de formación con Colombia Productiva y la Universidad de los Andes." },
        { cliente: "Secretaría de Educación de Bogotá (SED) con Uniandes", contexto: "Gobierno y cooperación · 2026", texto: "Programa Caminando Juntos." },
        { cliente: "BID con Uniandes", contexto: "Gobierno y cooperación", texto: "Programa con la Escuela de Gobierno de la Universidad de los Andes." },
        { cliente: "Ábacos con Uniandes", contexto: "Gobierno y cooperación · 2026", texto: "Fiducia 360, formación en justicia y negocio fiduciario." },
      ],
    },
    {
      t: "casos",
      id: "fundaciones-y-empresas",
      kicker: "Fundaciones y empresas",
      titulo: "Con fundaciones y empresas hicimos formación gamificada, cursos profesionales y contenidos",
      items: [
        { cliente: "Operación Sonrisa", contexto: "Fundaciones y empresas · 2025-2026", texto: "Formación con gamificación." },
        { cliente: "Vásquez Kennedy", contexto: "Fundaciones y empresas · 2024-2025", texto: "Siete cursos profesionales." },
        { cliente: "PMI Bogotá", contexto: "Fundaciones y empresas · 2024-2026", texto: "Congreso y contenidos." },
        { cliente: "Cámara Colombo Japonesa", contexto: "Fundaciones y empresas · 2026", texto: "Formación en cultura y negocios con Japón." },
      ],
    },
    {
      t: "cifras",
      kicker: "Cifras",
      titulo: "Llevamos más de 20.000 horas de formación producidas en 7 países desde 2018",
      items: [
        { valor: "37", etiqueta: "organizaciones de salud, gobierno, educación y empresa", fuente: "Proyectos de merahki.ai, 2018 a 2026" },
        { valor: "+20.000", etiqueta: "horas de formación producidas en 7 países desde 2018", fuente: "Proyectos de merahki.ai, 2018 a 2026" },
        { valor: "1.000", etiqueta: "participantes con seguimiento personalizado en el curso de Obesidad 2026", fuente: "Curso de Obesidad, Novo Nordisk con Uniandes" },
        { valor: "+1.100", etiqueta: "organizaciones emiten credenciales con POK", fuente: "POK", href: "https://pok.tech" },
      ],
    },
    {
      t: "pasos",
      kicker: "Cómo empezamos",
      titulo: "Tu programa queda en marcha en cuatro pasos",
      items: [
        { titulo: "Reunión de 30 minutos", texto: "Nos cuentas a quién quieres formar y qué resultado quieres mover." },
        { titulo: "Propuesta por escrito", texto: "Recibes el alcance, los entregables y el cronograma." },
        { titulo: "Diseño con el merahki model", texto: `El <a ${A} href="/es/merahki-model">merahki model</a> planea el programa desde el resultado que tu organización quiere mover, con el material que entrega tu equipo.` },
        { titulo: "Programa y credenciales", texto: `El programa queda en tu LMS o en el <a ${A} href="/es/lms">LMS merahki.ai</a>, y POK emite las credenciales verificables.` },
      ],
    },
    {
      t: "preguntas",
      kicker: "Preguntas",
      titulo: "Estas son las preguntas que más nos hacen sobre los casos de merahki.ai",
      items: [
        { q: "¿Estos son todos los casos de merahki.ai?", a: "No. Uniandes y otras 36 organizaciones han trabajado con el ecosistema merahki.ai y POK. Aquí mostramos los casos que podemos contar en público." },
        { q: "¿Qué quiere decir «con Uniandes»?", a: "Que el programa se hizo en alianza con la Universidad de los Andes." },
        { q: "¿Trabajan solo en salud?", a: "No. Hay casos en salud, en gobierno y cooperación internacional, con cajas de compensación y con fundaciones y empresas." },
        { q: "¿Hay algún caso contado con más detalle?", a: "Sí. El de Sanofi con Uniandes, hecho con la Facultad de Medicina, tiene su propia página. El de Colsubsidio con Uniandes también, con las herramientas de su programa de gobierno corporativo." },
        { q: "¿Estos programas siguen el merahki model?", a: "Los programas nuevos sí. El merahki model planea cada programa desde el resultado que la organización quiere mover y deja la evidencia de los cuatro niveles del Modelo Kirkpatrick." },
        { q: "¿En qué plataforma queda el programa?", a: "Depende de tu organización. El programa queda en tu LMS o en el LMS merahki.ai, y en los dos casos POK emite las credenciales verificables." },
      ],
    },
  ],
  cierre: {
    kicker: "Primer paso",
    titulo: "Tu programa empieza con una reunión de 30 minutos con quien lo diseña",
    texto: "Nos cuentas a quién quieres formar y qué resultado quieres mover. Te enviamos una propuesta con alcance, cronograma y forma de pago.",
    confianza: [
      { title: "Reunión de 30 minutos", desc: "Hablas directamente con quien va a diseñar tu programa." },
      { title: "Propuesta en días", desc: "Con alcance, entregables y cronograma." },
      { title: "Sin precio de lista", desc: "El valor depende del alcance y va en la propuesta." },
    ],
  },
};
