// Páginas de producto y de solución de merahki.ai (6-dic-2026). Cada página es un archivo de contenido
// por idioma que lee ProductPage. Los textos admiten HTML simple (<strong>, <a>, <em>).
// Reglas de copy: ~/.claude/work/mapa-sitio/spec.md (regla 19, sin precios, sin competidores, cifras con fuente).

import type { FichaProducto, Producto } from "../ecosistema";

export type Lang = "es" | "en";
export type Html = string;

export interface Medio {
  tipo: "imagen" | "video";
  /** Ruta pública del archivo (imagen o MP4). */
  src: string;
  /** Póster del video (obligatorio en video). */
  poster?: string;
  alt: string;
  /** Pie bajo el medio, por ejemplo «Datos de ejemplo». */
  pie?: string;
}

/** Imagen con su texto alternativo. */
export interface Imagen { src: string; alt: string }

/** Fondo fotográfico del hero, a sangre, con un degradado que deja el texto en AA. srcMovil = recorte vertical. */
export interface Fondo { src: string; srcMovil?: string; alt: string; posicion?: string }

/** Tarjeta animada sobre el hero: un informe de ejemplo con barras que se llenan y números que cuentan. */
export interface Informe { kicker: string; titulo: string; filas: { etiqueta: string; valor: number; texto: string }[]; pie: string }

export type Bloque =
  /** StoryBrand · el problema: lo que el comprador ya vive en su operación (externo, interno y de fondo). Va justo después del hero.
   *  remate = dos oraciones destacadas debajo de las tarjetas: lo que eso le hace al responsable y por qué no debería ser así. */
  | { t: "problema"; id?: string; kicker?: string; titulo: string; texto?: Html; remate?: Html; items: { titulo: string; texto: Html; dato?: string; fuente?: string; href?: string }[] }
  /** Para quién es: tarjetas con una línea que define cada audiencia. */
  | { t: "audiencias"; id?: string; kicker?: string; titulo: string; texto?: Html; items: { titulo: string; texto: Html }[] }
  /** Funciones o capacidades en tarjetas. */
  | { t: "funciones"; id?: string; kicker?: string; titulo: string; texto?: Html; columnas?: 2 | 3 | 4; items: { titulo: string; texto: Html; etiqueta?: string; puntos?: Html[] }[] }
  /** Fila de texto con un medio al lado (imagen o loop del merahki model). */
  | { t: "fila"; id?: string; kicker?: string; titulo: string; texto: Html; puntos?: Html[]; medio?: Medio; invertir?: boolean; demo?: Producto }
  /** Pasos o fases numeradas. */
  | { t: "pasos"; id?: string; kicker?: string; titulo: string; texto?: Html; items: { numero?: string; titulo: string; texto: Html; nivel?: string }[] }
  /** Cifras destacadas. Cada una con su fuente. */
  | { t: "cifras"; id?: string; kicker?: string; titulo?: string; items: { valor: string; etiqueta: string; fuente: string; href?: string }[] }
  /** Tabla comparativa o de detalle. */
  | { t: "tabla"; id?: string; kicker?: string; titulo: string; texto?: Html; cabecera: string[]; filas: Html[][]; nota?: Html }
  /** Casos públicos (solo los que ya están en el home). */
  | { t: "casos"; id?: string; kicker?: string; titulo: string; texto?: Html; items: { cliente: string; contexto: string; texto: Html; href?: string; enlace?: string; filtro?: FiltroTarjeta }[] }
  /** Filtros de la página de Casos (30-dic-2026): sector, audiencia y servicio. Las tarjetas siguen todas en el HTML. */
  | { t: "filtro"; id?: string; opciones: OpcionesFiltro }
  /** Recuadro de texto destacado. */
  | { t: "nota"; id?: string; titulo?: string; html: Html }
  /** Capacidades con foto: tarjetas con imagen arriba, número, título y una línea. */
  | { t: "capacidades"; id?: string; kicker?: string; titulo: string; texto?: Html; items: { titulo: string; texto: Html; imagen: Imagen }[] }
  /** Recorrido con video: en escritorio un marco fijo cambia de video mientras bajan las fases; en celular cada fase lleva el suyo. */
  | { t: "recorrido"; id?: string; kicker?: string; titulo: string; texto?: Html; pie?: string; items: { fase: string; titulo: string; texto: Html; video: { src: string; poster: string; alt: string } }[] }
  /** Ecosistema: los servicios de merahki.ai antes de la credencial fluyen hacia la suite de POK. */
  | { t: "ecosistema"; id?: string; kicker?: string; titulo: string; texto?: Html; servicios: { etiqueta: string; items: { titulo: string; texto: string }[] }; suite: { etiqueta: string; items: { nombre: string; texto: string; imagen?: Imagen }[] } }
  /** Recorrido del estudiante en seis pasos (14-dic-2026). Los pasos y sus piezas viven en src/content/ecosistema.ts.
   *  activos = pasos que resuelve el producto de la página. Sin activos sale el recorrido completo con todos los textos. */
  | { t: "ruta"; id?: string; kicker?: string; titulo: string; texto?: Html; activos?: number[] }
  /** Tarjetas de los productos del ecosistema, con captura y enlace. Los textos viven en src/content/ecosistema.ts.
   *  Salen en el orden de la lista. Un producto que no está en ecosistema.ts (merahki Mantegna y el LMS) va con su ficha escrita en la página. */
  | { t: "productos"; id?: string; kicker?: string; titulo: string; texto?: Html; productos: (Producto | FichaProducto)[] }
  /** Muro de logos en movimiento (solo organizaciones con logo verificado en logos.ts). */
  | { t: "muro"; id?: string; kicker?: string; titulo: string; texto?: Html; claves: string[] }
  /** Banda de enlace: título grande, texto corto y un botón (puede ir a otro sitio). */
  | { t: "enlace"; id?: string; kicker?: string; titulo: string; texto?: Html; boton: { texto: string; href: string }; logos?: string[] }
  /** Vista interactiva del LMS (src/components/producto/DemoLms.tsx). Sus textos viven en src/content/lms-demo.ts. */
  | { t: "lms"; id?: string; kicker?: string; titulo: string; texto?: Html; pie?: string }
  /** Cursos de muestra que se abren en el demo del LMS. pie = de dónde salen las personas, las voces y los casos.
   *  Un curso sin href sale sin enlace: en inglés el demo todavía no abre un curso por su dirección. */
  | { t: "cursos"; id?: string; kicker?: string; titulo: string; texto?: Html; pie?: string; boton: { texto: string; href: string }; items: { area: string; titulo: string; texto: string; duracion: string; imagen: Imagen; href?: string }[] }
  /** Preguntas frecuentes (también van al JSON-LD). Las respuestas en texto plano. */
  | { t: "preguntas"; id?: string; kicker?: string; titulo: string; items: { q: string; a: string }[] };

