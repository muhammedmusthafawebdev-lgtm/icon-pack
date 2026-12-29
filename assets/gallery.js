"use strict";
/* Icon Pack gallery — zero dependencies. Data: icons.json · Icons: icons/<category>/<name>.svg */

const $ = (s) => document.querySelector(s);
const grid = $("#grid"), chipsEl = $("#chips"), searchEl = $("#search"),
      countEl = $("#resultCount"), emptyEl = $("#empty"), toastEl = $("#toast");

let icons = [], activeCategory = "all", filtered = [], current = null;
const svgCache = new Map();

const titleCase = (s) => s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  .replace(/\bUi\b/g, "UI").replace(/\bAi\b/g, "AI");

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

async function fetchSvg(icon) {
  if (!svgCache.has(icon.name)) {
    const res = await fetch(icon.svg);
    if (!res.ok) throw new Error(`Could not load ${icon.svg}`);
    svgCache.set(icon.name, await res.text());
  }
  return svgCache.get(icon.name);
}

function toJsx(svg, name) {
  const component = name.split("-").map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join("") + "Icon";
  const body = svg
    .replace(/\s(width|height)="24"/g, "")
    .replace(/\srole="img"/g, "").replace(/\saria-label="[^"]*"/g, "")
    .replace(/<title>.*?<\/title>/, "")
    .replace(/stroke-width=/g, "strokeWidth=")
    .replace(/stroke-linecap=/g, "strokeLinecap=")
    .replace(/stroke-linejoin=/g, "strokeLinejoin=")
    .replace(/stroke="currentColor"/, 'stroke="currentColor"')
    .replace("<svg ", '<svg width={24} height={24} {...props} ');
  return `export function ${component}(props) {\n  return (\n    ${body.trim()}\n  );\n}`;
}

async function copyText(text, label) {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand("copy"); ta.remove();
  }
  toast(label);
}

function download(blob, filename) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* Minimal ZIP writer (store method, no dependencies) */
const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
function crc32(bytes) {
  let crc = -1;
  for (let i = 0; i < bytes.length; i++)
    crc = (crc >>> 8) ^ CRC_TABLE[(crc ^ bytes[i]) & 0xff];
  return (crc ^ -1) >>> 0;
}
function makeZip(entries) {
  const enc = new TextEncoder();
  const chunks = [], central = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nameBytes = enc.encode(name), crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true); local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true); // UTF-8 filename flag
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true); local.setUint32(22, data.length, true);
    local.setUint16(26, nameBytes.length, true);
    chunks.push(new Uint8Array(local.buffer), nameBytes, data);
    const cen = new DataView(new ArrayBuffer(46));
    cen.setUint32(0, 0x02014b50, true); cen.setUint16(4, 20, true); cen.setUint16(6, 20, true);
    cen.setUint16(8, 0x0800, true); cen.setUint32(16, crc, true);
    cen.setUint32(20, data.length, true); cen.setUint32(24, data.length, true);
    cen.setUint16(28, nameBytes.length, true); cen.setUint32(42, offset, true);
    central.push(new Uint8Array(cen.buffer), nameBytes);
    offset += 30 + nameBytes.length + data.length;
  }
  const centralSize = central.reduce((n, c) => n + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, entries.length, true); end.setUint16(10, entries.length, true);
  end.setUint32(12, centralSize, true); end.setUint32(16, offset, true);
  return new Blob([...chunks, ...central, new Uint8Array(end.buffer)], { type: "application/zip" });
}

async function downloadZip(list, filename, label) {
  if (!list.length) { toast("Nothing to download"); return; }
  toast(`Preparing ${list.length} icons…`);
  const enc = new TextEncoder(), entries = [];
  for (let i = 0; i < list.length; i += 40) {
    const batch = await Promise.all(list.slice(i, i + 40).map(async (icon) => ({
      name: `${icon.category}/${icon.name}.svg`,
      data: enc.encode(await fetchSvg(icon)),
    })));
    entries.push(...batch);
  }
  download(makeZip(entries), filename);
  toast(label);
}

