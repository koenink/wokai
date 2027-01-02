#!/usr/bin/env node
/* =========================================================
   WOKAI SFX GENERATOR — tools/gen-sfx.js
   ---------------------------------------------------------
   Membuat seluruh SFX Starter Pack secara prosedural:
   36 efek suara WAV (44.1 kHz, 16-bit, mono) + index JS
   (assets/audio/sfx-index.js) — satu sumber kebenaran.

   Jalankan dari root repo:
     node tools/gen-sfx.js

   Prinsip: 100% disintesis sendiri (tidak ada sampel pihak
   ketiga) -> bebas royalti, aman dipakai end-user untuk
   konten komersial. Ubah resep per suara di SFX di bawah,
   lalu jalankan ulang; PRNG ber-seed membuat hasil deterministik.
   ========================================================= */
"use strict";

const fs = require("fs");
const path = require("path");

const SR = 44100;
const TAU = Math.PI * 2;
const OUT_DIR = path.join(__dirname, "..", "assets", "audio", "sfx");
const INDEX_FILE = path.join(__dirname, "..", "assets", "audio", "sfx-index.js");

/* ---------- PRNG deterministik (mulberry32) ---------- */
function prng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- util buffer ---------- */
const z = n => new Float64Array(Math.max(1, Math.round(n)));
const sec = s => Math.round(s * SR);

function noiseBuf(n, rnd) {
  const o = z(n);
  for (let i = 0; i < n; i++) o[i] = rnd() * 2 - 1;
  return o;
}

function add(dst, src, atSec, gain = 1) {
  const off = Math.round(atSec * SR);
  for (let i = 0; i < src.length; i++) {
    const j = off + i;
    if (j >= 0 && j < dst.length) dst[j] += src[i] * gain;
  }
  return dst;
}

function mul(buf, fn) { // fn(t) atau fn(i)/gain per sampel
  for (let i = 0; i < buf.length; i++) buf[i] *= fn(i / SR, i);
  return buf;
}

function expDecay(buf, tauSec) {
  return mul(buf, t => Math.exp(-t / tauSec));
}

function hann(buf) { return mul(buf, t => { const x = t / (buf.length / SR); return Math.sin(Math.PI * x) ** 1.5; }); }

function fadeEdges(buf, inMs = 2, outMs = 18) {
  const nin = Math.round(inMs / 1000 * SR), nout = Math.round(outMs / 1000 * SR);
  for (let i = 0; i < nin && i < buf.length; i++) buf[i] *= i / nin;
  for (let i = 0; i < nout && i < buf.length; i++) buf[buf.length - 1 - i] *= i / nout;
  return buf;
}

function normalizeTo(buf, peak = 0.85) {
  let m = 0;
  for (let i = 0; i < buf.length; i++) m = Math.max(m, Math.abs(buf[i]));
  if (m > 0) { const g = peak / m; for (let i = 0; i < buf.length; i++) buf[i] *= g; }
  return buf;
}

/* ---------- osilator ---------- */
function sweepTone(f0, f1, dur, kind = "sine") {
  const n = sec(dur), o = z(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const f = f0 * Math.pow(f1 / f0, t); // interpolasi eksponensial
    ph += TAU * f / SR;
    let s = Math.sin(ph);
    if (kind === "square") s = Math.sign(s) * 0.68;
    if (kind === "tri") s = (2 / TAU) * Math.asin(Math.sin(ph));
    o[i] = s;
  }
  return o;
}

function tone(freq, dur, kind = "sine") {
  const n = sec(dur), o = z(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    ph += TAU * freq / SR;
    let s = Math.sin(ph);
    if (kind === "square") s = Math.sign(s) * 0.68;
    o[i] = s;
  }
  return o;
}

/* Lonceng: partial (rasio, amplitudo, tau-decay). Rasio 2.76/5.4
   memberi karakter metalik; rasio harmonik = "ding" bersih. */
function bell(f0, dur, partials, harmonic = false) {
  const n = sec(dur), o = z(n);
  const P = partials || (harmonic
    ? [[1, 1, 0.45], [2, 0.42, 0.22], [3, 0.18, 0.12]]
    : [[1, 1, 0.5], [2.76, 0.4, 0.14], [5.4, 0.18, 0.07]]);
  for (const [r, a, tau] of P) {
    const n2 = Math.min(n, sec(Math.min(dur, tau * 7)));
    for (let i = 0; i < n2; i++) {
      o[i] += a * Math.sin(TAU * f0 * r * i / SR) * Math.exp(-i / (SR * tau));
    }
  }
  return o;
}

