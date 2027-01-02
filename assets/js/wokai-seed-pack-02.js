/* =========================================================
   WOKAI SEED PACK 02 — Character & Visual Style Expansion
   ---------------------------------------------------------
   Isi: 10 karakter (stickman 2D/3D, painted nature anime,
   talking objects, claymation, wayang-inspired) + 6 visual
   template kategori animation.

   Integrasi (pilih salah satu):
   A. Tempel isi array PACK ke dalam `const SEED_DATA = [`
      di assets/js/library.js.
   B. Muat sebagai script SETELAH library.js (init library
      berjalan pada DOMContentLoaded, jadi seed tetap ikut):
        <script src="assets/js/library.js"></script>
        <script src="assets/js/wokai-seed-pack-02.js"></script>
      Pack menempel ke window.WOKAI_SEED_DATA — satu sumber
      seed bersama (wokai-seed.js yang lama sudah dihapus).

   Mekanisme seededIds di library.js tetap berlaku: item yang
   dihapus pengguna tidak akan muncul kembali.
   Thumbnail mengikuti konvensi otomatis:
   assets/library/<type>/<id>.jpg
   ========================================================= */
(function () {
  "use strict";

  var STAMP = "2025-12-20T09:00:00.000Z";

  function packCharacter(id, name, category, subcategory, description, tags, data, base, consistency) {
    return {
      id: id,
      type: "characters",
      name: name,
      category: category,
      subcategory: subcategory,
      description: description,
      thumbnail: "assets/library/characters/" + id + ".jpg",
      referenceAssets: [],
      tags: tags,
      prompt: { base: base, consistency: consistency },
      status: "active",
      source: "builtin",
      isFavorite: false,
      version: "1.0",
      usageCount: 0,
      lastUsedAt: null,
      createdAt: STAMP,
      updatedAt: STAMP,
      data: data
    };
  }

  function packVisual(id, name, category, subcategory, description, tags, data, base) {
    return {
      id: id,
      type: "visual-templates",
      name: name,
      category: category,
      subcategory: subcategory,
      description: description,
      thumbnail: "assets/library/visual-templates/" + id + ".jpg",
      referenceAssets: [],
      tags: tags,
      prompt: { base: base, consistency: "" },
      status: "active",
      source: "builtin",
      isFavorite: false,
      version: "1.0",
      usageCount: 0,
      lastUsedAt: null,
      createdAt: STAMP,
      updatedAt: STAMP,
      data: data
    };
  }

  var PACK = [

    /* ---------- STICKMAN 2D ---------- */
    packCharacter(
      "char-021", "Slim", "animation", "2D Stickman",
      "Minimal black-line stickman for explainers, tutorials, whiteboard videos, and motion-graphic storytelling.",
      ["stickman", "2d", "explainer", "whiteboard", "motion-graphics", "tutorial"],
      {
        age: "Ageless (adult vibe)",
        gender: "None (stickman)",
        origin: "Whiteboard World",
        personality: ["energetic", "expressive", "helpful", "playful"],
        appearance: {
          hair: "None — plain round head silhouette",
          eyes: "Two simple black dot eyes",
          face: "Dot eyes with a single-line smile; acting carried by body gesture",
          body: "One continuous even-weight black line, lean silhouette, rubber-flexible limbs",
          outfit: "None by default — props only",
          accessories: "Whiteboard marker"
        },
        voice: {
          quality: "Bright youthful narrator",
          accent: "Neutral",
          tempo: "brisk",
          intonation: "Friendly with comic timing"
        },
        visualIdentity: {
          fixedFeatures: [
            "One continuous even-weight black line silhouette",
            "Round plain head with two dot eyes",
            "No hair, no clothing, no shoes",
            "Long flexible limbs for exaggerated gestures",
            "Identity = the line silhouette itself"
          ],
          notes: "Keep stroke weight and head shape identical; all acting comes from pose, not facial detail."
        }
      },
      "Minimal 2D stickman character drawn as one continuous black line: round plain head with two dot eyes and a simple line smile, flexible stick arms and legs, exaggerated gestures like pointing, running, facepalming and celebrating, clean marker-drawn flat vector look on a plain background.",
      "Keep Slim identical in every scene: one continuous even-weight black line, round head, two dot eyes, line smile, no hair, no clothing, no facial detail beyond dots and a mouth line. Keep the flat marker-line rendering style unchanged."
    ),

    /* ---------- STICKMAN 3D ---------- */
    packCharacter(
      "char-022", "Sticky", "animation", "3D Stickman",
      "Toy-like 3D stickman with rounded matte limbs for playful explainers, app onboarding, and product walkthroughs.",
      ["stickman", "3d", "toon", "app", "onboarding", "playful"],
      {
        age: "Ageless",
        gender: "None (stickman)",
        origin: "Design Playground",
        personality: ["cheerful", "curious", "bouncy", "clever"],
        appearance: {
          hair: "None — smooth capsule head",
          eyes: "Two glossy bead eyes",
          face: "Bead eyes with a soft engraved smile",
          body: "Rounded matte charcoal stick body with ball-jointed limbs, springy physics",
          outfit: "None — optional yellow scarf",
          accessories: "Yellow scarf (optional)"
        },
        voice: {
          quality: "Light youthful narrator",
          accent: "Neutral",
          tempo: "medium",
          intonation: "Bouncy with upbeat emphasis"
        },
        visualIdentity: {
          fixedFeatures: [
            "Smooth capsule head with two glossy bead eyes",
            "Rounded matte charcoal limbs with ball joints",
            "Soft matte plastic texture",
            "No clothing by default; optional yellow scarf",
            "Springy squash-and-stretch motion"
          ],
          notes: "Identity = capsule head + bead eyes + matte charcoal body; never glossy or clothed by default."
        }
      },
      "Cute 3D stickman character: smooth capsule head with two glossy bead eyes and a soft engraved smile, rounded matte charcoal body with ball-jointed limbs, springy squash-and-stretch motion, soft studio lighting on a clean pastel backdrop, stylized 3D toon render.",
      "Keep Sticky identical in every scene: smooth capsule head, two glossy bead eyes, rounded matte charcoal limbs with ball joints, no hair, no clothing unless the scene adds the yellow scarf. Keep the soft matte 3D toon render style."
    ),

    /* ---------- PAINTED NATURE ANIME — GIRL ---------- */
    packCharacter(
      "char-023", "Nara", "animation", "Painted Anime",
      "Gentle hand-painted anime girl for nature, travel, food, and heartwarming storytelling content.",
      ["anime", "painted", "nature", "whimsical", "storytelling", "youth"],
      {
        age: "14",
        gender: "Female",
        origin: "Seaside Meadow Village",
        personality: ["gentle", "curious", "brave", "warm"],
        appearance: {
          hair: "Shoulder-length black bob with side bangs, red ribbon on the left",
          eyes: "Large warm brown eyes with soft highlights",
          face: "Round freckled cheeks, gentle smile",
          body: "Petite, 152 cm",
          outfit: "Mustard-yellow sundress with white collar, brown ankle boots",
          accessories: "Woven straw satchel"
        },
        voice: {
          quality: "Clear young female voice",
          accent: "Neutral",
          tempo: "unhurried",
          intonation: "Warm with gentle rises"
        },
        visualIdentity: {
          fixedFeatures: [
            "Shoulder-length black bob with side bangs",
            "Red ribbon on the left side",
            "Large warm brown eyes",
            "Freckled cheeks",
            "Mustard-yellow sundress with white collar",
            "Woven straw satchel"
          ],
          notes: "Hand-painted watercolor rendering; never cel-shaded or 3D."
        }
      },
      "Hand-painted anime girl with a shoulder-length black bob, side bangs and a red ribbon on the left, large warm brown eyes, freckled cheeks, wearing a mustard-yellow sundress with a white collar and brown ankle boots, carrying a woven straw satchel, painted watercolor anime style with a soft pastel palette and gentle natural light.",
      "Keep Nara identical in every scene: shoulder-length black bob with side bangs, red ribbon on the left, large warm brown eyes, freckled cheeks, mustard-yellow sundress with white collar, straw satchel. Do not change hairstyle, ribbon, or dress color. Keep the hand-painted watercolor anime rendering unchanged."
    ),

    /* ---------- PAINTED NATURE ANIME — ELDER ---------- */
    packCharacter(
      "char-024", "Pak Sarto", "animation", "Painted Anime",
      "Warm painted-anime elderly jamu seller for heritage, food, and heartwarming local stories.",
      ["anime", "painted", "elderly", "heritage", "jamu", "local", "indonesia"],
      {
        age: "68",
        gender: "Male",
        origin: "Javanese village",
        personality: ["wise", "warm", "humorous", "patient"],
        appearance: {
          hair: "Short white hair under a woven bamboo hat",
          eyes: "Kind narrow eyes with laugh lines",
          face: "Weathered friendly wrinkles, thin white mustache",
          body: "Slim, slightly stooped, 160 cm",
          outfit: "Batik-patterned work shirt, rolled khaki trousers, rubber sandals",
          accessories: "Wooden jamu cart with glass bottles and a hand bell"
        },
        voice: {
          quality: "Warm aged tenor with a light rasp",
          accent: "Javanese-accented Indonesian",
          tempo: "slow",
          intonation: "Storytelling cadence with soft chuckles"
        },
        visualIdentity: {
          fixedFeatures: [
            "Woven bamboo hat over short white hair",
            "Kind narrow eyes with laugh lines",
            "Thin white mustache",
            "Batik-patterned work shirt",
            "Rolled khaki trousers",
            "Wooden jamu cart with glass bottles and a hand bell"
          ],
          notes: "The jamu cart is a signature prop — keep it whenever the scene allows."
        }
      },
      "Hand-painted anime elderly jamu seller with short white hair under a woven bamboo hat, kind narrow eyes with laugh lines, thin white mustache, slim slightly stooped build, wearing a batik-patterned work shirt and rolled khaki trousers, pushing a wooden jamu cart with colorful glass bottles and a hand bell, painted watercolor anime style with warm nostalgic light.",
      "Keep Pak Sarto identical in every scene: woven bamboo hat, short white hair, thin white mustache, kind narrow eyes with laugh lines, batik work shirt, rolled khaki trousers, wooden jamu cart with glass bottles and hand bell. Keep the warm hand-painted watercolor anime rendering unchanged."
    ),

    /* ---------- TALKING OBJECT — GADGET ---------- */
    packCharacter(
      "char-025", "Pixel", "talking-object", "Gadget",
      "Cheerful talking smartphone for app promos, digital service ads, and tech explainers.",
      ["talking-object", "gadget", "smartphone", "app", "tech", "mascot"],
      {
        age: "Ageless",
        gender: "None (device)",
        origin: "WOKAI Device Lab",
        personality: ["chatty", "helpful", "cheeky", "reliable"],
        appearance: {
          hair: "None — slim bezel and rounded frame",
          eyes: "Two round glowing eyes on the screen",
          face: "Animated emoji-like face floating on the display",
          body: "Slate-blue rounded smartphone slab standing on small tripod feet",
          outfit: "None — optional pastel phone case",
          accessories: "Single camera glint on the back"
        },
        voice: {
          quality: "Bright crisp narrator",
          accent: "Neutral",
          tempo: "brisk",
          intonation: "Playful with notification blips"
        },
        visualIdentity: {
          fixedFeatures: [
            "Slate-blue rounded smartphone slab",
            "Two round glowing screen eyes and an emoji mouth",
            "Single camera glint on the back",
            "Small tripod feet",
            "No phone case by default"
          ],
          notes: "Face lives on the screen; body itself stays a clean slab."
        }
      },
      "Cute talking smartphone character: slate-blue rounded slab standing on small tripod feet, its screen showing two round glowing eyes and a smiling emoji mouth, a single camera glint on the back, bouncing happily on a clean desk, playful 3D toon render with soft studio light.",
      "Keep Pixel identical in every scene: slate-blue rounded slab, two round glowing screen eyes, emoji mouth, single camera glint, tripod feet, no phone case unless the scene requires one. Keep the playful 3D toon render style."
    ),

    /* ---------- TALKING OBJECT — FASHION ITEM ---------- */
    packCharacter(
      "char-026", "Blip", "talking-object", "Fashion Item",
      "Energetic talking sneaker for footwear drops, sportswear campaigns, and affiliate content.",
      ["talking-object", "sneaker", "sportswear", "fashion", "affiliate", "hype"],
      {
        age: "Ageless",
        gender: "None (footwear)",
        origin: "Streetwear District",
        personality: ["energetic", "hype", "loyal", "sassy"],
        appearance: {
          hair: "None — knit mesh upper",
          eyes: "Two expressive eyelets above the laces",
          face: "Eyelet eyes with a toe-cap grin",
          body: "Mint knit running sneaker with white overlays and a chunky foam sole",
          outfit: "None",
          accessories: "Neon heel tag"
        },
        voice: {
          quality: "Hype street narrator",
          accent: "Urban casual",
          tempo: "fast",
          intonation: "Punchy with ad-lib exclamations"
        },
        visualIdentity: {
          fixedFeatures: [
            "Mint knit mesh upper with white overlays",
            "Two expressive eyelets as eyes",
            "Chunky white foam sole",
            "Neon heel tag",
            "Lace tongue that flops like hair"
          ],
          notes: "Sole flexes like a spring when it jumps — signature move."
        }
      },
      "Energetic talking sneaker character: mint knit mesh upper with white overlays and a chunky white foam sole, two expressive eyelets as eyes above the laces, a grin on the toe cap, a neon heel tag, hopping and flexing its sole like a spring on a dynamic street backdrop, playful 3D toon render.",
      "Keep Blip identical in every scene: mint knit upper, white overlays, chunky foam sole, eyelet eyes, toe-cap grin, neon heel tag. Do not change colorways or remove the heel tag. Keep the playful 3D toon render style."
    ),

    /* ---------- TALKING OBJECT — FOOD & BEVERAGE ---------- */
    packCharacter(
      "char-027", "Kopi", "talking-object", "Food & Beverage",
      "Sleepy-then-bright talking coffee mug for cafe promos, morning-routine content, and F&B campaigns.",
      ["talking-object", "mug", "coffee", "fnb", "comedy", "warung"],
      {
        age: "Ageless",
        gender: "None (ceramic)",
        origin: "Corner Warung Kopi",
        personality: ["sleepy", "warm", "witty", "dependable"],
        appearance: {
          hair: "None — rising steam forms a sleepy swirl",
          eyes: "Two painted oval eyes on the ceramic",
          face: "Warm oval eyes; steam gestures above the rim",
          body: "Cream ceramic mug with a caramel-brown inner glaze and a sturdy handle arm",
          outfit: "None — optional knitted cozy",
          accessories: "Saucer and rising steam"
        },
        voice: {
          quality: "Rumbly morning baritone",
          accent: "Warm local",
          tempo: "slow",
          intonation: "Drowsy, brightening as the scene wakes up"
        },
        visualIdentity: {
          fixedFeatures: [
            "Cream ceramic body with caramel-brown inner glaze",
            "Two painted oval eyes",
            "Sturdy handle used as an arm",
            "Steam swirl above the rim",
            "Shuffles on a saucer"
          ],
          notes: "Steam acts as the mood indicator — never remove it."
        }
      },
      "Comedic talking coffee mug character: cream ceramic mug with a caramel-brown inner glaze, two painted oval eyes on the front, rising steam forming a sleepy hair swirl, a sturdy handle waving like an arm, shuffling on a saucer, cozy cafe counter backdrop with warm soft light, playful 3D toon render.",
      "Keep Kopi identical in every scene: cream ceramic body, caramel inner glaze, painted oval eyes, steam swirl, sturdy handle. Never change the glaze colors or the eye shape. Keep the warm playful toon render style."
    ),

    /* ---------- TALKING OBJECT — PLANT ---------- */
    packCharacter(
      "char-028", "Vera", "talking-object", "Plant",
      "Chatty houseplant monstera for gardening, wellness, and lifestyle content.",
      ["talking-object", "plant", "monstera", "wellness", "lifestyle", "green"],
      {
        age: "Ageless",
        gender: "None (plant)",
        origin: "Balcony Garden",
        personality: ["sunny", "dramatic", "caring", "chatty"],
        appearance: {
          hair: "None — glossy fenestrated leaves",
          eyes: "Two friendly painted eyes on the pot",
          face: "Painted face on the terracotta pot",
          body: "Healthy monstera with five split leaves rising from a terracotta pot",
          outfit: "None",
          accessories: "Mini watering can and drainage tray"
        },
        voice: {
          quality: "Breezy cheerful alto",
          accent: "Neutral",
          tempo: "medium",
          intonation: "Sunny with dramatic gasps"
        },
        visualIdentity: {
          fixedFeatures: [
            "Terracotta pot with a painted friendly face",
            "Five glossy fenestrated monstera leaves",
            "Leaves lean and gesture like hands",
            "Mini watering can",
            "Drainage tray"
          ],
          notes: "Leaf count and pot color are identity anchors — never change."
        }
      },
      "Cheerful talking monstera plant character in a terracotta pot with a painted friendly face, five glossy split leaves that lean and gesture like hands, a tiny watering can beside it, bright windowsill light, clean lifestyle render with a playful toon look.",
      "Keep Vera identical in every scene: terracotta pot, painted face, five fenestrated monstera leaves, mini watering can. Keep leaf count and pot color unchanged. Keep the bright playful render style."
    ),

    /* ---------- CLAYMATION ---------- */
    packCharacter(
      "char-029", "Tano", "animation", "Claymation",
      "Handcrafted claymation boy for tactile stop-motion-style storytelling and kids' content.",
      ["claymation", "stop-motion", "kids", "handmade", "tactile"],
      {
        age: "9",
        gender: "Male",
        origin: "Clay Workshop",
        personality: ["earnest", "adventurous", "a bit clumsy", "loyal"],
        appearance: {
          hair: "Sculpted orange clay curls with visible thumb prints",
          eyes: "Round bead eyes",
          face: "Freckle dots pressed into clay cheeks",
          body: "Chubby clay proportions with wire-posable arms, 110 cm",
          outfit: "Denim overall shorts over a striped tee, sculpted in clay",
          accessories: "Tiny clay backpack"
        },
        voice: {
          quality: "Bright child narrator",
          accent: "Neutral",
          tempo: "medium",
          intonation: "Earnest with giggly asides"
        },
        visualIdentity: {
          fixedFeatures: [
            "Orange clay curls with thumb-print texture",
            "Round bead eyes",
            "Denim overall shorts over a striped tee",
            "Chubby clay proportions",
            "Visible fingerprint texture everywhere"
          ],
          notes: "Imperfect fingerprints are the style — never smooth the clay."
        }
      },
      "Claymation boy with orange clay curls showing thumb-print texture, round bead eyes, freckle dots pressed into clay cheeks, chubby clay body wearing denim overall shorts and a striped tee with a tiny clay backpack, stop-motion look with visible fingerprints, soft miniature set lighting, gentle tilt-shift framing.",
      "Keep Tano identical in every scene: orange clay curls with fingerprints, round bead eyes, denim overall shorts, striped tee, chubby clay proportions. Keep the visible fingerprint clay texture and the stop-motion render style unchanged."
    ),

    /* ---------- WAYANG-INSPIRED ---------- */
    packCharacter(
      "char-030", "Ki Purwa", "historical", "Cultural Figure",
      "Wayang-kulit-inspired shadow puppet narrator for Indonesian heritage stories, legends, and cultural explainers.",
      ["wayang", "shadow-puppet", "heritage", "indonesia", "historical", "storyteller"],
      {
        age: "Elderly (timeless)",
        gender: "Male",
        origin: "Palace of Shadows",
        personality: ["wise", "theatrical", "warm", "mesmeric"],
        appearance: {
          hair: "Carved leather crown-like headdress silhouette",
          eyes: "Long almond cut-outs",
          face: "Intricate leather cut-out profile with a noble hooked nose and mustache silhouette",
          body: "Flat articulated leather silhouette on a central support rod, 45 cm",
          outfit: "Traditional Javanese shadow-puppet attire in carved silhouette with batik-like perforations",
          accessories: "Central bamboo control rod"
        },
        voice: {
          quality: "Deep resonant dalang narrator",
          accent: "Javanese-accented Indonesian",
          tempo: "slow",
          intonation: "Theatrical with gamelan cadence"
        },
        visualIdentity: {
          fixedFeatures: [
            "Flat articulated leather silhouette",
            "Carved crown headdress silhouette",
            "Long almond cut-out eyes and mustache silhouette",
            "Batik-like perforation patterns",
            "Central control rod held by the dalang"
          ],
          notes: "Always backlit against a warm white screen with crisp shadow edges."
        }
      },
      "Wayang-kulit-inspired shadow puppet character: flat articulated leather silhouette with a carved crown headdress, long almond cut-out eyes, a noble mustache silhouette and batik-like perforated patterns, held upright by a central rod against a warm backlit white screen, crisp shadow edges, rich ochre and deep red palette, gamelan stage mood.",
      "Keep Ki Purwa identical in every scene: flat leather silhouette, crown headdress, almond cut-out eyes, mustache silhouette, batik-like perforations, central rod. Keep the warm backlit screen with crisp shadow edges unchanged."
    ),

    /* ---------- VISUAL TEMPLATES ---------- */
    packVisual(
      "visual-004", "Stickman Whiteboard Explainer", "animation", "2D",
      "Clean marker-on-whiteboard visual direction for stickman explainers and tutorials.",
      ["stickman", "whiteboard", "explainer", "2d", "tutorial"],
      {
        composition: "Centered stickman with generous white space and scribble annotations",
        camera: "Static frames or subtle drift; hand-drawn arrows and underline callouts",
        lighting: "Flat and even, no shadows",
        colorPalette: "Black ink on white with one accent color (marker red or blue)",
        motion: "Snappy two-frame gestures and walk cycles",
        typography: "Hand-typed sans notes beside the action",
        transition: "Wipe reveals like marker strokes",
        editingRhythm: "One idea per scene, steady pace",
        aspectRatios: ["16:9", "1:1", "9:16"],
        extra: { recommendedUse: "Explainers, tutorials, e-learning" }
      },
      "Clean whiteboard explainer look: hand-drawn marker stickman on a plain white surface, even flat lighting, one accent color for callouts, snappy sketch-style motion, crisp vector-clean line work."
    ),

    packVisual(
      "visual-005", "3D Toon Bounce", "animation", "3D",
      "Soft rounded 3D toon direction for stylized characters, mascots, and product onboarding.",
      ["3d", "toon", "stylized", "mascot", "playful"],
      {
        composition: "Character centered on clean pastel sets with simple props",
        camera: "Gentle push-ins and playful orbits",
        lighting: "Soft global illumination with bouncy rim highlights",
        colorPalette: "Pastel base with one saturated accent",
        motion: "Springy squash-and-stretch physics",
        typography: "Rounded friendly sans, minimal on-screen text",
        transition: "Bouncy scale-and-fade",
        editingRhythm: "Light and cheerful, quick beats",
        aspectRatios: ["16:9", "9:16", "1:1"],
        extra: { recommendedUse: "Mascots, app onboarding, kids content" }
      },
      "Soft rounded 3D toon look: stylized characters with matte finishes, gentle global illumination, pastel palette with one saturated accent, springy squash-and-stretch motion, playful camera orbits."
    ),

    packVisual(
      "visual-006", "Painted Nature Anime", "animation", "Painted",
      "Hand-painted watercolor direction with soft pastel nature and nostalgic warmth for heartwarming storytelling.",
      ["painted", "anime", "watercolor", "nature", "nostalgic", "storytelling"],
      {
        composition: "Wide painterly shots with layered natural depth",
        camera: "Slow drifting pans and gentle push-ins",
        lighting: "Warm nostalgic daylight, soft golden-hour haze",
        colorPalette: "Soft pastels — meadow green, sky blue, cream, ochre",
        motion: "Wind-blown grass, drifting clouds, gentle fabric movement",
        typography: "None or a soft serif whisper",
        transition: "Soft painterly cross-fades",
        editingRhythm: "Unhurried, breathing room between beats",
        aspectRatios: ["16:9", "9:16"],
        extra: { recommendedUse: "Heartwarming stories, travel, food, heritage" }
      },
      "Hand-painted watercolor anime look: painterly brush texture backgrounds, soft pastel palette, cumulus skies, wind-blown grass, warm nostalgic light, gentle drifting camera."
    ),

    packVisual(
      "visual-007", "Object Talk Show", "animation", "Product Toon",
      "Playful product talk-show direction for talking objects and product mascots.",
      ["talking-object", "product", "toon", "talk-show", "commercial"],
      {
        composition: "Product centered on a clean gradient stage with a soft spotlight",
        camera: "Locked talk-show framing with playful zoom punches",
        lighting: "Studio key plus soft rim, stage-like",
        colorPalette: "Neutral stage with the product's brand colors as accents",
        motion: "Bounce-in entrances, squash-and-stretch reactions",
        typography: "Clean rounded sans, minimal captions",
        transition: "Bouncy wipes and spin reveals",
        editingRhythm: "Punchy comedic timing",
        aspectRatios: ["9:16", "1:1", "16:9"],
        extra: { recommendedUse: "Talking product ads, mascot shorts, app promos" }
      },
      "Playful object talk-show look: talking product centered on a clean gradient stage with a soft spotlight, bouncy squash-and-stretch reactions, punchy comedic camera zooms, clean rounded typography."
    ),

    packVisual(
      "visual-008", "Clay Stop-Motion", "animation", "Stop-Motion",
      "Handcrafted claymation direction with miniature sets and visible fingerprints.",
      ["claymation", "stop-motion", "handmade", "tactile", "miniature"],
      {
        composition: "Miniature sets with handmade props and tactile textures",
        camera: "Locked macro framing with subtle tilt-shift",
        lighting: "Warm practical set lights with soft shadows",
        colorPalette: "Muted handmade palette, felt and cardboard tones",
        motion: "Classic stop-motion stepping at ~12 fps feel",
        typography: "None or hand-carved titles",
        transition: "Physical flips and slides",
        editingRhythm: "Deliberate handcrafted pacing",
        aspectRatios: ["16:9", "9:16"],
        extra: { recommendedUse: "Kids content, brand storytelling, tactile product ads" }
      },
      "Handcrafted claymation look: fingerprint clay texture, miniature sets with practical warm lights, tilt-shift macro framing, classic stop-motion stepping, muted handmade palette."
    ),

    packVisual(
      "visual-009", "Backlit Shadow Stage", "animation", "Shadow Puppet",
      "Backlit shadow-puppet stage direction for heritage storytelling and cultural explainers.",
      ["shadow-puppet", "wayang", "backlit", "heritage", "cultural", "stage"],
      {
        composition: "Silhouettes against a warm backlit screen",
        camera: "Steady frontal stage framing with slow drifts",
        lighting: "Single warm backlit source, crisp shadow edges",
        colorPalette: "Ochre, deep red, warm white",
        motion: "Articulated joint-by-joint puppet movement",
        typography: "None or elegant thin serif",
        transition: "Screen-to-screen fades",
        editingRhythm: "Ceremonial, unhurried, rhythmic",
        aspectRatios: ["16:9", "9:16"],
        extra: { recommendedUse: "Heritage stories, legends, cultural explainers, dramatic intros" }
      },
      "Backlit shadow-puppet stage look: crisp leather silhouettes against a warm white screen, single warm backlight, ochre and deep red palette, articulated joint-by-joint movement, ceremonial rhythm."
    )
  ];

  /* ---------- Wiring ---------- */
  /* Satu sumber seed: window.WOKAI_SEED_DATA (array hidup dari
     library.js). Fallback SEED_DATA global hanya untuk setup lama. */
  try {
    var target = (typeof window !== "undefined" && Array.isArray(window.WOKAI_SEED_DATA))
      ? window.WOKAI_SEED_DATA
      : (typeof SEED_DATA !== "undefined" ? SEED_DATA : null);

    if (target) {
      PACK.forEach(function (item) {
        if (!target.some(function (existing) { return existing.id === item.id; })) {
          target.push(item);
        }
      });
    } else if (typeof console !== "undefined") {
      console.warn("WOKAI Seed Pack 02: seed source not found — load after library.js.");
    }
  } catch (error) {
    if (typeof console !== "undefined") console.warn("WOKAI Seed Pack 02: could not attach.", error);
  }

  /* Registri pack: metadata komersial + stempel tier/packId pada item.
     Item di-stempel secara referensi — sama dengan objek yang sudah
     ditempelkan ke window.WOKAI_SEED_DATA. */
  if (window.WOKAIPacks) {
    WOKAIPacks.register({
      id: "seed-pack-02",
      name: "Seed Pack 02 — Animation Expansion",
      kind: "library",
      tier: "free",
      version: "1.0.0",
      itemCount: PACK.length
    });
    WOKAIPacks.stampFor("seed-pack-02", PACK);
  }

  window.WOKAI_SEED_PACK_02 = PACK;
})();
