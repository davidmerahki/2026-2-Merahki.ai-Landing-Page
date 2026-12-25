// Arquitectura del menú (24-nov-2026). Reemplaza el menú de 5 desplegables en lista
// (Funciones, Soluciones, Recursos, Empresa, Industrias), que en pantallas de 768 px
// cortaba opciones y obligaba a desplazarse dentro del menú.
// Pautas: grupos con título y paneles anchos de varias columnas (Nielsen Norman Group, mega menús),
// todo visible sin desplazamiento interno, descripciones de una línea y menos opciones arriba.
// «Productos» (14-dic-2026): el ecosistema, merahki Tiziano, merahki Durero, merahki Forlí y el LMS, que estaba en «Qué hacemos».
// Orden de David (25-dic-2026): Tiziano, Durero, LMS, Forlí, Vasari y Mantegna.
// merahki Mantegna (24-dic-2026) va después de Vasari: es el producto para empresas, fuera del recorrido del estudiante.
// merahki Vasari (16-dic-2026) va después de Forlí: desde el 17-dic-2026 el orden es el del recorrido de los demos (Tiziano, Durero, Forlí y Vasari).
import {
  Award, BadgeCheck, BookOpen, Briefcase, Building2, CalendarDays, Compass, FileText, Glasses, GraduationCap, Handshake, Layers, LayoutGrid, Mail, MessagesSquare, MonitorPlay, Presentation, ShoppingBag, Sparkles, Stethoscope, Trophy, UserCheck, UserRound, Users, Workflow,
  type LucideIcon,
} from "lucide-react";

export type Lang = "es" | "en";
export interface NavLink { label: string; desc?: string; href: string; icon: LucideIcon; external?: boolean }
export interface NavColumn { title: string; links: NavLink[]; compact?: boolean }
export interface NavFeatured { kicker: string; title: string; text: string; href: string; cta: string }
export interface NavMenu { id: string; label: string; width: number; columns: NavColumn[]; featured?: NavFeatured; footer?: { text: string; href: string; cta: string } }

const MEETING = "https://meetings.hubspot.com/david5040?uuid=26d4db2a-ff58-48ff-be04-a74d169db651";
export const meetingHref = MEETING;

