import type { Lang, Pagina } from "../paginas/types";
import { RUTA } from "../ecosistema";

/** Rutas de las fotos, las capturas de los demos y los videos de la versión oscura. */
export const FOTO = (n: string) => ({ src: `/paginas/ecosistema/fotos/${n}.webp`, movil: `/paginas/ecosistema/fotos/${n}-960.webp` });
export const DEMO = (n: string) => `/paginas/ecosistema/demo/${n}.webp`;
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
