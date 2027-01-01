# Character Library Assets

Media untuk koleksi karakter WOKAI.

- Gambar preview (thumbnail) dan gambar referensi berkualitas tinggi
  (front view, side view, 45°, rear, full body, expression sheet,
  outfit variations, action poses).
- File diberi nama mengikuti ID karakter, contoh:
  `char-001-front.jpg`, `char-001-expression-01.png`.
- Thumbnail boleh dikompres; file referensi asli tetap dipertahankan.

Selama tahap prototype, metadata koleksi disimpan di LocalStorage dan
gambar yang diunggah lewat editor disimpan sebagai data URL. Saat masuk
tahap cloud & membership, file media berpindah ke storage online dan JSON
menyimpan referensi file.
