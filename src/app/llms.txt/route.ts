import { articulosDe, urlDe } from "@/content/blog/registry";

// llms.txt (https://llmstxt.org): resumen del sitio para modelos de lenguaje y buscadores con IA.
// Se genera en el build con los artículos del blog que existan en ese momento.
export const dynamic = "force-static";

const B = "https://merahki.ai";

export function GET() {
  const blog = (lang: "es" | "en") =>
    articulosDe(lang).map((a) => `- [${a.title}](${urlDe(a)}): ${a.description}`).join("\n");

  // Artículos del tema de microcredenciales: van primero, junto a su página central.
  const tema = (lang: "es" | "en") =>
    articulosDe(lang).filter((a) => a.tema === "microcredenciales").map((a) => `- [${a.title}](${urlDe(a)}): ${a.description}`).join("\n");

  const body = `# merahki.ai

> merahki.ai is a Colombian education company (Meraki Media S.A.S., Bogotá) that designs, builds online, runs and certifies training programs for universities, companies and public entities in Latin America. It designs by competencies (aligned with Colombia's National Qualifications Framework, MNC, and the CUOC occupational classification), designs micro-credentials, virtualizes courses with an AI-native production team, operates the LMS and issues verifiable digital credentials (Open Badges 3.0 / W3C Verifiable Credentials) with its partner POK. It measures results with the Kirkpatrick model (levels 1 to 4).

merahki.ai es una empresa colombiana de educación (Meraki Media S.A.S., Bogotá) que diseña, virtualiza, opera y certifica programas de formación para universidades, empresas y entidades públicas de América Latina: diseño instruccional por competencias alineado con el MNC y la CUOC, diseño de microcredenciales, virtualización de cursos, operación del LMS, credenciales digitales verificables emitidas con POK y medición de resultados con el modelo Kirkpatrick.

Key facts:
- Founder: David González (Bogotá, Colombia), also POK Country Manager.
- Buyers: university continuing education / Lifelong Learning units, corporate L&D and academies (customer, partner and employee education), public entities.
- Since 2018: more than 20,000 hours of training virtualized.
- Credentials are issued with POK, used by more than 1,100 organizations.
- Languages: Spanish (https://merahki.ai/es) and English (https://merahki.ai).
- Contact: https://merahki.ai/es#cotizacion (custom quote form).

## Micro-credentials (English)
- [Micro-credentials for universities](${B}/micro-credentials): hub page. A micro-credential is a verifiable record of a short, assessed learning experience that certifies a specific competency. merahki.ai designs it by competencies and produces it with the university's expert, the university is the issuer and POK issues the verifiable credential (Open Badges 3.0).
${tema("en")}

## Microcredenciales (español)
- [Microcredenciales para universidades](${B}/es/microcredenciales): página central. Una microcredencial es el registro verificable de un aprendizaje corto y evaluado que certifica una competencia concreta. merahki.ai la diseña por competencias y la produce con el experto de la universidad, la universidad es la emisora y POK emite la credencial verificable (Open Badges 3.0).
${tema("es")}

## Main pages (English)
- [Home](${B}/): what merahki.ai does for universities and companies, the merahki model in 7 phases, cases and FAQ.
- [Course virtualization / online course development](${B}/course-virtualization)
- [merahki.ai learning experiences catalog: AI student copilot, simulations, 360° tours, augmented reality and entry diagnostics, with live demos](${B}/interactive-content-types)
- [Product ecosystem for educational institutions](${B}/ecosystem): the student's path in six steps, the product that covers each one and how the institution creates its courses with merahki Vasari. The demos use sample data and each product is implemented in three months.
- [merahki Tiziano](${B}/merahki-tiziano): AI agent that answers people interested in an institution's academic offering on WhatsApp and on the website, recommends a program and takes them to enrollment.
- [merahki Durero](${B}/merahki-durero): white-label online store to sell micro-credentials, courses and diploma programs, with online payment and immediate enrollment in the LMS.
- [merahki Forlí](${B}/merahki-forli): academic portfolio dashboard for continuing education directors: it shows which programs to grow, adjust or close, and drills down to the student at risk.
- [merahki Vasari](${B}/merahki-vasari): artificial intelligence platform that turns an institution's documents into a competency-based online course, ready for its expert to review and publish in its LMS.
- [merahki Mantegna](${B}/merahki-mantegna): virtual reality training platform with artificial intelligence for companies. Each person practices a situation from their job in a Meta Quest headset, talks with a character by voice and receives a result for each behavior in knowledge, skills and attitudes. The training team creates each scenario from the browser in four steps.
- [Lifelong Learning (continuing education for universities)](${B}/lifelong-learning)
- [Customer Education](${B}/customer-education)
- [Training & Certification](${B}/training-certification)
- [Certifications at scale](${B}/certification)
- [Partner academies](${B}/partner-academies)
- [Medical education](${B}/medical-education)
- [Methodology](${B}/methodology)
- [Case study: Sanofi medical education](${B}/case-studies/sanofi-educacion-medica)
- [David González, founder](${B}/david-gonzalez)

## Páginas principales (español)
- [Inicio](${B}/es): qué hace merahki.ai para universidades y empresas, el merahki model en 7 fases, casos y preguntas frecuentes.
- [Virtualización de cursos](${B}/es/virtualizacion-de-cursos)
- [Catálogo de experiencias de aprendizaje de merahki.ai: copiloto estudiantil con IA, simuladores, 360°, realidad aumentada y diagnóstico de entrada, con demos](${B}/es/tipos-de-contenido-interactivo)
- [Ecosistema de productos para instituciones educativas](${B}/es/ecosistema): el recorrido del estudiante en seis pasos, el producto que resuelve cada uno y cómo la institución crea sus cursos con merahki Vasari. Los demos usan datos de ejemplo y cada producto se implementa en tres meses.
- [merahki Tiziano](${B}/es/merahki-tiziano): agente de inteligencia artificial que atiende por WhatsApp y en la web a las personas interesadas en la oferta académica de una institución, les recomienda un programa y las lleva a la inscripción.
- [merahki Durero](${B}/es/merahki-durero): e-commerce de marca blanca para vender microcredenciales, cursos y diplomados, con pago en línea e inscripción inmediata en el LMS.
- [merahki Forlí](${B}/es/merahki-forli): tablero de la oferta académica para la dirección de educación continua: muestra qué programas crecen, cuáles se ajustan y cuáles se cierran, y llega hasta el estudiante en riesgo.
- [merahki Vasari](${B}/es/merahki-vasari): plataforma de inteligencia artificial que convierte los documentos de una institución en un curso virtual por competencias, listo para que su experto lo revise y lo publique en su LMS.
- [merahki Mantegna](${B}/es/merahki-mantegna): plataforma de entrenamiento en realidad virtual con inteligencia artificial para empresas. Cada persona practica en un visor Meta Quest una situación de su trabajo, conversa por voz con un personaje y recibe un resultado por conducta en saber, hacer y ser. El equipo de formación crea cada escenario desde el navegador en cuatro pasos.
- [Lifelong Learning (educación continua para universidades)](${B}/es/lifelong-learning)
- [Customer Education](${B}/es/customer-education)
- [Formación y certificación](${B}/es/training-certification)
- [Certificación a escala](${B}/es/certification)
- [Academias de partners](${B}/es/partner-academies)
- [Educación médica](${B}/es/medical-education)
- [Metodología](${B}/es/methodology)
- [Caso: educación médica de Sanofi](${B}/es/case-studies/sanofi-educacion-medica)

## Blog (español)
${blog("es")}

## Blog (English)
${blog("en")}

## Optional
- [Sitemap](${B}/sitemap.xml)
- [Privacy policy](${B}/privacy-policy)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
