# WOKAI — AI Creative Studio

WOKAI adalah workspace AI Creative Studio dengan enam modul utama dan 54 submodul. Saat ini repository berisi dashboard workspace, Creative Library, dan modul pertama Video Generator.

## Struktur modul

### 1. Video Generator — 14 submodul
1. Video Affiliate & Product Promotion
2. Video Advertising & Commercial
3. Video Storytelling & Drama
4. Video Animation
5. Video Cinematic & Action
6. Video Podcast & Interview
7. Video Education & Explainer
8. Video News & Documentary
9. Video ASMR & Timelapse
10. Video Fashion & Lifestyle
11. Video Avatar & Talking Object
12. Video Music & Visualizer
13. Video Special Effects & Transformation
14. Video Virtual Tour & Interactive

### 2. Image Generator — 10 submodul
1. Character & Model Generator
2. Product Image & Mockup
3. Fashion & Virtual Try-On
4. Studio & Lifestyle Photography
5. Poster & Thumbnail
6. Infographic & Social Media Design
7. 3D Image & Illustration
8. Logo & Brand Identity
9. Presentation & Carousel
10. Photo Restoration & Enhancement

### 3. Audio Generator — 6 submodul
1. Voice Over & Text-to-Speech
2. Voice Cloning & Voice Acting
3. Music & Song Generator
4. Sound Effect Generator
5. Audio Dubbing & Translation
6. Audio Enhancement

### 4. Video Editing & Post-Production — 10 submodul
1. AI Video Editing Assistant
2. Video Cutter & Reframing
3. Subtitle & Translation
4. Lip Sync & Audio Synchronization
5. Background Replacement & Green Screen
6. Character Consistency
7. Upscale & Video Enhancement
8. Color Grading & Stabilization
9. Slow Motion & Interpolation
10. Watermark & Branding

### 5. Content Intelligence — 8 submodul
1. Viral Trend & Prompt Finder
2. Content Idea & Calendar
3. Hook & Script Generator
4. Competitor Analyzer
5. Video & Image Reference Analyzer
6. Reverse Prompt Engineering
7. Content Repurposing
8. Content Performance Analyzer

### 6. Content Automation — 6 submodul
1. Bulk Prompt Generator
2. Batch Image & Video Generator
3. Multi-Platform Content Planner
4. Multi-Account Content Manager
5. Auto Caption & Hashtag
6. AI Workflow Automation

## Universal Parameter System

Parameter fields are reusable building blocks, not additional modules. Each submodule can combine shared fields with its own specialized and conditional fields.

| Group | Example fields |
|---|---|
| Basic | Title, objective, description |
| Content | Theme, niche, genre, topic |
| Audience | Target audience, age, language |
| Subject | Character, product, object |
| Visual | Style, color, lighting |
| Camera | Angle, shot, movement |
| Audio | Voice, music, sound effect |
| Script | Hook, narration, dialogue, CTA |
| Scene | Scene count, duration, sequence |
| Platform | TikTok, Instagram, YouTube |
| Output | Aspect ratio, resolution, format, duration |
| Advanced | Negative prompt, reference, seed |

### Prinsip arsitektur
- Modul ditentukan oleh proses produksi dan jenis output, bukan genre, platform, atau gaya.
- Genre, platform, fashion type, voice mode, visual style, dan content type adalah parameter/field.
- Universal Parameter System menyediakan field reusable.
- Setiap submodul tetap memiliki parameter khusus dan conditional fields.
- Landing page tidak mengunci pilihan teknologi AI atau provider.

## Creative Library

Creative Library adalah pusat koleksi aset kreatif yang dapat digunakan berulang kali oleh seluruh modul WOKAI (Video Generator, Image Generator, Audio Generator, Editing, Content Intelligence, Content Automation).

Empat kategori:

