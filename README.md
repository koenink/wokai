# WOKAI — AI Creative Studio

WOKAI adalah workspace AI Creative Studio dengan **6 modul utama dan 54 submodul** — mencakup video, image, audio, post-production, content intelligence, dan content automation.

Status saat ini: dashboard workspace, **Creative Library (v2.3)**, **Asset Studio**, **Character Studio**, dan modul pertama **Video Generator** sudah berjalan. Lima modul lainnya masih placeholder di dashboard.

## Prinsip arsitektur

WOKAI dibangun di atas pemisahan peran yang tegas:

| Lapisan | Peran | Penyimpanan |
|---|---|---|
| **Creative Library** | *Generation directives* — apa yang **dikatakan ke AI** (prompt, identitas, konsistensi) | `wokai_creative_library_v2` (LocalStorage) |
| **Assets** | *Material compositing* — apa yang **ditempel ke hasil** (font, stiker, overlay, ikon) | `wokai_asset_favs` (favorit) + pack built-in |
| **Motion Vocabulary** | *Kosakata gerak bersama* — memberi makan field library & preset animasi, bukan koleksi tersendiri | tanpa state (modul murni) |
| **Modul tool** | Konsumen kedua lapisan di atas via API (`WOKAILibrary`, `WOKAIData`, `WOKAI_MOTION`) | per modul |

Aturan turunan yang dijaga:

- **Karakter = SIAPA** (identitas), **Visual Template = TAMPILAN BAGAIMANA** (gaya render). Gaya seperti "ghibli" hanya deskriptor atribut, bukan nama studio.
- **Varian = salinan material + garis keturunan** (`parent`, `source: "derived"`), bukan pewarisan runtime.
- **Library ↔ Project terpisah** — project menyimpan ID + versi (snapshot); perubahan library tidak mengubah proyek lama.
- **Modul ditentukan oleh proses produksi dan jenis output**, bukan genre, platform, atau gaya — itu semua jadi parameter (Universal Parameter System).
- Landing page tidak mengunci pilihan teknologi AI atau provider.

## Struktur modul & status

| # | Modul | Submodul | Status |
|---|---|---|---|
| 1 | **Video Generator** | 14 | ✅ Berjalan (AI Director Brief + Video Model Prompts per klip, integrasi Creative Library, storyboard, metadata & SEO, project timeline) |
| 2 | Image Generator | 10 | ⬜ Placeholder (kartu dashboard) |
| 3 | Audio Generator | 6 | ⬜ Placeholder |
| 4 | Video Editing & Post-Production | 10 | ⬜ Placeholder |
| 5 | Content Intelligence | 8 | ⬜ Placeholder |
| 6 | Content Automation | 6 | ⬜ Placeholder |

<details>
<summary>Daftar lengkap 54 submodul</summary>

### 1. Video Generator — 14 submodul
1. Video Affiliate & Product Promotion · 2. Video Advertising & Commercial · 3. Video Storytelling & Drama · 4. Video Animation · 5. Video Cinematic & Action · 6. Video Podcast & Interview · 7. Video Education & Explainer · 8. Video News & Documentary · 9. Video ASMR & Timelapse · 10. Video Fashion & Lifestyle · 11. Video Avatar & Talking Object · 12. Video Music & Visualizer · 13. Video Special Effects & Transformation · 14. Video Virtual Tour & Interactive

### 2. Image Generator — 10 submodul
1. Character & Model Generator · 2. Product Image & Mockup · 3. Fashion & Virtual Try-On · 4. Studio & Lifestyle Photography · 5. Poster & Thumbnail · 6. Infographic & Social Media Design · 7. 3D Image & Illustration · 8. Logo & Brand Identity · 9. Presentation & Carousel · 10. Photo Restoration & Enhancement

### 3. Audio Generator — 6 submodul
1. Voice Over & Text-to-Speech · 2. Voice Cloning & Voice Acting · 3. Music & Song Generator · 4. Sound Effect Generator · 5. Audio Dubbing & Translation · 6. Audio Enhancement

