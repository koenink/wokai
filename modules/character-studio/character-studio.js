"use strict";

/* =========================================================
   WOKAI CHARACTER STUDIO — Variant Tool
   ---------------------------------------------------------
   Ubah aksesoris kepala, pakaian, warna kulit, atau ganti
   objek (benda berbicara) dari karakter apa pun, lalu
   simpan sebagai SUB-KARAKTER (varian) atau KARAKTER BARU
   — tanpa menyentuh kode.

   Prinsip desain:
   1. Varian = SALINAN MATERIAL penuh + garis keturunan
      (parent + source "derived"), bukan pewarisan runtime —
      snapshot proyek & seededIds tidak tersentuh.
   2. Slot = kosakata terkendali (bukan teks bebas) → prompt
      dan jangkar konsistensi bisa disusun ulang otomatis.
   3. Jangkar konsistensi REGENERATED dari slot aktif —
      jangkar induk yang bertentangan dibuang.
   4. Gaya render tetap milik Visual Template — studio tidak
      menyentuh style, hanya identitas.
   5. Skema ganda: slot ditulis ke field terstruktur
      (appearance dst., kompatibel dengan Library editor)
      DAN ke data.studio (buka-ulang di studio).

   Halaman ini membaca/menulis kontrak LocalStorage bersama
   lewat WOKAIData (assets/js/wokai-library-data.js).
   ========================================================= */

/* ---------------------------------------------------------
   PART 1 — CORE (murni, tanpa DOM; bisa diuji di Node)
   --------------------------------------------------------- */

const SLOT_GROUPS = {
  human:     ["headwear", "skin", "top", "bottom", "footwear"],
  object:    ["vessel", "accent"],
  creature:  ["headwear", "accent", "prop"]
};

/* Tiap opsi: value, label, phrase (klausa prompt), anchor
   (jangkar konsistensi), replaces (kata-kunci klausa lama yang
   dibuang saat opsi dipilih). "keep" = tidak mengubah apa pun. */
