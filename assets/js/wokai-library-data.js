
/* =========================================================
   WOKAI SHARED LIBRARY DATA
   ---------------------------------------------------------
   Read/write access to the Creative Library collection and
   the shared project selection for tool modules
   (Video Generator, Image Generator, ...).

   This script intentionally does NOT load the full library
   engine (assets/js/library.js), because that engine binds
   to the Library page DOM. Tool pages read/write the shared
   LocalStorage contracts directly:

   Collection  — wokai_creative_library_v2
                 { formatVersion: 2, items: [...], seededIds: [...] }
   Selection   — wokai_project_selection_v2
                 [{ id, version, addedAt }]  (project snapshot refs)
   ========================================================= */

(function () {
  "use strict";

  var STORAGE_KEY = "wokai_creative_library_v2";
  var SELECTION_KEY = "wokai_project_selection_v2";
  var cache = null;

  function readItems() {
    if (cache) return cache;

    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        cache = [];
        return cache;
      }

      /* WOKAIStore menghidupkan pointer "idb:…" menjadi data-URL gambar. */
      var parsed = (window.WOKAIStore && window.WOKAIStore.parse)
        ? window.WOKAIStore.parse(raw)
        : JSON.parse(raw);
      var items = Array.isArray(parsed) ? parsed : parsed.items;
      cache = Array.isArray(items) ? items : [];
    } catch (error) {
      console.warn("WOKAIData: library storage could not be read.", error);
      cache = [];
    }

    return cache;
  }

  function writeItems(items) {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw
        ? ((window.WOKAIStore && window.WOKAIStore.parse)
          ? window.WOKAIStore.parse(raw)
          : JSON.parse(raw))
        : {};

      var payload;
      if (Array.isArray(parsed)) {
        /* Storage written as a bare array (very old format). */
        payload = {
          formatVersion: 2,
          items: items,
          seededIds: parsed.seededIds || []
        };
      } else {
        if (!parsed) parsed = {};
        parsed.items = items;
        if (!parsed.formatVersion) parsed.formatVersion = 2;
        if (!Array.isArray(parsed.seededIds)) parsed.seededIds = [];
        payload = parsed;
      }

      /* Data-URL gambar otomatis dipindah ke IndexedDB bila store ada. */
      if (window.WOKAIStore && window.WOKAIStore.save) {
        window.WOKAIStore.save(STORAGE_KEY, payload);
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      }
    } catch (error) {
      console.warn("WOKAIData: library storage could not be written.", error);
    }

    cache = null;
    return readItems();
  }

  function byType(type) {
    return readItems().filter(function (item) {
      return item && item.type === type && item.status === "active";
    });
  }

  function byId(id) {
    return readItems().find(function (item) {
      return item && item.id === id;
    }) || null;
  }

  /* ---------- selection (project snapshot refs) ---------- */

  function getSelectionRefs() {
    try {
      var refs = JSON.parse(localStorage.getItem(SELECTION_KEY) || "[]");
      return Array.isArray(refs) ? refs.filter(function (ref) {
        return ref && typeof ref.id === "string";
      }) : [];
    } catch (error) {
      return [];
    }
  }

  function setSelectionRefs(refs) {
    try {
      localStorage.setItem(SELECTION_KEY, JSON.stringify(refs));
    } catch (error) {
      console.warn("WOKAIData: selection could not be saved.", error);
    }
  }

  function removeFromSelection(id) {
    setSelectionRefs(getSelectionRefs().filter(function (ref) {
      return ref.id !== id;
    }));
  }

  function toggleSelection(id) {
    var refs = getSelectionRefs();
    var item = byId(id);
    if (!item) return { added: false };

    if (refs.some(function (ref) { return ref.id === id; })) {
      removeFromSelection(id);
      return { added: false };
    }

    refs.push({
      id: id,
      version: item.version || "1.0",
      addedAt: new Date().toISOString()
    });
    setSelectionRefs(refs);
    noteUsage(id);
    return { added: true };
  }

  function noteUsage(id) {
    var items = readItems();
    var item = items.find(function (entry) {
      return entry && entry.id === id;
    });
    if (!item) return;

    item.usageCount = (Number(item.usageCount) || 0) + 1;
    item.lastUsedAt = new Date().toISOString();
    writeItems(items);
  }

  function resolveSelection() {
    return getSelectionRefs()
      .map(function (ref) { return byId(ref.id); })
      .filter(Boolean);
  }

  /* Grouped Creative Configuration:
     multiple characters & environments, one main story + visual. */
  function getCreativeConfig() {
    var items = resolveSelection();

    return {
      characters: items.filter(function (i) { return i.type === "characters"; }),
      environments: items.filter(function (i) { return i.type === "environments"; }),
      stories: items.filter(function (i) { return i.type === "stories"; }),
      visualTemplates: items.filter(function (i) { return i.type === "visual-templates"; })
    };
  }

  /* ---------- write API (tool modules, e.g. Character Studio) ----------
     Menulis item ke koleksi bersama tanpa memuat engine Library.
     Kontrak storage tetap: { formatVersion, items, seededIds }. */

  var VALID_TYPES = ["characters", "environments", "stories", "visual-templates"];

  function makeId(type) {
    return type.slice(0, 4) + "-" +
      Date.now().toString(36) + "-" +
      Math.random().toString(36).slice(2, 7);
  }

  function createItem(item) {
    if (!item || typeof item !== "object") {
      return { ok: false, error: "item tidak valid" };
    }
    if (VALID_TYPES.indexOf(item.type) < 0) {
      return { ok: false, error: "type tidak dikenal: " + item.type };
    }
    if (!String(item.name || "").trim()) {
      return { ok: false, error: "name wajib diisi" };
    }

    var items = readItems().slice();
    var id = String(item.id || "").trim() || makeId(item.type);

    if (items.some(function (entry) { return entry && entry.id === id; })) {
      return { ok: false, error: "id sudah dipakai: " + id };
    }

    var record = JSON.parse(JSON.stringify(item));
    record.id = id;
    record.usageCount = Number(record.usageCount) || 0;
    record.lastUsedAt = record.lastUsedAt || null;
    record.createdAt = record.createdAt || new Date().toISOString();
    record.updatedAt = new Date().toISOString();

    items.push(record);

    try {
      writeItems(items);
      return { ok: true, item: record };
    } catch (error) {
      return { ok: false, error: (error && error.message) || "gagal menulis penyimpanan" };
    }
  }

  function updateItem(id, patch) {
    var items = readItems().slice();
    var index = items.findIndex(function (entry) {
      return entry && entry.id === id;
    });
    if (index < 0) return { ok: false, error: "item tidak ditemukan: " + id };

    var updated = Object.assign({}, items[index], patch || {});
    updated.id = id; /* id tidak boleh berganti */
    updated.updatedAt = new Date().toISOString();
    items[index] = updated;

    try {
      writeItems(items);
      return { ok: true, item: updated };
    } catch (error) {
      return { ok: false, error: (error && error.message) || "gagal menulis penyimpanan" };
    }
  }

  function deleteItem(id) {
    var items = readItems().filter(function (entry) {
      return !(entry && entry.id === id);
    });
    try {
      writeItems(items);
      removeFromSelection(id);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: (error && error.message) || "gagal menulis penyimpanan" };
    }
  }

  /* Seluruh item termasuk status draft (getCharacters hanya aktif). */
  function getAllItems() {
    return readItems().filter(Boolean);
  }

  /* Character description used by generation prompts. */
  var FORM_TYPE_LABELS = {
    "live-action": "live-action human",
    "2d-flat-vector": "2D flat vector",
    "2d-anime": "2D anime / painterly",
    "3d-stylized": "3D stylized render",
    "claymation": "claymation",
    "cutout-puppet": "cutout / jointed puppet",
    "paper-craft": "paper craft",
    "watercolor": "watercolor illustration",
    "pixel-art": "pixel art"
  };

  function characterPromptLine(id) {
    var item = byId(id);
    if (!item) return "";

    var line = item.prompt && item.prompt.base
      ? item.prompt.base
      : item.description || item.name;

    if (item.prompt && item.prompt.consistency) {
      line += " " + item.prompt.consistency;
    }

    /* Jangkar konsistensi L2 — hanya jika belum tersirat di prompt. */
    var data = item.data || {};
    if (data.formType && line.toLowerCase().indexOf(FORM_TYPE_LABELS[data.formType] || data.formType) < 0) {
      line += " Rendered as " + (FORM_TYPE_LABELS[data.formType] || data.formType) + ".";
    }
    if (data.colorPalette && line.toLowerCase().indexOf(data.colorPalette.toLowerCase()) < 0) {
      line += " Color palette: " + data.colorPalette + ".";
    }

    return line;
  }

  /* Akses read-only ke satu sumber seed (window.WOKAI_SEED_DATA
     dari library.js — seed pack menempel di sana). */
  function getSeedById(id) {
    var seeds = (typeof window !== "undefined" && Array.isArray(window.WOKAI_SEED_DATA))
      ? window.WOKAI_SEED_DATA
      : [];
    for (var i = 0; i < seeds.length; i++) {
      if (seeds[i] && seeds[i].id === id) {
        try { return JSON.parse(JSON.stringify(seeds[i])); } catch (e) { return null; }
      }
    }
    return null;
  }

  /* IndexedDB siap → buang cache agar pointer "idb:…" ikut dihidupkan
     pada pembacaan berikutnya (modul memuat wokai-store.js lebih dulu). */
  if (typeof window !== "undefined" && window.WOKAIStore && window.WOKAIStore.ready) {
    window.WOKAIStore.ready.then(function () { cache = null; });
  }

  window.WOKAIData = {
    getCharacters: function () { return byType("characters"); },
    getEnvironments: function () { return byType("environments"); },
    getStories: function () { return byType("stories"); },
    getVisualTemplates: function () { return byType("visual-templates"); },
    getById: byId,
    characterPromptLine: characterPromptLine,
    getSeedById: getSeedById,

    /* Shared selection (kept in sync with the Library page). */
    getSelectionRefs: getSelectionRefs,
    getSelectedItems: resolveSelection,
    getCreativeConfig: getCreativeConfig,
    toggleSelection: toggleSelection,
    removeFromSelection: removeFromSelection,
    noteUsage: noteUsage,

    /* Write API (tool modules, e.g. Character Studio). */
    createItem: createItem,
    updateItem: updateItem,
    deleteItem: deleteItem,
    getAllItems: getAllItems,

    /* Force a re-read (e.g. after returning from the Library page). */
    refresh: function () {
      cache = null;
      return readItems();
    }
  };
})();