/* ---------- filter satu-kutub ---------- */
function lp(buf, fc) {
  const a = Math.exp(-TAU * Math.max(30, fc) / SR);
  let y = 0;
  for (let i = 0; i < buf.length; i++) { y += (1 - a) * (buf[i] - y); buf[i] = y; }
  return buf;
}
function hp(buf, fc) {
  const a = Math.exp(-TAU * Math.max(30, fc) / SR);
  let y = 0;
  for (let i = 0; i < buf.length; i++) { y += (1 - a) * (buf[i] - y); buf[i] = buf[i] - y; }
  return buf;
}

/* Noise bandpass dengan pusat band yang menyapu (whoosh). */
function bpSweepNoise(dur, f0, f1, rnd) {
  const n = sec(dur), o = z(n);
  let l1 = 0, l2 = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const fc = Math.max(60, Math.min(16000, f0 * Math.pow(f1 / f0, t)));
    const aHi = Math.exp(-TAU * fc / SR);
    const aLo = Math.exp(-TAU * fc * 0.45 / SR);
    const x = rnd() * 2 - 1;
    l1 += (1 - aHi) * (x - l1);   // LP di fc
    l2 += (1 - aLo) * (l1 - l2);  // LP di 0.45*fc
    o[i] = l1 - l2;               // bandpass
  }
  return o;
}

function burst(dur, fcHp, fcLp, rnd) {
  let b = noiseBuf(sec(dur), rnd);
  if (fcLp) lp(b, fcLp);
  if (fcHp) hp(b, fcHp);
  return expDecay(b, dur * 0.35);
}

/* ---------- komponen resep ---------- */
const mkClick = (rnd, soft) => {
  const o = z(sec(soft ? 0.03 : 0.026));
  add(o, burst(0.004, 2400, 0, rnd), 0, soft ? 0.5 : 1);
  add(o, expDecay(tone(1900, 0.014), 0.004), 0.001, soft ? 0.35 : 0.7);
  return o;
};

const mkThump = (freq, dur) => expDecay(tone(freq, dur), dur * 0.28);

const mkPing = (freq, dur, tau) => expDecay(tone(freq, dur), tau || dur * 0.3);

const mkSparkles = (count, dur, fMin, fMax, rnd, gain = 0.5) => {
  const o = z(sec(dur));
  for (let i = 0; i < count; i++) {
    const t = (i / count) * dur * (0.75 + 0.5 * rnd());
    add(o, mkPing(fMin + rnd() * (fMax - fMin), 0.05 + rnd() * 0.05, 0.02 + rnd() * 0.02), t, gain * (0.5 + rnd() * 0.5));
  }
  return o;
};

/* =========================================================
   RESEP — 36 SFX
   cat: transisi | ui | penekanan | suasana
   ========================================================= */
