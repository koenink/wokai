
/* =========================================================
   WOKAI CREATIVE LIBRARY
   Version: 1.0
   Storage: LocalStorage
   ========================================================= */

const STORAGE_KEY = "wokai_creative_library_v1";
const SELECTION_KEY = "wokai_project_selection_v1";

const TYPE_LABELS = {
  characters: "Character",
  environments: "Environment",
  stories: "Story Template",
  "visual-templates": "Visual Template"
};

const TYPE_SYMBOLS = {
  characters: "♙",
  environments: "▧",
  stories: "▤",
  "visual-templates": "◈"
};

const SEED_DATA = [

  // CHARACTERS
  {
    id: "char-001",
    type: "characters",
    name: "Alex Morgan",
    category: "UGC Presenter",
    description: "Friendly and relatable presenter for product reviews, lifestyle content, and social media promotions.",
    tags: ["ugc", "presenter", "lifestyle", "friendly"],
    preview: "",
    promptGuidance: "Maintain a consistent adult presenter identity, natural facial expressions, realistic skin texture, approachable personality, and natural body language. Preserve the same hairstyle, facial structure, and wardrobe continuity across scenes.",
    metadata: {
      personality: "Friendly, confident, approachable",
      appearance: "Adult presenter, natural appearance",
      voiceProfile: "Warm conversational voice",
      visualIdentity: "Natural UGC photography",
      referenceAssets: "",
      consistencyPrompt: "Keep facial identity, hairstyle, and proportions consistent."
    },
    source: "builtin",
    owner: "global"
  },
  {
    id: "char-002",
    type: "characters",
    name: "Sophia Lifestyle",
    category: "Lifestyle Model",
    description: "Elegant lifestyle character suitable for fashion, beauty, home, and everyday product content.",
    tags: ["female", "fashion", "beauty", "lifestyle"],
    preview: "",
    promptGuidance: "Use elegant natural body language, realistic skin details, expressive eyes, and refined lifestyle styling. Maintain consistent facial features and hair identity throughout the production.",
    metadata: {
      personality: "Elegant, calm, confident",
      appearance: "Adult female lifestyle model",
      voiceProfile: "Soft and clear",
      visualIdentity: "Elegant lifestyle photography",
      referenceAssets: "",
      consistencyPrompt: "Preserve face, hairstyle, and overall identity."
    },
    source: "builtin",
    owner: "global"
  },
  {
    id: "char-003",
    type: "characters",
    name: "Tech Robot",
    category: "Mascot / Robot",
    description: "Modern friendly robot mascot for technology, educational, and futuristic content.",
    tags: ["robot", "mascot", "technology", "futuristic"],
    preview: "",
    promptGuidance: "Maintain the same robot body proportions, material finish, color scheme, eye design, and recognizable silhouette in every scene.",
    metadata: {
      personality: "Curious, helpful, energetic",
      appearance: "Compact futuristic robot",
      voiceProfile: "Friendly synthetic voice",
      visualIdentity: "Stylized 3D",
      referenceAssets: "",
      consistencyPrompt: "Preserve robot design and proportions."
    },
    source: "builtin",
    owner: "global"
  },

  // ENVIRONMENTS
  {
    id: "env-001",
    type: "environments",
    name: "Modern Kitchen",
    category: "Home Interior",
    description: "Bright contemporary kitchen with clean surfaces, natural daylight, and a comfortable lifestyle atmosphere.",
    tags: ["kitchen", "home", "modern", "daylight"],
    preview: "",
    promptGuidance: "Use a modern kitchen with natural window light, neutral surfaces, realistic materials, subtle decor, and consistent spatial layout between shots.",
    metadata: {
      locationType: "Residential kitchen",
      visualStyle: "Modern minimalist",
      mood: "Warm and comfortable",
      lighting: "Soft natural daylight",
      colorPalette: "Cream, white, warm wood",
      referenceAssets: ""
    },
    source: "builtin",
    owner: "global"
  },
  {
    id: "env-002",
    type: "environments",
    name: "Professional Studio",
    category: "Studio / Commercial",
    description: "Controlled professional studio environment for product advertising and commercial photography.",
    tags: ["studio", "commercial", "product", "professional"],
    preview: "",
    promptGuidance: "Use a clean professional studio, controlled lighting, uncluttered background, realistic shadows, and carefully managed product reflections.",
    metadata: {
      locationType: "Photography studio",
      visualStyle: "Professional commercial",
      mood: "Premium and polished",
      lighting: "Controlled softbox lighting",
      colorPalette: "Neutral gray and white",
      referenceAssets: ""
    },
    source: "builtin",
    owner: "global"
  },
  {
    id: "env-003",
    type: "environments",
    name: "Urban Night Street",
    category: "City / Street",
    description: "Cinematic urban street environment with atmospheric night lighting and reflections.",
    tags: ["urban", "night", "cinematic", "city"],
    preview: "",
    promptGuidance: "Create a coherent urban night environment with practical street lights, wet pavement reflections where appropriate, realistic architecture, and atmospheric depth.",
    metadata: {
      locationType: "Urban street",
      visualStyle: "Cinematic realism",
      mood: "Atmospheric and energetic",
      lighting: "Neon and practical street lights",
      colorPalette: "Deep blue, amber, dark gray",
      referenceAssets: ""
    },
    source: "builtin",
    owner: "global"
  },

  // STORY TEMPLATES
  {
    id: "story-001",
    type: "stories",
    name: "Problem to Solution",
    category: "Product Marketing",
    description: "A story that introduces a relatable problem and demonstrates how a product or service provides a solution.",
    tags: ["marketing", "problem", "solution", "product"],
    preview: "",
    promptGuidance: "Structure: 1. Strong problem hook. 2. Show the frustrating situation. 3. Introduce the solution. 4. Demonstrate the product or service. 5. Show the benefit. 6. End with an appropriate call to action.",
    metadata: {
      storyStructure: "Problem → Agitation → Solution → Demonstration → Benefit → CTA",
      openingHook: "Present a relatable problem immediately.",
      narrativeProgression: "Move from frustration to discovery and resolution.",
      emotionalDirection: "Concern → Relief → Confidence",
      ending: "Clear and relevant CTA",
      recommendedDuration: "30–60 seconds",
      suitableObjectives: "Product promotion, advertising, UGC"
    },
    source: "builtin",
    owner: "global"
  },
  {
    id: "story-002",
    type: "stories",
    name: "Mystery Reveal",
    category: "Entertainment / Reveal",
    description: "Build curiosity through visual clues before revealing the main subject or product.",
    tags: ["mystery", "reveal", "hook", "entertainment"],
    preview: "",
    promptGuidance: "Structure: 1. Curiosity-driven opening. 2. Show partial clues. 3. Build anticipation. 4. Reveal the subject. 5. Explain or demonstrate its importance. 6. End with a memorable final moment.",
    metadata: {
      storyStructure: "Hook → Clues → Suspense → Reveal → Explanation → Ending",
      openingHook: "Create an unanswered question.",
      narrativeProgression: "Gradually reveal visual information.",
      emotionalDirection: "Curiosity → Suspense → Surprise",
      ending: "Memorable reveal or reaction",
      recommendedDuration: "15–45 seconds",
      suitableObjectives: "Entertainment, product reveal, storytelling"
    },
    source: "builtin",
    owner: "global"
  },
  {
    id: "story-003",
    type: "stories",
    name: "Emotional Journey",
    category: "Emotional Storytelling",
    description: "A character-driven story that develops an emotional connection through a meaningful experience.",
    tags: ["emotional", "storytelling", "character", "drama"],
    preview: "",
    promptGuidance: "Structure: 1. Introduce the character and situation. 2. Establish an emotional need. 3. Introduce a challenge. 4. Show a meaningful decision or change. 5. Resolve the emotional journey. 6. End with a resonant moment.",
    metadata: {
      storyStructure: "Introduction → Need → Challenge → Change → Resolution",
      openingHook: "Begin with a relatable emotional situation.",
      narrativeProgression: "Develop the character through meaningful events.",
      emotionalDirection: "Connection → Tension → Growth → Resolution",
      ending: "Emotional payoff",
      recommendedDuration: "45–120 seconds",
      suitableObjectives: "Drama, storytelling, brand films"
    },
    source: "builtin",
    owner: "global"
  },

  // VISUAL TEMPLATES
  {
    id: "visual-001",
    type: "visual-templates",
    name: "Cinematic Product Commercial",
    category: "Commercial",
    description: "Premium cinematic product presentation using controlled camera movements and dramatic lighting.",
    tags: ["cinematic", "commercial", "product", "premium"],
    preview: "",
    promptGuidance: "Use cinematic framing, controlled camera movement, premium lighting, detailed product close-ups, realistic material rendering, and deliberate visual transitions.",
    metadata: {
      composition: "Hero product composition",
      camera: "Slow dolly, macro close-up, controlled orbit",
      lighting: "Dramatic studio lighting",
      colorPalette: "Deep neutral with highlights",
      motion: "Smooth and deliberate",
      visualStyle: "Photorealistic cinematic",
      recommendedUse: "Premium product advertisements"
    },
    source: "builtin",
    owner: "global"
  },
  {
    id: "visual-002",
    type: "visual-templates",
    name: "Natural UGC Style",
    category: "Social Media",
    description: "Authentic creator-style visual direction with natural framing and relatable everyday scenes.",
    tags: ["ugc", "social-media", "natural", "creator"],
    preview: "",
    promptGuidance: "Use natural handheld framing, realistic environments, conversational presentation, authentic gestures, and soft available light. Avoid overly polished commercial staging.",
    metadata: {
      composition: "Medium shot and product close-up",
      camera: "Natural handheld movement",
      lighting: "Available light",
      colorPalette: "Natural and neutral",
      motion: "Casual and authentic",
      visualStyle: "Realistic UGC",
      recommendedUse: "Reviews, testimonials, affiliate videos"
    },
    source: "builtin",
    owner: "global"
  },
  {
    id: "visual-003",
    type: "visual-templates",
    name: "Minimalist Explainer",
    category: "Educational",
    description: "Clean visual communication using simple layouts, clear typography, and focused visual hierarchy.",
    tags: ["minimalist", "explainer", "education", "clean"],
    preview: "",
    promptGuidance: "Use a clean composition, clear subject hierarchy, restrained colors, readable text areas, simple transitions, and uncluttered backgrounds.",
    metadata: {
      composition: "Structured visual hierarchy",
      camera: "Static or subtle movement",
      lighting: "Even soft lighting",
      colorPalette: "Neutral with one accent",
      motion: "Simple transitions",
      visualStyle: "Minimalist motion design",
      recommendedUse: "Education and explainers"
    },
    source: "builtin",
    owner: "global"
  }
];