function render() {
  const q = searchEl.value.trim().toLowerCase();
  const terms = q.split(/\s+/).filter(Boolean);
  filtered = icons.filter((icon) => {
    if (activeCategory !== "all" && icon.category !== activeCategory) return false;
    if (!terms.length) return true;
    const hay = `${icon.name} ${icon.category} ${icon.tags.join(" ")}`;
    return terms.every((t) => hay.includes(t));
  });
  countEl.textContent = `${filtered.length.toLocaleString()} of 1,000 icons` +
    (activeCategory !== "all" ? ` · ${titleCase(activeCategory)}` : "");
  emptyEl.hidden = filtered.length > 0;
  grid.innerHTML = filtered.map((icon) => `
    <button class="card" type="button" data-name="${icon.name}" aria-label="${icon.name}">
      <img src="${icon.svg}" alt="" loading="lazy">
      <span>${icon.name}</span>
    </button>`).join("");
}

async function openDetail(icon) {
  current = icon;
  const svg = await fetchSvg(icon);
  $("#detailPreview").innerHTML = svg;
  $("#detailName").textContent = icon.name;
  $("#detailMeta").textContent = `${titleCase(icon.category)} · ${icon.tags.join(" · ")}`;
  $("#detailCode").textContent = svg.trim();
  $("#detail").showModal();
}

async function init() {
  const res = await fetch("icons.json");
  const data = await res.json();
  icons = data.icons.map((i) => ({ ...i, svg: `icons/${i.category}/${i.name}.svg` }));
  const categories = [...new Set(icons.map((i) => i.category))].sort();
  chipsEl.innerHTML = ["all", ...categories].map((c) =>
    `<button class="chip${c === "all" ? " active" : ""}" type="button" data-cat="${c}">${c === "all" ? "All" : titleCase(c)}</button>`).join("");
  render();
}

chipsEl.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  activeCategory = chip.dataset.cat;
  chipsEl.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
  render();
});
searchEl.addEventListener("input", render);
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== searchEl) { e.preventDefault(); searchEl.focus(); }
});
grid.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (card) openDetail(icons.find((i) => i.name === card.dataset.name));
});
$("#sizeRange").addEventListener("input", (e) => {
  document.documentElement.style.setProperty("--preview", `${e.target.value}px`);
  $("#sizeLabel").textContent = `${e.target.value}px`;
});
$("#themeToggle").addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  $("#themeToggle").textContent = dark ? "Light" : "Dark";
});
$("#detailClose").addEventListener("click", () => $("#detail").close());
$("#copySvg").addEventListener("click", async () => copyText(await fetchSvg(current), "SVG copied"));
$("#copyJsx").addEventListener("click", async () => copyText(toJsx(await fetchSvg(current), current.name), "JSX copied"));
$("#downloadSvg").addEventListener("click", async () =>
  download(new Blob([await fetchSvg(current)], { type: "image/svg+xml" }), `${current.name}.svg`));
$("#downloadPng").addEventListener("click", async () => {
  const svg = (await fetchSvg(current)).replace('stroke="currentColor"', 'stroke="#000000"');
  const img = new Image();
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  await img.decode();
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, 1024, 1024);
  ctx.drawImage(img, 102, 102, 820, 820);
  canvas.toBlob((blob) => download(blob, `${current.name}.png`), "image/png");
});
$("#downloadAll").addEventListener("click", () =>
  downloadZip(icons, "icon-pack-1000.zip", "1,000 icons downloaded"));
$("#downloadFiltered").addEventListener("click", () =>
  downloadZip(filtered, "icon-pack-filtered.zip", `${filtered.length} icons downloaded`));

init().catch(() => { countEl.textContent = "Could not load icons.json — serve this folder over HTTP."; });