### 4. Video Editing & Post-Production — 10 submodul
1. AI Video Editing Assistant · 2. Video Cutter & Reframing · 3. Subtitle & Translation · 4. Lip Sync & Audio Synchronization · 5. Background Replacement & Green Screen · 6. Character Consistency · 7. Upscale & Video Enhancement · 8. Color Grading & Stabilization · 9. Slow Motion & Interpolation · 10. Watermark & Branding

### 5. Content Intelligence — 8 submodul
1. Viral Trend & Prompt Finder · 2. Content Idea & Calendar · 3. Hook & Script Generator · 4. Competitor Analyzer · 5. Video & Image Reference Analyzer · 6. Reverse Prompt Engineering · 7. Content Repurposing · 8. Content Performance Analyzer

### 6. Content Automation — 6 submodul
1. Bulk Prompt Generator · 2. Batch Image & Video Generator · 3. Multi-Platform Content Planner · 4. Multi-Account Content Manager · 5. Auto Caption & Hashtag · 6. AI Workflow Automation
</details>

### Universal Parameter System

Parameter fields adalah blok reusable, bukan modul tambahan. Tiap submodul mengombinasikan field bersama dengan field khusus dan conditional fields: Basic (title, objective) · Content (theme, niche, genre) · Audience · Subject (character, product) · Visual (style, color, lighting) · Camera · Audio · Script (hook, narration, CTA) · Scene · Platform · Output (aspect ratio, resolution) · Advanced (negative prompt, reference, seed).

## Creative Library (Library Core v2.3)

Pusat koleksi *generation directives* yang dipakai ulang oleh seluruh modul. **451 item built-in**.

### Empat tipe koleksi

| Tipe | Fungsi | Seed | Kategori |
|---|---|---|---|
| **Characters** | siapa yang tampil | 34 | Human, Presenter, UGC Creator, Mascot, Animal, Fantasy, Robot, Talking Object, Animation, Historical |
| **Environments** | di mana adegan berlangsung | 26 | Home & Interior, Office & Business, Studio, Commercial, City & Urban, Nature, Historical, Fantasy, Futuristic, Product Backdrop |
| **Story Templates** | bagaimana cerita berkembang | 370 | Product Story, Problem & Solution, Review, Unboxing, Emotional, Mystery, Education, Documentary, Entertainment, Advertising |
| **Visual Templates** | bagaimana tampilannya | 21 | Commercial, UGC, Cinematic, Minimalist, Social Media, Documentary, Explainer, Animation, Fashion, Experimental |

### L2 — field konsistensi (v2.2)

Karakter membawa tiga jangkar konsistensi level-2:

- **`formType`** — bentuk render (9 pilihan: live-action, 2D flat vector, 2D anime, 3D stylized, claymation, cutout puppet, paper craft, watercolor, pixel art)
- **`colorPalette`** — palet warna identitas
- **`motionRange`** — kosakata gerak terkendali (dari `WOKAI_MOTION` family `actor`)

Dari field ini, detail karakter men-generate otomatis **Walk-Cycle Prompt** dan **Pose-Sheet Prompt** (bisa dicopy, juga via API). Backfill otomatis untuk instalasi lama — hanya mengisi field kosong, tidak pernah menimpa suntingan pengguna.

### Keluarga varian (v2.2)

Varian buatan Character Studio tergrup: sortir **"Variant families grouped"**, badge `◇ varian dari X` / `◇ N varian` di kartu, dan bagian **Variant Family** bertaut dua arah di modal detail.

### Motion Vocabulary (v2.3)

`assets/js/wokai-motion.js` → `window.WOKAI_MOTION` — satu sumber kosakata gerak, **bukan koleksi tersendiri**:

