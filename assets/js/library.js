
/* =========================================================
   WOKAI CREATIVE LIBRARY
   Version: 2.0 — Universal Data Structure + Character Library
   Storage: LocalStorage
   ---------------------------------------------------------
   Universal item schema (all four library types):
   {
     id, type, name, category, subcategory, description,
     thumbnail, referenceAssets[], tags[],
     prompt: { base, consistency },
     status, source, isFavorite, version,
     usageCount, lastUsedAt,
     createdAt, updatedAt,
     data: { ...type-specific fields, extra: {} }
   }
   Types: characters | environments | stories | visual-templates
   ========================================================= */

const STORAGE_KEY = "wokai_creative_library_v2";
const LEGACY_STORAGE_KEY = "wokai_creative_library_v1";
const SELECTION_KEY = "wokai_project_selection_v2";
const LEGACY_SELECTION_KEY = "wokai_project_selection_v1";

const TYPE_LABELS = {
  characters: "Character",
  environments: "Environment",
  stories: "Story Template",
  "visual-templates": "Visual Template"
};

const TYPE_PLURAL = {
  characters: "Characters",
  environments: "Environments",
  stories: "Story Templates",
  "visual-templates": "Visual Templates"
};

const TYPE_SYMBOLS = {
  characters: "♙",
  environments: "▧",
  stories: "▤",
  "visual-templates": "◈"
};

const STATUS_LABELS = {
  active: "Active",
  draft: "Draft",
  archived: "Archived"
};

const SOURCE_LABELS = {
  builtin: "Built-in",
  custom: "Custom",
  imported: "Imported"
};

/* Taxonomies follow the Creative Library Master Blueprint. */

const CATEGORIES = {
  characters: [
    { value: "human", label: "Human" },
    { value: "presenter", label: "Presenter" },
    { value: "ugc-creator", label: "UGC Creator" },
    { value: "mascot", label: "Mascot" },
    { value: "animal", label: "Animal" },
    { value: "fantasy", label: "Fantasy" },
    { value: "robot", label: "Robot" },
    { value: "talking-object", label: "Talking Object" },
    { value: "animation", label: "Animation" },
    { value: "historical", label: "Historical" }
  ],
  environments: [
    { value: "home-interior", label: "Home & Interior" },
    { value: "office-business", label: "Office & Business" },
    { value: "studio", label: "Studio" },
    { value: "commercial", label: "Commercial" },
    { value: "city-urban", label: "City & Urban" },
    { value: "nature", label: "Nature" },
    { value: "historical", label: "Historical" },
    { value: "fantasy", label: "Fantasy" },
    { value: "futuristic", label: "Futuristic" },
    { value: "product-backdrop", label: "Product Backdrop" }
  ],
  stories: [
    { value: "product-story", label: "Product Story" },
    { value: "problem-solution", label: "Problem & Solution" },
    { value: "review", label: "Review" },
    { value: "unboxing", label: "Unboxing" },
    { value: "emotional", label: "Emotional" },
    { value: "mystery", label: "Mystery" },
    { value: "education", label: "Education" },
    { value: "documentary", label: "Documentary" },
    { value: "entertainment", label: "Entertainment" },
    { value: "advertising", label: "Advertising" }
  ],
  "visual-templates": [
    { value: "commercial", label: "Commercial" },
    { value: "ugc", label: "UGC" },
    { value: "cinematic", label: "Cinematic" },
    { value: "minimalist", label: "Minimalist" },
    { value: "social-media", label: "Social Media" },
    { value: "documentary", label: "Documentary" },
    { value: "explainer", label: "Explainer" },
    { value: "animation", label: "Animation" },
    { value: "fashion", label: "Fashion" },
    { value: "experimental", label: "Experimental" }
  ]
};

const SUBCATEGORY_SUGGESTIONS = {
  "characters:human": ["Male", "Female", "Teen", "Elderly", "Documentary Narrator", "Fashion Model"],
  "characters:presenter": ["Host", "News Anchor", "Cooking Host", "Narrator", "MC"],
  "characters:ugc-creator": ["Lifestyle", "Tech Reviewer", "Influencer"],
  "characters:mascot": ["Brand Mascot", "Kids Entertainment"],
  "characters:animal": ["Realistic", "Anthropomorphic"],
  "characters:fantasy": ["Wizard", "Knight", "Mythical Creature"],
  "characters:robot": ["Humanoid", "Presenter Robot", "Futuristic Assistant"],
  "characters:talking-object": ["Kitchen Appliance", "Product", "Accessory"],
  "characters:animation": ["2D Cartoon", "Anime", "3D Character"],
  "characters:historical": ["Cultural Figure", "Era Character"],
  "environments:home-interior": ["Kitchen", "Living Room", "Bedroom", "Workspace"],
  "environments:office-business": ["Office", "Meeting Room", "Coworking"],
  "environments:studio": ["Photography Studio", "Podcast Studio", "Video Studio"],
  "environments:commercial": ["Showroom", "Retail Store", "Supermarket"],
  "environments:city-urban": ["Street", "Cafe", "Rooftop", "Transit"],
  "environments:nature": ["Forest", "Beach", "Mountain", "Garden"],
  "environments:historical": ["Traditional Village", "Heritage Building"],
  "environments:fantasy": ["Kingdom", "Magical Realm", "Enchanted Forest"],
  "environments:futuristic": ["Cyberpunk City", "Space Station", "Lab"],
  "environments:product-backdrop": ["Product Table", "Seamless Background", "Podium"],
  "stories:product-story": ["Product Showcase", "Product Journey", "Brand Story"],
  "stories:problem-solution": ["Problem → Solution", "Pain Point → Relief"],
  "stories:review": ["Honest Review", "First Impression", "Comparison"],
  "stories:unboxing": ["Mystery Box", "Unboxing Experience"],
  "stories:emotional": ["Emotional Journey", "Heartwarming Story"],
  "stories:mystery": ["Mystery Reveal", "Unexpected Ending"],
  "stories:education": ["Explainer", "Step-by-Step Tutorial", "Myth Busting"],
  "stories:documentary": ["Mini Documentary", "Behind the Scenes", "Profile"],
  "stories:entertainment": ["Comedy", "Parody", "Unexpected Twist"],
  "stories:advertising": ["Soft Sell", "Direct Sell", "Brand Story"],
  "visual-templates:commercial": ["Luxury", "Premium", "Product Hero"],
  "visual-templates:ugc": ["Natural", "Handheld", "Selfie"],
  "visual-templates:cinematic": ["Dramatic", "Film Look", "Epic"],
  "visual-templates:minimalist": ["Clean", "Simple", "Modern"],
  "visual-templates:social-media": ["Dynamic", "Fast Cut", "Trendy"],
  "visual-templates:documentary": ["Realistic", "Observational"],
  "visual-templates:explainer": ["Motion Graphics", "Typography"],
  "visual-templates:animation": ["2D", "3D", "Cartoon"],
  "visual-templates:fashion": ["Editorial", "Runway", "Lifestyle"],
  "visual-templates:experimental": ["Surreal", "Abstract", "Mixed Media"]
};

/* Reference view types per library type (Character Sheet angles, etc.) */

const VIEW_TYPES = {
  characters: [
    { value: "front", label: "Front View" },
    { value: "side", label: "Left/Right Profile" },
    { value: "angle-45", label: "45-Degree View" },
    { value: "rear", label: "Rear View" },
    { value: "full-body", label: "Full Body" },
    { value: "expression", label: "Expression Sheet" },
    { value: "outfit", label: "Outfit Variation" },
    { value: "pose", label: "Action Pose" },
    { value: "closeup", label: "Close-Up" },
    { value: "other", label: "Other" }
  ],
  environments: [
    { value: "wide", label: "Wide Shot" },
    { value: "medium", label: "Medium Shot" },
    { value: "closeup", label: "Detail Shot" },
    { value: "day", label: "Daylight Version" },
    { value: "night", label: "Night Version" },
    { value: "weather", label: "Weather Variant" },
    { value: "aerial", label: "Aerial View" },
    { value: "other", label: "Other" }
  ],
  stories: [
    { value: "storyboard", label: "Storyboard" },
    { value: "script", label: "Script Sample" },
    { value: "structure", label: "Structure Diagram" },
    { value: "other", label: "Other" }
  ],
  "visual-templates": [
    { value: "styleframe", label: "Styleframe" },
    { value: "scene", label: "Scene Example" },
    { value: "typography", label: "Typography Sample" },
    { value: "palette", label: "Color Palette" },
    { value: "other", label: "Other" }
  ]
};

const DEFAULT_CATEGORY = {
  characters: "human",
  environments: "home-interior",
  stories: "product-story",
  "visual-templates": "commercial"
};

