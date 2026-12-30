import type { Articulo } from "../types";

// Regulation and figures on micro-credentials in Latin America and Colombia (28-dic-2026). English twin of
// es/microcredenciales-en-colombia-y-america-latina.ts: same facts and sources. Figures are reviewed every quarter.
const OEI_2024 = "https://oei.int/wp-content/uploads/2024/11/microcredenciales-final-def.pdf";
const OEI_2026 = "https://oei.int/wp-content/uploads/2026/06/estudio-microcredenciales-ii-definitiva.pdf";
const IESALC = "https://unesdoc.unesco.org/ark:/48223/pf0000393794";
const IESALC_ES = "https://www.puees.unam.mx/principal/ses/assets/programa/IESALC_Mapeo_microcredenciales_America_Latina.pdf";
const D2244 = "https://www.funcionpublica.gov.co/eva/gestornormativo/norma_pdf.php?i=227170";
const D1330 = "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=98270";
const ASCUN = "https://ascun.org.co/noticias-ascun/mas-de-370-participantes-debaten-el-futuro-de-las-microcredenciales-en-la-educacion-superior-colombiana-2/";
const UDEM = "https://normasyreglamentos.udemedellin.edu.co/wp-content/uploads/2023/09/Acuerdo-6-del-15-de-marzo-de-2022-Microcredenciales.pdf";
// Ecuador (30-dic-2026): the CES regulation came after the UNESCO IESALC mapping. Read in the copy published by Primicias.
const CES_EC = "https://www.primicias.ec/uploads/files/2026/10/06/RPC-SE-14-No.038-2026-signed-signed.pdf";
const POK_SANTOTO = "https://www.pok.tech/blog/es/posts/microcredenciales-homologables-universidad-santo-tomas-santotoup";

