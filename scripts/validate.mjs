// Validates the whole icon library. Run: npm run validate
import { readFileSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const iconsDir = join(root, "icons");
const errors = [];
const categories = readdirSync(iconsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory()).map((d) => d.name).sort();

if (categories.length !== 20) errors.push(`expected 20 categories, found ${categories.length}`);

const names = new Set(), hashes = new Map();
let total = 0, bytes = 0, min = Infinity, max = 0;
for (const cat of categories) {
  const files = readdirSync(join(iconsDir, cat)).filter((f) => f.endsWith(".svg")).sort();
  if (files.length !== 50) errors.push(`${cat}: ${files.length} icons, expected 50`);
  for (const file of files) {
    total++;
    const name = file.replace(/\.svg$/, "");
    if (names.has(name)) errors.push(`duplicate filename: ${name}`);
    names.add(name);
    const path = join(iconsDir, cat, file);
    const svg = readFileSync(path, "utf8");
    bytes += statSync(path).size;
    min = Math.min(min, statSync(path).size); max = Math.max(max, statSync(path).size);
    const hash = createHash("sha256").update(svg.replace(/<title>.*?<\/title>/, "")).digest("hex");
    if (hashes.has(hash)) errors.push(`duplicate artwork: ${cat}/${file} == ${hashes.get(hash)}`);
    hashes.set(hash, `${cat}/${file}`);
    if (!svg.startsWith("<svg ")) errors.push(`${cat}/${file}: missing <svg> root`);
    if (!svg.includes('viewBox="0 0 24 24"')) errors.push(`${cat}/${file}: viewBox is not 0 0 24 24`);
    if (!svg.includes('stroke="currentColor"')) errors.push(`${cat}/${file}: stroke is not currentColor`);
    if (!svg.includes('stroke-width="2"')) errors.push(`${cat}/${file}: stroke-width is not 2`);
    if (!svg.includes('stroke-linecap="round"')) errors.push(`${cat}/${file}: linecap is not round`);
    if (!svg.includes('stroke-linejoin="round"')) errors.push(`${cat}/${file}: linejoin is not round`);
    if (!svg.trimEnd().endsWith("</svg>")) errors.push(`${cat}/${file}: unclosed svg`);
    if (/gradient|filter=|#[0-9a-fA-F]{3,6}/.test(svg.replace(/#000000/g, "").replace(/#FFFFFF/g, "")))
      errors.push(`${cat}/${file}: unexpected colour or effect`);
  }
}
if (total !== 1000) errors.push(`expected 1000 icons, found ${total}`);

const index = JSON.parse(readFileSync(join(root, "icons.json"), "utf8"));
if (index.count !== 1000 || index.icons.length !== 1000)
  errors.push(`icons.json count mismatch: ${index.count}/${index.icons.length}`);
for (const icon of index.icons) {
  try { statSync(join(root, "icons", icon.category, `${icon.name}.svg`)); }
  catch { errors.push(`icons.json path missing on disk: ${icon.category}/${icon.name}.svg`); }
  if (!Array.isArray(icon.tags) || icon.tags.length === 0)
    errors.push(`icons.json entry without tags: ${icon.name}`);
}
JSON.parse(readFileSync(join(root, "package.json"), "utf8"));

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):`);
  for (const e of errors.slice(0, 50)) console.error(" -", e);
  process.exit(1);
}
console.log(`✓ ${total} icons · ${categories.length} categories × 50 · no duplicates · all SVG valid`);
console.log(`✓ icons.json valid · avg ${(bytes / total).toFixed(0)} B/icon · min ${min} B · max ${max} B · total ${(bytes / 1024).toFixed(0)} KB`);
