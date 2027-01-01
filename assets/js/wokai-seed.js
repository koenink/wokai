const SEED_STAMP = "2025-12-20T09:00:00.000Z";

function seedCharacter(id, name, category, subcategory, description, tags, data, prompt, version = "1.0") {
  return {
    id,
    type: "characters",
    name,
    category,
    subcategory,
    description,
    thumbnail: "",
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
    thumbnail: "",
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

