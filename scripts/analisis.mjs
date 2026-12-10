#!/usr/bin/env node
/**
 * Valida las publicaciones de public/analisis/ y genera el índice que lee el sitio.
 *
 * Cada publicación es una carpeta:
 *   public/analisis/<slug>/
 *     index.html   (obligatorio) el informe tal cual, se muestra sin modificar
 *     meta.json    (obligatorio) { "title", "date", "summary"?, "draft"? }
 *     thumb.jpg    (obligatorio) miniatura .jpg/.jpeg/.png/.webp
 *     ...          (opcional) imágenes, PDF, CSV que use el informe
 *
 * Se ejecuta solo antes de `npm run dev` y `npm run build`, y en GitHub Actions.
 * Si algo no cumple, termina con error y explica qué corregir.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(ROOT, "public", "analisis");
const OUT = path.join(ROOT, "lib", "analisis.generated.json");

const MB = 1024 * 1024;
const LIMITS = { html: 5 * MB, thumb: 1 * MB, folder: 20 * MB, file: 10 * MB };
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const THUMBS = ["thumb.jpg", "thumb.jpeg", "thumb.png", "thumb.webp"];
const META_KEYS = new Set(["title", "date", "summary", "draft"]);
const ROOT_FILES_ALLOWED = new Set(["README.md", ".gitkeep"]);

const errors = [];
const fail = (where, msg) => errors.push(`  ✗ ${where}: ${msg}`);
const mb = (n) => `${(n / MB).toFixed(1)} MB`;

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

const items = [];

if (fs.existsSync(DIR)) {
  for (const entry of fs.readdirSync(DIR, { withFileTypes: true })) {
    const name = entry.name;
    if (!entry.isDirectory()) {
      if (!ROOT_FILES_ALLOWED.has(name)) {
        fail(`public/analisis/${name}`, "los archivos deben ir dentro de la carpeta de una publicación, no sueltos.");
      }
      continue;
    }
    if (name.startsWith("_") || name.startsWith(".")) continue; // carpetas auxiliares

    const where = `public/analisis/${name}`;
    const dir = path.join(DIR, name);

    if (!SLUG_RE.test(name) || name.length > 150) {
      fail(where, "el nombre de la carpeta debe usar solo minúsculas, números y guiones (ej. gasto-salud-2026), máx. 150 caracteres.");
    }

    // Archivos obligatorios
    const htmlPath = path.join(dir, "index.html");
    if (!fs.existsSync(htmlPath)) fail(where, "falta index.html.");
    else if (fs.statSync(htmlPath).size > LIMITS.html) {
      fail(where, `index.html pesa ${mb(fs.statSync(htmlPath).size)} (máx. ${mb(LIMITS.html)}). Saca imágenes grandes a archivos aparte.`);
    } else {
      const html = fs.readFileSync(htmlPath, "utf8");
      if (!/^\s*<!doctype html>/i.test(html)) {
        fail(`${where}/index.html`, "debe empezar con <!DOCTYPE html> (sin nada antes).");
      }
      const local = html.match(/file:\/\/[^\s"'<)]*|\b[A-Z]:\\[^\s"'<]*|["'(\s](?:\/home\/|\/Users\/)[^\s"'<)]*/);
      if (local) {
        fail(`${where}/index.html`, `contiene una ruta de tu computadora (${local[0].trim().slice(0, 80)}). Copia el archivo a la carpeta y usa una ruta relativa, o usa una URL pública.`);
      }
    }

    const thumb = THUMBS.find((t) => fs.existsSync(path.join(dir, t)));
    if (!thumb) fail(where, `falta la miniatura (${THUMBS.join(", ")}).`);
    else if (fs.statSync(path.join(dir, thumb)).size > LIMITS.thumb) {
      fail(where, `${thumb} pesa ${mb(fs.statSync(path.join(dir, thumb)).size)} (máx. ${mb(LIMITS.thumb)}). Redúcela a ~1200 px de ancho.`);
    }

    // Tamaño total y por archivo
    const files = walk(dir);
    const total = files.reduce((s, f) => s + fs.statSync(f).size, 0);
    if (total > LIMITS.folder) fail(where, `la carpeta pesa ${mb(total)} (máx. ${mb(LIMITS.folder)}).`);
    for (const f of files) {
      const size = fs.statSync(f).size;
      if (size > LIMITS.file) fail(where, `${path.relative(dir, f)} pesa ${mb(size)} (máx. ${mb(LIMITS.file)} por archivo).`);
    }

    // meta.json
    const metaPath = path.join(dir, "meta.json");
    if (!fs.existsSync(metaPath)) {
      fail(where, 'falta meta.json. Ejemplo: { "title": "Título", "date": "2026-12-10", "summary": "Resumen corto" }');
      continue;
    }
    let meta;
    try {
      meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
    } catch (e) {
      fail(`${where}/meta.json`, `no es JSON válido (${e.message}). Revisa comas y comillas.`);
      continue;
    }
    if (typeof meta !== "object" || meta === null || Array.isArray(meta)) {
      fail(`${where}/meta.json`, "debe ser un objeto { ... }.");
      continue;
    }
    for (const k of Object.keys(meta)) {
      if (!META_KEYS.has(k)) fail(`${where}/meta.json`, `campo desconocido "${k}". Permitidos: ${[...META_KEYS].join(", ")}.`);
    }
    if (typeof meta.title !== "string" || !meta.title.trim()) fail(`${where}/meta.json`, '"title" es obligatorio.');
    else if (meta.title.length > 200) fail(`${where}/meta.json`, '"title" supera 200 caracteres.');
    if (typeof meta.date !== "string" || !DATE_RE.test(meta.date) || Number.isNaN(Date.parse(meta.date))) {
      fail(`${where}/meta.json`, '"date" es obligatorio con formato AAAA-MM-DD (ej. 2026-12-10).');
    }
    if (meta.summary !== undefined && (typeof meta.summary !== "string" || meta.summary.length > 400)) {
      fail(`${where}/meta.json`, '"summary" debe ser texto de máx. 400 caracteres.');
    }
    if (meta.draft !== undefined && typeof meta.draft !== "boolean") {
      fail(`${where}/meta.json`, '"draft" debe ser true o false (sin comillas).');
    }

    items.push({
      slug: name,
      title: String(meta.title ?? "").trim(),
      date: meta.date,
      summary: typeof meta.summary === "string" ? meta.summary.trim() : "",
      draft: meta.draft === true,
      thumb: thumb ? `/analisis/${name}/${thumb}` : "",
      src: `/analisis/${name}/index.html`,
    });
  }
}

if (errors.length) {
  console.error(`\nPublicaciones en public/analisis/ con problemas (${errors.length}):\n`);
  console.error(errors.join("\n"));
  console.error("\nCorrige lo anterior y vuelve a ejecutar: npm run analisis\n");
  process.exit(1);
}

const published = items
  .filter((i) => !i.draft)
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

fs.writeFileSync(OUT, JSON.stringify(published, null, 2) + "\n");
const drafts = items.length - published.length;
console.log(`✓ analisis: ${published.length} publicadas${drafts ? `, ${drafts} borradores` : ""}.`);
