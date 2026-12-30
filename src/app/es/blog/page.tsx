import { buildMetadata, buildServiceJsonLd } from "@/lib/seo/metadata";
import ContactSection from "@/components/sections/ContactSection";
import ArticleCards from "@/components/blog/ArticleCards";
import BlogCard from "@/components/blog/BlogCard";
import { BrujulaCard, SUSCRIBIR_BRUJULA } from "@/components/blog/BrujulaView";
import { AGENDAR } from "@/components/blog/comun";
import { articulosDe } from "@/content/blog/registry";

export const metadata = buildMetadata("blog", "es");

const serviceJsonLd = buildServiceJsonLd("blog", "es");

// Índice del blog en español con los design tokens oscuros de los productos (15-dic-2026, blog.css).
// La banda de Brújula Académica conserva el diseño del boletín (brujula.css).

/** Páginas del blog hechas a mano (no están en src/content/blog). */
const A_MANO = [
  {
    href: "/es/blog/microcredenciales-nueva-arquitectura-aprendizaje",
    kicker: "Microcredenciales",
    title: "Microcredenciales: la nueva arquitectura del aprendizaje",
    description: "Por qué no son educación más pequeña y qué deben hacer las instituciones antes de que sea tarde. Casos de Singapur, Google, IBM, Walmart, MIT y Tec de Monterrey.",
    pie: "David González · mayo de 2026",
  },
  {
    href: "/es/blog/reporte-2026-education-led-growth",
    kicker: "Reporte ELG 2026",
    title: "Reporte 2026 del Estado del Education-Led Growth",
    description: "Cómo las empresas convierten la educación en un motor estratégico de crecimiento. Hallazgos clave de 190 encuestados enterprise sobre adopción de IA, prioridades de revenue y madurez en medición.",
    pie: "Intellum · 2026",
  },
  {
    href: "/es/blog/guia-credenciales-digitales",
    kicker: "Credenciales",
    title: "Guía Integral: Cómo Evaluar una Plataforma de Credenciales Digitales",
    description: "Marco completo de due diligence, auditoría técnica, verificabilidad en blockchain, formulario maestro y matriz comparativa para universidades.",
    pie: "merahki.ai · abril de 2026",
  },
  {
    href: "/es/blog/que-hace-merahki",
    kicker: "Ecosistema",
    title: "¿Qué hace merahki.ai?",
    description: "Cinco capas integradas para diseñar, producir, escalar y certificar programas con estándares globales. Conoce el ecosistema completo.",
    pie: "merahki.ai · mayo de 2026",
  },
  {
    href: "/es/reports/microcredentials-digital-credentials-research",
    kicker: "Investigación",
    title: "Microcredenciales y Credenciales Digitales: Investigación, Casos de Uso y Marco Estratégico",
    description: "Reporte completo sobre el auge de las microcredenciales y las credenciales digitales, respaldado por datos globales, casos de uso institucionales y un marco estratégico para universidades y empresas que adoptan certificación verificable y basada en competencias a escala.",
    pie: "merahki.ai · mayo de 2026",
  },
  {
    href: "/es/blog/edtech-partner-continuing-education-guide",
    kicker: "Educación continua",
    title: "Guía Estratégica: Cómo un Partner EdTech Potencia el Crecimiento de la Educación Continua Universitaria y de sus Clientes Corporativos",
    description: "Datos globales, frameworks reconocidos, casos latinoamericanos y un mapa de decisión para que el rectorado defina su modelo de partner EdTech y escale la educación continua B2B.",
    pie: "merahki.ai · mayo de 2026",
  },
];

export default function BlogEsPage() {
  const todos = articulosDe("es");
  const brujula = todos.filter((a) => a.serie === "brujula");
  const total = todos.length - brujula.length + A_MANO.length;
  return (
    <div className="bi">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <header className="bi-cab">
        <p className="bi-kicker">Blog de merahki.ai</p>
        <h1 className="bi-titulo">El blog de merahki.ai publica guías y estudios para universidades y empresas que diseñan, virtualizan y certifican programas</h1>
        <p className="bi-entrada">Cada artículo cita sus fuentes y responde una pregunta concreta sobre microcredenciales, diseño por competencias, virtualización, medición del impacto o credenciales verificables.</p>
        <div className="ab-cta-acciones">
          <a href={AGENDAR.es} target="_blank" rel="noopener" className="mp-btn">Hablar con un experto</a>
          <a href="#brujula-academica" className="mp-enlace">Ver Brújula Académica <span aria-hidden>›</span></a>
        </div>
      </header>

      {brujula.length > 0 && (
        <section id="brujula-academica" className="bj bj-banda" aria-labelledby="bj-banda-t">
          <div className="bj-ancho">
            <div className="bj-banda-cab">
              <p className="bj-tarjeta-k">Boletín quincenal</p>
              <h2 id="bj-banda-t" className="bj-banda-t">Brújula Académica es el boletín quincenal que merahki.ai y POK publican para directivos de educación superior</h2>
              <p className="bj-banda-tx">{brujula.length} artículos con datos y fuentes verificables sobre IA en la educación, resultados de aprendizaje, microcredenciales y virtualización.</p>
              <a href={SUSCRIBIR_BRUJULA} target="_blank" rel="noopener" className="bj-btn bj-btn-1">Suscribirse a Brújula Académica</a>
            </div>
            <ul className="bj-grid">
              {brujula.map((a) => <li key={a.slug}><BrujulaCard a={a} /></li>)}
            </ul>
          </div>
        </section>
      )}

      <section className="bi-sec" aria-labelledby="bi-todos">
        <h2 id="bi-todos" className="bi-sec-t">{total} artículos y guías sobre microcredenciales, diseño por competencias, virtualización y credenciales verificables</h2>
        <ul className="bi-grid">
          <ArticleCards lang="es" />
          {A_MANO.map((c) => <li key={c.href}><BlogCard {...c} /></li>)}
        </ul>
      </section>

      <ContactSection
        heading="El equipo de merahki.ai te responde sobre el programa que quieres diseñar, virtualizar o certificar"
        subheading="Déjanos tus datos y agendamos una demostración de 30 minutos adaptada a tu caso."
        badge="Contacto"
        trustItems={[
          { title: "Demo personalizado de 30 min", desc: "Una demostración adaptada a tu caso de uso específico." },
          { title: "Habla con un experto, no con un vendedor", desc: "Conversarás con alguien que entiende profundamente el crecimiento impulsado por educación." },
          { title: "Roadmap de implementación incluido", desc: "Sal con un plan claro para lanzar tu primer programa." },
          { title: "Usado por equipos en 8+ industrias", desc: "Desde salud hasta SaaS, hemos visto y resuelto tus desafíos." },
        ]}
      />
    </div>
  );
}