const CATEGORY_ALIASES = {
  "characters:human": ["human", "male", "female", "man", "woman", "model"],
  "characters:presenter": ["presenter", "host", "anchor", "narrator"],
  "characters:ugc-creator": ["ugc", "creator", "reviewer", "influencer", "lifestyle model"],
  "characters:mascot": ["mascot"],
  "characters:animal": ["animal", "cat", "dog", "bear"],
  "characters:fantasy": ["fantasy", "wizard", "knight", "magic"],
  "characters:robot": ["robot", "android", "droid"],
  "characters:talking-object": ["talking object", "object", "product"],
  "characters:animation": ["animation", "cartoon", "anime", "3d"],
  "characters:historical": ["historical", "era", "traditional", "cultural"],
  "environments:home-interior": ["home", "interior", "kitchen", "living", "bedroom"],
  "environments:office-business": ["office", "business", "meeting"],
  "environments:studio": ["studio"],
  "environments:commercial": ["commercial", "showroom", "retail", "store", "supermarket"],
  "environments:city-urban": ["city", "urban", "street", "cafe"],
  "environments:nature": ["nature", "forest", "beach", "mountain", "outdoor"],
  "environments:historical": ["historical", "heritage", "village", "traditional"],
  "environments:fantasy": ["fantasy", "kingdom", "magical", "realm"],
  "environments:futuristic": ["futuristic", "cyberpunk", "space", "sci-fi"],
  "environments:product-backdrop": ["backdrop", "product table", "seamless", "podium"],
  "stories:product-story": ["product story", "product showcase", "product journey", "product marketing"],
  "stories:problem-solution": ["problem", "solution", "pain point"],
  "stories:review": ["review", "testimonial", "comparison"],
  "stories:unboxing": ["unboxing", "mystery box"],
  "stories:emotional": ["emotional", "heartwarming", "journey", "drama", "storytelling"],
  "stories:mystery": ["mystery", "reveal", "suspense"],
  "stories:education": ["education", "explainer", "tutorial", "educational"],
  "stories:documentary": ["documentary", "behind the scenes", "profile"],
  "stories:entertainment": ["entertainment", "comedy", "parody", "fun"],
  "stories:advertising": ["advertising", "ad", "sell", "brand"],
  "visual-templates:commercial": ["commercial", "luxury", "premium", "product hero"],
  "visual-templates:ugc": ["ugc", "natural", "handheld", "selfie"],
  "visual-templates:cinematic": ["cinematic", "dramatic", "film", "epic"],
  "visual-templates:minimalist": ["minimalist", "clean", "simple"],
  "visual-templates:social-media": ["social", "social media", "trendy", "fast cut"],
  "visual-templates:documentary": ["documentary", "observational", "realistic"],
  "visual-templates:explainer": ["explainer", "motion graphics", "typography", "educational", "education"],
  "visual-templates:animation": ["animation", "cartoon", "anime"],
  "visual-templates:fashion": ["fashion", "editorial", "runway"],
  "visual-templates:experimental": ["experimental", "surreal", "abstract", "mixed media"]
};

const VIEW_TYPE_LABEL = (type, value) =>
  (VIEW_TYPES[type] || []).find(v => v.value === value)?.label || "Reference";

/* =========================================================
   SEED DATA — 20 characters + 3 environments + 3 stories + 3 visual templates
   ========================================================= */

/* IDs that already existed in the v1 prototype seed set.
   They are never re-added during migration so user edits and
   deletions on the old prototype are respected. */
const V1_SEED_IDS = new Set([
  "char-001", "char-002", "char-003",
  "env-001", "env-002", "env-003",
  "story-001", "story-002", "story-003",
  "visual-001", "visual-002", "visual-003"
]);

/* The seed set as shipped with Library Core v2.0. Used as the
   fallback "already offered" list for storage written by v2.0,
   so new collection batches are added exactly once — and seeds
   the user deliberately deleted stay deleted. */
const BASE_SEED_IDS = new Set([
  ...Array.from({ length: 20 }, (_, i) =>
    `char-${String(i + 1).padStart(3, "0")}`),
  "env-001", "env-002", "env-003",
  "story-001", "story-002", "story-003",
  "visual-001", "visual-002", "visual-003"
]);

/* =========================================================
   STATE
   ========================================================= */

let libraryData = [];
let selectedRefs = [];
let seededIds = new Set();
let activeCategory = "all";
let activePill = "all";
let toastTimer = null;
let copyStore = {};
let uploadTarget = null;

const $ = id => document.getElementById(id);

/* =========================================================
   UTILITIES
   ========================================================= */

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function splitList(value) {
  if (Array.isArray(value)) return value.map(v => String(v).trim()).filter(Boolean);
  return String(value ?? "").split(",")
    .map(v => v.trim()).filter(Boolean);
}

function splitLines(value) {
  if (Array.isArray(value)) return value.map(v => String(v).trim()).filter(Boolean);
  return String(value ?? "").split("\n")
    .map(v => v.trim()).filter(Boolean);
}

function makeId(type) {
  return type.slice(0, 4) + "-" +
    Date.now().toString(36) + "-" +
    Math.random().toString(36).slice(2, 7);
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

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function copyText(text, label = "Prompt") {
  const done = () => showToast(`${label} copied to clipboard.`);

  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, done) {
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  try {
    document.execCommand("copy");
    done();
  } catch {
    showToast("Copy failed — select the text manually.");
  }
  area.remove();
}

/* =========================================================
   SCHEMA HELPERS
   ========================================================= */

function createEmptyData(type) {
  if (type === "characters") {
    return {
      age: "",
      gender: "",
      origin: "",
      personality: [],
      appearance: { hair: "", eyes: "", face: "", body: "", outfit: "", accessories: "" },
      voice: { quality: "", accent: "", tempo: "medium", intonation: "" },
      visualIdentity: { fixedFeatures: [], notes: "" },
      extra: {}
    };
  }
  if (type === "environments") {
    return {
      visualStyle: "",
      atmosphere: { mood: "", timeOfDay: "", weather: "" },
      lighting: "",
      composition: "",
      cameraGuidance: "",
      extra: {}
    };
  }
  if (type === "stories") {
    return {
      objective: "",
      hook: "",
      narrative: "",
      sceneSequence: [],
      emotionalDirection: "",
      ending: "",
      duration: "",
      platforms: [],
      extra: {}
    };
  }
  return {
    composition: "",
    camera: "",
    lighting: "",
    colorPalette: "",
    motion: "",
    typography: "",
    transition: "",
    editingRhythm: "",
    aspectRatios: [],
    extra: {}
  };
}

function normalizeRef(asset) {
  if (!asset || typeof asset !== "object") return null;
  const url = String(asset.url || "").trim();
  if (!url) return null;
  return {
    id: asset.id || makeId("ref"),
    viewType: String(asset.viewType || "other"),
    label: String(asset.label || "").trim(),
    url
  };
}

function normalizeItem(raw) {
  if (!raw || typeof raw !== "object") return null;
  const type = raw.type;
  if (!Object.hasOwn(TYPE_LABELS, type)) return null;

  const validCategory = (CATEGORIES[type] || [])
    .some(c => c.value === raw.category);

  const prompt = raw.prompt && typeof raw.prompt === "object"
    ? raw.prompt
    : {};

  return {
    id: typeof raw.id === "string" && raw.id ? raw.id : makeId(type),
    type,
    name: String(raw.name || "Untitled").trim(),
    category: validCategory ? raw.category : DEFAULT_CATEGORY[type],
    subcategory: String(raw.subcategory || "").trim(),
    description: String(raw.description || "").trim(),
    thumbnail: String(raw.thumbnail || raw.preview || "").trim(),
    referenceAssets: (Array.isArray(raw.referenceAssets) ? raw.referenceAssets : [])
      .map(normalizeRef).filter(Boolean),
    tags: Array.isArray(raw.tags) ? raw.tags.map(t => String(t).trim()).filter(Boolean) : [],
    prompt: {
      base: String(prompt.base ?? raw.promptGuidance ?? "").trim(),
      consistency: String(prompt.consistency ?? "").trim()
    },
    status: STATUS_LABELS[raw.status] ? raw.status : "active",
    source: SOURCE_LABELS[raw.source] ? raw.source : "custom",
    isFavorite: Boolean(raw.isFavorite),
    version: String(raw.version || "1.0").trim() || "1.0",
    usageCount: Number(raw.usageCount) || 0,
    lastUsedAt: raw.lastUsedAt || null,
    createdAt: raw.createdAt || new Date().toISOString(),
    updatedAt: raw.updatedAt || new Date().toISOString(),
    data: {
      ...createEmptyData(type),
      ...(raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : {}),
      extra: (raw.data?.extra && typeof raw.data.extra === "object" && !Array.isArray(raw.data.extra))
        ? raw.data.extra
        : {}
    }
  };
}

function categoryLabel(type, category) {
  return CATEGORIES[type]?.find(c => c.value === category)?.label || category || "Uncategorized";
}

function matchCategory(type, text) {
  if (!text) return DEFAULT_CATEGORY[type];
  const lower = String(text).toLowerCase();
  let best = null;
  let bestScore = 0;

  CATEGORIES[type].forEach(cat => {
    const keys = [cat.label.toLowerCase(), ...((CATEGORY_ALIASES[`${type}:${cat.value}`] || []))];
    const score = keys.filter(key => lower.includes(key)).length;
    if (score > bestScore) {
      bestScore = score;
      best = cat.value;
    }
  });

  return best || DEFAULT_CATEGORY[type];
}

/* =========================================================
   MIGRATION — v1 prototype items to the universal structure
   ========================================================= */

function migrateV1Item(raw) {
  const type = raw.type;
  const meta = raw.metadata && typeof raw.metadata === "object" ? raw.metadata : {};
  const extra = {};
  const data = { extra };

  if (type === "characters") {
    data.age = "";
    data.gender = "";
    data.origin = "";
    data.personality = splitList(meta.personality);
    data.appearance = { hair: "", eyes: "", face: "", body: "", outfit: "", accessories: "" };
    data.voice = { quality: "", accent: "", tempo: "medium", intonation: "" };
    data.visualIdentity = { fixedFeatures: [], notes: "" };

    if (meta.appearance) extra.appearance = meta.appearance;
    if (meta.voiceProfile) extra.voiceProfile = meta.voiceProfile;
    if (meta.visualIdentity) extra.visualIdentity = meta.visualIdentity;
    if (meta.referenceAssets) extra.referenceAssets = meta.referenceAssets;
  } else if (type === "environments") {
    data.visualStyle = meta.visualStyle || "";
    data.atmosphere = { mood: meta.mood || "", timeOfDay: "", weather: "" };
    data.lighting = meta.lighting || "";
    data.composition = "";
    data.cameraGuidance = "";
    if (meta.locationType) extra.locationType = meta.locationType;
    if (meta.colorPalette) extra.colorPalette = meta.colorPalette;
  } else if (type === "stories") {
    data.objective = "";
    data.hook = meta.openingHook || "";
    data.narrative = meta.narrativeProgression || "";
    data.sceneSequence = String(meta.storyStructure || "")
      .split("→")
      .map(step => ({ title: step.trim(), description: "" }))
      .filter(step => step.title);
    data.emotionalDirection = meta.emotionalDirection || "";
    data.ending = meta.ending || "";
    data.duration = meta.recommendedDuration || "";
    data.platforms = [];
    if (meta.suitableObjectives) extra.suitableFor = meta.suitableObjectives;
  } else if (type === "visual-templates") {
    data.composition = meta.composition || "";
    data.camera = meta.camera || "";
    data.lighting = meta.lighting || "";
    data.colorPalette = meta.colorPalette || "";
    data.motion = meta.motion || "";
    data.typography = "";
    data.transition = "";
    data.editingRhythm = "";
    data.aspectRatios = [];
    if (meta.visualStyle) extra.visualStyle = meta.visualStyle;
    if (meta.recommendedUse) extra.recommendedUse = meta.recommendedUse;
  }

  const migrated = normalizeItem({
    ...raw,
    category: raw.id === "char-003" ? "robot" : matchCategory(type, raw.category),
    subcategory: raw.subcategory || raw.category || "",
    thumbnail: raw.preview || "",
    prompt: {
      base: raw.promptGuidance || "",
      consistency: meta.consistencyPrompt || ""
    },
    data
  });

  return migrated;
}

/* =========================================================
   STORAGE
   ========================================================= */

function saveData() {
  WOKAIStore.save(STORAGE_KEY, {
    formatVersion: 2,
    items: libraryData,
    seededIds: [...seededIds]
  });
  updateStats();
}

function saveSelection() {
  localStorage.setItem(SELECTION_KEY, JSON.stringify(selectedRefs));
  updateStats();
}

/* Add seed entries the user has never been offered.
   Items already in the library are skipped, and ids recorded in
   seededIds (deliberately deleted seeds) are never resurrected. */
function offerSeedItems(items) {
  let added = 0;

  SEED_DATA.forEach(seed => {
    if (seededIds.has(seed.id)) return;
    if (items.some(item => item.id === seed.id)) return;

    items.push(JSON.parse(JSON.stringify(seed)));
    seededIds.add(seed.id);
    added += 1;
  });

  return added;
}

function loadStoredLibrary() {
  /* 1. Current v2 storage */
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = WOKAIStore.parse(stored);
      const items = Array.isArray(parsed) ? parsed : parsed.items;

      if (Array.isArray(items)) {
        const normalized = items.map(normalizeItem).filter(Boolean);

        seededIds = new Set(
          Array.isArray(parsed.seededIds) ? parsed.seededIds : BASE_SEED_IDS
        );

        if (offerSeedItems(normalized)) {
          console.info("WOKAI Library: new built-in collections added.");
          saveData();
        }

        return normalized;
      }
    }
  } catch (error) {
    console.error("Library v2 storage could not be read:", error);
  }

  /* 2. Migrate the v1 prototype storage */
  try {
    const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy);
      if (Array.isArray(parsed) && parsed.length) {
        const migrated = parsed.map(migrateV1Item).filter(Boolean);
        const map = new Map(migrated.map(item => [item.id, item]));

        /* Everything shipped after v1 counts as a new offering. */
        seededIds = new Set(V1_SEED_IDS);
        SEED_DATA.forEach(seed => {
          if (!map.has(seed.id) && !seededIds.has(seed.id)) {
            map.set(seed.id, JSON.parse(JSON.stringify(seed)));
            seededIds.add(seed.id);
          }
        });

        console.info("WOKAI Library: migrated v1 data to the universal structure.");
        return [...map.values()];
      }
    }
  } catch (error) {
    console.error("Legacy library migration failed:", error);
  }

  /* 3. Fresh install — full seed collection */
  seededIds = new Set(SEED_DATA.map(seed => seed.id));
  return JSON.parse(JSON.stringify(SEED_DATA));
}

