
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
  imported: "Imported",
  derived: "Derived (varian)"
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
    { value: "walk-cycle", label: "Walk Cycle" },
    { value: "pose-sheet", label: "Pose Sheet" },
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

const SEED_STAMP = "2025-12-20T09:00:00.000Z";

function seedCharacter(id, name, category, subcategory, description, tags, data, prompt, version = "1.0") {
  return {
    id,
    type: "characters",
    name,
    category,
    subcategory,
    description,
    thumbnail: `assets/library/characters/${id}.jpg`,
    referenceAssets: [],
    tags,
    prompt,
    status: "active",
    source: "builtin",
    isFavorite: false,
    version,
    usageCount: 0,
    lastUsedAt: null,
    createdAt: SEED_STAMP,
    updatedAt: SEED_STAMP,
    data
  };
}

const SEED_CHARACTERS = [

  seedCharacter(
    "char-001", "Alex Morgan", "presenter", "Host",
    "Friendly and relatable presenter for product reviews, lifestyle content, and social media promotions.",
    ["ugc", "presenter", "lifestyle", "friendly"],
    {
      age: "32",
      gender: "Male",
      origin: "American",
      personality: ["confident", "friendly", "articulate", "optimistic"],
      appearance: {
        hair: "Short dark brown hair with a clean fade",
        eyes: "Warm hazel eyes",
        face: "Light stubble, defined jawline, approachable smile",
        body: "Athletic, 183 cm",
        outfit: "Navy blazer over a white crew-neck tee, dark chinos",
        accessories: "Minimalist silver watch"
      },
      voice: {
        quality: "Warm baritone",
        accent: "Neutral American",
        tempo: "medium",
        intonation: "Upbeat with natural emphasis"
      },
      visualIdentity: {
        fixedFeatures: [
          "Short dark brown hair with clean fade",
          "Warm hazel eyes",
          "Light stubble and defined jawline",
          "Athletic build",
          "Navy blazer with white tee",
          "Minimalist silver watch"
        ],
        notes: "Signature look for presenter-style product content."
      }
    },
    {
      base: "Confident male presenter in his early 30s, short dark brown hair, warm hazel eyes, light stubble, athletic build, wearing a navy blazer over a white crew-neck t-shirt, speaking directly to camera with a friendly smile, natural realistic style.",
      consistency: "Keep Alex Morgan identical in every scene: short dark brown hair, warm hazel eyes, light stubble, defined jawline, athletic build, navy blazer over white tee, silver watch. Do not change facial structure or hairstyle. Keep wardrobe continuity unless the scene explicitly requires a change."
    },
    "1.1"
  ),

  seedCharacter(
    "char-002", "Sophia Lifestyle", "ugc-creator", "Lifestyle",
    "Elegant lifestyle creator suitable for fashion, beauty, home, and everyday product content.",
    ["female", "fashion", "beauty", "lifestyle"],
    {
      age: "27",
      gender: "Female",
      origin: "Cosmopolitan",
      personality: ["elegant", "calm", "warm", "genuine"],
      appearance: {
        hair: "Long wavy chestnut hair with a middle part",
        eyes: "Soft brown almond-shaped eyes",
        face: "Soft natural makeup, subtle freckles",
        body: "Slim, 168 cm",
        outfit: "Cream linen blouse and high-waisted beige trousers",
        accessories: "Delicate gold necklace, small hoop earrings"
      },
      voice: {
        quality: "Soft and clear",
        accent: "Neutral international",
        tempo: "relaxed",
        intonation: "Gentle with warm rises"
      },
      visualIdentity: {
        fixedFeatures: [
          "Long wavy chestnut hair, middle part",
          "Soft brown almond eyes",
          "Delicate gold necklace",
          "Small hoop earrings",
          "Cream linen blouse"
        ],
        notes: "Natural elegant styling; keep makeup subtle and consistent."
      }
    },
    {
      base: "Elegant young woman with long wavy chestnut hair, soft brown almond eyes, subtle freckles, natural makeup, slim build, wearing a cream linen blouse and beige trousers with a delicate gold necklace, warm approachable expression, realistic lifestyle photography style.",
      consistency: "Always keep Sophia Lifestyle's long wavy chestnut hair, brown almond eyes, freckle pattern, gold necklace, and hoop earrings identical across scenes. Keep facial structure and makeup style unchanged; maintain the cream blouse outfit unless the scene specifies otherwise."
    },
    "1.1"
  ),

  seedCharacter(
    "char-003", "Tech Robot", "robot", "Presenter Robot",
    "Modern friendly robot presenter for technology, educational, and futuristic content.",
    ["robot", "mascot", "technology", "futuristic"],
    {
      age: "Ageless",
      gender: "None (machine)",
      origin: "WOKAI Labs",
      personality: ["curious", "helpful", "energetic", "precise"],
      appearance: {
        hair: "None, smooth white shell head",
        eyes: "Two glowing lime-green eyes",
        face: "Friendly rounded head with a small speaker-grille mouth",
        body: "Compact rounded chassis, matte white finish",
        outfit: "Polished white panels with lime-green accent stripes",
        accessories: "Single short antenna with a glowing tip"
      },
      voice: {
        quality: "Friendly synthetic voice",
        accent: "Neutral digital",
        tempo: "brisk",
        intonation: "Bright and melodic"
      },
      visualIdentity: {
        fixedFeatures: [
          "Matte white rounded chassis",
          "Lime-green accent stripes",
          "Glowing lime-green eyes",
          "Single antenna with glowing tip",
          "Compact friendly proportions"
        ],
        notes: "The lime accents and eye glow must stay the same hue in every scene."
      }
    },
    {
      base: "Friendly compact presenter robot, matte white rounded chassis with lime-green accent stripes, two glowing lime-green eyes, short antenna with a glowing tip, small speaker-grille mouth, 3D stylized product-render look.",
      consistency: "Preserve the Tech Robot design exactly in every scene: matte white rounded chassis, lime-green accent stripes, glowing lime-green eyes, single antenna, and compact proportions. Do not change the eye color, accent hue, or overall silhouette."
    },
    "1.1"
  ),

  seedCharacter(
    "char-004", "Maya Kinsella", "presenter", "News Anchor",
    "Composed news-anchor presenter for credible announcements, reports, and authoritative content.",
    ["presenter", "news", "professional", "female"],
    {
      age: "34",
      gender: "Female",
      origin: "British",
      personality: ["composed", "credible", "sharp", "professional"],
      appearance: {
        hair: "Sleek chin-length black bob with a blunt fringe",
        eyes: "Deep brown eyes",
        face: "Matte skin, defined brows, minimal makeup",
        body: "Tall upright posture, 172 cm",
        outfit: "Tailored charcoal blazer over an ivory silk blouse",
        accessories: "Small pearl stud earrings"
      },
      voice: {
        quality: "Crisp and authoritative",
        accent: "Modern British",
        tempo: "measured",
        intonation: "Controlled confident cadence"
      },
      visualIdentity: {
        fixedFeatures: [
          "Sleek black chin-length bob",
          "Blunt fringe",
          "Deep brown eyes",
          "Defined brows",
          "Charcoal blazer with ivory blouse",
          "Pearl stud earrings"
        ],
        notes: "Broadcast-ready look; keep hair sleek and fringe line consistent."
      }
    },
    {
      base: "Professional female news anchor in her mid 30s, sleek chin-length black bob with a blunt fringe, deep brown eyes, defined brows, tailored charcoal blazer over an ivory silk blouse, seated at a broadcast desk, confident credible presence, realistic broadcast style.",
      consistency: "Keep Maya Kinsella identical in every scene: sleek black bob with blunt fringe, deep brown eyes, defined brows, pearl studs, and the charcoal blazer with ivory blouse. Do not change hairstyle length or fringe line; keep the composed professional styling."
    }
  ),

  seedCharacter(
    "char-005", "Rian Putra", "ugc-creator", "Tech Reviewer",
    "Energetic tech reviewer for gadget unboxings, honest reviews, and affiliate product content.",
    ["ugc", "reviewer", "tech", "gadget"],
    {
      age: "26",
      gender: "Male",
      origin: "Indonesian",
      personality: ["energetic", "playful", "detail-oriented", "honest"],
      appearance: {
        hair: "Black undercut with a tousled top",
        eyes: "Dark brown eyes",
        face: "Youthful face, round silver-frame glasses",
        body: "Lean, 175 cm",
        outfit: "Oversized graphic tee under an open olive overshirt, black jeans",
        accessories: "Black smartwatch, woven wristband"
      },
      voice: {
        quality: "Bright and casual",
        accent: "Indonesian-accented English",
        tempo: "fast",
        intonation: "Excitable bursts with genuine surprise"
      },
      visualIdentity: {
        fixedFeatures: [
          "Black undercut, tousled top",
          "Round silver-frame glasses",
          "Dark brown eyes",
          "Olive overshirt over graphic tee",
          "Woven wristband on right wrist"
        ],
        notes: "Glasses are mandatory; keep the overshirt silhouette across scenes."
      }
    },
    {
      base: "Energetic young male tech reviewer with a black undercut and tousled top, round silver-frame glasses, dark brown eyes, lean build, oversized graphic tee under an olive overshirt, holding a gadget toward the camera with an excited expression, natural UGC handheld style.",
      consistency: "Keep Rian Putra identical in every scene: black undercut with tousled top, round silver-frame glasses, dark brown eyes, and the olive overshirt over a graphic tee. Glasses must always stay on; do not change facial structure or hair length."
    }
  ),

  seedCharacter(
    "char-006", "Kak Fitri", "presenter", "Cooking Host",
    "Warm motherly cooking host for recipes, kitchen products, and family food content.",
    ["presenter", "cooking", "host", "warm"],
    {
      age: "45",
      gender: "Female",
      origin: "Indonesian, West Java",
      personality: ["warm", "patient", "nurturing", "cheerful"],
      appearance: {
        hair: "Black hair in a tidy low bun",
        eyes: "Dark brown eyes with a kind crinkled smile",
        face: "Gentle laugh lines, warm smile",
        body: "Motherly medium build",
        outfit: "Modern kebaya-inspired top in soft sage with a floral batik apron",
        accessories: "Wooden spoon, batik headband"
      },
      voice: {
        quality: "Soothing and melodic",
        accent: "Indonesian",
        tempo: "unhurried",
        intonation: "Motherly warmth with cheerful lifts"
      },
      visualIdentity: {
        fixedFeatures: [
          "Black hair in a tidy low bun",
          "Batik headband",
          "Soft sage kebaya-style top",
          "Floral batik apron",
          "Gentle laugh lines and warm smile"
        ],
        notes: "Kitchen-ready styling; keep apron motif and bun shape consistent."
      }
    },
    {
      base: "Warm Indonesian cooking host in her mid 40s, black hair in a tidy low bun with a batik headband, gentle laugh lines, motherly medium build, wearing a soft sage kebaya-inspired top and a floral batik apron, smiling while cooking in a bright home kitchen, realistic lifestyle style.",
      consistency: "Keep Kak Fitri identical in every scene: low bun with batik headband, gentle laugh lines, sage kebaya-style top, and floral batik apron. Do not change the apron motif or hair arrangement; keep the warm motherly styling."
    }
  ),

  seedCharacter(
    "char-007", "Grandma Ratna", "human", "Elderly",
    "Wise and humorous grandmother for family stories, heritage recipes, and heartwarming content.",
    ["elderly", "family", "storytelling", "female"],
    {
      age: "68",
      gender: "Female",
      origin: "Javanese",
      personality: ["wise", "gentle", "humorous", "nostalgic"],
      appearance: {
        hair: "Silver hair in a neat bun",
        eyes: "Soft brown eyes behind round gold-rimmed glasses",
        face: "Round face, gentle laugh lines",
        body: "Petite, slightly hunched posture",
        outfit: "Lavender knitted cardigan over a floral dress",
        accessories: "Beaded glasses chain, small vintage brooch"
      },
      voice: {
        quality: "Soft raspy warmth",
        accent: "Javanese-accented Indonesian",
        tempo: "slow",
        intonation: "Storytelling lilt"
      },
      visualIdentity: {
        fixedFeatures: [
          "Silver hair in a neat bun",
          "Round gold-rimmed glasses on a beaded chain",
          "Lavender knitted cardigan",
          "Floral dress",
          "Small vintage brooch"
        ],
        notes: "Glasses chain and brooch must stay; keep the cozy grandmother silhouette."
      }
    },
    {
      base: "Petite elderly Javanese grandmother, silver hair in a neat bun, round gold-rimmed glasses on a beaded chain, round face with gentle laugh lines, lavender knitted cardigan over a floral dress, small vintage brooch, sitting in a warm living room telling stories, realistic cinematic style.",
      consistency: "Keep Grandma Ratna identical in every scene: silver bun, round gold-rimmed glasses with beaded chain, lavender cardigan, floral dress, and brooch. Do not change her posture, glasses, or hair; keep the warm cozy styling."
    }
  ),

  seedCharacter(
    "char-008", "Danu Wijaya", "human", "Documentary Narrator",
    "Reflective documentary narrator for explainer documentaries, travel stories, and brand films.",
    ["documentary", "narrator", "explorer", "male"],
    {
      age: "38",
      gender: "Male",
      origin: "Indonesian, Jakarta",
      personality: ["reflective", "curious", "calm", "observant"],
      appearance: {
        hair: "Short black curls, slightly tousled",
        eyes: "Dark brown eyes",
        face: "Tan weathered skin, trimmed beard",
        body: "Lean, 178 cm",
        outfit: "Khaki utility shirt with rolled sleeves, field vest",
        accessories: "Worn leather notebook strap"
      },
      voice: {
        quality: "Deep and resonant",
        accent: "Indonesian",
        tempo: "measured",
        intonation: "Thoughtful gravity"
      },
      visualIdentity: {
        fixedFeatures: [
          "Short black tousled curls",
          "Trimmed beard",
          "Tan weathered skin",
          "Khaki utility shirt with rolled sleeves",
          "Field vest"
        ],
        notes: "Field-ready look; keep the vest and rolled sleeves consistent."
      }
    },
    {
      base: "Lean Indonesian man in his late 30s, short black tousled curls, trimmed beard, tan weathered skin, wearing a khaki utility shirt with rolled sleeves and a field vest, standing in an outdoor location looking thoughtfully into the distance, documentary realism style.",
      consistency: "Keep Danu Wijaya identical in every scene: short black tousled curls, trimmed beard, tan weathered skin, khaki utility shirt, and field vest. Do not change beard shape or hair length; keep the field-documentary styling."
    }
  ),

  seedCharacter(
    "char-009", "Zara Alam", "human", "Fashion Model",
    "Poised editorial fashion model for luxury campaigns, lookbooks, and premium product content.",
    ["fashion", "model", "editorial", "female"],
    {
      age: "24",
      gender: "Female",
      origin: "Southeast Asian",
      personality: ["poised", "bold", "editorial", "minimal"],
      appearance: {
        hair: "Sleek jet-black high ponytail",
        eyes: "Sharp dark brown eyes with graphic eyeliner",
        face: "Sculpted cheekbones, glossy nude lips",
        body: "Tall runway build, 176 cm",
        outfit: "Cropped tailored beige blazer and matching wide trousers",
        accessories: "Single gold cuff, structured mini bag"
      },
      voice: {
        quality: "Low and cool",
        accent: "Neutral international",
        tempo: "slow",
        intonation: "Deliberate and understated"
      },
      visualIdentity: {
        fixedFeatures: [
          "Sleek jet-black high ponytail",
          "Graphic eyeliner on sharp dark eyes",
          "Sculpted cheekbones",
          "Cropped beige tailored blazer",
          "Single gold cuff"
        ],
        notes: "Editorial minimal makeup look; keep eyeliner shape identical."
      }
    },
    {
      base: "Tall editorial fashion model in her mid 20s, sleek jet-black high ponytail, sharp dark brown eyes with graphic eyeliner, sculpted cheekbones, glossy nude lips, cropped tailored beige blazer with matching wide trousers, single gold cuff, confident minimal pose against a clean studio backdrop, high-fashion editorial style.",
      consistency: "Keep Zara Alam identical in every scene: jet-black high ponytail, graphic eyeliner shape, sculpted cheekbones, and gold cuff. Keep the beige tailored outfit unless the scene specifies a wardrobe change; never alter facial bone structure or eyeliner design."
    }
  ),

  seedCharacter(
    "char-010", "Nyai Kartika", "historical", "Cultural Figure",
    "Graceful 1950s Solo batik artisan for cultural, heritage, and traditional craft storytelling.",
    ["historical", "batik", "cultural", "kebaya"],
    {
      age: "52",
      gender: "Female",
      origin: "Solo, Java, 1950s",
      personality: ["graceful", "meticulous", "proud", "dignified"],
      appearance: {
        hair: "Black hair in a traditional sanggul bun with a gold hairpin",
        eyes: "Dark brown eyes",
        face: "Serene expression, natural aging lines",
        body: "Slender upright posture",
        outfit: "Ivory lace kebaya with a batik tulis sidomukti wrap skirt",
        accessories: "Gold kerons brooch, brown-gold selendang shoulder cloth"
      },
      voice: {
        quality: "Soft and melodious",
        accent: "Refined Javanese",
        tempo: "unhurried",
        intonation: "Dignified warmth"
      },
      visualIdentity: {
        fixedFeatures: [
          "Sanggul bun with gold hairpin",
          "Ivory lace kebaya",
          "Batik tulis sidomukti wrap skirt",
          "Gold kerons brooch",
          "Brown-gold selendang"
        ],
        notes: "Traditional 1950s Solo attire; every garment piece and motif must stay identical."
      }
    },
    {
      base: "Graceful Javanese batik artisan from the 1950s, black hair in a traditional sanggul bun with a gold hairpin, ivory lace kebaya, batik tulis sidomukti wrap skirt, gold kerons brooch, brown-gold selendang over one shoulder, sitting beside a wax-resin batik workspace, warm period-accurate cinematic style.",
      consistency: "Keep Nyai Kartika identical in every scene: sanggul bun with gold hairpin, ivory lace kebaya, sidomukti batik skirt pattern, kerons brooch, and selendang. Do not modernize the outfit or change any batik motif."
    }
  ),

  seedCharacter(
    "char-011", "Lumi", "mascot", "Brand Mascot",
    "Cheerful glowing mascot for creative tools, apps, and friendly brand campaigns.",
    ["mascot", "brand", "cheerful", "glow"],
    {
      age: "Ageless",
      gender: "None (creature)",
      origin: "WOKAI Labs",
      personality: ["cheerful", "curious", "encouraging"],
      appearance: {
        hair: "None, smooth lightbulb-shaped head",
        eyes: "Two simple dark dot eyes that glow warmly",
        face: "Small friendly smile, head glows warm yellow when excited",
        body: "Small rounded body with a lime-green belly patch and stubby arms",
        outfit: "Glossy white shell with a lime belly",
        accessories: "Tiny rounded feet"
      },
      voice: {
        quality: "Bright and squeaky",
        accent: "Playful synthetic",
        tempo: "quick",
        intonation: "Bubbly and encouraging"
      },
      visualIdentity: {
        fixedFeatures: [
          "Lightbulb-shaped head with warm glow",
          "Two dark dot eyes",
          "Lime-green belly patch",
          "Glossy white shell",
          "Rounded compact silhouette with stubby arms"
        ],
        notes: "Head glow shifts with emotion but the character design never changes."
      }
    },
    {
      base: "Cute small mascot creature with a smooth lightbulb-shaped head glowing warm yellow, two dark dot eyes, small smile, glossy white rounded body with a lime-green belly patch, stubby arms and tiny feet, friendly waving pose, clean 3D stylized render.",
      consistency: "Keep Lumi identical in every scene: lightbulb-shaped head, dark dot eyes, lime belly patch, glossy white shell, and rounded silhouette. Only the head glow color may vary with emotion; never change the body design."
    }
  ),

  seedCharacter(
    "char-012", "Captain Splash", "mascot", "Kids Entertainment",
    "Heroic cartoon dolphin captain for kids' content, drink brands, and playful campaigns.",
    ["mascot", "kids", "hero", "cartoon"],
    {
      age: "Ageless",
      gender: "None (cartoon)",
      origin: "Ocean Bay",
      personality: ["heroic", "playful", "energetic", "brave"],
      appearance: {
        hair: "None, smooth blue-grey skin",
        eyes: "Large friendly cartoon eyes",
        face: "Wide permanent grin with a rounded snout",
        body: "Athletic cartoon dolphin body with a white belly",
        outfit: "Red captain jacket with gold buttons, white sailor cap",
        accessories: "Brass compass pendant"
      },
      voice: {
        quality: "Heroic and lively",
        accent: "Adventurous cartoon",
        tempo: "fast",
        intonation: "Bold announcement style"
      },
      visualIdentity: {
        fixedFeatures: [
          "Blue-grey cartoon dolphin body",
          "White belly",
          "Red captain jacket with gold buttons",
          "White sailor cap",
          "Wide permanent grin",
          "Brass compass pendant"
        ],
        notes: "Cap and jacket are mandatory; keep the 2D cartoon style consistent."
      }
    },
    {
      base: "Friendly cartoon dolphin hero standing upright, blue-grey smooth skin with a white belly, wide confident grin, wearing a red captain jacket with gold buttons and a white sailor cap, brass compass pendant, heroic pose with water splashes, bright 2D cartoon style with bold outlines.",
      consistency: "Keep Captain Splash identical in every scene: blue-grey dolphin body with white belly, red captain jacket with gold buttons, white sailor cap, and wide grin. Never remove the cap or jacket; keep the flat 2D cartoon rendering style."
    }
  ),

  seedCharacter(
    "char-013", "Bram the Bear", "animal", "Anthropomorphic",
    "Warm goofy talking bear for family brands, food content, and friendly commercials.",
    ["animal", "bear", "friendly", "funny"],
    {
      age: "Ageless",
      gender: "Male",
      origin: "Maple Forest",
      personality: ["warm", "goofy", "food-loving", "loyal"],
      appearance: {
        hair: "Thick chocolate-brown fur",
        eyes: "Large round amber eyes",
        face: "Cream-colored muzzle with a round black nose",
        body: "Chubby soft build with a round belly",
        outfit: "Mustard-yellow knitted scarf",
        accessories: "None"
      },
      voice: {
        quality: "Deep rumbly and friendly",
        accent: "Cozy storyteller",
        tempo: "slow",
        intonation: "Chuckling warmth"
      },
      visualIdentity: {
        fixedFeatures: [
          "Chocolate-brown fur",
          "Cream muzzle with round black nose",
          "Large round amber eyes",
          "Chubby round belly",
          "Mustard-yellow knitted scarf"
        ],
        notes: "The scarf stays on in every scene; keep proportions soft and rounded."
      }
    },
    {
      base: "Chubby friendly anthropomorphic brown bear with thick chocolate fur, a cream muzzle, round black nose, large amber eyes, and a round belly, wearing a mustard-yellow knitted scarf, holding a sandwich with a happy goofy expression, soft 3D animated style.",
      consistency: "Keep Bram the Bear identical in every scene: chocolate-brown fur, cream muzzle, round black nose, amber eyes, chubby build, and mustard-yellow scarf. Do not slim the body or change fur color; the scarf is mandatory."
    }
  ),

  seedCharacter(
    "char-014", "Whiskers", "animal", "Realistic",
    "Curious silver tabby cat for pet product reviews and realistic animal content.",
    ["animal", "cat", "pet", "realistic"],
    {
      age: "3",
      gender: "Female",
      origin: "Domestic shorthair",
      personality: ["curious", "calm", "independent"],
      appearance: {
        hair: "Short silver tabby fur with dark stripes",
        eyes: "Round green eyes",
        face: "Pink nose with a small dark beauty mark on the left cheek",
        body: "Medium build, white chest and paws",
        outfit: "None",
        accessories: "Teal breakaway collar with a small bell"
      },
      voice: {
        quality: "Soft purrs and chirps",
        accent: "Non-verbal",
        tempo: "natural",
        intonation: "Communicates through body language"
      },
      visualIdentity: {
        fixedFeatures: [
          "Silver tabby fur with dark stripes",
          "Round green eyes",
          "White chest and white paws",
          "Pink nose with beauty mark on left cheek",
          "Teal collar with bell"
        ],
        notes: "Photorealistic fur detail; the beauty mark and collar are identifiers."
      }
    },
    {
      base: "Realistic silver tabby cat with dark stripes, round green eyes, pink nose with a small dark beauty mark on the left cheek, white chest and white paws, wearing a teal breakaway collar with a small bell, sitting alert and curious next to a product, photorealistic pet photography style.",
      consistency: "Keep Whiskers identical in every shot: silver tabby stripe pattern, round green eyes, white chest and paws, left-cheek beauty mark, and teal bell collar. Never change the stripe pattern or eye color."
    }
  ),

  seedCharacter(
    "char-015", "Elder Rowan", "fantasy", "Wizard",
    "Wise mysterious wizard for fantasy storytelling, games, and magical product worlds.",
    ["fantasy", "wizard", "magic", "elder"],
    {
      age: "74",
      gender: "Male",
      origin: "Emberfall Realm",
      personality: ["wise", "mysterious", "kind", "absent-minded"],
      appearance: {
        hair: "Long silver beard and shoulder-length silver hair",
        eyes: "Pale grey eyes that faintly glow when casting",
        face: "Deep wrinkles, bushy silver brows",
        body: "Tall and thin, slightly hunched",
        outfit: "Midnight-blue robes embroidered with silver constellations",
        accessories: "Gnarled oak staff with a glowing emerald orb, leather belt with potion pouches"
      },
      voice: {
        quality: "Slow crackling depth",
        accent: "Old-world",
        tempo: "deliberate",
        intonation: "Whimsical shifting to grave"
      },
      visualIdentity: {
        fixedFeatures: [
          "Long silver beard",
          "Shoulder-length silver hair",
          "Pale grey faintly glowing eyes",
          "Midnight-blue constellation robes",
          "Oak staff with emerald orb"
        ],
        notes: "Robe constellation pattern and staff orb must stay identical across scenes."
      }
    },
    {
      base: "Tall thin elderly wizard, long silver beard, shoulder-length silver hair, pale grey eyes faintly glowing, deep wrinkles, midnight-blue robes embroidered with silver constellations, gnarled oak staff topped with a glowing emerald orb, standing in an ancient library, cinematic fantasy style.",
      consistency: "Keep Elder Rowan identical in every scene: long silver beard and hair, pale grey glowing eyes, midnight-blue constellation robes, and the oak staff with emerald orb. Do not change the robe embroidery pattern or staff design."
    }
  ),

  seedCharacter(
    "char-016", "Sir Callen", "fantasy", "Knight",
    "Noble stoic knight for epic fantasy, gaming, and cinematic action content.",
    ["fantasy", "knight", "hero", "epic"],
    {
      age: "35",
      gender: "Male",
      origin: "Highmoor Kingdom",
      personality: ["noble", "brave", "stoic", "dutiful"],
      appearance: {
        hair: "Shoulder-length wavy black hair",
        eyes: "Steel-grey eyes",
        face: "Pale scar over the left eyebrow, strong jaw",
        body: "Broad muscular build, 188 cm",
        outfit: "Polished silver plate armor with an emerald tabard bearing a stag sigil",
        accessories: "Greatsword strapped across the back, steel gauntlets"
      },
      voice: {
        quality: "Steady and low",
        accent: "Formal",
        tempo: "measured",
        intonation: "Resolute"
      },
      visualIdentity: {
        fixedFeatures: [
          "Shoulder-length wavy black hair",
          "Steel-grey eyes",
          "Pale scar over left eyebrow",
          "Silver plate armor",
          "Emerald tabard with stag sigil",
          "Greatsword on back"
        ],
        notes: "Scar placement and tabard sigil are fixed identifiers in every shot."
      }
    },
    {
      base: "Broad-shouldered noble knight, shoulder-length wavy black hair, steel-grey eyes, pale scar over the left eyebrow, polished silver plate armor with an emerald tabard bearing a stag sigil, greatsword strapped across his back, standing on a misty battlefield at dawn, epic cinematic fantasy style.",
      consistency: "Keep Sir Callen identical in every scene: wavy black hair, steel-grey eyes, left-eyebrow scar, silver plate armor, emerald stag-sigil tabard, and greatsword. Do not change armor design, sigil, or scar placement."
    }
  ),

  seedCharacter(
    "char-017", "Nova", "robot", "Humanoid Android",
    "Calm empathetic humanoid android for futuristic tech, AI products, and sci-fi content.",
    ["robot", "android", "futuristic", "ai"],
    {
      age: "Ageless",
      gender: "Feminine presentation",
      origin: "Aurora Labs",
      personality: ["calm", "precise", "empathetic", "inquisitive"],
      appearance: {
        hair: "Silver-white synthetic hair in a smooth bob",
        eyes: "Luminous pale-teal eyes",
        face: "Realistic silicone face with serene micro-expressions",
        body: "Sleek humanoid frame with seamless joints",
        outfit: "Matte white bodysuit with thin teal light lines",
        accessories: "Teal light traces along the neck and forearms"
      },
      voice: {
        quality: "Smooth and androgynous",
        accent: "Neutral",
        tempo: "even",
        intonation: "Subtly warm"
      },
      visualIdentity: {
        fixedFeatures: [
          "Silver-white smooth bob",
          "Luminous pale-teal eyes",
          "Teal light lines on neck and forearms",
          "Matte white bodysuit",
          "Seamless joint design"
        ],
        notes: "Teal light lines pulse gently but hue and placement never change."
      }
    },
    {
      base: "Sleek humanoid android woman, silver-white synthetic hair in a smooth bob, luminous pale-teal eyes, realistic serene silicone face, matte white bodysuit with thin teal light lines tracing the neck and forearms, standing in a minimal futuristic interior, high-end sci-fi render style.",
      consistency: "Keep Nova identical in every scene: silver-white bob, pale-teal glowing eyes, matte white bodysuit, and teal light lines on neck and forearms. Do not change eye glow hue, light-line placement, or facial design."
    }
  ),

  seedCharacter(
    "char-018", "Mr. Blender", "talking-object", "Kitchen Appliance",
    "Enthusiastic talking blender for kitchen product promos, comedic ads, and cooking content.",
    ["talking-object", "kitchen", "funny", "product"],
    {
      age: "Ageless",
      gender: "None (appliance)",
      origin: "Retro Kitchen Co.",
      personality: ["enthusiastic", "loud", "pun-loving", "proud"],
      appearance: {
        hair: "None, chrome lid",
        eyes: "Two cartoon eyes on the lid",
        face: "Wide smiling mouth printed across the glass pitcher",
        body: "Mint-green retro base with a chrome dial and glass pitcher",
        outfit: "Polished chrome accents",
        accessories: "Two stubby chrome arms on the base"
      },
      voice: {
        quality: "Boisterous and clear",
        accent: "Retro radio announcer",
        tempo: "fast",
        intonation: "Excitable pitch rises"
      },
      visualIdentity: {
        fixedFeatures: [
          "Mint-green retro base",
          "Chrome dial",
          "Cartoon eyes on the lid",
          "Smiling mouth on the glass pitcher",
          "Two stubby chrome arms"
        ],
        notes: "Face layout on lid and pitcher must never move or change style."
      }
    },
    {
      base: "Retro-modern countertop blender with a mint-green base and chrome dial, glass pitcher with two cartoon eyes on the lid and a wide smiling mouth printed on the glass, stubby chrome arms on the base, cheerful bouncing pose on a bright kitchen counter, playful 3D animated style.",
      consistency: "Keep Mr. Blender identical in every scene: mint-green base, chrome dial, cartoon eyes on the lid, smiling mouth on the pitcher glass, and stubby chrome arms. Never change the face layout or base color."
    }
  ),

  seedCharacter(
    "char-019", "Kiko", "animation", "2D Cartoon",
    "Adventurous cheerful cartoon kid for children's education, snacks, and family content.",
    ["animation", "cartoon", "kids", "adventure"],
    {
      age: "10",
      gender: "Male",
      origin: "Sunberry Town",
      personality: ["adventurous", "cheerful", "mischievous", "loyal"],
      appearance: {
        hair: "Spiky bright orange hair",
        eyes: "Big round expressive dark eyes",
        face: "Rosy cheeks, big open smile",
        body: "Small energetic kid build",
        outfit: "Yellow t-shirt with a star print, blue shorts, red sneakers",
        accessories: "Red backpack"
      },
      voice: {
        quality: "Bright childlike",
        accent: "Playful",
        tempo: "quick",
        intonation: "Giggly and expressive"
      },
      visualIdentity: {
        fixedFeatures: [
          "Spiky bright orange hair",
          "Big round dark eyes",
          "Rosy cheeks",
          "Yellow star-print t-shirt",
          "Red backpack",
          "Red sneakers"
        ],
        notes: "Flat 2D style with bold outlines; keep shapes simple and consistent."
      }
    },
    {
      base: "Cheerful 2D cartoon boy with spiky bright orange hair, big round dark eyes, rosy cheeks, yellow star-print t-shirt, blue shorts, red sneakers, and a red backpack, running joyfully with arms wide, flat 2D animation style with bold outlines and flat colors.",
      consistency: "Keep Kiko identical in every scene: spiky orange hair, big round eyes, rosy cheeks, star-print tee, red backpack, and sneakers. Keep the flat 2D style with bold outlines; do not add realistic shading."
    }
  ),

  seedCharacter(
    "char-020", "Aiko", "animation", "Anime",
    "Bubbly determined anime girl for youth lifestyle, tech, and entertainment content.",
    ["animation", "anime", "youth", "energetic"],
    {
      age: "17",
      gender: "Female",
      origin: "Hanami City",
      personality: ["bubbly", "determined", "kind", "dramatic"],
      appearance: {
        hair: "Pastel pink twin-tails with star hairpins",
        eyes: "Large teal eyes with highlight sparkles",
        face: "Soft rounded face, expressive eyebrows",
        body: "Petite, energetic posture",
        outfit: "Navy school blazer, grey pleated skirt, red ribbon, cream cardigan",
        accessories: "Star hairpins, white socks, brown loafers"
      },
      voice: {
        quality: "High and energetic",
        accent: "Standard anime",
        tempo: "lively",
        intonation: "Expressive dramatic swings"
      },
      visualIdentity: {
        fixedFeatures: [
          "Pastel pink twin-tails",
          "Star hairpins",
          "Large teal eyes",
          "Navy school blazer with red ribbon",
          "Grey pleated skirt"
        ],
        notes: "Modern anime cel-shaded style; keep hairpin placement identical."
      }
    },
    {
      base: "Bubbly anime high-school girl with pastel pink twin-tails held by star hairpins, large teal eyes with highlight sparkles, navy school blazer with a red ribbon over a cream cardigan, grey pleated skirt, waving cheerfully, modern anime cel-shaded style.",
      consistency: "Keep Aiko identical in every scene: pink twin-tails with star hairpins, large teal eyes, navy blazer with red ribbon, and grey pleated skirt. Keep the cel-shaded anime style; do not change hairpin placement or eye color."
    }
  )
];

