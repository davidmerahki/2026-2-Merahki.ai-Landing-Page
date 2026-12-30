import type { Lang } from "../paginas/types";
import { SERVICIOS, type ClaveCatalogo, type Servicio } from "./armar";

// Catálogo del final de cada caso (David, 30-dic-2026): tarjetas de los productos y servicios de merahki.ai que
// corresponden a un programa como el del caso. Cada tarjeta lleva a la página del producto o del servicio.
// Los nombres y las direcciones de los servicios salen de SERVICIOS; aquí solo vive la línea que explica cada uno.

export interface TarjetaCatalogo { clave: ClaveCatalogo; tipo: Record<Lang, string>; nombre: string; texto: string; href?: string }

const PRODUCTO = { es: "Producto", en: "Product" };
const SERVICIO = { es: "Servicio", en: "Service" };

const PRODUCTOS: Record<"tiziano" | "durero" | "forli" | "vasari", Record<Lang, { nombre: string; texto: string; href: string }>> = {
  tiziano: {
    es: { nombre: "merahki Tiziano", texto: "Agente de inteligencia artificial que responde por WhatsApp y en la web con tu información oficial.", href: "/es/merahki-tiziano" },
    en: { nombre: "merahki Tiziano", texto: "AI agent that answers on WhatsApp and on the web with your official information.", href: "/merahki-tiziano" },
  },
  durero: {
    es: { nombre: "merahki Durero", texto: "E-commerce de marca blanca para vender cursos, diplomados y microcredenciales.", href: "/es/merahki-durero" },
    en: { nombre: "merahki Durero", texto: "White-label online store to sell courses, diploma programs and microcredentials.", href: "/merahki-durero" },
  },
  forli: {
    es: { nombre: "merahki Forlí", texto: "Tablero que reúne la demanda, el avance y los resultados de cada programa.", href: "/es/merahki-forli" },
    en: { nombre: "merahki Forlí", texto: "Dashboard that brings together the demand, progress and results of every program.", href: "/merahki-forli" },
  },
  vasari: {
    es: { nombre: "merahki Vasari", texto: "Convierte los documentos de un experto en un curso listo para revisar y publicar.", href: "/es/merahki-vasari" },
    en: { nombre: "merahki Vasari", texto: "Turns an expert's documents into a course ready to review and publish.", href: "/merahki-vasari" },
  },
};

const TEXTOS: Record<Servicio, Record<Lang, string>> = {
  virtualizacion: { es: "Diseño instruccional y producción de cursos virtuales con el contenido de tus expertos.", en: "Instructional design and production of online courses with your experts' content." },
  "merahki-model": { es: "El modelo con el que diseñamos cada programa, del objetivo al resultado.", en: "The model we use to design every program, from goal to result." },
  "merahki-learn": { es: "Experiencias de aprendizaje diseñadas para que la gente termine y aplique.", en: "Learning experiences designed so people finish and apply what they learn." },
  lms: { es: "Plataforma para publicar los cursos, inscribir a las personas y seguir su avance.", en: "Platform to publish courses, enroll people and follow their progress." },
  microcredenciales: { es: "Rutas cortas que certifican una competencia concreta.", en: "Short paths that certify one specific skill." },
  "credenciales-pok": { es: "Credenciales digitales verificables, emitidas por POK.", en: "Verifiable digital credentials, issued by POK." },
  "customer-education": { es: "Formación para que tus clientes entiendan y usen lo que ofreces.", en: "Training so your customers understand and use what you offer." },
  "partner-education": { es: "Formación y certificación para aliados y distribuidores.", en: "Training and certification for partners and distributors." },
  "formacion-equipo": { es: "Formación y certificación para tu equipo interno.", en: "Training and certification for your internal team." },
  "lifelong-learning": { es: "Oferta de educación continua para egresados y profesionales.", en: "Continuing education programs for graduates and professionals." },
  "educacion-medica": { es: "Cursos para médicos y equipos de salud, con revisión médica del patrocinador.", en: "Courses for physicians and health teams, with the sponsor's medical review." },
  "contenido-interactivo": { es: "Simuladores, casos y piezas interactivas dentro de cada curso.", en: "Simulators, cases and interactive pieces inside each course." },
  desarrollo: { es: "Herramientas y plataformas hechas para el programa.", en: "Tools and platforms built for the program." },
};

export function tarjetasCatalogo(claves: ClaveCatalogo[], lang: Lang): TarjetaCatalogo[] {
  return claves.map((clave) => {
    if (clave in PRODUCTOS) {
      const p = PRODUCTOS[clave as keyof typeof PRODUCTOS][lang];
      return { clave, tipo: PRODUCTO, ...p };
    }
    const s = SERVICIOS[clave as Servicio][lang];
    return { clave, tipo: SERVICIO, nombre: s.nombre, texto: TEXTOS[clave as Servicio][lang], href: s.href };
  });
}
