/* =========================================================
   WOKAI SEED PACK — Indonesian Collection
   ---------------------------------------------------------
   Koleksi bernuansa Indonesia: 4 karakter, 6 lingkungan,
   12 visual template. Dulu memakai global SEED_DATA dari
   wokai-seed.js (duplikat); kini pack mandiri yang menempel
   ke SATU SUMBER SEED: window.WOKAI_SEED_DATA dari library.js.

   Muat SETELAH library.js (init berjalan pada DOMContentLoaded,
   jadi seed tetap ikut ditawarkan saat pertama load):
     <script src="assets/js/library.js"></script>
     <script src="assets/js/wokai-seed-pack-02.js"></script>
     <script src="assets/js/wokai-seed-id.js"></script>

   Mekanisme seededIds library.js tetap berlaku: item yang
   dihapus pengguna tidak akan muncul kembali.
   Thumbnail mengikuti konvensi otomatis:
   assets/library/<type>/<id>.jpg (belum tersedia → simbol).
   ========================================================= */
(function () {
  "use strict";

  var STAMP = "2025-12-20T09:00:00.000Z";

  function packCharacter(id, name, category, subcategory, description, tags, data, base, consistency) {
    return {
      id: id,
      type: "characters",
      name: name,
      category: category,
      subcategory: subcategory,
      description: description,
      thumbnail: "assets/library/characters/" + id + ".jpg",
      referenceAssets: [],
      tags: tags,
      prompt: { base: base, consistency: consistency || "" },
      status: "active",
      source: "builtin",
      isFavorite: false,
      version: "1.0",
      usageCount: 0,
      lastUsedAt: null,
      createdAt: STAMP,
      updatedAt: STAMP,
      data: data
    };
  }

  function packItem(type, id, name, category, subcategory, description, tags, data, base) {
    return {
      id: id,
      type: type,
      name: name,
      category: category,
      subcategory: subcategory,
      description: description,
      thumbnail: "assets/library/" + type + "/" + id + ".jpg",
      referenceAssets: [],
      tags: tags,
      prompt: { base: base, consistency: "" },
      status: "active",
      source: "builtin",
      isFavorite: false,
      version: "1.0",
      usageCount: 0,
      lastUsedAt: null,
      createdAt: STAMP,
      updatedAt: STAMP,
      data: data
    };
  }

  var PACK = [

    /* ---------- KARAKTER INDONESIA ---------- */
    packCharacter(
      "char-id-01", "Mbak Rani", "ugc-creator", "Indonesia",
      "Perempuan dewasa 24 tahun, hijab sage, kaus krem, ramah.",
      ["indonesia", "ugc", "hijab", "ramah"],
      {
        age: "24",
        gender: "Female",
        origin: "Indonesia",
        personality: ["ceria", "santai", "mengobrol"],
        appearance: {
          hair: "Hijab sage menutup kepala",
          eyes: "Cokelat hangat",
          face: "Senyum ramah, makeup natural",
          body: "Petite, 158 cm",
          outfit: "Kaus krem oversize, jeans mom",
          accessories: "Cincin aksara, tote bag kanvas"
        },
        voice: { quality: "Suara ceria seperti ngobrol dengan teman", accent: "Indonesia", tempo: "medium", intonation: "Hangat, akrab" },
        visualIdentity: {
          fixedFeatures: [
            "Hijab sage yang sama di setiap adegan",
            "Kaus krem oversize",
            "Wajah oval dengan senyum ramah"
          ],
          notes: "Jaga hijab tetap rapi dengan lipatan yang sama."
        },
        formType: "live-action",
        colorPalette: "Sage, cream, denim blue",
        motionRange: ["idle", "walk", "wave", "point", "emote"]
      },
      "Perempuan dewasa 24 tahun Indonesia berhijab sage, kaus krem oversize, senyum ramah, gaya UGC natural seperti merekam dengan teman.",
      "Pertahankan identitas Mbak Rani: hijab sage yang sama, kaus krem, wajah oval senyum ramah. Jangan ganti warna hijab atau baju antar adegan."
    ),

    packCharacter(
      "char-id-02", "Mas Bayu", "presenter", "Indonesia",
      "Pria dewasa 30 tahun, rambut pendek, kemeja biru tua, percaya diri.",
      ["indonesia", "presenter", "korporat"],
      {
        age: "30",
        gender: "Male",
        origin: "Indonesia",
        personality: ["tegas", "jelas", "percaya diri"],
        appearance: {
          hair: "Rambut pendek rapi hitam",
          eyes: "Cokelat tua",
          face: "Rahang tegas, kumis tipis rapi",
          body: "Atletis, 176 cm",
          outfit: "Kemeja biru tua lengan panjang, chino gelap",
          accessories: "Jam tangan kulit cokelat"
        },
        voice: { quality: "Baritone tegas", accent: "Indonesia", tempo: "measured", intonation: "Yakin, jelas" },
        visualIdentity: {
          fixedFeatures: [
            "Kemeja biru tua yang sama",
            "Kumis tipis rapi",
            "Rambut pendek hitam"
          ],
          notes: "Tampilan korporat rapi namun tetap hangat."
        },
        formType: "live-action",
        colorPalette: "Navy, charcoal, tan",
        motionRange: ["idle", "gesture", "point", "turn", "emote"]
      },
      "Pria dewasa 30 tahun Indonesia, rambut pendek hitam, kumis tipis, kemeja biru tua dan chino gelap, presenter percaya diri untuk konten korporat.",
      "Pertahankan identitas Mas Bayu: kemeja biru tua, kumis tipis rapi, rambut pendek hitam. Jangan ubah struktur wajah atau proporsi tubuh antar adegan."
    ),

    packCharacter(
      "char-id-03", "Bu Sari", "human", "Indonesia",
      "Ibu 45 tahun, daster batik, hangat dan praktis.",
      ["indonesia", "ibu", "batik", "hangat"],
      {
        age: "45",
        gender: "Female",
        origin: "Indonesia",
        personality: ["lembut", "keibuan", "praktis"],
        appearance: {
          hair: "Rambut hitam setengah panjang diikat",
          eyes: "Cokelat hangat",
          face: "Wajah bulat ceria, kerutan senyum",
          body: "Sedang, 155 cm",
          outfit: "Daster batik warna cokelat-terakota",
          accessories: "Cincin, kacamata baca digantung di leher"
        },
        voice: { quality: "Suara lembut keibuan", accent: "Indonesia", tempo: "unhurried", intonation: "Hangat, sabar" },
        visualIdentity: {
          fixedFeatures: [
            "Daster batik cokelat-terakota",
            "Rambut diikat gaya sama",
            "Kacamata baca tergantung di leher"
          ],
          notes: "Kesan ibu rumah tangga Indonesia yang hangat dan praktis."
        },
        formType: "live-action",
        colorPalette: "Terakota, cokelan batik, krem",
        motionRange: ["idle", "sit", "gesture", "emote"]
      },
      "Ibu Indonesia 45 tahun, daster batik cokelat-terakota, rambut diikat, kacamata baca di leher, hangat dan praktis seperti di dapur sendiri.",
      "Pertahankan identitas Bu Sari: daster batik yang sama, rambut diikat, kacamata baca di leher. Jangan ubah usia atau bentuk wajah."
    ),

    packCharacter(
      "char-id-04", "Dika", "ugc-creator", "Indonesia",
      "Mahasiswa dewasa 21 tahun, hoodie hitam, kacamata, jenaka.",
      ["indonesia", "mahasiswa", "jenaka", "ugc"],
      {
        age: "21",
        gender: "Male",
        origin: "Indonesia",
        personality: ["cepat", "jenaka", "penuh energi"],
        appearance: {
          hair: "Rambut keriting pendek hitam",
          eyes: "Cokelat di balik kacamata kotak hitam",
          face: "Wajah muda ekspresif, sering menyeringai",
          body: "Kurus, 172 cm",
          outfit: "Hoodie hitam, celana training abu",
          accessories: "Kacamata kotak, earphone gantung leher"
        },
        voice: { quality: "Suara muda cepat sedikit bercanda", accent: "Indonesia", tempo: "brisk", intonation: "Energik, penuh jeda komedik" },
        visualIdentity: {
          fixedFeatures: [
            "Hoodie hitam yang sama",
            "Kacamata kotak hitam",
            "Rambut keriting pendek"
          ],
          notes: "Energy tinggi khas konten kreator muda Indonesia."
        },
        formType: "live-action",
        colorPalette: "Hitam, abu-abu, aksen kuning sticker",
        motionRange: ["idle", "walk", "wave", "dance", "emote", "point"]
      },
      "Mahasiswa Indonesia 21 tahun, hoodie hitam, kacamata kotak, rambut keriting pendek, enerjik dan jenaka untuk konten UGC cepat.",
      "Pertahankan identitas Dika: hoodie hitam, kacamata kotak, rambut keriting. Jangan ganti outfit atau hilangkan kacamata antar adegan."
    ),

    /* ---------- LINGKUNGAN INDONESIA ---------- */
    packItem("environments", "env-id-01", "Warung Kopi", "commercial", "Indonesia",
      "Warung kopi sederhana, meja kayu, toples camilan, cahaya sore.",
      ["indonesia", "warung", "kopi"],
      { visualStyle: "Realisisme hangat", atmosphere: { mood: "Santai kampung kota", timeOfDay: "Sore", weather: "Cerah" }, lighting: "Cahaya sore kekuningan masuk dari bukaan", composition: "Meja kayu di depan, kursi plastik merah", cameraGuidance: "Medium shot eye-level" },
      "Warung kopi Indonesia sederhana: meja kayu beretsak, toples camilan, cahaya sore hangat, suasana santai."),

    packItem("environments", "env-id-02", "Kamar Kos", "home-interior", "Indonesia",
      "Kamar kos kecil dan rapi, meja belajar, kipas, cahaya jendela.",
      ["indonesia", "kos", "mahasiswa"],
      { visualStyle: "Natural everyday", atmosphere: { mood: "Tenang sehari-hari", timeOfDay: "Siang", weather: "Cerah" }, lighting: "Cahaya jendela lembut", composition: "Meja belajar dan tempat tidur single", cameraGuidance: "Wide sudut ruangan" },
      "Kamar kos Indonesia kecil dan rapi: meja belajar, kipas angin, kasur single, cahaya jendela siang yang lembut."),

    packItem("environments", "env-id-03", "Dapur Rumah", "home-interior", "Indonesia",
      "Dapur rumah Indonesia, keramik putih, rak bumbu, cahaya pagi.",
      ["indonesia", "dapur", "rumah"],
      { visualStyle: "Clean domestic", atmosphere: { mood: "Hangat pagi hari", timeOfDay: "Pagi", weather: "Cerah" }, lighting: "Cahaya pagi putih bersih", composition: "Rak bumbu dan kompor dua tungku", cameraGuidance: "Medium shot dari pintu dapur" },
      "Dapur rumah Indonesia: keramik putih, rak bumbu berisi toples, kompor dua tungku, cahaya pagi bersih."),

    packItem("environments", "env-id-04", "Pasar Pagi", "city-urban", "Indonesia",
      "Pasar tradisional pagi hari, lapak sayur, terpal warna-warni.",
      ["indonesia", "pasar", "tradisional"],
      { visualStyle: "Dokumenter hidup", atmosphere: { mood: "Ramai ramai pagi", timeOfDay: "Pagi", weather: "Cerah" }, lighting: "Cahaya pagi alami terik lembut", composition: "Lapak sayur kanan-kiri, gang tengah", cameraGuidance: "Handheld mengikuti jalan" },
      "Pasar tradisional Indonesia pagi hari: lapak sayur hijau, terpal warna-warni, keramaian autentik, cahaya pagi."),

    packItem("environments", "env-id-05", "Teras Kampung", "home-interior", "Indonesia",
      "Teras rumah dengan kursi rotan, tanaman pot, suasana kampung.",
      ["indonesia", "teras", "kampung"],
      { visualStyle: "Kampung tenang", atmosphere: { mood: "Teduh santai", timeOfDay: "Sore", weather: "Cerah berawan" }, lighting: "Cahaya sore keemasan lewat dedaunan", composition: "Kursi rotan dan pot tanaman di tepi", cameraGuidance: "Wide statis dari halaman" },
      "Teras rumah kampung Indonesia: kursi rotan, tanaman pot, lantai semen, cahaya sore keemasan yang teduh."),

    packItem("environments", "env-id-06", "Sawah Senja", "nature", "Indonesia",
      "Pematang sawah, padi hijau, langit jingga.",
      ["indonesia", "sawah", "senja"],
      { visualStyle: "Sinematik puitis", atmosphere: { mood: "Tenang megah", timeOfDay: "Senja", weather: "Cerah" }, lighting: "Golden hour jingga keunguan", composition: "Pematang memanjang menuju horizon", cameraGuidance: "Wide low angle, drone opsional" },
      "Sawah Indonesia saat senja: pematang memanjang, padi hijau menguning, langit jingga golden hour."),

    /* ---------- VISUAL TEMPLATE INDONESIA ---------- */
    packItem("visual-templates", "visual-id-01", "HP Handheld Jujur", "ugc", "Indonesia",
      "handheld phone framing, window light, true colors",
      ["indonesia", "ugc", "handheld"],
      { composition: "handheld phone framing, window light, true colors", camera: "Handheld dekat wajah", lighting: "Cahaya jendela natural", colorPalette: "Warna asli tanpa filter", motion: "Goyangan tangan natural", typography: "Caption teks tegas", transition: "Cut langsung", editingRhythm: "Cepat jujur", aspectRatios: ["9:16"] },
      "Visual style: handheld phone framing, window light, true colors."),

    packItem("visual-templates", "visual-id-02", "Unboxing Meja", "ugc", "Indonesia",
      "top-down hands, wooden table, soft daylight",
      ["indonesia", "unboxing"],
      { composition: "top-down hands, wooden table, soft daylight", camera: "Top-down statis", lighting: "Daylight lembut merata", colorPalette: "Netral hangat kayu", motion: "Tangan membuka produk", typography: "Label harga sederhana", transition: "Jump cut", editingRhythm: "Santai bertahap", aspectRatios: ["9:16"] },
      "Visual style: top-down hands, wooden table, soft daylight."),

    packItem("visual-templates", "visual-id-03", "Katalog Putih", "minimalist", "Indonesia",
      "centered product, white sweep, soft shadow",
      ["indonesia", "katalog", "produk"],
      { composition: "centered product, white sweep, soft shadow", camera: "Statis perspektif produk", lighting: "Softbox bayangan halus", colorPalette: "Putih dan warna produk", motion: "Rotasi produk pelan", typography: "Sans-serif tipis", transition: "Fade bersih", editingRhythm: "Rapi per produk", aspectRatios: ["1:1", "4:5"] },
      "Visual style: centered product, white sweep, soft shadow."),

    packItem("visual-templates", "visual-id-04", "Pastel Bersih", "minimalist", "Indonesia",
      "pastel backdrop, even light, ample space",
      ["indonesia", "pastel"],
      { composition: "pastel backdrop, even light, ample space", camera: "Statis flat", lighting: "Merata tanpa bayangan keras", colorPalette: "Pastel mint, pink, krem", motion: "Minimal", typography: "Rounded sans-serif", transition: "Slide lembut", editingRhythm: "Lambat bersih", aspectRatios: ["1:1", "9:16"] },
      "Visual style: pastel backdrop, even light, ample space."),

    packItem("visual-templates", "visual-id-05", "Warung Hangat", "cinematic", "Indonesia",
      "warm tungsten, shallow depth, slow push-in",
      ["indonesia", "cinematic", "warung"],
      { composition: "warm tungsten, shallow depth, slow push-in", camera: "Slow push-in, shallow DOF", lighting: "Tungsten hangat", colorPalette: "Oranye hangat, cokelat", motion: "Kamera pelan maju", typography: "Tanpa teks", transition: "Dissolve lambat", editingRhythm: "Khidmat", aspectRatios: ["16:9", "9:16"] },
      "Visual style: warm tungsten, shallow depth, slow push-in."),

    packItem("visual-templates", "visual-id-06", "Hook Cepat", "social-media", "Indonesia",
      "tight framing, punchy color, quick cuts",
      ["indonesia", "hook", "sosmed"],
      { composition: "tight framing, punchy color, quick cuts", camera: "Close-up cepat", lighting: "Terang kontras", colorPalette: "Saturasi tinggi", motion: "Zoom snap", typography: "Teks besar tegas", transition: "Hard cut tiap 1-2 detik", editingRhythm: "Sangat cepat", aspectRatios: ["9:16"] },
      "Visual style: tight framing, punchy color, quick cuts."),

    packItem("visual-templates", "visual-id-07", "Flash Sale", "commercial", "Indonesia",
      "bold red and yellow, dynamic angles, bright light",
      ["indonesia", "sale", "promo"],
      { composition: "bold red and yellow, dynamic angles, bright light", camera: "Sudut dinamis rendah", lighting: "Terang merata studio", colorPalette: "Merah kuning tebal", motion: "Zoom dan pan cepat", typography: "Bold condensed besar", transition: "Whip pan", editingRhythm: "Energik", aspectRatios: ["9:16", "1:1"] },
      "Visual style: bold red and yellow, dynamic angles, bright light."),

    packItem("visual-templates", "visual-id-08", "Tutorial Meja", "explainer", "Indonesia",
      "overhead steps, neutral background, clear hands",
      ["indonesia", "tutorial"],
      { composition: "overhead steps, neutral background, clear hands", camera: "Overhead statis", lighting: "Netral merata", colorPalette: "Netral dengan aksen", motion: "Tangan langkah demi langkah", typography: "Langkah bernomor", transition: "Cut per langkah", editingRhythm: "Jelas teratur", aspectRatios: ["9:16", "16:9"] },
      "Visual style: overhead steps, neutral background, clear hands."),

    packItem("visual-templates", "visual-id-09", "Dokumenter Lokal", "documentary", "Indonesia",
      "observational camera, natural light, real textures",
      ["indonesia", "dokumenter"],
      { composition: "observational camera, natural light, real textures", camera: "Observational handheld halus", lighting: "Natural saja", colorPalette: "Warna asli tanpa grading", motion: "Mengikuti subjek", typography: "Subtitle sederhana", transition: "Cut panjang", editingRhythm: "Tenang mengamati", aspectRatios: ["16:9"] },
      "Visual style: observational camera, natural light, real textures."),

    packItem("visual-templates", "visual-id-10", "Lookbook OOTD", "fashion", "Indonesia",
      "full body, street wall, slow walk",
      ["indonesia", "ootd", "fashion"],
      { composition: "full body, street wall, slow walk", camera: "Tracking samping pelan", lighting: "Natural sore", colorPalette: "Netral dengan aksen outfit", motion: "Jalan pelan, putar badan", typography: "Logo kecil sudut", transition: "Cut saat berpindah lokasi", editingRhythm: "Mode katalog", aspectRatios: ["9:16"] },
      "Visual style: full body, street wall, slow walk."),

    packItem("visual-templates", "visual-id-11", "Kartun 3D Ceria", "animation", "Indonesia",
      "rounded 3D characters, saturated soft light",
      ["indonesia", "kartun", "3d"],
      { composition: "rounded 3D characters, saturated soft light", camera: "Kamera mainan dinamis", lighting: "Saturasi lembut", colorPalette: "Warna ceria jenuh lembut", motion: "Antusias memantul", typography: "Font bulat ceria", transition: "Bouncy wipe", editingRhythm: "Cepat ceria", aspectRatios: ["16:9", "9:16"] },
      "Visual style: rounded 3D characters, saturated soft light."),

    packItem("visual-templates", "visual-id-12", "Makro ASMR", "experimental", "Indonesia",
      "macro close-ups, side light, slow motion",
      ["indonesia", "asmr", "makro"],
      { composition: "macro close-ups, side light, slow motion", camera: "Makro ekstrem slow-mo", lighting: "Side light dramatis", colorPalette: "Tekstur asli kontras", motion: "Slow motion tekstur", typography: "Tanpa teks", transition: "Crossfade lambat", editingRhythm: "Meditatif", aspectRatios: ["9:16", "1:1"] },
      "Visual style: macro close-ups, side light, slow motion.")
  ];

  /* ---------- Wiring: SATU SUMBER SEED ---------- */
  try {
    var target = (typeof window !== "undefined" && Array.isArray(window.WOKAI_SEED_DATA))
      ? window.WOKAI_SEED_DATA
      : (typeof SEED_DATA !== "undefined" ? SEED_DATA : null);

    if (target) {
      PACK.forEach(function (item) {
        if (!target.some(function (existing) { return existing.id === item.id; })) {
          target.push(item);
        }
      });
    } else if (typeof console !== "undefined") {
      console.warn("WOKAI Seed ID: seed source not found — load after library.js.");
    }
  } catch (error) {
    if (typeof console !== "undefined") console.warn("WOKAI Seed ID: could not attach.", error);
  }

  /* Registri pack: metadata komersial + stempel tier/packId pada item.
     Item di-stempel secara referensi — sama dengan objek yang sudah
     ditempelkan ke window.WOKAI_SEED_DATA. */
  if (window.WOKAIPacks) {
    WOKAIPacks.register({
      id: "seed-pack-id",
      name: "Seed Pack — Indonesian Collection",
      kind: "library",
      tier: "free",
      version: "1.0.0",
      itemCount: PACK.length
    });
    WOKAIPacks.stampFor("seed-pack-id", PACK);
  }

  window.WOKAI_SEED_PACK_ID = PACK;
})();
