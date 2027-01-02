# WOKAI Pack Spec — v1.0

Pack = **unit komersial + lisensi + versi** di WOKAI. Satu pack bisa berisi
item Creative Library (seed pack) maupun aset Asset Studio (audio, stiker,
ikon, font, overlay). Spec ini mengikat semua pack yang ada dan yang akan
datang — termasuk pack berbayar saat sistem membership aktif.

## Mengapa pack formal

- **Membership nanti** menjual pack (atau akses tier pack), bukan item satuan.
- **Migrasi LocalStorage → cloud** butuh daftar pack stabil per user.
- **Lisensi** harus bisa ditelusuri per pack, bukan per ribuan file.
- Retrofit 111 item + 2.400 aset kemudian jauh lebih mahal daripada memasang
  sistemnya sekarang.

## Field wajib

| Field | Tipe | Keterangan |
|---|---|---|
| `id` | string | ID stabil, kebab-case, tidak pernah berubah (contoh: `sfx-starter-01`) |
| `name` | string | Nama tampil |
| `kind` | enum | `library` \| `asset` \| `audio` \| `font` |
| `tier` | enum | `free` \| `pro` (default `free`) |
| `version` | semver | Naikkan minor untuk penambahan item, major untuk perubahan struktur |
| `license` | string | WAJIB lisensi aman-komersial untuk end-user (lihat bawah) |
| `itemCount` | number | Jumlah item dalam pack |
| `source` | enum | `builtin` \| `generated` \| `imported` |
| `entry` | path | File pendaftar (script pack / index) |
| `dir` | path? | Untuk pack file-based (audio, font): folder aset |

## Tier

- Item **tanpa `tier` = `free`** — default, tidak pernah diblokir.
- `tier: "pro"` saat ini hanya **label + hook penyaringan** (badge PRO di
  Library, filter tier di toolbar, badge di Asset Studio).
- **Enforcement sebenarnya ada di lapis server/cloud** nanti: klien boleh
  menampilkan item pro (preview), tapi konten lengkap hanya untuk membership
  aktif. Jangan pernah mengandalkan klien untuk memblokir.
- Item custom buatan user selalu `free`; `tier` item bisa diganti pengguna di
  data lokalnya — tidak berbahaya, karena yang dihitung adalah tier pack dari
  manifest server, bukan tier item di klien.

## Registrasi runtime

Semua pack mendaftar lewat **`assets/js/wokai-packs.js`** (dimuat paling awal):

```js
// di file pack, setelah array item siap:
if (window.WOKAIPacks) {
  WOKAIPacks.register({ id, name, kind, tier, version, license, itemCount });
  WOKAIPacks.stampFor(id, PACK); // stempel tier + packId per item (referensi)
}
```

Aturan stempel:
- `stampFor` **tidak pernah menimpa** nilai yang sudah ada (suntingan user menang).
- Objek di-stempel **by reference** — sama dengan objek yang ditempelkan ke
  `window.WOKAI_SEED_DATA`, jadi cukup sekali.
- `normalizeItem()` di library.js meneruskan `tier` + `packId` saat load dari
  storage (field tidak boleh hilang di tengah jalan).

## Manifest deklaratif

`assets/packs.json` = sumber deklaratif untuk build / audit / migrasi cloud /
billing. Runtime TIDAK membacanya (fetch gagal di `file://`); keseimbangan
manifest ↔ registrasi dijaga manual saat menambah pack. `MANIFEST.json` lama
(daftar thumbnail Seed Pack Indonesia) tetap sebagai artefak build thumbnail.

## Layout file per kind

```
library  → assets/js/wokai-seed-<pack>.js      (menempel ke WOKAI_SEED_DATA)
audio    → assets/audio/<sub>/<id>.wav + assets/audio/sfx-index.js
font     → assets/fonts/<pack>/ + index JS (kelak, saat self-host)
asset    → assets/js/wokai-assets-<pack>.js    (setelah pack split v2)
```

Index JS mengikuti pola `WOKAI_SFX`: `{ pack, dir, items: [{ id, n, f, cat, tags, d }] }`
— `n` = nama tampil (Indonesia, ikut pencarian), `tags` = kata kunci pencarian,
`cat` = kategori UI. File besar (audio/font) SELALU file terpisah, bukan data-URI.

## Aturan lisensi pack

Karena aset dikemas dalam produk berbayar dan dipakai end-user untuk konten
mereka:

- ✅ **Aman**: dibuat sendiri (prosedural/generator), CC0, Pixabay, Mixkit Free,
  Google Fonts OFL/Apache (self-host boleh), Simple Icons CC0.
- ⚠️ **Hindari**: lisensi butuh atribusi terlihat (CC-BY, CC BY-SA, OFL dengan
  syarat tampil) — hanya jika halaman kredit produk tetap disediakan.
- ❌ **Jangan**: NC (non-komersial), sampel berhak cipta, "gratis untuk
  personal".
- Semua sumber dicatat di `assets/ASSET-LICENSES.md` — satu baris per sumber,
  diperbarui setiap pack baru.

## Pack yang terdaftar sekarang

Lihat `assets/packs.json`. Semua pack saat ini `tier: "free"`; pack `pro`
pertama direkomendasikan = ekspansi Indonesian Collection + audio library
lengkap (lihat laporan audit aset 2027-01-02).

## Checklist menambah pack baru

1. Siapkan item + index sesuai kind.
2. `WOKAIPacks.register()` + `stampFor()` di file pack (guarded `if (window.WOKAIPacks)`).
3. Tambahkan entri di `assets/packs.json`.
4. Tambahkan baris lisensi di `assets/ASSET-LICENSES.md`.
5. Jika kind `library`: pastikan thumbnail mengikuti konvensi
   `assets/library/<type>/<id>.jpg`.
6. Naikkan versi pack (minor) dan catat jumlah item di README.
