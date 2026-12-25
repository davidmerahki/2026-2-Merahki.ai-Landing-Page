import type { Lang, Pagina } from "../paginas/types";
import { RUTA } from "../ecosistema";

/** Rutas de las fotos, las capturas de los demos y los videos de la versión oscura. */
export const FOTO = (n: string) => ({ src: `/paginas/ecosistema/fotos/${n}.webp`, movil: `/paginas/ecosistema/fotos/${n}-960.webp` });
/**
 * Versión de cada captura de los demos. public/ se guarda en caché, así que cada vez que un demo vuelve a tomar una captura
 * se copia con otro sufijo y se anota aquí. Las de Tiziano y Durero van con -v11 y las de Vasari con -v10: son las de
 * los demos rediseñados del 25-dic-2026.
 * La que no esté en la lista sigue con su captura original, sin sufijo.
 */
const VERSION: Record<string, string> = {};
const version = (sufijo: string, nombres: string[]) => nombres.forEach((n) => (VERSION[n] = sufijo));
// Demos rediseñados del 25-dic-2026.
version("-v11", ["dur-burbuja-cel", "dur-burbuja-pc", "dur-catalogo-cerca", "dur-celular-pago-cerca", "dur-ficha", "dur-ficha-cerca", "dur-ficha-recorte", "dur-inscripcion", "dur-inscripcion-cerca", "dur-panel-ventas", "dur-panel-ventas-cerca", "dur-perfil-cerca", "dur-portada", "tiz-burbuja-cel", "tiz-burbuja-pc", "tiz-celular-datos", "tiz-celular-recomendacion", "tiz-contacto-admisiones", "tiz-cupos", "tiz-limites-web", "tiz-panel", "tiz-recomendacion", "tiz-recomendacion-recorte", "tiz-sin-respuesta"]);
version("-v10", ["vas-documentos", "vas-competencias", "vas-curso-armado", "vas-guiado-paso-4", "vas-burbuja-pc", "vas-burbuja-cel", "vas-producto-poster"]);
export const DEMO = (n: string) => `/paginas/ecosistema/demo/${n}${VERSION[n] ?? ""}.webp`;
/** Los videos van con sufijo de versión: public/videos se sirve como inmutable un año (renombrar al cambiarlos). */
export const VIDEO = (n: string) => `/videos/ecosistema/${n}-hero-2612.mp4`;

/** Filas «antes → después» tomadas de la tabla de una página de producto, para no repetir el texto. */
export function cambios(p: Pagina, filas: number[]) {
  const t = p.bloques.find((b) => b.t === "tabla");
  if (!t || t.t !== "tabla") return [];
  return filas.map((i) => ({ antes: t.filas[i][0], despues: t.filas[i][1] }));
}

/** Piezas de un paso del recorrido de seis pasos (src/content/ecosistema.ts). */
export const piezas = (lang: Lang, paso: number) => RUTA[lang][paso - 1].piezas;