const SLOT_DEFS = {

  headwear: {
    label: "Aksesoris Kepala",
    options: [
      { value: "keep",  label: "— pertahankan —", phrase: "", anchor: "", replaces: [] },
      { value: "none",  label: "Tanpa aksesoris kepala", phrase: "no headwear, plain natural head", anchor: "No headwear — never add hats or ribbons", replaces: ["ribbon", "hijab", "cap", "hat", "beanie", "crown", "headband", "veil"] },
      { value: "ribbon", label: "Pita merah", phrase: "a red ribbon on the left side of the head", anchor: "Red ribbon on the left side of the head", replaces: ["hijab", "cap", "hat", "beanie", "crown", "headband", "veil", "ribbon"] },
      { value: "hijab-sage", label: "Hijab sage", phrase: "a sage-green hijab framing the face", anchor: "Wears the sage-green hijab — never remove it", replaces: ["hijab", "cap", "hat", "beanie", "crown", "headband", "veil", "ribbon"] },
      { value: "hijab-navy", label: "Hijab navy", phrase: "a navy-blue hijab framing the face", anchor: "Wears the navy-blue hijab — never remove it", replaces: ["hijab", "cap", "hat", "beanie", "crown", "headband", "veil", "ribbon"] },
      { value: "cap", label: "Topi baseball", phrase: "a navy baseball cap worn backwards", anchor: "Navy baseball cap, worn backwards", replaces: ["hijab", "cap", "hat", "beanie", "crown", "headband", "veil", "ribbon"] },
      { value: "bamboo-hat", label: "Topi bambu tenun", phrase: "a woven bamboo farmer's hat", anchor: "Woven bamboo hat stays on in every scene", replaces: ["hijab", "cap", "hat", "beanie", "crown", "headband", "veil", "ribbon"] },
      { value: "straw-hat", label: "Topi jerami", phrase: "a wide straw sun hat with a simple band", anchor: "Wide straw sun hat with its band", replaces: ["hijab", "cap", "hat", "beanie", "crown", "headband", "veil", "ribbon"] },
      { value: "beanie", label: "Beanie", phrase: "a mustard knitted beanie", anchor: "Mustard knitted beanie", replaces: ["hijab", "cap", "hat", "beanie", "crown", "headband", "veil", "ribbon"] },
      { value: "flower-crown", label: "Mahkota bunga", phrase: "a small crown of white daisies", anchor: "Crown of white daisies on the head", replaces: ["hijab", "cap", "hat", "beanie", "crown", "headband", "veil", "ribbon"] },
      { value: "headband", label: "Headband", phrase: "a coral sport headband", anchor: "Coral sport headband", replaces: ["hijab", "cap", "hat", "beanie", "crown", "headband", "veil", "ribbon"] }
    ]
  },

  skin: {
    label: "Warna Kulit",
    options: [
      { value: "keep",  label: "— pertahankan —", phrase: "", anchor: "", replaces: [] },
      { value: "fair",  label: "Fair / cerah", phrase: "fair skin", anchor: "Skin tone stays fair", replaces: ["skin", "freckles", "tan", "brown skin", "dark skin"] },
      { value: "light-medium", label: "Light medium", phrase: "light-medium skin tone", anchor: "Skin tone stays light-medium", replaces: ["skin", "freckles", "tan", "brown skin", "dark skin"] },
      { value: "warm-medium", label: "Warm medium", phrase: "warm medium skin tone", anchor: "Skin tone stays warm medium", replaces: ["skin", "freckles", "tan", "brown skin", "dark skin"] },
      { value: "tan",  label: "Tan", phrase: "tan skin", anchor: "Skin tone stays tan", replaces: ["skin", "freckles", "tan", "brown skin", "dark skin"] },
      { value: "brown", label: "Brown", phrase: "brown skin", anchor: "Skin tone stays brown", replaces: ["skin", "freckles", "tan", "brown skin", "dark skin"] },
      { value: "deep", label: "Deep / gelap", phrase: "deep brown skin", anchor: "Skin tone stays deep brown", replaces: ["skin", "freckles", "tan", "brown skin", "dark skin"] }
    ]
  },

  top: {
    label: "Atasan",
    options: [
      { value: "keep",  label: "— pertahankan —", phrase: "", anchor: "", replaces: [] },
      { value: "blazer", label: "Blazer navy + tee putih", phrase: "wearing a navy blazer over a white crew-neck tee", anchor: "Navy blazer over white tee", replaces: ["blouse", "sundress", "shirt", "tee", "sweater", "hoodie", "jacket", "blazer", "dress", "kebaya", "daster"] },
      { value: "blouse", label: "Blouse linen krem", phrase: "wearing a cream linen blouse", anchor: "Cream linen blouse", replaces: ["blouse", "sundress", "shirt", "tee", "sweater", "hoodie", "jacket", "blazer", "dress", "kebaya", "daster"] },
      { value: "batik", label: "Kemeja batik", phrase: "wearing a traditional batik-patterned shirt", anchor: "Batik-patterned shirt", replaces: ["blouse", "sundress", "shirt", "tee", "sweater", "hoodie", "jacket", "blazer", "dress", "kebaya", "daster"] },
      { value: "hoodie", label: "Hoodie hitam", phrase: "wearing a black hoodie", anchor: "Black hoodie", replaces: ["blouse", "sundress", "shirt", "tee", "sweater", "hoodie", "jacket", "blazer", "dress", "kebaya", "daster"] },
      { value: "denim", label: "Jaket denim", phrase: "wearing a denim jacket over a striped tee", anchor: "Denim jacket over striped tee", replaces: ["blouse", "sundress", "shirt", "tee", "sweater", "hoodie", "jacket", "blazer", "dress", "kebaya", "daster"] },
      { value: "sweater", label: "Sweater mustard", phrase: "wearing a mustard knitted sweater", anchor: "Mustard knitted sweater", replaces: ["blouse", "sundress", "shirt", "tee", "sweater", "hoodie", "jacket", "blazer", "dress", "kebaya", "daster"] },
      { value: "polo", label: "Polo putih", phrase: "wearing a crisp white polo shirt", anchor: "White polo shirt", replaces: ["blouse", "sundress", "shirt", "tee", "sweater", "hoodie", "jacket", "blazer", "dress", "kebaya", "daster"] },
      { value: "kebaya", label: "Kebaya putih", phrase: "wearing an elegant white kebaya with delicate lace edges", anchor: "White kebaya with lace edges", replaces: ["blouse", "sundress", "shirt", "tee", "sweater", "hoodie", "jacket", "blazer", "dress", "kebaya", "daster"] }
    ]
  },

  bottom: {
    label: "Bawahan",
    options: [
      { value: "keep",  label: "— pertahankan —", phrase: "", replaces: [] },
      { value: "chinos", label: "Chino gelap", phrase: "dark chinos", anchor: "Dark chinos", replaces: ["trousers", "chinos", "jeans", "skirt", "shorts", "pants"] },
      { value: "beige-trousers", label: "Trousers krem", phrase: "high-waisted beige trousers", anchor: "Beige trousers", replaces: ["trousers", "chinos", "jeans", "skirt", "shorts", "pants"] },
      { value: "jeans", label: "Jeans biru", phrase: "blue straight-cut jeans", anchor: "Blue straight-cut jeans", replaces: ["trousers", "chinos", "jeans", "skirt", "shorts", "pants"] },
      { value: "skirt", label: "Skut midi", phrase: "a midi-length denim skirt", anchor: "Midi denim skirt", replaces: ["trousers", "chinos", "jeans", "skirt", "shorts", "pants"] },
      { value: "shorts", label: "Celana pendek", phrase: "khaki shorts", anchor: "Khaki shorts", replaces: ["trousers", "chinos", "jeans", "skirt", "shorts", "pants"] }
    ]
  },

  footwear: {
    label: "Alas Kaki",
    options: [
      { value: "keep",  label: "— pertahankan —", phrase: "", anchor: "", replaces: [] },
      { value: "sneakers", label: "Sneakers putih", phrase: "clean white sneakers", anchor: "Clean white sneakers", replaces: ["boots", "sneakers", "sandals", "loafers", "heels", "shoes", "slippers"] },
      { value: "boots", label: "Boots coklat", phrase: "brown ankle boots", anchor: "Brown ankle boots", replaces: ["boots", "sneakers", "sandals", "loafers", "heels", "shoes", "slippers"] },
      { value: "sandals", label: "Sandal jepit", phrase: "simple rubber sandals", anchor: "Simple rubber sandals", replaces: ["boots", "sneakers", "sandals", "loafers", "heels", "shoes", "slippers"] },
      { value: "loafers", label: "Loafers kulit", phrase: "leather loafers", anchor: "Leather loafers", replaces: ["boots", "sneakers", "sandals", "loafers", "heels", "shoes", "slippers"] },
      { value: "barefoot", label: "Tanpa alas kaki", phrase: "barefoot", anchor: "Always barefoot", replaces: ["boots", "sneakers", "sandals", "loafers", "heels", "shoes", "slippers"] }
    ]
  },

  vessel: {
    label: "Ganti Objek (wadah)",
    options: [
      { value: "keep", label: "— pertahankan —", phrase: "", anchor: "", replaces: [] },
      { value: "tablet", label: "Tablet", phrase: "cute talking tablet character: a rounded slate-blue tablet slab standing on small feet, its screen showing two round expressive eyes and a smiling mouth", anchor: "Two round expressive eyes and smiling mouth live on the tablet screen", replaces: ["smartphone", "phone", "slab", "screen", "camera", "tablet", "mug", "coffee", "ceramic", "pitcher", "steam", "saucer", "handle", "sneaker", "knit", "sole", "laces", "eyelets", "heel", "toe cap", "monstera", "terr", "pot", "leaves", "plant", "backpack", "speaker", "kettle", "blender"] },
      { value: "smartwatch", label: "Jam tangan pintar", phrase: "cute talking smartwatch character: a rounded watch face on a soft wristband, two round expressive eyes and a smiling mouth on the display, tiny nub feet below", anchor: "Two round expressive eyes and smiling mouth live on the watch display", replaces: ["smartphone", "phone", "slab", "screen", "camera", "tablet", "mug", "coffee", "ceramic", "pitcher", "steam", "saucer", "handle", "sneaker", "knit", "sole", "laces", "eyelets", "heel", "toe cap", "monstera", "terr", "pot", "leaves", "plant", "backpack", "speaker", "kettle", "blender"] },
      { value: "mug", label: "Mug kopi", phrase: "comedic talking coffee mug character: a cream ceramic mug with a caramel-brown inner glaze, two painted oval eyes on the front, rising steam forming a sleepy swirl, a sturdy handle waving like an arm", anchor: "Cream mug body, painted oval eyes, steam swirl, sturdy handle arm", replaces: ["smartphone", "phone", "slab", "screen", "camera", "tablet", "mug", "coffee", "ceramic", "pitcher", "steam", "saucer", "handle", "sneaker", "knit", "sole", "laces", "eyelets", "heel", "toe cap", "monstera", "terr", "pot", "leaves", "plant", "backpack", "speaker", "kettle", "blender"] },
      { value: "sneaker", label: "Sneaker", phrase: "energetic talking sneaker character: a mint knit upper with white overlays and a chunky foam sole, two expressive eyelets as eyes above the laces, a grin on the toe cap, a neon heel tag", anchor: "Mint knit upper, eyelet eyes, toe-cap grin, neon heel tag", replaces: ["smartphone", "phone", "slab", "screen", "camera", "tablet", "mug", "coffee", "ceramic", "pitcher", "steam", "saucer", "handle", "sneaker", "knit", "sole", "laces", "eyelets", "heel", "toe cap", "monstera", "terr", "pot", "leaves", "plant", "backpack", "speaker", "kettle", "blender"] },
      { value: "speaker", label: "Speaker bluetooth", phrase: "cute talking bluetooth speaker character: a fabric-dome cylinder with a wooden top cap, two round glowing eyes on the mesh, a smiling LED ring around the base, bouncing on a soft pad", anchor: "Fabric-dome cylinder, glowing mesh eyes, LED smile ring", replaces: ["smartphone", "phone", "slab", "screen", "camera", "tablet", "mug", "coffee", "ceramic", "pitcher", "steam", "saucer", "handle", "sneaker", "knit", "sole", "laces", "eyelets", "heel", "toe cap", "monstera", "terr", "pot", "leaves", "plant", "backpack", "speaker", "kettle", "blender"] },
      { value: "backpack", label: "Tas ransel", phrase: "cheerful talking backpack character: a canvas rucksack with leather straps and brass buckles, two round friendly eyes on the front pocket, a smiling zipper mouth, hopping on its base", anchor: "Canvas rucksack body, front-pocket eyes, zipper smile", replaces: ["smartphone", "phone", "slab", "screen", "camera", "tablet", "mug", "coffee", "ceramic", "pitcher", "steam", "saucer", "handle", "sneaker", "knit", "sole", "laces", "eyelets", "heel", "toe cap", "monstera", "terr", "pot", "leaves", "plant", "backpack", "speaker", "kettle", "blender"] },
      { value: "kettle", label: "Ceret teh", phrase: "cute talking tea kettle character: a rounded cream kettle with a wooden handle and a curved spout, two round friendly eyes on the belly, a small smiling mouth near the spout, gentle steam curls", anchor: "Rounded cream kettle body, belly eyes, spout smile, wooden handle", replaces: ["smartphone", "phone", "slab", "screen", "camera", "tablet", "mug", "coffee", "ceramic", "pitcher", "steam", "saucer", "handle", "sneaker", "knit", "sole", "laces", "eyelets", "heel", "toe cap", "monstera", "terr", "pot", "leaves", "plant", "backpack", "speaker", "kettle", "blender"] },
      { value: "plant", label: "Tanaman pot", phrase: "cheerful talking plant character in a terracotta pot with a painted friendly face, glossy split leaves that lean and gesture like hands, a tiny watering can beside it", anchor: "Terracotta pot with painted face, split leaves as hands", replaces: ["smartphone", "phone", "slab", "screen", "camera", "tablet", "mug", "coffee", "ceramic", "pitcher", "steam", "saucer", "handle", "sneaker", "knit", "sole", "laces", "eyelets", "heel", "toe cap", "monstera", "terr", "pot", "leaves", "plant", "backpack", "speaker", "kettle", "blender"] },
      { value: "robot-vacuum", label: "Robot penyedot debu", phrase: "comedic talking robot vacuum character: a low round disc with a brushed-metal top, two round digital eyes on the front bumper, a smiling LED display ring, zooming across the floor", anchor: "Round disc body, bumper eyes, LED smile ring", replaces: ["smartphone", "phone", "slab", "screen", "camera", "tablet", "mug", "coffee", "ceramic", "pitcher", "steam", "saucer", "handle", "sneaker", "knit", "sole", "laces", "eyelets", "heel", "toe cap", "monstera", "terr", "pot", "leaves", "plant", "backpack", "speaker", "kettle", "blender"] }
    ]
  },

  accent: {
    label: "Warna Accent",
    options: [
      { value: "keep",  label: "— pertahankan —", phrase: "", replaces: [] },
      { value: "red",    label: "Merah", phrase: "signature red accent", anchor: "Red accent color stays consistent", replaces: ["red", "sage", "navy", "mustard", "mint", "coral", "violet", "accent"] },
      { value: "sage",   label: "Sage", phrase: "signature sage-green accent", anchor: "Sage-green accent color stays consistent", replaces: ["red", "sage", "navy", "mustard", "mint", "coral", "violet", "accent"] },
      { value: "navy",   label: "Navy", phrase: "signature navy accent", anchor: "Navy accent color stays consistent", replaces: ["red", "sage", "navy", "mustard", "mint", "coral", "violet", "accent"] },
      { value: "mustard", label: "Mustard", phrase: "signature mustard accent", anchor: "Mustard accent color stays consistent", replaces: ["red", "sage", "navy", "mustard", "mint", "coral", "violet", "accent"] },
      { value: "mint",  label: "Mint", phrase: "signature mint accent", anchor: "Mint accent color stays consistent", replaces: ["red", "sage", "navy", "mustard", "mint", "coral", "violet", "accent"] },
      { value: "coral", label: "Coral", phrase: "signature coral accent", anchor: "Coral accent color stays consistent", replaces: ["red", "sage", "navy", "mustard", "mint", "coral", "violet", "accent"] },
      { value: "violet", label: "Violet", phrase: "signature violet accent", anchor: "Violet accent color stays consistent", replaces: ["red", "sage", "navy", "mustard", "mint", "coral", "violet", "accent"] }
    ]
  },

  prop: {
    label: "Properti Ikonik",
    options: [
      { value: "keep",  label: "— pertahankan —", phrase: "", replaces: [] },
      { value: "scarf",  label: "Syal", phrase: "a small knitted scarf around the neck", anchor: "Knitted scarf stays on in every scene", replaces: ["scarf", "backpack", "cape", "glasses", "headphones", "umbrella", "wand", "satchel", "watch"] },
      { value: "backpack", label: "Ransel kecil", phrase: "a tiny backpack", anchor: "Tiny backpack always present", replaces: ["scarf", "backpack", "cape", "glasses", "headphones", "umbrella", "wand", "satchel", "watch"] },
      { value: "cape", label: "Jubah pendek", phrase: "a short flowing cape", anchor: "Short cape always present", replaces: ["scarf", "backpack", "cape", "glasses", "headphones", "umbrella", "wand", "satchel", "watch"] },
      { value: "glasses", label: "Kacamata bulat", phrase: "round wire-frame glasses", anchor: "Round wire-frame glasses", replaces: ["scarf", "backpack", "cape", "glasses", "headphones", "umbrella", "wand", "satchel", "watch"] },
      { value: "headphones", label: "Headphone", phrase: "over-ear headphones", anchor: "Over-ear headphones always present", replaces: ["scarf", "backpack", "cape", "glasses", "headphones", "umbrella", "wand", "satchel", "watch"] },
      { value: "umbrella", label: "Payung", phrase: "a compact umbrella tucked under one arm", anchor: "Compact umbrella under the arm", replaces: ["scarf", "backpack", "cape", "glasses", "headphones", "umbrella", "wand", "satchel", "watch"] },
      { value: "wand", label: "Tongkat kecil", phrase: "a small glowing wand", anchor: "Small glowing wand always present", replaces: ["scarf", "backpack", "cape", "glasses", "headphones", "umbrella", "wand", "satchel", "watch"] }
    ]
  }
};

