# WOKAI — TODO & Temuan Review

Update: 2027-01-02 · Sumber: audit aset + review-2 library/assets + analisis story template.
Prinsip pembagian: **A = fokus sekarang (library & assets)** · **B = ditunda sampai tool dibangun 1-per-1** · **C = log selesai**.

---

## A. Fokus sekarang — Library & Assets

- [~] **A1 · Ekspansi story template — BATCH 1 SELESAI 2027-01-02.**
  `story-pack-01` (`assets/js/wokai-seed-story-pack-01.js`, digenerate
  `tools/gen-story-pack.js`): **340 template = 34 karakter × 10 format** —
  satu template per karakter di TIAP kategori story (advertising,
  entertainment, mystery, emotional, review, education, documentary,
  product-story, problem-solution, unboxing). 10 format = 10 struktur scene
  berbeda (micro hard-sell 15s, seamless loop, cliffhanger series, POV,
  reaction review, micro lesson, silent satisfying process, mini brand story,
  relatable fix, first look). Topik per karakter ditulis tangan; pairing via
  `data.extra.characterId` + tag `for:<charId>`. Thumbnail SELESAI: 340 kartu
  SVG prosedural (`tools/gen-story-thumbs.js`, 493 KB; palet per kategori,
  monogram per format). Kandidat Pro berikutnya: pack serialisasi &
  vertikal Indonesia.
- [x] **A2 · SELESAI 2027-01-02 — Wire `wokai-store.js` (IndexedDB).**
  Dimuat di `library.html` + halaman tool (Video Generator, Character Studio)
  sebelum konsumennya; init Library menunggu `store.ready`;
  `saveData()`/`writeItems()` menyimpan lewat store (data-URL gambar →
  IndexedDB, localStorage hanya pointer `idb:…` — kuota ~5 MB bebas gambar);
  load & `WOKAIData` menghidupkan pointer saat membaca;
  `exportLibrary()` menghidupkan pointer jadi data-URL agar ekspor portabel.
  Terverifikasi roundtrip nyata via shim IndexedDB (save → reload → parse).
- [ ] **A3 · Isi referenceAssets karakter prioritas** (10–15 karakter; sheet
  front/side/45°/walk-cycle/pose-sheet). UI editor & prompt builder sudah ada;
  yang kurang hanya kontennya. Setelah A2.
- [ ] **A4 · Backsound / bed musik pack** (±10 track loopable 15–30 s).
  Lisensi wajib aman-komersial end-user: generate in-house atau CC0 murni.
  SFX sudah beres (36), bed musik masih kosong.
- [ ] **A5 · Background + end-card/CTA prosedural** di Asset Studio
  (gradient, mesh, rays, end-card "FOLLOW PART 2", "LINK DI BIO"; sadar rasio).
- [ ] **A6 · Provenance 111 thumbnail library** → catat di ASSET-LICENSES.md
  (kepatuhan membership; saat ini tidak terdokumentasi sama sekali).
- [ ] **A7 · Alias pencarian Indonesia + kategori ikon/stiker.** Saat ini hanya
  nama Inggris (Lucide/Fluent) — "belanja" tidak menemukan "shopping-cart".
  Sekalian grouping kategori untuk 2.237 ikon + brand icons medsos/marketplace
  (Simple Icons, CC0).
- [ ] **A8 · Caption/subtitle style preset** (karaoke word-by-word, pop-up per
  kata, bold putih stroke hitam) — jalur tanpa-LLM, roadmap ala StoryTELL.
- [ ] **A9 · Stiker anotasi + badge promosi prosedural** (panah, lingkaran
  sorot, sensor; DISKON/COD/GRATIS/BEST SELLER).
- [ ] **A10 · Perbaikan kecil:** WYSIWYG tab Gaya teks (preview 400×200 = 2:1
  vs ekspor 1600×500 = 3,2:1) · search library ikut mengindeks `prompt.base` ·
  hapus artefak `README.txt` + dead file `assets/js/wokai-seed.js` (95 KB) ·
  rapikan format string `duration` story (9 variasi tidak konsisten) ·
  kosongkan `data.extra` env yang tidak terpakai.
- [ ] **A11 · Ekspansi koleksi Indonesia** (karakter seller/ojol/pedagang,
  env warung/pasar/gang/sawah, visual grading lokal) — kandidat kuat pack Pro
  pertama bersama serialisasi story.
- [ ] **A12 · Pack split `wokai-assets.js`** (792 KB) — wajib sebelum
  menambah kategori aset baru (pola PACK-SPEC).
- [ ] **A13 · Font body/subtitle + self-host woff2** (Inter, Poppins 500,
  Nunito; offline & ekspor deterministik).

## B. Ditunda — menunggu tool dibangun 1-per-1

- [ ] **B1 · [Video Generator]** `makeClipPrompt` belum memakai field kaya
  environment (atmosphere/lighting/composition/cameraGuidance) dan visual
  template (composition/camera/transition/motion); `prompt.consistency`
  kosong di 77/111 item (semua env/story/visual) — auto-consistency env/visual
  saat relevan. Kualitas output inti prompt generator; kerjakan saat modul
  video diseriusi.
- [ ] **B2 · [Video Generator]** AI Director / Chat AI Bridge integration.
- [ ] **B3 · [Audio Generator]** Tipe library ke-5 `audio-templates` (voice
  preset, music style preset, SFX direction) — fondasi `data.voice` 34/34
  sudah siap.
- [ ] **B4 · [SFX Studio]** Impor audio user sendiri (mis. hasil unduhan
  myinstans) → IndexedDB lokal user; pindah ke user dashboard. Lisensi
  menjadi tanggung jawab user; produk tetap bersih.
- [ ] **B5 · [Character Studio]** Pindah ke user dashboard.
- [ ] **B6 · [Post-Production]** LUT/grading preset sebagai directive visual.
- [ ] **B7 · [Semua tool]** Preset terkurasi per 54 submodul (pipeline konten
  = nilai membership).

## C. Selesai (log)

- 2027-01-02 · **A1 thumbnail + A2 store wiring** — 340 kartu SVG prosedural
  (`tools/gen-story-thumbs.js`) + `wokai-store.js` terwire penuh (Library,
  Video Generator, Character Studio): gambar → IndexedDB, ekspor portabel.
- 2027-01-02 · **Story Pack 01** `story-pack-01` — 340 story template
  (34 karakter × 10 format; tiap karakter punya 1 template di tiap kategori
  story), generator `tools/gen-story-pack.js` (deterministik), wiring
  `library.html` + `packs.json` + README. Total library kini 451 item
  (34 char + 26 env + 370 story + 21 visual).
- 2027-01-02 · **SFX Starter Pack** `sfx-starter-01` — 36 SFX WAV prosedural
  (transisi/UI/penekanan/suasana), generator `tools/gen-sfx.js` (deterministik,
  royalty-free), tab Audio SFX di Asset Studio (preview + unduh + favorit).
- 2027-01-02 · **Pack registry + tier** — `wokai-packs.js` (`WOKAIPacks`),
  `tier`+`packId` pada 111 item (passthrough `normalizeItem`), badge PRO +
  filter tier Library, manifest `assets/packs.json`, spec `assets/PACK-SPEC.md`.
  Terverifikasi 21 tes otomatis.
- 2027-01-02 · Audit aset + review-2 library (laporan lengkap di arsip sesi
  kerja) — mendasari daftar A/B di atas.