export interface Pagina {
  clave: string;
  lang: Lang;
  /** Ruta de esta página, por ejemplo /es/lms. */
  path: string;
  /** Ruta de la versión en el otro idioma. */
  altPath: string;
  seo: { title: string; description: string };
  /** Datos estructurados schema.org/Service para las páginas de producto del ecosistema. Sin precios, clientes ni calificaciones. */
  servicio?: { nombre: string; tipo: string; audiencia: string; /** true = la página no cuelga del ecosistema de productos: las migas van de Inicio a la página. */ fueraDelEcosistema?: boolean };
  /** Concepto que la página define (schema.org/DefinedTerm). La definición es la misma frase que se lee en la página. */
  termino?: { nombre: string; definicion: string };
  /** transicion = llamado de transición de StoryBrand (menos compromiso que agendar: ver demos, ver un caso).
   *  demo = en lugar de transicion, el botón «Ver el demo» del producto, con la dirección de src/content/ecosistema.ts. */
  hero: { kicker: string; titulo: string; subtitulo: Html; puntos?: Html[]; medio?: Medio; transicion?: { texto: string; href: string }; fondo?: Fondo; informe?: Informe; demo?: Producto };
  bloques: Bloque[];
  cierre: { kicker: string; titulo: string; texto: string; confianza?: { title: string; desc: string }[] };
}

/** Con qué filtros aparece una tarjeta de caso. Una tarjeta sin página solo tiene sector. */
export interface FiltroTarjeta { sector: string; audiencias?: string[]; servicios?: string[] }
export type OpcionesFiltro = Record<"sector" | "audiencia" | "servicio", { clave: string; nombre: string }[]>;