/* Kelompok slot per kategori karakter */
function slotGroupForCategory(category) {
  if (category === "talking-object") return "object";
  if (["human", "presenter", "ugc-creator", "historical"].indexOf(category) >= 0) return "human";
  return "creature"; /* animation, mascot, animal, fantasy, robot */
}

function defaultSlots(category) {
  const slots = {};
  SLOT_GROUPS[slotGroupForCategory(category)].forEach(k => { slots[k] = "keep"; });
  return slots;
}

/* Opsi aktif (selain "keep") dari peta slot */
function activeOverrides(slots) {
  const out = [];
  Object.keys(slots || {}).forEach(key => {
    const value = slots[key];
    if (!value || value === "keep") return;
    const def = SLOT_DEFS[key];
    const option = def && def.options.find(o => o.value === value);
    if (option && option.phrase) out.push({ key, value, option });
  });
  return out;
}

/* --- util klausa --- */
function splitClauses(text) {
  return String(text || "")
    .split(/(?<=[.!?])\s+|,\s+|\s*,\s*/)
    .map(s => s.replace(/^[,.\s]+|[,.\s]+$/g, "").trim())
    .filter(Boolean);
}
function clauseMatchesKeywords(clause, keywords) {
  if (!keywords || !keywords.length) return false;
  const lower = " " + String(clause).toLowerCase() + " ";
  return keywords.some(k => lower.indexOf(" " + k.toLowerCase() + " ") >= 0);
}