| Family | Jumlah | Mengisi |
|---|---|---|
| `camera` | 12 | field `camera` Visual Template → prompt Video Generator |
| `transition` | 10 | field `transition` / `editingRhythm` Visual Template |
| `actor` | 16 | field `motionRange` karakter (L2) — termasuk kata kerja produk: hold-product, rotate-product, unbox, present-to-camera |
| `element` | 12 | preset animasi Asset Studio (pop, slide, bounce, typing…) |

Tiap verb: `value` (ID stabil) · `label` (UI Indonesia) · `prompt` (frasa Inggris untuk AI). Field library tetap teks bebas — editor hanya menyarankan lewat datalist.

### Sistem seed — satu sumber

Semua seed hidup di **satu array** `window.WOKAI_SEED_DATA` (library.js). Seed pack adalah script mandiri yang menempel ke array itu:

- `wokai-seed-pack-02.js` — 10 karakter (stickman 2D/3D, painted anime, talking objects, claymation, wayang-inspired) + 6 visual template animation
- `wokai-seed-id.js` — koleksi Indonesia: 4 karakter (Mbak Rani, Mas Bayu, Bu Sari, Dika) + 6 lingkungan + 12 visual template
- `wokai-seed-story-pack-01.js` — **Story Pack 01: 340 story template** = 34 karakter × 10 format (micro hard-sell 15s, seamless loop, cliffhanger series, POV, reaction review, micro lesson, silent satisfying process, mini brand story, relatable fix, first look) — setiap karakter dapat satu template di tiap kategori story; topik per karakter ditulis tangan di `tools/gen-story-pack.js`, pairing tersimpan di `data.extra.characterId` + tag `for:<charId>`, thumbnail kartu SVG prosedural via `tools/gen-story-thumbs.js`

Mekanisme `seededIds`: item built-in baru ditambahkan otomatis sekali; yang sengaja dihapus pengguna tidak muncul kembali.

### Struktur data universal (v2)

Semua item punya common fields: `id, type, name` · `category, subcategory, description` · `thumbnail, referenceAssets` (typed views: front, side, 45°, rear, full body, expression, **walk cycle, pose sheet**, dst.) · `prompt { base, consistency }` · `status` (active/draft/archived) · `source` (builtin/custom/imported) · `parent` (garis keturunan varian) · `isFavorite, usageCount, lastUsedAt` · `version, createdAt, updatedAt` · `data` (field khusus per tipe).

### API untuk modul lain

```js
// Halaman Library (engine penuh)
WOKAILibrary.getAll() / getByType(t) / getById(id)
WOKAILibrary.getSelected() / getSelectedRefs()     // snapshot { id, version }
WOKAILibrary.getCreativeConfig()                   // { characters, environments, story, visual }
WOKAILibrary.select(id)
WOKAILibrary.generateBasePrompt(item)
WOKAILibrary.generateConsistencyPrompt(item)
WOKAILibrary.buildWalkCyclePrompt(item)            // v2.2
WOKAILibrary.buildPoseSheetPrompt(item)            // v2.2

// Halaman tool (kontrak ringan, tanpa engine Library)
WOKAIData.getCharacters() / getEnvironments() / getStories() / getVisualTemplates()
WOKAIData.getById(id) / characterPromptLine(id)    // base + consistency + jangkar L2
WOKAIData.getSeedById(id)                          // akses read-only seed source
WOKAIData.getCreativeConfig() / toggleSelection(id) / removeFromSelection(id)
WOKAIData.createItem(item) / updateItem(id, patch) / deleteItem(id) / getAllItems()

// Kosakata gerak (dimuat sebelum library.js)
WOKAI_MOTION.verbs(family) / values(family) / verb(family, value)
WOKAI_MOTION.prompt(family, value) / promptLine(family, list)

// Seed source
WOKAI_SEED.all() / byId(id) / formTypes() / motionVocab() / enrichL2()

// Penyimpanan gambar besar + prompt standar lintas modul
// ⚠ TERWIRE (2027-01-02): dimuat di library.html + halaman tool
//    (Video Generator, Character Studio); ekspor menghidupkan pointer
//    "idb:…" menjadi data-URL agar file ekspor tetap portabel
WOKAIStore.save(key, value) / parse(raw)           // gambar → IndexedDB otomatis
WOKAIStore.prompts(item)                           // { image, video, voice } prompt per item
```

