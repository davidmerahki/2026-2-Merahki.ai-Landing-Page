import { buildMetadata } from "@/lib/seo/metadata";
import ContactSection from "@/components/sections/ContactSection";
import ArticleCards from "@/components/blog/ArticleCards";
import BlogCard from "@/components/blog/BlogCard";
import { AGENDAR } from "@/components/blog/comun";
import { articulosDe } from "@/content/blog/registry";

export const metadata = buildMetadata("blog", "en");

// English blog index with the dark product design tokens (15-dic-2026, src/components/blog/blog.css).

/** Hand-made blog pages (not in src/content/blog). */
const HAND_MADE = [
  {
    href: "/blog/2026-state-of-education-led-growth",
    kicker: "ELG Report 2026",
    title: "2026 State of Education-Led Growth Report",
    description: "How companies turn education into a strategic growth engine. Key findings from 190 enterprise respondents on AI adoption, revenue priorities, and measurement maturity.",
    pie: "Intellum · 2026",
  },
  {
    href: "/blog/edtech-partner-continuing-education-guide",
    kicker: "Continuing Education",
    title: "Strategic Guide: How an EdTech Partner Accelerates University Continuing Education Growth and Corporate Client Outcomes",
    description: "Global data, recognized frameworks, Latin American case studies, and a decision map for university leadership to define their EdTech partner model. 372% three-year ROI.",
    pie: "merahki.ai · May 2026",
  },
  {
    href: "/blog/how-to-evaluate-digital-credentials-platform",
    kicker: "Digital Credentials",
    title: "How to Evaluate a Digital Credentials Platform: A Complete Guide",
    description: "A complete due diligence framework: technical audit, blockchain verifiability, master evaluation form, and comparative matrix for universities.",
    pie: "merahki.ai · April 2026",
  },
  {
    href: "/reports/microcredentials-digital-credentials-research",
    kicker: "Research",
    title: "Microcredentials & Digital Credentials: Research, Use Cases & Strategic Framework",
    description: "A comprehensive research report on the rise of microcredentials and digital credentials, backed by global data, institutional use cases, and a strategic framework for universities and enterprises adopting verifiable, skills-based certification at scale.",
    pie: "merahki.ai · May 2026",
  },
];

export default function BlogPage() {
  const total = articulosDe("en").filter((a) => a.serie !== "brujula").length + HAND_MADE.length;
  return (
    <div className="bi">
      <header className="bi-cab">
        <p className="bi-kicker">merahki.ai blog</p>
        <h1 className="bi-titulo">The merahki.ai blog publishes guides and studies for universities and companies that design, build online and certify training programs</h1>
        <p className="bi-entrada">Every article cites its sources and answers one concrete question about micro-credentials, competency-based design, online course building, impact measurement or verifiable credentials.</p>
        <div className="ab-cta-acciones">
          <a href={AGENDAR.en} target="_blank" rel="noopener" className="mp-btn">Talk to an expert</a>
        </div>
      </header>

      <section className="bi-sec" aria-labelledby="bi-all">
        <h2 id="bi-all" className="bi-sec-t">{total} articles and guides on micro-credentials, competency-based design, online course building and verifiable credentials</h2>
        <ul className="bi-grid">
          <ArticleCards lang="en" />
          {HAND_MADE.map((c) => <li key={c.href}><BlogCard {...c} /></li>)}
        </ul>
      </section>

      <ContactSection
        heading="The merahki.ai team answers your questions about the program you want to design, build online or certify"
        subheading="Leave your details and we will set up a 30-minute demo tailored to your case."
        badge="Contact"
      />
    </div>
  );
}