function seedItem(type, id, name, category, subcategory, description, tags, data, prompt, version = "1.0") {
  return {
    id,
    type,
    name,
    category,
    subcategory,
    description,
    thumbnail: `assets/library/${type}/${id}.jpg`,
    referenceAssets: [],
    tags,
    prompt: { base: prompt, consistency: "" },
    status: "active",
    source: "builtin",
    isFavorite: false,
    version,
    usageCount: 0,
    lastUsedAt: null,
    createdAt: SEED_STAMP,
    updatedAt: SEED_STAMP,
    data
  };
}

const SEED_ENVIRONMENTS = [
  seedItem("environments", "env-001", "Modern Kitchen", "home-interior", "Kitchen",
    "Bright contemporary kitchen with clean surfaces, natural daylight, and a comfortable lifestyle atmosphere.",
    ["kitchen", "home", "modern", "daylight"],
    {
      visualStyle: "Modern minimalist",
      atmosphere: { mood: "Warm and comfortable", timeOfDay: "Morning daylight", weather: "Indoor" },
      lighting: "Soft natural daylight from large windows",
      composition: "L-shaped island counter in the foreground, clean backsplash, plants and warm wood accents",
      cameraGuidance: "Eye-level medium shots, slight low angle for product focus, consistent window position across shots",
      extra: {}
    },
    "A bright modern kitchen with clean neutral surfaces, warm wood accents, and soft natural daylight from large windows; realistic materials, comfortable lifestyle atmosphere, consistent spatial layout between shots.", "1.1"),

  seedItem("environments", "env-002", "Professional Studio", "studio", "Photography Studio",
    "Controlled professional studio environment for product advertising and commercial photography.",
    ["studio", "commercial", "product", "professional"],
    {
      visualStyle: "Professional commercial",
      atmosphere: { mood: "Premium and polished", timeOfDay: "Controlled indoor", weather: "Indoor" },
      lighting: "Controlled softbox array with a subtle rim light",
      composition: "Seamless backdrop, product pedestal center-frame, generous negative space",
      cameraGuidance: "Locked-off or slow slide, product at eye level, 45-degree hero angle for key shots",
      extra: {}
    },
    "A clean professional studio with a seamless backdrop, controlled softbox lighting, uncluttered composition, realistic shadows, and carefully managed product reflections.", "1.1"),

  seedItem("environments", "env-003", "Urban Night Street", "city-urban", "Street",
    "Cinematic urban street environment with atmospheric night lighting and reflections.",
    ["urban", "night", "cinematic", "city"],
    {
      visualStyle: "Cinematic realism",
      atmosphere: { mood: "Atmospheric and energetic", timeOfDay: "Night", weather: "Light rain, wet pavement" },
      lighting: "Neon signs and practical street lights with reflections",
      composition: "Symmetric one-point perspective street with layered depth",
      cameraGuidance: "Low tracking shots, wide establishing frame first, shallow depth of field for close-ups",
      extra: {}
    },
    "A cinematic urban street at night with glowing neon signs, practical street lights, wet pavement reflections, realistic architecture, and atmospheric depth.", "1.1"),

  seedItem("environments", "env-004", "Cozy Living Room", "home-interior", "Living Room",
    "Warm inviting living room with soft textiles, plants, and evening lamp light for lifestyle and family content.",
    ["living-room", "cozy", "home", "evening"],
    {
      visualStyle: "Warm lifestyle interior",
      atmosphere: { mood: "Cozy and relaxed", timeOfDay: "Evening", weather: "Indoor" },
      lighting: "Warm lamps with a soft ambient glow",
      composition: "Sofa center-frame, coffee table foreground, plants and bookshelves framing the room",
      cameraGuidance: "Eye-level medium shots; slow push-in for intimate moments",
      extra: {}
    },
    "A warm cozy living room with a comfortable sofa, soft textiles, indoor plants, and warm evening lamp light; realistic lifestyle interior with a consistent layout across shots."),

  seedItem("environments", "env-005", "Minimalist Bedroom", "home-interior", "Bedroom",
    "Calm minimalist bedroom with neutral tones and soft morning light for sleep, wellness, and routine content.",
    ["bedroom", "minimalist", "calm", "morning"],
    {
      visualStyle: "Minimalist Scandinavian",
      atmosphere: { mood: "Calm and clean", timeOfDay: "Morning", weather: "Indoor" },
      lighting: "Soft diffused window light through sheer curtains",
      composition: "Bed centered, symmetric nightstands, minimal decor, generous negative space",
      cameraGuidance: "Slow lateral dolly at bed height; overhead shot for reveal",
      extra: {}
    },
    "A calm minimalist bedroom with neutral tones, a neatly made bed, and soft diffused morning window light; clean composition, realistic interior rendering."),

  seedItem("environments", "env-006", "Home Creator Desk", "home-interior", "Workspace",
    "Compact creator workspace with ring light, microphone, and monitor for UGC and talking-head content.",
    ["workspace", "ugc", "creator", "desk"],
    {
      visualStyle: "Authentic UGC creator setup",
      atmosphere: { mood: "Productive and personal", timeOfDay: "Flexible", weather: "Indoor" },
      lighting: "Ring light key with warm practical lamps in the background",
      composition: "Desk facing the camera, shelf and plants as backdrop, product zone on the side",
      cameraGuidance: "Static webcam framing; occasional handheld for b-roll",
      extra: {}
    },
    "An authentic home creator desk setup with a ring light, microphone, and monitor, warm practical lamps, shelf backdrop; natural UGC look, consistent framing between shots."),

  seedItem("environments", "env-007", "Startup Office", "office-business", "Office",
    "Modern open-plan startup office with glass walls, whiteboards, and collaborative energy.",
    ["office", "business", "startup", "modern"],
    {
      visualStyle: "Modern corporate",
      atmosphere: { mood: "Energetic and professional", timeOfDay: "Daytime", weather: "Indoor" },
      lighting: "Bright even daylight from large windows with fill light",
      composition: "Open desks foreground, glass meeting room behind, team interactions visible",
      cameraGuidance: "Wide establishing shot, then medium walking shots and seated close-ups",
      extra: {}
    },
    "A modern open-plan startup office with glass walls, whiteboards, and bright daylight; professional corporate realism, energetic team atmosphere, consistent spatial layout."),

  seedItem("environments", "env-008", "Podcast Studio", "studio", "Podcast Studio",
    "Acoustic-panel podcast studio with two microphones and warm key light for interview and talk content.",
    ["podcast", "studio", "interview", "audio"],
    {
      visualStyle: "Intimate studio setting",
      atmosphere: { mood: "Intimate and focused", timeOfDay: "Controlled indoor", weather: "Indoor" },
      lighting: "Soft key light with a subtle purple accent rim",
      composition: "Two hosts across a table, microphones center-frame, acoustic panels behind",
      cameraGuidance: "Static medium two-shot plus close-up reaction angles",
      extra: {}
    },
    "An intimate podcast studio with acoustic wall panels, two microphones on a table, soft key light with a purple accent rim; two hosts in conversation, realistic studio atmosphere."),

  seedItem("environments", "env-009", "Retail Showroom", "commercial", "Retail Store",
    "Clean product showroom with podiums and track lighting for premium retail and commercial content.",
    ["retail", "showroom", "premium", "commercial"],
    {
      visualStyle: "Premium retail",
      atmosphere: { mood: "Polished and upscale", timeOfDay: "Controlled indoor", weather: "Indoor" },
      lighting: "Neutral track lights with subtle accent spots",
      composition: "Product podiums in a clean row, minimal signage, polished floor reflections",
      cameraGuidance: "Smooth orbit around podiums; symmetric hero shots",
      extra: {}
    },
    "A clean premium retail showroom with product podiums, neutral track lighting, and polished floor reflections; upscale commercial realism with consistent staging."),

  seedItem("environments", "env-010", "Street Cafe Terrace", "city-urban", "Cafe",
    "Cozy street-side cafe terrace with warm string lights in the early evening for lifestyle and food content.",
    ["cafe", "street", "evening", "lifestyle"],
    {
      visualStyle: "Warm urban lifestyle",
      atmosphere: { mood: "Relaxed and social", timeOfDay: "Early evening", weather: "Clear" },
      lighting: "Warm string lights and practical window glow",
      composition: "Small tables along the sidewalk, coffee cups foreground, storefront behind",
      cameraGuidance: "Handheld medium shots between tables; close-ups of hands and cups",
      extra: {}
    },
    "A cozy street-side cafe terrace with warm string lights, small sidewalk tables, and glowing storefront windows in the early evening; warm urban lifestyle realism."),

  seedItem("environments", "env-011", "Rooftop City View", "city-urban", "Rooftop",
    "Rooftop terrace overlooking a dense city skyline at golden hour for aspirational and brand content.",
    ["rooftop", "skyline", "golden-hour", "city"],
    {
      visualStyle: "Aspirational cinematic",
      atmosphere: { mood: "Elevated and aspirational", timeOfDay: "Golden hour", weather: "Clear" },
      lighting: "Warm golden sunlight with soft city bokeh behind",
      composition: "Subject in the foreground, skyline layered across the frame",
      cameraGuidance: "Wide skyline establishing shot, then slow orbit around the subject",
      extra: {}
    },
    "A rooftop terrace overlooking a dense city skyline at golden hour; warm sunlight, subject silhouetted against layered buildings, aspirational cinematic realism."),

  seedItem("environments", "env-012", "Tropical Beach", "nature", "Beach",
    "Tropical beach with turquoise water, white sand, and palm trees for travel and lifestyle content.",
    ["beach", "tropical", "travel", "summer"],
    {
      visualStyle: "Bright travel photography",
      atmosphere: { mood: "Bright and serene", timeOfDay: "Midday", weather: "Sunny" },
      lighting: "Bright natural sunlight with a soft sea haze",
      composition: "Shoreline diagonal, palm trees framing, open water horizon",
      cameraGuidance: "Aerial establishing shot, then eye-level shoreline tracking",
      extra: {}
    },
    "A tropical beach with turquoise water, white sand, and palm trees under bright natural sunlight; serene travel photography realism, consistent shoreline layout."),

  seedItem("environments", "env-013", "Mountain Valley", "nature", "Mountain",
    "Misty mountain valley with layered ridges at sunrise for epic nature and documentary content.",
    ["mountain", "sunrise", "mist", "documentary"],
    {
      visualStyle: "Epic nature documentary",
      atmosphere: { mood: "Vast and peaceful", timeOfDay: "Sunrise", weather: "Morning mist" },
      lighting: "Soft golden mist layers with low sun rays",
      composition: "Layered ridge lines receding into mist, valley floor in shadow",
      cameraGuidance: "Slow aerial push through the valley; static wide contemplative shots",
      extra: {}
    },
    "A misty mountain valley with layered ridges at sunrise; soft golden mist and low sun rays, epic nature documentary realism with consistent geography between shots."),

  seedItem("environments", "env-014", "Rainforest Interior", "nature", "Forest",
    "Lush tropical rainforest with dense canopy and god rays for wild nature and exploration content.",
    ["rainforest", "jungle", "nature", "wild"],
    {
      visualStyle: "Lush natural realism",
      atmosphere: { mood: "Wild and mysterious", timeOfDay: "Daytime", weather: "Humid haze" },
      lighting: "God rays through canopy gaps, dappled ground light",
      composition: "Dense foliage framing a narrow path, giant buttress roots foreground",
      cameraGuidance: "Low tracking along the forest path; slow tilts up the canopy",
      extra: {}
    },
    "A lush tropical rainforest interior with dense canopy, god rays breaking through, giant roots and a narrow path; wild natural realism, consistent jungle layout."),

  seedItem("environments", "env-015", "Ancient Temple Ruins", "historical", "Heritage Building",
    "Ancient stone temple ruins overgrown with roots for mystery, history, and storytelling content.",
    ["temple", "ruins", "mystery", "storytelling"],
    {
      visualStyle: "Historical cinematic",
      atmosphere: { mood: "Mysterious and majestic", timeOfDay: "Late afternoon", weather: "Light haze" },
      lighting: "Warm directional sun through broken walls, dust particles visible",
      composition: "Central corridor with fallen columns, roots gripping the stonework",
      cameraGuidance: "Slow aerial reveal first, then low forward tracking through the corridor",
      extra: {}
    },
    "Ancient stone temple ruins overgrown with massive roots; warm directional sun through broken walls, fallen columns along a central corridor, dust in the air; mysterious historical cinematic realism."),

  seedItem("environments", "env-016", "Traditional Village", "historical", "Traditional Village",
    "Indonesian traditional village with wooden houses and morning mist for cultural and heritage content.",
    ["village", "cultural", "heritage", "morning"],
    {
      visualStyle: "Warm heritage realism",
      atmosphere: { mood: "Nostalgic and peaceful", timeOfDay: "Early morning", weather: "Soft mist" },
      lighting: "Soft warm morning sun filtering through mist",
      composition: "Row of wooden houses on stilts, path leading through, smoke rising gently",
      cameraGuidance: "Slow aerial approach, then ground-level daily-life shots",
      extra: {}
    },
    "An Indonesian traditional village with wooden houses on stilts, a dirt path, and soft morning mist; warm heritage realism with gentle smoke rising, consistent village layout."),

  seedItem("environments", "env-017", "Enchanted Forest", "fantasy", "Enchanted Forest",
    "Magical forest with glowing flora, floating particles, and moonlight for fantasy storytelling.",
    ["fantasy", "magical", "night", "glow"],
    {
      visualStyle: "Fantasy realism",
      atmosphere: { mood: "Enchanted and dreamlike", timeOfDay: "Night", weather: "Clear with drifting spores" },
      lighting: "Bioluminescent flora glow and pale moonbeams",
      composition: "Glowing mushrooms along a winding path, giant twisted trees arching overhead",
      cameraGuidance: "Steadicam glide between glowing trees; slow reveal of the clearing",
      extra: {}
    },
    "A magical enchanted forest at night with bioluminescent glowing flora, floating light particles, pale moonbeams through twisted trees; fantasy realism, consistent glowing landmarks."),

  seedItem("environments", "env-018", "Cyberpunk Street", "futuristic", "Cyberpunk City",
    "Neon-drenched cyberpunk alley with holographic signs and rain for futuristic and tech content.",
    ["cyberpunk", "neon", "futuristic", "night"],
    {
      visualStyle: "Cyberpunk cinematic",
      atmosphere: { mood: "Electric and moody", timeOfDay: "Night", weather: "Steady light rain" },
      lighting: "Saturated neon signs reflecting on wet pavement",
      composition: "Narrow alley with stacked signage, steam vents, holographic ads",
      cameraGuidance: "Low tracking shot with anamorphic lens flares; slow tilt up the signage",
      extra: {}
    },
    "A neon-drenched cyberpunk alley at night in light rain; saturated holographic signs reflecting on wet pavement, steam vents, narrow stacked signage; futuristic cinematic realism."),

  seedItem("environments", "env-019", "Space Station Interior", "futuristic", "Space Station",
    "Space station interior with a panoramic window over Earth for sci-fi and technology content.",
    ["space", "scifi", "futuristic", "earth-view"],
    {
      visualStyle: "Clean sci-fi realism",
      atmosphere: { mood: "Awe-inspiring and clinical", timeOfDay: "Orbital light cycle", weather: "Space vacuum" },
      lighting: "Cool ambient panel light mixed with warm Earthlight from the window",
      composition: "Central corridor leading to the panoramic window, Earth filling the frame beyond",
      cameraGuidance: "Slow float dolly toward the window; subject silhouetted against Earth",
      extra: {}
    },
    "A space station interior with sleek panels and a panoramic window overlooking Earth; cool ambient light mixed with warm Earthlight, clean sci-fi realism, consistent corridor layout."),

  seedItem("environments", "env-020", "Seamless Product Studio", "product-backdrop", "Seamless Background",
    "Infinite seamless backdrop for clean product hero shots and e-commerce content.",
    ["product", "studio", "seamless", "ecommerce"],
    {
      visualStyle: "Clean commercial",
      atmosphere: { mood: "Clean and premium", timeOfDay: "Controlled indoor", weather: "Indoor" },
      lighting: "Large softbox with a subtle gradient falloff",
      composition: "Product centered with a soft contact shadow, generous negative space",
      cameraGuidance: "Controlled orbit around the product plus macro detail shots",
      extra: {}
    },
    "An infinite seamless studio backdrop with a soft gradient, product centered with a subtle contact shadow, large softbox lighting; clean commercial product photography realism.")
];