export const NAV: Record<Lang, NavMenu[]> = {
  es: [
    {
      id: "soluciones", label: "Soluciones", width: 860,
      columns: [
        { title: "Para universidades", links: [
          { label: "Lifelong Learning", desc: "Educación continua que forma a empresas", href: "/es/lifelong-learning", icon: GraduationCap },
          { label: "Microcredenciales", desc: "Rutas apilables con la marca de tu universidad", href: "/es/growth-for-universities", icon: Award },
          { label: "Educación médica", desc: "Formación clínica con evaluación y trazabilidad", href: "/es/medical-education", icon: Stethoscope },
        ] },
        { title: "Para empresas", links: [
          { label: "Formación del equipo", desc: "Upskilling, reskilling y onboarding por cargo", href: "/es/training-certification", icon: Briefcase },
          { label: "Customer Education", desc: "Academias que forman a tus clientes", href: "/es/customer-education", icon: Users },
          { label: "Partner Education", desc: "Formación y certificación de tu canal", href: "/es/partner-academies", icon: Handshake },
          { label: "Credenciales con POK", desc: "Credenciales verificables y datos de habilidades", href: "/es/certification", icon: BadgeCheck },
        ] },
      ],
      featured: { kicker: "Cómo trabajamos", title: "El merahki model en 7 fases", text: "De la planeación al informe de resultados, con el entregable de cada fase.", href: "/es/merahki-model", cta: "Ver las 7 fases" },
    },
    {
      id: "productos", label: "Productos", width: 760,
      columns: [
        { title: "Para instituciones educativas", links: [
          { label: "Ecosistema de productos", desc: "El recorrido del estudiante y la creación del curso", href: "/es/ecosistema", icon: Workflow },
          { label: "merahki Tiziano", desc: "Agente de IA que atiende y vende a cada interesado", href: "/es/merahki-tiziano", icon: MessagesSquare },
          { label: "merahki Durero", desc: "E-commerce para vender tu oferta académica", href: "/es/merahki-durero", icon: ShoppingBag },
          { label: "LMS merahki.ai", desc: "La plataforma donde aprenden tus participantes", href: "/es/lms", icon: Layers },
          { label: "merahki Forlí", desc: "Tablero de la oferta académica", href: "/es/merahki-forli", icon: UserCheck },
          { label: "merahki Vasari", desc: "Cursos virtuales a partir de tus documentos", href: "/es/merahki-vasari", icon: FileText },
          { label: "merahki Mantegna", desc: "Entrenamiento en realidad virtual con IA", href: "/es/merahki-mantegna", icon: Glasses },
        ] },
      ],
      featured: { kicker: "Los demos", title: "Los cuatro demos se recorren en una reunión de 30 minutos", text: "Muestran con datos de ejemplo el camino de una estudiante, de la pregunta a la credencial, y cómo se crea un curso.", href: MEETING, cta: "Agendar reunión" },
    },
    {
      id: "que-hacemos", label: "Qué hacemos", width: 1020,
      columns: [
        { title: "Cómo trabajamos", links: [
          { label: "merahki model", desc: "Siete fases y los cuatro niveles de Kirkpatrick", href: "/es/merahki-model", icon: Compass },
          { label: "merahki learn", desc: "Diseño y producción con IA y revisión humana", href: "/es/merahki-learn", icon: Sparkles },
        ] },
        { title: "Servicios", links: [
          { label: "Virtualización de cursos", desc: "Del curso presencial a un programa que se mide", href: "/es/virtualizacion-de-cursos", icon: MonitorPlay },
          { label: "Catálogo de experiencias", desc: "Copiloto de IA, simuladores, 360° y más", href: "/es/tipos-de-contenido-interactivo", icon: LayoutGrid },
        ] },
      ],
      featured: { kicker: "Pruébalo", title: "Experiencias de aprendizaje con demo", text: "Copiloto estudiantil, simuladores, realidad aumentada y diagnóstico de entrada.", href: "/es/tipos-de-contenido-interactivo", cta: "Abrir el catálogo" },
    },
    {
      id: "recursos", label: "Recursos", width: 860,
      columns: [
        { title: "Aprende", links: [
          { label: "Blog", desc: "Guías sobre microcredenciales y diseño", href: "/es/blog", icon: BookOpen },
          { label: "Reportes y guías", desc: "Investigación sobre Education-Led Growth", href: "/es/reports", icon: FileText },
          { label: "Webinars", desc: "Sesiones con expertos, en inglés", href: "/webinars", icon: Presentation },
          { label: "Eventos", desc: "Dónde encontrarnos", href: "/events", icon: CalendarDays },
        ] },
        { title: "Casos", links: [
          { label: "Casos de estudio", desc: "Resultados con universidades y empresas", href: "/es/case-studies", icon: Trophy },
          { label: "Sanofi", desc: "Educación médica: 96 médicos certificados", href: "/es/case-studies/sanofi-educacion-medica", icon: Stethoscope },
        ] },
      ],
      featured: { kicker: "Guías destacadas", title: "Microcredenciales: qué son y cómo se diseñan", text: "La guía completa para universidades y empresas, con ejemplo paso a paso.", href: "/es/blog/microcredenciales-que-son-como-disenarlas", cta: "Leer la guía" },
    },
    {
      id: "empresa", label: "Empresa", width: 640,
      columns: [
        { title: "merahki.ai", links: [
          { label: "Quiénes somos", desc: "La mesa global de servicios de POK", href: "/es/quienes-somos", icon: UserRound },
          { label: "Clientes", desc: "38 organizaciones en 8 países", href: "/es/case-studies", icon: Building2 },
          { label: "Trabaja con nosotros", desc: "Vacantes del equipo", href: "/careers", icon: Briefcase },
          { label: "Contacto", desc: "Solicita una cotización a la medida", href: "/es#cotizacion", icon: Mail },
        ] },
      ],
      featured: { kicker: "Conversemos", title: "Agenda 30 minutos con nuestro equipo", text: "Cuéntanos qué programa quieres diseñar, virtualizar o certificar.", href: MEETING, cta: "Agendar reunión" },
    },
  ],
  en: [
    {
      id: "soluciones", label: "Solutions", width: 860,
      columns: [
        { title: "For universities", links: [
          { label: "Lifelong Learning", desc: "Continuing education that trains companies", href: "/lifelong-learning", icon: GraduationCap },
          { label: "Micro-credentials", desc: "Stackable paths under your university brand", href: "/growth-for-universities", icon: Award },
          { label: "Medical education", desc: "Clinical training with assessment and traceability", href: "/medical-education", icon: Stethoscope },
        ] },
        { title: "For companies", links: [
          { label: "Team training", desc: "Upskilling, reskilling and onboarding by role", href: "/training-certification", icon: Briefcase },
          { label: "Customer Education", desc: "Academies that train your customers", href: "/customer-education", icon: Users },
          { label: "Partner Education", desc: "Training and certification for your channel", href: "/partner-academies", icon: Handshake },
          { label: "Credentials with POK", desc: "Verifiable credentials and skills data", href: "/certification", icon: BadgeCheck },
        ] },
      ],
      featured: { kicker: "How we work", title: "The merahki model in 7 phases", text: "From planning to the results report, with the deliverable of each phase.", href: "/merahki-model", cta: "See the 7 phases" },
    },
    {
      id: "productos", label: "Products", width: 760,
      columns: [
        { title: "For educational institutions", links: [
          { label: "Product ecosystem", desc: "The student's path and course creation", href: "/ecosystem", icon: Workflow },
          { label: "merahki Tiziano", desc: "AI agent that answers and sells to everyone interested", href: "/merahki-tiziano", icon: MessagesSquare },
          { label: "merahki Durero", desc: "Online store to sell your academic offering", href: "/merahki-durero", icon: ShoppingBag },
          { label: "merahki.ai LMS", desc: "The platform where your participants learn", href: "/lms", icon: Layers },
          { label: "merahki Forlí", desc: "Academic portfolio dashboard", href: "/merahki-forli", icon: UserCheck },
          { label: "merahki Vasari", desc: "Online courses built from your documents", href: "/merahki-vasari", icon: FileText },
          { label: "merahki Mantegna", desc: "Virtual reality training with AI", href: "/merahki-mantegna", icon: Glasses },
        ] },
      ],
      featured: { kicker: "The demos", title: "You can see the four demos in a 30-minute meeting", text: "With sample data, they show one student's path, from the question to the credential, and how a course is created.", href: MEETING, cta: "Book a meeting" },
    },
    {
      id: "que-hacemos", label: "What we do", width: 1020,
      columns: [
        { title: "How we work", links: [
          { label: "merahki model", desc: "Seven phases and the four Kirkpatrick levels", href: "/merahki-model", icon: Compass },
          { label: "merahki learn", desc: "Design and production with AI and human review", href: "/merahki-learn", icon: Sparkles },
        ] },
        { title: "Services", links: [
          { label: "Course virtualization", desc: "From face-to-face course to measurable program", href: "/course-virtualization", icon: MonitorPlay },
          { label: "Experiences catalog", desc: "AI copilot, simulations, 360° and more", href: "/interactive-content-types", icon: LayoutGrid },
        ] },
      ],
      featured: { kicker: "Try it", title: "Learning experiences with live demos", text: "Student copilot, simulations, augmented reality and entry diagnostics.", href: "/interactive-content-types", cta: "Open the catalog" },
    },
    {
      id: "recursos", label: "Resources", width: 860,
      columns: [
        { title: "Learn", links: [
          { label: "Blog", desc: "Guides on micro-credentials and design", href: "/blog", icon: BookOpen },
          { label: "Reports & guides", desc: "Education-Led Growth research", href: "/reports", icon: FileText },
          { label: "Webinars", desc: "Live and on-demand expert sessions", href: "/webinars", icon: Presentation },
          { label: "Events", desc: "Where to meet us", href: "/events", icon: CalendarDays },
        ] },
        { title: "Cases", links: [
          { label: "Case studies", desc: "Results with universities and companies", href: "/case-studies", icon: Trophy },
          { label: "Sanofi", desc: "Medical education: 96 physicians certified", href: "/case-studies/sanofi-educacion-medica", icon: Stethoscope },
        ] },
      ],
      featured: { kicker: "Featured guide", title: "Micro-credentials: what they are and how to design them", text: "The complete guide for universities and companies, with a step-by-step example.", href: "/blog/micro-credentials-what-they-are-how-to-design", cta: "Read the guide" },
    },
    {
      id: "empresa", label: "Company", width: 640,
      columns: [
        { title: "merahki.ai", links: [
          { label: "About us", desc: "POK's global services desk", href: "/about", icon: UserRound },
          { label: "Clients", desc: "38 organizations in 8 countries", href: "/case-studies", icon: Building2 },
          { label: "Careers", desc: "Open roles on the team", href: "/careers", icon: Briefcase },
          { label: "Contact", desc: "Request a custom quote", href: "/#cotizacion", icon: Mail },
        ] },
      ],
      featured: { kicker: "Let's talk", title: "Book 30 minutes with our team", text: "Tell us which program you want to design, build online or certify.", href: MEETING, cta: "Book a meeting" },
    },
  ],
};