let libraryData = [];
let selectedIds = [];
let activeCategory = "all";
let toastTimer = null;

/* ---------- BASIC HELPERS ---------- */

const $ = id => document.getElementById(id);

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function makeId(type) {
  return type.slice(0, 4) + "-" +
    Date.now().toString(36) + "-" +
    Math.random().toString(36).slice(2, 7);
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2300);
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(libraryData));
  updateStats();
}

function saveSelection() {
  localStorage.setItem(SELECTION_KEY, JSON.stringify(selectedIds));
  updateStats();
}

function loadData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        libraryData = parsed;
      } else {
        libraryData = [...SEED_DATA];
      }
    } else {
      libraryData = [...SEED_DATA];
      saveData();
    }
  } catch (error) {
    console.error("Library data could not be loaded:", error);
    libraryData = [...SEED_DATA];
  }

  try {
    const storedSelection = JSON.parse(
      localStorage.getItem(SELECTION_KEY) || "[]"
    );
    selectedIds = Array.isArray(storedSelection)
      ? storedSelection
      : [];
  } catch {
    selectedIds = [];
  }

  // Remove selections that no longer exist.
  selectedIds = selectedIds.filter(id =>
    libraryData.some(item => item.id === id)
  );

  saveSelection();
}

function getItem(id) {
  return libraryData.find(item => item.id === id);
}

