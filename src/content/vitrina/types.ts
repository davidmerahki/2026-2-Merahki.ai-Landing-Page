// Cuarta vuelta del ecosistema (David, 14-dic-2026): la página del ecosistema y las de merahki Tiziano, Durero y Forlí
// en modo oscuro, con video de portada, escenas que se mueven con el scroll y la comparación de los productos (cuatro desde el 16-dic-2026).
// Los textos aprobados (títulos, funciones, implementación, preguntas y cierre) siguen en src/content/paginas/*.ts.
// Aquí solo va lo que agrega la versión oscura y el orden de las secciones. Lo pinta src/components/vitrina/Vitrina.tsx.
// Reglas: README del ecosistema, sección «Cuarta vuelta». Fotos de personas ficticias: nunca clientes ni testimonios.

import type { Producto } from "../ecosistema";
import type { Bloque, Html, Imagen } from "../paginas/types";

/** Íconos propios de la versión oscura (src/components/vitrina/iconos.tsx). */
export type Icono =
  | "reloj" | "chat" | "catalogo" | "persona" | "idioma" | "fuente" | "pago" | "cuenta" | "alerta" | "mensaje"
  | "credencial" | "calendario" | "grupo" | "grafica" | "capas" | "escudo" | "ruta" | "conexion" | "lista" | "tienda" | "subir";

/** Foto ilustrativa: movil = versión de 960 px. enfoque = object-position. */
export interface Foto extends Imagen { movil?: string; enfoque?: string }

/** Pantalla de un demo. celular = captura de 390 px de ancho (va en un marco de celular). */
export interface Pantalla extends Imagen { celular?: boolean }

/** Tarjeta del mosaico. Las cifras son solo las del alcance (README): tres meses, 3.000 conversaciones, 150 programas, 1.500 estudiantes. */
export type Tesela =
  | { t: "cifra"; valor: string; texto: string; icono: Icono }
  | { t: "foto"; img: Foto; titulo: string; texto?: string; grande?: boolean }
  | { t: "texto"; icono: Icono; titulo: string; texto: string };

export interface Opcion {
  /** Lo que dice la institución: «No llenamos los cupos». */
  etiqueta: string;
  producto: Producto;
  titulo: string;
  texto: Html;
  pantalla: Imagen;
  cambios: { antes: string; despues: string }[];
}

export interface Etapa {
  paso: string;
  piezas: { nombre: string; href: string }[];
  titulo: string;
  texto: Html;
  medio: Pantalla & Pick<Foto, "movil" | "enfoque"> & { foto?: boolean };
}

/** Paso del demo guiado. El número lo pone la plantilla. textoMovil reemplaza a texto en pantallas de menos de 768 px. */
export interface PasoDemo { titulo: string; texto: string; textoMovil?: string }

export type Seccion =
  /** Un bloque del archivo de contenido de la página, pintado en oscuro. n = cuál, si hay varios del mismo tipo. */
  | { t: "bloque"; tipo: Bloque["t"]; n?: number; id?: string; iconos?: Icono[] }
  /** La pantalla del demo entra en un portátil que se abre con el scroll. Kicker, título, texto y puntos salen del bloque «fila». */
  | { t: "revelar"; id?: string; n?: number; pantalla: Imagen; celular?: Imagen; pie?: string }
  | { t: "mosaico"; id?: string; kicker?: string; titulo: string; texto?: Html; pie?: string; items: Tesela[] }
  /** «¿Qué necesita tu institución?»: al escoger una opción cambian las tarjetas y aparece el producto que responde. */
  | { t: "selector"; id?: string; kicker: string; titulo: string; texto?: Html; pie?: string; opciones: Opcion[] }
  /** El recorrido de Valeria fijo en pantalla: las etapas bajan y la pantalla o la foto cambia. */
  | { t: "historia"; id?: string; kicker: string; titulo: string; texto?: Html; pie: string; etapas: Etapa[] }
  | { t: "galeria"; id?: string; kicker: string; titulo: string; texto?: Html; pie?: string; items: { img: Pantalla; titulo: string; texto: string; enlace?: { texto: string; href: string } }[] }
  /**
   * Demo sencillo en la página: la captura hace de póster en un portátil (o en un celular, en pantallas chicas) y el demo
   * en ?modo=web se carga en un iframe solo cuando la persona hace clic. Si el demo no está en línea (DEMO_URL en null),
   * la sección no se pinta y «El demo» de la subnavegación lleva a #demo.
   * pasos = lo que la persona va a hacer en el demo, en una lista numerada encima del marco.
   */
  | { t: "probar"; id: string; kicker: string; titulo: string; texto?: Html; pie?: string; pasos?: PasoDemo[]; pantalla: Imagen; celular: Imagen }
  /** Los productos lado a lado (cuatro desde el 16-dic-2026). actual = el de la página. */
  | { t: "comparacion"; id?: string; kicker: string; titulo: string; texto?: Html; actual?: Producto };

/**
 * Portada con reproductor (merahki Mantegna, 24-dic-2026): el video del producto va en un marco 16:9 junto al título.
 * Corre en silencio y en bucle (portada.video, sin pista de audio) y, cuando la persona hace clic, empieza de nuevo con
 * sonido y controles (completo). Nada se descarga antes de que la página termine de cargar.
 */
/** completo y boton: versión con sonido y su botón. Sin ellos, el video corre en bucle y sin sonido (merahki Vasari). */
export interface Reproductor { completo?: string; poster: string; boton?: string; descripcion: string }

/** url = dirección de la plataforma en el navegador. Con null no se pinta la sección «probar». */
export interface Plataforma { url: string | null; probar: string; abrir: string; marco: string }

export interface Vitrina {
  /** Nombre en la subnavegación fija: «merahki Tiziano», «Ecosistema merahki.ai». */
  nombre: string;
  producto?: Producto;
  /** corrimiento: cuánto se corre el video a la derecha en computador (≥ 1024 px) para que el título no tape a la persona. */
  /** pantalla: captura del producto a la derecha del título, solo en computador (≥ 1180 px). Con celular: true va en un marco de celular. */
  portada: { video: string; foto: string; fotoMovil: string; alt: string; enfoque?: string; corrimiento?: string; reproductor?: Reproductor; pantalla?: Pantalla };
  subnav: { href: string; texto: string }[];
  /** Plataforma propia de la página, cuando el producto no está en src/content/ecosistema.ts (merahki Mantegna). */
  plataforma?: Plataforma;
  /** Un solo llamado a la acción: el cierre va sin formulario. La píldora de la subnavegación lleva a agendar en todas las páginas. */
  soloReunion?: boolean;
  /** Frases de las entradas (portada y secciones) que van en blanco sobre el gris, como pide la escala de los tokens. Solo marca: el texto no cambia. */
  resaltar?: string[];
  orden: Seccion[];
}
