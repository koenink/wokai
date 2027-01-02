#!/usr/bin/env node
/* =========================================================
   WOKAI BRAND ICONS FETCHER — tools/fetch-brands.js
   ---------------------------------------------------------
   Mengambil logo brand dari Simple Icons (CC0) via CDN
   jsDelivr dan mengeluarkannya sebagai pack terpisah:
   assets/js/wokai-assets-brands.js (window.WOKAI_BRANDS).

   Brand yang tidak tersedia di CDN dilewati dengan catatan.
   Jalankan dari root repo (butuh internet):
     node tools/fetch-brands.js
   ========================================================= */
"use strict";

const fs = require("fs");
const path = require("path");
const https = require("https");

const OUT = path.join(__dirname, "..", "assets", "js", "wokai-assets-brands.js");

/* slug Simple Icons -> alias pencarian Indonesia */
const BRANDS = {
  "tiktok": "tiktok video pendek",
  "instagram": "instagram ig foto",
  "youtube": "youtube yt video",
  "facebook": "facebook fb",
  "whatsapp": "whatsapp wa chat",
  "x": "x twitter",
  "telegram": "telegram chat",
  "discord": "discord komunitas",
  "pinterest": "pinterest pin",
  "linkedin": "linkedin kerja profesi",
  "reddit": "reddit forum",
  "spotify": "spotify musik podcast",
  "netflix": "netflix film",
  "twitch": "twitch streaming",
  "capcut": "capcut edit video",
  "canva": "canva desain",
  "shopee": "shopee belanja marketplace",
  "tokopedia": "tokopedia belanja marketplace",
  "lazada": "lazada belanja marketplace",
  "bukalapak": "bukalapak belanja marketplace",
  "gojek": "gojek ojol aplikasi",
  "grab": "grab ojol aplikasi",
  "tiktok-shop": "tiktok shop belanja",
  "whatsapp-business": "whatsapp business wa"
};

function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, res => {
      if (res.statusCode !== 200) { res.resume(); return reject(new Error("HTTP " + res.statusCode)); }
      let d = "";
      res.on("data", c => d += c);
      res.on("end", () => resolve(d));
    }).on("error", reject);
  });
}

async function main() {
  const items = [];
  const skipped = [];
  for (const [slug, tags] of Object.entries(BRANDS)) {
    try {
      const svg = await get("https://cdn.jsdelivr.net/npm/simple-icons@11/icons/" + slug + ".svg");
      const d = (svg.match(/ d="([^"]+)"/) || [])[0];
      const title = (svg.match(/<title>([^<]+)<\/title>/) || ["", slug])[1];
      if (!d) throw new Error("path tidak ditemukan");
      items.push({ n: title, g: "Brand", tags, w: 24, h: 24, b: '<path fill="currentColor" ' + d + "/>" });
      console.log("  OK  " + slug.padEnd(20) + title);
    } catch (e) {
      skipped.push(slug + " (" + e.message + ")");
      console.log("  SKIP " + slug.padEnd(19) + e.message);
    }
  }

  items.sort((a, b) => a.n.localeCompare(b.n));
  const js = `/* =========================================================
   WOKAI BRAND ICONS — assets/js/wokai-assets-brands.js
   ---------------------------------------------------------
   ${items.length} logo brand dari Simple Icons (CC0 —
   https://simpleicons.org; bebas komersial tanpa atribusi).
   Digenerate oleh tools/fetch-brands.js — JANGAN disunting
   manual; regenerate: node tools/fetch-brands.js
   Muat SETELAH wokai-assets.js di Asset Studio; halaman
   menggabungkannya ke daftar ikon dengan kategori "Brand".
   ========================================================= */
(function () {
  "use strict";
  window.WOKAI_BRANDS = {
    pack: {
      id: "brand-icons-01",
      name: "Brand Icons Pack",
      kind: "asset",
      tier: "free",
      version: "1.0.0",
      license: "Simple Icons (CC0)",
      source: "simple-icons-v11",
      itemCount: ${items.length}
    },
    items: ${JSON.stringify(items, null, 2)}
  };
  if (window.WOKAIPacks) WOKAIPacks.register(window.WOKAI_BRANDS.pack);
})();
`;
  fs.writeFileSync(OUT, js);
  console.log("\nDiterima : " + items.length + " brand");
  if (skipped.length) console.log("Dilewati : " + skipped.join(", "));
  console.log("Output   : " + path.relative(process.cwd(), OUT) + " (" + Math.round(js.length / 1024) + " KB)");
}

main();
