import type { Articulo } from "../types";

// Regulación y cifras de las microcredenciales en Colombia y América Latina (28-dic-2026).
// Cada cifra sale del documento enlazado y lleva su página. Las cifras se revisan cada trimestre.
const OEI_2024 = "https://oei.int/wp-content/uploads/2024/11/microcredenciales-final-def.pdf";
const OEI_2026 = "https://oei.int/wp-content/uploads/2026/06/estudio-microcredenciales-ii-definitiva.pdf";
const IESALC = "https://www.puees.unam.mx/principal/ses/assets/programa/IESALC_Mapeo_microcredenciales_America_Latina.pdf";
const IESALC_FICHA = "https://unesdoc.unesco.org/ark:/48223/pf0000393794";
const D2244 = "https://www.funcionpublica.gov.co/eva/gestornormativo/norma_pdf.php?i=227170";
const D1330 = "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=98270";
const ASCUN = "https://ascun.org.co/noticias-ascun/mas-de-370-participantes-debaten-el-futuro-de-las-microcredenciales-en-la-educacion-superior-colombiana-2/";
const UDEM = "https://normasyreglamentos.udemedellin.edu.co/wp-content/uploads/2023/09/Acuerdo-6-del-15-de-marzo-de-2022-Microcredenciales.pdf";
const UNAB = "https://unab.edu.co/wp-content/uploads/2025/06/LineamientosESL_Aprendizaje_LV_23mayo20251.pdf";
// Ecuador (30-dic-2026): el reglamento del CES es posterior al mapeo de UNESCO IESALC. Leído en la copia que publicó Primicias.
const CES_EC = "https://www.primicias.ec/uploads/files/2026/10/06/RPC-SE-14-No.038-2026-signed-signed.pdf";
const POK_SANTOTO = "https://www.pok.tech/blog/es/posts/microcredenciales-homologables-universidad-santo-tomas-santotoup";