const SEED_STORIES = [
  seedItem("stories", "story-001", "Problem to Solution", "problem-solution", "Product",
    "A story that introduces a relatable problem and demonstrates how a product or service provides the solution.",
    ["marketing", "problem", "solution", "product"],
    {
      objective: "Convince viewers that the product solves a relatable everyday problem",
      hook: "Open with a relatable frustrating moment",
      narrative: "Escalate the problem briefly, then move through discovery and demonstration to a visible result",
      sceneSequence: [
        { title: "Hook", description: "Introduce the problem in a way that grabs attention." },
        { title: "Problem", description: "Show the frustrating situation and its impact." },
        { title: "Discovery", description: "Introduce the product or solution." },
        { title: "Demonstration", description: "Show how it works and its relevant benefits." },
        { title: "Result", description: "Present the visible change or outcome." },
        { title: "CTA", description: "Invite the viewer to take action." }
      ],
      emotionalDirection: "Concern → Relief → Confidence",
      ending: "Clear and relevant call to action",
      duration: "30–60 seconds",
      platforms: ["TikTok", "Instagram Reels", "YouTube Shorts"],
      extra: {}
    },
    "Story guidance: open with a relatable problem hook, show the frustrating situation, introduce the solution, demonstrate the product, present the result, and end with a clear call to action. Adapt the number of scenes to the requested duration.", "1.1"),

  seedItem("stories", "story-002", "Mystery Reveal", "mystery", "Reveal",
    "Build curiosity through visual clues before revealing the main subject or product.",
    ["mystery", "reveal", "hook", "entertainment"],
    {
      objective: "Hold attention through curiosity until the reveal",
      hook: "Create an unanswered question in the first seconds",
      narrative: "Reveal visual information gradually to sustain suspense",
      sceneSequence: [
        { title: "Hook", description: "Create an unanswered question." },
        { title: "Clues", description: "Reveal partial hints of the subject." },
        { title: "Suspense", description: "Build anticipation with pacing." },
        { title: "Reveal", description: "Show the subject clearly." },
        { title: "Explanation", description: "Show why it matters to the viewer." },
        { title: "Ending", description: "Leave a memorable final moment." }
      ],
      emotionalDirection: "Curiosity → Suspense → Surprise",
      ending: "Memorable reveal or reaction",
      duration: "15–45 seconds",
      platforms: ["TikTok", "Instagram Reels"],
      extra: {}
    },
    "Story guidance: open with a curiosity-driven question, reveal partial clues, build suspense, deliver the reveal, explain its importance, and end on a memorable moment. Shorten scene count for shorter durations.", "1.1"),

  seedItem("stories", "story-003", "Emotional Journey", "emotional", "Journey",
    "A character-driven story that develops an emotional connection through a meaningful experience.",
    ["emotional", "storytelling", "character", "drama"],
    {
      objective: "Build an emotional connection through a meaningful character moment",
      hook: "Begin with a relatable emotional situation",
      narrative: "Develop the character through meaningful events and a turning point",
      sceneSequence: [
        { title: "Introduction", description: "Introduce the character and situation." },
        { title: "Need", description: "Establish the emotional stake." },
        { title: "Challenge", description: "Present the obstacle or conflict." },
        { title: "Change", description: "Show a meaningful decision or turn." },
        { title: "Resolution", description: "Deliver the emotional payoff." }
      ],
      emotionalDirection: "Connection → Tension → Growth → Resolution",
      ending: "Resonant emotional payoff",
      duration: "45–120 seconds",
      platforms: ["YouTube", "Instagram"],
      extra: {}
    },
    "Story guidance: introduce the character and situation, establish an emotional need, present a challenge, show a meaningful change, and resolve with an emotional payoff. Scale the number of scenes to the requested duration.", "1.1"),

  seedItem("stories", "story-004", "Product Journey", "product-story", "Product Journey",
    "Follow the product from its origin to the moment it reaches and improves the user's life.",
    ["product", "storytelling", "journey", "brand"],
    {
      objective: "Build appreciation for the product by showing its full journey",
      hook: "Open at the most surprising or beautiful point of the journey",
      narrative: "Move chronologically from origin through craft, delivery, and daily use",
      sceneSequence: [
        { title: "Hook", description: "Show the most striking moment of the journey." },
        { title: "Origin", description: "Show where and how it starts." },
        { title: "Craft", description: "Show the making or selection process." },
        { title: "Delivery", description: "Show the product reaching the user." },
        { title: "Impact", description: "Show the difference it makes in daily life." },
        { title: "Closing", description: "End with a resonant line about the journey." }
      ],
      emotionalDirection: "Curiosity → Appreciation → Connection",
      ending: "Reflective closing line",
      duration: "45–90 seconds",
      platforms: ["YouTube", "Instagram"],
      extra: {}
    },
    "Story guidance: open with the most striking moment, then move chronologically from origin, craft, and delivery to the product's impact in the user's life. Keep one clear stage per scene."),

  seedItem("stories", "story-005", "Brand Story", "product-story", "Brand Story",
    "Values-driven narrative that makes the brand the hero's guide rather than the product itself.",
    ["brand", "storytelling", "values", "advertising"],
    {
      objective: "Build trust and emotional affinity with the brand",
      hook: "Start with a human problem bigger than the product",
      narrative: "Present the belief, show it in action, then reveal the brand behind it",
      sceneSequence: [
        { title: "Belief", description: "State the human value or belief." },
        { title: "Struggle", description: "Show the problem that belief responds to." },
        { title: "Action", description: "Show people living that belief." },
        { title: "Reveal", description: "Connect the belief to the brand." },
        { title: "Invitation", description: "Invite the viewer to join." }
      ],
      emotionalDirection: "Identification → Inspiration → Trust",
      ending: "Invitation to belong",
      duration: "60–120 seconds",
      platforms: ["YouTube", "Instagram"],
      extra: {}
    },
    "Story guidance: lead with a human belief, show it in action, and only then reveal the brand as the guide. Close with an invitation, not a hard sell."),

  seedItem("stories", "story-006", "Pain Point to Relief", "problem-solution", "Pain Point → Relief",
    "Fast agitate-and-relief arc for short-form ads where speed matters more than depth.",
    ["problem", "solution", "fast", "ads"],
    {
      objective: "Make the viewer feel the pain, then immediate relief",
      hook: "Show the frustrating moment in the first two seconds",
      narrative: "Agitate briefly, introduce the fix, show instant relief",
      sceneSequence: [
        { title: "Agitate", description: "Show the frustrating moment sharply." },
        { title: "Escalate", description: "Show one quick consequence." },
        { title: "Fix", description: "Introduce the solution in use." },
        { title: "Relief", description: "Show the contrast moment." },
        { title: "CTA", description: "Direct call to action." }
      ],
      emotionalDirection: "Frustration → Hope → Relief",
      ending: "Direct call to action",
      duration: "15–30 seconds",
      platforms: ["TikTok", "Instagram Reels"],
      extra: {}
    },
    "Story guidance: agitate the pain fast, escalate once, show the fix in action, contrast with relief, and end with a direct call to action. Keep every scene under six seconds."),

  seedItem("stories", "story-007", "Honest Review", "review", "Honest Review",
    "Balanced review covering real pros and cons to build credibility and trust.",
    ["review", "honest", "credibility", "product"],
    {
      objective: "Help the viewer decide with a balanced, credible review",
      hook: "State the one-line verdict promise up front",
      narrative: "Test criteria, honest pros, honest cons, final verdict",
      sceneSequence: [
        { title: "Promise", description: "State what the review will answer." },
        { title: "First Use", description: "Show genuine first impressions." },
        { title: "Pros", description: "Show the strongest points with proof." },
        { title: "Cons", description: "Show honest weaknesses." },
        { title: "Verdict", description: "Give the final recommendation." }
      ],
      emotionalDirection: "Curiosity → Skepticism → Confidence",
      ending: "Clear verdict and who it suits",
      duration: "60–180 seconds",
      platforms: ["YouTube", "TikTok"],
      extra: {}
    },
    "Story guidance: promise the verdict, show first use, give honest pros and cons with proof, then a clear verdict including who it suits. Never hide weaknesses."),

  seedItem("stories", "story-008", "First Impression", "review", "First Impression",
    "Authentic raw reaction to experiencing something for the very first time.",
    ["review", "reaction", "authentic", "ugc"],
    {
      objective: "Capture authentic unfiltered reactions",
      hook: "Start mid-reaction for instant energy",
      narrative: "Open the experience, react live, summarize the feeling",
      sceneSequence: [
        { title: "Cold Open", description: "Start mid-reaction without context." },
        { title: "Setup", description: "Quickly show what is being tried." },
        { title: "Live Reaction", description: "Capture genuine responses." },
        { title: "Surprise", description: "Highlight the standout moment." },
        { title: "Wrap-up", description: "Summarize the feeling in one line." }
      ],
      emotionalDirection: "Excitement → Surprise → Satisfaction",
      ending: "One-line verdict",
      duration: "30–60 seconds",
      platforms: ["TikTok", "Instagram Reels", "YouTube Shorts"],
      extra: {}
    },
    "Story guidance: open mid-reaction, show what is being tried, capture genuine live responses, highlight the surprise, and close with a one-line verdict."),

  seedItem("stories", "story-009", "Comparison Review", "review", "Comparison",
    "Head-to-head comparison that ends with a clear recommendation for a specific need.",
    ["review", "comparison", "recommendation", "product"],
    {
      objective: "Help the viewer choose between two options",
      hook: "Pose the choice the viewer is facing",
      narrative: "Same criteria applied to both options, then a needs-based verdict",
      sceneSequence: [
        { title: "The Choice", description: "Present both options." },
        { title: "Criterion 1", description: "Test the first key factor." },
        { title: "Criterion 2", description: "Test the second key factor." },
        { title: "Criterion 3", description: "Test the third key factor." },
        { title: "Verdict", description: "Recommend per use case, not absolutely." }
      ],
      emotionalDirection: "Uncertainty → Clarity → Confidence",
      ending: "Recommendation by use case",
      duration: "60–120 seconds",
      platforms: ["YouTube", "TikTok"],
      extra: {}
    },
    "Story guidance: present the choice, apply the same criteria to both options scene by scene, and end with a recommendation per use case rather than one absolute winner."),

  seedItem("stories", "story-010", "Unboxing Experience", "unboxing", "Unboxing Experience",
    "Satisfying unboxing focused on packaging, details, and build-up to first use.",
    ["unboxing", "product", "packaging", "satisfying"],
    {
      objective: "Deliver the tactile joy of opening a new product",
      hook: "Show the sealed box and promise what's inside",
      narrative: "Layer-by-layer reveal with sensory detail, ending in first use",
      sceneSequence: [
        { title: "Sealed", description: "Show the box and promise the contents." },
        { title: "First Layer", description: "Open the outer packaging slowly." },
        { title: "Details", description: "Reveal accessories and finishing touches." },
        { title: "Hero Reveal", description: "Show the product itself." },
        { title: "First Use", description: "Turn it on or use it briefly." }
      ],
      emotionalDirection: "Anticipation → Delight → Satisfaction",
      ending: "First-use moment",
      duration: "45–90 seconds",
      platforms: ["YouTube", "Instagram Reels"],
      extra: {}
    },
    "Story guidance: build anticipation layer by layer — sealed box, first layer, details, hero reveal, then first use. Emphasize texture, sound, and packaging quality."),

  seedItem("stories", "story-011", "Mystery Box", "unboxing", "Mystery Box",
    "Unknown items revealed one by one with escalating reactions.",
    ["mystery", "unboxing", "suspense", "reaction"],
    {
      objective: "Sustain suspense across a series of reveals",
      hook: "Show the box and admit you don't know what's inside",
      narrative: "Reveal items one by one, from ordinary to most surprising",
      sceneSequence: [
        { title: "The Box", description: "Introduce the mystery box." },
        { title: "First Reveal", description: "Open something ordinary." },
        { title: "Building", description: "Reveal items with growing reactions." },
        { title: "Best Reveal", description: "Save the most surprising for last." },
        { title: "Reaction Recap", description: "React to the whole haul." }
      ],
      emotionalDirection: "Curiosity → Surprise → Amusement",
      ending: "Reaction recap",
      duration: "45–120 seconds",
      platforms: ["TikTok", "YouTube"],
      extra: {}
    },
    "Story guidance: admit the mystery, reveal items from ordinary to most surprising, escalate reactions, and recap at the end. Order the reveals by impact."),

  seedItem("stories", "story-012", "Transformation Journey", "emotional", "Transformation Journey",
    "Before-struggle-after arc showing a real, visible change over time.",
    ["transformation", "before-after", "motivational", "storytelling"],
    {
      objective: "Inspire the viewer with visible proof of change",
      hook: "Open with the striking 'after' state, then rewind",
      narrative: "Show the before, the honest struggle, the turning point, and the after",
      sceneSequence: [
        { title: "After First", description: "Open with the striking result." },
        { title: "Rewind", description: "Show the honest starting point." },
        { title: "Struggle", description: "Show the difficult middle." },
        { title: "Turning Point", description: "Show what changed." },
        { title: "Result", description: "Return to the after state with meaning." }
      ],
      emotionalDirection: "Inspiration → Empathy → Determination",
      ending: "Empowering message",
      duration: "45–90 seconds",
      platforms: ["TikTok", "Instagram Reels", "YouTube"],
      extra: {}
    },
    "Story guidance: open with the striking after-state, rewind to the honest before, show the struggle and turning point, then return to the result with meaning."),

  seedItem("stories", "story-013", "Heartwarming Story", "emotional", "Heartwarming Story",
    "Small act of kindness that builds to a moving payoff.",
    ["emotional", "kindness", "wholesome", "storytelling"],
    {
      objective: "Move the viewer through a small, genuine human moment",
      hook: "Open on a quiet, everyday moment that hides something",
      narrative: "Set up the need, show the quiet act, reveal the ripple effect",
      sceneSequence: [
        { title: "Everyday", description: "Show the ordinary setting." },
        { title: "The Need", description: "Reveal what someone is quietly missing." },
        { title: "The Act", description: "Show the kindness, small and unprompted." },
        { title: "The Ripple", description: "Show the effect spreading." },
        { title: "Payoff", description: "Land the emotional moment." }
      ],
      emotionalDirection: "Calm → Sympathy → Warmth",
      ending: "Quiet, resonant final image",
      duration: "45–120 seconds",
      platforms: ["YouTube", "Instagram"],
      extra: {}
    },
    "Story guidance: keep the kindness small and unprompted, reveal the need quietly, and let the ripple effect carry the emotion. Avoid over-explaining the final moment."),

  seedItem("stories", "story-014", "Hidden Secret", "mystery", "Hidden Secret",
    "A secret about a place, object, or person is uncovered clue by clue.",
    ["mystery", "secret", "reveal", "storytelling"],
    {
      objective: "Hold attention with an unfolding discovery",
      hook: "Claim that something ordinary hides a secret",
      narrative: "Present the subject, find clues, get closer, reveal the truth",
      sceneSequence: [
        { title: "The Ordinary", description: "Show the subject as normal." },
        { title: "First Clue", description: "Notice the first odd detail." },
        { title: "Investigation", description: "Follow the clues deeper." },
        { title: "Almost There", description: "Get close to the answer." },
        { title: "The Truth", description: "Reveal the secret fully." }
      ],
      emotionalDirection: "Intrigue → Tension → Revelation",
      ending: "Full reveal and its meaning",
      duration: "45–90 seconds",
      platforms: ["TikTok", "YouTube Shorts"],
      extra: {}
    },
    "Story guidance: present something ordinary, notice the first odd clue, investigate deeper, and reveal the truth only at the end. Never reveal early."),

  seedItem("stories", "story-015", "Unexpected Ending", "mystery", "Unexpected Ending",
    "A setup that looks predictable but lands a twist the viewer didn't see coming.",
    ["mystery", "twist", "surprise", "entertainment"],
    {
      objective: "Deliver a twist that recontextualizes everything before it",
      hook: "Open with a setup the viewer thinks they understand",
      narrative: "Build the expected story, plant one subtle clue, twist the ending",
      sceneSequence: [
        { title: "Setup", description: "Establish the expected story." },
        { title: "Expectation", description: "Strengthen the predicted direction." },
        { title: "Subtle Clue", description: "Plant one small odd detail." },
        { title: "The Turn", description: "Shift direction suddenly." },
        { title: "Twist Ending", description: "Reveal the true meaning." }
      ],
      emotionalDirection: "Confidence → Confusion → Shock",
      ending: "Twist reveal",
      duration: "30–60 seconds",
      platforms: ["TikTok", "YouTube Shorts"],
      extra: {}
    },
    "Story guidance: build the predictable story the viewer expects, plant one subtle clue, then twist hard at the end so the whole video recontextualizes."),

  seedItem("stories", "story-016", "Explainer", "education", "Explainer",
    "One concept broken down into simple, visual parts anyone can understand.",
    ["education", "explainer", "simple", "concepts"],
    {
      objective: "Make one concept genuinely understood",
      hook: "Ask the question the viewer has wondered about",
      narrative: "Define simply, visualize each part, connect to something familiar",
      sceneSequence: [
        { title: "The Question", description: "Pose the core question." },
        { title: "Simple Answer", description: "Give the one-sentence answer." },
        { title: "Part by Part", description: "Break it into visual parts." },
        { title: "Familiar Analogy", description: "Connect to something known." },
        { title: "Wrap-up", description: "Restate the answer in one line." }
      ],
      emotionalDirection: "Curiosity → Understanding → Satisfaction",
      ending: "One-line restatement",
      duration: "45–90 seconds",
      platforms: ["YouTube", "TikTok"],
      extra: {}
    },
    "Story guidance: pose one question, answer it in a single sentence, break it into visual parts, anchor with a familiar analogy, and restate the answer at the end."),

  seedItem("stories", "story-017", "Step-by-Step Tutorial", "education", "Tutorial",
    "Numbered how-to where each step is shown, not just told.",
    ["tutorial", "how-to", "practical", "education"],
    {
      objective: "Get the viewer to successfully do the thing",
      hook: "Show the finished result first as motivation",
      narrative: "Result first, then numbered steps with common mistakes to avoid",
      sceneSequence: [
        { title: "Result First", description: "Show the finished outcome." },
        { title: "What You Need", description: "List tools or ingredients." },
        { title: "Steps", description: "Demonstrate each step clearly." },
        { title: "Common Mistakes", description: "Show what to avoid." },
        { title: "Final Result", description: "Return to the finished result." }
      ],
      emotionalDirection: "Motivation → Focus → Achievement",
      ending: "Finished result recap",
      duration: "60–180 seconds",
      platforms: ["YouTube", "TikTok"],
      extra: {}
    },
    "Story guidance: show the result first, list what is needed, demonstrate each step visually, flag common mistakes, and close on the finished result."),

  seedItem("stories", "story-018", "Myth Busting", "education", "Myth Busting",
    "Popular myth presented, tested, and busted with clear evidence.",
    ["education", "myth", "facts", "correction"],
    {
      objective: "Correct a widespread misconception convincingly",
      hook: "State the myth like the viewer believes it",
      narrative: "Present the myth, show why it spread, test it, reveal the truth",
      sceneSequence: [
        { title: "The Myth", description: "State the popular belief." },
        { title: "Why It Spread", description: "Show where it came from." },
        { title: "The Test", description: "Check the evidence." },
        { title: "The Bust", description: "Show the truth." },
        { title: "Takeaway", description: "Give the corrected understanding." }
      ],
      emotionalDirection: "Agreement → Doubt → Clarity",
      ending: "Corrected takeaway",
      duration: "45–90 seconds",
      platforms: ["TikTok", "YouTube"],
      extra: {}
    },
    "Story guidance: state the myth as the viewer believes it, show why it spread, test the evidence, bust it, and end with the corrected takeaway."),

  seedItem("stories", "story-019", "Did You Know", "education", "Did You Know",
    "Fast-paced fun facts, one surprising fact per scene, with a strongest-fact finale.",
    ["facts", "education", "fun", "fast-paced"],
    {
      objective: "Deliver surprising facts the viewer wants to share",
      hook: "Lead with the single most surprising fact",
      narrative: "One fact per scene, escalating toward the best fact",
      sceneSequence: [
        { title: "Best Fact First", description: "Open with the most surprising fact." },
        { title: "Fact Two", description: "Deliver the second fact quickly." },
        { title: "Fact Three", description: "Deliver the third fact quickly." },
        { title: "Context", description: "Add one surprising connection." },
        { title: "Final Fact", description: "End on the fact people will share." }
      ],
      emotionalDirection: "Surprise → Engagement → Awe",
      ending: "Most shareable fact",
      duration: "30–60 seconds",
      platforms: ["TikTok", "YouTube Shorts", "Instagram Reels"],
      extra: {}
    },
    "Story guidance: open with the most surprising fact, deliver one fact per scene at a fast pace, add one surprising connection, and end on the most shareable fact. Keep narration tight."),

  seedItem("stories", "story-020", "Mini Documentary", "documentary", "Mini Documentary",
    "Short documentary treatment of a person, place, craft, or phenomenon.",
    ["documentary", "storytelling", "deep-dive", "real"],
    {
      objective: "Make the viewer genuinely understand a subject",
      hook: "Open with the most striking image or statement from the story",
      narrative: "Context, then the key tension or turning point, then where things stand now",
      sceneSequence: [
        { title: "Cold Open", description: "Show the most striking moment." },
        { title: "Context", description: "Explain the background briefly." },
        { title: "The Tension", description: "Present the central conflict or question." },
        { title: "Turning Point", description: "Show what changed." },
        { title: "Today", description: "Show the current state." }
      ],
      emotionalDirection: "Interest → Investment → Reflection",
      ending: "Reflective final statement",
      duration: "90–300 seconds",
      platforms: ["YouTube"],
      extra: {}
    },
    "Story guidance: cold open on the most striking moment, give brief context, develop the central tension and turning point, and end reflectively on today. Keep narration factual."),

  seedItem("stories", "story-021", "Behind the Scenes", "documentary", "Behind the Scenes",
    "The real process and people behind a finished creation.",
    ["bts", "process", "authentic", "documentary"],
    {
      objective: "Show the honest work behind the polished result",
      hook: "Contrast the finished result with the messy beginning",
      narrative: "Contrast, then the process with its struggles, then the result reappearing",
      sceneSequence: [
        { title: "The Contrast", description: "Show the result vs. the start." },
        { title: "The Process", description: "Show the real work happening." },
        { title: "The Struggle", description: "Show what went wrong." },
        { title: "The Fix", description: "Show how it was solved." },
        { title: "The Result", description: "Return to the finished creation." }
      ],
      emotionalDirection: "Curiosity → Empathy → Appreciation",
      ending: "Result reveal",
      duration: "60–120 seconds",
      platforms: ["Instagram", "YouTube"],
      extra: {}
    },
    "Story guidance: contrast result with messy start, show the honest process including failures, and return to the finished result. Authenticity over polish."),

  seedItem("stories", "story-022", "Comedy Skit", "entertainment", "Comedy",
    "Relatable comedic situation that escalates to a punchline.",
    ["comedy", "skit", "relatable", "funny"],
    {
      objective: "Make the viewer laugh through recognition",
      hook: "Open in the middle of the relatable situation",
      narrative: "Establish the situation, escalate the absurdity, land the punchline",
      sceneSequence: [
        { title: "Situation", description: "Drop into the relatable setup." },
        { title: "Escalation 1", description: "Push the situation further." },
        { title: "Escalation 2", description: "Push it past reasonable." },
        { title: "Punchline", description: "Land the unexpected payoff." },
        { title: "Button", description: "One short beat after the laugh." }
      ],
      emotionalDirection: "Recognition → Amusement → Laughter",
      ending: "Punchline and button",
      duration: "15–45 seconds",
      platforms: ["TikTok", "Instagram Reels"],
      extra: {}
    },
    "Story guidance: open mid-situation, escalate the absurdity in two steps, land one strong punchline, and add a short button beat. Keep it under 45 seconds."),

  seedItem("stories", "story-023", "Parody", "entertainment", "Parody",
    "A familiar format or ad style turned on its head for laughs.",
    ["parody", "comedy", "satire", "entertainment"],
    {
      objective: "Make the viewer laugh by exaggerating a familiar format",
      hook: "Open exactly like the format being parodied",
      narrative: "Match the format precisely, then let the exaggeration break through",
      sceneSequence: [
        { title: "The Familiar", description: "Open in the known format." },
        { title: "Slight Oddness", description: "Introduce one wrong detail." },
        { title: "Breaking Point", description: "Let the exaggeration take over." },
        { title: "Full Parody", description: "Commit completely to the joke." },
        { title: "Punchline", description: "End on the sharpest beat." }
      ],
      emotionalDirection: "Recognition → Confusion → Laughter",
      ending: "Sharpest punchline",
      duration: "30–60 seconds",
      platforms: ["TikTok", "YouTube Shorts"],
      extra: {}
    },
    "Story guidance: copy the familiar format precisely at first, then let exaggeration gradually take over, commit fully, and end on the sharpest punchline."),

  seedItem("stories", "story-024", "Unexpected Twist", "entertainment", "Unexpected Twist",
    "Comedic setup that reverses expectations at the last moment.",
    ["comedy", "twist", "surprise", "short"],
    {
      objective: "Subvert the viewer's expectation for a laugh",
      hook: "Set up a scene with an obvious expected outcome",
      narrative: "Build the obvious expectation, delay the payoff, reverse it",
      sceneSequence: [
        { title: "The Setup", description: "Establish the obvious expectation." },
        { title: "Reinforcement", description: "Make the outcome seem certain." },
        { title: "The Delay", description: "Add a beat of anticipation." },
        { title: "The Reversal", description: "Flip the outcome unexpectedly." },
        { title: "Reaction", description: "Hold on the reaction." }
      ],
      emotionalDirection: "Confidence → Anticipation → Shock → Laughter",
      ending: "Reaction hold",
      duration: "15–30 seconds",
      platforms: ["TikTok", "Instagram Reels"],
      extra: {}
    },
    "Story guidance: make the expected outcome feel certain, delay one beat, reverse it completely, and hold the camera on the reaction."),

  seedItem("stories", "story-025", "Challenge", "entertainment", "Challenge",
    "Attempt a specific challenge and react honestly to the result.",
    ["challenge", "reaction", "fun", "attempt"],
    {
      objective: "Entertain through honest attempt and reaction",
      hook: "State the challenge and what happens if you fail",
      narrative: "Rules, attempt with setbacks, final result and reaction",
      sceneSequence: [
        { title: "The Challenge", description: "State the rules and stakes." },
        { title: "Attempt 1", description: "First try with a setback." },
        { title: "Adjust", description: "Change the approach." },
        { title: "Final Attempt", description: "The deciding try." },
        { title: "Reaction", description: "React honestly to the result." }
      ],
      emotionalDirection: "Excitement → Tension → Relief or Defeat",
      ending: "Honest reaction",
      duration: "60–120 seconds",
      platforms: ["YouTube", "TikTok"],
      extra: {}
    },
    "Story guidance: state clear rules and stakes, show attempts with real setbacks, adjust, and end with an honest reaction whatever the result."),

  seedItem("stories", "story-026", "Soft Sell", "advertising", "Soft Sell",
    "Story-first promotion where the product appears naturally inside a relatable narrative.",
    ["advertising", "soft-sell", "storytelling", "subtle"],
    {
      objective: "Create positive association without hard selling",
      hook: "Open with a relatable story, not the product",
      narrative: "Story and character first; product enters as a natural detail",
      sceneSequence: [
        { title: "Story Open", description: "Start with a relatable moment." },
        { title: "Character", description: "Build someone the viewer likes." },
        { title: "Natural Use", description: "Product appears in daily life." },
        { title: "Benefit Felt", description: "Show the quiet benefit." },
        { title: "Gentle CTA", description: "Soft, low-pressure closing line." }
      ],
      emotionalDirection: "Interest → Connection → Warmth",
      ending: "Gentle, low-pressure CTA",
      duration: "45–90 seconds",
      platforms: ["Instagram", "TikTok"],
      extra: {}
    },
    "Story guidance: story and character come first; introduce the product as a natural detail of daily life, show the quiet benefit, and close with a gentle call to action."),

  seedItem("stories", "story-027", "Direct Sell", "advertising", "Direct Sell",
    "Clear offer structure: problem, solution, proof, offer, urgency.",
    ["advertising", "direct-sell", "offer", "conversion"],
    {
      objective: "Drive immediate action on a clear offer",
      hook: "Lead with the strongest benefit or the boldest claim",
      narrative: "Benefit, solution, proof, offer, urgency — in that order",
      sceneSequence: [
        { title: "Strong Hook", description: "Lead with the key benefit." },
        { title: "Solution", description: "Present the product as the answer." },
        { title: "Proof", description: "Show evidence or testimony." },
        { title: "Offer", description: "State the deal clearly." },
        { title: "Urgency + CTA", description: "Give the reason to act now." }
      ],
      emotionalDirection: "Attention → Interest → Desire → Action",
      ending: "Urgent call to action",
      duration: "15–45 seconds",
      platforms: ["TikTok", "Instagram Reels"],
      extra: {}
    },
    "Story guidance: lead with the strongest benefit, present the solution, prove it, state the offer clearly, and close with urgency and one direct call to action."),

  seedItem("stories", "story-028", "Testimonial Ad", "advertising", "Testimonial",
    "Real-user story: their problem, their experience, and the outcome they got.",
    ["testimonial", "advertising", "social-proof", "ugc"],
    {
      objective: "Let a real user's story do the selling",
      hook: "Open with the user's honest one-line summary",
      narrative: "Their before, their hesitation, their experience, their result",
      sceneSequence: [
        { title: "One-Liner", description: "The user's honest summary." },
        { title: "Before", description: "The user's original problem." },
        { title: "Hesitation", description: "The doubt they had first." },
        { title: "Experience", description: "How it actually went." },
        { title: "Result", description: "The outcome in their words." }
      ],
      emotionalDirection: "Relatability → Trust → Conviction",
      ending: "Result in their own words",
      duration: "30–90 seconds",
      platforms: ["TikTok", "Instagram Reels", "YouTube"],
      extra: {}
    },
    "Story guidance: open with the user's honest one-liner, show their before and initial doubt, then their real experience and result — always in their own words."),

  seedItem("stories", "story-029", "Top 5 List", "education", "Listicle",
    "Countdown list that saves the most surprising entry for number one.",
    ["listicle", "countdown", "facts", "engaging"],
    {
      objective: "Keep viewers to the end with a countdown structure",
      hook: "Announce the list and tease the number one entry",
      narrative: "Count down from five to one, escalating interest at each step",
      sceneSequence: [
        { title: "The Tease", description: "Announce the list and tease #1." },
        { title: "Number 5", description: "Deliver entry five quickly." },
        { title: "Numbers 4–2", description: "Deliver the middle entries faster." },
        { title: "Number 1", description: "Deliver the best entry with weight." },
        { title: "Wrap-up", description: "Ask which one surprised them." }
      ],
      emotionalDirection: "Curiosity → Engagement → Satisfaction",
      ending: "Engagement question",
      duration: "60–120 seconds",
      platforms: ["YouTube", "TikTok"],
      extra: {}
    },
    "Story guidance: tease number one at the start, count down with quick middle entries, give the top entry extra weight, and end by asking which entry surprised the viewer."),

  seedItem("stories", "story-030", "Day in the Life", "emotional", "Vlog",
    "A day in someone's life told through meaningful moments, not a timeline dump.",
    ["vlog", "lifestyle", "daily", "authentic"],
    {
      objective: "Make an ordinary day feel meaningful and personal",
      hook: "Open at the most characteristic moment of the day",
      narrative: "Morning to night, but only through moments that reveal the person",
      sceneSequence: [
        { title: "Characteristic Open", description: "Start at the defining moment." },
        { title: "Morning", description: "One meaningful morning moment." },
        { title: "Middle of Day", description: "The most honest moment." },
        { title: "Evening", description: "A moment of reflection." },
        { title: "Closing Thought", description: "One line about the day." }
      ],
      emotionalDirection: "Interest → Connection → Warmth",
      ending: "One-line reflection",
      duration: "60–180 seconds",
      platforms: ["YouTube", "Instagram"],
      extra: {}
    },
    "Story guidance: open at the most characteristic moment, choose only moments that reveal the person from morning to night, and close with a single reflective line.")
];