## Asset Studio

Koleksi **material compositing** — dirender canvas, diekspor PNG, ditempel di editing. Terpisah dari library by design (lihat prinsip arsitektur).

Isi saat ini — **2.468 asset built-in**:

| Tab | Jumlah | Sumber |
|---|---|---|
| Gaya teks | 20 preset (font + efek) | definisi inline |
| Font | 24 (Google Fonts, dimuat daring) | definisi inline |
| Overlay | 20 resep prosedural (vignette, grain, polaroid, bokeh…) | definisi inline |
| Caption | 10 preset gaya subtitle/karaoke (ekspor full-frame 9:16/1:1/2:3) | definisi inline |
| Anotasi & Badge | 19 (panah, lingkaran sorot, sensor, progress; DISKON/GRATIS/COD/BEST SELLER/FLASH SALE) | definisi inline |
| Ikon | 2.256 SVG (2.237 Lucide + 19 brand Simple Icons CC0) — kategori otomatis + alias pencarian Indonesia | `assets/js/wokai-assets.js` + `wokai-assets-brands.js` |
| Stiker | 83 (Fluent Emoji) — alias pencarian Indonesia | `assets/js/wokai-assets.js` |
| Audio SFX | 36 WAV prosedural — transisi · UI · penekanan · suasana | `tools/gen-sfx.js` → `assets/audio/sfx/` |

Fitur: preview live di canvas dengan teks/warna/ukuran kustom, favorit (LocalStorage), ekspor PNG transparan; tab Audio SFX memutar preview (`<audio>`) dan mengunduh WAV. Lisensi tercatat di `assets/ASSET-LICENSES.md`.

### Pack registry & tier

Semua koleksi terdaftar sebagai **pack** — unit komersial + lisensi + versi —
lewat `assets/js/wokai-packs.js` (`window.WOKAIPacks`). Item membawa
`tier` (`free`/`pro`, default free) + `packId`; Library menampilkan badge PRO
dan filter tier; manifest deklaratif ada di `assets/packs.json`, spesifikasi
di `assets/PACK-SPEC.md`. Saat membership aktif, enforcement ada di server —
tier di klien hanya label + penyaringan. Semua pack saat ini free.

**Rencana Asset Studio v2:** impor asset sendiri (font/stiker PNG/overlay), kontrak storage sendiri (`wokai_assets_v1`), preset animasi elemen dari `WOKAI_MOTION.element`, pecah `wokai-assets.js` (792KB) menjadi pack per kategori (pola seed pack), ID stabil + project refs campuran.

## Character Studio — Variant Tool

Tool membuat varian karakter tanpa menyentuh kode: pilih karakter dasar, ubah aksesoris kepala, pakaian, warna kulit, atau ganti objek (benda berbicara), lalu simpan sebagai **sub-karakter (varian)** atau **karakter baru mandiri**.

- **Varian = salinan material penuh + garis keturunan** (`parent`, `source: "derived"`) — snapshot proyek dan `seededIds` tidak tersentuh.
- **Slot = kosakata terkendali** — prompt base dan jangkar konsistensi disusun ulang otomatis dari slot aktif; tetap bisa diedit manual.
- **Jangkar konsistensi regenerated** — jangkar induk yang bentrok dengan slot otomatis dibuang, diganti jangkar slot baru.
- **Skema ganda** — slot ditulis ke field terstruktur (kompatibel editor Library) *dan* `data.studio` (bisa dibuka ulang di studio).
- **Status draft** — varian tanpa thumbnail bisa disimpan draft; tidak tampil di picker modul lain sampai aktif.
- Gaya render tetap milik Visual Template — studio hanya mengubah identitas.