function loadSelection() {
  try {
    const stored = localStorage.getItem(SELECTION_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        selectedRefs = parsed
          .filter(ref => ref && typeof ref.id === "string")
          .map(ref => ({
            id: ref.id,
            version: String(ref.version || "1.0"),
            addedAt: ref.addedAt || null
          }));
        return;
      }
    } else {
      const legacy = localStorage.getItem(LEGACY_SELECTION_KEY);
      if (legacy) {
        const ids = JSON.parse(legacy);
        if (Array.isArray(ids)) {
          selectedRefs = ids
            .filter(id => typeof id === "string")
            .map(id => ({
              id,
              version: libraryData.find(item => item.id === id)?.version || "1.0",
              addedAt: null
            }));
          return;
        }
      }
    }
  } catch (error) {
    console.error("Project selection could not be loaded:", error);
  }
  selectedRefs = [];
}

function loadData() {
  const hadStorage = Boolean(localStorage.getItem(STORAGE_KEY));
  libraryData = loadStoredLibrary();
  loadSelection();
  selectedRefs = selectedRefs.filter(ref =>
    libraryData.some(item => item.id === ref.id)
  );
  saveSelection();
  /* Persist fresh seeds or migrated data on first run. */
  if (!hadStorage) saveData();
}

function getItem(id) {
  return libraryData.find(item => item.id === id);
}

function getTags(item) {
  return Array.isArray(item.tags) ? item.tags : [];
}

function itemThumb(item) {
  if (item.thumbnail) return item.thumbnail;
  const firstRef = item.referenceAssets?.[0];
  return firstRef ? firstRef.url : "";
}

/* =========================================================
   COUNTERS
   ========================================================= */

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
  $("selectedCount").textContent = selectedRefs.length;
}

/* =========================================================
   FILTERS
   ========================================================= */

function setCategory(category) {
  activeCategory = category;

  document.querySelectorAll(".category-card").forEach(card => {
    card.classList.toggle("active", card.dataset.category === category);
  });

  document.querySelectorAll(".category-nav").forEach(button => {
    button.classList.toggle("active", button.dataset.category === category);
  });

  updateSubcategoryOptions();
  renderLibrary();
}

function setPill(pill) {
  activePill = pill;

  document.querySelectorAll(".pill").forEach(button => {
    button.classList.toggle("active", button.dataset.pill === pill);
  });

  renderLibrary();
}

function updateSubcategoryOptions() {
  const select = $("subcategoryFilter");
  const previous = select.value;

  const items = activeCategory === "all"
    ? libraryData
    : libraryData.filter(item => item.type === activeCategory);

  const subcategories = [...new Set(
    items.map(item => item.subcategory).filter(Boolean)
  )].sort((a, b) => a.localeCompare(b));

  select.innerHTML = '<option value="all">All subcategories</option>';

  subcategories.forEach(subcategory => {
    const option = document.createElement("option");
    option.value = subcategory;
    option.textContent = subcategory;
    select.appendChild(option);
  });

  if (subcategories.includes(previous)) {
    select.value = previous;
  }
}

/* =========================================================
   RENDER — COLLECTION GRID
   ========================================================= */