/* Pisahkan klausa "gaya render" (ekor) dari badan prompt */
const STYLE_HINT = /(style|render|look|palette|light|photograph|animation style|drawing)/i;
function splitStyleTail(base) {
  const clauses = splitClauses(base);
  let tail = "";
  for (let i = clauses.length - 1; i >= 0; i--) {
    if (STYLE_HINT.test(clauses[i])) { tail = clauses.splice(i, 1)[0]; break; }
  }
  return { body: clauses, tail };
}

/* Susun ulang prompt base: buang klausa lama yang diganti,
   sisipkan frasa slot baru, gaya render tetap di ekor. */
function composeBasePrompt(parent, slots) {
  const overrides = activeOverrides(slots);
  if (!overrides.length) return parent.prompt?.base || parent.description || "";

  const { body, tail } = splitStyleTail(parent.prompt?.base || parent.description || "");
  const replaceKeywords = overrides.reduce((acc, o) => acc.concat(o.option.replaces || []), []);

  const kept = body.filter(clause => !clauseMatchesKeywords(clause, replaceKeywords));
  const phrases = overrides.map(o => o.option.phrase);

  const parts = [];
  if (kept.length) parts.push(kept.join(", "));
  if (phrases.length) parts.push(phrases.join(", "));
  if (tail) parts.push(tail.replace(/^[a-z]/, c => c.toUpperCase()));
  parts.push("Same personality and speaking style as the original character.");

  let text = parts.join(". ");
  /* rapikan kapital + titik akhir */
  text = text.replace(/\s+/g, " ").trim();
  if (!/[.!?]$/.test(text)) text += ".";
  return text.replace(/\.\./g, ".");
}