function buildSFX() {
  const R = prng(20270102); // seed tanggal rilis
  const S = {};

  /* ---- TRANSISI ---- */
  S["whoosh-in"] = () => hann(bpSweepNoise(0.45, 300, 3200, R));
  S["whoosh-out"] = () => hann(bpSweepNoise(0.45, 3200, 300, R));
  S["swish-fast"] = () => hann(bpSweepNoise(0.18, 600, 4200, R));
  S["slam"] = () => {
    const o = z(sec(0.62));
    add(o, hann(bpSweepNoise(0.24, 3400, 300, R)), 0, 0.7);
    add(o, mkThump(52, 0.4), 0.22, 1.1);
    add(o, lp(burst(0.09, 0, 900, R), 700), 0.22, 0.8);
    add(o, mkThump(110, 0.12), 0.22, 0.5);
    return o;
  };
  S["riser"] = () => {
    const o = z(sec(1.1));
    const n = hann(bpSweepNoise(1.1, 250, 5200, R));
    mul(n, t => Math.pow(t / 1.1, 1.4) * 1.9);
    add(o, n, 0, 0.9);
    const s = sweepTone(160, 720, 1.08);
    mul(s, t => Math.pow(t / 1.08, 1.5));
    add(o, s, 0, 0.45);
    return o;
  };
  S["shimmer-rise"] = () => {
    const o = z(sec(0.8));
    const s = sweepTone(500, 2800, 0.78);
    mul(s, t => Math.min(1, t / 0.1) * Math.min(1, (0.78 - t) / 0.12 + 0.4));
    add(o, s, 0, 0.35);
    add(o, mkSparkles(10, 0.75, 2100, 5200, R, 0.55), 0.02);
    return o;
  };
  S["magic-descend"] = () => {
    const o = z(sec(0.75));
    const s = sweepTone(2800, 350, 0.72);
    mul(s, t => Math.min(1, t / 0.05) * Math.max(0.15, 1 - t / 0.9));
    add(o, s, 0, 0.4);
    add(o, mkSparkles(9, 0.5, 1800, 4800, R, 0.4), 0);
    return o;
  };
  S["page-flip"] = () => {
    const o = z(sec(0.16));
    const n = hp(noiseBuf(sec(0.16), R), 1500);
    mul(n, t => 0.6 + 0.4 * Math.sin(TAU * 22 * t));
    mul(n, t => Math.sin(Math.PI * Math.min(1, t / 0.16)) ** 0.8);
    return add(o, n, 0, 0.7);
  };

  /* ---- UI ---- */
  S["click"] = () => mkClick(R, false);
  S["click-soft"] = () => mkClick(R, true);
  S["tap"] = () => {
    const o = z(sec(0.12));
    add(o, lp(burst(0.045, 0, 600, R), 700), 0, 1);
    add(o, mkThump(175, 0.06), 0, 0.9);
    return o;
  };
  S["ding"] = () => bell(1318.5, 0.7); // E6
  S["notif"] = () => {
    const o = z(sec(0.65));
    add(o, bell(1568, 0.34, [[1, 1, 0.11], [2.76, 0.3, 0.05]], false), 0, 0.9);
    add(o, bell(2093, 0.45, [[1, 1, 0.14], [2.76, 0.3, 0.06]], false), 0.13, 1);
    return o;
  };
  S["error-beep"] = () => {
    const o = z(sec(0.4));
    [0, 0.24].forEach(t => {
      const p = z(sec(0.11));
      mul(p, (t2, i) => Math.min(1, i / 80) * Math.min(1, (0.11 - t2) / 0.02 + 0.3));
      add(p, tone(880, 0.11), 0, 0.62);
      add(p, mul(tone(880, 0.11, "square"), v => 1), 0, 0.25);
      lp(p, 3200);
      add(o, p, t, 0.9);
    });
    return o;
  };
  S["record-start"] = () => {
    const o = z(sec(0.16));
    const p = tone(1050, 0.14);
    mul(p, (t, i) => Math.min(1, i / 60) * Math.exp(-t / 0.09));
    return add(o, p, 0, 0.9);
  };
  S["record-stop"] = () => {
    const o = z(sec(0.13));
    const p = tone(740, 0.11);
    mul(p, (t, i) => Math.min(1, i / 60) * Math.exp(-t / 0.07));
    return add(o, p, 0, 0.9);
  };
  S["typing"] = () => {
    const o = z(sec(0.28));
    [0, 0.09, 0.19].forEach(t => {
      add(o, burst(0.004, 2200, 0, R), t, 0.8 + R() * 0.2);
      add(o, mkThump(180 + R() * 50, 0.045), t, 0.7);
    });
    return o;
  };
  S["enter"] = () => {
    const o = z(sec(0.18));
    add(o, burst(0.005, 1800, 0, R), 0, 0.9);
    add(o, mkThump(140, 0.09), 0, 1);
    add(o, mkPing(1200, 0.06, 0.02), 0.015, 0.3);
    return o;
  };
  S["tick-tock"] = () => {
    const o = z(sec(0.82));
    [[0, 2200], [0.25, 1550], [0.5, 2200], [0.75, 1550]].forEach(([t, f]) => {
      add(o, expDecay(tone(f, 0.03), 0.008), t, f > 2000 ? 0.8 : 0.6);
      add(o, burst(0.002, 3000, 0, R), t, 0.3);
    });
    return o;
  };
  S["alarm"] = () => {
    const o = z(sec(0.5));
    [0, 0.12, 0.24, 0.36].forEach((t, i) => {
      const p = mul(tone(i % 2 ? 720 : 950, 0.1, "square"), (t2, j) => Math.min(1, j / 40) * Math.min(1, (0.1 - t2) / 0.015 + 0.4));
      add(o, lp(p, 3000), t, 0.55);
    });
    return o;
  };

  /* ---- PENEKANAN ---- */
  S["pop"] = () => {
    const o = z(sec(0.1));
    add(o, expDecay(sweepTone(750, 260, 0.085), 0.045), 0, 1);
    add(o, burst(0.003, 2500, 0, R), 0, 0.5);
    return o;
  };
  S["bubble-pop"] = () => {
    const o = z(sec(0.16));
    add(o, expDecay(sweepTone(260, 640, 0.055), 0.03), 0, 0.9);
    add(o, expDecay(sweepTone(330, 760, 0.055), 0.03), 0.08, 0.8);
    return o;
  };
  S["impact"] = () => {
    const o = z(sec(0.55));
    add(o, expDecay(sweepTone(58, 44, 0.5), 0.16), 0, 1.1);
    add(o, lp(burst(0.07, 0, 1100, R), 900), 0, 0.9);
    add(o, mkThump(110, 0.1), 0, 0.45);
    return o;
  };
  S["impact-soft"] = () => {
    const o = z(sec(0.5));
    add(o, expDecay(sweepTone(66, 50, 0.45), 0.18), 0, 0.9);
    add(o, lp(burst(0.1, 0, 500, R), 450), 0, 0.55);
    return o;
  };
  S["sparkle"] = () => mkSparkles(11, 0.7, 2100, 5800, R, 0.75);
  S["confetti-pop"] = () => {
    const o = z(sec(0.65));
    add(o, expDecay(sweepTone(750, 260, 0.085), 0.045), 0, 0.9);
    add(o, mkSparkles(8, 0.58, 2200, 6000, R, 0.5), 0.05);
    add(o, lp(burst(0.12, 0, 1600, R), 1400), 0.02, 0.25);
    return o;
  };
  S["coin"] = () => {
    const o = z(sec(0.22));
    add(o, expDecay(tone(2100, 0.07), 0.02), 0, 0.8);
    add(o, expDecay(tone(2900, 0.09), 0.025), 0.055, 0.7);
    return o;
  };
  S["cash"] = () => {
    const o = z(sec(0.5));
    add(o, burst(0.006, 1500, 0, R), 0, 0.6);            // "ka"
    add(o, bell(1568, 0.42, [[1, 1, 0.12], [2.76, 0.3, 0.05]]), 0.02, 0.8); // "-ching"
    add(o, expDecay(tone(2350, 0.06), 0.018), 0.06, 0.5);
    add(o, expDecay(tone(3100, 0.08), 0.022), 0.115, 0.45);
    return o;
  };
  S["success"] = () => {
    const o = z(sec(0.95));
    [[0, 523.25], [0.11, 659.25], [0.22, 783.99], [0.33, 1046.5]].forEach(([t, f]) => {
      add(o, bell(f, 0.5, [[1, 1, 0.14], [2, 0.35, 0.07], [2.76, 0.2, 0.05]]), t, 0.7);
    });
    return o;
  };
  S["fail-buzz"] = () => {
    const o = z(sec(0.42));
    [0, 0.2].forEach(t => {
      const p = z(sec(0.14));
      mul(p, (t2, i) => Math.min(1, i / 50) * Math.min(1, (0.14 - t2) / 0.03 + 0.3));
      add(p, mul(tone(165, 0.14, "square"), () => 1), 0, 0.7);
      add(p, tone(165 + 6 * Math.sin(TAU * 30 * 0.14), 0.14), 0, 0.2); // wobble kasar
      lp(p, 900);
      add(o, p, t, 0.9);
    });
    return o;
  };
  S["fail-descend"] = () => {
    const o = z(sec(0.55));
    add(o, expDecay(sweepTone(340, 300, 0.18), 0.14), 0, 0.85);
    add(o, expDecay(sweepTone(250, 205, 0.26), 0.2), 0.2, 0.9);
    return o;
  };
  S["shutter"] = () => {
    const o = z(sec(0.14));
    [[0, 1], [0.085, 0.75]].forEach(([t, g]) => {
      add(o, burst(0.006, 1600, 0, R), t, 0.9 * g);
      add(o, expDecay(tone(1400, 0.02), 0.006), t, 0.5 * g);
      add(o, mkThump(300, 0.03), t, 0.4 * g);
    });
    return o;
  };
  S["doorbell"] = () => {
    const o = z(sec(1.0));
    add(o, bell(659.25, 0.4, [[1, 1, 0.12], [2, 0.3, 0.05]]), 0, 0.85); // E5
    add(o, bell(523.25, 0.5, [[1, 1, 0.15], [2, 0.3, 0.06]]), 0.38, 0.9); // C5
    return o;
  };
  S["drop"] = () => {
    const o = z(sec(0.18));
    add(o, expDecay(sweepTone(380, 880, 0.12), 0.06), 0, 0.9);
    add(o, hp(burst(0.02, 2400, 0, R), 2000), 0.1, 0.2);
    return o;
  };

  /* ---- SUASANA ---- */
  S["heartbeat"] = () => {
    const o = z(sec(1.3));
    const thump = t => {
      add(o, mkThump(55, 0.13), t, 1);
      add(o, lp(burst(0.03, 0, 400, R), 350), t, 0.5);
    };
    [0, 0.3, 0.78, 1.08].forEach(thump);
    return mul(o, (t, i) => Math.min(1, i / 100));
  };
  S["applause"] = () => {
    const o = z(sec(1.2));
    for (let i = 0; i < 130; i++) {
      const t = Math.pow(R(), 0.7) * 1.05;         // kepadatan depan
      add(o, burst(0.012 + R() * 0.014, 900, 3800, R), t, 0.28 + R() * 0.4);
    }
    const floor = lp(noiseBuf(sec(1.15), R), 2500);
    mul(floor, t => Math.min(1, t / 0.05) * Math.max(0.2, 1 - t / 1.5));
    add(o, floor, 0, 0.12);
    return o;
  };

  return S;
}