function renderLibrary() {
  const grid = $("libraryGrid");
  const keyword = $("searchInput").value.trim().toLowerCase();
  const subcategory = $("subcategoryFilter").value;
  const status = $("statusFilter").value;
  const source = $("sourceFilter").value;
  const sort = $("sortFilter").value;

  let items = libraryData.filter(item => {
    const categoryMatch =
      activeCategory === "all" || item.type === activeCategory;

    const pillMatch =
      activePill === "all" ||
      (activePill === "favorites" && item.isFavorite) ||
      (activePill === "recent" && item.usageCount > 0);

    const searchText = [
      item.name,
      categoryLabel(item.type, item.category),
      item.subcategory,
      item.description,
      ...getTags(item)
    ].join(" ").toLowerCase();

    const searchMatch = searchText.includes(keyword);
    const subcategoryMatch =
      subcategory === "all" || item.subcategory === subcategory;
    const statusMatch = status === "all" || item.status === status;
    const sourceMatch = source === "all" || item.source === source;

    return categoryMatch && pillMatch && searchMatch &&
      subcategoryMatch && statusMatch && sourceMatch;
  });

  if (sort === "name") {
    items.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "newest") {
    items.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  } else if (sort === "oldest") {
    items.sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));
  } else {
    items.sort((a, b) =>
      new Date(b.lastUsedAt || 0) - new Date(a.lastUsedAt || 0)
    );
  }

  grid.innerHTML = "";
  $("resultCount").textContent = `${items.length} items`;
  $("emptyState").hidden = items.length !== 0;

  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "library-card";
    card.dataset.id = item.id;

    const thumb = itemThumb(item);
    const preview = thumb
      ? `<img src="${escapeHTML(thumb)}" alt="${escapeHTML(item.name)}"
          loading="lazy" onerror="this.style.display='none'">`
      : `<span class="preview-symbol">${TYPE_SYMBOLS[item.type] || "✦"}</span>`;

    const tags = getTags(item).slice(0, 3).map(tag =>
      `<span class="tag">${escapeHTML(tag)}</span>`
    ).join("");

    const isSelected = selectedRefs.some(ref => ref.id === item.id);
    const statusBadge = item.status !== "active"
      ? `<span class="status-badge ${item.status}">${escapeHTML(STATUS_LABELS[item.status])}</span>`
      : "";

    const meta = item.subcategory
      ? `${escapeHTML(categoryLabel(item.type, item.category))} · ${escapeHTML(item.subcategory)}`
      : escapeHTML(categoryLabel(item.type, item.category));

    card.innerHTML = `
      <div class="card-preview">
        ${preview}
        <span class="card-type">${escapeHTML(TYPE_LABELS[item.type])}</span>
        <button class="fav-btn ${item.isFavorite ? "active" : ""}"
          data-action="favorite" data-id="${escapeHTML(item.id)}"
          title="Favorite">★</button>
        ${statusBadge}
        <span class="ref-count">${item.referenceAssets.length}</span>
      </div>

      <div class="card-body">
        <div class="card-meta">${meta}</div>
        <h3 class="card-title">${escapeHTML(item.name)}</h3>
        <p class="card-description">${escapeHTML(item.description)}</p>
        <div class="tag-list">${tags}</div>

        <div class="card-footer">
          <span class="card-source">
            ${escapeHTML(SOURCE_LABELS[item.source])} · v${escapeHTML(item.version)}
          </span>

          <div class="card-actions">
            <button class="icon-btn" data-action="detail"
              data-id="${escapeHTML(item.id)}">View</button>

            <button class="icon-btn ${isSelected ? "selected" : ""}"
              data-action="select" data-id="${escapeHTML(item.id)}">
              ${isSelected ? "✓" : "+"}
            </button>
          </div>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

/* =========================================================
   MODALS
   ========================================================= */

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

/* =========================================================
   DETAIL VIEW
   ========================================================= */

function profileTable(rows) {
  const content = rows
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== "")
    .map(([label, value]) => `
        <div>${escapeHTML(label)}</div>
        <div>${escapeHTML(value)}</div>
      `).join("");

  return content
    ? `<div class="metadata-table">${content}</div>`
    : "<p class='section-note'>Not filled in yet.</p>";
}

function chipsHTML(list) {
  if (!Array.isArray(list) || !list.length) return "<p class='section-note'>Not filled in yet.</p>";
  return `<div class="chip-list">${list.map(value =>
    `<span class="chip">${escapeHTML(value)}</span>`
  ).join("")}</div>`;
}

function promptBlock(title, text, key) {
  copyStore[key] = text || "";
  return `
    <div class="prompt-block">
      <div class="prompt-block-header">
        <h3>${escapeHTML(title)}</h3>
        <button class="btn btn-secondary btn-tiny" data-action="copy"
          data-copy-key="${escapeHTML(key)}"
          ${text ? "" : "disabled"}>Copy</button>
      </div>
      <p class="prompt-text">${text ? escapeHTML(text) : "No prompt yet. Generate or write one via Edit."}</p>
    </div>
  `;
}

function refGallery(item) {
  if (!item.referenceAssets.length) {
    if (item.type === "characters") {
      const slots = ["Front", "Side", "45°", "Rear", "Full Body", "Expressions"];
      return `
        <div class="sheet-grid">
          ${slots.map(label => `
            <div class="sheet-slot">
              <span>${escapeHTML(label)}</span>
              <small>no reference</small>
            </div>
          `).join("")}
        </div>
        <p class="section-note">Add reference images via Edit → References to build the character sheet.</p>
      `;
    }
    return "<p class='section-note'>No reference assets yet. Add them via Edit → References.</p>";
  }

  return `
    <div class="gallery-grid">
      ${item.referenceAssets.map(ref => `
        <figure class="gallery-item">
          <img src="${escapeHTML(ref.url)}" alt="${escapeHTML(ref.label || ref.viewType)}"
            loading="lazy" onerror="this.style.display='none'">
          <figcaption>${escapeHTML(ref.label || VIEW_TYPE_LABEL(item.type, ref.viewType))}</figcaption>
        </figure>
      `).join("")}
    </div>
  `;
}

function extraTable(item) {
  const extra = item.data?.extra || {};
  const entries = Object.entries(extra).filter(([, value]) => String(value ?? "").trim() !== "");
  if (!entries.length) return "";
  return `
    <div class="detail-section">
      <h3>Additional Information</h3>
      <div class="metadata-table">
        ${entries.map(([key, value]) => `
          <div>${escapeHTML(key)}</div>
          <div>${escapeHTML(value)}</div>
        `).join("")}
      </div>
    </div>
  `;
}

function collectionInfo(item) {
  const usage = item.usageCount > 0
    ? `Used ${item.usageCount} time${item.usageCount === 1 ? "" : "s"} · last ${formatDate(item.lastUsedAt)}`
    : "Not used in a project yet";

  return `
    <div class="detail-section">
      <h3>Collection Information</h3>
      <p>
        Status: ${escapeHTML(STATUS_LABELS[item.status])}<br>
        Source: ${escapeHTML(SOURCE_LABELS[item.source])}<br>
        Version: v${escapeHTML(item.version)}<br>
        References: ${item.referenceAssets.length} asset${item.referenceAssets.length === 1 ? "" : "s"}<br>
        Created: ${formatDate(item.createdAt)}<br>
        Updated: ${formatDate(item.updatedAt)}<br>
        Usage: ${escapeHTML(usage)}
      </p>
    </div>
  `;
}

function typeProfileSection(item) {
  const d = item.data;

  if (item.type === "characters") {
    const a = d.appearance || {};
    const v = d.voice || {};
    return `
      <div class="detail-section">
        <h3>Basic Profile</h3>
        ${profileTable([
          ["Age", d.age],
          ["Gender", d.gender],
          ["Origin", d.origin]
        ])}
      </div>

      <div class="detail-section">
        <h3>Personality</h3>
        ${chipsHTML(d.personality)}
      </div>

      <div class="detail-section">
        <h3>Appearance</h3>
        ${profileTable([
          ["Hair", a.hair],
          ["Eyes", a.eyes],
          ["Face", a.face],
          ["Body", a.body],
          ["Outfit", a.outfit],
          ["Accessories", a.accessories]
        ])}
      </div>

      <div class="detail-section">
        <h3>Voice Profile</h3>
        ${profileTable([
          ["Voice Character", v.quality],
          ["Accent", v.accent],
          ["Tempo", v.tempo],
          ["Intonation", v.intonation]
        ])}
      </div>

      <div class="detail-section">
        <h3>Visual Identity</h3>
        ${chipsHTML(d.visualIdentity?.fixedFeatures)}
        ${d.visualIdentity?.notes
          ? `<p class="section-note">${escapeHTML(d.visualIdentity.notes)}</p>`
          : ""}
      </div>

      <div class="detail-section">
        <h3>Character Sheet</h3>
        ${refGallery(item)}
      </div>
    `;
  }

  if (item.type === "environments") {
    const at = d.atmosphere || {};
    return `
      <div class="detail-section">
        <h3>Environment Profile</h3>
        ${profileTable([
          ["Visual Style", d.visualStyle],
          ["Mood", at.mood],
          ["Time of Day", at.timeOfDay],
          ["Weather", at.weather],
          ["Lighting", d.lighting],
          ["Composition", d.composition],
          ["Camera Guidance", d.cameraGuidance]
        ])}
      </div>

      <div class="detail-section">
        <h3>Reference Gallery</h3>
        ${refGallery(item)}
      </div>
    `;
  }

  if (item.type === "stories") {
    const scenes = (d.sceneSequence || []).map((scene, index) => `
      <div class="scene-step">
        <span class="scene-number">${index + 1}</span>
        <div>
          <strong>${escapeHTML(scene.title || `Scene ${index + 1}`)}</strong>
          <p>${escapeHTML(scene.description || "")}</p>
        </div>
      </div>
    `).join("");

    return `
      <div class="detail-section">
        <h3>Story Profile</h3>
        ${profileTable([
          ["Objective", d.objective],
          ["Hook", d.hook],
          ["Narrative", d.narrative],
          ["Emotional Direction", d.emotionalDirection],
          ["Ending", d.ending],
          ["Recommended Duration", d.duration]
        ])}
        <div class="detail-subsection">
          <h4>Platforms</h4>
          ${chipsHTML(d.platforms)}
        </div>
      </div>

      <div class="detail-section">
        <h3>Scene Sequence</h3>
        ${scenes || "<p class='section-note'>No scenes defined yet.</p>"}
      </div>

      <div class="detail-section">
        <h3>Reference Gallery</h3>
        ${refGallery(item)}
      </div>
    `;
  }

  return `
    <div class="detail-section">
      <h3>Visual Direction</h3>
      ${profileTable([
        ["Composition", d.composition],
        ["Camera", d.camera],
        ["Lighting", d.lighting],
        ["Color Palette", d.colorPalette],
        ["Motion", d.motion],
        ["Typography", d.typography],
        ["Transition", d.transition],
        ["Editing Rhythm", d.editingRhythm]
      ])}
      <div class="detail-subsection">
        <h4>Aspect Ratios</h4>
        ${chipsHTML(d.aspectRatios)}
      </div>
    </div>

    <div class="detail-section">
      <h3>Reference Gallery</h3>
      ${refGallery(item)}
    </div>
  `;
}

function showDetail(id) {
  const item = getItem(id);
  if (!item) return;

  copyStore = {};

  const thumb = itemThumb(item);
  const hero = thumb
    ? `<img src="${escapeHTML(thumb)}" alt="${escapeHTML(item.name)}" onerror="this.style.display='none'">`
    : `<span>${TYPE_SYMBOLS[item.type] || "✦"}</span>`;

  const promptTitle = {
    characters: "Character Prompt",
    environments: "Environment Prompt",
    stories: "Story Guidance Prompt",
    "visual-templates": "Visual Direction Prompt"
  }[item.type];

  const meta = item.subcategory
    ? `${escapeHTML(categoryLabel(item.type, item.category))} · ${escapeHTML(item.subcategory)}`
    : escapeHTML(categoryLabel(item.type, item.category));

  const isSelected = selectedRefs.some(ref => ref.id === item.id);

  $("detailContent").innerHTML = `
    <div class="detail-hero">${hero}</div>

    <div class="eyebrow">${escapeHTML(TYPE_LABELS[item.type])} · v${escapeHTML(item.version)}</div>
    <h2 class="detail-title">${escapeHTML(item.name)}</h2>
    <div class="card-meta">${meta}</div>

    <p class="detail-description">${escapeHTML(item.description)}</p>

    <div class="tag-list">
      ${getTags(item).map(tag => `<span class="tag">${escapeHTML(tag)}</span>`).join("")}
    </div>

    ${typeProfileSection(item)}

    <div class="detail-section">
      <h3>Prompt</h3>
      ${Object.entries(WOKAIStore.prompts(item)).map(([k, v]) =>
        promptBlock({ image: "Prompt Gambar / Preview", video: "Prompt Video", voice: "Arahan Suara" }[k], v, k)).join("")}
      ${promptBlock(promptTitle, item.prompt.base, "base")}
      ${item.type === "characters"
        ? promptBlock("Consistency Prompt", item.prompt.consistency, "consistency")
        : ""}
    </div>

    ${extraTable(item)}
    ${collectionInfo(item)}

    <div class="form-actions">
      <button class="btn btn-secondary" data-action="favorite"
        data-id="${escapeHTML(item.id)}">
        ${item.isFavorite ? "★ Favorited" : "☆ Favorite"}
      </button>

      <button class="btn btn-secondary" data-action="duplicate"
        data-id="${escapeHTML(item.id)}">Duplicate</button>

      <button class="btn btn-secondary" data-action="edit"
        data-id="${escapeHTML(item.id)}">Edit</button>

      <button class="btn btn-secondary" data-action="delete"
        data-id="${escapeHTML(item.id)}">Delete</button>

      <button class="btn btn-primary" data-action="select"
        data-id="${escapeHTML(item.id)}">
        ${isSelected ? "Remove Selection" : "Select for Project"}
      </button>
    </div>
  `;

  openModal("detailModal");
}

/* =========================================================
   FAVORITE / DUPLICATE / DELETE
   ========================================================= */

function toggleFavorite(id) {
  const item = getItem(id);
  if (!item) return;

  item.isFavorite = !item.isFavorite;
  item.updatedAt = new Date().toISOString();

  saveData();
  renderLibrary();

  if ($("detailModal").classList.contains("open")) {
    showDetail(id);
  }
}

function duplicateItem(id) {
  const item = getItem(id);
  if (!item) return;

  const copy = JSON.parse(JSON.stringify(item));
  copy.id = makeId(item.type);
  copy.name = `${item.name} (Copy)`;
  copy.source = "custom";
  copy.isFavorite = false;
  copy.usageCount = 0;
  copy.lastUsedAt = null;
  copy.createdAt = new Date().toISOString();
  copy.updatedAt = copy.createdAt;
  copy.referenceAssets = copy.referenceAssets.map(ref => ({
    ...ref,
    id: makeId("ref")
  }));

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

  const confirmed = confirm(
    `Delete "${item.name}"?\n\nThis action cannot be undone.`
  );

  if (!confirmed) return;

  libraryData = libraryData.filter(entry => entry.id !== id);
  selectedRefs = selectedRefs.filter(ref => ref.id !== id);

  saveData();
  saveSelection();
  updateSubcategoryOptions();
  renderLibrary();
  closeAllModals();

  showToast("Collection deleted.");
}

/* =========================================================
   PROJECT SELECTION
   ========================================================= */

function toggleSelection(id) {
  const item = getItem(id);
  if (!item) return;

  const existing = selectedRefs.find(ref => ref.id === id);

  if (existing) {
    selectedRefs = selectedRefs.filter(ref => ref.id !== id);
    showToast("Removed from project selection.");
  } else {
    selectedRefs.push({
      id,
      version: item.version,
      addedAt: new Date().toISOString()
    });

    item.usageCount += 1;
    item.lastUsedAt = new Date().toISOString();
    saveData();

    showToast(`Added to project selection (v${item.version}).`);
  }

  saveSelection();
  renderLibrary();

  if ($("detailModal").classList.contains("open")) {
    showDetail(id);
  }
}

function showSelection() {
  const items = selectedRefs
    .map(ref => ({ ref, item: getItem(ref.id) }))
    .filter(entry => entry.item);

  if (!items.length) {
    $("selectionContent").innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">✦</div>
        <h3>No selected collections</h3>
        <p>Select items from the library to prepare your project.</p>
      </div>
    `;
  } else {
    $("selectionContent").innerHTML = items.map(({ ref, item }) => `
      <div class="selection-item">
        <div>
          <strong>${escapeHTML(item.name)}</strong>
          <small>
            ${escapeHTML(TYPE_LABELS[item.type])}
            · ${escapeHTML(categoryLabel(item.type, item.category))}
            · pinned at v${escapeHTML(ref.version)}
            ${ref.version !== item.version
              ? `· latest is v${escapeHTML(item.version)}`
              : ""}
          </small>
        </div>

        <button class="icon-btn" data-action="select"
          data-id="${escapeHTML(item.id)}">Remove</button>
      </div>
    `).join("");
  }

  openModal("selectionModal");
}

