
/* =========================================================
   WOKAI SHARED LIBRARY DATA
   ---------------------------------------------------------
   Read-only access to the Creative Library collection for
   tool modules (Video Generator, Image Generator, ...).

   This script intentionally does NOT load the full library
   engine (assets/js/library.js), because that engine binds
   to the Library page DOM. Tool pages only need to read the
   shared LocalStorage collection.

   Storage contract — same key and shape as Library Core v2:
   { formatVersion: 2, items: [...] }
   ========================================================= */

(function () {
  "use strict";

  var STORAGE_KEY = "wokai_creative_library_v2";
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

  /* Character description used by generation prompts:
     base prompt + consistency prompt in one line. */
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
    /* Force a re-read (e.g. after returning from the Library page). */
    refresh: function () { cache = null; return readItems(); }
  };
})();
