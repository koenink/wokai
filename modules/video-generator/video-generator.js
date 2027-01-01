document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("videoForm");

  const $ = (id) => document.getElementById(id);

  let scenes = [];
  let sceneCounter = 0;
  let selectedFiles = [];

  // =========================================
  // HELPER
  // =========================================

  function getValue(id) {
    return $(id).value.trim();
  }

  function getRadio(name) {
    return document.querySelector(`input[name="${name}"]:checked`)?.value || "";
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function shorten(text, max = 180) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    return clean.length > max ? clean.slice(0, max - 1).trimEnd() + "…" : clean;
  }

  /* Library thumbnails are stored relative to the project root;
     this module lives two levels down. */
  function assetUrl(pathname) {
    if (!pathname) return "";
    if (/^(https?:|data:|blob:)/.test(pathname)) return pathname;
    return "../../" + pathname.replace(/^\.?\//, "");
  }

  function getDuration() {
    if (getValue("duration") === "custom") {
      return Math.max(5, Math.min(600, Number(getValue("customDuration")) || 30));
    }
    return Number(getValue("duration"));
  }

  function getProjectData() {
    return {
      productName: getValue("productName"),
      productUrl: getValue("productUrl"),
      description: getValue("productDescription"),
      objective: getRadio("objective"),
      platform: getValue("platform"),
      duration: getDuration(),
      aspectRatio: getValue("aspectRatio"),
      language: getValue("language"),
      presenterFallback: getValue("presenterFallback"),
      visualStyle: getValue("visualStyle"),
      creativeNotes: getValue("creativeNotes"),
      voStyle: getValue("voStyle"),
      voiceGender: getValue("voiceGender"),
      subtitleStyle: getValue("subtitleStyle"),
      musicStyle: getValue("musicStyle"),
      productionMode: getRadio("productionMode")
    };
  }

  async function copyToClipboard(text, button, doneLabel = "Copied!", sourceArea = null) {
    let success = false;

    try {
      await navigator.clipboard.writeText(text);
      success = true;
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        success = document.execCommand("copy");
      } catch {
        success = false;
      }
      area.remove();
    }

    if (!button) return success;

    const original = button.textContent;

    if (success) {
      button.textContent = doneLabel;
    } else if (sourceArea) {
      sourceArea.focus();
      sourceArea.select();
      button.textContent = "Selected — press Ctrl+C";
    } else {
      button.textContent = "Clipboard blocked";
    }

    setTimeout(() => {
      button.textContent = original;
    }, success ? 1600 : 3000);

    return success;
  }

  function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  // =========================================
  // CREATIVE CONFIGURATION (Phase 6)
  // Shared with the Creative Library through
  // WOKAIData (same selection storage).
  // =========================================

  const SLOT_DEFS = [
    { type: "characters", label: "Characters", many: true, symbol: "♙" },
    { type: "environments", label: "Environments", many: true, symbol: "▧" },
    { type: "stories", label: "Story Template", many: false, symbol: "▤" },
    { type: "visual-templates", label: "Visual Template", many: false, symbol: "◈" }
  ];

  let creativeConfig = {
    characters: [],
    environments: [],
    stories: [],
    "visual-templates": []
  };

  let pickerType = null;

  function loadCreativeConfig() {
    if (!window.WOKAIData) return;

    WOKAIData.refresh();
    const config = WOKAIData.getCreativeConfig();

    creativeConfig = {
      characters: config.characters,
      environments: config.environments,
      stories: config.stories,
      "visual-templates": config.visualTemplates
    };
  }

  function renderConfigSlots() {
    SLOT_DEFS.forEach(slot => {
      const items = creativeConfig[slot.type];
      const wrap = $(`chips-${slot.type}`);

      wrap.innerHTML = items.length
        ? items.map(item => `
            <span class="config-chip">
              ${item.thumbnail
                ? `<img class="chip-thumb" src="${escapeHTML(assetUrl(item.thumbnail))}" alt="" loading="lazy">`
                : ""}
              <span>${escapeHTML(item.name)}</span>
              <small>v${escapeHTML(item.version)}</small>
              <button type="button" title="Hapus"
                data-remove-config="${escapeHTML(item.id)}">×</button>
            </span>
          `).join("")
        : `<span class="slot-empty">Belum ada pilihan — klik Select atau ✨ Auto-Configure</span>`;
    });
  }

  function refreshCreativeUI() {
    loadCreativeConfig();
    renderConfigSlots();

    if (!$("directorResult").hidden) {
      updateFinalPrompt();
      renderTimeline(getProjectData());
    }
  }

  function toggleConfigItem(id) {
    if (!window.WOKAIData || !pickerType) return;

    const info = SLOT_DEFS.find(slot => slot.type === pickerType);
    const refs = WOKAIData.getSelectionRefs();
    const isAlreadySelected = refs.some(ref => ref.id === id);

    /* Single-select slots: replace the previous pick of the same type. */
    if (!info.many && !isAlreadySelected) {
      refs.forEach(ref => {
        const item = WOKAIData.getById(ref.id);
        if (item && item.type === info.type) {
          WOKAIData.removeFromSelection(ref.id);
        }
      });
    }

    WOKAIData.toggleSelection(id);
    refreshCreativeUI();
    renderPickerGrid();
  }

  document.querySelectorAll("[data-open-picker]").forEach(button => {
    button.addEventListener("click", () => openPicker(button.dataset.openPicker));
  });

  document.addEventListener("click", event => {
    const removeButton = event.target.closest("[data-remove-config]");
    if (!removeButton || !window.WOKAIData) return;

    WOKAIData.removeFromSelection(removeButton.dataset.removeConfig);
    refreshCreativeUI();
  });

  window.addEventListener("pageshow", refreshCreativeUI);

  /* ---------- Auto-Configure ----------
     Deterministic mapping from what the user already filled in
     (product, objective, presenter, visual style) to library assets.
     No AI, no API — same inputs always give the same configuration. */

  const AUTO_STORY = {
    "Product Showcase": "story-004",
    "Problem to Solution": "story-006",
    "Product Review": "story-007",
    "Unboxing": "story-010",
    "UGC Testimonial": "story-028",
    "Soft Selling": "story-026",
    "Direct Selling": "story-027"
  };

  const AUTO_ENV_RULES = [
    { env: "env-001", words: ["dapur", "masak", "kopi", "minuman", "makanan", "kuliner", "tumbler", "botol", "blender", "juicer", "kitchen", "coffee", "drink", "food", "thermos"] },
    { env: "env-006", words: ["gadget", "smartphone", "handphone", "ponsel", "elektronik", "laptop", "kamera", "teknologi", "digital", "aplikasi", "charger", "earbud", "speaker", "headphone", "tech", "android", "tablet"] },
    { env: "env-009", words: ["fashion", "baju", "pakaian", "busana", "outfit", "sepatu", "tas ", "dress", "hijab", "kemeja", "kaos", "jam tangan", "aksesoris"] },
    { env: "env-020", words: ["skincare", "kosmetik", "kecantikan", "beauty", "serum", "makeup", "parfum", "perawatan", "cream", "lotion"] },
    { env: "env-012", words: ["travel", "outdoor", "olahraga", "sport", "adventure", "petualangan", "liburan", "pantai", "kemping", "camping", "hiking", "sepeda", "yoga", "trekking"] }
  ];

  const AUTO_VISUAL = {
    "UGC Natural": "visual-002",
    "Cinematic": "visual-001",
    "Minimalist": "visual-003",
    "Luxury Product Advertisement": "visual-001"
  };

  function autoConfigure() {
    if (!window.WOKAIData) {
      alert("Creative Library belum tersedia. Buka halaman Creative Library sekali, lalu kembali ke sini.");
      return false;
    }

    const data = getProjectData();
    const text = `${data.productName} ${data.description}`.toLowerCase();
    const picks = [];

    const add = id => {
      if (id && WOKAIData.getById(id)) picks.push(id);
    };

    /* Character — from presenter choice + product category */
    const isTech = AUTO_ENV_RULES[1].words.some(word => text.includes(word));

    if (data.presenterFallback === "Professional Presenter") {
      add("char-001");
    } else if (data.presenterFallback === "AI Avatar") {
      add("char-017");
    } else if (data.presenterFallback !== "No presenter — product only") {
      add(isTech ? "char-005" : "char-002");
    }

    /* Environment — first matching keyword group, else the safe studio */
    const matchedEnv = AUTO_ENV_RULES.find(rule =>
      rule.words.some(word => text.includes(word))
    );
    add(matchedEnv ? matchedEnv.env : "env-020");

    /* Story — from objective */
    add(AUTO_STORY[data.objective] || "story-004");

    /* Visual — from fallback visual style */
    add(AUTO_VISUAL[data.visualStyle] || "visual-001");

    /* Replace the four configuration slots with the picks. */
    WOKAIData.getSelectionRefs().forEach(ref => {
      WOKAIData.removeFromSelection(ref.id);
    });
    picks.forEach(id => WOKAIData.toggleSelection(id));

    refreshCreativeUI();

    const button = $("autoConfigureBtn");
    button.textContent = "✨ Tersimpan!";
    setTimeout(() => {
      button.textContent = "✨ Auto-Configure";
    }, 1600);

    return true;
  }

  $("autoConfigureBtn").addEventListener("click", autoConfigure);

  /* ---------- Sample Project ----------
     One click: a complete example product + auto configuration +
     generated plan, so a first-time user sees the full result. */

  const SAMPLE_PROJECT = {
    productName: "HydroJug Traveler Tumbler",
    productDescription: "Tumbler stainless 500ml dengan lapisan pendingin ganda, menjaga minuman tetap dingin hingga 12 jam. Tutup magnetik anti-tumpah dan desain ringan untuk dibawa ke mana saja.",
    objective: "Problem to Solution",
    visualStyle: "UGC Natural",
    presenterFallback: "UGC Presenter",
    creativeNotes: "Suasana pagi yang cerah di dapur rumahan; presenter berbicara santai ke kamera.",
    voStyle: "Friendly and conversational",
    musicStyle: "Upbeat commercial"
  };

  function loadSampleProject() {
    $("productName").value = SAMPLE_PROJECT.productName;
    $("productDescription").value = SAMPLE_PROJECT.productDescription;
    $("productUrl").value = "";

    const objective = document.querySelector(
      `input[name="objective"][value="${SAMPLE_PROJECT.objective}"]`
    );
    if (objective) objective.checked = true;

    $("visualStyle").value = SAMPLE_PROJECT.visualStyle;
    $("presenterFallback").value = SAMPLE_PROJECT.presenterFallback;
    $("creativeNotes").value = SAMPLE_PROJECT.creativeNotes;
    $("voStyle").value = SAMPLE_PROJECT.voStyle;
    $("musicStyle").value = SAMPLE_PROJECT.musicStyle;

    /* Fresh sample: drop any previous metadata so it regenerates. */
    projectStore.metadata = null;
    ["metaTitle", "metaAlt", "metaDesc", "metaHashtags", "metaTags"].forEach(id => {
      $(id).value = "";
    });

    autoConfigure();
    form.requestSubmit();
  }

  $("loadSampleBtn").addEventListener("click", loadSampleProject);

  /* ---------- Library picker modal ---------- */

  function openPicker(type) {
    if (!window.WOKAIData) return;

    pickerType = type;
    const info = SLOT_DEFS.find(slot => slot.type === type);

    $("pickerTitle").textContent = `Select ${info.label}`;

    const items = WOKAIData.refresh().filter(item => item && item.type === type);
    const subcategories = [...new Set(
      items.map(item => item.subcategory).filter(Boolean)
    )].sort((a, b) => a.localeCompare(b));

    const select = $("pickerCategory");
    const previous = select.value;

    select.innerHTML = '<option value="all">Semua subkategori</option>';
    subcategories.forEach(value => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.appendChild(option);
    });

    if (subcategories.includes(previous)) select.value = previous;
    $("pickerSearch").value = "";

    renderPickerGrid();
    $("pickerModal").classList.add("open");
  }

  function renderPickerGrid() {
    const grid = $("pickerGrid");

    if (!window.WOKAIData || !pickerType) return;

    const info = SLOT_DEFS.find(slot => slot.type === pickerType);
    const keyword = $("pickerSearch").value.trim().toLowerCase();
    const subcategory = $("pickerCategory").value;
    const selectedIds = new Set(
      WOKAIData.getSelectionRefs().map(ref => ref.id)
    );

    const items = WOKAIData
      .getCharacters()
      .concat(WOKAIData.getEnvironments())
      .concat(WOKAIData.getStories())
      .concat(WOKAIData.getVisualTemplates())
      .filter(item => item.type === pickerType)
      .filter(item => subcategory === "all" || item.subcategory === subcategory)
      .filter(item => [
        item.name,
        item.subcategory,
        item.description,
        ...(Array.isArray(item.tags) ? item.tags : [])
      ].join(" ").toLowerCase().includes(keyword))
      .sort((a, b) => a.name.localeCompare(b.name));

    if (!items.length) {
      grid.innerHTML = `<p class="picker-empty">
        Tidak ada aset yang cocok. Kelola koleksi di Creative Library.
      </p>`;
      return;
    }

    grid.innerHTML = items.map(item => `
      <button type="button" class="picker-card ${selectedIds.has(item.id) ? "selected" : ""}"
        data-picker-id="${escapeHTML(item.id)}">
        <span class="picker-thumb">${info.symbol}${item.thumbnail
          ? `<img src="${escapeHTML(assetUrl(item.thumbnail))}" alt="" loading="lazy" onerror="this.remove()">`
          : ""}</span>
        <span class="picker-info">
          <strong>${escapeHTML(item.name)}</strong>
          <small>${escapeHTML(item.subcategory || "—")} · v${escapeHTML(item.version)}</small>
        </span>
        <span class="picker-check">✓</span>
      </button>
    `).join("");
  }

  $("pickerGrid").addEventListener("click", event => {
    const card = event.target.closest("[data-picker-id]");
    if (!card) return;
    toggleConfigItem(card.dataset.pickerId);
  });

  $("pickerSearch").addEventListener("input", renderPickerGrid);
  $("pickerCategory").addEventListener("change", renderPickerGrid);

  /* ---------- Generic modal handling ---------- */

  function closeModal(id) {
    $(id).classList.remove("open");
    if (id === "playerModal") {
      $("playerVideo").pause();
      $("playerVideo").removeAttribute("src");
      $("playerVideo").load();
    }
  }

  document.addEventListener("click", event => {
    const closeButton = event.target.closest("[data-close-modal]");
    if (closeButton) closeModal(closeButton.dataset.closeModal);
  });

  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", event => {
      if (event.target === overlay) closeModal(overlay.id);
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      document.querySelectorAll(".modal-overlay.open").forEach(overlay => {
        closeModal(overlay.id);
      });
    }
  });

  // =========================================
  // CUSTOM DURATION
  // =========================================

  $("duration").addEventListener("change", () => {
    $("customDurationWrap").hidden = getValue("duration") !== "custom";
  });

  // =========================================
  // PRODUCT IMAGE PREVIEW
  // =========================================

  $("productImages").addEventListener("change", event => {
    const files = Array.from(event.target.files || []);
    const preview = $("imagePreview");

    preview.innerHTML = "";
    selectedFiles = [];

    if (files.length > 6) {
      alert("Maksimal 6 gambar referensi.");
      event.target.value = "";
      $("imageStatus").textContent = "Pilih maksimal 6 gambar.";
      return;
    }

    const invalidFile = files.find(file => !file.type.startsWith("image/"));

    if (invalidFile) {
      alert("Semua file referensi harus berupa gambar.");
      event.target.value = "";
      return;
    }

    selectedFiles = files;

    files.forEach(file => {
      const img = document.createElement("img");
      const objectUrl = URL.createObjectURL(file);

      img.src = objectUrl;
      img.alt = file.name;

      img.addEventListener("load", () => {
        URL.revokeObjectURL(objectUrl);
      });

      preview.appendChild(img);
    });

    $("imageStatus").textContent =
      files.length + " gambar dipilih. File belum dikirim ke AI.";
  });

  // =========================================
  // GENERATE DRAFT CONCEPT
  // =========================================

  function makeConcept(data) {
    const story = creativeConfig.stories[0];
    const characters = creativeConfig.characters;
    const visual = creativeConfig["visual-templates"][0];

    const storyName = story ? story.name : "alur cerita standar";
    const charNames = characters.length
      ? characters.map(c => c.name).join(", ")
      : data.presenterFallback;
    const styleName = visual ? visual.name : data.visualStyle;

    return `Video promosi ${data.productName} dengan pendekatan ${data.objective}. ` +
      `Menggunakan story template "${storyName}", karakter ${charNames}, ` +
      `gaya visual ${styleName}, dan target platform ${data.platform}. ` +
      `Durasi target ${data.duration} detik dengan format ${data.aspectRatio}.`;
  }

  function makeHook(data) {
    const hooks = {
      "Product Showcase": `Kenali ${data.productName} lebih dekat!`,
      "Problem to Solution": `Punya masalah yang mungkin bisa dibantu oleh ${data.productName}?`,
      "Product Review": `Mari kita lihat lebih dekat ${data.productName}.`,
      "Unboxing": `Yuk, kita buka dan lihat ${data.productName}!`,
      "UGC Testimonial": `Ini pengalaman yang ingin saya bagikan tentang ${data.productName}.`,
      "Soft Selling": `Sedang mencari produk seperti ini? Kenalan dulu dengan ${data.productName}.`,
      "Direct Selling": `Pertimbangkan ${data.productName} untuk kebutuhanmu.`
    };

    return hooks[data.objective] || `Kenali ${data.productName}.`;
  }

  function makeScript(data) {
    const duration = data.duration;
    const hook = makeHook(data);

    const sections = [
      { title: "Opening", percentage: 0.2, text: hook },
      { title: "Product Introduction", percentage: 0.25, text: `Perkenalkan ${data.productName}. ${data.description}` },
      { title: "Main Information", percentage: 0.35, text: "Tampilkan informasi dan karakteristik produk berdasarkan data yang diberikan." },
      { title: "Closing", percentage: 0.2, text: data.objective === "Direct Selling" ? "Cari tahu informasi produk dan pertimbangkan untuk membelinya." : "Pelajari lebih lanjut mengenai produk ini." }
    ];

    let result = "";
    let elapsed = 0;

    sections.forEach((section, index) => {
      const seconds = index === sections.length - 1
        ? duration - elapsed
        : Math.round(duration * section.percentage);

      const start = elapsed;
      elapsed += seconds;

      result += `${formatTime(start)}–${formatTime(elapsed)} | ${section.title}\n`;
      result += `${section.text}\n\n`;
    });

    return result.trim();
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  // =========================================
  // SCENE DATA
  // Story template from the Creative
  // Configuration drives the scene list.
  // =========================================

  function getSceneDefinitions(data) {
    return [
      {
        title: "Opening Hook",
        ratio: 0.2,
        purpose: "Menarik perhatian penonton.",
        visual: `Attention-grabbing opening: ${data.productName} appears in a relatable everyday situation, energetic framing`,
        camera: "Quick push-in with light handheld energy",
        voiceOver: makeHook(data)
      },
      {
        title: "Product Introduction",
        ratio: 0.25,
        purpose: "Memperkenalkan produk.",
        visual: `Clean hero showcase of ${data.productName} on a tidy surface, key features clearly visible`,
        camera: "Slow orbit around the product",
        voiceOver: `Perkenalkan ${data.productName}.`
      },
      {
        title: "Main Product Information",
        ratio: 0.35,
        purpose: "Menyampaikan informasi produk.",
        visual: `${data.productName} being used in a real situation, showing how it works and its main benefits`,
        camera: "Smooth mix of medium shots and close-ups",
        voiceOver: "Sampaikan informasi produk yang telah diberikan."
      },
      {
        title: "Closing",
        ratio: 0.2,
        purpose: "Menutup video.",
        visual: `Final hero shot of ${data.productName}, warm inviting mood, clean space for a call to action`,
        camera: "Slow pull-back to a centered hero framing",
        voiceOver: "Pelajari lebih lanjut mengenai produk ini."
      }
    ];
  }

  function createInitialScenes(data) {
    const story = creativeConfig.stories[0];
    const visual = creativeConfig["visual-templates"][0];
    const sequence = Array.isArray(story?.data?.sceneSequence)
      ? story.data.sceneSequence.filter(step => step && (step.title || step.description))
      : [];

    if (sequence.length) {
      /* Build the storyboard from the library story template. */
      let elapsed = 0;

      scenes = sequence.map((step, index) => {
        const sceneDuration = index === sequence.length - 1
          ? Math.max(1, data.duration - elapsed)
          : Math.max(1, Math.round(data.duration / sequence.length));

        elapsed += sceneDuration;

        return {
          id: ++sceneCounter,
          title: step.title || `Scene ${index + 1}`,
          duration: sceneDuration,
          purpose: step.description || "",
          visual: `${step.title || "Scene"} — ${step.description || "key story beat"}`,
          camera: visual?.data?.camera || "Smooth cinematic camera movement",
          voiceOver: index === 0 && story.data?.hook
            ? story.data.hook
            : step.description || ""
        };
      });

      renderScenes();
      return;
    }

    const definitions = getSceneDefinitions(data);
    let elapsed = 0;

    scenes = definitions.map((definition, index) => {
      const sceneDuration = index === definitions.length - 1
        ? data.duration - elapsed
        : Math.max(1, Math.round(data.duration * definition.ratio));

      elapsed += sceneDuration;

      return {
        id: ++sceneCounter,
        title: definition.title,
        duration: sceneDuration,
        purpose: definition.purpose,
        visual: definition.visual,
        camera: visual?.data?.camera || definition.camera,
        voiceOver: definition.voiceOver
      };
    });

    renderScenes();
  }

  function renderScenes() {
    const container = $("sceneList");
    container.innerHTML = "";

    scenes.forEach((scene, index) => {
      const card = document.createElement("div");
      card.className = "scene-card";

      card.innerHTML = `
        <div class="scene-card-header">
          <strong>SCENE ${index + 1}</strong>
          <button type="button" class="scene-delete"
            data-delete="${scene.id}">Delete</button>
        </div>

        <label>Scene Title</label>
        <input data-field="title" data-id="${scene.id}"
          value="${escapeHTML(scene.title)}">

        <label>Duration (seconds)</label>
        <input type="number" min="1" max="600"
          data-field="duration" data-id="${scene.id}"
          value="${scene.duration}">

        <label>Narrative Purpose</label>
        <textarea rows="2" data-field="purpose"
          data-id="${scene.id}">${escapeHTML(scene.purpose)}</textarea>

        <label>Visual Description</label>
        <textarea rows="3" data-field="visual"
          data-id="${scene.id}">${escapeHTML(scene.visual)}</textarea>

        <label>Camera & Movement</label>
        <input data-field="camera" data-id="${scene.id}"
          value="${escapeHTML(scene.camera)}">

        <label>Voice-over</label>
        <textarea rows="2" data-field="voiceOver"
          data-id="${scene.id}">${escapeHTML(scene.voiceOver)}</textarea>
      `;

      container.appendChild(card);
    });
  }

  $("sceneList").addEventListener("input", event => {
    const target = event.target;
    const id = Number(target.dataset.id);
    const field = target.dataset.field;

    if (!id || !field) return;

    const scene = scenes.find(item => item.id === id);
    if (!scene) return;

    if (field === "duration") {
      scene[field] = Math.max(1, Math.min(600, Number(target.value) || 1));
      renderTimeline(getProjectData());
    } else {
      scene[field] = target.value;
    }

    updateFinalPrompt();
  });

  $("sceneList").addEventListener("click", event => {
    const button = event.target.closest("[data-delete]");
    if (!button) return;

    if (scenes.length <= 1) {
      alert("Minimal harus ada satu scene.");
      return;
    }

    const id = Number(button.dataset.delete);
    scenes = scenes.filter(scene => scene.id !== id);

    renderScenes();
    updateFinalPrompt();
    renderTimeline(getProjectData());
  });

  $("addSceneBtn").addEventListener("click", () => {
    scenes.push({
      id: ++sceneCounter,
      title: "New Scene",
      duration: 5,
      purpose: "Define the narrative purpose.",
      visual: "Describe the visual content of this scene.",
      camera: "Describe camera movement.",
      voiceOver: "Write voice-over for this scene."
    });

    renderScenes();
    updateFinalPrompt();
    renderTimeline(getProjectData());
  });

  // =========================================
  // VIDEO MODEL PROMPTS (Gemini / Veo ready)
  // =========================================

  const CLIP_SECONDS = 8;

  const STYLE_PHRASES = {
    "Realistic Commercial": "Realistic commercial product video",
    "UGC Natural": "Authentic UGC-style smartphone video",
    "Cinematic": "Cinematic video",
    "Minimalist": "Clean minimalist product video",
    "Luxury Product Advertisement": "Luxury product advertisement",
    "Lifestyle Photography": "Warm lifestyle video",
    "Dynamic Social Media": "Fast-paced social media video",
    "3D Animation": "3D animated video"
  };

  const MUSIC_PHRASES = {
    "AI Director decides": "soft upbeat background music",
    "Upbeat commercial": "upbeat commercial background music",
    "Soft lifestyle": "soft lifestyle background music",
    "Cinematic": "cinematic background music",
    "Minimal ambient": "minimal ambient background music",
    "No music": "no background music"
  };

  function getCharacterPromptLine(data) {
    const characters = creativeConfig.characters;

    if (characters.length) {
      const primary = characters[0];
      const base = primary.prompt?.base || primary.description || primary.name;
      const consistency = primary.prompt?.consistency
        ? " " + primary.prompt.consistency
        : " Keep exactly the same person in every shot.";

      let line = `${base}${consistency}`;

      const extras = characters
        .slice(1, 3)
        .map(c => c.prompt?.base || c.name);

      if (extras.length) {
        line += ` Also featuring: ${extras.join("; ")}.`;
      }

      return line;
    }

    switch (data.presenterFallback) {
      case "No presenter — product only":
        return null;
      case "UGC Presenter":
        return "A friendly, relatable presenter talks naturally to the camera, casual everyday appearance — keep exactly the same person in every shot.";
      case "Professional Presenter":
        return "A polished professional presenter addresses the camera confidently, smart attire — keep exactly the same person in every shot.";
      case "AI Avatar":
        return "A consistent AI avatar presenter addresses the camera — identical face, hair, and outfit in every shot.";
      default:
        return "A consistent presenter character as described in the creative direction, the same appearance in every shot.";
    }
  }

  function buildClipPlan(data) {
    const singleMode = getRadio("productionMode") === "Single Video";
    let source = singleMode ? [] : scenes;

    if (!source.length) {
      let elapsed = 0;
      source = getSceneDefinitions(data).map((definition, index, list) => {
        const sceneDuration = index === list.length - 1
          ? data.duration - elapsed
          : Math.max(1, Math.round(data.duration * definition.ratio));
        elapsed += sceneDuration;
        return {
          title: definition.title,
          duration: sceneDuration,
          visual: definition.visual,
          camera: definition.camera,
          voiceOver: definition.voiceOver
        };
      });
    }

    const clips = [];

    source.forEach((scene, sceneIndex) => {
      let remaining = Math.max(1, Math.round(scene.duration));
      const totalParts = Math.max(1, Math.ceil(remaining / CLIP_SECONDS));
      let part = 1;

      while (remaining > 0) {
        clips.push({
          title: scene.title,
          visual: scene.visual,
          camera: scene.camera,
          voiceOver: scene.voiceOver,
          seconds: Math.min(CLIP_SECONDS, remaining),
          part,
          totalParts,
          sceneIndex
        });

        remaining -= CLIP_SECONDS;
        part += 1;
      }
    });

    return clips;
  }

  function makeClipPrompt(data, clip) {
    const lines = [];
    const visualTemplate = creativeConfig["visual-templates"][0];
    const environments = creativeConfig.environments;

    const style = visualTemplate
      ? `${visualTemplate.name} style`
      : (STYLE_PHRASES[data.visualStyle] || "Realistic video");

    const continuation = clip.totalParts > 1
      ? ` This is part ${clip.part} of ${clip.totalParts} of the "${clip.title}" scene — continue the same action, setting, and character.`
      : "";

    lines.push(`${style}, one continuous shot of about ${clip.seconds} seconds.${continuation}`);
    lines.push(`Visual: ${clip.visual}.`);
    lines.push(`Camera: ${clip.camera}.`);

    if (visualTemplate?.data?.lighting) {
      lines.push(`Lighting: ${visualTemplate.data.lighting}.`);
    }

    if (visualTemplate?.data?.colorPalette) {
      lines.push(`Color palette: ${visualTemplate.data.colorPalette}.`);
    }

    if (environments.length) {
      const env = environments[clip.sceneIndex % environments.length];
      lines.push(`Setting: ${env.prompt?.base || env.description}`);
    }

    if (data.creativeNotes) {
      lines.push(`Setting & mood: ${shorten(data.creativeNotes, 220)}.`);
    }

    const character = getCharacterPromptLine(data);
    if (character) {
      lines.push(`Character: ${character}`);
    }

    const productLine = shorten(data.description)
      ? `${data.productName} (${shorten(data.description)})`
      : data.productName;

    lines.push(
      `Product: ${productLine} — render the product exactly as shown in the attached reference images, with consistent design, colors, and label.`
    );

    const audio = [];
    const wantsVoice = data.voStyle !== "No voice-over";

    if (wantsVoice && clip.voiceOver) {
      const speaker = character ? "The presenter says" : "A warm voice-over narrates";
      audio.push(`${speaker}, in ${data.language}: "${clip.voiceOver.replace(/"/g, "'")}"`);
    } else {
      audio.push("no speech");
    }

    audio.push(MUSIC_PHRASES[data.musicStyle] || "soft background music");
    audio.push("realistic ambient sound matching the setting");
    audio.push("no subtitles and no on-screen text");

    lines.push(`Audio: ${audio.join("; ")}.`);
    lines.push(`Format: ${data.aspectRatio} aspect ratio.`);

    return lines.join("\n");
  }

  function renderClipPrompts(data) {
    const container = $("clipPrompts");
    const clips = buildClipPlan(data);

    if (!clips.length) {
      container.innerHTML = "<p class='section-intro'>Lengkapi form lalu jalankan AI Director.</p>";
      return;
    }

    container.innerHTML = "";

    clips.forEach((clip, index) => {
      const card = document.createElement("div");
      card.className = "clip-card";

      card.innerHTML = `
        <div class="clip-card-header">
          <strong>CLIP ${index + 1} / ${clips.length}</strong>
          <span>${escapeHTML(clip.title)} · ~${clip.seconds}s · ${escapeHTML(data.aspectRatio)}</span>
        </div>
        <textarea rows="7" readonly data-clip="${index}">${escapeHTML(makeClipPrompt(data, clip))}</textarea>
        <div class="output-actions">
          <button type="button" class="btn-secondary small-btn"
            data-copy-clip="${index}">Copy This Clip</button>
        </div>
      `;

      container.appendChild(card);
    });
  }

  $("clipPrompts").addEventListener("click", event => {
    const button = event.target.closest("[data-copy-clip]");
    if (!button) return;

    const area = document.querySelector(
      `#clipPrompts textarea[data-clip="${button.dataset.copyClip}"]`
    );

    if (area) {
      copyToClipboard(area.value, button, "Copied!", area);
    }
  });

  $("copyAllClipsBtn").addEventListener("click", () => {
    const areas = [...document.querySelectorAll("#clipPrompts textarea")];

    const text = areas
      .map((area, index) => `--- CLIP ${index + 1} ---\n${area.value}`)
      .join("\n\n");

    copyToClipboard(text, $("copyAllClipsBtn"), "All clips copied!");
  });

  // =========================================
  // AI DIRECTOR BRIEF (for LLMs)
  // =========================================

  function configBlockForBrief(data) {
    const characters = creativeConfig.characters;
    const environments = creativeConfig.environments;
    const story = creativeConfig.stories[0];
    const visual = creativeConfig["visual-templates"][0];

    const characterLine = characters.length
      ? characters.map(c => `${c.name} (v${c.version})`).join(", ")
      : data.presenterFallback;

    const consistency = characters.length && characters[0].prompt?.consistency
      ? [
          "",
          "CHARACTER CONSISTENCY:",
          characters[0].prompt.consistency
        ]
      : [];

    const storyLine = story
      ? `${story.name} (v${story.version})`
      : "Standard four-part flow";

    const visualLine = visual
      ? `${visual.name} (v${visual.version})`
      : data.visualStyle;

    return [
      "CREATIVE CONFIGURATION:",
      `CHARACTERS: ${characterLine}`,
      ...consistency,
      `ENVIRONMENTS: ${environments.length
        ? environments.map(e => `${e.name} (v${e.version})`).join(", ")
        : "—"}`,
      `STORY TEMPLATE: ${storyLine}`,
      `VISUAL TEMPLATE: ${visualLine}`
    ];
  }

  function makeFinalPrompt(data) {
    if (data.productionMode === "Single Video") {
      return [
        "WOKAI VIDEO GENERATION BRIEF",
        "",
        `PRODUCT: ${data.productName}`,
        `PRODUCT INFORMATION: ${data.description}`,
        `OBJECTIVE: ${data.objective}`,
        `PLATFORM: ${data.platform}`,
        `DURATION: ${data.duration} seconds`,
        `ASPECT RATIO: ${data.aspectRatio}`,
        `LANGUAGE: ${data.language}`,
        ...configBlockForBrief(data),
        `VISUAL STYLE (fallback): ${data.visualStyle}`,
        `VOICE-OVER: ${data.voStyle}`,
        `VOICE CHARACTER: ${data.voiceGender}`,
        `SUBTITLE: ${data.subtitleStyle}`,
        `MUSIC: ${data.musicStyle}`,
        "",
        "CREATIVE DIRECTION:",
        data.creativeNotes || "No additional direction.",
        "",
        "OPENING HOOK:",
        makeHook(data),
        "",
        "VIDEO SCRIPT:",
        makeScript(data),
        "",
        "PRODUCTION INSTRUCTION:",
        "Create one coherent video based on the brief above.",
        "Maintain product identity and visual consistency.",
        "Do not invent product specifications or claims.",
        "Use the supplied product reference images when available."
      ].join("\n");
    }

    const sceneText = scenes.map((scene, index) => {
      return [
        `SCENE ${index + 1}: ${scene.title}`,
        `Duration: ${scene.duration} seconds`,
        `Purpose: ${scene.purpose}`,
        `Visual: ${scene.visual}`,
        `Camera: ${scene.camera}`,
        `Voice-over: ${scene.voiceOver}`
      ].join("\n");
    }).join("\n\n");

    return [
      "WOKAI VIDEO GENERATION BRIEF",
      "",
      `PRODUCT: ${data.productName}`,
      `PRODUCT INFORMATION: ${data.description}`,
      `OBJECTIVE: ${data.objective}`,
      `PLATFORM: ${data.platform}`,
      `TOTAL DURATION TARGET: ${data.duration} seconds`,
      `ASPECT RATIO: ${data.aspectRatio}`,
      `LANGUAGE: ${data.language}`,
      ...configBlockForBrief(data),
      `VISUAL STYLE (fallback): ${data.visualStyle}`,
      `VOICE-OVER STYLE: ${data.voStyle}`,
      `VOICE CHARACTER: ${data.voiceGender}`,
      `SUBTITLE STYLE: ${data.subtitleStyle}`,
      `BACKGROUND MUSIC: ${data.musicStyle}`,
      "",
      "ADDITIONAL CREATIVE DIRECTION:",
      data.creativeNotes || "No additional direction.",
      "",
      "SCENE BREAKDOWN:",
      sceneText,
      "",
      "GLOBAL PRODUCTION INSTRUCTIONS:",
      "- Maintain consistent product appearance.",
      "- Maintain visual continuity between scenes.",
      "- Follow the requested aspect ratio.",
      "- Match voice-over and subtitles to scene timing.",
      "- Do not invent product specifications or claims.",
      "- Use supplied reference images when available.",
      "- Keep the final video suitable for the selected platform."
    ].join("\n");
  }

  function updateFinalPrompt() {
    const data = getProjectData();
    $("finalPrompt").value = makeFinalPrompt(data);
    renderClipPrompts(data);
  }

  // =========================================
  // METADATA & SEO
  // =========================================

  const OBJECTIVE_META = {
    "Product Showcase": { id: "Review & Fitur Terbaik", en: "Best Features Review", cta: "Tonton sampai habis untuk detail lengkapnya." },
    "Problem to Solution": { id: "Solusi Praktis untuk Masalah Ini", en: "A Practical Fix", cta: "Coba dan rasakan bedanya." },
    "Product Review": { id: "Review Jujur", en: "Honest Review", cta: "Simak kelebihan dan kekurangannya dulu." },
    "Unboxing": { id: "Unboxing & Isi Paket", en: "Unboxing & What's Inside", cta: "Lihat isinya sampai akhir." },
    "UGC Testimonial": { id: "Pengalaman Nyata", en: "Real Experience", cta: "Ini pengalaman jujurnya." },
    "Soft Selling": { id: "Kenalan Dulu", en: "Getting to Know It", cta: "Kenali dulu sebelum memutuskan." },
    "Direct Selling": { id: "Penawaran Terbaik", en: "Best Deal", cta: "Cek sekarang sebelum kehabisan." }
  };

  function generateMetadata(data) {
    const meta = OBJECTIVE_META[data.objective] || OBJECTIVE_META["Product Showcase"];
    const story = creativeConfig.stories[0];
    const characters = creativeConfig.characters;
    const environment = creativeConfig.environments[0];
    const isID = data.language === "Indonesian";
    const hook = makeHook(data);

    /* Titles */
    const titles = isID ? [
      `${data.productName} — ${meta.id}`,
      hook,
      `Wajib Tahu Sebelum Punya ${data.productName}`
    ] : [
      `${data.productName} — ${meta.en}`,
      hook,
      `What You Should Know About ${data.productName}`
    ];

    /* Description */
    const parts = [hook, shorten(data.description, 160)];

    if (story) {
      parts.push(isID
        ? `Disusun dengan alur "${story.name}".`
        : `Structured with the "${story.name}" flow.`);
    }
    if (characters.length) {
      parts.push(isID
        ? `Dibintangi ${characters.map(c => c.name).join(" & ")}.`
        : `Featuring ${characters.map(c => c.name).join(" & ")}.`);
    }
    if (environment) {
      parts.push(isID ? `Latar: ${environment.name}.` : `Setting: ${environment.name}.`);
    }
    parts.push(meta.cta);

    /* Hashtags */
    const camelize = value => value.replace(/[^a-zA-Z0-9]/g, "");
    const hashtags = new Set();

    data.productName.split(/\s+/).forEach(word => {
      if (word.length > 2) hashtags.add("#" + camelize(word));
    });
    hashtags.add("#" + camelize(data.productName));
    hashtags.add("#" + camelize(data.objective));
    characters.slice(0, 2).forEach(c => hashtags.add("#" + camelize(c.name)));
    if (story) hashtags.add("#" + camelize(story.name));

    if (data.platform.includes("TikTok") || data.platform.includes("Shorts") || data.platform.includes("Reels")) {
      hashtags.add("#shorts");
      hashtags.add("#fyp");
    } else {
      hashtags.add("#video");
    }

    const hashtagList = [...hashtags].filter(tag => tag.length > 2).slice(0, 10);

    /* Tags / keywords */
    const keywordSet = new Set();
    data.productName.toLowerCase().split(/\s+/).forEach(word => {
      if (word.length > 3) keywordSet.add(word);
    });
    keywordSet.add(data.objective.toLowerCase());
    keywordSet.add("review");
    keywordSet.add(data.platform.toLowerCase());
    if (story) keywordSet.add(story.name.toLowerCase());
    const tagList = [...keywordSet].slice(0, 8);

    return {
      title: titles[0],
      alt: titles[1],
      description: parts.join(" "),
      hashtags: hashtagList.join(" "),
      tags: tagList.join(", ")
    };
  }

  function applyMetadataToFields(metadata) {
    if (!metadata) return;
    $("metaTitle").value = metadata.title || "";
    $("metaAlt").value = metadata.alt || "";
    $("metaDesc").value = metadata.description || "";
    $("metaHashtags").value = metadata.hashtags || "";
    $("metaTags").value = metadata.tags || "";
  }

  function readMetadataFromFields() {
    return {
      title: getValue("metaTitle"),
      alt: getValue("metaAlt"),
      description: getValue("metaDesc"),
      hashtags: getValue("metaHashtags"),
      tags: getValue("metaTags")
    };
  }

  $("generateMetaBtn").addEventListener("click", () => {
    applyMetadataToFields(generateMetadata(getProjectData()));
    persistProjectStore();
    $("generateMetaBtn").textContent = "Dibuat!";
    setTimeout(() => {
      $("generateMetaBtn").textContent = "⚡ Generate";
    }, 1600);
  });

  $("copyMetaBtn").addEventListener("click", () => {
    const meta = readMetadataFromFields();
    const text = [
      `TITLE: ${meta.title}`,
      `ALTERNATIF: ${meta.alt}`,
      "",
      `DESKRIPSI:`,
      meta.description,
      "",
      `HASHTAG: ${meta.hashtags}`,
      `TAGS: ${meta.tags}`
    ].join("\n");

    copyToClipboard(text, $("copyMetaBtn"), "Metadata copied!");
  });

  ["metaTitle", "metaAlt", "metaDesc", "metaHashtags", "metaTags"].forEach(id => {
    $(id).addEventListener("input", persistProjectStore);
  });

  // =========================================
  // PROJECT STORE (metadata + attached clips)
  // =========================================

  const PROJECT_KEY = "wokai_vg_project_v1";

  let projectStore = { metadata: null, attached: [] };
  let clipFiles = {};

  function loadProjectStore() {
    try {
      const stored = JSON.parse(localStorage.getItem(PROJECT_KEY) || "{}");
      projectStore = {
        metadata: stored.metadata && typeof stored.metadata === "object"
          ? stored.metadata
          : null,
        attached: Array.isArray(stored.attached) ? stored.attached : []
      };
    } catch {
      projectStore = { metadata: null, attached: [] };
    }
  }

  function persistProjectStore() {
    if ($("directorResult").hidden) return;

    projectStore.metadata = readMetadataFromFields();

    projectStore.attached = Object.entries(clipFiles)
      .filter(([, file]) => file && file.fileName)
      .map(([index, file]) => ({
        clipIndex: Number(index),
        fileName: file.fileName,
        size: file.size || 0,
        duration: file.duration || 0
      }));

    try {
      localStorage.setItem(PROJECT_KEY, JSON.stringify(projectStore));
    } catch (error) {
      console.warn("Project store could not be saved:", error);
    }
  }

  loadProjectStore();

  /* Files from a previous session keep their metadata but need re-attaching. */
  projectStore.attached.forEach(entry => {
    clipFiles[entry.clipIndex] = {
      url: null,
      fileName: entry.fileName,
      size: entry.size,
      duration: entry.duration
    };
  });

  // =========================================
  // PROJECT TIMELINE (Phase 7)
  // =========================================

  function renderTimeline(data) {
    const clips = buildClipPlan(data);
    const strip = $("timelineStrip");
    const list = $("clipAttachList");

    if (!clips.length) {
      strip.innerHTML = "";
      list.innerHTML = "<p class='section-intro'>Jalankan AI Director untuk membangun timeline.</p>";
      $("timelineTotal").textContent = "0 clips";
      return;
    }

    strip.innerHTML = clips.map((clip, index) => {
      const file = clipFiles[index];
      const state = file?.url ? "ready" : "missing";
      const title = `CLIP ${index + 1} — ${clip.title} (~${clip.seconds}s)` +
        (file?.fileName ? ` · ${file.fileName}` : "");
      return `<div class="tl-block ${state}" title="${escapeHTML(title)}"
        style="flex-grow: ${Math.max(clip.seconds, 1)}">
        <span>${index + 1}</span>
      </div>`;
    }).join("");

    list.innerHTML = clips.map((clip, index) => {
      const file = clipFiles[index];

      const statusHTML = file?.url
        ? `<span class="tl-status ready">Ready${file.duration ? " · " + file.duration.toFixed(1) + "s" : ""}</span>`
        : file?.fileName
          ? `<span class="tl-status missing">Re-attach: ${escapeHTML(file.fileName)}</span>`
          : `<span class="tl-status missing">Belum ada file</span>`;

      const bodyHTML = file?.url
        ? `<video controls preload="metadata" src="${file.url}"></video>
           <div class="tl-file-row">
             <span class="tl-filename">${escapeHTML(file.fileName)}</span>
             <button type="button" class="scene-delete"
               data-remove-clip="${index}">Remove</button>
           </div>`
        : `<label class="attach-btn">
             ⬆ Lampirkan hasil generate
             <input type="file" accept="video/*" hidden data-clip-index="${index}">
           </label>`;

      return `
        <div class="tl-clip">
          <div class="tl-clip-head">
            <strong>CLIP ${index + 1}</strong>
            <span>${escapeHTML(clip.title)} · ~${clip.seconds}s</span>
            ${statusHTML}
          </div>
          <div class="tl-clip-body">${bodyHTML}</div>
        </div>
      `;
    }).join("");

    const attachedCount = clips.filter((_, index) => clipFiles[index]?.url).length;
    const totalSeconds = clips.reduce((sum, clip) => sum + clip.seconds, 0);
    $("timelineTotal").textContent =
      `${totalSeconds}s · ${clips.length} clips · ${attachedCount} attached`;
  }

  $("clipAttachList").addEventListener("change", event => {
    const input = event.target.closest("input[type=file][data-clip-index]");
    if (!input) return;

    const file = input.files[0];
    if (!file) return;

    const index = Number(input.dataset.clipIndex);

    if (clipFiles[index]?.url) {
      URL.revokeObjectURL(clipFiles[index].url);
    }

    clipFiles[index] = {
      url: URL.createObjectURL(file),
      fileName: file.name,
      size: file.size,
      duration: 0
    };

    const probe = document.createElement("video");
    probe.preload = "metadata";
    probe.src = clipFiles[index].url;

    probe.onloadedmetadata = () => {
      if (clipFiles[index]) {
        clipFiles[index].duration = probe.duration;
        renderTimeline(getProjectData());
        persistProjectStore();
      }
    };

    persistProjectStore();
    renderTimeline(getProjectData());
  });

  $("clipAttachList").addEventListener("click", event => {
    const button = event.target.closest("[data-remove-clip]");
    if (!button) return;

    const index = Number(button.dataset.removeClip);

    if (clipFiles[index]?.url) {
      URL.revokeObjectURL(clipFiles[index].url);
    }

    delete clipFiles[index];
    persistProjectStore();
    renderTimeline(getProjectData());
  });

  $("playAllBtn").addEventListener("click", () => {
    const data = getProjectData();
    const clips = buildClipPlan(data);

    const playlist = clips
      .map((clip, index) => ({ clip, file: clipFiles[index], index }))
      .filter(entry => entry.file?.url);

    if (!playlist.length) {
      alert("Belum ada klip yang dilampirkan. Lampirkan file hasil generate terlebih dahulu.");
      return;
    }

    const video = $("playerVideo");
    $("playerModal").classList.add("open");

    let position = 0;

    const playAt = () => {
      const entry = playlist[position];
      video.src = entry.file.url;
      $("playerStatus").textContent =
        `CLIP ${entry.index + 1}/${clips.length} — ${entry.clip.title}`;
      video.play();
    };

    video.onended = () => {
      position += 1;
      if (position < playlist.length) {
        playAt();
      } else {
        $("playerStatus").textContent = "Selesai — semua klip sudah diputar.";
      }
    };

    playAt();
  });

  $("exportProjectBtn").addEventListener("click", () => {
    const data = getProjectData();
    const clips = buildClipPlan(data);

    const payload = {
      app: "WOKAI",
      formatVersion: 1,
      exportType: "video-project",
      exportedAt: new Date().toISOString(),
      product: {
        name: data.productName,
        url: data.productUrl,
        description: data.description,
        objective: data.objective,
        platform: data.platform,
        duration: data.duration,
        aspectRatio: data.aspectRatio,
        language: data.language
      },
      creativeConfig: window.WOKAIData
        ? WOKAIData.getSelectionRefs().map(ref => {
            const item = WOKAIData.getById(ref.id);
            return {
              id: ref.id,
              version: ref.version,
              type: item?.type || null,
              name: item?.name || null
            };
          })
        : [],
      metadata: readMetadataFromFields(),
      productionMode: data.productionMode,
      scenes: scenes.map(scene => ({
        title: scene.title,
        duration: scene.duration,
        purpose: scene.purpose,
        visual: scene.visual,
        camera: scene.camera,
        voiceOver: scene.voiceOver
      })),
      clips: clips.map((clip, index) => ({
        index,
        title: clip.title,
        seconds: clip.seconds,
        prompt: makeClipPrompt(data, clip),
        attachedFile: clipFiles[index]?.fileName || null
      }))
    };

    downloadFile(
      JSON.stringify(payload, null, 2),
      "WOKAI_Video_Project.json",
      "application/json"
    );
  });

  // =========================================
  // GENERATE WORKSPACE
  // =========================================

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    loadCreativeConfig();

    const data = getProjectData();

    if (!data.productName || !data.description) {
      alert("Lengkapi informasi produk terlebih dahulu.");
      return;
    }

    if (data.productionMode === "Scene-Based") {
      createInitialScenes(data);
    } else {
      scenes = [];
      $("sceneList").innerHTML =
        "<p>Single Video mode aktif. Tidak menggunakan editor scene terpisah.</p>";
    }

    $("conceptOutput").textContent = makeConcept(data);
    $("hookOutput").textContent = makeHook(data);
    $("scriptOutput").textContent = makeScript(data);

    $("directorEmpty").hidden = true;
    $("directorResult").hidden = false;

    updateFinalPrompt();
    renderTimeline(data);

    if (projectStore.metadata) {
      applyMetadataToFields(projectStore.metadata);
    } else {
      applyMetadataToFields(generateMetadata(data));
      persistProjectStore();
    }

    $("directorWorkspace").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  // =========================================
  // KEEP PROMPTS IN SYNC
  // =========================================

  [
    "presenterFallback", "visualStyle", "voStyle", "voiceGender",
    "subtitleStyle", "musicStyle", "aspectRatio", "language", "platform"
  ].forEach(id => {
    $(id).addEventListener("change", () => {
      if ($("directorResult").hidden) return;
      updateFinalPrompt();
    });
  });

  ["objective", "productionMode"].forEach(name => {
    document.querySelectorAll(`input[name="${name}"]`).forEach(input => {
      input.addEventListener("change", () => {
        if ($("directorResult").hidden) return;
        updateFinalPrompt();
        renderTimeline(getProjectData());
      });
    });
  });

  // =========================================
  // COPY PROMPT / EXPORT TXT
  // =========================================

  $("copyPromptBtn").addEventListener("click", () => {
    copyToClipboard($("finalPrompt").value, $("copyPromptBtn"));
  });

  $("downloadTxtBtn").addEventListener("click", () => {
    downloadFile($("finalPrompt").value, "WOKAI_Video_Prompt.txt", "text/plain;charset=utf-8");
  });

  // =========================================
  // RESET
  // =========================================

  form.addEventListener("reset", () => {
    setTimeout(() => {
      selectedFiles = [];
      scenes = [];
      sceneCounter = 0;

      $("imagePreview").innerHTML = "";
      $("imageStatus").textContent =
        "Pilih hingga 6 gambar referensi. Gambar hanya dipratinjau di browser.";

      $("customDurationWrap").hidden = true;
      $("directorEmpty").hidden = false;
      $("directorResult").hidden = true;
    }, 0);
  });

  // =========================================
  // INITIALIZATION
  // =========================================

  loadCreativeConfig();
  renderConfigSlots();

});