function exportSelection() {
  const entries = selectedRefs
    .map(ref => ({ ref, item: getItem(ref.id) }))
    .filter(entry => entry.item);

  downloadJSON({
    app: "WOKAI",
    formatVersion: 2,
    exportType: "project-selection",
    exportedAt: new Date().toISOString(),
    selection: entries.map(({ ref, item }) => ({
      id: item.id,
      type: item.type,
      name: item.name,
      pinnedVersion: ref.version,
      currentVersion: item.version
    })),
    items: entries.map(({ item }) => item)
  }, "wokai-project-selection.json");
}

/* =========================================================
   PROMPT GENERATORS
   ========================================================= */

function generateBasePrompt(item) {
  const d = item.data || {};

  if (item.type === "characters") {
    const parts = [];
    const who = [d.age, d.gender].filter(Boolean).join(" ");
    if (who) parts.push(`${who} character`);
    if (item.name) parts.push(`named ${item.name}`);

    const a = d.appearance || {};
    const look = [a.hair, a.eyes, a.face, a.body].filter(Boolean).join(", ");
    if (look) parts.push(look);

    const outfit = [a.outfit, a.accessories].filter(Boolean).join(", ");
    if (outfit) parts.push(`wearing ${outfit}`);

    if (Array.isArray(d.personality) && d.personality.length) {
      parts.push(`personality: ${d.personality.join(", ")}`);
    }

    if (d.origin) parts.push(`origin: ${d.origin}`);

    return parts.length
      ? `${parts.join("; ")}. Consistent character design, same identity across scenes.`
      : "";
  }

  if (item.type === "environments") {
    const at = d.atmosphere || {};
    const parts = [item.name];
    if (item.description) parts.push(item.description);
    if (d.visualStyle) parts.push(`Visual style: ${d.visualStyle}`);
    const atmosphere = [at.mood, at.timeOfDay, at.weather].filter(Boolean).join(", ");
    if (atmosphere) parts.push(`Atmosphere: ${atmosphere}`);
    if (d.lighting) parts.push(`Lighting: ${d.lighting}`);
    if (d.composition) parts.push(`Composition: ${d.composition}`);
    if (d.cameraGuidance) parts.push(`Camera: ${d.cameraGuidance}`);
    return parts.join(". ") + ".";
  }

  if (item.type === "stories") {
    const parts = [];
    if (d.objective) parts.push(`Objective: ${d.objective}`);
    if (d.hook) parts.push(`Hook: ${d.hook}`);
    if (Array.isArray(d.sceneSequence) && d.sceneSequence.length) {
      parts.push(`Scenes: ${d.sceneSequence
        .map((s, i) => `${i + 1}) ${s.title}${s.description ? ` — ${s.description}` : ""}`)
        .join(" ")}`);
    }
    if (d.emotionalDirection) parts.push(`Emotional direction: ${d.emotionalDirection}`);
    if (d.ending) parts.push(`Ending: ${d.ending}`);
    if (d.duration) parts.push(`Duration: ${d.duration}`);
    if (Array.isArray(d.platforms) && d.platforms.length) {
      parts.push(`Platforms: ${d.platforms.join(", ")}`);
    }
    return parts.join(". ") + ".";
  }

  const parts = [];
  if (item.name) parts.push(item.name);
  if (d.composition) parts.push(`Composition: ${d.composition}`);
  if (d.camera) parts.push(`Camera: ${d.camera}`);
  if (d.lighting) parts.push(`Lighting: ${d.lighting}`);
  if (d.colorPalette) parts.push(`Color palette: ${d.colorPalette}`);
  if (d.motion) parts.push(`Motion: ${d.motion}`);
  if (d.typography) parts.push(`Typography: ${d.typography}`);
  if (d.transition) parts.push(`Transition: ${d.transition}`);
  if (d.editingRhythm) parts.push(`Editing rhythm: ${d.editingRhythm}`);
  if (Array.isArray(d.aspectRatios) && d.aspectRatios.length) {
    parts.push(`Aspect ratios: ${d.aspectRatios.join(", ")}`);
  }
  return parts.join(". ") + ".";
}

function generateConsistencyPrompt(item) {
  if (item.type !== "characters") return "";

  const d = item.data || {};
  const fixed = d.visualIdentity?.fixedFeatures || [];
  const a = d.appearance || {};

  const lines = [`Preserve the exact identity of ${item.name} in every scene:`];
  fixed.forEach(feature => lines.push(`— ${feature}`));
  if (a.hair) lines.push(`Keep the hairstyle (${a.hair}) unchanged.`);
  if (a.outfit) lines.push(`Keep the outfit (${a.outfit}) unless the scene explicitly requires a wardrobe change.`);
  if (d.visualIdentity?.notes) lines.push(d.visualIdentity.notes);
  lines.push("Do not alter facial structure, age, or proportions between scenes.");

  return lines.join("\n");
}

/* =========================================================
   EDITOR
   ========================================================= */

function fieldHTML(label, input, hint = "") {
  return `
    <label class="field">
      <span>${escapeHTML(label)}</span>
      ${input}
      ${hint ? `<small class="field-hint">${escapeHTML(hint)}</small>` : ""}
    </label>
  `;
}

function selectOptions(options, selected) {
  return options.map(option =>
    `<option value="${escapeHTML(option.value)}" ${option.value === selected ? "selected" : ""}>
      ${escapeHTML(option.value === selected ? option.label : option.label)}
    </option>`
  ).join("");
}

function refRowHTML(type, ref = {}) {
  const options = VIEW_TYPES[type] || VIEW_TYPES.characters;
  return `
    <div class="ref-row">
      <select class="ref-type">
        ${selectOptions(options, ref.viewType || "other")}
      </select>
      <input class="ref-label" placeholder="Label (optional)"
        value="${escapeHTML(ref.label || "")}">
      <input class="ref-url" placeholder="Image URL, or use Upload"
        value="${escapeHTML(ref.url || "")}">
      <div class="ref-thumb">
        ${ref.url ? `<img src="${escapeHTML(ref.url)}" alt="" onerror="this.style.display='none'">` : ""}
      </div>
      <button type="button" class="btn btn-secondary btn-tiny"
        data-action="upload-ref">Upload</button>
      <button type="button" class="remove-meta" data-action="remove-ref"
        title="Remove reference">×</button>
    </div>
  `;
}

