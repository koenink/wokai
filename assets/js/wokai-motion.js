/* =========================================================
   WOKAI MOTION VOCABULARY — satu sumber kosakata gerak
   ---------------------------------------------------------
   Motion BUKAN koleksi/aset tersendiri — ia KOSAKATA yang
   memberi makan field yang sudah ada:

     camera      → Visual Template: field `camera`
     transition  → Visual Template: field `transition` /
                   `editingRhythm`
     actor       → Character: field `motionRange` (L2)
     element     → Asset Studio v2 (preset animasi teks/
                   stiker/produk — editing-time)

   Setiap kata kerja: value (id stabil), label (UI Indonesia),
   prompt (frasa bahasa Inggris untuk generasi AI).

   Skrip ini TIDAK punya dependensi dan tidak menyentuh DOM —
   aman dimuat di halaman mana pun SEBELUM library.js.
   ========================================================= */
(function () {
  "use strict";

  var FAMILY_INFO = {
    camera: {
      label: "Gerak Kamera",
      hint: "Gerak kamera — field Camera di Visual Template"
    },
    element: {
      label: "Animasi Elemen",
      hint: "Animasi teks/stiker/produk — preset editing (Asset Studio) & arahan prompt"
    },
    transition: {
      label: "Transisi Adegan",
      hint: "Perpindahan antar adegan — field Transition di Visual Template"
    },
    actor: {
      label: "Gerak Aktor",
      hint: "Gerak karakter/objek — field Motion Range di Character (L2)"
    }
  };

  var FAMILIES = {

    /* ---------- GERAK KAMERA ---------- */
    camera: [
      { value: "static",      label: "Statis (locked)",      prompt: "locked static camera, no movement" },
      { value: "push-in",     label: "Zoom in / push-in",    prompt: "slow push-in toward the subject" },
      { value: "pull-out",    label: "Zoom out / pull-out",  prompt: "slow pull-out revealing the scene" },
      { value: "pan-left",    label: "Pan kiri",             prompt: "smooth pan to the left" },
      { value: "pan-right",   label: "Pan kanan",            prompt: "smooth pan to the right" },
      { value: "tilt-up",     label: "Tilt ke atas",         prompt: "tilt up from the product to the face" },
      { value: "tilt-down",   label: "Tilt ke bawah",        prompt: "tilt down from the face to the product" },
      { value: "orbit",       label: "Orbit / arc",          prompt: "orbiting arc move around the subject" },
      { value: "handheld",    label: "Handheld",             prompt: "handheld camera with natural sway" },
      { value: "tracking",    label: "Tracking / follow",    prompt: "tracking shot following the subject" },
      { value: "crane-up",    label: "Crane naik",           prompt: "crane-up reveal" },
      { value: "drone",       label: "Drone / aerial",       prompt: "aerial drone move" }
    ],

    /* ---------- ANIMASI ELEMEN (teks, stiker, produk) ---------- */
    element: [
      { value: "pop",          label: "Pop",            prompt: "pops in with a bouncy scale-up" },
      { value: "slide-in",     label: "Slide masuk",    prompt: "slides in from the side" },
      { value: "slide-out",    label: "Slide keluar",   prompt: "slides out of frame" },
      { value: "fade-in",      label: "Fade masuk",     prompt: "fades in softly" },
      { value: "fade-out",     label: "Fade keluar",    prompt: "fades out softly" },
      { value: "bounce",       label: "Bounce",         prompt: "bounces with squash-and-stretch" },
      { value: "shake",        label: "Goyang",         prompt: "shakes with quick small jitters" },
      { value: "typing",       label: "Mengetik",       prompt: "types out character by character" },
      { value: "rotate",       label: "Putar masuk",    prompt: "rotates in with momentum" },
      { value: "float",        label: "Melayang",       prompt: "floats with a gentle bobbing loop" },
      { value: "pulse",        label: "Denyut",         prompt: "pulses in scale to a beat" },
      { value: "sticker-slam", label: "Slam stiker",    prompt: "slams in flat with a sticker peel effect" }
    ],

    /* ---------- TRANSISI ANTAR ADEGAN ---------- */
    transition: [
      { value: "hard-cut",       label: "Potong keras",     prompt: "hard cut" },
      { value: "jump-cut",       label: "Potong cepat",     prompt: "quick jump cut" },
      { value: "cross-dissolve", label: "Dissolve silang",  prompt: "slow cross-dissolve" },
      { value: "whip-pan",       label: "Whip pan",         prompt: "whip-pan transition" },
      { value: "flash",          label: "Flash",            prompt: "bright flash transition" },
      { value: "zoom-blur",      label: "Zoom blur",        prompt: "zoom-blur transition" },
      { value: "slide",          label: "Geser",            prompt: "slide transition between scenes" },
      { value: "match-cut",      label: "Match cut",        prompt: "match cut on the same action" },
      { value: "glitch",         label: "Glitch",           prompt: "digital glitch transition" },
      { value: "luma-wipe",      label: "Luma wipe",        prompt: "luma-wipe reveal" }
    ],

    /* ---------- GERAK AKTOR (karakter / objek) ----------
       Superset dari MOTION_VOCAB L2 lama (idle..gesture) —
       value lama DIPERTAHANKAN agar data motionRange yang
       sudah tersimpan tetap valid. Tambahan: kata kerja
       produk untuk video affiliate & product promotion. */
    actor: [
      { value: "idle",              label: "Diam (idle)",        prompt: "idle in place with subtle breathing motion" },
      { value: "walk",              label: "Berjalan",           prompt: "walks forward naturally" },
      { value: "run",               label: "Berlari",            prompt: "runs with energy" },
      { value: "jump",              label: "Melompat",           prompt: "jumps with anticipation and follow-through" },
      { value: "wave",              label: "Melambai",           prompt: "waves hello to the camera" },
      { value: "point",             label: "Menunjuk",           prompt: "points at the product or off-screen" },
      { value: "sit",               label: "Duduk",              prompt: "sits down calmly" },
      { value: "turn",              label: "Berputar badan",     prompt: "turns to face another direction" },
      { value: "dance",             label: "Menari",             prompt: "dances with rhythm" },
      { value: "emote",             label: "Ekspresif",          prompt: "reacts with an expressive face" },
      { value: "hop",               label: "Melompat kecil",     prompt: "hops in place excitedly" },
      { value: "gesture",           label: "Berkomunikasi",      prompt: "gestures while explaining" },
      { value: "hold-product",      label: "Memegang produk",    prompt: "holds the product up to the camera" },
      { value: "rotate-product",    label: "Memutar produk",     prompt: "rotates the product slowly to show all sides" },
      { value: "unbox",             label: "Unboxing",           prompt: "unboxes the product on the table" },
      { value: "present-to-camera", label: "Present ke kamera",  prompt: "presents the product toward the camera with both hands" }
    ]
  };

  function copyVerb(v) {
    return { value: v.value, label: v.label, prompt: v.prompt };
  }

  function verbs(family) {
    var list = FAMILIES[family];
    if (!list) return [];
    return list.map(copyVerb);
  }

  function values(family) {
    return verbs(family).map(function (v) { return v.value; });
  }

  function verb(family, value) {
    var list = FAMILIES[family];
    if (!list) return null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].value === value) return copyVerb(list[i]);
    }
    return null;
  }

  /* Frasa prompt untuk satu nilai; fallback ke value mentah
     (field tetap bebas diisi teks di luar kosakata). */
  function prompt(family, value) {
    var v = verb(family, value);
    return v ? v.prompt : String(value || "");
  }

  /* Gabungkan beberapa nilai menjadi satu klausa prompt. */
  function promptLine(family, list) {
    if (!Array.isArray(list)) return "";
    return list
      .filter(Boolean)
      .map(function (value) { return prompt(family, value); })
      .join(", ");
  }

  window.WOKAI_MOTION = {
    version: "1.0",
    FAMILIES: Object.keys(FAMILIES),
    familyInfo: function (family) {
      var info = FAMILY_INFO[family];
      return info ? { key: family, label: info.label, hint: info.hint } : null;
    },
    verbs: verbs,
    values: values,
    verb: verb,
    prompt: prompt,
    promptLine: promptLine
  };
})();