API: `window.WOKAIStudioCore` (composeBasePrompt, composeConsistencyPrompt, buildVariantItem, SLOT_DEFS, dst.).

## File saat ini

```
index.html                    — login
home.html                     — dashboard workspace (6 kartu modul; 5 placeholder)
library.html                  — Creative Library v2.3
landing.htm                   — arsip landing page lama (tidak dipakai)
assets/js/wokai-packs.js      — pack registry: tier (free/pro) + metadata pack (dimuat paling awal)
assets/js/library.js          — engine Library v2.3
assets/js/wokai-motion.js     — kosakata gerak (4 keluarga)
assets/js/wokai-seed-pack-02.js — seed pack ekspansi (menempel ke WOKAI_SEED_DATA)
assets/js/wokai-seed-id.js    — seed pack koleksi Indonesia
assets/js/wokai-seed-story-pack-01.js — Story Pack 01: 340 story template per karakter (34×10 format)
tools/gen-story-pack.js       — generator Story Pack 01 (blueprint 10 format + persona 34 karakter; node tools/gen-story-pack.js)
assets/js/wokai-library-data.js — kontrak data ringan untuk modul tool (read + write API)
assets/js/wokai-store.js      — IndexedDB untuk gambar besar + prompt standar lintas modul (TERWIRE: Library + Video Generator + Character Studio; gambar pindah ke IndexedDB, localStorage hanya pointer "idb:…")
assets/js/wokai-assets.js     — 2.320 SVG ikon + stiker untuk Asset Studio
assets/js/wokai-assets-brands.js — 19 logo brand Simple Icons CC0 (digenerate tools/fetch-brands.js)
tools/fetch-brands.js         — pengambil logo brand dari Simple Icons CDN (butuh internet)
assets/audio/sfx/             — 36 SFX WAV (pack sfx-starter-01)
assets/audio/sfx-index.js     — index SFX (window.WOKAI_SFX; digenerate tools/gen-sfx.js)
assets/packs.json             — manifest deklaratif seluruh pack
assets/PACK-SPEC.md           — spesifikasi pack (field, tier, lisensi, layout)
tools/gen-sfx.js              — generator SFX prosedural (deterministik; node tools/gen-sfx.js)
assets/css/                   — main.css, library.css
assets/library/<tipe>/        — media koleksi (thumbnail 800×458 per item)
modules/video-generator/      — modul Video Generator (AI Director flow)
modules/character-studio/     — Character Studio (variant tool)
modules/asset-studio/         — Asset Studio (material compositing + tab Audio SFX)
```

## Kesiapan data untuk 6 domain

Library dan asset discanning ulang terhadap visi lintas-domain (bukan hanya video):

| Domain | Kesiapan | Yang sudah ada | Yang belum |
|---|---|---|---|
| **Video** | ✅ Penuh | `getCreativeConfig()` → prompt per klip; karakter + environment bergilir per scene; visual template style/lighting/palette/camera | AI Director / Chat AI Bridge (Phase 7 penuh) |
| **Image** | ✅ Data siap | `formType` + `colorPalette` + `fixedFeatures` = jangkar identitas gambar; `WOKAIStore.prompts(item).image` sudah menghasilkan prompt image per item (store sudah terwire); reference views (front/side/45°) untuk konsistensi sudut | modul tool Image Generator |
| **Audio** | 🔶 Sebagian | profil voice per karakter (quality/accent/tempo/intonation); `WOKAIStore.prompts(item).voice` siap untuk TTS (store sudah terwire) | belum ada tipe koleksi *voice preset* mandiri — keputusan: tambah tipe library ke-5 (`audio-templates`) saat modul audio mulai, karena voice preset = generation directive |
| **Post-production** | ✅ Data siap | referenceAssets (character sheet: front/side/45°/rear/walk-cycle/pose-sheet) untuk Character Consistency; visual template `colorPalette`/`lighting` untuk Color Grading; kosakata `transition` untuk editing | modul tool Editing |
| **Content Intelligence** | ✅ Data siap | story templates (hook/narrative/scene sequence) sebagai korpus analisis; `WOKAIData` read API untuk semua analyzer | modul tool Content Intelligence |
| **Automation** | ✅ Data siap | semua API stateless dan berbasis LocalStorage — batch/bulk tinggal iterasi `getCreativeConfig()` + `WOKAIStore.prompts()` | modul tool Automation; bulk queue |