function getTags(item) {
  return Array.isArray(item.tags) ? item.tags : [];
}

function formatDate(value) {
  if (!value) return "Not recorded";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not recorded";

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

/* ---------- COUNTERS ---------- */

function updateStats() {
  const count = type =>
    libraryData.filter(item => item.type === type).length;

  $("countCharacters").textContent = count("characters");
  $("countEnvironments").textContent = count("environments");
  $("countStories").textContent = count("stories");
  $("countVisuals").textContent = count("visual-templates");

  $("cardCharactersCount").textContent = count("characters");
  $("cardEnvironmentsCount").textContent = count("environments");
  $("cardStoriesCount").textContent = count("stories");
  $("cardVisualsCount").textContent = count("visual-templates");

  $("allCategoryCount").textContent = libraryData.length;
  $("selectedCount").textContent = selectedIds.length;
}

/* ---------- CATEGORY AND FILTER ---------- */

function setCategory(category) {
  activeCategory = category;

  document.querySelectorAll(".category-card").forEach(card => {
    card.classList.toggle(
      "active",
      card.dataset.category === category
    );
  });

  document.querySelectorAll(".category-nav").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === category
    );
  });

  updateSubcategoryOptions();
  renderLibrary();
}

function updateSubcategoryOptions() {
  const select = $("subcategoryFilter");
  const previous = select.value;

  const items = activeCategory === "all"
    ? libraryData
    : libraryData.filter(item => item.type === activeCategory);

  const categories = [...new Set(
    items.map(item => item.category).filter(Boolean)
  )].sort((a, b) => a.localeCompare(b));

  select.innerHTML = '<option value="all">All subcategories</option>';

  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    select.appendChild(option);
  });

  if (categories.includes(previous)) {
    select.value = previous;
  }
}