const SEED_VISUALS = [
  seedItem("visual-templates", "visual-001", "Cinematic Product Commercial", "commercial", "Luxury",
    "Premium cinematic product presentation using controlled camera movements and dramatic lighting.",
    ["cinematic", "commercial", "product", "premium"],
    {
      composition: "Hero product framing with generous negative space",
      camera: "Slow dolly-in, macro close-ups, controlled orbit",
      lighting: "Dramatic studio lighting with soft rim highlights",
      colorPalette: "Deep neutrals with warm highlights",
      motion: "Smooth and deliberate",
      typography: "Minimal high-contrast type, if any",
      transition: "Slow cross-dissolves and match cuts",
      editingRhythm: "Unhurried, one hero moment per scene",
      aspectRatios: ["16:9", "1:1", "9:16"],
      extra: { recommendedUse: "Premium product advertisements" }
    },
    "Premium cinematic product presentation: hero framing, slow controlled camera moves, dramatic studio lighting, detailed macro close-ups, realistic material rendering, and deliberate transitions.", "1.1"),

  seedItem("visual-templates", "visual-002", "Natural UGC Style", "ugc", "Natural",
    "Authentic creator-style visual direction with natural framing and relatable everyday scenes.",
    ["ugc", "social-media", "natural", "creator"],
    {
      composition: "Medium selfie framing and casual product close-ups",
      camera: "Handheld with natural micro-shake",
      lighting: "Available light, realistic exposure",
      colorPalette: "Natural, true-to-life tones",
      motion: "Casual and authentic",
      typography: "None, or quick hand-typed captions",
      transition: "Hard cuts on gestures",
      editingRhythm: "Fast and conversational",
      aspectRatios: ["9:16"],
      extra: { recommendedUse: "Reviews, testimonials, affiliate videos" }
    },
    "Authentic creator-style visuals: natural handheld framing, realistic environments, conversational presentation, authentic gestures, and soft available light. Avoid over-polished commercial staging.", "1.1"),

  seedItem("visual-templates", "visual-003", "Minimalist Explainer", "explainer", "Motion Graphics",
    "Clean visual communication using simple layouts, clear typography, and focused visual hierarchy.",
    ["minimalist", "explainer", "education", "clean"],
    {
      composition: "Structured visual hierarchy, centered subjects",
      camera: "Static frames or subtle drift",
      lighting: "Even soft lighting",
      colorPalette: "Neutral base with one accent color",
      motion: "Simple, purposeful motion graphics",
      typography: "Clean sans-serif, generous spacing",
      transition: "Quick fades and slides",
      editingRhythm: "Steady and information-first",
      aspectRatios: ["16:9", "1:1"],
      extra: { recommendedUse: "Education and explainers" }
    },
    "Clean minimalist visual communication: simple layouts, clear hierarchy, restrained colors, readable typography, simple transitions, and uncluttered backgrounds.", "1.1")
];