/* ---------- metadata tampilan ---------- */
const META = [
  ["whoosh-in", "Whoosh masuk", "transisi", "transisi gerak masuk cepat keren"],
  ["whoosh-out", "Whoosh keluar", "transisi", "transisi gerak keluar cepat"],
  ["swish-fast", "Swish cepat", "transisi", "transisi gerak singkat potongan cepat"],
  ["slam", "Slam transisi", "transisi", "transisi keras hentakan adegan baru"],
  ["riser", "Riser tegang", "transisi", "transisi menegangkan build up suspense"],
  ["shimmer-rise", "Magic muncul", "transisi", "transisi muncul berkilau ajaib magic"],
  ["magic-descend", "Magic hilang", "transisi", "transisi hilang ajaib magic memudar"],
  ["page-flip", "Balik halaman", "transisi", "transisi kertas flip dokumen"],
  ["click", "Klik UI", "ui", "klik tombol ui interface mouse"],
  ["click-soft", "Klik halus", "ui", "klik lembut tombol ui halus"],
  ["tap", "Tap", "ui", "tap sentuh layar hp halus"],
  ["ding", "Ding", "ui", "ding notifikasi benar selesai"],
  ["notif", "Notifikasi", "ui", "notifikasi pesan masuk dua nada"],
  ["error-beep", "Error beep", "ui", "error salah gagal beep dua kali"],
  ["record-start", "Rekaman mulai", "ui", "rekam mulai beep kamera"],
  ["record-stop", "Rekaman berhenti", "ui", "rekam berhenti stop beep"],
  ["typing", "Ketik keyboard", "ui", "ketik keyboard mengetik tiktok caption"],
  ["enter", "Enter keyboard", "ui", "enter kirim keyboard submit"],
  ["tick-tock", "Tick tock", "ui", "waktu berjalan hitungan mundur countdown"],
  ["alarm", "Alarm", "ui", "alarm peringatan darurat bahaya"],
  ["pop", "Pop", "penekanan", "pop muncul teks kata komedi"],
  ["bubble-pop", "Gelembung pop", "penekanan", "gelembung lucu komedi air"],
  ["impact", "Impact keras", "penekanan", "impact keras ledakan hentakan boom"],
  ["impact-soft", "Impact lembut", "penekanan", "impact lembut halus thud"],
  ["sparkle", "Sparkle", "penekanan", "kilau bintang berkilau cantik"],
  ["confetti-pop", "Konfeti pop", "penekanan", "konfeti pesta ulang tahun rayakan"],
  ["coin", "Koin", "penekanan", "koin uang duit kasha"],
  ["cash", "Ka-ching kasir", "penekanan", "kasir ka-ching uang belanja k checkout"],
  ["success", "Sukses chime", "penekanan", "sukses berhasil menang menyelesaikan"],
  ["fail-buzz", "Salah buzz", "penekanan", "salah gagal buzz jawaban kuis"],
  ["fail-descend", "Gagal turun", "penekanan", "gagal turun sedih kecewa"],
  ["shutter", "Kamera jepret", "penekanan", "kamera jepret foto shutter"],
  ["doorbell", "Bel pintu", "penekanan", "bel pintu ding dong rumah"],
  ["drop", "Tetesan air", "penekanan", "tetesan air drop bloop asmr"],
  ["heartbeat", "Detak jantung", "suasana", "detak jantung tegang dramatis"],
  ["applause", "Tepuk tangan", "suasana", "tepuk tangan penonton applause sorak"]
];

