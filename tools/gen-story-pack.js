#!/usr/bin/env node
/* =========================================================
   WOKAI STORY PACK GENERATOR — tools/gen-story-pack.js
   ---------------------------------------------------------
   Membangun "Story Pack 01 — Per-Character Collection":
   34 karakter x 10 format = 340 story template. Setiap
   karakter mendapat SATU template di TIAP kategori story
   (advertising, entertainment, mystery, emotional, review,
   education, documentary, product-story, problem-solution,
   unboxing) — sehingga kombinasi karakter x kategori selalu
   tersedia dan total koleksi menyamai klaim "ratusan
   template" kompetitor.

   Prinsip kualitas:
   - 10 format = 10 struktur scene BERBEDA (micro 3 scene,
     loop, cliffhanger series, POV, reaction, lesson, silent
     process, brand story, relatable fix, first look) — bukan
     340 salinan satu pola.
   - Topik per (karakter x format) ditulis tangan di tabel
     PERSONAS di bawah — inilah bagian yang "manusia".
   - Hook/narrative/ending dikomposisi dari blueprint format
     + topik + sudut persona; deterministik (PRNG tidak
     dipakai — hasil regenerate selalu identik).

   Jalankan dari root repo:
     node tools/gen-story-pack.js
   Output: assets/js/wokai-seed-story-pack-01.js
   ========================================================= */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "assets", "js", "wokai-seed-story-pack-01.js");
const STAMP = "2027-01-02T12:00:00.000Z";

/* =========================================================
   FORMAT BLUEPRINTS — satu per kategori story
   Urutan FMT_ORDER = urutan topics di PERSONAS.
   ========================================================= */
const FMT_ORDER = ["hs", "loop", "cliff", "pov", "react", "lesson", "asmr", "brand", "psolve", "first"];