1. **Character Library** — siapa yang tampil. Kategori: Human, Presenter, UGC Creator, Mascot, Animal, Fantasy, Robot, Talking Object, Animation, Historical. Koleksi awal: 20 karakter.
2. **Environment Library** — di mana adegan berlangsung. Kategori: Home & Interior, Office & Business, Studio, Commercial, City & Urban, Nature, Historical, Fantasy, Futuristic, Product Backdrop.
3. **Story Template Library** — bagaimana cerita berkembang. Kategori: Product Story, Problem & Solution, Review, Unboxing, Emotional, Mystery, Education, Documentary, Entertainment, Advertising.
4. **Visual Template Library** — bagaimana tampilannya. Kategori: Commercial, UGC, Cinematic, Minimalist, Social Media, Documentary, Explainer, Animation, Fashion, Experimental.

### Universal data structure (v2)

Semua item, apa pun jenisnya, memiliki common fields:

| Field | Fungsi |
|---|---|
| id, type, name | Identitas |
| category, subcategory, description | Klasifikasi |
| thumbnail, referenceAssets | Preview dan referensi (typed view: front, side, 45°, rear, full body, expression, dst.) |
| prompt { base, consistency } | Prompt utama dan consistency prompt |
| status | active / draft / archived |
| source | built-in / custom / imported |
| isFavorite, usageCount, lastUsedAt | Favorit dan riwayat penggunaan |
| version, createdAt, updatedAt | Versioning dan audit |
| data | Field khusus per jenis (profil karakter, atmosfer environment, scene sequence story, visual direction) |

Prinsip yang dijaga:

- Visual-first — pengguna melihat preview sebelum memilih.
- Reusable dan composable — empat library bisa dikombinasikan menjadi satu Creative Configuration.
- Library dan Project terpisah — project menyimpan ID + versi (snapshot), sehingga perubahan library tidak otomatis mengubah proyek lama.
- AI-ready — data tersusun agar bisa diteruskan ke AI Director atau Chat AI Bridge.

### API untuk modul lain

```js
WOKAILibrary.getAll()               // seluruh koleksi
WOKAILibrary.getByType("characters")
WOKAILibrary.getById("char-001")
WOKAILibrary.getSelected()           // item terpilih untuk project
WOKAILibrary.getSelectedRefs()      // { id, version } snapshot
WOKAILibrary.getCreativeConfig()    // { characters, environments, story, visual }
WOKAILibrary.select(id)
WOKAILibrary.generateBasePrompt(item)
WOKAILibrary.generateConsistencyPrompt(item)
```

## File saat ini

- `index.html` — halaman login.
- `home.html` — dashboard workspace.
- `library.html` — Creative Library (dashboard statistik, kartu koleksi, search & filter, detail modal, editor profil per jenis, reference assets, prompt generator, import/export JSON, project selection).
- `assets/js/library.js` — engine Creative Library v2.0 (LocalStorage, migrasi otomatis dari data prototype v1).
- `assets/js/wokai-seed-pack-02.js` — pack ekspansi seed (10 karakter + 6 visual template kategori animation; dimuat setelah library.js).
- `assets/js/wokai-library-data.js` — kontrak data bersama untuk modul tool (kini termasuk write API: createItem/updateItem/deleteItem/getAllItems).
- `assets/css/main.css`, `assets/css/library.css` — styling.
- `assets/library/{characters,environments,stories,visual-templates}/` — folder media koleksi.
- `modules/video-generator/` — modul Video Generator (AI Director flow).
- `modules/character-studio/` — Character Studio (variant tool; lihat bagian bawah).
- `landing.htm` — tidak dipakai (arsip landing page lama).

## Character Studio — Variant Tool

Tool untuk membuat varian karakter tanpa menyentuh kode: pilih karakter dasar dari library, ubah aksesoris kepala, pakaian, warna kulit, atau ganti objek untuk benda berbicara, lalu simpan sebagai **sub-karakter (varian)** atau **karakter baru mandiri**.

Prinsip desain:

- **Varian = salinan material penuh + garis keturunan** (`parent`, `source: "derived"`) — bukan pewarisan runtime, sehingga snapshot proyek dan mekanisme `seededIds` tidak tersentuh.
- **Slot = kosakata terkendali** (bukan teks bebas) — prompt base dan jangkar konsistensi disusun ulang otomatis dari slot aktif; keduanya tetap bisa diedit manual sebelum disimpan.
- **Jangkar konsistensi regenerated** — jangkar induk yang bertentangan dengan slot (mis. pita rambut saat varian berhijab) otomatis dibuang dan diganti jangkar slot baru.
- **Skema ganda** — slot ditulis ke field terstruktur (kompatibel editor Library) *dan* ke `data.studio` (karakter buatan studio bisa dibuka ulang di studio).
- **Status draft** — varian tanpa thumbnail sendiri dapat disimpan sebagai draft; item draft tidak tampil di picker modul lain sampai diaktifkan.
- Gaya render tetap milik Visual Template — studio hanya mengubah identitas, bukan style.

API: `window.WOKAIStudioCore` (composeBasePrompt, composeConsistencyPrompt, buildVariantItem, SLOT_DEFS, dst.) — dapat dipakai modul lain atau diuji terpisah.

## Status tahap awal

- [x] Struktur 6 modul utama
- [x] Daftar 54 submodul
- [x] Dashboard workspace
- [x] Creative Library — Library Core (universal data structure, reference assets, versioning, import/export)
- [x] Creative Library — Character Library (profil lengkap, 20 karakter awal)
- [x] Creative Library — Environment Library (20 environment awal, mencakup 10 kategori)
- [x] Creative Library — Story Template Library (30 template awal, mencakup 10 kategori)
- [x] Creative Library — Visual Template Library (struktur data lengkap; koleksi awal 3 template)
- [x] Video Generator — AI Director Brief + Video Model Prompts per klip (siap Gemini/Veo) + integrasi karakter dari Creative Library
- [x] Cross-Library Selection — Creative Configuration UI (Phase 6): pilih Characters (multi) + Environments (multi) + Story Template (satu) + Visual Template (satu) dari library via picker modal; selection tersinkron dua arah dengan halaman Library (project snapshot dengan versi terkunci); Story Template membangun Storyboard, Environment bergilir per scene di prompt klip, Visual Template menambah style/lighting/palette
- [x] Metadata & SEO generator — judul + alternatif, deskripsi, hashtag, tags per platform; bisa diedit; tersimpan di project
- [x] Project Editor — Project Timeline (Phase 7 lite): lampirkan file hasil generate per klip, pratinjau inline, Play All, status klip, Export Project JSON (config + metadata + scenes + prompt per klip)
- [x] Visual-first — gambar preview untuk seluruh 73 aset built-in (`assets/library/<type>/<id>.jpg`), dipakai di kartu library, detail, picker, dan chip konfigurasi; otomatis diadopsi untuk pengguna lama yang belum punya thumbnail
- [x] Seed Pack 02 — 10 karakter baru (stickman 2D/3D, painted nature anime, benda berbicara, claymation, wayang-inspired) + 6 visual template kategori animation, lengkap dengan thumbnail
- [x] Character Studio — variant tool (slot terkendali, prompt & jangkar konsistensi regenerated, sub-karakter/karakter baru, status draft, tulis lewat WOKAIData write API)
- [x] Auto-Configure — isi Creative Configuration otomatis dari produk, tujuan, presenter, dan gaya visual (deterministik, tanpa AI); tombol **Muat Proyek Contoh** untuk melihat hasil lengkap dalam satu klik
- [x] Perbaikan penyimpanan — data koleksi kini disimpan *setelah* dimuat (sebelumnya jalur upgrade v2.0→v2.1 bisa menimpa koleksi dengan daftar kosong), plus self-heal bila storage ditemukan kosong
- [ ] AI Director / Chat AI Bridge integration (Phase 7 penuh)
- [ ] Cloud & membership (database, user-owned library, tenant isolation)

**Catatan koleksi (v2.1):** koleksi built-in baru ditambahkan otomatis sekali lewat mekanisme `seededIds` di storage — item yang sengaja dihapus pengguna tidak akan muncul kembali.