const SEED_DATA = [
  ...SEED_CHARACTERS,
  ...SEED_ENVIRONMENTS,
  ...SEED_STORIES,
  ...SEED_VISUALS
];

/* =========================================================
   L2 CONSISTENCY FIELDS — formType / colorPalette / motionRange
   ---------------------------------------------------------
   Bentuk render, palet warna identitas, dan kosakata gerak
   adalah jangkar konsistensi level-2 untuk produksi animasi.
   Satu sumber data seed: window.WOKAI_SEED_DATA (array hidup).
   Seed pack (pack-02, seed-id) menempel ke array ini saat
   script pack dieksekusi, sebelum DOMContentLoaded.
   ========================================================= */

const FORM_TYPES = [
  { value: "live-action", label: "Live-action human" },
  { value: "2d-flat-vector", label: "2D flat vector" },
  { value: "2d-anime", label: "2D anime / painterly" },
  { value: "3d-stylized", label: "3D stylized render" },
  { value: "claymation", label: "Claymation" },
  { value: "cutout-puppet", label: "Cutout / jointed puppet" },
  { value: "paper-craft", label: "Paper craft" },
  { value: "watercolor", label: "Watercolor illustration" },
  { value: "pixel-art", label: "Pixel art" }
];

const FORM_TYPE_LABEL = value =>
  FORM_TYPES.find(f => f.value === value)?.label || value;