const FMT = {
  hs: {
    key: "hs", short: "Hard Sell 15s", label: "Micro Hard Sell",
    cat: "advertising", sub: "Micro Hard Sell",
    dur: "15–30 seconds", plats: ["TikTok", "Instagram Reels"],
    emo: "Attention → Desire → Urgency",
    tags: ["15s", "hard-cta", "jual-keras"],
    obj: "Convert attention into immediate purchase intent for {topic}.",
    hooks: [
      "Open on the boldest claim about {topic} — price, result, or transformation — within the first two seconds.",
      "Slam the deal for {topic} on screen before a single word is spoken."
    ],
    beats: "Claim, prove, close: three rapid beats, one idea each, CTA inside twenty seconds.",
    flow: "open on the boldest claim, prove it in three rapid beats, close with urgency and one hard CTA",
    scenes: [
      ["Boldest Claim", "Open on the single most aggressive statement about {topic} — price, result, or transformation — before anything else appears."],
      ["Rapid Proof", "Three fast proof beats for {topic}: close-up demo, before–after, or genuine reaction. One idea per beat."],
      ["Urgency CTA", "State the offer window and land one hard call-to-action: order now, tap the link, or comment the keyword for {topic}."]
    ],
    ending: "Freeze on the offer card for {topic} with the CTA on screen — nothing after it."
  },
  loop: {
    key: "loop", short: "Loop", label: "Seamless Loop",
    cat: "entertainment", sub: "Seamless Loop",
    dur: "15–45 seconds", plats: ["TikTok", "Instagram Reels", "YouTube Shorts"],
    emo: "Recognition → Delight → Re-watch",
    tags: ["loop", "retention", "pengulangan"],
    obj: "Create a re-watchable micro-story around {topic} that viewers loop without noticing.",
    hooks: [
      "Start mid-action on {topic} so the loop has no visible beginning.",
      "Begin on the exact frame the ending will return to: {topic}."
    ],
    beats: "Open on the seam frame, escalate one step beyond belief, land the payoff, return invisibly to the first frame.",
    flow: "open mid-action, escalate one step beyond belief, land the payoff, and loop invisibly back to frame one",
    scenes: [
      ["Loop Open", "Start mid-action on {topic} at the exact frame the ending will return to."],
      ["Escalation", "Push {topic} one step further — bigger, faster, or more absurd than the opening."],
      ["Payoff", "Land the surprise beat of {topic} that makes the viewer smile or gasp."],
      ["Loop Seam", "Return seamlessly to the opening frame of {topic} so the video plays forever."]
    ],
    ending: "Cut so the last frame equals the first — {topic} never visibly starts or ends."
  },
  cliff: {
    key: "cliff", short: "Cliffhanger Pt.1", label: "Cliffhanger Split",
    cat: "mystery", sub: "Cliffhanger Series",
    dur: "30–60 seconds", plats: ["TikTok", "YouTube Shorts"],
    emo: "Curiosity → Tension → Urgency to follow",
    tags: ["series", "follow-cta", "cliffhanger", "serial"],
    obj: "Turn {topic} into a series hook that converts viewers into followers.",
    hooks: [
      "Pose an unanswered question about {topic} in the first seconds.",
      "Show the most tempting detail of {topic} and refuse to explain it."
    ],
    beats: "Question, world, clues, stop at ninety percent, and an explicit follow-for-Part-2 close.",
    flow: "open on the question, build the world, stack clues, cut at ninety percent, and close with an explicit follow-for-part-2",
    scenes: [
      ["The Hook", "Pose the unanswered question about {topic} in the first seconds."],
      ["The Setup", "Establish the world and stakes around {topic} in two tight shots."],
      ["The Build", "Stack three clues or near-misses that deepen the mystery of {topic}."],
      ["The Cliffhanger", "Reveal eighty percent of the answer about {topic} — and stop exactly before the key beat."],
      ["Next-Part Tease", "On-screen card: Part 2 drops tomorrow — follow so the algorithm shows it to you."]
    ],
    ending: "Freeze before the answer and put 'Part 2 tomorrow — follow' on screen."
  },
  pov: {
    key: "pov", short: "POV", label: "POV Roleplay",
    cat: "emotional", sub: "POV Roleplay",
    dur: "15–45 seconds", plats: ["TikTok", "Instagram Reels"],
    emo: "Immersion → Empathy → Warmth",
    tags: ["pov", "roleplay"],
    obj: "Make the viewer feel {topic} from the inside and leave them warm.",
    hooks: [
      "Announce the POV on screen: 'POV: {topic}'.",
      "Drop the viewer straight into first person: {topic}, no preamble."
    ],
    beats: "Card, friction, turn, calm close — first person throughout, minimal dialogue.",
    flow: "announce the POV, play the relatable friction, turn it with one small kindness, and close inside the same POV, calm",
    scenes: [
      ["POV Card", "On-screen text sets the role: 'POV: {topic}'. Sound design places the viewer inside it."],
      ["The Friction", "Play the small, relatable struggle inside {topic} — the part everyone recognizes."],
      ["The Turn", "A small kindness, trick, or discovery turns {topic} around."],
      ["Solved POV", "Close inside the same POV, now calm — one caption carries the feeling."]
    ],
    ending: "Hold on the calm POV frame with one short caption that lands the feeling."
  },
  react: {
    key: "react", short: "Reaction", label: "Reaction Review",
    cat: "review", sub: "Reaction Review",
    dur: "30–60 seconds", plats: ["TikTok", "YouTube"],
    emo: "Curiosity → Amusement → Verdict",
    tags: ["react", "review", "reaksi"],
    obj: "Deliver an honest verdict on {topic} through a genuine reaction.",
    hooks: [
      "Open on an unfiltered first reaction to {topic} — no setup, no context.",
      "Start with the reaction, then rewind to the claim behind {topic}."
    ],
    beats: "Reaction first, rewind to the claim, three honest tests, one-line verdict.",
    flow: "open on the raw reaction, rewind to the claim, run three honest tests, and close on a one-line verdict",
    scenes: [
      ["Cold Open", "Open on the unfiltered first reaction to {topic} — no setup, no context."],
      ["The Claim", "Rewind briefly: what {topic} promises and why it went viral."],
      ["Testing Montage", "Put {topic} through three honest, fast tests with timestamps."],
      ["Verdict Face", "Close on the decisive verdict about {topic} — one line, one score, one look."]
    ],
    ending: "Score {topic} on screen and hold the verdict face for two full seconds."
  },
  lesson: {
    key: "lesson", short: "Quick Lesson", label: "Micro Lesson",
    cat: "education", sub: "Micro Lesson",
    dur: "45–90 seconds", plats: ["TikTok", "YouTube"],
    emo: "Curiosity → Clarity → Confidence",
    tags: ["edukasi", "explainer", "tutorial"],
    obj: "Teach one true, useful thing about {topic} in under ninety seconds.",
    hooks: [
      "Ask the one question every viewer has about {topic}.",
      "Promise one small thing about {topic} the viewer will master today."
    ],
    beats: "Question, one-line answer, three visual beats, familiar analogy, takeaway.",
    flow: "ask the question, answer in one line, expand in three visual beats, ground it in a familiar analogy, and repeat the takeaway",
    scenes: [
      ["The Question", "Ask the one question every viewer has about {topic}."],
      ["One-Line Answer", "Answer {topic} in a single sentence before any detail appears."],
      ["Three Beats", "Break {topic} into three concrete, visual steps or reasons."],
      ["Familiar Analogy", "Map {topic} to something the viewer already knows and trusts."],
      ["Takeaway", "Repeat the one-line answer with the strongest visual from {topic}."]
    ],
    ending: "End on the takeaway card for {topic} — one line, on screen, no outro talk."
  },
  asmr: {
    key: "asmr", short: "Silent Process", label: "Silent Satisfying Process",
    cat: "documentary", sub: "Process Story",
    dur: "30–60 seconds", plats: ["TikTok", "Instagram Reels", "YouTube Shorts"],
    emo: "Calm → Focus → Satisfaction",
    tags: ["no-dialogue", "asmr", "satisfying", "tanpa-dialog"],
    obj: "Make {topic} inherently satisfying to watch without a single word.",
    hooks: [
      "Open on an extreme macro of {topic} — no speech, only natural sound.",
      "Begin with the most satisfying sound {topic} can make."
    ],
    beats: "Macro open, two process stages, satisfying reveal — sound-led, no dialogue.",
    flow: "open on extreme macro, follow two process stages tight and slow, and hold the satisfying reveal as sound leads",
    scenes: [
      ["Macro Open", "Open on an extreme macro of {topic} — no speech, only natural sound."],
      ["Process One", "The first transformation of {topic}, shot tight and slow."],
      ["Process Two", "The second, more intricate stage of {topic} — let the sound lead."],
      ["Satisfying Reveal", "The finished state of {topic}, held long enough to exhale."]
    ],
    ending: "Hold the finished {topic} in frame for three full seconds, then cut to black."
  },
  brand: {
    key: "brand", short: "Mini Brand Story", label: "Mini Brand Story",
    cat: "product-story", sub: "Mini Brand Story",
    dur: "45–90 seconds", plats: ["YouTube", "Instagram"],
    emo: "Identification → Trust → Warmth",
    tags: ["brand-story", "origin"],
    obj: "Build trust around {topic} through an honest origin story.",
    hooks: [
      "Open on a quiet detail that hides the origin of {topic}.",
      "Start where {topic} began — small, humble, true."
    ],
    beats: "Humble start, belief, unseen craft, the turn, quiet invitation — no hard sell.",
    flow: "open where it began, show the belief, reveal the unseen craft, land the turn, and close with a quiet invitation",
    scenes: [
      ["Humble Begin", "Start where {topic} began — small, imperfect, honest."],
      ["The Belief", "Show the conviction that kept {topic} alive when quitting was easier."],
      ["The Craft", "One concrete detail of the work behind {topic} that outsiders never see."],
      ["The Turn", "The moment {topic} finally connected with real people."],
      ["Quiet Invitation", "End with a soft, non-salesy invitation to be part of {topic}."]
    ],
    ending: "Close on the humblest image of {topic} with a one-line invitation — no discount, no urgency."
  },
  psolve: {
    key: "psolve", short: "Relatable Fix", label: "Relatable Fix",
    cat: "problem-solution", sub: "Relatable Fix",
    dur: "30–60 seconds", plats: ["TikTok", "Instagram Reels"],
    emo: "Frustration → Relief → Confidence",
    tags: ["masalah-solusi", "problem-solution"],
    obj: "Turn a daily frustration around {topic} into a quick, believable win.",
    hooks: [
      "Show the exact moment {topic} goes wrong — exaggerate just enough to be recognized.",
      "Open inside the frustration that {topic} causes every single day."
    ],
    beats: "Pain, cost, fix, proof, soft CTA — exaggerate the pain, understate the sell.",
    flow: "show the pain in one recognizable beat, cost it, reveal the fix naturally, prove it in real conditions, and close with one soft CTA",
    scenes: [
      ["The Pain", "Show the exact moment {topic} goes wrong — recognizable at a glance."],
      ["The Cost", "One beat on what the {topic} problem costs in time, money, or mood."],
      ["The Fix", "Introduce the fix for {topic} naturally — no sales language yet."],
      ["The Proof", "Show the fix working on {topic} in real, unpolished conditions."],
      ["Soft CTA", "One gentle call-to-action for {topic} — save this, try it, or check the link."]
    ],
    ending: "End on the solved state of {topic} with 'save this for later' as the only CTA."
  },
  first: {
    key: "first", short: "First Look", label: "First Look",
    cat: "unboxing", sub: "First Look",
    dur: "45–90 seconds", plats: ["YouTube", "TikTok"],
    emo: "Anticipation → Discovery → Delight",
    tags: ["unboxing", "first-look"],
    obj: "Capture the genuine first-contact joy of {topic}.",
    hooks: [
      "Show {topic} sealed, hidden, or powered off — and promise the reveal.",
      "Tease {topic} from an angle that hides the one detail everyone wants."
    ],
    beats: "Tease, real-time first contact, three skipped details, one honest verdict line.",
    flow: "tease it sealed, capture first contact in real time, pass over the details others skip, and close on one honest verdict line",
    scenes: [
      ["Sealed & Teased", "Show {topic} unopened and promise the reveal in one line."],
      ["First Contact", "The first touch or power-on of {topic} — real time, no cuts."],
      ["Detail Pass", "Three close-ups on the details of {topic} that reviews usually skip."],
      ["Verdict Tease", "One honest first-impression line about {topic} — full review later."]
    ],
    ending: "Close on the honest first-impression line about {topic} — 'full review soon'."
  }
};