/* Susun ulang jangkar konsistensi: jangkar induk yang bentrok
   dibuang, jangkar slot baru masuk, ekor anti-drift tetap. */
function composeConsistencyPrompt(parent, slots, name) {
  const label = name || parent.name;
  const overrides = activeOverrides(slots);
  const fixed = (parent.data?.visualIdentity?.fixedFeatures || [])
    .map(f => String(f).replace(/^—\s*/, "").trim())
    .filter(Boolean);

  const replaceKeywords = overrides.reduce((acc, o) => acc.concat(o.option.replaces || []), []);
  const kept = fixed.filter(line => !clauseMatchesKeywords(line, replaceKeywords));
  const newAnchors = overrides.map(o => o.option.anchor).filter(Boolean);

  const lines = [`Preserve the exact identity of ${label} in every scene:`];
  kept.forEach(feature => lines.push(`— ${feature}`));
  newAnchors.forEach(anchor => lines.push(`— ${anchor}`));
  if (parent.data?.visualIdentity?.notes) lines.push(parent.data.visualIdentity.notes);
  lines.push("Do not alter facial structure, age, or proportions between scenes.");
  lines.push("Do not change headwear, outfit, or skin tone from this description.");
  return lines.join("\n");
}

/* Terapkan slot ke field terstruktur data (kompatibel Library editor)
   + simpan peta slot di data.studio agar bisa dibuka ulang di studio. */
function applySlotsToData(parentData, slots) {
  const d = JSON.parse(JSON.stringify(parentData || {}));
  d.studio = { ...(d.studio || {}), ...slots };

  const headwear = findOption("headwear", slots.headwear);
  if (headwear && headwear.phrase) {
    d.appearance = d.appearance || {};
    d.appearance.hair = d.appearance.hair && headwear.value !== "none"
      ? `${d.appearance.hair} (worn with ${headwear.phrase})`
      : headwear.value === "none" ? "Plain head, no headwear" : headwear.phrase;
    d.appearance.accessories = d.appearance.accessories || "";
  }

  const skin = findOption("skin", slots.skin);
  if (skin && skin.phrase) {
    d.appearance = d.appearance || {};
    d.appearance.face = `${d.appearance.face || "Friendly face"} — ${skin.phrase}`;
    d.studio.skinTone = skin.label;
  }

  const top = findOption("top", slots.top);
  const bottom = findOption("bottom", slots.bottom);
  const footwear = findOption("footwear", slots.footwear);
  if (top && top.phrase || bottom && bottom.phrase || footwear && footwear.phrase) {
    d.appearance = d.appearance || {};
    const pieces = [
      top && top.phrase ? top.phrase : null,
      bottom && bottom.phrase ? bottom.phrase : null,
      footwear && footwear.phrase ? footwear.phrase : null
    ].filter(Boolean);
    d.appearance.outfit = pieces.join(", ").replace(/^wearing /i, "");
  }

  const vessel = findOption("vessel", slots.vessel);
  if (vessel && vessel.phrase) {
    d.appearance = d.appearance || {};
    d.appearance.body = vessel.phrase;
    d.appearance.hair = `None (${vessel.label.toLowerCase()} form)`;
  }

  const accent = findOption("accent", slots.accent);
  const prop = findOption("prop", slots.prop);
  if (accent && accent.phrase || prop && prop.phrase) {
    d.appearance = d.appearance || {};
    const extra = [accent && accent.phrase, prop && prop.phrase].filter(Boolean).join(", ");
    d.appearance.accessories = [d.appearance.accessories, extra].filter(Boolean).join(", ");
  }

  return d;
}