export const articulo: Articulo = {
  slug: "microcredenciales-en-colombia-y-america-latina",
  lang: "es",
  altSlug: "micro-credentials-in-latin-america-and-colombia",
  title: "Microcredenciales en Colombia y América Latina: qué normas existen, qué cifras dan los estudios y qué puede hacer una universidad mientras llega la regulación",
  seoTitle: "Microcredenciales en Colombia y América Latina: normas y cifras",
  description: "Qué normas tocan las microcredenciales en Colombia y América Latina, qué encontraron la OEI y UNESCO IESALC y qué puede hacer una universidad hoy.",
  kicker: "Regulación",
  tema: "microcredenciales",
  keywords: [
    "microcredenciales en Colombia",
    "microcredenciales en América Latina",
    "regulación de microcredenciales",
    "normativa microcredenciales Colombia",
    "Decreto 2244 de 2023 microcredenciales",
    "estudio OEI microcredenciales",
    "microcredenciales Iberoamérica",
  ],
  published: "2026-12-28",
  updated: "2026-12-30",
  readingMinutes: 9,
  summary: [
    `Colombia no tiene una norma que defina ni regule las microcredenciales. La única mención en un decreto nacional está en el <a href="${D2244}">Decreto 2244 de 2023</a>, que permite tenerlas en cuenta para reconocer aprendizajes previos.`,
    `En América Latina y el Caribe tienen norma nacional Uruguay, Jamaica y, desde septiembre de 2026, Ecuador. México las regula en un estado, Guanajuato, y Chile las estudia dentro de sus reformas. Los datos salen del <a href="${IESALC}">mapeo de UNESCO IESALC (2025)</a> y del <a href="${CES_EC}">reglamento del CES de Ecuador</a>.`,
    `En la encuesta de la <a href="${OEI_2026}">OEI de 2026</a>, 25 de 69 instituciones de 14 países dicen que en su país existe alguna regulación nacional. España y Portugal siguen la política europea, que sí tiene marcos específicos.`,
    `Las universidades avanzan sin esperar la norma: 34 instituciones de esa encuesta ya tienen normativa interna y 39 tienen microcredenciales nuevas en diseño.`,
    `Mientras llega la regulación, una universidad colombiana puede definir la microcredencial en una norma propia, diseñarla por competencias, fijar la regla de créditos y emitirla como credencial verificable.`,
  ],
  body: [
    {
      t: "p",
      html: `En Colombia no existe una norma nacional que defina qué es una <strong>microcredencial</strong>, quién puede emitirla ni cuánto vale. Cada institución decide con su autonomía. Lo mismo pasa en buena parte de América Latina: los estudios más recientes de la OEI y de UNESCO IESALC muestran que las universidades de la región lanzan microcredenciales más rápido de lo que los gobiernos las regulan.`,
    },
    {
      t: "p",
      html: `Este artículo es para vicerrectorías académicas, direcciones de educación continua y equipos de formación que necesitan saber qué reglas aplican hoy. Reúne las normas que mencionan las microcredenciales en Colombia, el estado de la regulación por país y las cifras de tres estudios publicados entre 2024 y 2026. Si buscas la definición y el diseño, empieza por <a href="/es/blog/microcredenciales-que-son-como-disenarlas">qué es una microcredencial y cómo se diseña</a>.`,
    },
    { t: "h2", text: "Qué norma regula las microcredenciales en Colombia", id: "colombia" },
    {
      t: "p",
      html: `Ninguna norma colombiana define ni regula las microcredenciales como figura propia. El estudio de la OEI de 2024 lo dice así: Colombia no tiene un documento oficial que las promueva, aunque el tema está en la agenda pública, y todavía no ha creado un marco común de competencias para ellas (<a href="${OEI_2024}">OEI, 2024</a>, p. 37). El mapeo de UNESCO IESALC agrega que las microcredenciales no hacen parte del Marco Nacional de Cualificaciones (<a href="${IESALC}">UNESCO IESALC, 2025</a>, p. 25).`,
    },
    {
      t: "p",
      html: `Hay una mención en un decreto nacional. El <a href="${D2244}">Decreto 2244 de 2023</a>, del Ministerio del Trabajo, regula el Reconocimiento de Aprendizajes Previos (RAP) dentro del Sistema Nacional de Cualificaciones. El parágrafo 4 de su artículo 2.2.6.11.2.7 dice que las instituciones oferentes, dentro de su autonomía, podrán tener en cuenta las microcredenciales, las insignias o las credenciales digitales que aporte la persona. Es una facultad y el decreto no define esos términos.`,
    },
    {
      t: "table",
      caption: "Normas y posiciones que tocan las microcredenciales en Colombia, a diciembre de 2026.",
      head: ["Norma o instancia", "Qué dice", "Qué implica para una universidad"],
      rows: [
        [`<a href="${D2244}">Decreto 2244 de 2023</a> (Ministerio del Trabajo)`, "Las instituciones podrán tener en cuenta microcredenciales, insignias o credenciales digitales al reconocer aprendizajes previos", "Una microcredencial bien documentada sirve como evidencia en un proceso de RAP, si la institución lo decide"],
        [`<a href="${D1330}">Decreto 1330 de 2019</a> (Ministerio de Educación)`, "Un crédito académico equivale a 48 horas de trabajo del estudiante", "Es la regla para convertir las horas de una microcredencial en créditos cuando se homologa"],
        ["Consejo Nacional de Acreditación (CNA)", `No acredita microcredenciales de forma directa, según dijo una representante del CNA en un <a href="${ASCUN}">encuentro de ASCUN en mayo de 2026</a>`, "Las instituciones pueden usarlas para flexibilizar el currículo dentro de su sistema de calidad"],
        ["Marco Nacional de Cualificaciones (MNC)", "No incluye las microcredenciales como cualificación", "El MNC sirve como referencia de nivel para el diseño, pero no les da reconocimiento oficial"],
      ],
    },
    {
      t: "p",
      html: `En la práctica, las reglas las ponen las universidades. La Universidad de Medellín aprobó un reglamento propio en 2022 (<a href="${UDEM}">Acuerdo 6 del 15 de marzo de 2022</a>), y el estudio de la OEI la cita como ejemplo. La Universidad Autónoma de Bucaramanga publicó en 2025 sus <a href="${UNAB}">lineamientos para programas de corta duración</a>. La Universidad Santo Tomás, seccional Tunja, aprobó reglas de homologación para sus rutas apilables, según un <a href="${POK_SANTOTO}">caso documentado por POK</a>.`,
    },
    { t: "h2", text: "Qué países de América Latina y el Caribe tienen regulación", id: "region" },
    {
      t: "p",
      html: `Tres países de América Latina y el Caribe tienen una norma nacional sobre microcredenciales: Uruguay, Jamaica y Ecuador. Los demás están en una etapa temprana. La tabla resume lo que encontró el mapeo de UNESCO IESALC, publicado en 2025 (pp. 9, 25 y 26), y suma el reglamento que Ecuador aprobó después. España va como referencia, porque es el país iberoamericano con más política pública sobre el tema.`,
    },
    {
      t: "table",
      caption: "Estado de la regulación nacional de las microcredenciales, a diciembre de 2026. Fuentes: UNESCO IESALC (2025), OEI (2024) y CES de Ecuador (2026).",
      head: ["País", "Estado de la regulación", "Detalle"],
      rows: [
        ["Uruguay", "Definición nacional", "Un decreto de finales de 2024 define las microcredenciales para reconocer formación de nivel universitario"],
        ["Jamaica", "Definición y estándares", "La comisión de educación terciaria publicó una definición y unos estándares y lineamientos en 2025"],
        ["Ecuador", "Reglamento nacional", `El Consejo de Educación Superior aprobó el 24 de septiembre de 2026 un <a href="${CES_EC}">reglamento para la oferta, emisión y registro de microcredenciales</a>. Fija de 25 a 100 horas como referencia, un tope del 15 % de los créditos de un programa para reconocerlas y un registro público de la oferta`],
        ["Colombia", "Mención en un decreto", "El Decreto 2244 de 2023 permite tenerlas en cuenta en el reconocimiento de aprendizajes previos. No están en el MNC"],
        ["México", "Regulación en un estado", "No hay política nacional. La ley de educación superior de Guanajuato, de 2024, las define y las regula"],
        ["Chile", "En estudio", "Se consideran dentro de las reformas de 2024, sin integración formal"],
        ["España", "Política pública con presupuesto", `El Plan Microcreds destina 50 millones de euros a las universidades públicas (<a href="${OEI_2024}">OEI, 2024</a>, p. 28)`],
      ],
    },
    {
      t: "p",
      html: `UNESCO IESALC concluye que la región necesita un marco común con estándares mínimos de diseño, implementación y aseguramiento de la calidad, y anunció que lo elaboraría en consulta con los actores de la región (pp. 22 y 23). Para una universidad, eso significa que las reglas van a llegar, y que conviene diseñar desde ahora con los elementos que esos marcos ya piden.`,
    },
    { t: "h2", text: "Qué cifras dan los estudios de la OEI y de UNESCO IESALC", id: "cifras" },
    {
      t: "p",
      html: `Tres estudios recientes miden cómo avanzan las microcredenciales en la región. Los tres trabajan con muestras pequeñas de instituciones que respondieron de forma voluntaria, así que sus cifras describen a quienes ya trabajan el tema y no a todo el sistema.`,
    },
    {
      t: "stats",
      items: [
        { value: "25 de 69", label: "instituciones de 14 países dicen que en su país hay alguna regulación nacional de microcredenciales", source: "OEI, 2026, p. 5", href: OEI_2026 },
        { value: "39 de 69", label: "instituciones tienen microcredenciales nuevas en diseño", source: "OEI, 2026, p. 5", href: OEI_2026 },
        { value: "62 %", label: "de las instituciones dice que quienes imparten microcredenciales necesitan formación específica adicional", source: "OEI, 2026, p. 5", href: OEI_2026 },
        { value: "37 %", label: "de 46 instituciones de la región tiene una definición oficial de microcredencial", source: "UNESCO IESALC, 2025, p. 8", href: IESALC },
      ],
    },
    {
      t: "table",
      caption: "Los tres estudios y lo que mide cada uno.",
      head: ["Estudio", "Muestra", "Hallazgos principales"],
      rows: [
        [`<a href="${OEI_2024}">Panorama de las microcredenciales en educación superior de Iberoamérica</a> (OEI, octubre de 2024)`, "28 instituciones de 9 países y 120 microcredenciales revisadas", "Hay una brecha entre la política europea y la latinoamericana, y faltan criterios y definiciones comunes"],
        [`<a href="${IESALC}">Mapeo de microcredenciales en América Latina y el Caribe</a> (UNESCO IESALC, 2025)`, "Encuesta con RECLA a 46 instituciones, más revisión de literatura y entrevistas", "El 37 % tiene una definición oficial, el 34 % una estrategia operativa y cerca del 35 % políticas específicas. Casi la mitad ofrece microcredenciales que cuentan para un título"],
        [`<a href="${OEI_2026}">Microcredenciales en Iberoamérica: lineamientos estratégicos</a> (OEI, mayo de 2026)`, "69 respuestas válidas de 14 países. Siete son de Colombia", "34 instituciones tienen normativa interna y 19 no. El 63 % de las microcredenciales se ofrece de forma independiente y cerca del 35 % como módulos de programas formales"],
      ],
    },
    {
      t: "p",
      html: `Dos datos son útiles para quien planea su oferta. El primero es que la normativa interna va delante de la nacional: en la encuesta de la OEI de 2026 hay más instituciones con reglas propias (34) que instituciones en países con regulación (25). El segundo es que el cuello de botella es el diseño. El 62 % de las instituciones considera que sus docentes necesitan formación adicional en evaluación por competencias, diseño instruccional, metodologías activas y competencias digitales.`,
    },
    { t: "h2", text: "Qué recomiendan la OEI y UNESCO IESALC", id: "recomendaciones" },
    {
      t: "p",
      html: `Los dos organismos coinciden en que un sistema sólido de microcredenciales necesita reglas en tres niveles. La OEI los enumera en su estudio de 2026 (p. 5):`,
    },
    {
      t: "ul",
      items: [
        `<strong>Marcos nacionales</strong> que den claridad y legitimidad.`,
        `<strong>Normativa institucional</strong> que integre las microcredenciales a la oferta académica y al sistema de calidad.`,
        `<strong>Diseño curricular por competencias</strong>, con resultados de aprendizaje claros y evaluación transparente.`,
      ],
    },
    {
      t: "p",
      html: `La OEI también lista los elementos que toda microcredencial debería tener: responder a una necesidad, declarar resultados de aprendizaje, evaluar con transparencia, informar quién la ofrece, poder apilarse y ser portable mediante una credencial digital verificable. UNESCO IESALC recomienda adoptar definiciones nacionales, desarrollar marcos de aseguramiento de la calidad y promover la colaboración entre proveedores (pp. 29 a 31). Para los países sin regulación, la OEI subraya que las universidades deben avanzar con normas propias (p. 6).`,
    },
    { t: "h2", text: "Qué puede hacer una universidad colombiana mientras llega la regulación", id: "que-hacer" },
    {
      t: "p",
      html: `Una universidad colombiana puede lanzar microcredenciales hoy con su autonomía, siempre que deje por escrito sus reglas. Estos cinco pasos cubren los elementos que piden la OEI y UNESCO IESALC, y son los que aplicamos en merahki.ai cuando diseñamos con una universidad.`,
    },
    {
      t: "ol",
      items: [
        `<strong>Definir la microcredencial en una norma interna.</strong> Qué es, cuántas horas tiene, quién la aprueba y cómo se evalúa. Es el paso que ya dieron 34 de las instituciones encuestadas por la OEI.`,
        `<strong>Diseñar por competencias.</strong> Cada microcredencial parte de una ocupación de referencia y declara la competencia, los resultados de aprendizaje, la evidencia y la rúbrica. La guía está en <a href="/es/blog/como-disenar-una-microcredencial">cómo diseñar una microcredencial</a>.`,
        `<strong>Usar el MNC como referencia de nivel.</strong> El marco no reconoce las microcredenciales, pero sus descriptores sirven para ubicar el nivel de exigencia. Lo explicamos en <a href="/es/blog/marco-nacional-de-cualificaciones-diseno-curricular">Marco Nacional de Cualificaciones y diseño curricular</a>.`,
        `<strong>Fijar la regla de créditos antes de producir.</strong> Si la microcredencial va a sumar en un programa formal, la equivalencia se decide en el diseño, con la regla de 48 horas por crédito. Hay un ejemplo en <a href="/es/blog/homologacion-de-microcredenciales-creditos-academicos">homologación de microcredenciales en créditos académicos</a>.`,
        `<strong>Emitirla como credencial verificable.</strong> Una credencial en Open Badges 3.0 lleva el emisor, los criterios y la evidencia. Eso la hace portable y le sirve a otra institución que quiera tenerla en cuenta en un proceso de RAP.`,
      ],
    },
    {
      t: "callout",
      title: "Qué hace merahki.ai y qué hace POK",
      html: `merahki.ai diseña la microcredencial por competencias y la produce con el material del experto de la universidad. La universidad es la emisora y POK emite la credencial verificable. El servicio completo está en <a href="/es/microcredenciales">microcredenciales para universidades</a>.`,
    },
    { t: "cta" },
  ],
  faq: [
    {
      q: "¿Las microcredenciales están reguladas en Colombia?",
      a: `No como figura propia. Ninguna norma nacional las define. El <a href="${D2244}">Decreto 2244 de 2023</a> las menciona: permite que las instituciones las tengan en cuenta al reconocer aprendizajes previos. Cada institución las emite con su autonomía y sus propias reglas.`,
    },
    {
      q: "¿Qué dice el Decreto 2244 de 2023 sobre las microcredenciales?",
      a: `El parágrafo 4 del artículo 2.2.6.11.2.7 dice que las instituciones oferentes podrán tener en cuenta las microcredenciales, las insignias o las credenciales digitales que aporte la persona en un proceso de Reconocimiento de Aprendizajes Previos. Es una facultad, y el decreto no las define.`,
    },
    {
      q: "¿Qué países de América Latina tienen una definición nacional de microcredencial?",
      a: `Uruguay, con un decreto de finales de 2024, y Jamaica, con una definición y unos estándares de 2025, según el <a href="${IESALC}">mapeo de UNESCO IESALC de 2025</a>. Ecuador se sumó en septiembre de 2026 con un <a href="${CES_EC}">reglamento del Consejo de Educación Superior</a>. México las regula en el estado de Guanajuato desde 2024.`,
    },
    {
      q: "¿El CNA acredita las microcredenciales?",
      a: `No de forma directa. Una representante del CNA lo dijo en un <a href="${ASCUN}">encuentro de ASCUN en mayo de 2026</a>. Las instituciones pueden usarlas para flexibilizar el currículo dentro de su sistema de calidad y de su autonomía.`,
    },
    {
      q: "¿Una universidad colombiana puede emitir microcredenciales sin una norma nacional?",
      a: `Sí. Lo hace con su autonomía, igual que con su educación continua. La OEI recomienda que, en los países sin regulación, cada universidad adopte una normativa interna que diga qué es una microcredencial, cómo se evalúa y cómo se reconoce.`,
    },
    {
      q: "¿Cuántas universidades de la región ofrecen microcredenciales?",
      a: `No hay un censo. En la encuesta de la <a href="${OEI_2026}">OEI de 2026</a>, 39 de 69 instituciones tienen microcredenciales nuevas en diseño. En la de UNESCO IESALC, casi la mitad de 46 instituciones ofrece microcredenciales que cuentan para un título.`,
    },
  ],
  sources: [
    { title: "Microcredenciales en Iberoamérica: lineamientos estratégicos para su desarrollo en educación superior (segunda fase)", publisher: "Organización de Estados Iberoamericanos (OEI)", url: OEI_2026, date: "2026-05", note: "Encuesta a 69 instituciones de 14 países." },
    { title: "Panorama de las microcredenciales en educación superior de Iberoamérica", publisher: "Organización de Estados Iberoamericanos (OEI)", url: OEI_2024, date: "2024-10", note: "28 instituciones de 9 países y 120 microcredenciales." },
    { title: "Mapeo de microcredenciales en América Latina y el Caribe: hacia un marco común (Documentos de trabajo, n.º 11)", publisher: "UNESCO IESALC", url: IESALC, date: "2025", note: "Copia del documento alojada por la UNAM." },
    { title: "Mapping micro-credentials in Latin America and the Caribbean: towards a common framework (ficha del documento)", publisher: "UNESCO", url: IESALC_FICHA, date: "2025" },
    { title: "Reglamento para la oferta, emisión y registro de microcredenciales en el sistema de educación superior (RPC-SE-14-No.038-2026)", publisher: "Consejo de Educación Superior del Ecuador", url: CES_EC, date: "2026-09-24", note: "Copia del documento publicada por Primicias." },
    { title: "Decreto 2244 de 2023: Reconocimiento de Aprendizajes Previos en el Sistema Nacional de Cualificaciones", publisher: "Ministerio del Trabajo de Colombia", url: D2244, date: "2023-12-22", note: "Parágrafo 4 del artículo 2.2.6.11.2.7." },
    { title: "Decreto 1330 de 2019", publisher: "Ministerio de Educación Nacional de Colombia", url: D1330, date: "2019-07-25" },
    { title: "Participantes debaten el futuro de las microcredenciales en la educación superior colombiana", publisher: "ASCUN", url: ASCUN, date: "2026-05-08" },
    { title: "Acuerdo 6 del 15 de marzo de 2022: microcredenciales", publisher: "Universidad de Medellín", url: UDEM, date: "2022-03-15" },
    { title: "Educación sin límites: lineamientos para programas de corta duración", publisher: "Universidad Autónoma de Bucaramanga", url: UNAB, date: "2025-05-23" },
    { title: "Microcredenciales homologables: cómo la Universidad Santo Tomás Seccional Tunja construyó SantotoUP", publisher: "POK", url: POK_SANTOTO, date: "2026-08-13", note: "Caso documentado por POK." },
  ],
  related: [
    "microcredenciales-que-son-como-disenarlas",
    "homologacion-de-microcredenciales-creditos-academicos",
    "como-disenar-una-microcredencial",
    "marco-nacional-de-cualificaciones-diseno-curricular",
    "diferencia-microcredencial-diplomado-certificado",
    "informe-microcredenciales-coursera-2026",
  ],
};