function sceneRowHTML(scene = {}) {
  return `
    <div class="scene-row">
      <input class="scene-title" placeholder="Scene title (e.g. Hook)"
        value="${escapeHTML(scene.title || "")}">
      <input class="scene-desc" placeholder="What happens in this scene"
        value="${escapeHTML(scene.description || "")}">
      <button type="button" class="remove-meta" data-action="remove-scene"
        title="Remove scene">×</button>
    </div>
  `;
}

function buildEditorFields(type, item = null) {
  const d = item?.data || createEmptyData(type);
  const sectionNames = {
    characters: "Character Profile",
    environments: "Environment Profile",
    stories: "Story Structure",
    "visual-templates": "Visual Direction"
  };

  let section = 1;
  const number = () => String(section++).padStart(2, "0");
  const open = title => `
    <div class="editor-section">
      <div class="editor-section-title">
        <span class="number">${number()}</span>
        <div><h3>${escapeHTML(title)}</h3></div>
      </div>
      <div class="field-grid">
  `;
  const close = () => "</div></div>";

  let html = "";

  /* 01 Identity */
  html += open("Identity & Classification");
  html += fieldHTML("Collection Type",
    `<select id="f_type" ${item ? "disabled" : ""}>
      ${selectOptions(Object.keys(TYPE_LABELS).map(t => ({
        value: t, label: TYPE_LABELS[t]
      })), type)}
    </select>`,
    item ? "Type is fixed after creation." : "");

  html += fieldHTML("Name",
    `<input id="f_name" required value="${escapeHTML(item?.name || "")}"
      placeholder="Collection name">`);

  html += fieldHTML("Category",
    `<select id="f_category">
      ${selectOptions(CATEGORIES[type], item?.category || DEFAULT_CATEGORY[type])}
    </select>`);

  html += fieldHTML("Subcategory",
    `<input id="f_subcategory" list="subcategoryOptions"
      value="${escapeHTML(item?.subcategory || "")}"
      placeholder="e.g. Host, Kitchen, Reveal">`);

  html += `<div class="full-width">${fieldHTML("Description",
    `<textarea id="f_description" rows="3"
      placeholder="Describe this collection...">${escapeHTML(item?.description || "")}</textarea>`)}</div>`;

  html += fieldHTML("Tags",
    `<input id="f_tags" value="${escapeHTML(getTags(item || {}).join(", "))}"
      placeholder="cinematic, modern, lifestyle">`);

  html += `<div class="full-width">${fieldHTML("Thumbnail Image URL",
    `<div class="inline-input">
      <input id="f_thumbnail" value="${escapeHTML(item?.thumbnail || "")}"
        placeholder="https://... or assets/library/...">
      <button type="button" class="btn btn-secondary btn-tiny"
        data-action="upload-thumb">Upload</button>
    </div>
    <div class="thumb-preview" id="thumbPreview"></div>`,
    "Falls back to the first reference image when empty.")}</div>`;

  html += close();

  /* Type-specific profile */
  if (type === "characters") {
    html += open("Basic Profile");
    html += fieldHTML("Character Age", `<input id="f_age" value="${escapeHTML(d.age || "")}" placeholder="e.g. 28 or Ageless">`);
    html += fieldHTML("Gender Presentation", `<input id="f_gender" value="${escapeHTML(d.gender || "")}" placeholder="e.g. Female, None (machine)">`);
    html += `<div class="full-width">${fieldHTML("Fictional Origin", `<input id="f_origin" value="${escapeHTML(d.origin || "")}" placeholder="e.g. Jakarta, Emberfall Realm">`)}</div>`;
    html += close();

    html += open("Personality");
    html += `<div class="full-width">${fieldHTML("Personality Traits",
      `<input id="f_personality" value="${escapeHTML((d.personality || []).join(", "))}"
        placeholder="friendly, confident, playful">`,
      "Separate traits with commas.")}</div>`;
    html += close();

    html += open("Appearance");
    html += fieldHTML("Hair", `<input id="f_hair" value="${escapeHTML(d.appearance?.hair || "")}" placeholder="e.g. Long wavy chestnut hair">`);
    html += fieldHTML("Eyes", `<input id="f_eyes" value="${escapeHTML(d.appearance?.eyes || "")}" placeholder="e.g. Warm brown eyes">`);
    html += fieldHTML("Face", `<input id="f_face" value="${escapeHTML(d.appearance?.face || "")}" placeholder="e.g. Soft freckles, defined jawline">`);
    html += fieldHTML("Body", `<input id="f_body" value="${escapeHTML(d.appearance?.body || "")}" placeholder="e.g. Athletic, 180 cm">`);
    html += fieldHTML("Outfit", `<input id="f_outfit" value="${escapeHTML(d.appearance?.outfit || "")}" placeholder="e.g. Cream blouse, beige trousers">`);
    html += fieldHTML("Accessories", `<input id="f_accessories" value="${escapeHTML(d.appearance?.accessories || "")}" placeholder="e.g. Gold necklace, watch">`);
    html += close();

    html += open("Voice Profile");
    html += fieldHTML("Voice Character", `<input id="f_voice_quality" value="${escapeHTML(d.voice?.quality || "")}" placeholder="e.g. Warm baritone">`);
    html += fieldHTML("Accent", `<input id="f_voice_accent" value="${escapeHTML(d.voice?.accent || "")}" placeholder="e.g. Neutral American">`);
    html += fieldHTML("Tempo",
      `<select id="f_voice_tempo">
        ${selectOptions([
          { value: "slow", label: "Slow" },
          { value: "unhurried", label: "Unhurried" },
          { value: "medium", label: "Medium" },
          { value: "measured", label: "Measured" },
          { value: "relaxed", label: "Relaxed" },
          { value: "brisk", label: "Brisk" },
          { value: "fast", label: "Fast" }
        ], d.voice?.tempo || "medium")}
      </select>`);
    html += fieldHTML("Intonation", `<input id="f_voice_intonation" value="${escapeHTML(d.voice?.intonation || "")}" placeholder="e.g. Upbeat with natural emphasis">`);
    html += close();

    html += open("Visual Identity");
    html += `<div class="full-width">${fieldHTML("Fixed Features (cannot change)",
      `<textarea id="f_fixed_features" rows="4"
        placeholder="One fixed visual feature per line">${escapeHTML((d.visualIdentity?.fixedFeatures || []).join("\n"))}</textarea>`,
      "These become the consistency prompt anchors.")}</div>`;
    html += `<div class="full-width">${fieldHTML("Visual Identity Notes",
      `<textarea id="f_vi_notes" rows="2"
        placeholder="Optional notes for maintaining identity...">${escapeHTML(d.visualIdentity?.notes || "")}</textarea>`)}</div>`;
    html += close();
  } else if (type === "environments") {
    html += open(sectionNames[type]);
    html += fieldHTML("Visual Style", `<input id="f_visual_style" value="${escapeHTML(d.visualStyle || "")}" placeholder="e.g. Modern minimalist">`);
    html += fieldHTML("Mood", `<input id="f_mood" value="${escapeHTML(d.atmosphere?.mood || "")}" placeholder="e.g. Warm and comfortable">`);
    html += fieldHTML("Time of Day", `<input id="f_timeofday" value="${escapeHTML(d.atmosphere?.timeOfDay || "")}" placeholder="e.g. Morning daylight">`);
    html += fieldHTML("Weather", `<input id="f_weather" value="${escapeHTML(d.atmosphere?.weather || "")}" placeholder="e.g. Light rain, indoor">`);
    html += fieldHTML("Lighting", `<input id="f_lighting_env" value="${escapeHTML(d.lighting || "")}" placeholder="e.g. Soft natural daylight">`);
    html += fieldHTML("Composition", `<input id="f_composition_env" value="${escapeHTML(d.composition || "")}" placeholder="e.g. Island counter in the foreground">`);
    html += `<div class="full-width">${fieldHTML("Camera Guidance", `<input id="f_camera_guidance" value="${escapeHTML(d.cameraGuidance || "")}" placeholder="e.g. Eye-level medium shots">`)}</div>`;
    html += close();
  } else if (type === "stories") {
    html += open(sectionNames[type]);
    html += fieldHTML("Objective", `<input id="f_objective" value="${escapeHTML(d.objective || "")}" placeholder="What should this story achieve?">`);
    html += fieldHTML("Opening Hook", `<input id="f_hook" value="${escapeHTML(d.hook || "")}" placeholder="e.g. Open with a relatable problem">`);
    html += `<div class="full-width">${fieldHTML("Narrative Progression", `<input id="f_narrative" value="${escapeHTML(d.narrative || "")}" placeholder="How the story develops">`)}</div>`;
    html += fieldHTML("Emotional Direction", `<input id="f_emotional" value="${escapeHTML(d.emotionalDirection || "")}" placeholder="e.g. Concern → Relief → Confidence">`);
    html += fieldHTML("Ending / CTA", `<input id="f_ending" value="${escapeHTML(d.ending || "")}" placeholder="e.g. Clear call to action">`);
    html += fieldHTML("Recommended Duration", `<input id="f_duration" value="${escapeHTML(d.duration || "")}" placeholder="e.g. 30–60 seconds">`);
    html += `<div class="full-width">${fieldHTML("Suitable Platforms",
      `<input id="f_platforms" value="${escapeHTML((d.platforms || []).join(", "))}"
        placeholder="TikTok, Instagram Reels, YouTube">`,
      "Separate platforms with commas.")}</div>`;
    html += close();

    html += open("Scene Sequence");
    html += `
      <div class="full-width scene-list" id="sceneList">
        ${(d.sceneSequence || []).map(sceneRowHTML).join("")}
      </div>
      <div class="full-width">
        <button type="button" class="btn btn-secondary btn-tiny"
          data-action="add-scene">＋ Add Scene</button>
      </div>`;
    html += close();
  } else {
    html += open(sectionNames[type]);
    html += fieldHTML("Composition", `<input id="f_composition_v" value="${escapeHTML(d.composition || "")}" placeholder="e.g. Hero product framing">`);
    html += fieldHTML("Camera", `<input id="f_camera_v" value="${escapeHTML(d.camera || "")}" placeholder="e.g. Slow dolly-in, macro close-ups">`);
    html += fieldHTML("Lighting", `<input id="f_lighting_v" value="${escapeHTML(d.lighting || "")}" placeholder="e.g. Dramatic studio lighting">`);
    html += fieldHTML("Color Palette", `<input id="f_palette" value="${escapeHTML(d.colorPalette || "")}" placeholder="e.g. Deep neutrals with warm highlights">`);
    html += fieldHTML("Motion", `<input id="f_motion" value="${escapeHTML(d.motion || "")}" placeholder="e.g. Smooth and deliberate">`);
    html += fieldHTML("Typography", `<input id="f_typography" value="${escapeHTML(d.typography || "")}" placeholder="e.g. Clean sans-serif">`);
    html += fieldHTML("Transition", `<input id="f_transition" value="${escapeHTML(d.transition || "")}" placeholder="e.g. Slow cross-dissolves">`);
    html += fieldHTML("Editing Rhythm", `<input id="f_rhythm" value="${escapeHTML(d.editingRhythm || "")}" placeholder="e.g. Unhurried, one hero moment per scene">`);
    html += `<div class="full-width">${fieldHTML("Aspect Ratios",
      `<input id="f_ratios" value="${escapeHTML((d.aspectRatios || []).join(", "))}"
        placeholder="16:9, 9:16, 1:1">`,
      "Separate ratios with commas.")}</div>`;
    html += close();
  }

  /* References */
  html += open("Reference Assets");
  html += `
    <div class="full-width ref-list" id="refList">
      ${(item?.referenceAssets || []).map(ref => refRowHTML(type, ref)).join("")}
    </div>
    <div class="full-width ref-actions">
      <button type="button" class="btn btn-secondary btn-tiny"
        data-action="add-ref">＋ Add Reference</button>
      <span class="field-hint">Upload files or link URLs. Uploaded images are resized and stored locally.</span>
    </div>`;
  html += close();

  /* Prompt */
  const promptTitle = {
    characters: "Character Description Prompt",
    environments: "Environment Prompt",
    stories: "Story Generation Guidance",
    "visual-templates": "Visual Direction Prompt"
  }[type];

  html += open("Prompt");
  html += `<div class="full-width">${fieldHTML(promptTitle,
    `<textarea id="f_prompt_base" rows="4"
      placeholder="Main generation prompt...">${escapeHTML(item?.prompt?.base || "")}</textarea>`)}

    <button type="button" class="btn btn-secondary btn-tiny"
      data-action="gen-base">⚡ Generate from profile</button></div>`;

  if (type === "characters") {
    html += `<div class="full-width">${fieldHTML("Consistency Prompt",
      `<textarea id="f_prompt_consistency" rows="4"
        placeholder="Instructions that keep this character identical...">${escapeHTML(item?.prompt?.consistency || "")}</textarea>`)}

      <button type="button" class="btn btn-secondary btn-tiny"
        data-action="gen-consistency">⚡ Generate from visual identity</button></div>`;
  }
  html += close();

  /* Status & metadata */
  html += open("Status & Metadata");
  html += fieldHTML("Status",
    `<select id="f_status">
      ${selectOptions([
        { value: "active", label: "Active" },
        { value: "draft", label: "Draft" },
        { value: "archived", label: "Archived" }
      ], item?.status || "active")}
    </select>`);
  html += fieldHTML("Version",
    `<input id="f_version" value="${escapeHTML(item?.version || "1.0")}"
      placeholder="1.0">`,
    "Bump it when the asset changes, so old projects keep their snapshot.");
  html += `<div class="full-width">${fieldHTML("Favorite",
    `<label class="checkbox-label">
      <input type="checkbox" id="f_favorite" ${item?.isFavorite ? "checked" : ""}>
      <span>Mark as favorite</span>
    </label>`)}</div>`;
  html += close();

  $("editorFields").innerHTML = html;
  setSubcategoryDatalist();
  updateThumbPreview();
}