/* ---------- RENDER COLLECTIONS ---------- */

function renderLibrary() {
  const grid = $("libraryGrid");
  const keyword = $("searchInput").value.trim().toLowerCase();
  const subcategory = $("subcategoryFilter").value;
  const source = $("sourceFilter").value;
  const sort = $("sortFilter").value;

  let items = libraryData.filter(item => {
    const categoryMatch =
      activeCategory === "all" || item.type === activeCategory;

    const searchText = [
      item.name,
      item.category,
      item.description,
      ...getTags(item)
    ].join(" ").toLowerCase();

    const searchMatch = searchText.includes(keyword);
    const subcategoryMatch =
      subcategory === "all" || item.category === subcategory;

    const sourceMatch =
      source === "all" || item.source === source;

    return categoryMatch && searchMatch &&
      subcategoryMatch && sourceMatch;
  });

  if (sort === "name") {
    items.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "newest") {
    items.sort((a, b) =>
      new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    );
  } else {
    items.sort((a, b) =>
      new Date(a.createdAt || 0) - new Date(b.createdAt || 0)
    );
  }

  grid.innerHTML = "";
  $("resultCount").textContent = `${items.length} items`;
  $("emptyState").hidden = items.length !== 0;

  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "library-card";

    const preview = item.preview
      ? `<img src="${escapeHTML(item.preview)}"
          alt="${escapeHTML(item.name)}"
          onerror="this.style.display='none'">`
      : `<span class="preview-symbol">${
          TYPE_SYMBOLS[item.type] || "✦"
        }</span>`;

    const tags = getTags(item).slice(0, 3).map(tag =>
      `<span class="tag">${escapeHTML(tag)}</span>`
    ).join("");

    const isSelected = selectedIds.includes(item.id);

    card.innerHTML = `
      <div class="card-preview">
        ${preview}
        <span class="card-type">${escapeHTML(TYPE_LABELS[item.type])}</span>
      </div>

      <div class="card-body">
        <div class="card-meta">${escapeHTML(item.category)}</div>
        <h3 class="card-title">${escapeHTML(item.name)}</h3>
        <p class="card-description">${escapeHTML(item.description)}</p>
        <div class="tag-list">${tags}</div>

        <div class="card-footer">
          <span class="card-source">
            ${item.source === "builtin" ? "BUILT-IN" : "CUSTOM"}
          </span>
          <div class="card-actions">
            <button class="icon-btn"
              data-action="detail" data-id="${escapeHTML(item.id)}"
              title="View details">View</button>
            <button class="icon-btn ${isSelected ? "selected" : ""}"
              data-action="select" data-id="${escapeHTML(item.id)}"
              title="Select for project">${isSelected ? "✓" : "+"}</button>
          </div>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

/* ---------- MODAL HELPERS ---------- */

function openModal(id) {
  $(id).classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  $(id).classList.remove("open");

  if (!document.querySelector(".modal-overlay.open")) {
    document.body.style.overflow = "";
  }
}

function closeAllModals() {
  document.querySelectorAll(".modal-overlay").forEach(modal => {
    modal.classList.remove("open");
  });
  document.body.style.overflow = "";
}

/* ---------- DETAIL ---------- */

function showDetail(id) {
  const item = getItem(id);
  if (!item) return;

  const metadata = item.metadata || {};

  const metadataHTML = Object.entries(metadata).length
    ? Object.entries(metadata).map(([key, value]) => `
        <div>${escapeHTML(key)}</div>
        <div>${escapeHTML(value)}</div>
      `).join("")
    : "<div>No metadata</div><div>Add metadata when editing.</div>";

  const preview = item.preview
    ? `<img src="${escapeHTML(item.preview)}"
        alt="${escapeHTML(item.name)}"
        onerror="this.style.display='none'">`
    : `<span>${TYPE_SYMBOLS[item.type] || "✦"}</span>`;

  $("detailContent").innerHTML = `
    <div class="detail-hero">${preview}</div>

    <div class="eyebrow">${escapeHTML(TYPE_LABELS[item.type])}</div>
    <h2 class="detail-title">${escapeHTML(item.name)}</h2>
    <div class="card-meta">${escapeHTML(item.category)}</div>

    <p class="detail-description">${escapeHTML(item.description)}</p>

    <div class="tag-list">
      ${getTags(item).map(tag =>
        `<span class="tag">${escapeHTML(tag)}</span>`
      ).join("")}
    </div>

    <div class="detail-section">
      <h3>Prompt Guidance</h3>
      <p>${escapeHTML(item.promptGuidance || "No prompt guidance yet.")}</p>
    </div>

    <div class="detail-section">
      <h3>Metadata</h3>
      <div class="metadata-table">${metadataHTML}</div>
    </div>

    <div class="detail-section">
      <h3>Collection Information</h3>
      <p>
        Source: ${escapeHTML(item.source || "custom")}<br>
        Owner: ${escapeHTML(item.owner || "local")}<br>
        Created: ${formatDate(item.createdAt)}<br>
        Updated: ${formatDate(item.updatedAt)}
      </p>
    </div>

    <div class="form-actions">
      <button class="btn btn-secondary"
        data-action="duplicate" data-id="${escapeHTML(item.id)}">
        Duplicate
      </button>
      <button class="btn btn-secondary"
        data-action="edit" data-id="${escapeHTML(item.id)}">
        Edit
      </button>
      <button class="btn btn-primary"
        data-action="select" data-id="${escapeHTML(item.id)}">
        ${selectedIds.includes(item.id) ? "Remove Selection" : "Select for Project"}
      </button>
    </div>
  `;

  openModal("detailModal");
}

/* ---------- METADATA EDITOR ---------- */

function addMetadataRow(key = "", value = "") {
  const row = document.createElement("div");
  row.className = "metadata-row";

  row.innerHTML = `
    <input class="meta-key" placeholder="Field name"
      value="${escapeHTML(key)}">
    <input class="meta-value" placeholder="Value"
      value="${escapeHTML(value)}">
    <button type="button" class="remove-meta">×</button>
  `;

  $("metadataEditor").appendChild(row);
}

function readMetadata() {
  const metadata = {};

  document.querySelectorAll(".metadata-row").forEach(row => {
    const key = row.querySelector(".meta-key").value.trim();
    const value = row.querySelector(".meta-value").value.trim();

    if (key) metadata[key] = value;
  });

  return metadata;
}

/* ---------- CREATE / EDIT ---------- */

function openEditor(id = null) {
  $("collectionForm").reset();
  $("metadataEditor").innerHTML = "";
  $("itemId").value = "";

  if (id) {
    const item = getItem(id);
    if (!item) return;

    $("editorTitle").textContent = "Edit Collection";
    $("itemId").value = item.id;
    $("itemType").value = item.type;
    $("itemCategory").value = item.category;
    $("itemName").value = item.name;
    $("itemDescription").value = item.description;
    $("itemTags").value = getTags(item).join(", ");
    $("itemPreview").value = item.preview || "";
    $("itemPrompt").value = item.promptGuidance || "";

    Object.entries(item.metadata || {}).forEach(([key, value]) => {
      addMetadataRow(key, value);
    });
  } else {
    $("editorTitle").textContent = "Add Collection";
    addMetadataRow();
  }

  closeModal("detailModal");
  openModal("editorModal");
}

function handleSave(event) {
  event.preventDefault();

  const id = $("itemId").value;
  const existing = id ? getItem(id) : null;

  const now = new Date().toISOString();

  const item = {
    id: id || makeId($("itemType").value),
    type: $("itemType").value,
    category: $("itemCategory").value.trim(),
    name: $("itemName").value.trim(),
    description: $("itemDescription").value.trim(),
    tags: $("itemTags").value.split(",")
      .map(tag => tag.trim()).filter(Boolean),
    preview: $("itemPreview").value.trim(),
    promptGuidance: $("itemPrompt").value.trim(),
    metadata: readMetadata(),
    source: existing?.source || "custom",
    owner: existing?.owner || "local",
    createdAt: existing?.createdAt || now,
    updatedAt: now
  };

  if (!item.name || !item.category || !item.description) {
    showToast("Please complete required fields.");
    return;
  }

  if (existing) {
    libraryData = libraryData.map(old =>
      old.id === id ? item : old
    );
    showToast("Collection updated.");
  } else {
    libraryData.push(item);
    showToast("Collection created.");
  }

  saveData();
  updateSubcategoryOptions();
  renderLibrary();
  closeModal("editorModal");
}

/* ---------- DUPLICATE / DELETE ---------- */

function duplicateItem(id) {
  const item = getItem(id);
  if (!item) return;

  const copy = JSON.parse(JSON.stringify(item));
  copy.id = makeId(item.type);
  copy.name = `${item.name} (Copy)`;
  copy.source = "custom";
  copy.owner = "local";
  copy.createdAt = new Date().toISOString();
  copy.updatedAt = copy.createdAt;

  libraryData.push(copy);

  saveData();
  updateSubcategoryOptions();
  renderLibrary();
  closeModal("detailModal");

  showToast("Collection duplicated.");
}

function deleteItem(id) {
  const item = getItem(id);
  if (!item) return;

  if (!confirm(`Delete "${item.name}"? This cannot be undone.`)) {
    return;
  }

  libraryData = libraryData.filter(entry => entry.id !== id);
  selectedIds = selectedIds.filter(selected => selected !== id);

  saveData();
  saveSelection();
  updateSubcategoryOptions();
  renderLibrary();
  closeAllModals();

  showToast("Collection deleted.");
}

/* ---------- PROJECT SELECTION ---------- */

function toggleSelection(id) {
  if (!getItem(id)) return;

  if (selectedIds.includes(id)) {
    selectedIds = selectedIds.filter(value => value !== id);
    showToast("Removed from project selection.");
  } else {
    selectedIds.push(id);
    showToast("Added to project selection.");
  }

  saveSelection();
  renderLibrary();

  if ($("detailModal").classList.contains("open")) {
    showDetail(id);
  }
}

function showSelection() {
  const items = selectedIds.map(id => getItem(id)).filter(Boolean);

  if (!items.length) {
    $("selectionContent").innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">✦</div>
        <h3>No selected collections</h3>
        <p>Select items from the library to prepare your project.</p>
      </div>
    `;
  } else {
    $("selectionContent").innerHTML = items.map(item => `
      <div class="selection-item">
        <div>
          <strong>${escapeHTML(item.name)}</strong>
          <small>${escapeHTML(TYPE_LABELS[item.type])}
            · ${escapeHTML(item.category)}</small>
        </div>
        <button class="icon-btn"
          data-action="select" data-id="${escapeHTML(item.id)}">
          Remove
        </button>
      </div>
    `).join("");
  }

  openModal("selectionModal");
}

