#!/usr/bin/env node
/**
 * sync-catalog.mjs — Regenera el catálogo desde la fuente mayorista asiática.
 *
 * Fuente: Repstar Spreadsheet (repsstar.com/jersey/), base curada de finds de
 * Weidian que usan los revendedores bajo pedido. Por cada producto real extrae:
 *   - nombre del proveedor
 *   - ID del item en Weidian (SKU de verdad)
 *   - precio de costo en yuanes
 *   - foto real del producto (CDN de Weidian, si.geilicdn.com)
 *
 * La tabla CURATED mapea cada producto real (por coincidencia de club en el
 * título del proveedor) a la curaduría del catálogo: club, colores, edición,
 * temporada y precio de reventa USD (margen sobre costo). Los productos de la
 * fuente que no están en CURATED se ignoran; los curados que desaparecen de la
 * fuente se eliminan del catálogo (visible en el PR).
 *
 * Tolerancia a fallos: si la fuente no responde o no aparece ningún producto
 * curado, NO se toca nada y el script sale con código 1 (el workflow no abre
 * PR). Nunca deja el catálogo a medias.
 *
 * Uso: node scripts/sync-catalog.mjs
 * Salida: regenera src/lib/catalog.ts, baja fotos nuevas a public/productos/,
 *         y escribe .catalog-sync con el timestamp.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_TS = path.join(ROOT, "src/lib/catalog.ts");
const OUT_DIR = path.join(ROOT, "public/productos");
const MARK = path.join(ROOT, ".catalog-sync");
const SOURCE = "https://repsstar.com/jersey/";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36";

/**
 * Curaduría: cada entrada es [clubKey, clubShort, clubName, primary, secondary,
 * accent, edition, season, note, priceUSD]. clubKey se matchea contra el nombre
 * del proveedor (p. ej. "liverpool" matchea "Adidas Liverpool FC White Home
 * Jersey"). Un producto de la fuente cuyo nombre matchee un clubKey curado se
 * incorpora; los duplicados de un mismo club se discriminan por "note".
 */
const CURATED = [
  [
    "liverpool",
    "LIV",
    "Liverpool",
    "#c8102e",
    "#ffffff",
    "#00b2a9",
    "actual",
    "2025-26",
    "",
    27,
  ],
  [
    "arsenal",
    "ARS",
    "Arsenal",
    "#ef0107",
    "#ffffff",
    "#ef0107",
    "actual",
    "2025-26",
    "",
    27,
  ],
  [
    "man city",
    "MCI",
    "Manchester City",
    "#6cabdd",
    "#1c2c5b",
    "#e8b13b",
    "actual",
    "2025-26",
    "",
    27,
  ],
  [
    "ac milan",
    "MIL",
    "AC Milan",
    "#fb090b",
    "#000000",
    "#000000",
    "actual",
    "2024-25",
    "",
    27,
  ],
  [
    "juventus",
    "JUV",
    "Juventus",
    "#ffffff",
    "#000000",
    "#ffffff",
    "actual",
    "2025-26",
    "",
    27,
  ],
  [
    "juventus away",
    "JUV",
    "Juventus",
    "#ffffff",
    "#000000",
    "#1a2c5b",
    "actual",
    "2025-26",
    "Visitante",
    27,
  ],
  [
    "ajax",
    "AJA",
    "Ajax",
    "#d2122e",
    "#ffffff",
    "#000000",
    "actual",
    "2025-26",
    "",
    27,
  ],
  [
    "marseille",
    "OM",
    "Marseille",
    "#2faee0",
    "#ffffff",
    "#1a1a1a",
    "actual",
    "2025-26",
    "",
    27,
  ],
  [
    "alnassr",
    "NAS",
    "Al Nassr",
    "#ffd700",
    "#002f6c",
    "#ffd700",
    "actual",
    "2025-26",
    "",
    27,
  ],
  [
    "rc lens",
    "RCL",
    "RC Lens",
    "#d9b310",
    "#ffffff",
    "#1a1a1a",
    "retro",
    "2023",
    "",
    27,
  ],
  [
    "oasis",
    "OAS",
    "Oasis x Adidas",
    "#000000",
    "#ffffff",
    "#999999",
    "especial",
    "2025",
    "Collab",
    35,
  ],
  [
    "stüssy",
    "STU",
    "Stüssy",
    "#111111",
    "#ffffff",
    "#555555",
    "especial",
    "2025",
    "Collab",
    35,
  ],
  [
    "travis scott",
    "TS",
    "Travis Scott x Nike",
    "#3b2f2f",
    "#d4c9a9",
    "#8b7355",
    "especial",
    "2025",
    "Collab",
    35,
  ],
  [
    "argentina",
    "ARG",
    "Argentina",
    "#75aadb",
    "#ffffff",
    "#f6b40e",
    "actual",
    "2025-26",
    "Adidas",
    30,
  ],
  [
    "brazil",
    "BRA",
    "Brasil",
    "#ffdf00",
    "#009c3b",
    "#002776",
    "actual",
    "2025-26",
    "",
    30,
  ],
  [
    "france",
    "FRA",
    "Francia",
    "#002395",
    "#ffffff",
    "#ed2939",
    "actual",
    "2024",
    "Euro",
    30,
  ],
  [
    "portugal 24-25",
    "POR",
    "Portugal",
    "#a4161a",
    "#006600",
    "#a4161a",
    "actual",
    "2024-25",
    "",
    30,
  ],
  [
    "real madrid home",
    "RMA",
    "Real Madrid",
    "#febd11",
    "#ffffff",
    "#ffffff",
    "actual",
    "2025-26",
    "Adidas",
    27,
  ],
  [
    "real madrid blue",
    "RMA",
    "Real Madrid",
    "#1f2a5a",
    "#ffffff",
    "#febd11",
    "especial",
    "2025-26",
    "Alterna",
    30,
  ],
  [
    "bayern",
    "FCB",
    "Bayern Munich",
    "#dc052d",
    "#ffffff",
    "#0066b2",
    "actual",
    "2025-26",
    "Kids",
    27,
  ],
  [
    "germany",
    "GER",
    "Alemania",
    "#ffffff",
    "#000000",
    "#dd0000",
    "actual",
    "2025-26",
    "",
    27,
  ],
  [
    "psg",
    "PSG",
    "Paris Saint-Germain",
    "#004170",
    "#da291c",
    "#ffffff",
    "actual",
    "2025-26",
    "",
    27,
  ],
  [
    "nike x psg",
    "PSG",
    "Paris Saint-Germain",
    "#004170",
    "#da291c",
    "#ffffff",
    "especial",
    "2025-26",
    "Collab Jordan",
    35,
  ],
  [
    "inter miami",
    "MIA",
    "Inter Miami",
    "#f8b300",
    "#000000",
    "#000000",
    "especial",
    "2025",
    "Messi",
    35,
  ],
  [
    "flamengo",
    "FLA",
    "Flamengo",
    "#c8102e",
    "#000000",
    "#c8102e",
    "actual",
    "2025-26",
    "",
    27,
  ],
  [
    "italia 2006",
    "ITA",
    "Italia 2006",
    "#008c45",
    "#cd212a",
    "#008c45",
    "retro",
    "2006",
    "Adidas",
    32,
  ],
  [
    "kaka",
    "KAK",
    "Kaká",
    "#000000",
    "#ffd700",
    "#8b0000",
    "retro",
    "2007",
    "Milán",
    32,
  ],
];

