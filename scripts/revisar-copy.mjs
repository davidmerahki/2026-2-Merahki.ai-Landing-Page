#!/usr/bin/env node
// Revisa el copy de las páginas internas de merahki.ai contra el marco de copy (6-dic-2026):
// StoryBrand para la estructura de la página y lenguaje claro para cada frase.
// Marco completo: «🚀 merahki.ai/Sitio merahki.ai - Marco de copy para páginas internas (2026-12-06).md» en el vault.
//
// Uso:  node --no-warnings scripts/revisar-copy.mjs                 (todas las páginas)
//       node --no-warnings scripts/revisar-copy.mjs lms-es lms-en   (solo esas)
//       node --no-warnings scripts/revisar-copy.mjs --estricto      (sale con código 1 si algo falla)
// Lee los archivos src/content/paginas/*.ts directamente (Node 22.18+ quita los tipos solo).

import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(RAIZ, "src/content/paginas");
// Regla de logos (David, 6-dic-2026): si una sección nombra una organización, lleva su logo. El registro está en logos.ts.
const L = await import(pathToFileURL(path.join(RAIZ, "src/components/producto/logos.ts")).href);

// Presupuestos. Medidos en palabras; el porqué de cada número está en el marco.
const P = {
  h1: 20,          // ≤ 6 líneas a 28 px en un celular de 375 px, para que el botón quede en la primera pantalla
  subtitulo: 40,   // qué es, cómo lo logra y una diferencia
  h2: 17,          // ≤ 4 líneas en celular; la conclusión de la sección dicha en llano
  kicker: 6,
  tituloTarjeta: 8,
  textoTarjeta: 35,
  punto: 12,       // chips, viñetas y puntos dentro de tarjetas
  parrafo: 55,     // ≈ 9 líneas en celular
  frase: 25,       // GOV.UK: «parte las frases de más de 25 palabras»
  fraseMedia: 18,  // promedio de la página
  respuesta: 55,   // cada respuesta de las preguntas frecuentes
  primeraFraseRespuesta: 20, // la primera frase responde la pregunta
  pagina: 1300,    // palabras visibles de la página, sin contar el cierre
  legibilidadMin: 55, // INFLESZ (ES, Szigriszt-Pazos) o Flesch (EN). Es guía, no meta (ISO 24495-1): sale como aviso
};

// Palabras y giros que suenan a IA o rompen reglas de David. Cada uno con su razón.
const PROHIBIDO = [
  [/—|–/, "raya: sin rayas (regla de estilo)"],
  [/;/, "punto y coma: sin punto y coma (regla de estilo)"],
  [/\b(vos|tenés|podés|querés|sabés|contame|decime|mirá|fijate)\b/i, "voseo: tuteo colombiano (regla 11)"],
  [/\bno (es|son) [^.,]{1,50}, (es|son)\b/i, "antítesis «no es X, es Y» (tic de IA)"],
  [/\bno solo\b[^.]{1,80}\bsino\b/i, "«no solo… sino» (tic de IA)"],
  [/\b(de punta a punta|end-to-end|sin fricción|seamless|frictionless)\b/i, "metáfora o frase de relleno"],
  [/\b(potencia|potenciar|impulsa|impulsar|revoluciona|desbloquea|aprovecha al máximo|lleva al siguiente nivel|unleash|empower|supercharge|game[- ]changer)\b/i, "verbo de campaña: decir qué pasa"],
  [/\b(innovador|innovadora|disruptiv\w*|de vanguardia|holístic\w*|robust[oa]s?|integral(es)?|cutting-edge|state-of-the-art|world-class|best-in-class)\b/i, "adjetivo inflado: poner el dato o la cosa"],
  [/\b(en el mundo actual|hoy en día|en la era digital|cabe destacar|es importante señalar|sin lugar a dudas|en definitiva|in today's|it's worth noting)\b/i, "muletilla de IA"],
  [/\b(el mejor|la mejor|líder del mercado|único en|the best|market leader|the only)\b/i, "superlativo sin fuente (objetividad, NN/g)"],
  [/\b(LearnWorlds|Griky|Lernia|Accredible|Credly)\b/i, "herramienta de terceros: nunca como herramienta de merahki.ai"],
  [/\b(UNIMINUTO|Huila|UNICEF|Unicafam)\b/i, "cliente confidencial"],
  [/Country Manager (Colombia|de Colombia|for Colombia)/i, "cargo: «Country Manager», sin país"],
  [/\bMerahki\b/, "«merahki.ai» va en minúscula"],
  [/(\$\s?\d|\bCOP\s?\d|\bUSD\s?\d|\d\s?(millones|USD|COP)\b)/i, "cifra de precio: sin precios en el sitio"],
];