export const articulo: Articulo = {
  slug: "micro-credentials-in-latin-america-and-colombia",
  lang: "en",
  altSlug: "microcredenciales-en-colombia-y-america-latina",
  title: "Micro-credentials in Latin America and Colombia: which rules exist, what the studies found and what a university can do while regulation arrives",
  seoTitle: "Micro-credentials in Latin America and Colombia: rules and data",
  description: "Which rules cover micro-credentials in Latin America and Colombia, what the OEI and UNESCO IESALC studies found and what a university can do today.",
  kicker: "Regulation",
  tema: "microcredenciales",
  keywords: [
    "micro-credentials in Latin America",
    "micro-credentials in Colombia",
    "micro-credential regulation",
    "micro-credential policy Latin America",
    "OEI micro-credentials study",
    "UNESCO IESALC micro-credentials",
  ],
  published: "2026-12-28",
  updated: "2026-12-30",
  readingMinutes: 9,
  summary: [
    `Colombia has no rule that defines or regulates micro-credentials. The only mention in a national decree is in <a href="${D2244}">Decree 2244 of 2023</a>, which lets institutions consider them when recognizing prior learning.`,
    `In Latin America and the Caribbean, Uruguay, Jamaica and, since September 2026, Ecuador have a national rule. Mexico regulates them in one state, Guanajuato, and Chile is studying them within its reforms. The data comes from the <a href="${IESALC}">UNESCO IESALC mapping (2025)</a> and the <a href="${CES_EC}">regulation by Ecuador's Higher Education Council</a>.`,
    `In the <a href="${OEI_2026}">2026 OEI survey</a>, 25 of 69 institutions in 14 countries say their country has some form of national regulation. Spain and Portugal follow European policy, which does have specific frameworks.`,
    `Universities are moving ahead without waiting: 34 institutions in that survey already have internal rules and 39 have new micro-credentials in design.`,
    `While regulation arrives, a university can define the micro-credential in its own policy, design it by competencies, set the credit rule and issue it as a verifiable credential.`,
  ],
  body: [
    {
      t: "p",
      html: `Colombia has no national rule that defines what a <strong>micro-credential</strong> is, who can issue one or how much it is worth. Each institution decides under its own autonomy. The same is true across much of Latin America: the latest studies by the OEI and UNESCO IESALC show that universities in the region launch micro-credentials faster than governments regulate them.`,
    },
    {
      t: "p",
      html: `This article is for academic leaders, continuing education directors and training teams who work with institutions in the region and need to know which rules apply today. It gathers the rules that mention micro-credentials in Colombia, the state of regulation by country and the figures from three studies published between 2024 and 2026. For the definition and the design method, start with <a href="/blog/micro-credentials-what-they-are-how-to-design">what a micro-credential is and how to design one</a>.`,
    },
    { t: "h2", text: "Which rule regulates micro-credentials in Colombia", id: "colombia" },
    {
      t: "p",
      html: `No Colombian rule defines or regulates micro-credentials as a category of their own. The 2024 OEI study says Colombia has no official document that promotes them, although the topic is on the public agenda, and has not yet created a common competency framework for them (<a href="${OEI_2024}">OEI, 2024</a>, p. 37). The UNESCO IESALC mapping adds that micro-credentials are not part of the country's National Qualifications Framework (<a href="${IESALC}">UNESCO IESALC, 2025</a>, p. 25).`,
    },
    {
      t: "p",
      html: `There is one mention in a national decree. <a href="${D2244}">Decree 2244 of 2023</a>, from the Ministry of Labor, regulates the Recognition of Prior Learning within the National Qualifications System. Paragraph 4 of its article 2.2.6.11.2.7 says that institutions, under their autonomy, may take into account the micro-credentials, badges or digital credentials a person provides. It is an option, and the decree does not define those terms.`,
    },
    {
      t: "table",
      caption: "Rules and positions that touch micro-credentials in Colombia, as of December 2026.",
      head: ["Rule or body", "What it says", "What it means for a university"],
      rows: [
        [`<a href="${D2244}">Decree 2244 of 2023</a> (Ministry of Labor)`, "Institutions may take micro-credentials, badges or digital credentials into account when recognizing prior learning", "A well-documented micro-credential works as evidence in a prior learning process, if the institution decides so"],
        [`<a href="${D1330}">Decree 1330 of 2019</a> (Ministry of Education)`, "One academic credit equals 48 hours of student work", "It is the rule for converting the hours of a micro-credential into credits when it is recognized"],
        ["National Accreditation Council (CNA)", `It does not accredit micro-credentials directly, a CNA representative said at an <a href="${ASCUN}">ASCUN meeting in May 2026</a>`, "Institutions can use them to make the curriculum more flexible within their quality system"],
        ["National Qualifications Framework (MNC)", "It does not include micro-credentials as a qualification", "The framework works as a level reference for design, but gives them no official recognition"],
      ],
    },
    {
      t: "p",
      html: `In practice, universities write the rules. Universidad de Medellín approved its own regulation in 2022 (<a href="${UDEM}">Agreement 6 of March 15, 2022</a>), and the OEI study cites it as an example. Universidad Santo Tomás, Tunja campus, approved credit recognition rules for its stackable paths, according to a <a href="${POK_SANTOTO}">case documented by POK</a>.`,
    },
    { t: "h2", text: "Which countries in Latin America and the Caribbean have regulation", id: "region" },
    {
      t: "p",
      html: `Three countries in Latin America and the Caribbean have a national rule on micro-credentials: Uruguay, Jamaica and Ecuador. The rest are at an early stage. The table sums up what the UNESCO IESALC mapping found, published in 2025 (pp. 9, 25 and 26 of the Spanish edition), and adds the regulation Ecuador approved afterward. Spain is included as a reference, because it is the Ibero-American country with the most public policy on the topic.`,
    },
    {
      t: "table",
      caption: "State of national regulation of micro-credentials, as of December 2026. Sources: UNESCO IESALC (2025), OEI (2024) and Ecuador's CES (2026).",
      head: ["Country", "State of regulation", "Detail"],
      rows: [
        ["Uruguay", "National definition", "A decree from late 2024 defines micro-credentials for recognizing university-level training"],
        ["Jamaica", "Definition and standards", "The tertiary education commission published a definition and a set of standards and guidelines in 2025"],
        ["Ecuador", "National regulation", `The Higher Education Council approved a <a href="${CES_EC}">regulation for offering, issuing and registering micro-credentials</a> on September 24, 2026. It sets 25 to 100 hours as a reference, a cap of 15% of a program's credits for recognizing them and a public registry of the offering`],
        ["Colombia", "Mention in a decree", "Decree 2244 of 2023 lets institutions consider them in the recognition of prior learning. They are not in the qualifications framework"],
        ["Mexico", "Regulation in one state", "There is no national policy. Guanajuato's 2024 higher education law defines and regulates them"],
        ["Chile", "Under study", "They are being considered within the 2024 reforms, without formal integration"],
        ["Spain", "Funded public policy", `The Plan Microcreds allocates 50 million euros to public universities (<a href="${OEI_2024}">OEI, 2024</a>, p. 28)`],
      ],
    },
    {
      t: "p",
      html: `UNESCO IESALC concludes that the region needs a common framework with minimum standards for design, implementation and quality assurance, and announced it would develop one in consultation with regional stakeholders (pp. 22 and 23). For a university, that means rules are coming, and it makes sense to design now with the elements those frameworks already ask for.`,
    },
    { t: "h2", text: "What the OEI and UNESCO IESALC studies found", id: "figures" },
    {
      t: "p",
      html: `Three recent studies measure how micro-credentials are advancing in the region. All three work with small samples of institutions that answered voluntarily, so their figures describe those already working on the topic and not the whole system.`,
    },
    {
      t: "stats",
      items: [
        { value: "25 of 69", label: "institutions in 14 countries say their country has some form of national regulation of micro-credentials", source: "OEI, 2026, p. 5", href: OEI_2026 },
        { value: "39 of 69", label: "institutions have new micro-credentials in design", source: "OEI, 2026, p. 5", href: OEI_2026 },
        { value: "62%", label: "of institutions say those who teach micro-credentials need additional specific training", source: "OEI, 2026, p. 5", href: OEI_2026 },
        { value: "37%", label: "of 46 institutions in the region have an official definition of a micro-credential", source: "UNESCO IESALC, 2025, p. 8", href: IESALC },
      ],
    },
    {
      t: "table",
      caption: "The three studies and what each one measures.",
      head: ["Study", "Sample", "Main findings"],
      rows: [
        [`<a href="${OEI_2024}">Overview of micro-credentials in Ibero-American higher education</a> (OEI, October 2024, in Spanish)`, "28 institutions in 9 countries and 120 micro-credentials reviewed", "There is a gap between European and Latin American policy, and common criteria and definitions are missing"],
        [`<a href="${IESALC}">Mapping micro-credentials in Latin America and the Caribbean</a> (UNESCO IESALC, 2025)`, "Survey with RECLA of 46 institutions, plus a literature review and interviews", "37% have an official definition, 34% an operational strategy and about 35% specific policies. Nearly half offer micro-credentials that count toward a degree"],
        [`<a href="${OEI_2026}">Micro-credentials in Ibero-America: strategic guidelines</a> (OEI, May 2026, in Spanish)`, "69 valid responses from 14 countries. Seven are from Colombia", "34 institutions have internal rules and 19 do not. 63% of micro-credentials are offered on their own and about 35% as parts of formal programs"],
      ],
    },
    {
      t: "p",
      html: `Two findings are useful for anyone planning an offering. First, internal rules run ahead of national ones: in the 2026 OEI survey, more institutions have their own rules (34) than are in countries with regulation (25). Second, the bottleneck is design. 62% of institutions believe their instructors need additional training in competency-based assessment, instructional design, active methods and digital skills.`,
    },
    { t: "h2", text: "What the OEI and UNESCO IESALC recommend", id: "recommendations" },
    {
      t: "p",
      html: `Both bodies agree that a solid micro-credential system needs rules at three levels. The OEI lists them in its 2026 study (p. 5):`,
    },
    {
      t: "ul",
      items: [
        `<strong>National frameworks</strong> that give clarity and legitimacy.`,
        `<strong>Institutional rules</strong> that integrate micro-credentials into the academic offering and the quality system.`,
        `<strong>Competency-based curriculum design</strong>, with clear learning outcomes and transparent assessment.`,
      ],
    },
    {
      t: "p",
      html: `The OEI also lists the elements every micro-credential should have: it responds to a need, states its learning outcomes, assesses transparently, says who provides it, can be stacked and is portable through a verifiable digital credential. UNESCO IESALC recommends adopting national definitions, building quality assurance frameworks and promoting collaboration among providers (pp. 29 to 31). For countries without regulation, the OEI stresses that universities should move ahead with their own rules (p. 6).`,
    },
    { t: "h2", text: "What a university can do while regulation arrives", id: "what-to-do" },
    {
      t: "p",
      html: `A Colombian university can launch micro-credentials today under its autonomy, as long as it puts its rules in writing. These five steps cover the elements the OEI and UNESCO IESALC ask for, and they are the ones merahki.ai applies when it designs with a university.`,
    },
    {
      t: "ol",
      items: [
        `<strong>Define the micro-credential in an internal policy.</strong> What it is, how many hours it takes, who approves it and how it is assessed. It is the step 34 of the institutions surveyed by the OEI have already taken.`,
        `<strong>Design by competencies.</strong> Each micro-credential starts from a reference occupation and states the competency, the learning outcomes, the evidence and the rubric. The guide is in <a href="/blog/how-to-design-a-micro-credential">how to design a micro-credential</a>.`,
        `<strong>Use the qualifications framework as a level reference.</strong> The framework does not recognize micro-credentials, but its descriptors help set the level of difficulty.`,
        `<strong>Set the credit rule before production.</strong> If the micro-credential will count toward a formal program, the equivalence is decided at design time, with the rule of 48 hours per credit.`,
        `<strong>Issue it as a verifiable credential.</strong> A credential in Open Badges 3.0 carries the issuer, the criteria and the evidence. That makes it portable and useful to another institution that wants to consider it in a prior learning process.`,
      ],
    },
    {
      t: "callout",
      title: "What merahki.ai does and what POK does",
      html: `merahki.ai designs the micro-credential by competencies and produces it from the material of the university's expert. The university is the issuer and POK issues the verifiable credential. The full service is in <a href="/micro-credentials">micro-credentials for universities</a>.`,
    },
    { t: "cta" },
  ],
  faq: [
    {
      q: "Are micro-credentials regulated in Colombia?",
      a: `Not as a category of their own. No national rule defines them. <a href="${D2244}">Decree 2244 of 2023</a> mentions them: it lets institutions take them into account when recognizing prior learning. Each institution issues them under its autonomy and its own rules.`,
    },
    {
      q: "What does Colombia's Decree 2244 of 2023 say about micro-credentials?",
      a: `Paragraph 4 of article 2.2.6.11.2.7 says that institutions may take into account the micro-credentials, badges or digital credentials a person provides in a Recognition of Prior Learning process. It is an option, and the decree does not define them.`,
    },
    {
      q: "Which Latin American countries have a national definition of a micro-credential?",
      a: `Uruguay, with a decree from late 2024, and Jamaica, with a definition and standards from 2025, according to the <a href="${IESALC}">2025 UNESCO IESALC mapping</a>. Ecuador joined in September 2026 with a <a href="${CES_EC}">regulation by its Higher Education Council</a>. Mexico has regulated them in the state of Guanajuato since 2024.`,
    },
    {
      q: "Can a Colombian university issue micro-credentials without a national rule?",
      a: `Yes. It does so under its autonomy, as it does with continuing education. The OEI stresses that, in countries without regulation, universities should adopt their own rules on what a micro-credential is, how it is assessed and how it is recognized.`,
    },
    {
      q: "How many universities in the region offer micro-credentials?",
      a: `There is no census. In the <a href="${OEI_2026}">2026 OEI survey</a>, 39 of 69 institutions have new micro-credentials in design. In the UNESCO IESALC survey, nearly half of 46 institutions offer micro-credentials that count toward a degree.`,
    },
  ],
  sources: [
    { title: "Microcredenciales en Iberoamérica: lineamientos estratégicos para su desarrollo en educación superior (segunda fase)", publisher: "Organization of Ibero-American States (OEI)", url: OEI_2026, date: "2026-05", note: "Survey of 69 institutions in 14 countries. In Spanish." },
    { title: "Panorama de las microcredenciales en educación superior de Iberoamérica", publisher: "Organization of Ibero-American States (OEI)", url: OEI_2024, date: "2024-10", note: "28 institutions in 9 countries and 120 micro-credentials. In Spanish." },
    { title: "Mapping micro-credentials in Latin America and the Caribbean: towards a common framework (Working papers, no. 11)", publisher: "UNESCO IESALC", url: IESALC, date: "2025" },
    { title: "Mapeo de microcredenciales en América Latina y el Caribe: hacia un marco común (Spanish edition)", publisher: "UNESCO IESALC", url: IESALC_ES, date: "2025", note: "Copy hosted by UNAM. Page numbers in this article refer to this edition." },
    { title: "Reglamento para la oferta, emisión y registro de microcredenciales en el sistema de educación superior (RPC-SE-14-No.038-2026)", publisher: "Higher Education Council of Ecuador (CES)", url: CES_EC, date: "2026-09-24", note: "Copy of the document published by Primicias. In Spanish." },
    { title: "Decree 2244 of 2023: Recognition of Prior Learning within the National Qualifications System", publisher: "Ministry of Labor of Colombia", url: D2244, date: "2023-12-22", note: "Paragraph 4 of article 2.2.6.11.2.7. In Spanish." },
    { title: "Decree 1330 of 2019", publisher: "Ministry of National Education of Colombia", url: D1330, date: "2019-07-25" },
    { title: "Participants debate the future of micro-credentials in Colombian higher education", publisher: "ASCUN", url: ASCUN, date: "2026-05-08", note: "In Spanish." },
    { title: "Agreement 6 of March 15, 2022: micro-credentials", publisher: "Universidad de Medellín", url: UDEM, date: "2022-03-15" },
    { title: "Microcredenciales homologables: cómo la Universidad Santo Tomás Seccional Tunja construyó SantotoUP", publisher: "POK", url: POK_SANTOTO, date: "2026-08-13", note: "Case documented by POK. In Spanish." },
  ],
  related: [
    "micro-credentials-what-they-are-how-to-design",
    "how-to-design-a-micro-credential",
    "micro-credentials-vs-certificates",
    "coursera-micro-credentials-impact-report-2026",
    "verifiable-digital-credentials-education",
    "open-badges-3-0-explained",
  ],
};
