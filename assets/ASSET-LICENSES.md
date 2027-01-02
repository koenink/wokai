# Lisensi asset
- Ikon: Lucide (ISC; sebagian berasal dari Feather, MIT). https://lucide.dev/license
- Stiker: Fluent Emoji, Microsoft (MIT). https://github.com/microsoft/fluentui-emoji/blob/main/LICENSE
- Font: Google Fonts (umumnya SIL OFL / Apache 2.0), dimuat daring. https://fonts.google.com
- SFX (pack `sfx-starter-01`): 100% disintesis prosedural oleh generator WOKAI
  sendiri (`tools/gen-sfx.js`) — bebas royalti, end-user boleh memakainya untuk
  konten komersial. Regenerasi deterministik (PRNG ber-seed).
- Brand icons (`brand-icons-01`): Simple Icons v11 (**CC0**) —
  https://simpleicons.org; bebas komersial tanpa atribusi. Digenerate
  `tools/fetch-brands.js` dari CDN jsDelivr; regenerate: `node tools/fetch-brands.js`.

## Thumbnail & kartu library (`assets/library/`)

| Berkas | Jumlah | Asal |
|---|---|---|
| `characters/*.jpg` | 34 | AI-generated in-house (asumsi kerja — lihat catatan) |
| `environments/*.jpg` | 26 | AI-generated in-house (asumsi kerja) |
| `stories/story-0NN.jpg` | 30 | AI-generated in-house (asumsi kerja) |
| `visual-templates/*.jpg` | 21 | AI-generated in-house (asumsi kerja) |
| `stories/<id>.svg` | 340 | Prosedural `tools/gen-story-thumbs.js` — bebas lisensi |

Catatan kepatuhan membership: asumsi "AI-generated in-house" berasal dari
riwayat pengembangan proyek dan **perlu dikonfirmasi pemilik proyek**. Jika
ada file yang ternyata berasal dari sumber eksternal, catat sumber &
lisensinya di sini — atau ganti filenya — sebelum rilis komersial.
