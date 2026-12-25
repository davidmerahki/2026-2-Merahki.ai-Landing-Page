import type { Bloque, Pagina } from "@/content/paginas/types";

// Logos de las organizaciones que nombran las páginas internas (6-dic-2026).
// Regla de David: «siempre que en cualquier sección de la web menciones una organización, coloca su logo».
// ProductPage busca estos nombres en el texto de cada bloque y pone el logo junto a la primera mención del bloque:
// en la tarjeta, la fila, el paso o la cifra que la nombra, y si solo está en el título, debajo del título.
// Los archivos son siluetas blancas; el CSS las vuelve oscuras en las bandas claras.
// src: null = la página la nombra pero todavía no tenemos su logo (el revisor de copy lo avisa).
// r = ancho / alto del archivo, para que todos los logos pesen lo mismo a la vista.

export interface Org {
  clave: string;
  nombre: string;
  src: string | null;
  r: number;
  patron: RegExp;
}

const H = (f: string) => `/home-universidades/img/logos/${f}.webp`;
const N = (f: string) => `/logos/${f}`;

export const ORGS: Org[] = [
  { clave: "pok", nombre: "POK", src: null, r: 2.92, patron: /\bPOK\b|\{pok\}/ },
  { clave: "uniandes", nombre: "Universidad de los Andes", src: H("universidad-de-los-andes"), r: 300 / 117, patron: /\bUniandes\b|Universidad de los Andes/ },
  { clave: "sanofi", nombre: "Sanofi", src: H("sanofi"), r: 300 / 80, patron: /\bSanofi\b/ },
  { clave: "abbott", nombre: "Abbott", src: H("abbott"), r: 300 / 77, patron: /\bAbbott\b/ },
  { clave: "novo-nordisk", nombre: "Novo Nordisk", src: N("novo-nordisk.webp"), r: 219 / 64, patron: /Novo Nordisk/ },
  { clave: "novartis", nombre: "Novartis", src: H("novartis"), r: 300 / 52, patron: /\bNovartis\b/ },
  { clave: "astrazeneca", nombre: "AstraZeneca", src: H("astrazeneca"), r: 300 / 75, patron: /AstraZeneca/ },
  { clave: "merck", nombre: "Merck", src: N("merck.webp"), r: 300 / 47, patron: /\bMerck\b/ },
  { clave: "undp", nombre: "UNDP", src: N("undp.webp"), r: 41 / 96, patron: /\bUNDP\b|\bPNUD\b/ },
  { clave: "bid", nombre: "BID", src: H("bid"), r: 300 / 113, patron: /\bBID\b|\bIDB\b|Banco Interamericano de Desarrollo|Inter-American Development Bank/ },
  { clave: "pmi", nombre: "PMI", src: H("pmi"), r: 300 / 92, patron: /\bPMI\b/ },
  { clave: "sed-bogota", nombre: "Secretaría de Educación de Bogotá", src: N("sed-bogota.webp"), r: 719 / 196, patron: /Secretaría de Educación de Bogotá|Secretaría de Educación del Distrito|Bogotá(?:'s)? (?:Secretariat|Department) of Education|Bogotá Education Secretariat/ },
  { clave: "operacion-sonrisa", nombre: "Operación Sonrisa", src: N("operacion-sonrisa.webp"), r: 300 / 61, patron: /Operación Sonrisa|Operation Smile/ },
  { clave: "agencia-atenea", nombre: "Agencia Atenea", src: N("agencia-atenea.webp"), r: 84 / 68, patron: /\bAtenea\b/ },
  { clave: "clinica-shaio", nombre: "Clínica Shaio", src: N("clinica-shaio.webp"), r: 75 / 104, patron: /\bShaio\b/ },
  { clave: "colombia-productiva", nombre: "Colombia Productiva", src: N("colombia-productiva.webp"), r: 300 / 92, patron: /Colombia Productiva/ },
  { clave: "abacos", nombre: "Ábacos", src: N("abacos.webp"), r: 284 / 64, patron: /Ábacos|\bAbacos\b/ },
  { clave: "cafam", nombre: "Cafam", src: H("cafam"), r: 300 / 127, patron: /\bCafam\b/ },
  { clave: "colsubsidio", nombre: "Colsubsidio", src: N("colsubsidio.webp"), r: 335 / 64, patron: /\bColsubsidio\b/ },
  { clave: "fundacion-santa-fe", nombre: "Fundación Santa Fe de Bogotá", src: H("fundacion-santa-fe-bogota"), r: 300 / 103, patron: /Fundación Santa Fe/ },
  { clave: "positiva", nombre: "Positiva", src: H("positiva"), r: 300 / 75, patron: /\bPositiva\b/ },
  { clave: "innpulsa", nombre: "iNNpulsa", src: H("innpulsa"), r: 300 / 110, patron: /iNNpulsa|Innpulsa/ },
  { clave: "moodle", nombre: "Moodle", src: N("moodle.svg"), r: 1230.87 / 315.18, patron: /\bMoodle\b/ },
  { clave: "brightspace", nombre: "Brightspace", src: N("brightspace.svg"), r: 269.565 / 113.69, patron: /Brightspace|\bD2L\b/ },
  // Clientes de los casos nuevos (6-dic-2026): siluetas blancas de 64 px de alto. Fuente de cada una en
  // ~/.claude/work/casos-sitio/logos/logos.json. Care-ED, Jorge Rausch y David Castellanos Golf no tienen logo oficial publicado.
  { clave: "drc", nombre: "DRC", src: N("drc.webp"), r: 124 / 64, patron: /\bDRC\b|Consejo Danés para Refugiados|Danish Refugee Council/ },
  { clave: "fundacion-aflora", nombre: "Aflora", src: N("fundacion-aflora.webp"), r: 192 / 64, patron: /\bAflora\b/ },
  { clave: "fundacion-bolivar-davivienda", nombre: "Fundación Bolívar Davivienda", src: N("fundacion-bolivar-davivienda.webp"), r: 126 / 64, patron: /Fundaci[óo]n Bol[íi]var Davivienda|Bol[íi]var Davivienda Foundation/ },
  { clave: "parque-arauco", nombre: "Parque Arauco", src: N("parque-arauco.webp"), r: 313 / 64, patron: /Parque Arauco/ },
  { clave: "query", nombre: "Query", src: N("query.webp"), r: 201 / 64, patron: /(?<!Power )\bQuery\b(?! Language)/ },
  { clave: "rama-judicial", nombre: "Rama Judicial", src: N("rama-judicial.webp"), r: 224 / 64, patron: /Rama Judicial|Consejo Superior de la Judicatura|Escuela Judicial|Judicial Branch/ },
  { clave: "secretaria-cultura-recreacion-deporte", nombre: "Secretaría de Cultura, Recreación y Deporte", src: N("secretaria-cultura-recreacion-deporte.webp"), r: 395 / 64, patron: /Secretar[íi]a (?:Distrital )?de Cultura(?:, Recreaci[óo]n y Deporte| de Bogot[áa])|\bSCRD\b|(?:Secretariat|Department) of Culture, Recreation and Sports?/ },
  { clave: "uk-pact", nombre: "UK PACT", src: N("uk-pact.webp"), r: 348 / 64, patron: /UK ?PACT/ },
  { clave: "vasquez-kennedy", nombre: "Vásquez Kennedy", src: N("vasquez-kennedy.webp"), r: 155 / 64, patron: /V[áa]squez Kennedy/ },
  { clave: "idartes", nombre: "Idartes", src: N("idartes.webp"), r: 131 / 64, patron: /\bIDARTES\b|\bIdartes\b|Instituto Distrital de las Artes/ },
  { clave: "kavak", nombre: "KAVAK", src: N("kavak.webp"), r: 243 / 64, patron: /\bKAVAK\b|\bKavak\b/ },
  { clave: "instiglio", nombre: "Instiglio", src: N("instiglio.webp"), r: 267 / 64, patron: /\bInstiglio\b/ },
  { clave: "tao-quimica", nombre: "TAO Química", src: N("tao-quimica.webp"), r: 170 / 64, patron: /TAO Qu[íi]mica/ },
  { clave: "p4g", nombre: "P4G", src: N("p4g.webp"), r: 134 / 64, patron: /\bP4G\b|Partnering for Green Growth/ },
  { clave: "hypnos", nombre: "Hypnos", src: N("hypnos.webp"), r: 246 / 64, patron: /\bHypnos\b/ },
  { clave: "ccjci", nombre: "Cámara Colombo Japonesa", src: N("ccjci.webp"), r: 279 / 64, patron: /C[áa]mara Colombo[- ]Japonesa|\bCCJCI\b|Colombian[- ]Japanese Chamber|Colombo[- ]Japanese Chamber/ },
  { clave: "care-ed", nombre: "Care-ED", src: null, r: 3, patron: /Care-ED/ },
  { clave: "jorge-rausch", nombre: "Jorge Rausch", src: null, r: 3, patron: /Jorge Rausch/ },
  { clave: "david-castellanos-golf", nombre: "David Castellanos Golf", src: null, r: 3, patron: /David Castellanos Golf|\bCastegolf\b/ },
  // Nombradas en las páginas, sin logo todavía (falta descargar el oficial).
  { clave: "forrester", nombre: "Forrester", src: null, r: 4, patron: /Forrester/ },
  { clave: "intellum", nombre: "Intellum", src: null, r: 4, patron: /Intellum/ },
  { clave: "gsk", nombre: "GSK", src: null, r: 2, patron: /\bGSK\b/ },
  { clave: "linkedin", nombre: "LinkedIn", src: null, r: 4, patron: /LinkedIn/ },
  { clave: "google-meet", nombre: "Google Meet", src: null, r: 4, patron: /Google Meet|\bMeet\b/ },
  { clave: "zoom", nombre: "Zoom", src: null, r: 4, patron: /\bZoom\b/ },
  { clave: "teams", nombre: "Microsoft Teams", src: null, r: 4, patron: /\bTeams\b/ },
  { clave: "webex", nombre: "Webex", src: null, r: 4, patron: /Webex/ },
  { clave: "blackboard", nombre: "Blackboard", src: null, r: 4, patron: /Blackboard/ },
  // Estas cuatro van solo con el nombre (14-dic-2026): HubSpot, Meta e Instructure (Canvas) exigen permiso para mostrar su logo,
  // y WhatsApp pide aceptar sus términos y no deja cambiarle los colores.
  { clave: "whatsapp", nombre: "WhatsApp", src: null, r: 4, patron: /\bWhatsApp\b/ },
  { clave: "meta", nombre: "Meta", src: null, r: 4, patron: /API oficial de Meta|Meta's official API/ },
  { clave: "hubspot", nombre: "HubSpot", src: null, r: 4, patron: /\bHubSpot\b/ },
  { clave: "canvas", nombre: "Canvas", src: null, r: 4, patron: /Brightspace, Canvas/ },
  { clave: "esco", nombre: "ESCO", src: null, r: 3, patron: /\bESCO\b/ },
  { clave: "onet", nombre: "O*NET", src: null, r: 3, patron: /O\*NET/ },
  { clave: "unesco", nombre: "UNESCO", src: null, r: 3, patron: /UNESCO/ },
  { clave: "accme", nombre: "ACCME", src: null, r: 3, patron: /\bACCME\b/ },
  { clave: "kirkpatrick-partners", nombre: "Kirkpatrick Partners", src: null, r: 3, patron: /Kirkpatrick Partners/ },
];

const POR_CLAVE = new Map(ORGS.map((o) => [o.clave, o]));
export const org = (clave: string) => POR_CLAVE.get(clave)!;

/** Organizaciones nombradas en un texto, en el orden en que aparecen. Ignora el HTML. */
export function detectar(...textos: (string | undefined)[]): string[] {
  const t = textos.filter(Boolean).join(" \n ").replace(/<[^>]+>/g, " ");
  return ORGS.map((o) => ({ c: o.clave, i: t.search(o.patron) }))
    .filter((x) => x.i >= 0)
    .sort((a, b) => a.i - b.i)
    .map((x) => x.c);
}

/** Logo de POK en línea para los textos (chips, burbujas): el marco en violeta y las letras del color del texto. */
export const POK_SVG = `<svg class="pok-logo" viewBox="72 42 616 206" role="img" aria-label="POK" xmlns="http://www.w3.org/2000/svg"><path fill="#8C6FF0" d="M83,71.3c0-3.3,2.6-5.9,5.9-5.9h115.6c5.4,0,9.9,4.4,9.9,9.9c0,5.4-4.4,9.9-9.9,9.9h-96.6c-2.9,0-5.2,2.3-5.2,5.2v96.6c0,5.4-4.4,9.9-9.9,9.9c-5.4,0-9.9-4.4-9.9-9.9V71.3z"/><path fill="#8C6FF0" d="M257.6,234.1c0,3.3-2.6,5.9-5.9,5.9H136.1c-5.4,0-9.9-4.4-9.9-9.9c0-5.4,4.4-9.9,9.9-9.9h96.6c2.9,0,5.2-2.3,5.2-5.2v-96.6c0-5.4,4.4-9.9,9.9-9.9c5.4,0,9.9,4.4,9.9,9.9V234.1z"/><path fill="currentColor" d="M199,121.6c-4.1-2.7-9.6-1.6-12.3,2.5l-23.9,35.8c-0.9,1.4-2.8,1.6-4,0.4l-9.9-9.9c-3.5-3.5-9.1-3.5-12.5,0c-3.5,3.5-3.5,9.1,0,12.5l20.1,20.1c3.8,3.8,10.1,3.2,13.1-1.3l31.9-47.8C204.1,129.8,203,124.3,199,121.6z"/><path fill="currentColor" d="M327.4,245.3V91.8h24.7l0.4,24.5l-4.3-1.8c0.8-4.2,3.2-8.2,7-11.9c3.8-3.7,8.5-6.7,14-9c5.6-2.3,11.4-3.5,17.5-3.5c9.6,0,18.1,2.4,25.5,7.2c7.5,4.8,13.4,11.4,17.7,19.9c4.4,8.4,6.6,18,6.6,28.8c0,10.8-2.1,20.5-6.4,29c-4.2,8.4-10.1,15-17.7,19.9c-7.4,4.8-15.8,7.2-25.3,7.2c-6.3,0-12.4-1.2-18.3-3.7c-5.8-2.5-10.6-5.7-14.6-9.7s-6.5-8.1-7.6-12.3l6.2-3.1v72.2H327.4z M382.1,179.6c5.8,0,10.9-1.4,15.4-4.3c4.5-2.9,8.1-6.9,10.7-11.9c2.6-5.1,3.9-10.9,3.9-17.5s-1.3-12.3-3.9-17.3c-2.5-5.1-6-9-10.5-11.9c-4.5-3-9.7-4.5-15.6-4.5c-6,0-11.3,1.4-15.8,4.3c-4.5,2.9-8.1,6.9-10.7,11.9c-2.6,5.1-3.9,10.9-3.9,17.5s1.3,12.4,3.9,17.5c2.6,5.1,6.2,9,10.7,11.9C370.8,178.1,376.1,179.6,382.1,179.6z"/><path fill="currentColor" d="M504.1,202.2c-10.8,0-20.5-2.4-29-7.2c-8.5-4.9-15.2-11.6-20.1-20.1c-4.8-8.5-7.2-18.2-7.2-29c0-10.8,2.4-20.5,7.2-29c4.9-8.5,11.6-15.1,20.1-19.9c8.5-4.9,18.2-7.4,29-7.4c10.7,0,20.3,2.5,28.8,7.4c8.5,4.8,15.1,11.4,19.9,19.9c4.9,8.5,7.4,18.2,7.4,29c0,10.8-2.5,20.5-7.4,29c-4.8,8.5-11.4,15.2-19.9,20.1C524.4,199.8,514.8,202.2,504.1,202.2z M504.1,179.8c5.9,0,11.2-1.4,15.8-4.3c4.7-3,8.3-7.1,10.9-12.1c2.7-5.2,4-11,3.9-17.5c0.1-6.6-1.2-12.4-3.9-17.5c-2.6-5.2-6.2-9.3-10.9-12.1c-4.7-2.9-9.9-4.3-15.8-4.3c-5.9,0-11.2,1.5-16,4.5c-4.7,2.9-8.3,6.9-10.9,12.1c-2.6,5.1-3.9,10.8-3.9,17.3s1.3,12.3,3.9,17.5c2.6,5.1,6.2,9.1,10.9,12.1C492.9,178.3,498.3,179.8,504.1,179.8z"/><path fill="currentColor" d="M602.2,167l-4.7-23.8l51.4-51.4h33.5L602.2,167z M578.8,200.1V48h25.1v152.1H578.8z M651.8,200.1L612.1,152l17.7-15.2l53.2,63.3H651.8z"/></svg>`;

/** Cambia la marca {pok} de los textos por el logo en línea. */
export const conLogos = (html: string) => (html.includes("{pok}") ? html.replaceAll("{pok}", POK_SVG) : html);

/**
 * Reparte los logos de un bloque: cada organización sale una sola vez por bloque, en la primera pieza que la nombra.
 * Las piezas (tarjetas, filas, pasos, cifras) van primero, porque ahí el logo acompaña al dato. Lo que solo está en el
 * título o la entrada sale debajo de la cabeza. Devuelve también las nombradas sin logo, para el revisor.
 */
export function repartir(b: Bloque): { cabeza: string[]; piezas: string[][]; sinLogo: string[] } {
  const vistos = new Set<string>();
  const sinLogo = new Set<string>();
  const tomar = (claves: string[]) =>
    claves.filter((c) => {
      if (vistos.has(c)) return false;
      vistos.add(c);
      if (!org(c).src && c !== "pok") {
        sinLogo.add(c);
        return false;
      }
      return true;
    });
  let piezas: string[][] = [];
  let cabeza: string[] = [];
  switch (b.t) {
    case "problema":
      piezas = b.items.map((it) => tomar(detectar(it.titulo, it.texto, it.dato, it.fuente)));
      cabeza = tomar(detectar(b.titulo, b.texto));
      break;
    case "audiencias":
      piezas = b.items.map((it) => tomar(detectar(it.titulo, it.texto)));
      cabeza = tomar(detectar(b.titulo, b.texto));
      break;
    case "funciones":
      piezas = b.items.map((it) => tomar(detectar(it.etiqueta, it.titulo, it.texto, ...(it.puntos ?? []))));
      cabeza = tomar(detectar(b.titulo, b.texto));
      break;
    case "pasos":
      piezas = b.items.map((it) => tomar(detectar(it.titulo, it.texto)));
      cabeza = tomar(detectar(b.titulo, b.texto));
      break;
    case "cifras":
      piezas = b.items.map((it) => tomar(detectar(it.fuente, it.etiqueta)));
      cabeza = tomar(detectar(b.titulo));
      break;
    case "casos":
      piezas = b.items.map((it) => tomar(detectar(it.cliente, it.texto)));
      cabeza = tomar(detectar(b.titulo, b.texto));
      break;
    case "tabla":
      piezas = b.filas.map((f) => tomar(detectar(...f)));
      cabeza = tomar(detectar(b.titulo, b.texto, b.nota));
      break;
    case "fila":
      cabeza = tomar(detectar(b.titulo, b.texto, ...(b.puntos ?? [])));
      break;
    case "nota":
      cabeza = tomar(detectar(b.titulo, b.html));
      break;
    case "preguntas":
      piezas = b.items.map((it) => tomar(detectar(it.q, it.a)));
      cabeza = tomar(detectar(b.titulo));
      break;
    case "capacidades":
      piezas = b.items.map((it) => tomar(detectar(it.titulo, it.texto)));
      cabeza = tomar(detectar(b.titulo, b.texto));
      break;
    case "recorrido":
      piezas = b.items.map((it) => tomar(detectar(it.titulo, it.texto)));
      cabeza = tomar(detectar(b.titulo, b.texto));
      break;
    case "ecosistema":
      // El diagrama ya lleva el logo de POK junto a la suite: aquí solo se marcan las demás organizaciones.
      cabeza = tomar(detectar(b.titulo, b.texto, ...b.servicios.items.flatMap((x) => [x.titulo, x.texto]), ...b.suite.items.flatMap((x) => [x.nombre, x.texto])).filter((c) => c !== "pok"));
      break;
    case "enlace":
      cabeza = tomar(b.logos ?? detectar(b.titulo, b.texto));
      break;
    case "ruta":
    case "productos":
      // Los textos vienen de src/content/ecosistema.ts y el paso de la credencial ya lleva el logo de POK.
      cabeza = tomar(detectar(b.titulo, b.texto));
      break;
    case "cursos":
      cabeza = tomar(detectar(b.titulo, b.texto));
      break;
    case "muro":
      break;
  }
  return { cabeza, piezas, sinLogo: [...sinLogo] };
}

/** En los chips del hero, «POK» se cambia por su logo: la burbuja «Credenciales digitales con [POK]» (David, 6-dic). */
export const chipConLogo = (html: string) => conLogos(html.replace(/\bPOK\b/g, "{pok}"));

/** Logos del hero, bajo los botones: lo que nombran el título, el subtítulo y los chips, menos POK si ya va en un chip. */
export function logosHero(p: Pagina): { claves: string[]; sinLogo: string[] } {
  const enChips = (p.hero.puntos ?? []).join(" ");
  const pokEnChip = /\bPOK\b|\{pok\}/.test(enChips);
  const todas = detectar(p.hero.titulo, p.hero.subtitulo, enChips);
  const claves = todas.filter((c) => !(c === "pok" && pokEnChip) && (org(c).src || c === "pok"));
  return { claves, sinLogo: todas.filter((c) => !org(c).src && c !== "pok") };
}

/**
 * Muro de clientes (bloque «muro»): los mismos logos públicos del home y de la página de casos, ninguno confidencial.
 * [archivo, nombre, ancho / alto]. Si el bloque no trae claves, sale el muro completo.
 */
const HOME: [string, string, number][] = [
  ["universidad-de-los-andes", "Universidad de los Andes", 2.56], ["sanofi", "Sanofi", 3.75], ["novartis", "Novartis", 5.77],
  ["bid", "BID", 2.65], ["abbott", "Abbott", 3.9], ["astrazeneca", "AstraZeneca", 4], ["pmi", "PMI", 3.26],
  ["alcaldia-mayor-bogota", "Alcaldía Mayor de Bogotá", 5.56], ["bavaria", "Bavaria", 6.52], ["claro", "Claro", 2.61],
  ["celsia", "Celsia", 1], ["espn", "ESPN", 3.9], ["terumo", "Terumo", 5.56], ["cafam", "Cafam", 2.36],
  ["fundacion-santa-fe-bogota", "Fundación Santa Fe de Bogotá", 2.91], ["positiva", "Positiva", 4], ["innpulsa", "iNNpulsa", 2.73],
  ["fundacion-corona", "Fundación Corona", 8.82], ["fundacion-femsa", "Fundación FEMSA", 2.05], ["luker-chocolate", "Luker Chocolate", 2.29],
  ["codere", "Codere", 4.11], ["uk-pact", "UK PACT", 5.08], ["drc", "Danish Refugee Council", 1.91], ["idartes", "Idartes", 2.03],
  ["universidad-del-valle", "Universidad del Valle", 0.7], ["universidad-cesar-vallejo", "Universidad César Vallejo", 2.83],
  ["escuela-nacional-del-deporte", "Escuela Nacional del Deporte", 3.19], ["heel", "Heel", 2.29], ["parque-arauco", "Parque Arauco", 3.95],
  ["fundacion-aflora", "Fundación Aflora", 2.97], ["advanz", "Advanz International Education", 3.03],
  ["amshoc", "Asociación Médica Homeopática de Colombia", 2.13], ["query", "Query", 3.16], ["raquetsuite", "RaquetSuite", 4.41],
  ["unicuces", "Unicuces", 1.01], ["vasquez-kennedy", "Vásquez Kennedy", 2.4],
];
const EXTRA = ["colsubsidio", "novo-nordisk", "merck", "undp", "sed-bogota", "operacion-sonrisa", "clinica-shaio", "colombia-productiva", "abacos"];
export const MURO: Org[] = [
  ...HOME.map(([f, nombre, r]) => ({ clave: f, nombre, src: H(f), r, patron: /(?!)/ })),
  ...EXTRA.map((c) => org(c)),
];
export const logoMuro = (clave: string): Org | undefined => MURO.find((o) => o.clave === clave) ?? ORGS.find((o) => o.clave === clave && o.src);

/** Alto relativo de cada logo, para que uno ancho y uno cuadrado pesen lo mismo a la vista. */
export const factor = (r: number) => Math.min(1.6, Math.max(0.7, Math.sqrt(3.2 / r)));
