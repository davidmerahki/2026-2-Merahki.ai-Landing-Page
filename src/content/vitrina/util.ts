import type { Lang, Pagina } from "../paginas/types";
import { RUTA } from "../ecosistema";

/** Rutas de las fotos, las capturas de los demos y los videos de la versión oscura. */
export const FOTO = (n: string) => ({ src: `/paginas/ecosistema/fotos/${n}.webp`, movil: `/paginas/ecosistema/fotos/${n}-960.webp` });
/**
 * Capturas que los demos volvieron a tomar con los design tokens (sexta vuelta, 14-dic-2026). Van con el sufijo -t para no
 * chocar con la caché de las anteriores. La que no esté en esta lista sigue con su captura anterior.
 */
const CON_TOKENS = new Set<string>([
  "dur-catalogo", "dur-celular-inicio", "dur-celular-pago", "dur-ficha", "dur-inscripcion", "dur-panel-ventas",
  "for-celular-lista", "for-celular-mensaje", "for-credencial-siguiente", "for-ficha-valeria", "for-informe-empresa", "for-lista-del-dia",
  "tiz-celular-datos", "tiz-celular-panel", "tiz-celular-recomendacion", "tiz-cupos", "tiz-limites-web", "tiz-panel", "tiz-queja-recorrido",
  "tiz-recomendacion",
]);
export const DEMO = (n: string) => `/paginas/ecosistema/demo/${n}${CON_TOKENS.has(n) ? "-t" : ""}.webp`;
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
