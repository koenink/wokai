#!/usr/bin/env node
/* =========================================================
   WOKAI STORY THUMBNAIL GENERATOR — tools/gen-story-thumbs.js
   ---------------------------------------------------------
   Membuat kartu thumbnail SVG prosedural (800x458) untuk
   seluruh item Story Pack 01: 340 file di
   assets/library/stories/<id>.svg — satu kartu per story.

   Desain deterministik (tanpa PRNG):
   - gradasi warna per KATEGORI story (10 palet)
   - pola latar + monogram per FORMAT (4 pola, 10 monogram)
   - judul topik (maks 3 baris, dipotong rapi)
   - chip "untuk <karakter>" di kiri bawah
   - teks memakai font sistem (ui-sans-serif) — tanpa aset
     font, tanpa lisensi, aman komersial.

   Input : tools/story-pack-data.json (sidecar dari
           gen-story-pack.js)
   Jalankan dari root repo:
     node tools/gen-story-pack.js   (dulu — agar sidecar baru)
     node tools/gen-story-thumbs.js
   ========================================================= */
"use strict";

const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "story-pack-data.json");
const OUT_DIR = path.join(__dirname, "..", "assets", "library", "stories");
const W = 800, H = 458;

/* Palet per kategori: [gradasi terang, gradasi gelap] */
const PALETTE = {
  "advertising":      ["#f59e0b", "#b45309"],
  "entertainment":    ["#ec4899", "#9d174d"],
  "mystery":          ["#6366f1", "#312e81"],
  "emotional":        ["#fb7185", "#881337"],
  "review":           ["#14b8a6", "#134e4a"],
  "education":        ["#3b82f6", "#1e3a8a"],
  "documentary":      ["#8a8580", "#44403c"],
  "product-story":    ["#a855f7", "#581c87"],
  "problem-solution": ["#22c55e", "#14532d"],
  "unboxing":         ["#f97316", "#7c2d12"]
};

/* Monogram + label + pola latar per format (4 pola diputar) */
const FMT_META = {
  hs:     { mono: "HS", label: "Hard Sell 15s",    pattern: 0 },
  loop:   { mono: "LP", label: "Seamless Loop",    pattern: 1 },
  cliff:  { mono: "CL", label: "Cliffhanger Pt.1", pattern: 2 },
  pov:    { mono: "PV", label: "POV",              pattern: 3 },
  react:  { mono: "RE", label: "Reaction",         pattern: 1 },
  lesson: { mono: "LS", label: "Quick Lesson",     pattern: 0 },
  asmr:   { mono: "AS", label: "Silent Process",   pattern: 2 },
  brand:  { mono: "BS", label: "Mini Brand Story", pattern: 3 },
  psolve: { mono: "RF", label: "Relatable Fix",    pattern: 1 },
  first:  { mono: "FL", label: "First Look",       pattern: 0 }
};

const SMALL = new Set(["a", "an", "the", "of", "for", "in", "on", "at", "to", "and", "with", "vs", "into", "from"]);
function titleCase(s) {
  const t = s.replace(/^(a|an|the)\s+/i, "");
  const out = t.split(" ").map((w, i) => (i > 0 && SMALL.has(w.toLowerCase()))
    ? w.toLowerCase()
    : w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  return out.charAt(0).toUpperCase() + out.slice(1);
}

/* Bungkus judul: maks 3 baris x ~30 karakter, baris terakhir boleh "…" */
function wrapTitle(text, maxChars = 30, maxLines = 3) {
  const words = text.split(/\s+/);
  const lines = [];
  let cur = "";
  for (const w of words) {
    const cand = cur ? cur + " " + w : w;
    if (cand.length <= maxChars) { cur = cand; continue; }
    if (cur) lines.push(cur);
    cur = w;
    if (lines.length === maxLines) break;
  }
  if (lines.length < maxLines && cur) lines.push(cur);
  if (lines.length === maxLines) {
    const used = lines.join(" ").split(/\s+/).length;
    if (used < words.length) lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, "…");
  }
  return lines.slice(0, maxLines);
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* 4 pola latar (diputar per format) */
function patternDef(kind, id) {
  if (kind === 0) { // titik
    return `<pattern id="${id}" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.6" fill="#ffffff"/></pattern>`;
  }
  if (kind === 1) { // garis miring
    return `<pattern id="${id}" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="22" fill="#ffffff"/></pattern>`;
  }
  if (kind === 2) { // pita vertikal
    return `<pattern id="${id}" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="12" height="34" fill="#ffffff"/></pattern>`;
  }
  // cincin
  return `<pattern id="${id}" width="48" height="48" patternUnits="userSpaceOnUse"><circle cx="24" cy="24" r="13" fill="none" stroke="#ffffff" stroke-width="5"/></pattern>`;
}

function makeSvg(rec) {
  const cat = rec.category;
  const pal = PALETTE[cat] || ["#64748b", "#1e293b"];
  const fm = FMT_META[rec.format] || { mono: "ST", label: "Story", pattern: 0 };
  const title = titleCase(rec.topic);
  const lines = wrapTitle(title);
  const eyebrow = esc(cat.replace(/-/g, " ").toUpperCase() + "  ·  " + fm.label.toUpperCase());
  const chipText = "untuk " + rec.charShort;
  const chipW = Math.round((6 + rec.charShort.length) * 11.6) + 46;

  const titleSvg = lines.map((ln, i) =>
    `<text x="40" y="${186 + i * 56}" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif" font-size="48" font-weight="800" fill="#ffffff">${esc(ln)}</text>`
  ).join("\n  ");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${pal[0]}"/>
      <stop offset="1" stop-color="${pal[1]}"/>
    </linearGradient>
    ${patternDef(fm.pattern, "p")}
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect width="${W}" height="${H}" fill="url(#p)" opacity="0.13"/>
  <text x="762" y="404" text-anchor="end" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif" font-size="210" font-weight="800" fill="#ffffff" opacity="0.13">${fm.mono}</text>
  <text x="40" y="60" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif" font-size="19" font-weight="700" letter-spacing="3" fill="#ffffff" opacity="0.9">${eyebrow}</text>
  ${titleSvg}
  <rect x="40" y="${H - 72}" rx="23" width="${chipW}" height="46" fill="#000000" opacity="0.34"/>
  <text x="63" y="${H - 41}" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif" font-size="21" font-weight="700" fill="#ffffff">${esc(chipText)}</text>
</svg>
`;
}

/* ---------- main ---------- */
function main() {
  if (!fs.existsSync(DATA_FILE)) {
    console.error("Sidecar tidak ditemukan: jalankan dulu `node tools/gen-story-pack.js`");
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const records = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  const written = new Set(fs.readdirSync(OUT_DIR).filter(f => f.endsWith(".svg")));

  let ok = 0;
  for (const rec of records) {
    const file = rec.id + ".svg";
    fs.writeFileSync(path.join(OUT_DIR, file), makeSvg(rec));
    written.delete(file);
    ok++;
  }

  /* bersihkan kartu lama yang tidak lagi ada di sidecar */
  let removed = 0;
  for (const stale of written) {
    fs.unlinkSync(path.join(OUT_DIR, stale));
    removed++;
  }

  const totalKb = Math.round(records.reduce((a, r) =>
    a + fs.statSync(path.join(OUT_DIR, r.id + ".svg")).size, 0) / 1024);
  console.log("Kartu SVG    : " + ok + " file (" + totalKb + " KB) -> assets/library/stories/");
  if (removed) console.log("Dihapus      : " + removed + " kartu lama tidak lagi dipakai");
}

main();
