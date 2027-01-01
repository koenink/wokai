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
      template: getRadio("template"),
      character: getValue("character"),
      visualStyle: getValue("visualStyle"),
      creativeNotes: getValue("creativeNotes"),
      voStyle: getValue("voStyle"),
      voiceGender: getValue("voiceGender"),
      subtitleStyle: getValue("subtitleStyle"),
      musicStyle: getValue("musicStyle"),
      productionMode: getRadio("productionMode")
    };
  }

  // =========================================
  // CUSTOM DURATION
  // =========================================

  $("duration").addEventListener("change", () => {
    $("customDurationWrap").hidden =
      getValue("duration") !== "custom";
  });

  // =========================================
  // CREATIVE LIBRARY CHARACTERS
  // =========================================

  function loadLibraryCharacters() {
    const group = $("libraryCharacters");
    if (!group) return;

    if (!window.WOKAIData) {
      group.remove();
      return;
    }

    WOKAIData.refresh();
    const characters = WOKAIData.getCharacters();

    if (!characters.length) {
      group.remove();
      $("characterHint").textContent =
        "Belum ada karakter di Creative Library — buka halaman Library untuk menambahnya.";
      return;
    }

    const previous = $("character").value;
    group.innerHTML = "";

    characters.forEach(character => {
      const option = document.createElement("option");
      option.value = "lib:" + character.id;
      option.textContent = character.subcategory
        ? `${character.name} — ${character.subcategory}`
        : character.name;
      group.appendChild(option);
    });

    /* Keep the current selection if the character still exists. */
    if (previous.startsWith("lib:")) {
      const stillExists = characters.some(
        character => "lib:" + character.id === previous
      );
      $("character").value = stillExists ? previous : "No presenter — product only";
    }
  }

  loadLibraryCharacters();

  window.addEventListener("pageshow", loadLibraryCharacters);

  /* Keep prompts in sync while configuration changes. */
  [
    "character", "visualStyle", "voStyle", "voiceGender",
    "subtitleStyle", "musicStyle", "aspectRatio", "language",
    "platform"
  ].forEach(id => {
    $(id).addEventListener("change", () => {
      if ($("directorResult").hidden) return;
      updateFinalPrompt();
    });
  });

  ["objective", "template", "productionMode"].forEach(name => {
    document.querySelectorAll(`input[name="${name}"]`).forEach(input => {
      input.addEventListener("change", () => {
        if ($("directorResult").hidden) return;
        updateFinalPrompt();
      });
    });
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
    return `Video promosi ${data.productName} dengan pendekatan ${data.objective}. Menggunakan template ${data.template}, gaya visual ${data.visualStyle}, dan target platform ${data.platform}. Durasi target ${data.duration} detik dengan format ${data.aspectRatio}.`;
  }

  function makeHook(data) {
    const hooks = {
      "Product Showcase":
        `Kenali ${data.productName} lebih dekat!`,
      "Problem to Solution":
        `Punya masalah yang mungkin bisa dibantu oleh ${data.productName}?`,
      "Product Review":
        `Mari kita lihat lebih dekat ${data.productName}.`,
      "Unboxing":
        `Yuk, kita buka dan lihat ${data.productName}!`,
      "UGC Testimonial":
        `Ini pengalaman yang ingin saya bagikan tentang ${data.productName}.`,
      "Soft Selling":
        `Sedang mencari produk seperti ini? Kenalan dulu dengan ${data.productName}.`,
      "Direct Selling":
        `Pertimbangkan ${data.productName} untuk kebutuhanmu.`
    };

    return hooks[data.objective] || `Kenali ${data.productName}.`;
  }

  function makeScript(data) {
    const duration = data.duration;
    const hook = makeHook(data);

    const sections = [
      {
        title: "Opening",
        percentage: 0.2,
        text: hook
      },
      {
        title: "Product Introduction",
        percentage: 0.25,
        text: `Perkenalkan ${data.productName}. ${data.description}`
      },
      {
        title: "Main Information",
        percentage: 0.35,
        text: `Tampilkan informasi dan karakteristik produk berdasarkan data yang diberikan.`
      },
      {
        title: "Closing",
        percentage: 0.2,
        text: data.objective === "Direct Selling"
          ? "Cari tahu informasi produk dan pertimbangkan untuk membelinya."
          : "Pelajari lebih lanjut mengenai produk ini."
      }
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
  // =========================================

  /* Shared scene definitions — used by the Scene Editor (Scene-Based
     mode) and by the clip plan in Single Video mode. Visual and camera
     texts are written as actual visual descriptions because they are
     passed directly into video model prompts. */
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
        camera: definition.camera,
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
  });

  // =========================================
  // VIDEO MODEL PROMPTS (Gemini / Veo ready)
  // =========================================
  // Video models generate ONE short clip per generation (Veo: ~8s with
  // audio) from natural-language, single-shot descriptions. The AI
  // Director brief is for LLMs; these clip prompts are for the actual
  // video model.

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

  function getSelectedLibraryCharacter(data) {
    if (!data.character.startsWith("lib:") || !window.WOKAIData) {
      return null;
    }

    const item = WOKAIData.getById(data.character.slice(4));

    return item
      ? {
          name: item.name,
          base: item.prompt?.base || "",
          consistency: item.prompt?.consistency || ""
        }
      : null;
  }

  function getCharacterPromptLine(data) {
    const libraryCharacter = getSelectedLibraryCharacter(data);

    if (libraryCharacter) {
      const description = libraryCharacter.base || libraryCharacter.name;
      const consistency = libraryCharacter.consistency
        ? " " + libraryCharacter.consistency
        : " Keep exactly the same person in every shot.";
      return `${description}${consistency}`;
    }

    switch (data.character) {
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

  function shorten(text, max = 180) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    return clean.length > max ? clean.slice(0, max - 1).trimEnd() + "…" : clean;
  }

  /* Split scenes into clips the video model can actually generate. */
  function buildClipPlan(data) {
    const singleMode = getRadio("productionMode") === "Single Video";
    let source = singleMode ? [] : scenes;

    if (!source.length) {
      /* Single Video mode — derive the clip plan from the script flow. */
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

    source.forEach(scene => {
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
          totalParts
        });

        remaining -= CLIP_SECONDS;
        part += 1;
      }
    });

    return clips;
  }

  function makeClipPrompt(data, clip) {
    const lines = [];
    const style = STYLE_PHRASES[data.visualStyle] || "Realistic video";

    const continuation = clip.totalParts > 1
      ? ` This is part ${clip.part} of ${clip.totalParts} of the "${clip.title}" scene — continue the same action, setting, and character.`
      : "";

    lines.push(
      `${style}, one continuous shot of about ${clip.seconds} seconds.${continuation}`
    );
    lines.push(`Visual: ${clip.visual}.`);
    lines.push(`Camera: ${clip.camera}.`);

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
      const speaker = character
        ? "The presenter says"
        : "A warm voice-over narrates";

      audio.push(
        `${speaker}, in ${data.language}: "${clip.voiceOver.replace(/"/g, "'")}"`
      );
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
      container.innerHTML =
        "<p class='section-intro'>Lengkapi form lalu jalankan AI Director.</p>";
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
      /* Clipboard blocked (e.g. browser permission) — select the text
         so the user can copy manually. */
      sourceArea.focus();
      sourceArea.select();
      button.textContent = "Selected — press Ctrl+C";
    } else {
      button.textContent = "Clipboard blocked — copy per clip";
    }

    setTimeout(() => {
      button.textContent = original;
    }, success ? 1600 : 3000);

    return success;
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
  // FINAL PROMPT (AI Director Brief — for LLMs)
  // =========================================

  function makeFinalPrompt(data) {
    const libraryCharacter = getSelectedLibraryCharacter(data);

    const characterLine = libraryCharacter
      ? `${libraryCharacter.name} (Creative Library)`
      : data.character;

    const characterConsistencyLines = libraryCharacter?.consistency
      ? [
          "",
          "CHARACTER CONSISTENCY:",
          libraryCharacter.consistency
        ]
      : [];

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
        `STORY TEMPLATE: ${data.template}`,
        `CHARACTER: ${characterLine}`,
        ...characterConsistencyLines,
        `VISUAL STYLE: ${data.visualStyle}`,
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
      `STORY TEMPLATE: ${data.template}`,
      `CHARACTER: ${characterLine}`,
      ...characterConsistencyLines,
      `VISUAL STYLE: ${data.visualStyle}`,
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
  // GENERATE WORKSPACE
  // =========================================

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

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

    $("directorWorkspace").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  // =========================================
  // COPY PROMPT
  // =========================================

  $("copyPromptBtn").addEventListener("click", async () => {
    const text = $("finalPrompt").value;

    try {
      await navigator.clipboard.writeText(text);
      $("copyPromptBtn").textContent = "Copied!";
    } catch {
      $("finalPrompt").select();
      document.execCommand("copy");
      $("copyPromptBtn").textContent = "Copied!";
    }

    setTimeout(() => {
      $("copyPromptBtn").textContent = "Copy Prompt";
    }, 1800);
  });

  // =========================================
  // EXPORT TXT
  // =========================================

  $("downloadTxtBtn").addEventListener("click", () => {
    const text = $("finalPrompt").value;
    const blob = new Blob([text], {
      type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "WOKAI_Video_Prompt.txt";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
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

});
