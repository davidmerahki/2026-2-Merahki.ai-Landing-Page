import type { Lang, Pagina } from "../paginas/types";
import { RUTA } from "../ecosistema";

/** Rutas de las fotos, las capturas de los demos y los videos de la versión oscura. */
export const FOTO = (n: string) => ({ src: `/paginas/ecosistema/fotos/${n}.webp`, movil: `/paginas/ecosistema/fotos/${n}-960.webp` });
/**
 * Versión de cada captura de los demos. public/ se guarda en caché, así que cada vez que un demo vuelve a tomar una captura
 * se copia con otro sufijo y se anota aquí. Casi todas van con -v8: la séptima vuelta, con la universidad ficticia llamada
 * FutureNow University (15-dic-2026). for-informes-registro va con -v9 porque Forlí la rehízo después de publicada la -v8.
 * Antes hubo -t (sexta vuelta, 14-dic) y -v7, que ya no se usan.
 * La que no esté en la lista sigue con su captura original, sin sufijo.
 */
const VERSION: Record<string, string> = {};
const version = (sufijo: string, nombres: string[]) => nombres.forEach((n) => (VERSION[n] = sufijo));
version("-v8", [
  "dur-catalogo", "dur-celular-inicio", "dur-celular-pago", "dur-comparacion", "dur-ficha", "dur-inscripcion", "dur-panel-ventas",
  "dur-perfil", "dur-portada",
  "for-celular-lista", "for-celular-mensaje", "for-credencial-siguiente", "for-ficha-valeria", "for-informe-empresa",
  "for-informes-ciudades", "for-informes-llegan", "for-lista-del-dia",
  "tiz-celular-datos", "tiz-celular-panel", "tiz-celular-recomendacion", "tiz-cupos", "tiz-limites-web", "tiz-panel", "tiz-queja-recorrido",
  "tiz-recomendacion",
]);
version("-v9", ["for-informes-registro"]);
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
