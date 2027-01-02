/* =========================================================
   WOKAI PACK REGISTRY — assets/js/wokai-packs.js
   ---------------------------------------------------------
   Pack = unit komersial + lisensi + versi. Satu pack bisa
   berisi item Creative Library (seed pack) maupun aset
   Asset Studio (audio, font, stiker, ikon, overlay).

   Dimuat SEBELUM library.js / seed pack / sfx-index.js.
   Semua panggilan dari file lain dijaga (guarded) — halaman
   yang tidak memuat modul ini tetap jalan normal.

   API:
     WOKAIPacks.register(meta)            -> daftarkan pack
     WOKAIPacks.all() / byId(id)          -> baca metadata
     WOKAIPacks.stampFor(packId, items)   -> stempel tier+packId
     WOKAIPacks.tierOf(item) / isPro(item)
     WOKAIPacks.TIERS                     -> { FREE:"free", PRO:"pro" }

   Aturan tier:
   - Item tanpa tier = "free" (default; tidak pernah diblokir).
   - "pro" hanya label + hook penyaringan; enforcement billing
     dilakukan di lapisan server/cloud nanti (lihat
     assets/PACK-SPEC.md).
   ========================================================= */
(function () {
  "use strict";

  var TIERS = { FREE: "free", PRO: "pro" };
  var packs = [];

  function byId(id) {
    for (var i = 0; i < packs.length; i++) {
      if (packs[i].id === id) return packs[i];
    }
    return null;
  }

  function register(meta) {
    if (!meta || typeof meta.id !== "string" || !meta.id) return null;

    var existing = byId(meta.id);
    if (existing) {
      /* re-register = update metadata, id tetap satu. */
      for (var k in meta) {
        if (Object.prototype.hasOwnProperty.call(meta, k)) existing[k] = meta[k];
      }
      return existing;
    }

    var pack = {
      id: meta.id,
      name: meta.name || meta.id,
      kind: meta.kind || "library",   /* library | asset | audio | font */
      tier: meta.tier === TIERS.PRO ? TIERS.PRO : TIERS.FREE,
      version: meta.version || "1.0.0",
      license: meta.license || "WOKAI built-in",
      source: meta.source || "builtin",
      itemCount: Number(meta.itemCount) || 0,
      dir: meta.dir || "",
      registeredAt: new Date().toISOString()
    };
    packs.push(pack);
    return pack;
  }

  /* Stempel tier + packId ke item pack ini.
     Tidak pernah menimpa nilai yang sudah ada (suntingsan
     pengguna menang). Objek di-stempel secara referensi —
     sama dengan objek yang ditempelkan ke WOKAI_SEED_DATA. */
  function stampFor(packId, items) {
    var pack = byId(packId);
    if (!pack || !Array.isArray(items)) return items;

    items.forEach(function (it) {
      if (!it || typeof it !== "object") return;
      if (!it.packId) it.packId = packId;
      if (!it.tier) it.tier = pack.tier || TIERS.FREE;
    });
    return items;
  }

  function tierOf(item) {
    return item && item.tier === TIERS.PRO ? TIERS.PRO : TIERS.FREE;
  }

  function isPro(item) {
    return tierOf(item) === TIERS.PRO;
  }

  window.WOKAIPacks = {
    TIERS: TIERS,
    register: register,
    stampFor: stampFor,
    tierOf: tierOf,
    isPro: isPro,
    all: function () { return packs.slice(); },
    byId: byId
  };
})();