function setSubcategoryDatalist() {
  const type = $("f_type").value;
  const category = $("f_category").value;
  const suggestions = SUBCATEGORY_SUGGESTIONS[`${type}:${category}`] || [];

  $("subcategoryOptions").innerHTML = suggestions.map(value =>
    `<option value="${escapeHTML(value)}"></option>`
  ).join("");
}

function updateThumbPreview() {
  const wrap = $("thumbPreview");
  const url = $("f_thumbnail")?.value.trim() || "";
  wrap.innerHTML = url
    ? `<img src="${escapeHTML(url)}" alt="" onerror="this.style.display='none'">`
    : "";
}

function appendRefRow(ref) {
  const type = $("f_type").value;
  $("refList").insertAdjacentHTML("beforeend", refRowHTML(type, ref));
}

function readRefs() {
  return [...document.querySelectorAll(".ref-row")].map(row => ({
    viewType: row.querySelector(".ref-type").value,
    label: row.querySelector(".ref-label").value.trim(),
    url: row.querySelector(".ref-url").value.trim()
  })).map(normalizeRef).filter(Boolean);
}

function readScenes() {
  return [...document.querySelectorAll(".scene-row")].map(row => ({
    title: row.querySelector(".scene-title").value.trim(),
    description: row.querySelector(".scene-desc").value.trim()
  })).filter(scene => scene.title || scene.description);
}

function readTypeData(type, existing) {
  const data = createEmptyData(type);

  if (type === "characters") {
    data.age = $("f_age").value.trim();
    data.gender = $("f_gender").value.trim();
    data.origin = $("f_origin").value.trim();
    data.personality = splitList($("f_personality").value);
    data.appearance = {
      hair: $("f_hair").value.trim(),
      eyes: $("f_eyes").value.trim(),
      face: $("f_face").value.trim(),
      body: $("f_body").value.trim(),
      outfit: $("f_outfit").value.trim(),
      accessories: $("f_accessories").value.trim()
    };
    data.voice = {
      quality: $("f_voice_quality").value.trim(),
      accent: $("f_voice_accent").value.trim(),
      tempo: $("f_voice_tempo").value,
      intonation: $("f_voice_intonation").value.trim()
    };
    data.visualIdentity = {
      fixedFeatures: splitLines($("f_fixed_features").value),
      notes: $("f_vi_notes").value.trim()
    };
  } else if (type === "environments") {
    data.visualStyle = $("f_visual_style").value.trim();
    data.atmosphere = {
      mood: $("f_mood").value.trim(),
      timeOfDay: $("f_timeofday").value.trim(),
      weather: $("f_weather").value.trim()
    };
    data.lighting = $("f_lighting_env").value.trim();
    data.composition = $("f_composition_env").value.trim();
    data.cameraGuidance = $("f_camera_guidance").value.trim();
  } else if (type === "stories") {
    data.objective = $("f_objective").value.trim();
    data.hook = $("f_hook").value.trim();
    data.narrative = $("f_narrative").value.trim();
    data.sceneSequence = readScenes();
    data.emotionalDirection = $("f_emotional").value.trim();
    data.ending = $("f_ending").value.trim();
    data.duration = $("f_duration").value.trim();
    data.platforms = splitList($("f_platforms").value);
  } else {
    data.composition = $("f_composition_v").value.trim();
    data.camera = $("f_camera_v").value.trim();
    data.lighting = $("f_lighting_v").value.trim();
    data.colorPalette = $("f_palette").value.trim();
    data.motion = $("f_motion").value.trim();
    data.typography = $("f_typography").value.trim();
    data.transition = $("f_transition").value.trim();
    data.editingRhythm = $("f_rhythm").value.trim();
    data.aspectRatios = splitList($("f_ratios").value);
  }

  data.extra = existing?.data?.extra || {};
  return data;
}

function openEditor(id = null) {
  const item = id ? getItem(id) : null;

  $("editorTitle").textContent = item
    ? `Edit ${TYPE_LABELS[item.type]}`
    : "Add Collection";

  $("editorSubtitle").textContent = item
    ? "Update this reusable creative asset."
    : "Create a reusable creative asset for your projects.";

  $("itemId").value = item ? item.id : "";
  buildEditorFields(item ? item.type : "characters", item);

  closeModal("detailModal");
  openModal("editorModal");

  $("editorModal").querySelector(".modal").scrollTop = 0;
}

function handleSave(event) {
  event.preventDefault();

  const id = $("itemId").value;
  const existing = id ? getItem(id) : null;
  const type = $("f_type").value;
  const now = new Date().toISOString();

  const item = normalizeItem({
    id: existing?.id || makeId(type),
    type,
    name: $("f_name").value.trim(),
    category: $("f_category").value,
    subcategory: $("f_subcategory").value.trim(),
    description: $("f_description").value.trim(),
    tags: splitList($("f_tags").value),
    thumbnail: $("f_thumbnail").value.trim(),
    status: $("f_status").value,
    version: $("f_version").value.trim() || "1.0",
    isFavorite: $("f_favorite").checked,
    prompt: {
      base: $("f_prompt_base").value.trim(),
      consistency: type === "characters" ? $("f_prompt_consistency").value.trim() : ""
    },
    referenceAssets: readRefs(),
    data: readTypeData(type, existing),
    source: existing?.source || "custom",
    createdAt: existing?.createdAt || now,
    updatedAt: now,
    usageCount: existing?.usageCount || 0,
    lastUsedAt: existing?.lastUsedAt || null
  });

  if (!item.name || !item.description) {
    showToast("Please complete Name and Description.");
    return;
  }

  if (existing) {
    libraryData = libraryData.map(old => old.id === id ? item : old);
    showToast(`${TYPE_LABELS[type]} updated.`);
  } else {
    libraryData.push(item);
    showToast(`${TYPE_LABELS[type]} created.`);
  }

  saveData();
  updateSubcategoryOptions();
  renderLibrary();
  closeModal("editorModal");
}

/* =========================================================
   IMAGE UPLOAD (resized and stored locally)
   ========================================================= */