/* =========================================================
   PERSONAS — 34 karakter, urutan TOPICS = FMT_ORDER:
   [hs, loop, cliff, pov, react, lesson, asmr, brand, psolve, first]
   ========================================================= */
const PERSONAS = [
  { id: "char-001", short: "Alex", angle: "friendly, confident host who makes any product feel tryable", topics: [
    "a limited-day bundle deal", "product swaps that never end", "the mystery freebie inside the box",
    "nailing the perfect take in one shot", "testing viewer-suggested products", "why most unboxing videos flop",
    "a desk-setup organization macro", "how this presenter channel started", "camera-shy product demos",
    "a first look at a mystery gadget"] },
  { id: "char-002", short: "Sophia", angle: "elegant, calm creator who elevates everyday routines", topics: [
    "a minimalist skincare duo drop", "outfit transitions in one mirror", "the missing piece of the look",
    "a slow Sunday reset routine", "viral quiet-luxury hacks", "building a capsule wardrobe",
    "silk folds and packaging whispers", "the story behind the aesthetic", "the five-minute morning fix",
    "a designer collab first look"] },
  { id: "char-003", short: "Tech Robot", angle: "curious, precise robot making tech feel simple and fun", topics: [
    "a smart-home starter kit discount", "charging cables that self-organize", "the unreleased firmware feature",
    "a robot's first day at work", "retro tech commercials", "how wireless charging actually works",
    "keyboard clicks and servo whirs", "the lab that built me", "tangled cable chaos",
    "a humanoid prototype first look"] },
  { id: "char-004", short: "Maya", angle: "composed anchor whose authority makes any claim credible", topics: [
    "a flash-sale news bulletin", "headlines that rewrite themselves", "the studio guest who vanished",
    "reading breaking news live", "classic news bloopers", "spotting fake news in three checks",
    "studio lights and prompter hum", "why this desk matters", "stage fright before going live",
    "the revamped broadcast set"] },
  { id: "char-005", short: "Rian", angle: "energetic, honest reviewer who tests before praising", topics: [
    "a flagship-killer phone deal", "boxes hidden inside boxes", "the benchmark nobody expected",
    "surviving one charger for a day", "my very first review video", "specs that actually matter",
    "peeling films and key clicks", "from bedroom reviews to a studio", "the overheating gaming laptop",
    "a secret launch unit first look"] },
  { id: "char-006", short: "Fitri", angle: "warm motherly cooking host who cooks like feeding family", topics: [
    "a 3-in-1 multi-cooker bundle", "sambal that never runs out", "the secret step in the family recipe",
    "cooking dinner for picky kids", "tasting a viral kitchen gadget", "why rice turns mushy",
    "slicing, sizzling and simmering macro", "recipes from mother's warung", "rescuing burnt garlic",
    "a brand-new air fryer first look"] },
  { id: "char-007", short: "Nenek Ratna", angle: "wise, humorous grandmother whose nostalgia warms every scene", topics: [
    "a heritage spice gift set", "yarn balls that knit forever", "the locked recipe book",
    "grandma's morning at the market", "kids-these-days trends", "jamu secrets for cold mornings",
    "spice grinding on a stone mortar", "fifty years of one recipe", "leftover rice turned into a feast",
    "a care-package box first look"] },
  { id: "char-008", short: "Danu", angle: "reflective narrator who finds the human thread in any subject", topics: [
    "a filmmaker's tool bundle", "footage that rewinds history", "the tape that should not exist",
    "chasing a storm for one shot", "classic documentary clips", "how narration shapes truth",
    "rain on glass and tape clicks", "twenty years behind the lens", "the shot that kept failing",
    "a restored film archive first look"] },
  { id: "char-009", short: "Zara", angle: "poised editorial model whose minimal style reads premium", topics: [
    "a 24-hour couture access drop", "a runway walk that never ends", "the missing runway piece",
    "backstage five minutes before the show", "my first campaign footage", "angles that photograph well",
    "fabric, heels and studio shutter", "the face behind the covers", "a wardrobe crisis, saved",
    "next season's collection first look"] },
  { id: "char-010", short: "Nyai Kartika", angle: "graceful batik artisan whose patience shows heritage craft", topics: [
    "a hand-drawn batik scarf release", "canting wax lines that flow forever", "the pattern with a hidden meaning",
    "a day at the batik workshop", "fast-fashion batik prints", "why real batik takes months",
    "canting on cotton and dye baths", "three generations of one motif", "fixing a cracked wax line",
    "a revived 1950s design first look"] },
  { id: "char-011", short: "Lumi", angle: "cheerful glowing mascot that makes tools feel friendly", topics: [
    "a creative-app anniversary deal", "sticky notes that restick themselves", "the feature hidden in the beta",
    "a mascot's first day at the office", "fan art made of me", "brainstorming with sticky notes",
    "marker squeaks and paper flips", "born from a single sketch", "rescuing a creative block",
    "the studio's new tools first look"] },
  { id: "char-012", short: "Captain Splash", angle: "heroic, playful dolphin captain for kids' adventures", topics: [
    "a kids' drink bundle drop", "waves you can surf forever", "the map to sunken treasure",
    "a rescue mission under the sea", "kids' drawings of me", "why oceans need cleaning",
    "bubbles, splashes and sonar pings", "the captain's origin story", "the day the tide took my hat",
    "a treasure chest first look"] },
  { id: "char-013", short: "Bram", angle: "warm, goofy bear whose appetite makes food content lovable", topics: [
    "a honey snack bundle deal", "snacks that refill themselves", "who ate the last berry?",
    "a bear trying to diet", "epic picnic fails", "how bears prepare for winter",
    "crunching, honey drizzle, forest calm", "from the woods to your screen", "hunger striking before dinner",
    "a picnic basket first look"] },
  { id: "char-014", short: "Whiskers", angle: "curious, calm cat whose indifference is the joke", topics: [
    "a premium cat-food starter pack", "the tail that knocks things forever", "the red dot's true origin",
    "a cat ruling the house", "cucumber scare videos", "why cats knead and purr",
    "purrs, kibble and the scratch post", "nine lives, one star", "empty-bowl drama",
    "a new cat tower first look"] },
  { id: "char-015", short: "Elder Rowan", angle: "wise, absent-minded wizard who frames anything as enchantment", topics: [
    "a spellbook study bundle", "candles that relight themselves", "the forbidden page",
    "brewing your first potion", "street 'magic' tricks", "runes explained simply",
    "quill scratches and bubbling cauldrons", "the tower's oldest apprentice", "a spell gone sideways",
    "an ancient relic first look"] },
  { id: "char-016", short: "Sir Callen", angle: "noble, stoic knight whose duty makes stakes feel real", topics: [
    "an armory gear drop for gamers", "sword polishing that never ends", "the seal on the northern gate",
    "standing guard at dawn", "movie sword fights", "real armor versus movie armor",
    "whetstone rings and chainmail", "the oath of the northern watch", "armor stuck before the battle",
    "a freshly forged blade first look"] },
  { id: "char-017", short: "Nova", angle: "calm, empathetic android learning what being human means", topics: [
    "an AI assistant subscription offer", "data streams settling into calm order", "the memory file that unlocked",
    "learning human kindness", "old sci-fi predictions", "how I understand human speech",
    "server hums and soft chimes", "the first day I woke up", "misread human emotions",
    "my new chassis first look"] },
  { id: "char-018", short: "Mr. Blender", angle: "loud, pun-loving blender proud of every crush", topics: [
    "a blender bundle blitz", "fruit that keeps falling in", "the smoothie recipe vault",
    "a blender's fear of forks", "blender fail videos", "blade angles explained",
    "an ice-crush symphony", "blade-forged since day one", "chunky smoothie shame",
    "the 1200-watt rival first look"] },
  { id: "char-019", short: "Kiko", angle: "adventurous kid whose curiosity turns errands into quests", topics: [
    "an adventure snack combo", "a ball that always bounces back", "the map under the floorboard",
    "the first day at a new school", "cartoons I grew up with", "knots every kid should know",
    "crayons, paper planes and rain", "my treehouse origin", "the lost bicycle",
    "grandpa's toolbox first look"] },
  { id: "char-020", short: "Aiko", angle: "bubbly, determined anime girl who dramatizes small wins", topics: [
    "a study-with-me stationery set", "sakura petals that never stop falling", "the confession letter mix-up",
    "surviving exam week", "anime plot twists", "note-taking like a topper",
    "pen clicks and page flips in the rain", "from transfer student to class star", "oversleeping before finals",
    "the festival stall first look"] },
  { id: "char-021", short: "Slim", angle: "expressive stickman who simplifies anything into clean lines", topics: [
    "an explainer-tool plan deal", "lines that redraw themselves", "the shape that escapes the canvas",
    "life as a stickman", "overly complicated diagrams", "simplifying any idea in three steps",
    "marker strokes and paper tears", "drawn into existence", "the diagram that confused everyone",
    "a new whiteboard first look"] },
  { id: "char-022", short: "Sticky", angle: "bouncy toy stickman who makes apps feel like playgrounds", topics: [
    "an app-bundle launch deal", "a bounce that never lands", "the level nobody can beat",
    "inside a physics sandbox", "old app tutorials", "onboarding in thirty seconds",
    "squishy pops and soft clicks", "made from a single cube", "the tutorial everyone skips",
    "update 2.0 first look"] },
  { id: "char-023", short: "Nara", angle: "gentle painterly traveler who finds calm in journeys", topics: [
    "an eco-travel starter kit", "leaves drifting upstream", "the light through the hidden valley",
    "missing the last train home", "city noise after a forest week", "packing light for long walks",
    "streams, wind and brush on paper", "painted from real journeys", "rain ruining the plan",
    "a mountain homestay first look"] },
  { id: "char-024", short: "Pak Sarto", angle: "patient jamu seller whose warmth carries decades of recipes", topics: [
    "a jamu herbal bundle", "herbs that keep brewing", "the recipe from 1962",
    "pushing the jamu cart at dawn", "modern detox drink claims", "turmeric, tamarind and patience",
    "mortar grinding and glass clinks", "forty years, one cart", "rain on market day",
    "a bottled batch first look"] },
  { id: "char-025", short: "Pixel", angle: "cheeky smartphone narrating digital life from inside", topics: [
    "a data-plan flash bundle", "notifications that never sleep", "the hidden settings menu",
    "one-percent battery panic", "phones from 2010", "storage explained without jargon",
    "typing taps and charge clicks", "from factory floor to your pocket", "a dying battery at the worst time",
    "my new chip first look"] },
  { id: "char-026", short: "Blip", angle: "hype sneaker that treats every street like a runway", topics: [
    "a sneaker drop day-one code", "laces that retie forever", "the sample that never released",
    "game day from the sidelines", "walking-on-clouds claims", "cushioning tech explained",
    "squeaks, box opens and lace zips", "designed on the court", "sore feet after long days",
    "the prototype pair first look"] },
  { id: "char-027", short: "Kopi", angle: "sleepy-then-bright mug whose wit powers every morning", topics: [
    "a morning-brew subscription", "refills that never end", "the bean from the forbidden shelf",
    "waking up as a coffee mug", "decaf emergencies", "brew ratios in sixty seconds",
    "pours, slurps and cafe hum", "every mug has a first morning", "Monday without coffee",
    "single-origin beans first look"] },
  { id: "char-028", short: "Vera", angle: "dramatic, chatty houseplant who monitors the whole house", topics: [
    "a plant-care starter bundle", "water drops that keep falling", "the leaf that moved at night",
    "a week on the windowsill", "plant-parent hack videos", "yellow leaves decoded",
    "misting, soil and unpotting", "from one cutting to a jungle", "the droopy Monday leaves",
    "a bigger pot first look"] },
  { id: "char-029", short: "Tano", angle: "earnest, clumsy clay boy who tries until it works", topics: [
    "a craft-kit bundle deal", "clay that reshapes forever", "the missing clay piece",
    "a clumsy day made right", "my very first animation", "stop-motion in three steps",
    "squishing, tapping and molding", "handmade with fingerprints showing", "the wobbly table",
    "a clay friend first look"] },
  { id: "char-030", short: "Ki Purwa", angle: "mesmeric dalang whose shadow stories carry heritage", topics: [
    "a heritage craft patron package", "the shadow play that never ends", "the untold chapter of the epic",
    "one night behind the kelir screen", "modern retellings of the epic", "why the dalang voices everyone",
    "kecek taps and distant gamelan", "a lineage of shadow storytellers", "the lamp that flickered",
    "a restored wayang set first look"] },
  { id: "char-id-01", short: "Mbak Rani", angle: "cheerful friend-next-door creator championing local products", topics: [
    "a local skincare flash deal", "an outfit mix-and-match that loops", "the mystery local-brand package",
    "a full day of errands in the city", "viral local-product claims", "the right skincare order",
    "tiny local-brand package sounds", "from a casual try to a ritual", "glowing on a tight budget",
    "a local lipstick haul first look"] },
  { id: "char-id-02", short: "Mas Bayu", angle: "confident, clear presenter who owns the live segment", topics: [
    "an online-shop mega-sale segment", "promo banners that cycle forever", "the guest who never arrived",
    "going live with sixty seconds left", "classic TV commercials", "speaking clearly on camera",
    "studio cues and paper shuffles", "from radio intern to prime time", "the script change mid-show",
    "the revamped studio first look"] },
  { id: "char-id-03", short: "Bu Sari", angle: "warm, practical homemaker who stretches every rupiah", topics: [
    "a groceries-app discount day", "laundry that folds itself", "grandma's recipe card",
    "market morning before the rush", "price-increase memes", "meal prep for a whole week",
    "washing rice, chopping, kettle hum", "our little family shop", "surprise guests in one hour",
    "a new rice cooker first look"] },
  { id: "char-id-04", short: "Dika", angle: "fast, funny student turning campus life into comedy", topics: [
    "a student-budget bundle", "instant noodles forever", "the group-project betrayal",
    "surviving thesis-defense week", "my old exam answers", "speed-reading that actually works",
    "keyboard, eraser and dorm rain", "from dropout fear to dean's list", "making the monthly budget last",
    "a secondhand laptop first look"] }
];

