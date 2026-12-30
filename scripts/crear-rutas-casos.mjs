#!/usr/bin/env node
// Crea las rutas de los casos de clientes (6-dic-2026). Cada caso vive en src/content/casos/<slug>.ts y exporta
// `caso: CasoSpec` (ver src/content/casos/armar.ts). Este script:
//   1. escribe src/content/casos/index.ts con la lista de todos los casos (la usan el sitemap y la página de Casos);
//   2. crea o actualiza src/app/case-studies/<slug>/page.tsx y src/app/es/case-studies/<slug>/page.tsx (CasoPage);
//   3. escribe las tarjetas de la página de Casos (casos-es.ts y casos-en.ts) entre las marcas
//      «// <casos-generados>» y «// </casos-generados>», por grupo y del más reciente al más antiguo. Las páginas de
//      src/content/paginas no importan nada que no sea un tipo, para que scripts/revisar-copy.mjs las lea con Node.
// generate-routes.mjs solo ve rutas estáticas, por eso cada caso necesita su carpeta.
// Uso: node scripts/crear-rutas-casos.mjs   (después de agregar o quitar un archivo de caso)

import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(RAIZ, "src/content/casos");
const NO_SON_CASOS = new Set(["armar.ts", "index.ts", "catalogo.ts"]);

const archivos = readdirSync(DIR).filter((f) => f.endsWith(".ts") && !NO_SON_CASOS.has(f)).sort();
const casos = archivos.map((f) => {
  const base = f.replace(/\.ts$/, "");
  const src = readFileSync(path.join(DIR, f), "utf8");
  const slug = src.match(/slug:\s*"([^"]+)"/)?.[1];
  const cliente = src.match(/cliente:\s*"([^"]+)"/)?.[1];
  if (!slug || !cliente) throw new Error(`${f}: no encuentro slug o cliente`);
  if (slug !== base) throw new Error(`${f}: el archivo debe llamarse como el slug («${slug}.ts»)`);
  return { slug, cliente, ident: slug.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^[0-9]/, "_$&") };
});

// 1. Registro
const index = `// Generado por scripts/crear-rutas-casos.mjs. No editar a mano: agrega o quita archivos de caso y vuelve a correrlo.
import type { CasoSpec } from "./armar";
${casos.map((c) => `import { caso as ${c.ident} } from "./${c.slug}";`).join("\n")}

/** Todos los casos con página propia, del más reciente al más antiguo. */
export const CASOS: CasoSpec[] = ([${casos.map((c) => c.ident).join(", ")}] as CasoSpec[]).sort((a, b) => b.anio - a.anio || a.cliente.localeCompare(b.cliente, "es"));
`;
writeFileSync(path.join(DIR, "index.ts"), index);

// 2. Rutas
let nuevas = 0;
for (const c of casos) {
  for (const lang of ["es", "en"]) {
    const dir = path.join(RAIZ, "src/app", lang === "es" ? "es/case-studies" : "case-studies", c.slug);
    const file = path.join(dir, "page.tsx");
    const gemela = lang === "es" ? `/case-studies/${c.slug}` : `/es/case-studies/${c.slug}`;
    const contenido = `import CasoPage from "@/components/casos/CasoPage";
import { casoMetadata } from "@/components/casos/caso-seo";
import { caso } from "@/content/casos/${c.slug}";

// Caso ${c.cliente} (creada por scripts/crear-rutas-casos.mjs). Contenido en src/content/casos/${c.slug}.ts. Gemela: ${gemela}.
export const metadata = casoMetadata(caso, "${lang}");

export default function Page() {
  return <CasoPage caso={caso} lang="${lang}" />;
}
`;
    // Desde el 30-dic-2026 todos los casos usan CasoPage: una ruta con la plantilla anterior se vuelve a escribir.
    if (existsSync(file) && readFileSync(file, "utf8") === contenido) continue;
    mkdirSync(dir, { recursive: true });
    writeFileSync(file, contenido);
    nuevas++;
  }
}
// 3. Tarjetas de la página de Casos
const A = await import(pathToFileURL(path.join(DIR, "armar.ts")).href);
const specs = [];
for (const c of casos) specs.push((await import(pathToFileURL(path.join(DIR, `${c.slug}.ts`)).href)).caso);
specs.sort((a, b) => b.anio - a.anio || a.cliente.localeCompare(b.cliente, "es"));
const ENLACE = { es: "Ver el caso completo", en: "See the full case" };
for (const lang of ["es", "en"]) {
  const file = path.join(RAIZ, "src/content/paginas", `casos-${lang}.ts`);
  const src = readFileSync(file, "utf8");
  const ini = src.indexOf("// <casos-generados>");
  const fin = src.indexOf("// </casos-generados>");
  if (ini < 0 || fin < 0) { console.log(`casos-${lang}.ts: sin marcas <casos-generados>, no se tocan las tarjetas`); continue; }
  const grupos = {};
  const usados = { sector: new Set(), audiencia: new Set(), servicio: new Set() };
  for (const c of specs) {
    const servicios = [...new Set([c.servicioPrincipal, ...c[lang].servicios.items.map((s) => s.servicio)])];
    const audiencias = c.audiencias ?? [];
    usados.sector.add(c.grupo); audiencias.forEach((a) => usados.audiencia.add(a)); servicios.forEach((x) => usados.servicio.add(x));
    (grupos[c.grupo] ??= []).push({ cliente: c.tarjeta?.[lang] ?? c.cliente, contexto: c.contexto[lang], texto: c[lang].resumen, href: lang === "es" ? `/es/case-studies/${c.slug}` : `/case-studies/${c.slug}`, enlace: ENLACE[lang], filtro: { sector: c.grupo, audiencias, servicios } });
  }
  // Opciones de los filtros: solo las que tienen por lo menos un caso, en el orden de armar.ts.
  const opciones = {
    sector: Object.keys(A.SECTORES).filter((k) => usados.sector.has(k)).map((k) => ({ clave: k, nombre: A.SECTORES[k][lang] })),
    audiencia: Object.keys(A.AUDIENCIAS).filter((k) => usados.audiencia.has(k)).map((k) => ({ clave: k, nombre: A.AUDIENCIAS[k][lang] })),
    servicio: Object.keys(A.SERVICIOS).filter((k) => usados.servicio.has(k)).map((k) => ({ clave: k, nombre: A.SERVICIOS[k][lang].nombre })),
  };
  const bloque = `// <casos-generados> Lo escribe scripts/crear-rutas-casos.mjs desde src/content/casos: no editar a mano.
const TARJETAS: Record<string, Tarjeta[]> = ${JSON.stringify(grupos, null, 2)};
const FILTROS: OpcionesFiltro = ${JSON.stringify(opciones, null, 2)};
const CASOS_CON_PAGINA = ${specs.length};
`;
  writeFileSync(file, src.slice(0, ini) + bloque + src.slice(fin));
}
console.log(`${casos.length} casos en el registro · ${nuevas} rutas escritas`);