/* ---------- WAV writer (16-bit PCM mono) ---------- */
function writeWav(file, samples) {
  const n = samples.length;
  const buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVE", 8);
  buf.write("fmt ", 12); buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);          // PCM, mono
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  fs.writeFileSync(file, buf);
}

/* ---------- main ---------- */
function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const builders = buildSFX();

  const missing = META.filter(([id]) => !builders[id]);
  if (missing.length) {
    console.error("Resep tidak ditemukan untuk: " + missing.map(m => m[0]).join(", "));
    process.exit(1);
  }
  const extra = Object.keys(builders).filter(id => !META.some(m => m[0] === id));
  if (extra.length) console.warn("Peringatan: resep tanpa metadata:", extra.join(", "));

  const items = [];
  let total = 0;

  for (const [id, n, cat, tags] of META) {
    let buf = builders[id]();
    if (!(buf instanceof Float64Array)) buf = Float64Array.from(buf);
    let bad = false;
    for (let i = 0; i < buf.length; i++) if (!Number.isFinite(buf[i])) { bad = true; break; }
    if (bad) { console.error("NaN/Inf di " + id + " — dibatalkan."); process.exit(1); }
    fadeEdges(buf);
    normalizeTo(buf, 0.85);
    writeWav(path.join(OUT_DIR, id + ".wav"), buf);
    const d = +(buf.length / SR).toFixed(2);
    const kb = Math.round(fs.statSync(path.join(OUT_DIR, id + ".wav")).size / 1024);
    total += kb;
    items.push({ id, n, f: id + ".wav", cat, tags, d });
    console.log("  " + id.padEnd(15) + n.padEnd(20) + (d + "s").padEnd(7) + kb + " KB");
  }

  const js = `/* Digenerate otomatis oleh tools/gen-sfx.js — JANGAN sunting manual.
   SFX Starter Pack: 36 efek suara prosedural (WAV 44.1 kHz mono).
   Regenerasi: node tools/gen-sfx.js */
(function () {
  "use strict";
  window.WOKAI_SFX = {
    pack: {
      id: "sfx-starter-01",
      name: "SFX Starter Pack",
      kind: "audio",
      tier: "free",
      version: "1.0.0",
      license: "Generated by WOKAI (royalty-free)",
      source: "generated",
      itemCount: ${items.length}
    },
    dir: "assets/audio/sfx/",
    items: ${JSON.stringify(items, null, 2)}
  };
  if (window.WOKAIPacks) WOKAIPacks.register(window.WOKAI_SFX.pack);
})();
`;
  fs.writeFileSync(INDEX_FILE, js);
  console.log("\nTotal: " + items.length + " SFX, " + (total / 1024).toFixed(2) + " MB");
  console.log("Index : " + path.relative(process.cwd(), INDEX_FILE));
}

main();
