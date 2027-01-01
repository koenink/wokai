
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

      var parsed = JSON.parse(raw);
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
      var parsed = raw ? JSON.parse(raw) : {};

      if (Array.isArray(parsed)) {
        /* Storage written as a bare array (very old format). */
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          formatVersion: 2,
          items: items,
          seededIds: parsed.seededIds || []
        }));
      } else {
        parsed.items = items;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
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

  /* Character description used by generation prompts. */
  function characterPromptLine(id) {
    var item = byId(id);
    if (!item) return "";

    var line = item.prompt && item.prompt.base
      ? item.prompt.base
      : item.description || item.name;

    if (item.prompt && item.prompt.consistency) {
      line += " " + item.prompt.consistency;
    }

    return line;
  }

  window.WOKAIData = {
    getCharacters: function () { return byType("characters"); },
    getEnvironments: function () { return byType("environments"); },
    getStories: function () { return byType("stories"); },
    getVisualTemplates: function () { return byType("visual-templates"); },
    getById: byId,
    characterPromptLine: characterPromptLine,

    /* Shared selection (kept in sync with the Library page). */
    getSelectionRefs: getSelectionRefs,
    getSelectedItems: resolveSelection,
    getCreativeConfig: getCreativeConfig,
    toggleSelection: toggleSelection,
    removeFromSelection: removeFromSelection,
    noteUsage: noteUsage,

    /* Force a re-read (e.g. after returning from the Library page). */
    refresh: function () {
      cache = null;
      return readItems();
    }
  };
})();