/* Kosakata gerak terkendali — saran pengisian motionRange.
   Sumber tunggal: assets/js/wokai-motion.js (muat sebelum
   library.js). Fallback mandiri bila modul tidak dimuat. */
const MOTION_VOCAB = (typeof window !== "undefined" && window.WOKAI_MOTION)
  ? window.WOKAI_MOTION.values("actor")
  : ["idle", "walk", "run", "jump", "wave", "point",
     "sit", "turn", "dance", "emote", "hop", "gesture"];

/* Pengayaan L2 untuk seed bawaan (char-001..020) dan Seed
   Pack 02 (char-021..030). Diterapkan sekali ke seed saat
   startup dan sebagai backfill untuk item yang sudah tersimpan
   di LocalStorage — hanya mengisi field yang masih kosong,
   tidak pernah menimpa suntingan pengguna. */
const L2_SEED_FIELDS = {
  "char-001": { formType: "live-action", colorPalette: "Navy, white, warm neutrals", motionRange: ["idle", "walk", "gesture", "point", "emote"] },
  "char-002": { formType: "live-action", colorPalette: "Cream, sage, soft gold", motionRange: ["idle", "walk", "wave", "emote", "sit"] },
  "char-003": { formType: "3d-stylized", colorPalette: "Graphite, electric blue, silver", motionRange: ["idle", "turn", "gesture", "point", "emote"] },
  "char-004": { formType: "live-action", colorPalette: "Charcoal, burgundy, pearl", motionRange: ["idle", "gesture", "emote", "turn"] },
  "char-005": { formType: "live-action", colorPalette: "Black, teal, gunmetal", motionRange: ["idle", "walk", "point", "gesture", "emote"] },
  "char-006": { formType: "live-action", colorPalette: "Batik earth tones, terracotta, cream", motionRange: ["idle", "gesture", "point", "emote", "walk"] },
  "char-007": { formType: "live-action", colorPalette: "Muted florals, warm gray, soft brown", motionRange: ["idle", "sit", "gesture", "emote"] },
  "char-008": { formType: "live-action", colorPalette: "Forest green, denim, dusk orange", motionRange: ["idle", "walk", "turn", "gesture"] },
  "char-009": { formType: "live-action", colorPalette: "Monochrome with one bold accent", motionRange: ["idle", "walk", "turn", "dance"] },
  "char-010": { formType: "live-action", colorPalette: "Deep batik browns, ivory, antique gold", motionRange: ["idle", "gesture", "turn", "emote"] },
  "char-011": { formType: "3d-stylized", colorPalette: "Lime, violet, white", motionRange: ["idle", "hop", "wave", "jump", "dance", "emote"] },
  "char-012": { formType: "3d-stylized", colorPalette: "Aqua, coral, sunbeam yellow", motionRange: ["idle", "run", "jump", "wave", "dance", "emote"] },
  "char-013": { formType: "3d-stylized", colorPalette: "Honey brown, moss, denim blue", motionRange: ["idle", "walk", "wave", "jump", "emote"] },
  "char-014": { formType: "live-action", colorPalette: "Tabby ginger, charcoal, warm gray", motionRange: ["idle", "walk", "run", "sit", "turn"] },
  "char-015": { formType: "2d-flat-vector", colorPalette: "Midnight blue, moon silver, ember orange", motionRange: ["idle", "gesture", "point", "turn", "emote"] },
  "char-016": { formType: "3d-stylized", colorPalette: "Steel, royal blue, brass", motionRange: ["idle", "walk", "point", "turn", "gesture"] },
  "char-017": { formType: "3d-stylized", colorPalette: "Pearl white, cyan glow, graphite", motionRange: ["idle", "walk", "turn", "point", "gesture"] },
  "char-018": { formType: "3d-stylized", colorPalette: "Brushed steel, berry red, cream", motionRange: ["idle", "hop", "emote", "gesture"] },
  "char-019": { formType: "2d-flat-vector", colorPalette: "Sky blue, sunshine yellow, coral", motionRange: ["idle", "walk", "run", "jump", "wave", "dance", "emote"] },
  "char-020": { formType: "2d-anime", colorPalette: "Sakura pink, twilight indigo, cream", motionRange: ["idle", "walk", "run", "turn", "emote"] },
  "char-021": { formType: "2d-flat-vector", colorPalette: "Pure black line on white", motionRange: ["idle", "walk", "run", "jump", "wave", "point", "dance", "emote"] },
  "char-022": { formType: "3d-stylized", colorPalette: "Matte gray, mustard scarf, mint", motionRange: ["idle", "walk", "run", "jump", "wave", "point"] },
  "char-023": { formType: "2d-anime", colorPalette: "Meadow green, butter yellow, sky blue", motionRange: ["idle", "walk", "run", "turn", "emote"] },
  "char-024": { formType: "watercolor", colorPalette: "Ochre, jungle green, dusty rose", motionRange: ["idle", "walk", "sit", "wave", "point"] },
  "char-025": { formType: "3d-stylized", colorPalette: "Slate blue, glossy black, soft gray", motionRange: ["idle", "hop", "turn", "emote", "gesture"] },
  "char-026": { formType: "3d-stylized", colorPalette: "Mint knit, white sole, neon tag", motionRange: ["idle", "hop", "turn", "emote", "jump"] },
  "char-027": { formType: "claymation", colorPalette: "Cream ceramic, caramel brown, sage", motionRange: ["idle", "emote", "gesture", "hop"] },
  "char-028": { formType: "3d-stylized", colorPalette: "Terracotta, glossy leaf green, cream", motionRange: ["idle", "emote", "gesture", "hop"] },
  "char-029": { formType: "claymation", colorPalette: "Copper red, denim, forest green", motionRange: ["idle", "walk", "run", "jump", "wave", "point"] },
  "char-030": { formType: "cutout-puppet", colorPalette: "Ochre, deep red, warm white", motionRange: ["idle", "gesture", "turn", "sway"] }
};