function findOption(slotKey, value) {
  if (!value || value === "keep") return null;
  const def = SLOT_DEFS[slotKey];
  return def ? def.options.find(o => o.value === value) || null : null;
}

/* Ringkasan label untuk nama/deskripsi varian */
function variantLabelSummary(slots) {
  return activeOverrides(slots)
    .map(o => o.option.label)
    .join(" · ");
}

/* Bangun item varian lengkap (siap tulis ke library) */
function makeId() {
  return "char-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
}
function buildVariantItem(parent, slots, options) {
  const o = options || {};
  const overrides = activeOverrides(slots);
  const summary = variantLabelSummary(slots) || "Custom";

  const name = (o.name || "").trim() || `${parent.name} — ${summary}`;
  const description = (o.description || "").trim() ||
    `${parent.description} Varian: ${summary}.`;

  return {
    id: o.id || makeId(),
    type: "characters",
    name,
    category: parent.category,
    subcategory: parent.subcategory || "Variant",
    description,
    thumbnail: o.thumbnail || parent.thumbnail || "",
    referenceAssets: [],
    tags: [...(parent.tags || []), o.asVariant === false ? "duplicate" : "variant"],
    prompt: {
      base: o.basePrompt || composeBasePrompt(parent, slots),
      consistency: o.consistencyPrompt || composeConsistencyPrompt(parent, slots, name)
    },
    status: o.active ? "active" : "draft",
    source: o.asVariant === false ? "custom" : "derived",
    parent: o.asVariant === false ? null : (parent.id || null),
    isFavorite: false,
    version: "1.0",
    usageCount: 0,
    lastUsedAt: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    data: applySlotsToData(parent.data, slots)
  };
}

/* Ekspor inti untuk pengujian + pemakaian modul lain */
const WOKAIStudioCore = {
  SLOT_GROUPS, SLOT_DEFS,
  slotGroupForCategory, defaultSlots, activeOverrides,
  splitClauses, clauseMatchesKeywords, splitStyleTail,
  composeBasePrompt, composeConsistencyPrompt,
  applySlotsToData, buildVariantItem, variantLabelSummary
};

if (typeof window !== "undefined") {
  window.WOKAIStudioCore = WOKAIStudioCore;
}

/* ---------------------------------------------------------
   PART 2 — DOM WIRING (hanya jalan di browser)
   --------------------------------------------------------- */