/* =========================================================
   BUILDER
   ========================================================= */
const SMALL = new Set(["a", "an", "the", "of", "for", "in", "on", "at", "to", "and", "with", "vs", "into", "from"]);
function titleCase(s) {
  let t = s.replace(/^(a|an|the)\s+/i, "");
  t = t.split(" ").map((w, i) => (i > 0 && SMALL.has(w.toLowerCase())) ? w.toLowerCase()
    : w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  return t.charAt(0).toUpperCase() + t.slice(1);
}
const fill = (tpl, topic, charName) => tpl
  .replace(/\{topic\}/g, topic)
  .replace(/\{char\}/g, charName);

function build() {
  const items = [];
  const records = [];
  const seenId = new Set(), seenName = new Set();

  PERSONAS.forEach((p, pi) => {
    if (p.topics.length !== FMT_ORDER.length)
      throw new Error(p.id + ": topics = " + p.topics.length + ", harus " + FMT_ORDER.length);
    FMT_ORDER.forEach((k, fi) => {
      const f = FMT[k];
      const topic = p.topics[fi];
      const id = "story-" + p.id.slice(5) + "-" + k;   // char-001 -> story-001-hs ; char-id-01 -> story-id-01-hs
      const name = f.short + ": " + titleCase(topic) + " (" + p.short + ")";
      if (seenId.has(id)) throw new Error("ID duplikat: " + id);
      if (seenName.has(name)) throw new Error("Nama duplikat: " + name);
      seenId.add(id); seenName.add(name);
      records.push({ id, category: f.cat, format: k, characterId: p.id, charShort: p.short, topic });

      const hook = f.hooks[pi % f.hooks.length].replace(/\{topic\}/g, topic).replace(/\{char\}/g, p.short);
      const narrative =
        "Told in " + p.short + "'s voice — " + p.angle + ". " + f.beats +
        " Anchor every beat on " + topic + ".";
      const scenes = f.scenes.map(([t, d]) => ({ title: t, description: fill(d, topic, p.short) }));
      const objective = fill(f.obj, topic, p.short);
      const ending = fill(f.ending, topic, p.short);

      items.push({
        id,
        type: "stories",
        name,
        category: f.cat,
        subcategory: f.sub,
        description: f.label + " format tailored to " + p.short + ": " + topic + ".",
        thumbnail: "assets/library/stories/" + id + ".svg",
        referenceAssets: [],
        tags: [...f.tags, "for:" + p.id, "persona:" + p.category, "story-pack-01"],
        prompt: {
          base: "Story guidance: " + f.flow + ". Anchor the topic on " + topic +
                ". Presenter fit: " + p.short + " — " + p.angle + ".",
          consistency: ""
        },
        status: "active",
        source: "builtin",
        parent: null,
        isFavorite: false,
        version: "1.0",
        usageCount: 0,
        lastUsedAt: null,
        createdAt: STAMP,
        updatedAt: STAMP,
        data: {
          objective,
          hook,
          narrative,
          sceneSequence: scenes,
          emotionalDirection: f.emo,
          ending,
          duration: f.dur,
          platforms: [...f.plats],
          extra: { characterId: p.id, format: k, personaAngle: p.angle,
                   durationSeconds: (f.dur.match(/(\d+)–(\d+)/) || []).slice(1).map(Number) }
        }
      });
    });
  });
  return { items, records };
}

/* =========================================================
   EMIT — seed pack mandiri (pola seed pack lain)
   ========================================================= */
function emit(items) {
  const body = items.map(it => "    " + JSON.stringify(it)).join(",\n");
  const js = `/* =========================================================
   WOKAI STORY PACK 01 — Per-Character Collection
   ---------------------------------------------------------
   34 karakter x 10 format = ${items.length} story template.
   Setiap karakter mendapat satu template di tiap kategori
   story (advertising, entertainment, mystery, emotional,
   review, education, documentary, product-story,
   problem-solution, unboxing). Topik per karakter ditulis
   tangan; struktur scene dari 10 blueprint format berbeda
   (micro hard-sell, loop, cliffhanger series, POV, reaction,
   micro lesson, silent process, brand story, relatable fix,
   first look).

   Digenerate otomatis oleh tools/gen-story-pack.js —
   JANGAN disunting manual. Regenerasi:
     node tools/gen-story-pack.js

   Muat SETELAH library.js (init berjalan pada
   DOMContentLoaded, seed tetap ikut ditawarkan):
     <script src="assets/js/wokai-seed-story-pack-01.js"></script>

   Mekanisme seededIds library.js tetap berlaku. Thumbnail =
   kartu SVG prosedural per item:
   assets/library/stories/<id>.svg (digenerate oleh
   tools/gen-story-thumbs.js).
   Pairing karakter tersimpan di data.extra.characterId dan
   tag "for:<charId>" — tidak ada referensi ID di prompt.
   ========================================================= */
(function () {
  "use strict";

  var STAMP = "${STAMP}";

  var ITEMS = [
${body}
  ];

  /* Satu sumber seed: window.WOKAI_SEED_DATA (array hidup dari library.js). */
  try {
    if (typeof window !== "undefined" && Array.isArray(window.WOKAI_SEED_DATA)) {
      ITEMS.forEach(function (it) { window.WOKAI_SEED_DATA.push(it); });
    } else if (typeof console !== "undefined") {
      console.warn("WOKAI Story Pack: seed source not found — load after library.js.");
    }
  } catch (error) {
    if (typeof console !== "undefined") console.warn("WOKAI Story Pack: could not attach.", error);
  }

  /* Registri pack: metadata komersial + stempel tier/packId pada item. */
  if (window.WOKAIPacks) {
    WOKAIPacks.register({
      id: "story-pack-01",
      name: "Story Pack 01 — Per-Character Collection",
      kind: "library",
      tier: "free",
      version: "1.0.0",
      itemCount: ITEMS.length
    });
    WOKAIPacks.stampFor("story-pack-01", ITEMS);
  }

  window.WOKAI_STORY_PACK_01 = ITEMS;
})();
`;
  fs.writeFileSync(OUT, js);
  return js.length;
}

/* ---------- main ---------- */
function main() {
  const { items, records } = build();
  const bytes = emit(items);
  fs.writeFileSync(path.join(__dirname, "story-pack-data.json"),
    JSON.stringify(records, null, 1));

  /* statistik */
  const perCat = {}, perFmt = {}, perChar = {};
  items.forEach(it => {
    perCat[it.category] = (perCat[it.category] || 0) + 1;
    perFmt[it.data.extra.format] = (perFmt[it.data.extra.format] || 0) + 1;
    perChar[it.data.extra.characterId] = (perChar[it.data.extra.characterId] || 0) + 1;
  });
  console.log("Item          : " + items.length);
  console.log("Sidecar       : tools/story-pack-data.json (" + records.length + " rekaman untuk gen-story-thumbs)");
  console.log("Ukuran output : " + (bytes / 1024).toFixed(0) + " KB -> " + path.relative(process.cwd(), OUT));
  console.log("Per kategori  : " + JSON.stringify(perCat));
  console.log("Per format    : " + JSON.stringify(perFmt));
  console.log("Per karakter  : " + Object.keys(perChar).length + " karakter, semua " +
    (Object.values(perChar).every(n => n === FMT_ORDER.length) ? "10/10 OK" : "TIDAK MERATA!"));
}

main();