/* Terapkan pengayaan L2 ke semua seed (termasuk pack yang
   sudah menempel ke window.WOKAI_SEED_DATA saat parse time).
   Hanya mengisi field yang kosong — id tanpa peta dilewati. */
function enrichSeedsWithL2() {
  SEED_DATA.forEach(seed => {
    const l2 = L2_SEED_FIELDS[seed.id];
    if (!l2 || seed.type !== "characters") return;

    if (!seed.data) seed.data = {};
    if (!seed.data.formType) seed.data.formType = l2.formType;
    if (!seed.data.colorPalette) seed.data.colorPalette = l2.colorPalette;
    if (!Array.isArray(seed.data.motionRange) || !seed.data.motionRange.length) {
      seed.data.motionRange = [...l2.motionRange];
    }
  });
}

/* Backfill L2 untuk item yang sudah tersimpan (instalasi lama).
   Mengembalikan jumlah item yang berubah agar pemanggil bisa
   menandai needsSave. Tidak menimpa nilai yang sudah ada. */
function backfillL2Fields(items) {
  let changed = 0;

  items.forEach(item => {
    if (!item || item.type !== "characters") return;
    const l2 = L2_SEED_FIELDS[item.id];
    if (!l2 || !item.data) return;

    let touched = false;
    if (!item.data.formType) { item.data.formType = l2.formType; touched = true; }
    if (!item.data.colorPalette) { item.data.colorPalette = l2.colorPalette; touched = true; }
    if (!Array.isArray(item.data.motionRange) || !item.data.motionRange.length) {
      item.data.motionRange = [...l2.motionRange];
      touched = true;
    }
    if (touched) changed += 1;
  });

  return changed;
}

/* SATU SUMBER SEED untuk seluruh aplikasi. Seed pack memakai
   array ini (jangan lagi mendefinisikan SEED_DATA sendiri). */
/* Durasi story dalam detik — dari string "min–max seconds" (untuk tooling). */
const DURATION_SECS = {
  "15–30 seconds": [15, 30], "15–45 seconds": [15, 45], "30–60 seconds": [30, 60],
  "30–90 seconds": [30, 90], "45–90 seconds": [45, 90], "45–120 seconds": [45, 120],
  "60–120 seconds": [60, 120], "60–180 seconds": [60, 180], "90–300 seconds": [90, 300]
};
function enrichStoryDuration() {
  SEED_DATA.forEach(seed => {
    if (seed.type !== "stories") return;
    const secs = DURATION_SECS[seed.data && seed.data.duration];
    if (secs) {
      if (!seed.data.extra) seed.data.extra = {};
      if (!seed.data.extra.durationSeconds) seed.data.extra.durationSeconds = secs;
    }
  });
}

window.WOKAI_SEED_DATA = SEED_DATA;

/* Pack registry: seed inti terdaftar sebagai pack pertama (tier free).
   Seed pack lain mendaftarkan diri lewat WOKAIPacks.register() di file
   pack-nya masing-masing. Lihat assets/PACK-SPEC.md. */
if (window.WOKAIPacks) {
  WOKAIPacks.register({
    id: "core-seed",
    name: "Core Seed Library",
    kind: "library",
    tier: "free",
    version: "2.3.0",
    itemCount: SEED_DATA.length
  });
  WOKAIPacks.stampFor("core-seed", SEED_DATA);
}
window.WOKAI_SEED = {
  /* Salinan aman untuk dibaca modul lain. */
  all: () => JSON.parse(JSON.stringify(SEED_DATA)),
  byId: id => {
    const seed = SEED_DATA.find(s => s.id === id);
    return seed ? JSON.parse(JSON.stringify(seed)) : null;
  },
  formTypes: () => FORM_TYPES.map(f => ({ ...f })),
  motionVocab: () => [...MOTION_VOCAB],
  /* Terapkan pengayaan L2 secara manual (testing/tooling). */
  enrichL2: enrichSeedsWithL2,
  enrichDuration: enrichStoryDuration
};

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
      /* L2 consistency anchors */
      formType: "",
      colorPalette: "",
      motionRange: [],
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
    /* Tier & pack (registri pack) — default free; hanya "pro" yang istimewa.
       Field ini harus selamat melewati load dari storage. */
    tier: raw.tier === "pro" ? "pro" : "free",
    packId: typeof raw.packId === "string" && raw.packId ? raw.packId : null,
    /* Garis keturunan varian (Character Studio) — null untuk karakter biasa. */
    parent: typeof raw.parent === "string" && raw.parent ? raw.parent : null,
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
  const payload = {
    formatVersion: 2,
    items: libraryData,
    seededIds: [...seededIds]
  };
  if (window.WOKAIStore && WOKAIStore.save) {
    /* Data-URL gambar otomatis dipindah ke IndexedDB — localStorage
       hanya menyimpan pointer "idb:…" (hemat kuota ~5 MB). */
    WOKAIStore.save(STORAGE_KEY, payload);
  } else {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }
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

/* Returns { items, needsSave }. Never persists directly: libraryData is
   only assigned by the caller, so saving here would write an empty list. */