if (typeof document !== "undefined" && typeof window !== "undefined") {

  const $ = id => document.getElementById(id);
  let currentBase = null;      /* karakter dasar yang dipilih */
  let slots = {};             /* peta slot aktif untuk base tsb. */
  let thumbDataUrl = "";      /* thumbnail unggahan (data URL) */
  let manuallyEdited = { base: false, consistency: false };

  /* ---------- util UI ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  /* Thumbnail library disimpan sebagai path relatif root repo
     (assets/library/...). Halaman studio berada dua tingkat di bawah
     root, jadi path relatif perlu prefiks ../../ untuk tampil benar.
     Path absolut (http/data/blob) tidak disentuh. Nilai yang DISIMPAN
     tetap path asli — kompatibel dengan halaman Library di root. */
  function assetUrl(p) {
    if (!p) return "";
    if (/^(https?:|data:|blob:)/i.test(p)) return p;
    return "../../" + String(p).replace(/^\/+/, "");
  }

  /* Pasang gambar dengan penanganan galat (pengganti onerror inline). */
  function setImg(img, path) {
    if (!img) return;
    img.alt = "";
    img.onerror = () => { img.style.visibility = "hidden"; };
    img.src = assetUrl(path);
    if (img.complete && img.naturalWidth === 0) img.style.visibility = "hidden";
  }
  function log(msg, cls) {
    const el = $("stLog");
    el.style.display = "block";
    el.innerHTML += '<span class="' + (cls || "") + '">' + msg + '</span>\n';
    el.scrollTop = el.scrollHeight;
  }
  function clearLog() { const el = $("stLog"); el.innerHTML = ""; el.style.display = "none"; }

  function statusBadge(item) {
    if (item.source === "derived") return '<span class="badge badge-line">varian</span>';
    if (item.status === "draft") return '<span class="badge badge-draft">draft</span>';
    return "";
  }

  /* ---------- LANGKAH 1: pilih karakter dasar ---------- */
  function renderPicker() {
    const all = (window.WOKAIData ? WOKAIData.getCharacters() : []);
    const query = ($("baseSearch").value || "").toLowerCase();
    const cat = $("baseCategory").value;
    const box = $("baseGrid");
    const list = all.filter(c =>
      (!cat || c.category === cat) &&
      (!query || c.name.toLowerCase().indexOf(query) >= 0 ||
       (c.tags || []).join(" ").toLowerCase().indexOf(query) >= 0));

    $("baseCount").textContent = list.length
      ? list.length + " karakter tersedia (termasuk varian yang sudah aktif)"
      : "";

    if (!all.length) {
      box.innerHTML =
        '<div class="empty-state">' +
        "<b>Belum ada koleksi di browser ini.</b><br>" +
        "Buka halaman <a href='../../library.html'>Creative Library</a> satu kali " +
        "agar koleksi bawaan terisi, lalu kembali ke studio ini.</div>";
      return;
    }

    box.innerHTML = list.length ? "" : '<div class="empty-state">Tidak ada yang cocok dengan pencarian.</div>';
    list.forEach(c => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "pick-card" + (currentBase && currentBase.id === c.id ? " selected" : "");
      card.innerHTML =
        '<div class="pick-thumb"><img alt="">' +
        statusBadge(c) + "</div>" +
        '<div class="pick-meta"><b>' + esc(c.name) + "</b>" +
        "<small>" + esc(c.subcategory || c.category) + "</small></div>";
      card.onclick = () => selectBase(c.id);
      setImg(card.querySelector(".pick-thumb img"), c.thumbnail);
      box.appendChild(card);
    });
  }

  function selectBase(id) {
    const item = WOKAIData.getById(id);
    if (!item) return;
    currentBase = item;
    manuallyEdited = { base: false, consistency: false };
    thumbDataUrl = "";

    /* muat slot tersimpan bila karakter ini lahir di studio */
    const saved = item.data && item.data.studio;
    slots = defaultSlots(item.category);
    if (saved) {
      Object.keys(slots).forEach(k => { if (saved[k] && saved[k] !== "keep") slots[k] = saved[k]; });
    }

    $("studioCard").style.display = "block";
    $("studioTitle").textContent = "Studio — " + item.name;
    $("baseChip").innerHTML =
      "<img alt=''>" +
      "<div><b>" + esc(item.name) + "</b>" +
      "<small>" + esc(item.subcategory || "") + " · slot aktif otomatis per kategori</small></div>";
    $("studioCard").scrollIntoView({ behavior: "smooth", block: "start" });
    setImg($("baseChip").querySelector("img"), item.thumbnail);
    $("basePreview").style.visibility = "";
    setImg($("basePreview"), item.thumbnail);

    renderSlots();
    renderVariantList();
    renderPreview();
    log("Karakter dasar: " + item.name + " — atur slot di bawah, pratinjau prompt tersusun otomatis.", "dim");
  }

  /* ---------- LANGKAH 2: slot ---------- */
  function renderSlots() {
    const group = slotGroupForCategory(currentBase.category);
    const wrap = $("slotWrap");
    wrap.innerHTML = "";

    SLOT_GROUPS[group].forEach(key => {
      const def = SLOT_DEFS[key];
      const field = document.createElement("div");
      field.className = "slot-field";
      field.innerHTML =
        "<label>" + esc(def.label) + "</label>" +
        '<select data-slot="' + key + '">' +
        def.options.map(o =>
          '<option value="' + esc(o.value) + '"' + (slots[key] === o.value ? " selected" : "") + ">" +
          esc(o.label) + "</option>").join("") +
        "</select>";
      wrap.appendChild(field);
    });

    wrap.querySelectorAll("select").forEach(sel => {
      sel.addEventListener("change", () => {
        slots[sel.dataset.slot] = sel.value;
        manuallyEdited = { base: false, consistency: false };
        renderPreview();
        autoName();
      });
    });
    autoName();
  }

  function autoName() {
    if (!currentBase) return;
    const summary = variantLabelSummary(slots);
    if (summary) {
      if (!$("vName").value || $("vName").value.indexOf(currentBase.name + " —") === 0) {
        $("vName").value = currentBase.name + " — " + summary;
      }
    }
  }

  /* ---------- pratinjau prompt (editable) ---------- */
  function renderPreview() {
    if (!currentBase) return;
    if (!manuallyEdited.base) {
      $("promptBase").value = composeBasePrompt(currentBase, slots);
    }
    if (!manuallyEdited.consistency) {
      const name = $("vName").value.trim() || currentBase.name;
      $("promptConsistency").value = composeConsistencyPrompt(currentBase, slots, name);
    }
    $("thumbPreview").innerHTML = thumbDataUrl
      ? '<img src="' + thumbDataUrl + '" alt="">'
      : (currentBase.thumbnail
        ? "<img alt=''><small>masih memakai thumbnail induk — unggah gambar varian untuk menggantinya</small>"
        : "");
    if (!thumbDataUrl && currentBase.thumbnail) {
      setImg($("thumbPreview").querySelector("img"), currentBase.thumbnail);
    }
  }

  /* ---------- unggah thumbnail ---------- */
  function handleThumbFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const img = new Image();
      img.onload = () => {
        const max = 900;
        let w = img.width, h = img.height;
        if (w > max || h > max) {
          const scale = Math.min(max / w, max / h);
          w = Math.round(w * scale); h = Math.round(h * scale);
        }
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        thumbDataUrl = canvas.toDataURL("image/jpeg", 0.82);
        renderPreview();
        log("Thumbnail varian dimuat — ukuran dikompresi otomatis.", "dim");
      };
      img.onerror = () => { thumbDataUrl = dataUrl; renderPreview(); };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  /* ---------- simpan ---------- */
  function saveVariant() {
    if (!currentBase) { log("❌ Pilih karakter dasar dulu.", "err"); return; }
    if (!window.WOKAIData || typeof WOKAIData.createItem !== "function") {
      log("❌ WOKAIData.createItem tidak tersedia — perbarui assets/js/wokai-library-data.js.", "err");
      return;
    }
    if (!activeOverrides(slots).length && !thumbDataUrl &&
        $("vName").value.trim() === currentBase.name) {
      log("❌ Belum ada perubahan slot — atur minimal satu slot sebelum menyimpan.", "err");
      return;
    }

    const asVariant = $("saveMode").value === "variant";
    const name = $("vName").value.trim() || undefined;

    const item = buildVariantItem(currentBase, slots, {
      name,
      description: $("vDesc").value.trim() || undefined,
      thumbnail: thumbDataUrl || undefined,
      basePrompt: $("promptBase").value.trim() || undefined,
      consistencyPrompt: $("promptConsistency").value.trim() || undefined,
      asVariant,
      active: $("activateNow").checked
    });

    const res = WOKAIData.createItem(item);
    if (res && res.ok) {
      log("✅ Tersimpan: <b>" + esc(item.name) + "</b> (" +
        (asVariant ? "sub-karakter dari " + esc(currentBase.name) : "karakter baru mandiri") +
        ", status " + (item.status === "active" ? "aktif" : "draft") + ")", "ok");
      log("   Buka <a href='../../library.html'>Creative Library</a> untuk melihat, mengedit, atau menghapusnya.", "dim");
      renderPicker();
      renderVariantList();
    } else {
      log("❌ Gagal menyimpan: " + esc(res && res.error ? res.error : "penyimpanan penuh/gagal") +
        " — ekspor library sebagai cadangan.", "err");
    }
  }

  /* ---------- daftar varian milik base ini ---------- */
  function renderVariantList() {
    if (!currentBase) { $("variantCard").style.display = "none"; return; }
    const all = WOKAIData.getCharacters ?
      WOKAIData.getCharacters() : [];
    /* getCharacters hanya status aktif — cek juga draft via API penuh */
    const stored = (window.WOKAIData.getAllItems && WOKAIData.getAllItems()) || all;
    const children = stored.filter(i => i && i.parent === currentBase.id);

    $("variantCard").style.display = "block";
    $("variantTitle").textContent = "Varian dari " + currentBase.name;
    const box = $("variantList");

    if (!children.length) {
      box.innerHTML = '<div class="empty-state">Belum ada varian dari karakter ini.</div>';
      return;
    }

    box.innerHTML = "";
    children.forEach(v => {
      const row = document.createElement("div");
      row.className = "variant-row";
      row.innerHTML =
        "<img alt=''>" +
        '<div class="variant-meta"><b>' + esc(v.name) + "</b>" +
        "<small>" + esc(variantLabelSummary(v.data && v.data.studio ? v.data.studio : {}) || "custom") +
        " · " + (v.status === "active" ? "aktif" : "draft") + "</small></div>" +
        '<div class="variant-actions">' +
        '<button class="btn-tiny" data-act="toggle" data-id="' + esc(v.id) + '">' +
        (v.status === "active" ? "Jadikan draft" : "Aktifkan") + "</button>" +
        '<button class="btn-tiny" data-act="open" data-id="' + esc(v.id) + '">Buka di Studio</button>' +
        "</div>";
      setImg(row.querySelector("img"), v.thumbnail);
      box.appendChild(row);
    });
  }

  function variantAction(act, id) {
    if (act === "toggle") {
      const item = WOKAIData.getById(id);
      if (!item) return;
      const next = item.status === "active" ? "draft" : "active";
      const res = WOKAIData.updateItem(id, { status: next, updatedAt: new Date().toISOString() });
      if (res && res.ok) {
        log((next === "active" ? "✅ Diaktifkan" : "⏸ Ditandai draft") + " — varian kini " +
          (next === "active" ? "tampil di picker modul lain" : "disembunyikan dari modul lain sampai aktif"), "ok");
        renderVariantList(); renderPicker();
      } else log("❌ Gagal memperbarui status.", "err");
    } else if (act === "open") {
      selectBase(id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  /* ---------- pemasangan event (aman CSP — tanpa inline) ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    $("baseSearch").addEventListener("input", renderPicker);
    $("baseCategory").addEventListener("change", renderPicker);
    $("thumbFile").addEventListener("change", e => {
      handleThumbFile(e.target.files && e.target.files[0]);
      e.target.value = "";
    });
    $("promptBase").addEventListener("input", () => { manuallyEdited.base = true; });
    $("promptConsistency").addEventListener("input", () => { manuallyEdited.consistency = true; });
    $("recompose").addEventListener("click", () => {
      manuallyEdited = { base: false, consistency: false };
      renderPreview();
      log("Prompt disusun ulang dari slot aktif.", "dim");
    });
    $("saveBtn").addEventListener("click", saveVariant);
    $("variantList").addEventListener("click", e => {
      const btn = e.target.closest("button[data-act]");
      if (btn) variantAction(btn.dataset.act, btn.dataset.id);
    });
    renderPicker();
    seedLibrary();
  });

  /* Koleksi bawaan hanya diisi oleh engine Library. Bila browser ini
     belum punya karakter, muat halaman Library tersembunyi sekali. */
  function seedLibrary() {
    if (!window.WOKAIData || WOKAIData.getCharacters().length) return;
    const frame = document.createElement("iframe");
    frame.hidden = true;
    frame.onload = () => { WOKAIData.refresh(); renderPicker(); frame.remove(); };
    frame.src = "../../library.html";
    document.body.appendChild(frame);
  }
}