// «Convierte» y «Turn» salieron el 24-dic-2026: «Convierte tus documentos en un curso» describe lo que pasa, no es un gancho.
const IMPERATIVO_GANCHO = /^(Atrae|Deja|Escala|Lleva|Descubre|Transforma|Impulsa|Potencia|Aumenta|Multiplica|Acelera|Attract|Stop|Scale|Discover|Transform|Boost|Unlock|Accelerate)\b/;

// ---------- utilidades de texto ----------
const limpiar = (h = "") => String(h).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const palabras = (t) => (limpiar(t).match(/[\p{L}\p{N}][\p{L}\p{N}.,'’%+-]*/gu) || []).length;
// Frases: corta en . ? ! seguidos de espacio y mayúscula o ¿/¡, sin cortar «merahki.ai», «1.100» ni «p. ej.».
function frases(t) {
  const s = limpiar(t).replace(/merahki\.ai/gi, "merahkiai").replace(/(\d)\.(\d)/g, "$1$2");
  // «merahki.ai», «merahki learn» y «merahki Tiziano» van en minúscula y pueden abrir una frase: también se corta antes de «merahki».
  return s.split(/(?<=[.?!])\s+(?=[¿¡A-ZÁÉÍÓÚÑ0-9«"]|merahki)/u).map((x) => x.trim()).filter((x) => palabras(x) > 0);
}
// Sílabas en español: núcleos vocálicos (vocal fuerte o débil acentuada = núcleo propio; débiles átonas se juntan).
function silabasES(w) {
  const v = w.toLowerCase().replace(/[^a-záéíóúüñ]/g, "");
  const grupos = v.match(/[aeiouáéíóúü]+/g) || [];
  let n = 0;
  for (const g of grupos) n += Math.max(1, (g.match(/[aeoáéíóú]/g) || []).length);
  return Math.max(1, n);
}
function silabasEN(w) {
  let v = w.toLowerCase().replace(/[^a-z]/g, "");
  if (!v) return 1;
  if (v.length <= 3) return 1;
  v = v.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "");
  const m = v.match(/[aeiouy]{1,2}/g);
  return Math.max(1, m ? m.length : 1);
}
// Szigriszt-Pazos (ES), leído con la escala INFLESZ (Barrio-Cantalejo et al., 2008): 206,835 − 62,3·(sílabas/palabra) − (palabras/frase).
// Bandas INFLESZ: < 40 muy difícil · 40-55 algo difícil · 55-65 normal · 65-80 bastante fácil · > 80 muy fácil.
// Flesch (EN): 206,835 − 1,015·(palabras/frase) − 84,6·(sílabas/palabra).
function legibilidad(textos, lang) {
  const todo = textos.map(limpiar).filter(Boolean);
  const fs = todo.flatMap(frases);
  const ws = fs.flatMap((f) => f.match(/[\p{L}]+/gu) || []);
  if (!ws.length) return null;
  const sil = ws.reduce((a, w) => a + (lang === "es" ? silabasES(w) : silabasEN(w)), 0);
  if (lang === "es") {
    return +(206.835 - 62.3 * (sil / ws.length) - ws.length / fs.length).toFixed(1);
  }
  return +(206.835 - 1.015 * (ws.length / fs.length) - 84.6 * (sil / ws.length)).toFixed(1);
}

// Textos que ve el visitante dentro de un bloque (sin claves internas, rutas ni textos alternativos).
const OCULTAS = new Set(["t", "id", "src", "srcMovil", "poster", "href", "tipo", "columnas", "invertir", "alt", "claves", "posicion", "valor", "demo", "productos", "activos"]);
function visibles(o) {
  if (typeof o === "string") return [o];
  if (Array.isArray(o)) return o.flatMap(visibles);
  if (o && typeof o === "object") return Object.entries(o).filter(([k]) => !OCULTAS.has(k)).flatMap(([, v]) => visibles(v));
  return [];
}

// ---------- revisión de una página ----------
function revisar(p) {
  const fallas = [];
  const avisos = [];
  const cuerpo = []; // textos corridos para frases y legibilidad
  const tope = (etq, t, max) => { const n = palabras(t); if (n > max) fallas.push(`${etq}: ${n} palabras (máx. ${max}) · «${limpiar(t).slice(0, 90)}…»`); return n; };
  const reglas = (etq, t) => { for (const [re, por] of PROHIBIDO) { const m = limpiar(t).match(re); if (m) fallas.push(`${etq}: «${m[0]}» → ${por}`); } };
  const texto = (etq, t, max) => { if (!t) return; tope(etq, t, max); reglas(etq, t); cuerpo.push(t); };

  // Hero (StoryBrand: cabecera que pasa la prueba de los cinco segundos)
  const h = p.hero;
  tope("H1", h.titulo, P.h1); reglas("H1", h.titulo);
  // Desde el 24-dic-2026 (David) el título puede ser el resultado del cliente y la definición baja al subtítulo.
  const DEFINE = /\s(es|son|is|are)\s/i;
  if (!DEFINE.test(h.titulo) && !DEFINE.test(frases(h.subtitulo).slice(0, 2).join(" "))) avisos.push("Ni el H1 ni el comienzo del subtítulo dicen qué es («[Nombre] es [qué es]…», regla 19)");
  if (IMPERATIVO_GANCHO.test(h.titulo)) fallas.push("H1 empieza con imperativo de gancho (regla 19)");
  tope("Kicker del hero", h.kicker, P.kicker);
  texto("Subtítulo", h.subtitulo, P.subtitulo);
  (h.puntos || []).forEach((x, i) => { tope(`Chip ${i + 1}`, x, P.punto); reglas(`Chip ${i + 1}`, x); });
  if (!h.transicion && !h.demo) avisos.push("Hero sin llamado de transición (StoryBrand: uno directo y uno de transición)");

  // Bloques
  const tipos = p.bloques.map((b) => b.t);
  p.bloques.forEach((b, i) => {
    const n = `Bloque ${i + 1} (${b.t})`;
    if (b.kicker) tope(`${n} · kicker`, b.kicker, P.kicker);
    if (b.titulo) { tope(`${n} · H2`, b.titulo, P.h2); reglas(`${n} · H2`, b.titulo); }
    if (b.texto) texto(`${n} · texto`, b.texto, P.parrafo);
    if (b.remate) texto(`${n} · remate`, b.remate, P.parrafo);
    if (b.html) texto(`${n} · texto`, b.html, P.parrafo);
    if (b.puntos) b.puntos.forEach((x, j) => texto(`${n} · punto ${j + 1}`, x, P.punto * 2));
    if (b.items) b.items.forEach((it, j) => {
      const e = `${n} · ítem ${j + 1}`;
      if (it.titulo) { tope(`${e} · título`, it.titulo, b.t === "recorrido" ? P.h2 : P.tituloTarjeta); reglas(`${e} · título`, it.titulo); }
      if (it.texto) texto(`${e} · texto`, it.texto, P.textoTarjeta);
      if (it.puntos) it.puntos.forEach((x, k) => texto(`${e} · punto ${k + 1}`, x, P.punto));
      if (it.etiqueta) tope(`${e} · etiqueta`, it.etiqueta, it.valor ? 14 : P.kicker);
      if (it.q) {
        reglas(`${e} · pregunta`, it.q);
        texto(`${e} · respuesta`, it.a, P.respuesta);
        const f1 = frases(it.a)[0] || "";
        if (palabras(f1) > P.primeraFraseRespuesta) fallas.push(`${e} · la primera frase de la respuesta tiene ${palabras(f1)} palabras (máx. ${P.primeraFraseRespuesta}): debe responder de una vez`);
      }
      if (it.etiqueta && it.valor) reglas(`${e} · cifra`, it.etiqueta);
      if (it.valor && !it.fuente) fallas.push(`${e} · cifra sin fuente`);
      if (it.dato && !it.fuente) fallas.push(`${e} · dato sin fuente`);
    });
    if (b.filas) b.filas.forEach((f, j) => f.forEach((c, k) => texto(`${n} · fila ${j + 1} col ${k + 1}`, c, P.textoTarjeta)));
    // Ecosistema (6-dic): servicios y suite traen sus propias tarjetas.
    [b.servicios, b.suite].filter(Boolean).forEach((g, gi) => {
      tope(`${n} · etiqueta ${gi + 1}`, g.etiqueta, P.kicker + 2);
      g.items.forEach((it, j) => {
        const e = `${n} · ${gi ? "suite" : "servicio"} ${j + 1}`;
        const t = it.titulo ?? it.nombre;
        tope(`${e} · título`, t, P.tituloTarjeta); reglas(`${e} · título`, t);
        texto(`${e} · texto`, it.texto, P.textoTarjeta);
      });
    });
    // Fichas de producto escritas en la página (25-dic-2026).
    (b.productos || []).filter((x) => typeof x === "object").forEach((f, j) => {
      const e = `${n} · ficha de producto ${j + 1}`;
      tope(`${e} · promesa`, f.promesa, P.h2); reglas(`${e} · promesa`, f.promesa);
      tope(`${e} · qué es`, f.que, P.punto); reglas(`${e} · qué es`, f.que);
      texto(`${e} · texto`, f.texto, P.textoTarjeta);
    });
    if (b.boton) { tope(`${n} · botón`, b.boton.texto, P.punto); reglas(`${n} · botón`, b.boton.texto); }
  });

  // Cierre
  tope("Cierre · título", p.cierre.titulo, P.h2); reglas("Cierre · título", p.cierre.titulo);
  texto("Cierre · texto", p.cierre.texto, P.parrafo);

  // Frases
  const todasFrases = cuerpo.flatMap(frases);
  const largas = todasFrases.filter((f) => palabras(f) > P.frase);
  largas.forEach((f) => fallas.push(`Frase de ${palabras(f)} palabras (máx. ${P.frase}) · «${f.slice(0, 100)}…»`));
  const media = todasFrases.length ? todasFrases.reduce((a, f) => a + palabras(f), 0) / todasFrases.length : 0;
  if (media > P.fraseMedia) fallas.push(`Frase media de ${media.toFixed(1)} palabras (máx. ${P.fraseMedia})`);

  // Estructura StoryBrand: hero → problema → (valor, guía, plan, detalle) → objeciones → llamado
  // Casos abre con las cifras de merahki.ai y el problema va enseguida.
  const primero = p.clave === "casos" && tipos[0] === "cifras" ? tipos[1] : tipos[0];
  if (primero !== "problema") fallas.push("StoryBrand: el primer bloque después del hero debe ser el problema (tipo «problema»)");
  if (!tipos.includes("pasos") && !tipos.includes("recorrido")) fallas.push("StoryBrand: falta el plan (bloque «pasos» de 3 o 4 pasos, o el recorrido de las fases)");
  else { const plan = p.bloques.find((b) => b.t === "pasos" || b.t === "recorrido"); if (plan.items.length > 7) avisos.push(`El plan tiene ${plan.items.length} pasos: StoryBrand pide 3 o 4 (las fases del modelo son la excepción)`); }
  if (!tipos.some((t) => t === "cifras" || t === "casos")) fallas.push("StoryBrand: falta la guía con autoridad (cifras con fuente o casos)");
  if (!tipos.includes("tabla")) avisos.push("StoryBrand: no hay antes → después (éxito frente a lo que pasa hoy)");
  if (tipos[tipos.length - 1] !== "preguntas") avisos.push("Las preguntas frecuentes deberían ir justo antes del llamado final");
  if (p.bloques.length > 11) avisos.push(`${p.bloques.length} bloques: en celular la página se vuelve muy larga (ideal ≤ 10)`);

  const total = palabras([h.kicker, h.titulo, h.subtitulo, ...(h.puntos || []), h.transicion?.texto || ""].join(" ")) + p.bloques.reduce((a, b) => a + palabras([...visibles(b), ...visibles((b.productos || []).filter((x) => typeof x === "object"))].join(" ")), 0);
  if (total > P.pagina) fallas.push(`Página de ~${total} palabras (máx. ${P.pagina}): recortar`);
  const leg = legibilidad(cuerpo, p.lang);
  if (leg !== null && leg < P.legibilidadMin) avisos.push(`Legibilidad ${leg} (${p.lang === "es" ? "INFLESZ" : "Flesch"}; guía: ${P.legibilidadMin} o más)`);

  return { clave: `${p.clave}-${p.lang}`, h1: palabras(h.titulo), media: +media.toFixed(1), legibilidad: leg, palabras: total, bloques: p.bloques.length, fallas, avisos };
}

// ---------- casos de cliente: playbook de casos (30-dic-2026) ----------
// Solo para los casos que ya usan la página nueva (tienen `publicado`). Cada regla que no se cumple es una falla.
const ORDEN_NIVEL = ["alcance", "reaccion", "aprendizaje", "comportamiento", "negocio"];
const FIJAS = {
  es: [/^¿Con quién hizo /, /^¿Qué (es|son) /, /^¿A quién formó /, /^¿Qué servicios de merahki\.ai usó /, /^¿Qué resultados tuv(o|ieron) /],
  en: [/^Who did .+ with\?$/, /^What (is|are) /, /^Who did .+ train /, /^Which merahki\.ai services did .+ use\?$/, /^What results did /],
};
// Un caso que presenta el programa (`enfoque: "programa"`, 31-dic-2026) cambia la pregunta de resultados por la del diseño.
const FIJAS_PROGRAMA = {
  es: [...FIJAS.es.slice(0, 4), /^¿Cómo está diseñado /],
  en: [...FIJAS.en.slice(0, 4), /^How is .+ designed\?$/],
};
const cifras = (o) => new Set((JSON.stringify(o).match(/\d[\d.,]*\d|\d/g) || []).map((n) => n.replace(/[.,]/g, "")));
function revisarCaso(c, lang) {
  const x = c[lang];
  const f = [];
  const dePrograma = c.enfoque === "programa";
  const fijas = (dePrograma ? FIJAS_PROGRAMA : FIJAS)[lang];
  if (dePrograma && !(x.programa?.objetivos.length >= 4 && x.programa.ruta.items.length >= 3 && x.programa.diseno.length >= 3)) f.push("Caso: presenta el programa y le faltan objetivos (4 o más), ruta (3 o más) o diseño instruccional (3 o más)");
  if (!/\d/.test(x.titulo)) f.push("Caso: el título no lleva ninguna cifra");
  if (!x.quienEs || !c.fuenteQuienEs) f.push("Caso: falta la frase «quién es» o la dirección del sitio oficial de donde sale");
  if ((!x.audiencia && !c.sinPreguntaAudiencia) || !c.audiencias?.length) f.push("Caso: falta a quién formó (texto de la ficha o audiencias del filtro)");
  if (!x.medicion && !dePrograma) f.push("Caso: falta la línea de medición");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(c.publicado) || (c.actualizado && c.actualizado < c.publicado)) f.push("Caso: fechas de publicación y actualización mal escritas");
  if (!c.principal?.[lang]?.valor) f.push("Caso: falta la cifra principal de la imagen para compartir");
  else if (!x.titulo.includes(c.principal[lang].valor.replace(/^\+|\+$/g, ""))) f.push(`Caso: la cifra principal (${c.principal[lang].valor}) no es la del título`);
  if (!existsSync(path.join(RAIZ, "public/og/casos", `${c.slug}-${lang}.png`))) f.push("Caso: falta la imagen para compartir (node scripts/crear-og-casos.mjs)");
  if (!c.catalogo?.length) f.push("Caso: falta el catálogo de productos y servicios del final");
  const niveles = x.resultados.items.map((r) => ORDEN_NIVEL.indexOf(r.nivel));
  x.resultados.items.forEach((r, i) => {
    if (niveles[i] < 0) f.push(`Caso: el resultado «${r.valor}» no tiene nivel`);
    if (!/\d/.test(r.valor) || !r.fuente) f.push(`Caso: el resultado «${r.valor}» no tiene número o fuente`);
    if (!dePrograma && i > 0 && niveles[i] > niveles[i - 1]) f.push(`Caso: los resultados no van del nivel más alto al más bajo («${r.valor}»)`);
  });
  fijas.forEach((re, i) => { if (!(i === 2 && c.sinPreguntaAudiencia) && !x.preguntas.some((p) => re.test(p.q))) f.push(`Caso: falta la pregunta fija ${i + 1} (${re.source})`); });
  const propias = x.preguntas.filter((p) => !fijas.some((re) => re.test(p.q))).length;
  if (propias < 1 || propias > 2) f.push(`Caso: lleva ${propias} preguntas propias; van una o dos`);
  for (const p of x.preguntas) {
    const n = palabras(p.a);
    if (n < 25 || n > 45) f.push(`Caso: la respuesta a «${p.q}» tiene ${n} palabras; van de 25 a 45`);
    if (palabras(frases(p.a)[0]) > 20) f.push(`Caso: la primera frase de la respuesta a «${p.q}» pasa de 20 palabras`);
    const nombre = (lang === "en" && c.nombreEn) || c.cliente;
    if (!p.a.includes(nombre) || !/merahki\.ai/.test(p.a)) f.push(`Caso: la respuesta a «${p.q}» no nombra a ${nombre} y a merahki.ai`);
  }
  if (x.frase && (palabras(x.frase.texto) > 30 || !x.frase.cargo)) f.push("Caso: la frase del cliente pasa de 30 palabras o no tiene cargo");
  if (x.imagen && !existsSync(path.join(RAIZ, "public", x.imagen.src))) f.push("Caso: la imagen no está en public/");
  const [a, b] = [cifras(c.es), cifras(c.en)];
  const solo = [...a].filter((n) => !b.has(n)).concat([...b].filter((n) => !a.has(n)));
  if (lang === "es" && solo.length) f.push(`Caso: español e inglés no tienen las mismas cifras (${solo.join(", ")})`);
  return f;
}

// ---------- ejecución ----------
const args = process.argv.slice(2);
const estricto = args.includes("--estricto");
const pedidas = args.filter((a) => !a.startsWith("--"));
const archivos = readdirSync(DIR).filter((f) => f.endsWith(".ts") && f !== "types.ts").filter((f) => !pedidas.length || pedidas.includes(f.replace(/\.ts$/, "")));
// Casos de clientes (6-dic-2026): src/content/casos/<slug>.ts se arma con armarCaso en los dos idiomas.
// Se piden como «caso-<slug>-es» o «caso-<slug>-en», o todos con «casos».
const DIR_CASOS = path.join(RAIZ, "src/content/casos");
const { armarCaso } = await import(pathToFileURL(path.join(DIR_CASOS, "armar.ts")).href);
const paginas = [];
for (const f of archivos) paginas.push({ f, pagina: (await import(pathToFileURL(path.join(DIR, f)).href)).pagina });
for (const f of readdirSync(DIR_CASOS).filter((x) => x.endsWith(".ts") && x !== "armar.ts" && x !== "index.ts" && x !== "catalogo.ts")) {
  const { caso } = await import(pathToFileURL(path.join(DIR_CASOS, f)).href);
  for (const lang of ["es", "en"]) {
    const nombre = `caso-${caso.slug}-${lang}`;
    if (!pedidas.length || pedidas.includes(nombre) || pedidas.includes("casos")) paginas.push({ f: `${nombre}.ts`, pagina: armarCaso(caso, lang), caso });
  }
}
let totalFallas = 0;
const resumen = [];
for (const { f, pagina, caso } of paginas) {
  const r = revisar(pagina);
  if (caso?.publicado) r.fallas.push(...revisarCaso(caso, pagina.lang));
  const sinLogo = new Set([...L.logosHero(pagina).sinLogo, ...pagina.bloques.flatMap((b) => L.repartir(b).sinLogo)]);
  if (sinLogo.size) r.avisos.push(`Nombra organizaciones sin logo todavía: ${[...sinLogo].map((c) => L.org(c).nombre).join(", ")} (falta el archivo en logos.ts)`);
  totalFallas += r.fallas.length;
  resumen.push({ página: f.replace(/\.ts$/, ""), H1: r.h1, "frase media": r.media, legibilidad: r.legibilidad, palabras: r.palabras, bloques: r.bloques, fallas: r.fallas.length, avisos: r.avisos.length });
  if (pedidas.length || r.fallas.length || r.avisos.length) {
    console.log(`\n■ ${f}  (${r.fallas.length} fallas, ${r.avisos.length} avisos)`);
    r.fallas.forEach((x) => console.log(`  ✗ ${x}`));
    r.avisos.forEach((x) => console.log(`  · ${x}`));
  }
}
console.log("\nResumen");
console.table(resumen);
if (estricto && totalFallas) process.exit(1);