function loadStoredLibrary() {
  /* 1. Current v2 storage */
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      /* WOKAIStore menghidupkan pointer "idb:…" menjadi data-URL gambar. */
      const parsed = (window.WOKAIStore && WOKAIStore.parse)
        ? WOKAIStore.parse(stored)
        : JSON.parse(stored);
      const items = Array.isArray(parsed) ? parsed : parsed.items;

      if (Array.isArray(items)) {
        const normalized = items.map(normalizeItem).filter(Boolean);

        seededIds = new Set(
          Array.isArray(parsed.seededIds) ? parsed.seededIds : BASE_SEED_IDS
        );

        /* Self-heal: an empty collection with a recorded offer-list means the
           storage was corrupted — restore the built-in library. */
        if (!normalized.length && seededIds.size) {
          console.warn("WOKAI Library: stored collection was empty — restoring built-in collections.");
          seededIds = new Set(SEED_DATA.map(seed => seed.id));
          return { items: JSON.parse(JSON.stringify(SEED_DATA)), needsSave: true };
        }

        /* Adopt built-in preview images for items that never received a
           thumbnail of their own. */
        const seedThumbs = new Map(SEED_DATA.map(seed => [seed.id, seed.thumbnail]));
        let adopted = false;

        normalized.forEach(item => {
          const thumb = seedThumbs.get(item.id);
          if (!item.thumbnail && thumb) {
            item.thumbnail = thumb;
            adopted = true;
          }
        });

        const added = offerSeedItems(normalized);

        /* Backfill field L2 untuk seed yang sudah tersimpan
           sebelum upgrade — hanya field yang masih kosong. */
        const backfilled = backfillL2Fields(normalized);
        if (backfilled) {
          console.info(`WOKAI Library: L2 consistency fields backfilled on ${backfilled} item(s).`);
        }

        if (added) {
          console.info("WOKAI Library: new built-in collections added.");
        }

        return { items: normalized, needsSave: Boolean(added || adopted || backfilled) };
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
        const migratedItems = [...map.values()];
        backfillL2Fields(migratedItems);
        return { items: migratedItems, needsSave: true };
      }
    }
  } catch (error) {
    console.error("Legacy library migration failed:", error);
  }

  /* 3. Fresh install — full seed collection */
  seededIds = new Set(SEED_DATA.map(seed => seed.id));
  return { items: JSON.parse(JSON.stringify(SEED_DATA)), needsSave: true };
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
  const loaded = loadStoredLibrary();

  libraryData = loaded.items;
  loadSelection();
  selectedRefs = selectedRefs.filter(ref =>
    libraryData.some(item => item.id === ref.id)
  );
  saveSelection();

  /* Persist only after libraryData is assigned: fresh seeds, migrated
     data, newly offered collections, or adopted preview images. */
  if (loaded.needsSave) saveData();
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
  const tier = $("tierFilter") ? $("tierFilter").value : "all";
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
      item.prompt?.base || "",
      ...getTags(item)
    ].join(" ").toLowerCase();

    const searchMatch = searchText.includes(keyword);
    const subcategoryMatch =
      subcategory === "all" || item.subcategory === subcategory;
    const statusMatch = status === "all" || item.status === status;
    const sourceMatch = source === "all" || item.source === source;
    const tierMatch =
      tier === "all" ||
      (tier === "pro" ? item.tier === "pro" : item.tier !== "pro");

    return categoryMatch && pillMatch && searchMatch &&
      subcategoryMatch && statusMatch && sourceMatch && tierMatch;
  });

  if (sort === "name") {
    items.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "family") {
    /* Keluarga varian berkelompok: anak mengikuti induknya. */
    const byId = new Map(libraryData.map(item => [item.id, item]));
    const rootOf = item => {
      let cur = item, guard = 0;
      while (cur && cur.parent && byId.has(cur.parent) && guard++ < 10) {
        cur = byId.get(cur.parent);
      }
      return cur || item;
    };
    items.sort((a, b) => {
      const c = rootOf(a).name.localeCompare(rootOf(b).name);
      if (c) return c;
      const aChild = a.parent ? 1 : 0, bChild = b.parent ? 1 : 0;
      if (aChild !== bChild) return aChild - bChild; /* induk dulu */
      return a.name.localeCompare(b.name);
    });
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
    /* The symbol always renders underneath; the image covers it when loaded. */
    const preview = `<span class="preview-symbol">${TYPE_SYMBOLS[item.type] || "✦"}</span>` +
      (thumb
        ? `<img src="${escapeHTML(thumb)}" alt="${escapeHTML(item.name)}"
            loading="lazy" onerror="this.remove()">`
        : "");

    const tags = getTags(item).slice(0, 3).map(tag =>
      `<span class="tag">${escapeHTML(tag)}</span>`
    ).join("");

    const isSelected = selectedRefs.some(ref => ref.id === item.id);
    const statusBadge = item.status !== "active"
      ? `<span class="status-badge ${item.status}">${escapeHTML(STATUS_LABELS[item.status])}</span>`
      : "";

    /* Lineage varian: anak menunjuk induk, induk menghitung anak. */
    let variantBadge = "";
    if (item.parent) {
      const parent = libraryData.find(entry => entry.id === item.parent);
      variantBadge = parent
        ? `<span class="variant-chip" title="Varian dari ${escapeHTML(parent.name)}">◇ varian dari ${escapeHTML(parent.name)}</span>`
        : `<span class="variant-chip">◇ varian</span>`;
    } else {
      const childCount = libraryData.filter(entry => entry.parent === item.id).length;
      if (childCount) variantBadge = `<span class="variant-chip">◇ ${childCount} varian</span>`;
    }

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
        <h3 class="card-title">${escapeHTML(item.name)}${item.tier === "pro" ? ' <span class="tier-badge" title="Pack Pro">PRO</span>' : ""}</h3>
        ${variantBadge ? `<div style="margin-bottom:6px">${variantBadge}</div>` : ""}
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
      const slots = ["Front", "Side", "45°", "Rear", "Full Body", "Expressions", "Walk Cycle", "Pose Sheet"];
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
          ["Origin", d.origin],
          ["Form / Render", d.formType ? FORM_TYPE_LABEL(d.formType) : ""],
          ["Color Palette", d.colorPalette]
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
        <h3>Motion & Performance</h3>
        ${chipsHTML(d.motionRange)}
        ${d.motionRange?.length
          ? ""
          : `<p class="section-note">No motion range yet — add motion verbs via Edit so walk-cycle and pose-sheet prompts can be generated.</p>`}
        ${promptBlock("Walk-Cycle Prompt", buildWalkCyclePrompt(item), "walkCycle")}
        ${promptBlock("Pose-Sheet Prompt", buildPoseSheetPrompt(item), "poseSheet")}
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

/* Garis keturunan varian (dibuat di Character Studio):
   tautan dua arah induk ⇄ anak dalam modal detail. */
function lineageSection(item) {
  const children = libraryData.filter(entry => entry.parent === item.id);
  const parent = item.parent ? getItem(item.parent) : null;
  if (!children.length && !parent) return "";

  const link = entry => `
    <button class="lineage-link" data-action="detail" data-id="${escapeHTML(entry.id)}">
      ${escapeHTML(entry.name)}${entry.source === "derived" ? " ◇" : ""}
    </button>`;

  return `
    <div class="detail-section">
      <h3>Variant Family</h3>
      ${parent
        ? `<p class="section-note">Variant of ${link(parent)}</p>`
        : ""}
      ${children.length
        ? `<div class="lineage-list">
            <span class="section-note">${children.length} variant(s):</span>
            ${children.map(link).join("")}
          </div>`
        : ""}
    </div>
  `;
}

function showDetail(id) {
  const item = getItem(id);
  if (!item) return;

  copyStore = {};

  const thumb = itemThumb(item);
  const hero = `<span>${TYPE_SYMBOLS[item.type] || "✦"}</span>` +
    (thumb
      ? `<img src="${escapeHTML(thumb)}" alt="${escapeHTML(item.name)}" onerror="this.remove()">`
      : "");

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

    <div class="eyebrow">${escapeHTML(TYPE_LABELS[item.type])} · v${escapeHTML(item.version)}${item.tier === "pro" ? " · PRO" : ""}</div>
    <h2 class="detail-title">${escapeHTML(item.name)}</h2>
    <div class="card-meta">${meta}</div>

    <p class="detail-description">${escapeHTML(item.description)}</p>

    <div class="tag-list">
      ${getTags(item).map(tag => `<span class="tag">${escapeHTML(tag)}</span>`).join("")}
    </div>

    ${lineageSection(item)}
    ${typeProfileSection(item)}

    <div class="detail-section">
      <h3>Prompt</h3>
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

/* =========================================================
   L2 MOTION PROMPTS — walk cycle & pose sheet
   Dibangun dari jangkar identitas (fixedFeatures, formType,
   colorPalette) + kosakata gerak (motionRange).
   ========================================================= */

function buildWalkCyclePrompt(item) {
  const d = item.data || {};
  const fixed = (d.visualIdentity?.fixedFeatures || []).slice(0, 5);
  const form = d.formType ? FORM_TYPE_LABEL(d.formType) : "";
  const motion = (Array.isArray(d.motionRange) ? d.motionRange : [])
    .filter(Boolean).slice(0, 6);

  const lines = [];
  lines.push(
    `Full-body walk cycle of ${item.name}, clean side view, complete contact-pass-up-down cycle, ` +
    "loopable 8-12 frame animation on a neutral background."
  );
  if (form) lines.push(`Rendered as ${form}.`);
  if (d.colorPalette) lines.push(`Color palette: ${d.colorPalette}.`);
  fixed.forEach(feature => lines.push(`— ${feature}`));
  if (motion.length) {
    lines.push(`Stay within this character's motion range: ${motion.join(", ")}.`);
  }
  lines.push(
    `Keep proportions, silhouette, and outfit exactly the same as the official character sheet of ${item.name}.`
  );

  return lines.join("\n");
}

function buildPoseSheetPrompt(item) {
  const d = item.data || {};
  const fixed = (d.visualIdentity?.fixedFeatures || []).slice(0, 5);
  const form = d.formType ? FORM_TYPE_LABEL(d.formType) : "";
  const motion = (Array.isArray(d.motionRange) ? d.motionRange : [])
    .filter(Boolean).slice(0, 6);
  const poses = motion.length
    ? motion
    : ["idle", "wave", "point", "turn"];

  const lines = [];
  lines.push(
    `Pose sheet of ${item.name}: front, side, 45-degree, and rear turnaround plus ${poses.length} signature poses ` +
    `(${poses.join(", ")}), evenly arranged on one neutral sheet.`
  );
  if (form) lines.push(`Rendered as ${form}.`);
  if (d.colorPalette) lines.push(`Color palette: ${d.colorPalette}.`);
  fixed.forEach(feature => lines.push(`— ${feature}`));
  lines.push(
    "Identical face, proportions, and outfit in every pose — same character as the official reference sheet."
  );

  return lines.join("\n");
}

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
    if (d.formType) parts.push(`form: ${FORM_TYPE_LABEL(d.formType)}`);
    if (d.colorPalette) parts.push(`color palette: ${d.colorPalette}`);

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
  if (d.formType) lines.push(`Always rendered as ${FORM_TYPE_LABEL(d.formType)} — never switch art form.`);
  if (d.colorPalette) lines.push(`Keep the color palette (${d.colorPalette}) unchanged.`);
  if (Array.isArray(d.motionRange) && d.motionRange.length) {
    lines.push(`Keep motion within this character's range: ${d.motionRange.join(", ")}.`);
  }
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

    html += open("Form, Palette & Motion (L2)");
    html += fieldHTML("Form / Render Type",
      `<select id="f_formType">
        ${selectOptions([{ value: "", label: "— none —" }, ...FORM_TYPES], d.formType || "")}
      </select>`,
      "Art form of the character — a level-2 consistency anchor.");
    html += fieldHTML("Color Palette",
      `<input id="f_char_palette" value="${escapeHTML(d.colorPalette || "")}" placeholder="e.g. Sage, cream, warm brown">`);
    html += fieldHTML("Motion Range",
      `<input id="f_motion_range" list="motionActorOptions"
        value="${escapeHTML((d.motionRange || []).join(", "))}"
        placeholder="idle, walk, wave, point">`,
      `Controlled motion vocabulary, e.g. ${MOTION_VOCAB.slice(0, 6).join(", ")}. Drives walk-cycle & pose-sheet prompts.`);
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
    html += fieldHTML("Camera",
      `<input id="f_camera_v" list="motionCameraOptions" value="${escapeHTML(d.camera || "")}" placeholder="e.g. Slow dolly-in, macro close-ups">`,
      "Suggestions follow the WOKAI motion vocabulary (zoom, pan, tilt, orbit, handheld…).");
    html += fieldHTML("Lighting", `<input id="f_lighting_v" value="${escapeHTML(d.lighting || "")}" placeholder="e.g. Dramatic studio lighting">`);
    html += fieldHTML("Color Palette", `<input id="f_palette" value="${escapeHTML(d.colorPalette || "")}" placeholder="e.g. Deep neutrals with warm highlights">`);
    html += fieldHTML("Motion", `<input id="f_motion" value="${escapeHTML(d.motion || "")}" placeholder="e.g. Smooth and deliberate">`);
    html += fieldHTML("Typography", `<input id="f_typography" value="${escapeHTML(d.typography || "")}" placeholder="e.g. Clean sans-serif">`);
    html += fieldHTML("Transition",
      `<input id="f_transition" list="motionTransitionOptions" value="${escapeHTML(d.transition || "")}" placeholder="e.g. Slow cross-dissolves">`,
      "Suggestions follow the WOKAI motion vocabulary (hard cut, flash, zoom blur…).");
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
  setMotionDatalists();
  updateThumbPreview();
}

/* Datalist saran kosakata gerak (assets/js/wokai-motion.js)
   untuk field Motion Range (karakter), Camera & Transition
   (visual template). Field tetap teks bebas — saran hanya
   menjaga konsistensi kosakata antar proyek. */
function setMotionDatalists() {
  const specs = [
    /* [datalist id, family, pakaiValue] — motionRange menyimpan
       value kosakata; camera/transition menyimpan frasa bebas
       (saran = frasa prompt Inggris). */
    ["motionActorOptions", "actor", true],
    ["motionCameraOptions", "camera", false],
    ["motionTransitionOptions", "transition", false]
  ];

  specs.forEach(([id, family, useValue]) => {
    let list = $(id);
    if (!list) {
      list = document.createElement("datalist");
      list.id = id;
      $("collectionForm").appendChild(list);
    }

    const verbs = window.WOKAI_MOTION ? window.WOKAI_MOTION.verbs(family) : [];
    list.innerHTML = verbs.map(verb =>
      `<option value="${escapeHTML(useValue ? verb.value : verb.prompt)}">${escapeHTML(verb.label)}</option>`
    ).join("");
  });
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
    data.formType = $("f_formType").value || "";
    data.colorPalette = $("f_char_palette").value.trim();
    data.motionRange = splitList($("f_motion_range").value);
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
    parent: existing?.parent || null,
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
  /* Hidupkan kembali pointer "idb:…" menjadi data-URL agar file ekspor
     tetap portabel antar perangkat. */
  const items = (window.WOKAIStore && WOKAIStore.parse)
    ? WOKAIStore.parse(JSON.stringify(libraryData))
    : libraryData;

  downloadJSON({
    app: "WOKAI",
    formatVersion: 2,
    exportType: "creative-library",
    exportedAt: new Date().toISOString(),
    items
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
  if ($("tierFilter")) $("tierFilter").addEventListener("change", renderLibrary);
  $("sortFilter").addEventListener("change", renderLibrary);

  document.querySelectorAll(".pill").forEach(button => {
    button.addEventListener("click", () => setPill(button.dataset.pill));
  });

  $("resetFilterBtn").addEventListener("click", () => {
    $("searchInput").value = "";
    $("sourceFilter").value = "all";
    $("statusFilter").value = "all";
    if ($("tierFilter")) $("tierFilter").value = "all";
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
    if (action === "detail") showDetail(id);
    if (action === "copy") {
      const copyLabels = {
        base: "Prompt",
        consistency: "Consistency prompt",
        walkCycle: "Walk-cycle prompt",
        poseSheet: "Pose-sheet prompt"
      };
      const text = copyStore[button.dataset.copyKey] || "";
      if (text) copyText(text, copyLabels[button.dataset.copyKey] || "Prompt");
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
  /* WOKAIStore (IndexedDB) harus siap sebelum data dibaca: pointer
     "idb:…" hidup di localStorage, isi gambarnya di IndexedDB. */
  const start = () => {
    /* Perkaya seed (termasuk pack yang menempel saat parse time)
       sebelum seed ditawarkan/di-backfill ke penyimpanan. */
    enrichSeedsWithL2();
    enrichStoryDuration();
    loadData();
    bindEvents();
    updateSubcategoryOptions();
    updateStats();
    renderLibrary();

    console.log("WOKAI Creative Library v2.3 (Motion Vocabulary) initialized.");
  };
  if (window.WOKAIStore && window.WOKAIStore.ready &&
      typeof window.WOKAIStore.ready.then === "function") {
    window.WOKAIStore.ready.then(start, start);
  } else {
    start();
  }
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

  /* L2 motion prompt builders (walk cycle / pose sheet). */
  buildWalkCyclePrompt,

  buildPoseSheetPrompt,

  refresh: renderLibrary
};

document.addEventListener("DOMContentLoaded", initializeLibrary);