Kesimpulan scan: **model data tidak menjadi penghambat** untuk kelima domain berikutnya — jangkar identitas (L2), kosakata gerak, prompt standar lintas modul, dan API konsumsi sudah ada. Yang tersisa adalah membangun modul tool-nya.

## Status

- [x] Struktur 6 modul utama + daftar 54 submodul
- [x] Dashboard workspace
- [x] Creative Library — Library Core (universal data structure, reference assets, versioning, import/export, self-heal storage)
- [x] Seed lengkap 451 item: 34 characters + 26 environments + 370 stories + 21 visual templates (base + Seed Pack 02 + Seed Pack Indonesia + **Story Pack 01**); thumbnail item lama lengkap — 340 item Story Pack 01 memakai kartu SVG prosedural (`tools/gen-story-thumbs.js`, palet per kategori + monogram per format)
- [x] L2 Consistency (v2.2) — formType/colorPalette/motionRange + Walk-Cycle & Pose-Sheet prompt + keluarga varian tergrup + backfill otomatis
- [x] Motion Vocabulary (v2.3) — satu sumber kosakata gerak 4 keluarga, datalist editor, kompatibel data lama
- [x] Satu sumber seed `window.WOKAI_SEED_DATA` — seed pack menempel, duplikat `wokai-seed.js` dihapus
- [x] Character Studio — variant tool (slot terkendali, prompt regenerated, sub-karakter/karakter baru, draft)
- [x] Video Generator — AI Director Brief + Video Model Prompts per klip + integrasi Creative Library + metadata & SEO + project timeline
- [x] Asset Studio — 2.420 material built-in (gaya teks, font, overlay, ikon, stiker, SFX) dengan preview canvas & ekspor PNG
- [x] Pack registry + tier — `WOKAIPacks` (free/pro), `tier`+`packId` selamat di storage (normalizeItem), badge PRO + filter tier di Library, manifest `assets/packs.json`, spec `assets/PACK-SPEC.md`
- [x] SFX Starter Pack (`sfx-starter-01`, free) — 36 efek suara prosedural WAV 44.1 kHz + tab Audio SFX di Asset Studio (preview & unduh)
- [x] WOKAIStore — **TERWIRE (2027-01-02)**: dimuat di library.html + halaman tool; upload gambar otomatis dipindah ke IndexedDB (localStorage hanya pointer "idb:…", kuota ~5 MB tidak lagi terpakai gambar), init menunggu `store.ready`, `exportLibrary` menghidupkan pointer jadi data-URL agar ekspor portabel; prompt standar image/video/voice via `WOKAIStore.prompts()`
- [ ] Asset Studio v2 — impor asset sendiri, preset animasi elemen, pack split, ID stabil + project refs
- [ ] L3 — pipeline konsistensi via reference assets (sheet sebagai referensi generasi)
- [ ] Modul Image Generator (10 submodul)
- [ ] Modul Audio Generator + keputusan tipe `audio-templates`
- [ ] Modul Video Editing & Post-Production
- [ ] Modul Content Intelligence
- [ ] Modul Content Automation
- [ ] AI Director / Chat AI Bridge integration (Phase 7 penuh)
- [ ] Cloud & membership (database, user-owned library, tenant isolation)