function processImageFile(file, callback) {
  const reader = new FileReader();

  reader.onload = () => {
    const dataUrl = reader.result;

    if (typeof dataUrl !== "string" || !dataUrl.startsWith("data:image")) {
      showToast("Only image files can be added.");
      return;
    }
    if (dataUrl.length < 300000) {
      callback(dataUrl);
      return;
    }

    const img = new Image();
    img.onload = () => {
      const max = 900;
      let width = img.width;
      let height = img.height;

      if (width > max || height > max) {
        const scale = Math.min(max / width, max / height);
        width = Math.max(1, Math.round(width * scale));
        height = Math.max(1, Math.round(height * scale));
      }

      try {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);

        let out = canvas.toDataURL("image/jpeg", 0.82);
        if (out.length >= dataUrl.length) out = dataUrl;
        callback(out);
      } catch {
        callback(dataUrl);
      }
    };
    img.onerror = () => callback(dataUrl);
    img.src = dataUrl;
  };

  reader.onerror = () => {
    alert("Unable to read the selected file.");
  };

  reader.readAsDataURL(file);
}

function handleUploadedFile(dataUrl) {
  if (!uploadTarget) return;

  if (uploadTarget.kind === "thumb") {
    $("f_thumbnail").value = dataUrl;
    updateThumbPreview();
    showToast("Thumbnail image loaded.");
  } else if (uploadTarget.kind === "ref") {
    const rows = [...document.querySelectorAll(".ref-row")];
    const row = rows[uploadTarget.index];

    if (row) {
      row.querySelector(".ref-url").value = dataUrl;
      const thumb = row.querySelector(".ref-thumb");
      thumb.innerHTML = `<img src="${escapeHTML(dataUrl)}" alt="">`;
    }

    if (!$("f_thumbnail").value.trim()) {
      $("f_thumbnail").value = dataUrl;
      updateThumbPreview();
    }

    showToast("Reference image added.");
  }

  uploadTarget = null;
}

/* =========================================================
   IMPORT AND EXPORT
   ========================================================= */

function exportLibrary() {
  downloadJSON({
    app: "WOKAI",
    formatVersion: 2,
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
      const imported = Array.isArray(parsed) ? parsed : parsed.items;

      if (!Array.isArray(imported)) {
        throw new Error("Invalid library format.");
      }

      const valid = imported
        .map(normalizeItem)
        .filter(item => item && item.name !== "Untitled");

      if (!valid.length) {
        throw new Error("No valid collection items found.");
      }

      const confirmed = confirm(
        `Found ${valid.length} valid items.\n\n` +
        "Press OK to add them to your current library."
      );

      if (!confirmed) return;

      const map = new Map(libraryData.map(item => [item.id, item]));

      valid.forEach(item => {
        const safeItem = {
          ...item,
          source: "imported",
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

  reader.onerror = () => {
    alert("Unable to read the selected file.");
    $("importFile").value = "";
  };

  reader.readAsText(file);
}

/* =========================================================
   EVENTS
   ========================================================= */

function bindEvents() {

  $("addBtn").addEventListener("click", () => openEditor());
  $("collectionForm").addEventListener("submit", handleSave);

  $("searchInput").addEventListener("input", renderLibrary);
  $("subcategoryFilter").addEventListener("change", renderLibrary);
  $("statusFilter").addEventListener("change", renderLibrary);
  $("sourceFilter").addEventListener("change", renderLibrary);
  $("sortFilter").addEventListener("change", renderLibrary);

  document.querySelectorAll(".pill").forEach(button => {
    button.addEventListener("click", () => setPill(button.dataset.pill));
  });

  $("resetFilterBtn").addEventListener("click", () => {
    $("searchInput").value = "";
    $("sourceFilter").value = "all";
    $("statusFilter").value = "all";
    $("sortFilter").value = "name";
    activePill = "all";

    document.querySelectorAll(".pill").forEach(button => {
      button.classList.toggle("active", button.dataset.pill === "all");
    });

    updateSubcategoryOptions();
    renderLibrary();
  });

  document.querySelectorAll(".category-card, .category-nav").forEach(button => {
    button.addEventListener("click", () => {
      setCategory(button.dataset.category);
    });
  });

  /* Collection grid */
  $("libraryGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");

    if (button) {
      const { action, id } = button.dataset;
      if (action === "detail") showDetail(id);
      if (action === "select") toggleSelection(id);
      if (action === "favorite") toggleFavorite(id);
      return;
    }

    const card = event.target.closest(".library-card");
    if (card) showDetail(card.dataset.id);
  });

  /* Detail modal */
  $("detailContent").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const { action, id } = button.dataset;

    if (action === "edit") openEditor(id);
    if (action === "duplicate") duplicateItem(id);
    if (action === "delete") deleteItem(id);
    if (action === "select") toggleSelection(id);
    if (action === "favorite") toggleFavorite(id);
    if (action === "copy") {
      const text = copyStore[button.dataset.copyKey] || "";
      if (text) copyText(text, button.dataset.copyKey === "base" ? "Prompt" : "Consistency prompt");
    }
  });

  /* Selection modal */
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
    selectedRefs = [];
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

  /* Editor — dynamic fields */
  $("editorFields").addEventListener("change", event => {
    if (event.target.id === "f_type") {
      const keep = {
        name: $("f_name").value,
        subcategory: $("f_subcategory").value,
        description: $("f_description").value,
        tags: $("f_tags").value,
        thumbnail: $("f_thumbnail").value,
        promptBase: $("f_prompt_base").value
      };

      buildEditorFields(event.target.value, null);

      $("f_name").value = keep.name;
      $("f_subcategory").value = keep.subcategory;
      $("f_description").value = keep.description;
      $("f_tags").value = keep.tags;
      $("f_thumbnail").value = keep.thumbnail;
      $("f_prompt_base").value = keep.promptBase;
      updateThumbPreview();
    }

    if (event.target.id === "f_category") {
      setSubcategoryDatalist();
    }

    if (event.target.id === "f_thumbnail") {
      updateThumbPreview();
    }
  });

  $("editorFields").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const action = button.dataset.action;

    if (action === "add-ref") {
      appendRefRow();
    }

    if (action === "remove-ref") {
      button.closest(".ref-row").remove();
    }

    if (action === "add-scene") {
      $("sceneList").insertAdjacentHTML("beforeend", sceneRowHTML());
    }

    if (action === "remove-scene") {
      button.closest(".scene-row").remove();
    }

    if (action === "upload-thumb") {
      uploadTarget = { kind: "thumb" };
      $("fileInput").click();
    }

    if (action === "upload-ref") {
      const rows = [...document.querySelectorAll(".ref-row")];
      uploadTarget = { kind: "ref", index: rows.indexOf(button.closest(".ref-row")) };
      $("fileInput").click();
    }

    if (action === "gen-base" || action === "gen-consistency") {
      const type = $("f_type").value;
      const id = $("itemId").value;
      const existing = id ? getItem(id) : null;

      const draft = normalizeItem({
        id: existing?.id || "draft",
        type,
        name: $("f_name").value.trim() || "This character",
        category: $("f_category").value,
        subcategory: $("f_subcategory").value.trim(),
        description: $("f_description").value.trim(),
        tags: splitList($("f_tags").value),
        prompt: {
          base: $("f_prompt_base").value.trim(),
          consistency: type === "characters"
            ? $("f_prompt_consistency").value.trim()
            : ""
        },
        data: readTypeData(type, existing),
        source: existing?.source || "custom"
      });

      if (action === "gen-base") {
        const text = generateBasePrompt(draft);
        if (text) {
          $("f_prompt_base").value = text;
          showToast("Prompt generated — review and adjust it.");
        } else {
          showToast("Fill in the profile fields first.");
        }
      } else {
        const text = generateConsistencyPrompt(draft);
        if (text) {
          $("f_prompt_consistency").value = text;
          showToast("Consistency prompt generated — review and adjust it.");
        } else {
          showToast("Add fixed features in Visual Identity first.");
        }
      }
    }
  });

  $("fileInput").addEventListener("change", event => {
    const file = event.target.files[0];
    if (!file) return;

    processImageFile(file, handleUploadedFile);
    event.target.value = "";
  });

  /* Generic modal handling */
  document.addEventListener("click", event => {
    const closeButton = event.target.closest("[data-close]");
    if (closeButton) {
      closeModal(closeButton.dataset.close);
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
    if (event.key === "Escape") {
      closeAllModals();
    }
  });
}

/* =========================================================
   INITIALIZATION
   ========================================================= */

function initializeLibrary() {
  loadData();
  bindEvents();
  updateSubcategoryOptions();
  updateStats();
  renderLibrary();

  console.log("WOKAI Creative Library v2.1 initialized.");
}

/* =========================================================
   PUBLIC API FOR OTHER WOKAI MODULES
   Shared selection API — Phase 6 (Cross-Library Selection)
   and Phase 7 (AI Director) consume this interface.
   ========================================================= */

window.WOKAILibrary = {
  getAll: () => JSON.parse(JSON.stringify(libraryData)),

  getByType: type =>
    JSON.parse(JSON.stringify(
      libraryData.filter(item => item.type === type)
    )),

  getById: id => {
    const item = getItem(id);
    return item ? JSON.parse(JSON.stringify(item)) : null;
  },

  /* Flat list of selected items (all types). */
  getSelected: () =>
    selectedRefs.map(ref => getItem(ref.id)).filter(Boolean)
      .map(item => JSON.parse(JSON.stringify(item))),

  /* Selection references with pinned versions (project snapshots). */
  getSelectedRefs: () => [...selectedRefs],

  /* Grouped Creative Configuration:
     multiple characters and environments, main story + visual. */
  getCreativeConfig: () => {
    const items = selectedRefs
      .map(ref => getItem(ref.id)).filter(Boolean);

    return {
      characters: items.filter(item => item.type === "characters"),
      environments: items.filter(item => item.type === "environments"),
      story: items.find(item => item.type === "stories") || null,
      visual: items.find(item => item.type === "visual-templates") || null
    };
  },

  select: toggleSelection,

  generateBasePrompt,

  generateConsistencyPrompt,

  refresh: renderLibrary
};

document.addEventListener("DOMContentLoaded", () => WOKAIStore.ready.then(initializeLibrary));
