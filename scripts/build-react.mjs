// Generates React components into react/ from icons/. Run: npm run build:react
import { readFileSync, readdirSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "react");
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const pascal = (s) => s.split("-").map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join("");
const index = JSON.parse(readFileSync(join(root, "icons.json"), "utf8"));
const exportsList = [];

for (const icon of index.icons) {
  const svg = readFileSync(join(root, "icons", icon.category, `${icon.name}.svg`), "utf8");
  const component = pascal(icon.name) + "Icon";
  const body = svg
    .replace(/\s(width|height)="24"/g, "")
    .replace(/\srole="img"/g, "").replace(/\saria-label="[^"]*"/g, "")
    .replace(/<title>.*?<\/title>/, "")
    .replace(/stroke-width=/g, "strokeWidth=")
    .replace(/stroke-linecap=/g, "strokeLinecap=")
    .replace(/stroke-linejoin=/g, "strokeLinejoin=")
    .replace("<svg ", '<svg width={24} height={24} {...props} ')
    .trim();
  writeFileSync(join(outDir, `${component}.jsx`),
    `// ${icon.name} · ${icon.category} · Icon Pack (MIT)\nexport function ${component}(props) {\n  return (\n    ${body}\n  );\n}\n`);
  exportsList.push(`export { ${component} } from "./${component}.jsx";`);
}
writeFileSync(join(outDir, "index.jsx"), exportsList.join("\n") + "\n");
console.log(`✓ generated ${index.icons.length} React components in react/`);