function exportSelection() {
  const items = selectedIds.map(id => getItem(id)).filter(Boolean);

  downloadJSON({
    app: "WOKAI",
    formatVersion: 1,
    exportType: "project-selection",
    exportedAt: new Date().toISOString(),
    items
  }, "wokai-project-selection.json");
}

/* ---------- IMPORT / EXPORT ---------- */

function downloadJSON(data, filename) {
  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  anchor.click();

  URL.revokeObjectURL(url);
}

function exportLibrary() {
  downloadJSON({
    app: "WOKAI",
    formatVersion: 1,
    exportType: "creative-library",
    exportedAt: new Date().toISOString(),
    items: libraryData
  }, "wokai-creative-library.json");

  showToast("Library exported.");
}

function importLibrary(file) {
  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);

      const imported = Array.isArray(parsed)
        ? parsed
        : parsed.items;

      if (!Array.isArray(imported)) {
        throw new Error("Invalid library format.");
      }

      const valid = imported.filter(item =>
        item &&
        typeof item.id === "string" &&
        Object.hasOwn(TYPE_LABELS, item.type) &&
        typeof item.name === "string"
      );

      if (!valid.length) {
        throw new Error("No valid collection items found.");
      }

      const mode = confirm(
        `Found ${valid.length} valid items.\n\n` +
        "OK = Add/merge with current library\n" +
        "Cancel = Do not import"
      );

      if (!mode) return;

      const map = new Map(libraryData.map(item => [item.id, item]));

      valid.forEach(item => {
        const safeItem = {
          ...item,
          tags: Array.isArray(item.tags) ? item.tags : [],
          metadata: item.metadata && typeof item.metadata === "object"
            ? item.metadata
            : {},
          source: "custom",
          owner: "local",
          updatedAt: new Date().toISOString()
        };

        if (map.has(safeItem.id)) {
          safeItem.id = makeId(safeItem.type);
        }

        map.set(safeItem.id, safeItem);
      });

      libraryData = [...map.values()];

      saveData();
      updateSubcategoryOptions();
      renderLibrary();

      showToast(`${valid.length} collections imported.`);
    } catch (error) {
      alert("Import failed: " + error.message);
    }

    $("importFile").value = "";
  };

  reader.readAsText(file);
}

