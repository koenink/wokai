# WOKAI — AI Creative Studio

WOKAI adalah workspace AI Creative Studio dengan enam modul utama dan 54 submodul. Repository ini memulai fondasi antarmuka berupa landing page; seluruh kartu tool pada tahap ini hanya katalog visual dan belum membuka tool atau menjalankan proses apa pun.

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

## File saat ini

- `index.htm` — landing page responsif dengan pencarian tool dan visual icon tile pada setiap card. Icon dibuat secara lokal dengan emoji, dekorasi CSS, dan palet warna; tidak memerlukan image hosting atau aset eksternal.
- `README.md` — dokumentasi struktur dan prinsip arsitektur.

## Status tahap awal

- [x] Struktur 6 modul utama
- [x] Daftar 54 submodul
- [x] Landing page katalog
- [ ] Halaman konfigurasi masing-masing submodul
- [ ] Universal Parameter System sebagai implementasi
- [ ] Integrasi provider/model AI
- [ ] Workflow dan automation

**Catatan:** Kartu tool pada landing page saat ini belum memiliki aksi navigasi. Ini disengaja untuk tahap fondasi.


## Landing page v0.3

Card tool menggunakan komposisi visual seperti kartu iklan: area gambar/icon besar di bagian atas (sekitar 78% tinggi card), lalu nama tool dan deskripsi singkat di bawahnya. Nomor urut, badge status, dan label dekoratif di dalam gambar dihilangkan. Palet warna dark + lime tetap dipertahankan. Semua card masih bersifat katalog dan belum membuka tool.