function slugify(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function extOf(url) {
  const m = url.match(/\.(jpg|jpeg|png|gif|webp)(\?|$)/);
  return m ? m[1] : "jpg";
}

async function get(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

/** Extract product slugs + real titles from the category listing. */
async function fetchListing() {
  const html = await get(SOURCE);
  const links = [
    ...new Set(
      [...html.matchAll(/href="(\/jersey\/[a-z0-9-]+\.html)"/g)].map(
        (m) => m[1],
      ),
    ),
  ];
  const out = [];
  for (const link of links) {
    try {
      const h = await get("https://repsstar.com" + link);
      const t = h.match(/<h1 class="product-title">([^<]+)<\/h1>/);
      const price = h.match(/data-cms-price="(\d+)"/);
      const img = h.match(
        /<img[^>]*src="(https:\/\/si\.geilicdn\.com\/[^"]+)"[^>]*alt="[^"]*"/,
      );
      if (!t) continue;
      const [name, wid] = t[1].split("|").map((s) => s.trim());
      out.push({
        slug: link,
        title: name,
        weidianId: wid || "",
        priceCny: price ? Number(price[1]) : null,
        imageUrl: img?.[1] || "",
      });
    } catch {
      // a single product page failing shouldn't kill the sync — skip it
    }
  }
  return out;
}

/** Generic supplier titles that are not curated products (collections, NBA, archives). */
const EXCLUDE = /collection|archives|strike elite|nba|magic|camisa|retro tee/i;

/** Build rows: match each listed product against the curated table. */
function buildRows(listed) {
  const rows = [];
  const usedNotes = new Set();
  let slot = 1;
  for (const p of listed) {
    const lower = p.title.toLowerCase();
    if (EXCLUDE.test(p.title)) continue;
    // longest match wins so "real madrid blue" beats "real madrid home" etc.
    const matched = CURATED.filter((c) => lower.includes(c[0])).sort(
      (a, b) => b[0].length - a[0].length,
    )[0];
    if (!matched) continue;
    const [, sid, name, c1, c2, c3, edition, season, note, price] = matched;
    if (note && usedNotes.has(sid + note)) continue; // primary slot already taken — skip
    if (note) usedNotes.add(sid + note);
    const yr = (season.match(/(\d{4})/) || [])[1] || "current";
    const n = slugify(note);
    let id = `${sid.toLowerCase()}-${yr}`;
    if (n === "alterna" || n === "visitante")
      id = `${sid.toLowerCase()}-away-${yr}`;
    else if (
      n === "collab" ||
      n === "collabjordan" ||
      n === "messi" ||
      n === "kids" ||
      n === "euro"
    )
      id = `${sid.toLowerCase()}-${n}-${yr}`;
    else if (n === "adidas" || n === "milán") id = `${sid.toLowerCase()}-${yr}`;
    else if (n) id = `${sid.toLowerCase()}-${n}-${yr}`;
    const cleanTitle = p.title
      .replace(/^Adidas /i, "")
      .replace(/^Nike x /i, "")
      .replace(/ Jersey$/i, "")
      .trim();
    rows.push({
      id,
      slot: slot++,
      club: {
        id: sid.toLowerCase(),
        name,
        short: sid,
        colors: { primary: c1, secondary: c2, accent: c3 },
      },
      season,
      name: cleanTitle,
      edition,
      foil: edition === "especial",
      price,
      priceCny: p.priceCny ?? 0,
      weidianId: p.weidianId,
      imageUrl: p.imageUrl,
      image: `/productos/${slugify(p.title)}.${extOf(p.imageUrl)}`,
      sizes: ["S", "M", "L", "XL"],
      description: `Camiseta importada bajo pedido. Foto real del proveedor (Weidian ${p.weidianId || "—"}). Costo de importación ¥${p.priceCny ?? "?"}.`,
    });
  }
  if (rows.length === 0)
    throw new Error("no curated products found — source layout likely changed");
  return rows;
}

/** Download missing images from the supplier CDN into public/productos/. */
async function downloadMissing(rows) {
  await mkdir(OUT_DIR, { recursive: true });
  let n = 0;
  for (const r of rows) {
    const dest = path.join(OUT_DIR, path.basename(r.image));
    if (existsSync(dest) || !r.imageUrl) continue;
    try {
      const res = await fetch(r.imageUrl, { headers: { "User-Agent": UA } });
      if (!res.ok) continue;
      await writeFile(dest, Buffer.from(await res.arrayBuffer()));
      n++;
    } catch {
      // missing image shouldn't fail the sync — the next run retries
    }
  }
  if (n) console.log(`downloaded ${n} new image(s)`);
}

function renderTs(rows) {
  const lines = [
    'import type { Jersey } from "./types";',
    "",
    "// Catálogo curado desde el catálogo mayorista asiático (Weidian).",
    "// Data real extraída de Repstar Spreadsheet. Precios de reventa USD = margen sobre costo.",
    "// Regenerado automáticamente por scripts/sync-catalog.mjs — no editar a mano.",
    "export const jerseys: Jersey[] = [",
  ];
  for (const r of rows) {
    lines.push("  {");
    lines.push(`    id: "${r.id}",`);
    lines.push(`    slot: ${r.slot},`);
    lines.push("    club: {");
    lines.push(`      id: "${r.club.id}",`);
    lines.push(`      name: "${r.club.name}",`);
    lines.push(`      short: "${r.club.short}",`);
    lines.push("      colors: {");
    lines.push(`        primary: "${r.club.colors.primary}",`);
    lines.push(`        secondary: "${r.club.colors.secondary}",`);
    lines.push(`        accent: "${r.club.colors.accent}",`);
    lines.push("      },");
    lines.push("    },");
    lines.push(`    season: "${r.season}",`);
    lines.push(`    name: "${r.name}",`);
    lines.push(`    edition: "${r.edition}",`);
    lines.push(`    foil: ${r.foil},`);
    lines.push(`    price: ${r.price},`);
    lines.push(`    priceCny: ${r.priceCny},`);
    lines.push(`    weidianId: "${r.weidianId}",`);
    lines.push(`    image: "${r.image}",`);
    lines.push('    sizes: ["S", "M", "L", "XL"],');
    lines.push(`    description: "${r.description}",`);
    lines.push("  },");
  }
  lines.push("];");
  lines.push("");
  lines.push("export function getJersey(id: string): Jersey | undefined {");
  lines.push("  return jerseys.find((j) => j.id === id);");
  lines.push("}");
  lines.push("");
  lines.push("export function getJerseysByClub(clubId: string): Jersey[] {");
  lines.push("  return jerseys.filter((j) => j.club.id === clubId);");
  lines.push("}");
  lines.push("");
  lines.push("export function editionLabel(edition: string): string {");
  lines.push("  return edition.charAt(0).toUpperCase() + edition.slice(1);");
  lines.push("}");
  return lines.join("\n");
}

async function main() {
  const listed = await fetchListing();
  const rows = buildRows(listed);
  await downloadMissing(rows);
  const ts = renderTs(rows);
  const prev = existsSync(OUT_TS) ? await readFile(OUT_TS, "utf8") : "";
  await writeFile(OUT_TS, ts);
  await writeFile(MARK, new Date().toISOString());
  console.log(`sync ok: ${rows.length} products, changed=${prev !== ts}`);
  process.exit(0);
}

main().catch((e) => {
  console.error(`sync failed: ${e.message}`);
  process.exit(1);
});