/* ---------- EVENTS ---------- */

function bindEvents() {

  $("addBtn").addEventListener("click", () => openEditor());

  $("collectionForm").addEventListener("submit", handleSave);

  $("addMetadataBtn").addEventListener("click", () => {
    addMetadataRow();
  });

  $("searchInput").addEventListener("input", renderLibrary);

  $("subcategoryFilter").addEventListener("change", renderLibrary);
  $("sourceFilter").addEventListener("change", renderLibrary);
  $("sortFilter").addEventListener("change", renderLibrary);

  $("resetFilterBtn").addEventListener("click", () => {
    $("searchInput").value = "";
    $("subcategoryFilter").value = "all";
    $("sourceFilter").value = "all";
    $("sortFilter").value = "name";
    renderLibrary();
  });

  document.querySelectorAll(".category-card, .category-nav")
    .forEach(button => {
      button.addEventListener("click", () => {
        setCategory(button.dataset.category);
      });
    });

  $("libraryGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const { action, id } = button.dataset;

    if (action === "detail") showDetail(id);
    if (action === "select") toggleSelection(id);
  });

  $("detailContent").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const { action, id } = button.dataset;

    if (action === "edit") openEditor(id);
    if (action === "duplicate") duplicateItem(id);
    if (action === "select") toggleSelection(id);
  });

  $("selectionContent").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    if (button.dataset.action === "select") {
      toggleSelection(button.dataset.id);
      showSelection();
    }
  });

  $("viewSelectedBtn").addEventListener("click", showSelection);

  $("clearSelectionBtn").addEventListener("click", () => {
    if (!confirm("Clear all selected collections?")) return;

    selectedIds = [];
    saveSelection();
    renderLibrary();
    showSelection();
    showToast("Selection cleared.");
  });

  $("exportSelectionBtn").addEventListener("click", exportSelection);

  $("exportBtn").addEventListener("click", exportLibrary);

  $("importBtn").addEventListener("click", () => {
    $("importFile").click();
  });

  $("importFile").addEventListener("change", event => {
    importLibrary(event.target.files[0]);
  });

  document.addEventListener("click", event => {
    const closeButton = event.target.closest("[data-close]");
    if (closeButton) {
      closeModal(closeButton.dataset.close);
    }

    const removeButton = event.target.closest(".remove-meta");
    if (removeButton) {
      removeButton.closest(".metadata-row").remove();
    }
  });

  document.querySelectorAll(".modal-overlay").forEach(modal => {
    modal.addEventListener("click", event => {
      if (event.target === modal) {
        closeModal(modal.id);
      }
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeAllModals();
  });

  // Delete action is exposed through the detail view's context menu
  // and can also be called by other modules using this function.
}

/* ---------- INITIALIZE ---------- */

function initializeLibrary() {
  loadData();
  bindEvents();
  updateSubcategoryOptions();
  updateStats();
  renderLibrary();

  console.log("WOKAI Creative Library initialized.");
}

document.addEventListener("DOMContentLoaded", initializeLibrary);

// Expose selected functions for future module integration.
window.WOKAILibrary = {
  getAll: () => [...libraryData],
  getByType: type => libraryData.filter(item => item.type === type),
  getById: id => getItem(id),
  getSelected: () => selectedIds.map(id => getItem(id)).filter(Boolean),
  select: toggleSelection,
  refresh: renderLibrary
};
