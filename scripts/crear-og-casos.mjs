#!/usr/bin/env node
// Imagen para compartir de cada caso (30-dic-2026): 1200 × 630 con el logo del cliente y la cifra principal del caso.
// Escribe public/og/casos/<slug>-<es|en>.png para cada caso que tenga `principal` (src/content/casos/<slug>.ts).
// Las imágenes se guardan en el repo: el build no las genera. Se corre a mano cuando cambia la cifra o el título de
// un caso, y necesita Playwright con Chromium en la máquina (no es dependencia del sitio).
// Uso: node scripts/crear-og-casos.mjs [slug …]

import { readdirSync, readFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(RAIZ, "src/content/casos");
const SALIDA = path.join(RAIZ, "public/og/casos");
const NO_SON_CASOS = new Set(["armar.ts", "index.ts", "catalogo.ts"]);
const pedidos = process.argv.slice(2);

let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)("playwright"));
} catch {
  console.error("Falta Playwright: instálalo fuera del repo (npm i -g playwright && npx playwright install chromium).");
  process.exit(1);
}
const L = await import(pathToFileURL(path.join(RAIZ, "src/components/producto/logos.ts")).href);
const { SECTORES } = await import(pathToFileURL(path.join(DIR, "armar.ts")).href);

const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const MIME = { ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".jpg": "image/jpeg" };
function logo(cliente) {
  const clave = L.detectar(cliente)[0];
  const o = clave && L.org(clave);
  if (!o?.src) return "";
  const file = path.join(RAIZ, "public", o.src);
  return `<img class="logo" alt="" src="data:${MIME[path.extname(file)]};base64,${readFileSync(file).toString("base64")}">`;
}

const html = (c, lang) => `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;padding:64px 72px;display:flex;flex-direction:column;font-family:Inter,"Helvetica Neue",Helvetica,Arial,sans-serif;color:#F5F2FA;background:radial-gradient(circle at 85% 12%,#2E1678 0%,transparent 55%),#0A0010}
.arriba{display:flex;align-items:center;justify-content:space-between}
.logo{height:64px;max-width:420px;object-fit:contain;object-position:left;filter:brightness(0) invert(1)}
.k{font-size:24px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#C084FC}
.v{margin-top:auto;font-size:168px;line-height:1;font-weight:800;letter-spacing:-.04em;color:#F472B6}
.e{margin-top:12px;font-size:46px;line-height:1.15;font-weight:700;letter-spacing:-.02em;max-width:900px}
.pie{margin-top:36px;display:flex;align-items:center;gap:18px;font-size:28px;color:#BDB6C9}
.pie::before{content:"";width:44px;height:4px;border-radius:2px;background:linear-gradient(90deg,#A855F7,#F472B6)}
.m{color:#fff;font-weight:700}.m i{font-style:normal;color:#C084FC}
</style><body>
<div class="arriba">${logo(c.cliente) || `<span class="e">${esc(c.cliente)}</span>`}<span class="k">${lang === "es" ? "Caso" : "Case"} · ${esc(SECTORES[c.grupo][lang])}</span></div>
<p class="v">${esc(c.principal[lang].valor)}</p>
<p class="e">${esc(c.principal[lang].etiqueta)}</p>
<p class="pie"><span>${esc(c.cliente)} ${lang === "es" ? "con" : "with"} <span class="m">merahki<i>.ai</i></span></span></p>
</body></html>`;

mkdirSync(SALIDA, { recursive: true });
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
let hechas = 0;
for (const f of readdirSync(DIR).filter((x) => x.endsWith(".ts") && !NO_SON_CASOS.has(x)).sort()) {
  const { caso } = await import(pathToFileURL(path.join(DIR, f)).href);
  if (!caso.principal || (pedidos.length && !pedidos.includes(caso.slug))) continue;
  for (const lang of ["es", "en"]) {
    await pagina.setContent(html(caso, lang), { waitUntil: "load" });
    await pagina.screenshot({ path: path.join(SALIDA, `${caso.slug}-${lang}.png`) });
    hechas++;
  }
}
await navegador.close();
console.log(`${hechas} imágenes en public/og/casos`);
