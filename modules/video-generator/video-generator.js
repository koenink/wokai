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

  function createInitialScenes(data) {
    const duration = data.duration;

    const definitions = [
      {
        title: "Opening Hook",
        ratio: 0.2,
        purpose: "Menarik perhatian penonton.",
        visual: `Opening visual yang memperkenalkan ${data.productName}.`
      },
      {
        title: "Product Introduction",
        ratio: 0.25,
        purpose: "Memperkenalkan produk.",
        visual: `Tampilkan ${data.productName} dengan jelas dan menarik.`
      },
      {
        title: "Main Product Information",
        ratio: 0.35,
        purpose: "Menyampaikan informasi produk.",
        visual: "Tampilkan detail produk berdasarkan deskripsi yang diberikan."
      },
      {
        title: "Closing",
        ratio: 0.2,
        purpose: "Menutup video.",
        visual: "Closing shot produk dan ajakan melihat informasi produk."
      }
    ];

    let elapsed = 0;

    scenes = definitions.map((definition, index) => {
      const sceneDuration = index === definitions.length - 1
        ? duration - elapsed
        : Math.max(1, Math.round(duration * definition.ratio));

      const scene = {
        id: ++sceneCounter,
        title: definition.title,
        duration: sceneDuration,
        purpose: definition.purpose,
        visual: definition.visual,
        camera: index === 0
          ? "Dynamic opening shot"
          : "Smooth cinematic camera movement",
        voiceOver: index === 0
          ? makeHook(data)
          : index === 1
            ? `Perkenalkan ${data.productName}.`
            : index === 2
              ? "Sampaikan informasi produk yang telah diberikan."
              : "Pelajari lebih lanjut mengenai produk ini."
      };

      elapsed += sceneDuration;
      return scene;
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
  // FINAL PROMPT
  // =========================================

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
        `STORY TEMPLATE: ${data.template}`,
        `CHARACTER: ${data.character}`,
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
      `CHARACTER: ${data.character}`,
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
    $("finalPrompt").value = makeFinalPrompt(getProjectData());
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
