/* ---------------------------------------------------------------------------
   PORTFOLIO DATA
   ---------------------------------------------------------------------------
   This is the only file you need to edit to change the site's content.

   Each project looks like this:

     {
       id:       "unique-slug",              // used in the URL (#unique-slug)
       title:    "what the project is",
       client:   "Client or brand name",
       category: "Email",                    // ONE of the CATEGORIES below
       tags:     ["Email", "Campaign"],      // AS MANY as you like
       year:     "2025",                     // optional, delete if unknown
       summary:  "one or two sentences.",
       images:   ["2-10", "2-5"]             // file names in assets/full + assets/thumb
     }

   Every project gets the same size tile, three across. The order on the page
   is the order in this file. Move a block up to push that project higher.

   A project can also carry motion instead of, or alongside, stills:

       videos: ["mo-01", "mo-02"]

   Each name maps to three files the ingest script writes for you:
       assets/video/<name>.mp4     the piece, played in the preview sheet
       assets/preview/<name>.mp4   a short silent loop, played on tile hover
       assets/poster/<name>.webp   the still frame used on the tile

   To add a tag, type it into a project's `tags` array. A tag becomes a filter
   once three projects share it; below that it still shows on the project and
   stays clickable from the preview sheet.
--------------------------------------------------------------------------- */

/* AI is an overlapping filter. A project appears under it when its category
   is "AI" or when it carries `isAI: true`, which is how an AI-assisted piece
   in another discipline joins the filter without leaving its own category.
   The flag is never inferred from the "AI" tag: that tag also marks work made
   for AI companies, which is a client sector, not a production method. */

const SITE = {
  name: "Luis Moreno",
  role: "production designer & graphic designer",
  location: "San Pedro Garza García, Nuevo León, México",
  issue: "Selected work · 2025–2026",

  /* The cover. `headline` runs at full editorial scale, `support` is the one
     line under it. The art beside them is drawn in CSS, not from the archive. */
  headline: "Design at production scale.",
  support: "Brand-consistent creative built across formats, channels and campaigns.",

  email: "moreno.luisrz@gmail.com",
  links: [
    // Delete any line you don't want shown, or add another.
    { label: "email", url: "mailto:moreno.luisrz@gmail.com" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/luismorenorz/" }
  ],

  /* The About section. The first line is the big statement. */
  statement: "I turn brand systems into ready-to-launch work.",
  about: [
    "I work at production scale: high volumes of campaign creative that has to ship on time, on brand and at the right spec. Most weeks that means taking one idea and carrying it across placements, sizes and channels without letting it drift.",
    "I design inside brand systems I did not write. That is the craft of it. Reading a system well enough to extend it, deciding what a layout does when the copy doubles in length, and knowing which rules bend and which ones hold.",
    "The work runs from paid social and email through to print dielines, retail specs and packaging, plus motion and AI-assisted workflows where they earn their place. A lot of it is bilingual, which changes every line break. All of it is built to be handed off and produced, not just presented."
  ],

  /* The capability matrix. Each row: label, what it means, and a preview
     drawn from real work. AI sits last and deliberately reads lighter. */
  capabilities: [
    ["Campaign production", "One idea carried across every placement a launch needs.", "156-113", "image"],
    ["Paid social & display", "Feed, story and banner sets, resized and re-cropped per platform.", "156-100", "image"],
    ["Motion graphics", "Animated heroes, shoppable spots and campaign cuts.", "rove-heroes-01", "poster"],
    ["Email design", "Lifecycle and promotional email, built for the clients that break things.", "2-10", "image"],
    ["Retail & print", "Displays, cooler wraps and shelf blades, render through to dielines.", "171-31", "image"],
    ["Packaging", "Cartons, sleeves and spec sheets ready for a printer.", "156-40", "image"],
    ["Presentation design", "Pitch and capability decks with data slides that stay readable.", "213-33", "image"],
    ["Web & landing pages", "Responsive pages built around one clear first step.", "3-41", "image"],
    ["Brand-system execution", "Extending an identity across the applications that prove it holds.", "3-17-03", "image"],
    ["Bilingual adaptation", "EN/FR layouts where every line length changes.", "156-50", "image"],
    ["AI-assisted workflows", "Generated film and image-to-video, used where it earns its place.", "generac-ai-film-02", "poster"]
  ]
};

// Order here is the order of the filter bar.
const CATEGORIES = [
  "Email",
  "Advertising",
  "Motion",
  "AI",
  "Social",
  "Retail",
  "Packaging",
  "Web & UI",
  "Branding",
  "Presentations"
];

const PROJECTS_ALL = [
  /* ------------------------------- EMAIL ------------------------------- */
  {
    id: "rove-campaigns",
    title: "cannabis lifestyle email campaigns",
    client: "Rove",
    category: "Email",
    tags: ["Email", "Campaign", "Art Direction", "Cannabis", "Ecommerce"],
    year: "2025",
    summary:
      "six promotional emails for a cannabis brand, through to the October Breast Cancer Awareness edition.",
    images: ["2-5", "2-6", "2-8", "2-9", "140-33", "140-34"]
  },
  {
    id: "rove-education",
    title: "product education emails",
    client: "Rove",
    category: "Email",
    tags: ["Email", "Art Direction", "Cannabis", "Editorial"],
    year: "2025",
    summary:
      "four long-form emails on how the products work, covering sleep, muscle recovery and the Drink Loud line. illustration carries the layout instead of product photography.",
    images: ["18-4", "2-7", "140-32", "2-11"]
  },
  {
    id: "songer-lifecycle",
    title: "lifecycle emails for a music creator app",
    client: "Songer",
    category: "Email",
    tags: ["Email", "Campaign", "Tech", "App"],
    year: "2025",
    summary:
      "six lifecycle emails for a songwriting app. the set runs from a creator-type quiz through testimonial layouts to countdown sales on credit packs.",
    images: ["140-31", "140-30", "18-917", "18-918", "18-920", "18-919"]
  },
  {
    id: "compressionsale-emails",
    title: "compression wear email program",
    client: "CompressionSale",
    category: "Email",
    tags: ["Email", "Campaign", "Ecommerce", "Health"],
    year: "2025",
    summary:
      "four emails for a medical compression retailer, mixing sale pushes with product education, including the JOBST Comfort Collection launch.",
    images: ["2-12", "2-13", "2-14", "18-921"]
  },
  {
    id: "ff-emails",
    title: "Finding Ferdinand email campaigns",
    client: "Finding Ferdinand",
    category: "Email",
    tags: ["Email", "Beauty", "Cosmetics", "Ecommerce", "Email Production"],
    year: "2026",
    summary:
      "fourteen campaign emails for a New York lip-colour brand, from Spring's Softest Shade and the Black Lip Balm story through Mother's Day, two restocks, balm and gloss pairings, a Pride edit, National Lipstick Day and National Kiss & Make Up Day. beauty crops carry the hero, product rows carry the shade story.",
    images: [
      "ff-emails-01", "ff-emails-02", "ff-emails-03", "ff-emails-04",
      "ff-emails-05", "ff-emails-06", "ff-emails-07", "ff-emails-08",
      "ff-emails-09", "ff-emails-10", "ff-emails-11", "ff-emails-12",
      "ff-emails-13", "ff-emails-14"
    ]
  },
  {
    id: "puregenius-emails",
    title: "Pure Genius email campaigns",
    client: "Pure Genius",
    category: "Email",
    tags: ["Email", "Wellness", "Supplements", "Ecommerce", "Email Production"],
    year: "2026",
    summary:
      "sixteen emails for a protein and fiber shot: the Green Apple flavour drop, a back-in-stock send, a first-order welcome, the Protein + Fiber early-access launch, bundle building, a subscribe-and-save flash sale, the brand story, a GLP-1 education send, a comparison against powders, site-abandonment and subscriber order updates.",
    images: [
      "puregenius-emails-15", "puregenius-emails-16", "puregenius-emails-01", "puregenius-emails-02", "puregenius-emails-03", "puregenius-emails-04",
      "puregenius-emails-05", "puregenius-emails-06", "puregenius-emails-07", "puregenius-emails-08",
      "puregenius-emails-09", "puregenius-emails-10", "puregenius-emails-11", "puregenius-emails-12",
      "puregenius-emails-13", "puregenius-emails-14"
    ]
  },
  {
    id: "snow-emails",
    title: "SNOW email campaigns",
    client: "SNOW",
    category: "Email",
    tags: ["Email", "Beauty", "Oral Care", "Ecommerce", "Email Production"],
    year: "2026",
    summary:
      "seven campaign emails for a teeth-whitening brand: the Cyber Monday last call, a Black Friday subscribe-and-save offer, a best-sellers spotlight, a back-to-school send, an extra-strength results email, a 48-hour BOGO strip flash and a VIP early-access invite. close beauty portraits do the selling; the product sits underneath.",
    images: [
      "snow-emails-06", "snow-emails-07", "snow-emails-01", "snow-emails-02", "snow-emails-03",
      "snow-emails-04", "snow-emails-05"
    ]
  },
  {
    id: "oneoff-emails",
    title: "single-send email designs",
    client: "various",
    category: "Email",
    tags: ["Email", "Art Direction", "Ecommerce", "Email Production"],
    year: "2026",
    summary:
      "five standalone emails outside the larger programs: a Black Friday early-access send for a fashion label, a post-purchase upsell for a luxury tableware retailer, a spring tailoring send for a menswear house, a hydration launch and a sun-care welcome offer.",
    images: [
      "oneoff-emails-05", "oneoff-emails-06", "oneoff-emails-01", "oneoff-emails-02", "oneoff-emails-04"
    ]
  },
  {
    id: "kauai-emails",
    title: "Kauai Gourmet Nuts holiday emails",
    client: "Kauai Gourmet Nuts",
    category: "Email",
    tags: ["Email", "Campaign", "Food & Beverage", "Ecommerce", "Email Production"],
    year: "2026",
    summary:
      "three holiday emails for a Hawaiian snack brand: the whole crispy lineup in one box, a coupon race and a gingerbread flavour send. illustration and product cut-outs keep the tone playful.",
    images: ["kauai-emails-01", "kauai-emails-02", "kauai-emails-03"]
  },
  {
    id: "unicorn-emails",
    title: "Unicorn Snot holiday emails",
    client: "Unicorn Snot",
    category: "Email",
    tags: ["Email", "Campaign", "Beauty", "Ecommerce", "Email Production"],
    year: "2026",
    summary:
      "two holiday sends for a body-glitter brand: a sparkle gift guide and an early-access reminder.",
    images: ["unicorn-emails-01", "unicorn-emails-02"]
  },
  {
    id: "ahualoa-emails",
    title: "Ahualoa Family Farms emails",
    client: "Ahualoa Family Farms",
    category: "Email",
    tags: ["Email", "Campaign", "Food & Beverage", "Ecommerce", "Email Production"],
    year: "2026",
    summary:
      "two emails for a Hawaiian macadamia farm, built around gifting and the buttery crunch of the nuts.",
    images: ["ahualoa-emails-01", "ahualoa-emails-02"]
  },
  {
    id: "milano-emails",
    title: "Milano Collection salon emails",
    client: "Milano Collection",
    category: "Email",
    tags: ["Email", "Campaign", "Beauty", "Editorial", "Email Production"],
    year: "2026",
    summary:
      "three emails for a salon group: a holiday self-care send, a holiday gift guide and the one-year anniversary of the Brooklyn showroom.",
    images: ["milano-emails-01", "milano-emails-02", "oneoff-emails-03"]
  },
  {
    id: "nole-emails",
    title: "NOLÉ hair care emails",
    client: "NOLÉ",
    category: "Email",
    tags: ["Email", "Campaign", "Beauty", "CPG", "Email Production"],
    year: "2026",
    summary:
      "two emails for a natural hair care line: Shampoo Day as self-care and a Hispanic Heritage Month send on the brand's Guatemalan roots.",
    images: ["nole-emails-01", "nole-emails-02"]
  },
  {
    id: "c365-emails",
    title: "365 Collective emails",
    client: "365 Collective",
    category: "Email",
    tags: ["Email", "Campaign", "Fashion", "Ecommerce", "Email Production"],
    year: "2026",
    summary:
      "three campaign emails for a women's apparel label: The Scoop newsletter, a styling send and a summer Cucumber Rosé Spritz edit.",
    images: ["c365-emails-01", "c365-emails-02", "c365-emails-03"]
  },

  {
    id: "golden-hour-hemp",
    title: "wholesale promo emails",
    client: "Golden Hour Hemp",
    category: "Email",
    tags: ["Email", "Campaign", "Cannabis", "B2B", "Illustration"],
    year: "2025",
    summary:
      "two deal emails for a hemp wholesaler: Wax Wednesday and the Moonrocks & Snowballs launch.",
    images: ["2-16", "2-18"]
  },
  {
    id: "sports-edit",
    title: "running launch emails",
    client: "The Sports Edit",
    category: "Email",
    tags: ["Email", "Campaign", "Sports", "Ecommerce"],
    year: "2025",
    summary:
      "product-drop emails for a running retailer, covering the HOKA Challenger 8 launch and the Saucony Hurricane 24.",
    images: ["2-4", "450-34", "450-35"]
  },
  {
    id: "alpha-lion-emails",
    title: "supplement email campaigns",
    client: "Alpha Lion",
    category: "Email",
    tags: ["Email", "Campaign", "Supplements", "Fitness"],
    year: "2025",
    summary:
      "welcome-flow and product emails for a sports supplement brand. dark, high-contrast layout throughout.",
    images: ["137-1475", "137-1476"]
  },
  {
    id: "bbqguys",
    title: "welcome and lifecycle emails",
    client: "BBQGuys",
    category: "Email",
    tags: ["Email", "Ecommerce", "Home"],
    year: "2025",
    summary:
      "onboarding emails introducing an outdoor living retailer and its kitchen range.",
    images: ["2-22"]
  },
  {
    id: "capri-tools",
    title: "tool brand emails",
    client: "Capri Tools",
    category: "Email",
    tags: ["Email", "Ecommerce", "Tools", "B2B"],
    year: "2025",
    summary:
      "welcome and product emails for a hand tool brand, set in heavy industrial type.",
    images: ["2-20", "2-21"]
  },
  {
    id: "organic-india",
    title: "loyalty reward email",
    client: "Organic India",
    category: "Email",
    tags: ["Email", "Wellness", "CPG"],
    year: "2025",
    summary: "loyalty offer email for a herbal supplement brand, live for three days.",
    images: ["2-19"]
  },
  {
    id: "cheers-health",
    title: "editorial wellness email",
    client: "Cheers",
    category: "Email",
    tags: ["Email", "Wellness", "Editorial"],
    year: "2025",
    summary: "long-form email on sleep and alcohol, written to read like an article rather than a promo.",
    images: ["179-30"]
  },
  {
    id: "ben-bridge",
    title: "new arrivals email",
    client: "Ben Bridge Jeweler",
    category: "Email",
    tags: ["Email", "Jewelry", "Luxury", "Editorial"],
    year: "2025",
    summary: "new arrivals email for a fine jewelry retailer: type on white above a single product shot, with the hero animated.",
    images: ["18-2"],
    videos: ["ben-bridge-01"]
  },

  /* ---------------------------- ADVERTISING ---------------------------- */
  {
    id: "argento-bf-ads",
    title: "il'argento Black Friday campaign",
    client: "il'argento",
    category: "Advertising",
    tags: ["Advertising", "Paid Social", "Campaign", "Luxury", "Ecommerce"],
    year: "2026",
    summary:
      "seventeen 4:5 paid-social frames for a luxury tableware retailer's Black Friday: statics and swipe-through carousels carrying 20% off sitewide through silver, glassware, flatware, hosting and gifting, in a studio set and a second run built on the client's own product photography.",
    images: ["argento-bf-01", "argento-bf-02", "argento-bf-03", "argento-bf-04", "argento-bf-05", "argento-bf-06", "argento-bf-07", "argento-bf-08", "argento-bf-09", "argento-bf-10", "argento-bf-11", "argento-bf-12", "argento-bf-13", "argento-bf-14", "argento-bf-15", "argento-bf-16", "argento-bf-17"]
  },
  {
    id: "argento-seasonal-ads",
    title: "il'argento holiday & father's day ads",
    client: "il'argento",
    category: "Advertising",
    tags: ["Advertising", "Paid Social", "Campaign", "Luxury", "Ecommerce"],
    year: "2026",
    summary:
      "nine 4:5 gifting ads beyond Black Friday: a deep-green holiday set built around the table, the knife set and candlelight, and a Father's Day run for the host, the collector and the man who sets the bar.",
    images: ["argento-hol-01", "argento-hol-02", "argento-hol-03", "argento-hol-04", "argento-fd-01", "argento-fd-02", "argento-fd-03", "argento-fd-04", "argento-fd-05"]
  },
  {
    id: "ananda-ads",
    title: "body contouring ads",
    client: "Ananda Beauty Spot",
    category: "Advertising",
    tags: ["Advertising", "Paid Social", "Spanish", "Beauty", "Wellness", "Lead Generation"],
    year: "2026",
    summary:
      "twenty 4:5 spanish-language ads for a body contouring studio in Monclova, across two campaigns: a lilac launch set with treatment imagery and client testimonials, and a December run that freezes 2026 prices with package offers, a countdown and a last-day push.",
    images: ["ananda-ad-01", "ananda-ad-02", "ananda-ad-03", "ananda-ad-04", "ananda-ad-05", "ananda-ad-06", "ananda-ad-07", "ananda-ad-08", "ananda-ad-09", "ananda-ad-10", "ananda-ad-11", "ananda-ad-12", "ananda-ad-13", "ananda-ad-14", "ananda-ad-15", "ananda-ad-16", "ananda-ad-17", "ananda-ad-18", "ananda-ad-19", "ananda-ad-20"]
  },
  {
    id: "cristalina-ads",
    title: "swimwear paid social",
    client: "Cristalina Swimwear",
    category: "Advertising",
    tags: ["Advertising", "Paid Social", "Fashion", "Ecommerce", "Campaign"],
    year: "2026",
    summary:
      "fourteen paid-social frames for a Miami swimwear label: The Winter Edit in 4:5, editorial layouts selling a swim season that starts in November, plus 3:4 matching-outfit ads that pair each look with the pieces to shop, for Black Friday and December.",
    images: ["cristalina-ad-01", "cristalina-ad-02", "cristalina-ad-03", "cristalina-ad-04", "cristalina-ad-05", "cristalina-ad-06", "cristalina-ad-07", "cristalina-ad-08", "cristalina-ad-09", "cristalina-ad-10", "cristalina-ad-11", "cristalina-ad-12", "cristalina-ad-13", "cristalina-ad-14"]
  },
  {
    id: "cubitt-ads",
    title: "smartwatch ads",
    client: "Cubitt",
    category: "Advertising",
    tags: ["Advertising", "Paid Social", "Tech", "Ecommerce", "Campaign"],
    year: "2026",
    summary:
      "fourteen paid-social frames for a smartwatch brand: 4:5 price-led product ads and lifestyle cuts for kids' and adult lines, plus a 3:4 Labor Day sitewide sale that bundles watches, earbuds and tumblers.",
    images: ["cubitt-ad-01", "cubitt-ad-02", "cubitt-ad-03", "cubitt-ad-04", "cubitt-ad-05", "cubitt-ad-06", "cubitt-ad-07", "cubitt-ad-08", "cubitt-ad-09", "cubitt-ad-10", "cubitt-ad-11", "cubitt-ad-12", "cubitt-ad-14", "cubitt-ad-15"]
  },
  {
    id: "gsc-seasonal-ads",
    title: "storm season & holiday generator ads",
    client: "Generator Supercenter",
    category: "Advertising",
    tags: ["Advertising", "Paid Social", "Lead Generation", "Home Services", "Seasonal"],
    year: "2026",
    summary:
      "eleven 4:5 lead-generation ads for a South Florida Generac dealer across the year: Black Friday, hurricane-season urgency that sells installation slots before crews book out, and Christmas, Hanukkah and holiday savings.",
    images: ["gsc-ad-01", "gsc-ad-04", "gsc-ad-06", "gsc-ad-07", "gsc-ad-08", "gsc-ad-09", "gsc-ad-10", "gsc-ad-11", "gsc-ad-12", "gsc-ad-15", "gsc-ad-18"]
  },
  {
    id: "coastal-ads",
    title: "synthetic turf ads",
    client: "Coastal Synthetic Turf",
    category: "Advertising",
    tags: ["Advertising", "Paid Social", "Lead Generation", "Home Services", "Spanish"],
    year: "2026",
    summary:
      "thirteen paid-social frames for a Florida synthetic turf installer: pets and mud, evening yards, putting greens, five-reasons lists, city quote ads with local numbers, and a 1:1 spanish-language set for sister brand Top Turf.",
    images: ["coastal-ad-01", "coastal-ad-03", "coastal-ad-05", "coastal-ad-08", "coastal-ad-09", "coastal-city-01", "coastal-city-02", "coastal-r1-01", "coastal-r1-02", "coastal-r1-03", "topturf-01", "topturf-02", "topturf-03"]
  },
  {
    id: "c365-bf-ads",
    title: "365 Collective Black Friday ads",
    client: "365 Collective",
    category: "Advertising",
    tags: ["Advertising", "Paid Social", "Campaign", "Fashion", "Ecommerce"],
    year: "2026",
    summary:
      "four 4:5 paid-social frames for a women's apparel label's Black Friday, each pairing 20% off and a free tote with a night-in story.",
    images: ["c365-bf-01", "c365-bf-02", "c365-bf-03", "c365-bf-04"]
  },
  {
    id: "generac-dealer-ads",
    title: "home standby generator offers",
    client: "Generator Supercenter",
    category: "Advertising",
    tags: ["Advertising", "Paid Social", "Lead Generation", "Home Services"],
    year: "2026",
    summary:
      "five 4:5 lead-generation ads for a Generac dealer: a free EV charger with installation, financing from $189 a month, replacement and new-install savings, and a Black Friday offer.",
    images: ["generac-dealer-01", "generac-dealer-02", "generac-dealer-03", "generac-dealer-04", "generac-dealer-05"]
  },
  {
    id: "eq-gut1-ads",
    title: "Gut 1 paid social",
    client: "equilibri-o",
    category: "Advertising",
    tags: ["Advertising", "Paid Social", "Wellness", "Supplements", "CPG"],
    year: "2026",
    summary:
      "five 4:5 ads for a gut-health supplement made for people on GLP-1 medication: the ritual, the five-in-one comparison and the one-scoop promise.",
    images: ["eq-gut1-ads-01", "eq-gut1-ads-02", "eq-gut1-ads-03", "eq-gut1-ads-04", "eq-gut1-ads-05"]
  },
  {
    id: "spartan-watch-bands",
    title: "Apple Watch band campaign",
    client: "Spartan",
    category: "Advertising",
    tags: ["Advertising", "Art Direction", "Product Photography", "Accessories", "Ecommerce"],
    year: "2025",
    summary:
      "eight paid social and display assets for premium Apple Watch bands, all running the line \"when the occasion calls for something sharper\".",
    images: ["156-100", "156-101", "156-102", "156-103", "156-104", "156-97", "156-98", "156-99"]
  },
  {
    id: "vysen",
    title: "Vysen paid social campaigns",
    client: "Vysen",
    category: "Advertising",
    tags: ["Advertising", "Paid Social", "Eyewear", "AI-Assisted", "Beauty", "Campaign Production"],
    year: "2026",
    isAI: true,
    summary:
      "thirty-three 4:5 paid-social frames for an Italian-made eyewear brand, across four campaigns: The Boss, the fall collection, winter and summer. each campaign runs several compositions, portrait-led and product-only, so every line ships with more than one creative to test. The Boss was shot as editorial portraits; fall, winter and summer were built with ai-assisted imagery.",
    images: [
      "vysen-boss-01", "vysen-boss-02", "vysen-boss-03", "vysen-boss-04",
      "vysen-boss-05", "vysen-boss-06",
      "vysen-fall-01", "vysen-fall-02", "vysen-fall-03", "vysen-fall-04",
      "vysen-fall-05", "vysen-fall-06", "vysen-fall-07", "vysen-fall-08",
      "vysen-winter-01", "vysen-winter-02", "vysen-winter-03", "vysen-winter-04",
      "vysen-winter-05",
      "vysen-summer-01", "vysen-summer-02", "vysen-summer-03", "vysen-summer-04",
      "vysen-summer-06", "vysen-summer-07", "vysen-summer-08", "vysen-summer-10",
      "vysen-summer-11", "vysen-summer-12", "vysen-summer-13", "vysen-summer-14",
      "vysen-summer-15", "vysen-summer-16"
    ]
  },
  {
    id: "equilibrio-gut1",
    title: "Gut 1 ai product imagery",
    client: "equilibri-o",
    category: "Advertising",
    tags: ["Advertising", "AI-Assisted", "Product Imagery", "Wellness", "Supplements"],
    year: "2026",
    isAI: true,
    summary:
      "twelve ai-assisted product images for a gut-health supplement tub: studio shots on plinths, flat lays, stacked and grouped packs, and in-home lifestyle frames. one sage palette holds the whole library together.",
    images: [
      "equilibrio-gut1-01", "equilibrio-gut1-02", "equilibrio-gut1-03", "equilibrio-gut1-04", "equilibrio-gut1-07", "equilibrio-gut1-08",
      "equilibrio-gut1-09", "equilibrio-gut1-10", "equilibrio-gut1-11",
      "equilibrio-gut1-13", "equilibrio-gut1-14", "equilibrio-gut1-15"
    ]
  },
  {
    id: "greenhouse-smoothies",
    title: "smoothie launch carousel",
    client: "Greenhouse",
    category: "Advertising",
    tags: ["Advertising", "Social", "Carousel", "CPG", "Food & Beverage"],
    year: "2025",
    summary:
      "six-slide carousel launching an organic smoothie line, opening on the brand claim and then one slide per flavour.",
    images: ["156-113", "156-112", "156-114", "156-115", "156-116", "156-117"]
  },
  {
    id: "greenhouse-promos",
    title: "subscribe & save promo assets",
    client: "Greenhouse",
    category: "Advertising",
    tags: ["Advertising", "Ecommerce", "Banner", "CPG", "Food & Beverage"],
    year: "2026",
    summary:
      "subscription and sitewide-discount promos for social.",
    images: ["156-105", "156-108"]
  },
  {
    id: "greenhouse-immunity",
    title: "Defend The Day digital assets",
    client: "Greenhouse",
    category: "Advertising",
    tags: ["Advertising", "Retail", "Campaign", "CPG", "Food & Beverage"],
    year: "2025",
    summary:
      "digital assets for the Defend The Day ginger-shot platform, including a gifting push and a shelf blade for retail.",
    images: ["156-96", "156-107", "156-111"]
  },
  {
    id: "generac-ads",
    title: "home standby generator ads",
    client: "Generator Supercenter",
    category: "Advertising",
    tags: ["Advertising", "Paid Social", "Home Services", "Lead Generation"],
    year: "2025",
    summary:
      "Black Friday and extended-warranty ads for a Generac dealer, pitched at homeowners heading into storm season.",
    images: ["98-419", "98-420", "98-421", "98-422", "98-423"]
  },
  {
    id: "cuddle-sale",
    title: "days of cuddle sale",
    client: "custom blanket brand",
    category: "Advertising",
    tags: ["Advertising", "Ecommerce", "Home", "Seasonal"],
    year: "2025",
    summary:
      "Black Friday campaign for monogrammed blankets: one offer, four story-format cuts.",
    images: ["98-424", "98-425", "98-426", "98-427"]
  },

  /* ------------------------------- MOTION ------------------------------- */
  {
    id: "gh-campaign-video",
    title: "product and campaign video",
    client: "Greenhouse",
    category: "Motion",
    tags: ["Motion", "Advertising", "CPG", "Food & Beverage", "Paid Social"],
    year: "2025",
    summary:
      "seven cuts for a juice and protein brand across vertical, square and widescreen: the microplastics explainer, the Green Ritual banner, a Union Station screen, an Instacart shoppable spot.",
    videos: ["gh-campaign-video-01", "gh-campaign-video-02",
             "gh-campaign-video-03", "gh-campaign-video-04",
             "gh-campaign-video-05", "gh-campaign-video-06",
             "gh-campaign-video-07"]
  },
  {
    id: "gh-protein-heroes",
    title: "Protein+ hero animations",
    client: "Greenhouse",
    category: "Motion",
    tags: ["Motion", "Email", "CPG", "Product Photography"],
    year: "2025",
    summary: "two animated email heroes for the Protein+ shake launch, built on the line \"we solved the protein problem\".",
    videos: ["gh-protein-heroes-01", "gh-protein-heroes-02"]
  },
  {
    id: "rove-heroes",
    title: "animated email heroes",
    client: "Rove",
    category: "Motion",
    tags: ["Motion", "Email", "Cannabis", "Art Direction", "Ecommerce"],
    year: "2025",
    summary:
      "nine looping heroes for a cannabis lifestyle brand, covering the apparel drops and the Drink Loud beverage line.",
    videos: ["rove-heroes-01", "rove-heroes-02", "rove-heroes-03", "rove-heroes-04", "rove-heroes-05",
             "rove-heroes-06", "rove-heroes-07", "rove-heroes-08", "rove-heroes-09"]
  },
  {
    id: "songer-heroes",
    title: "animated email heroes",
    client: "Songer",
    category: "Motion",
    tags: ["Motion", "Email", "Tech", "App", "Campaign"],
    year: "2025",
    summary:
      "six heroes for a songwriting app, most of them countdown-driven: Halloween, Black Friday, and the 92%-off early access run.",
    videos: ["songer-heroes-01", "songer-heroes-02", "songer-heroes-03", "songer-heroes-04", "songer-heroes-05", "songer-heroes-06"]
  },
  {
    id: "puregenius-heroes",
    title: "animated email heroes",
    client: "Pure Genius",
    category: "Motion",
    tags: ["Motion", "Email", "CPG", "Ecommerce", "Health"],
    year: "2025",
    summary: "four heroes for a 23g protein drink, from a back-in-stock alert to a daily-habit push carried by review screenshots.",
    videos: ["puregenius-heroes-01", "puregenius-heroes-02", "puregenius-heroes-03", "puregenius-heroes-04"]
  },
  {
    id: "zillow-rentals-motion",
    title: "rentals campaign motion",
    client: "Zillow Rentals",
    category: "Motion",
    tags: ["Motion", "Advertising", "Campaign", "Real Estate", "B2B"],
    year: "2025",
    summary:
      "seven pieces for the leasing-season launch, from teaser bumpers to a 79-second sizzle reel aimed at property managers.",
    videos: ["zillow-rentals-motion-01", "zillow-rentals-motion-02", "zillow-rentals-motion-03",
             "zillow-rentals-motion-04", "zillow-rentals-motion-05", "zillow-rentals-motion-06", "zillow-rentals-motion-07"]
  },
  {
    id: "zillow-product-motion",
    title: "product ui motion",
    client: "Zillow",
    category: "Motion",
    tags: ["Motion", "UI/UX", "Product Design", "Real Estate", "Tech"],
    year: "2025",
    summary:
      "screen-recorded product walkthroughs cut to music, including the property-management integrations flow and the OpenAI demo.",
    videos: ["zillow-product-motion-01", "zillow-product-motion-02", "zillow-product-motion-03"]
  },
  {
    id: "dtc-email-heroes",
    title: "promotional email heroes",
    client: "various dtc brands",
    category: "Motion",
    tags: ["Motion", "Email", "Ecommerce", "Jewelry", "Apparel", "Beauty"],
    year: "2025",
    summary: "three animated heroes built around a countdown: a flash sale, a sample sale and a swimwear push led by customer reviews.",
    videos: ["dtc-email-heroes-01", "dtc-email-heroes-02", "dtc-email-heroes-03"]
  },
  {
    id: "gelmoment-packaging-video",
    title: "packaging range animation",
    client: "GelMoment",
    category: "Motion",
    tags: ["Motion", "Packaging", "Beauty", "Product Photography"],
    year: "2026",
    summary: "a vertical spot walking the full product range, one pack at a time.",
    videos: ["gelmoment-packaging-video-01"]
  },
  {
    id: "generac-promo-video",
    title: "generator promotion video",
    client: "Generator Supercenter",
    category: "Motion",
    tags: ["Motion", "Advertising", "Home Services", "Lead Generation"],
    year: "2026",
    summary: "a January promotion spot pricing out a home standby generator and its seven-year warranty.",
    videos: ["generac-promo-video-01"]
  },
  {
    id: "sky18-film",
    title: "brand film",
    client: "Sky 18 Capital",
    category: "Motion",
    tags: ["Motion", "Finance", "B2B", "Brand Film"],
    year: "2026",
    summary: "a 78-second film introducing a private lending firm.",
    videos: ["sky18-film-01"]
  },
  {
    id: "cne-deals-video",
    title: "season deals promo",
    client: "CNE",
    category: "Motion",
    tags: ["Motion", "Advertising", "Campaign", "Events"],
    year: "2025",
    summary: "a widescreen promo for an annual insider list, with a PS5 and a ticket upgrade as the hook.",
    videos: ["cne-deals-video-01"]
  },
  {
    id: "blaze-product-video",
    title: "product reveal",
    client: "The Blaze BZ3",
    category: "Motion",
    tags: ["Motion", "Product Photography", "Accessories"],
    year: "2025",
    summary: "a short reveal for an eyewear release, shot against black.",
    videos: ["blaze-product-video-01"]
  },
  {
    id: "sko-film",
    title: "marketing Challenger SKO film",
    client: "self-initiated",
    category: "Motion",
    tags: ["Motion", "Presentation", "Data Visualisation", "B2B"],
    year: "2026",
    summary: "a sales-kickoff opener, built to run before the deck rather than inside it.",
    videos: ["sko-film-01"]
  },

  /* --------------------------------- AI --------------------------------- */
  {
    id: "revive-ai-campaign",
    title: "ai lifestyle campaign from 3d renders",
    client: "Revive",
    category: "AI",
    tags: ["AI", "Social", "Supplements", "Wellness", "Product Photography", "Art Direction", "Campaign"],
    year: "2026",
    summary:
      "a supplement brand with nothing but 3d renders of its products. every lifestyle scene, from winter snow to a tennis court and a holiday gift guide, was generated with ai around the real label, then posted on instagram.",
    images: ["revive-tennis-net", "revive-christmas-tree", "revive-hot-cocoa", "revive-pantry", "revive-gift-01", "revive-snow-02", "revive-halloween"]
  },
  {
    id: "generac-ai-film",
    title: "ai-generated campaign film",
    client: "Generator Supercenter",
    category: "AI",
    tags: ["AI", "Motion", "Advertising", "Home Services", "Character Design"],
    year: "2026",
    summary:
      "a mascot-led campaign generated end to end with ai video, cut in four versions: two vertical, two widescreen, the longest running just under three minutes.",
    videos: ["generac-ai-film-01", "generac-ai-film-02", "generac-ai-film-03", "generac-ai-film-04"]
  },
  {
    id: "ai-experiments",
    title: "image-to-video experiments",
    client: "self-initiated",
    category: "AI",
    tags: ["AI", "Motion", "Product Photography", "R&D"],
    year: "2026",
    summary: "two tests turning a single still into motion, checking how far a generated camera move holds up on a product shot.",
    videos: ["ai-experiments-01", "ai-experiments-02"]
  },

  /* ------------------------------- SOCIAL ------------------------------ */
  {
    id: "nancy-valdes-2026",
    title: "aesthetic medicine feed, 2026",
    client: "Dra. Nancy Valdés",
    category: "Social",
    tags: ["Social", "Art Direction", "Healthcare", "Beauty", "Editorial", "Spanish"],
    year: "2026",
    summary:
      "five feed posts for an aesthetic medicine practice, in Spanish: hair loss, three biostimulators, Botox myths, laser hair removal in summer and peptides as a medical indication.",
    images: ["nancy-2026-01", "nancy-2026-02", "nancy-2026-03", "nancy-2026-04", "nancy-2026-05"]
  },
  {
    id: "idunna-social-2026",
    title: "regenerative medicine feed",
    client: "IDUNNA",
    category: "Social",
    tags: ["Social", "Art Direction", "Healthcare", "Wellness", "Editorial", "Spanish"],
    year: "2026",
    summary:
      "seven feed posts for a regenerative medicine clinic, in Spanish: valuation before treatment, stem cells, a 59-ingredient session, peptides, real results and a September promotion.",
    images: ["idunna-2026-01", "idunna-2026-02", "idunna-2026-03", "idunna-2026-04", "idunna-2026-05", "idunna-2026-06", "idunna-2026-07"]
  },
  {
    id: "cosmedica-social",
    title: "aesthetic clinic social system",
    client: "Cosmédica · Dra. Cristal Miranda",
    category: "Social",
    tags: ["Social", "Art Direction", "Beauty", "Healthcare", "Editorial", "Spanish"],
    year: "2025",
    summary:
      "ongoing Instagram system for an aesthetic medicine clinic, in Spanish. treatment explainers, before-and-after comparisons and service menus.",
    images: ["18-10", "18-17", "18-18", "18-13", "18-7", "18-16", "18-15", "18-11", "18-8", "18-9"]
  },
  {
    id: "nancy-valdes-social",
    title: "hormonal and aesthetic medicine social",
    client: "Dra. Nancy Valdés",
    category: "Social",
    tags: ["Social", "Art Direction", "Healthcare", "Beauty", "Spanish"],
    year: "2025",
    summary:
      "feed content for a hormonal-optimisation and aesthetic medicine practice, including a filler-versus-biostimulator comparison and a Christmas campaign.",
    images: ["3-25", "3-27", "3-28", "3-29", "3-30", "3-26", "3-31", "3-32", "3-34"]
  },
  {
    id: "iduna-social",
    title: "wellness brand feed",
    client: "IDUNNA",
    category: "Social",
    tags: ["Social", "Art Direction", "Beauty", "Wellness", "Editorial", "Spanish"],
    year: "2025",
    summary:
      "monochrome social system for a body and wellness brand, positioned as \"a new approach to beauty and health\".",
    images: ["3-19", "3-20", "3-21", "3-22", "3-23", "3-24", "3-33"]
  },
  {
    id: "ananda-social",
    title: "body treatment social posts",
    client: "Ananda Beauty Spot",
    category: "Social",
    tags: ["Social", "Beauty", "Spanish"],
    year: "2025",
    summary: "feed posts for a body-contouring and advanced aesthetics studio, in Spanish.",
    images: ["18-5", "18-6"]
  },

  /* ------------------------------- RETAIL ------------------------------ */
  {
    id: "greenhouse-dtd-displays",
    title: "Defend The Day retail displays",
    client: "Greenhouse",
    category: "Retail",
    tags: ["Retail", "POS", "Print", "Dielines", "3D Mockup", "CPG", "Food & Beverage"],
    year: "2025",
    summary:
      "free-standing display units for a ginger-shot launch. three structural options, each shown as a render plus the flat print panels that build it.",
    images: ["171-36", "171-37", "171-38", "171-42", "171-44", "171-45"]
  },
  {
    id: "greenhouse-fridge",
    title: "grocery fridge takeovers",
    client: "Greenhouse",
    category: "Retail",
    tags: ["Retail", "POS", "Print", "In-store", "CPG", "Food & Beverage"],
    year: "2025",
    summary:
      "full cooler wraps for a juice brand, photographed after install in grocery aisles.",
    images: ["171-31", "171-32", "171-33", "171-34"]
  },
  {
    id: "greenhouse-protein",
    title: "Protein+ cooler programme",
    client: "Greenhouse",
    category: "Retail",
    tags: ["Retail", "POS", "3D Mockup", "Print", "CPG"],
    year: "2025",
    summary:
      "cooler graphics for the Protein+ shake launch, rendered side by side for retailer sign-off.",
    images: ["171-35", "171-39", "171-40"]
  },

  /* ------------------------------ PACKAGING ---------------------------- */
  {
    id: "pkg-vibrance",
    title: "vibrance hair dye packaging",
    client: "GelMoment",
    category: "Packaging",
    tags: ["Packaging", "Dielines", "Print", "Beauty", "Bilingual EN/FR"],
    year: "2025",
    summary:
      "carton and label system for a temporary hair dye range, dielines through to retail and social collateral.",
    images: ["156-30"]
  },
  {
    id: "pkg-contour",
    title: "highlight & contour stick packaging",
    client: "GelMoment",
    category: "Packaging",
    tags: ["Packaging", "Dielines", "Print", "Beauty", "Bilingual EN/FR"],
    year: "2025",
    summary: "bilingual carton and usage collateral for a duo highlight and contour stick.",
    images: ["156-40"]
  },
  {
    id: "pkg-tea",
    title: "tea time sampler packaging",
    client: "GelMoment",
    category: "Packaging",
    tags: ["Packaging", "Dielines", "Print", "Illustration", "Bilingual EN/FR"],
    year: "2025",
    summary:
      "illustrated sampler pack for the seasonal tea collection, with matching promo assets.",
    images: ["156-50"]
  },
  {
    id: "pkg-nailwraps",
    title: "glam & go nail wraps packaging",
    client: "GelMoment",
    category: "Packaging",
    tags: ["Packaging", "Dielines", "Print", "Beauty"],
    year: "2025",
    summary: "sleeve and insert for a gel nail wrap line, plus the pattern range presentation.",
    images: ["156-61"]
  },
  {
    id: "pkg-eyeliner",
    title: "gel eyeliner packaging",
    client: "GelMoment",
    category: "Packaging",
    tags: ["Packaging", "Dielines", "Print", "Beauty", "Bilingual EN/FR"],
    year: "2025",
    summary: "carton, spec sheet and launch collateral for the Gel Eyeliner and Instigator liner.",
    images: ["156-72"]
  },
  {
    id: "pkg-lashes",
    title: "lashes & tweezers packaging",
    client: "GelMoment",
    category: "Packaging",
    tags: ["Packaging", "Dielines", "Print", "Beauty"],
    year: "2025",
    summary:
      "one-step lash and tweezer kit. pack layout, sticker application spec and the campaign imagery.",
    images: ["156-82"]
  },

  /* ------------------------------ WEB & UI ----------------------------- */
  {
    id: "ugc-julia-portfolio",
    hidden: true, // template with a fictional creator; off the site since Dec 2026
    title: "ugc creator portfolio template",
    client: "Julia Andrade",
    category: "Web & UI",
    tags: ["Web & UI", "Landing Page", "Beauty", "Spanish"],
    year: "2026",
    summary:
      "one-page portfolio for a ugc creator, in Spanish: vertical video gallery, brands, services and rates, reviews and a WhatsApp contact. part of a set of portfolio templates sold to creators.",
    link: "https://julia-andrade-ugc.lovable.app/",
    images: ["ugc-julia-01"]
  },
  {
    id: "ugc-elena-portfolio",
    hidden: true, // template with a fictional creator; off the site since Dec 2026
    title: "ugc creator portfolio template",
    client: "Elena Duarte",
    category: "Web & UI",
    tags: ["Web & UI", "Landing Page", "Beauty", "Spanish"],
    year: "2026",
    summary:
      "one-page portfolio for a ugc creator, in Spanish: vertical video gallery, brands, services and rates, reviews and a WhatsApp contact. part of a set of portfolio templates sold to creators.",
    link: "https://elena-duarte-ugc.lovable.app/",
    images: ["ugc-elena-01"]
  },
  {
    id: "ugc-valeria-portfolio",
    hidden: true, // template with a fictional creator; off the site since Dec 2026
    title: "ugc creator portfolio template",
    client: "Valeria Ríos",
    category: "Web & UI",
    tags: ["Web & UI", "Landing Page", "Beauty", "Spanish"],
    year: "2026",
    summary:
      "one-page portfolio for a ugc creator, in Spanish: vertical video gallery, brands, services and rates, reviews and a WhatsApp contact. part of a set of portfolio templates sold to creators.",
    link: "https://portafolio-ugc-esencial.lovable.app/",
    images: ["ugc-valeria-01"]
  },
  {
    id: "ugc-renata-solis-portfolio",
    hidden: true, // template with a fictional creator; off the site since Dec 2026
    title: "ugc creator portfolio template",
    client: "Renata Solís",
    category: "Web & UI",
    tags: ["Web & UI", "Landing Page", "Beauty", "Spanish"],
    year: "2026",
    summary:
      "one-page portfolio for a ugc creator, in Spanish: vertical video gallery, brands, services and rates, reviews and a WhatsApp contact. part of a set of portfolio templates sold to creators.",
    link: "https://renata-solis-ugc.lovable.app/",
    images: ["ugc-renata-solis-01"]
  },
  {
    id: "ugc-camila-portfolio",
    hidden: true, // template with a fictional creator; off the site since Dec 2026
    title: "ugc creator portfolio template",
    client: "Camila Ferrer",
    category: "Web & UI",
    tags: ["Web & UI", "Landing Page", "Beauty", "Spanish"],
    year: "2026",
    summary:
      "one-page portfolio for a ugc creator, in Spanish: vertical video gallery, brands, services and rates, reviews and a WhatsApp contact. part of a set of portfolio templates sold to creators.",
    link: "https://camila-ferrer-ugc.lovable.app/",
    images: ["ugc-camila-01"]
  },
  {
    id: "ugc-renata-vidal-portfolio",
    hidden: true, // template with a fictional creator; off the site since Dec 2026
    title: "ugc creator portfolio template",
    client: "Renata Vidal",
    category: "Web & UI",
    tags: ["Web & UI", "Landing Page", "Beauty", "Spanish"],
    year: "2026",
    summary:
      "one-page portfolio for a ugc creator, in Spanish: vertical video gallery, brands, services and rates, reviews and a WhatsApp contact. part of a set of portfolio templates sold to creators.",
    link: "https://renata-vidal-ugc.lovable.app/",
    images: ["ugc-renata-vidal-01"]
  },
  {
    id: "ugc-sofia-portfolio",
    hidden: true, // template with a fictional creator; off the site since Dec 2026
    title: "ugc creator portfolio template",
    client: "Sofía Marín",
    category: "Web & UI",
    tags: ["Web & UI", "Landing Page", "Beauty", "Spanish"],
    year: "2026",
    summary:
      "one-page portfolio for a ugc creator, in Spanish: vertical video gallery, brands, services and rates, reviews and a WhatsApp contact. part of a set of portfolio templates sold to creators.",
    link: "https://sofia-marin-ugc.lovable.app/",
    images: ["ugc-sofia-01"]
  },
  {
    id: "ananda-site",
    title: "aesthetic clinic website",
    client: "Ananda Beauty Spot",
    category: "Web & UI",
    tags: ["Web & UI", "Landing Page", "Beauty", "Healthcare", "Spanish"],
    year: "2026",
    summary:
      "mobile-first site for a body-contouring clinic in Monclova, in Spanish: treatments with prices, the founder's story, FAQs and WhatsApp booking.",
    link: "https://anandabeautyspot.com/",
    images: ["ananda-site-01"]
  },
  {
    id: "coastal-turf",
    title: "synthetic turf website",
    client: "Coastal Synthetic Turf",
    category: "Web & UI",
    tags: ["Web & UI", "Landing Page", "Lead Generation", "Home Services"],
    year: "2026",
    summary:
      "homepage and putting-greens page for a Florida synthetic turf installer: surfaces by use, project gallery, warranty and a free-quote path from six locations.",
    link: "https://coastal-turf-home.lovable.app/",
    images: ["coastal-turf-01", "coastal-turf-02"]
  },
  {
    id: "doctronic",
    title: "telehealth landing page",
    client: "Doctronic",
    category: "Web & UI",
    tags: ["Web", "Landing Page", "Responsive", "UI/UX", "Healthcare"],
    year: "2025",
    summary:
      "GLP-1 telehealth evaluation flow for desktop and mobile. licensing and privacy signals sit above the form, and the first step asks for one field.",
    images: ["137-618", "137-1477"]
  },
  {
    id: "argento-registry",
    title: "luxury wedding registry site",
    client: "il'argento",
    category: "Web & UI",
    year: "2026",
    tags: ["Web & UI", "Ecommerce", "Luxury", "Landing Page", "Jewelry"],
    summary: "a guided registry experience for a luxury tableware retailer: curated brand partners, in-person design sessions, cash funds and a registry finder.",
    link: "https://argent-whisper.lovable.app/",
    images: ["argento-registry-01"]
  },
  {
    id: "polar-monkeys-one",
    title: "cold plunge product page",
    client: "Polar Monkeys",
    category: "Web & UI",
    year: "2026",
    tags: ["Web & UI", "Ecommerce", "Product Design", "Landing Page", "Wellness"],
    summary: "a single-product page built around one claim: temperature. specs, comparison table and configuration carry the argument from headline to order.",
    link: "https://polar-one-zen.lovable.app/polar-monkeys-one",
    images: ["polar-monkeys-one-01"]
  },
  {
    id: "pro-performance-md",
    title: "wholesale provider homepage",
    client: "Pro Performance MD",
    category: "Web & UI",
    year: "2026",
    tags: ["Web & UI", "B2B", "Healthcare", "Landing Page", "Ecommerce"],
    summary: "a gated wholesale homepage for licensed providers: verification flow, product catalogue, account management and a four-step onboarding path.",
    link: "https://perform-access-app.lovable.app/",
    images: ["pro-performance-md-01"]
  },
  {
    id: "morelia-paletas",
    title: "gourmet paletas ecommerce site",
    client: "Morelia Gourmet Paletas",
    category: "Web & UI",
    year: "2026",
    tags: ["Web & UI", "Ecommerce", "Food & Beverage", "Landing Page", "Franchise"],
    summary: "a full storefront for a handcrafted paleta brand: build-your-own flavour flow, a shop finder across three countries, franchise enquiry and gift cards.",
    link: "https://paleta-joyful-redo.lovable.app/",
    images: ["morelia-paletas-01"]
  },
  {
    id: "sky18-site",
    title: "private lending website",
    client: "Sky 18 Capital",
    category: "Web & UI",
    year: "2026",
    tags: ["Web & UI", "Finance", "B2B", "Landing Page", "Lead Generation"],
    summary: "the live site for a Florida private lender: the three loan programs, a five-step funding review, a document checklist, a market map and a deal-submission form.",
    link: "https://sky18capital.com/",
    linkLabel: "open the live site",
    images: ["sky18-site-01"]
  },
  {
    id: "carevio",
    title: "healthcare app ui",
    client: "Carevio",
    category: "Web & UI",
    tags: ["UI/UX", "Product Design", "Mobile App", "Healthcare", "Design System"],
    year: "2026",
    summary:
      "onboarding, dashboard and account screens for a care-management app, shown with the component and colour foundations underneath.",
    images: ["244-1536"]
  },
  {
    id: "alpha-lion-landing",
    title: "BURN20 landing page",
    client: "Alpha Lion",
    category: "Web & UI",
    tags: ["Web", "Landing Page", "Ecommerce", "Supplements", "Fitness"],
    year: "2025",
    summary:
      "product page for the BURN20 fat burner programme, running the daily routine, then the results timeline, then 136,000 customer reviews.",
    images: ["137-1478"]
  },
  {
    id: "generac-landing",
    title: "generator dealer landing pages",
    client: "Generator Supercenter",
    category: "Web & UI",
    tags: ["Web", "Landing Page", "Lead Generation", "Home Services"],
    year: "2025",
    summary:
      "two lead-generation pages for home standby generators, one led by the offer and one by service area. both end in a free assessment form.",
    images: ["61-3", "97-418"]
  },
  {
    id: "nole",
    title: "hair care sampling landing page",
    client: "NOLÉ",
    category: "Web & UI",
    tags: ["Web", "Landing Page", "Ecommerce", "Beauty", "CPG"],
    year: "2025",
    summary:
      "free-sample landing page for a natural hair care line, walking through the five scents and the plastic-free promise.",
    images: ["9-3"]
  },
  {
    id: "fragrance-sampler",
    title: "fragrance sampler landing page",
    client: "fragrance brand",
    category: "Web & UI",
    tags: ["Web", "Landing Page", "Ecommerce", "Beauty", "Editorial"],
    year: "2025",
    summary:
      "sampling page for three signature scents, told through still life.",
    images: ["9-6"]
  },
  {
    id: "villa-stari-mlin",
    title: "villa website",
    client: "Villa Stari Mlin",
    category: "Web & UI",
    tags: ["Web", "Hospitality", "Editorial", "Travel"],
    year: "2025",
    summary: "booking site for a Mediterranean holiday villa. large photography, short copy.",
    images: ["3-41"]
  },
  {
    id: "easynerdy",
    title: "b2b services website",
    client: "easynerdy",
    category: "Web & UI",
    tags: ["Web", "B2B", "Tech", "Lead Generation"],
    year: "2025",
    summary: "productivity-consulting site covering services, process and client proof.",
    images: ["3-42"]
  },

  /* ------------------------------ BRANDING ----------------------------- */
  {
    id: "sky18-rebrand",
    title: "rebrand and identity system",
    client: "Sky 18 Capital",
    category: "Branding",
    year: "2026",
    tags: ["Branding", "Identity", "Logo", "Finance", "Design System"],
    summary: "how the mark for a Florida private lender was thought: five bars on a curved horizon that read as a skyline and as a rising chart, drawn without fine detail so it holds at favicon size. horizontal, stacked, one-colour and symbol-only lockups for light and dark grounds, and five colours named for the business: Charcoal Trust, Skyline Blue, Capital Blue, Limestone White and Sandstone Beige. then the identity in use where deals start: the LinkedIn company page, banner and post format, and the email signature.",
    images: [
      "sky18-rebrand-02", "sky18-brand-mark", "sky18-brand-lockups",
      "sky18-brand-palette", "sky18-brand-scale", "sky18-li-profile",
      "sky18-li-banner", "sky18-li-post", "sky18-signature"
    ]
  },
  {
    id: "cafe-cafe",
    title: "brand identity",
    client: "Café Café",
    category: "Branding",
    tags: ["Branding", "Art Direction", "Print", "Logo", "Hospitality", "Spanish"],
    year: "2025",
    summary:
      "full identity for a neighbourhood coffee shop. a wordmark that is never set straight (a wave, a circle, an arc), three hand-drawn marks (the smile, the heart, the cup), seven colours from maroon to cielo, uniforms and signage, and a voice that repeats itself: \"repite después de mí\".",
    images: [
      "cafe-brand-wordmark", "3-17-01", "3-17-02", "3-17-03", "3-17-04",
      "cafe-brand-marks", "3-17-05", "3-17-06", "3-17-07", "3-17-08",
      "cafe-brand-palette", "3-17-09", "3-17-10"
    ]
  },
  {
    id: "manara",
    title: "brand identity",
    client: "Manara",
    category: "Branding",
    tags: ["Branding", "Logo", "Interior", "Retail"],
    year: "2025",
    summary: "identity and applications for a furniture and homeware brand, using a soft gradient-lit palette.",
    images: [
      "manara-01", "manara-02", "manara-03", "manara-04", "manara-05"
    ]
  },
  {
    id: "wyne",
    title: "brand identity",
    client: "Wyne",
    category: "Branding",
    tags: ["Branding", "Logo", "Print", "Hospitality", "Menu Design"],
    year: "2025",
    summary: "dark identity for a wine bar, applied to menus, labels, uniforms and signage.",
    images: [
      "wyne-01", "wyne-02", "wyne-03", "wyne-04", "wyne-05",
      "wyne-06", "wyne-07", "wyne-08", "wyne-09", "wyne-10"
    ]
  },
  {
    id: "adapt-cafe",
    title: "brand identity",
    client: "Adapt Cafe",
    category: "Branding",
    tags: ["Branding", "Logo", "Hospitality", "Editorial"],
    year: "2025",
    summary: "black-and-white identity for a specialty cafe, shown on signage, packaging and print.",
    images: [
      "adapt-01", "adapt-02", "adapt-03", "adapt-04", "adapt-05",
      "adapt-06"
    ]
  },
  {
    id: "avenue-pilates",
    title: "Pilates studio identity",
    client: "Avenue",
    category: "Branding",
    tags: ["Branding", "Logo", "Wellness", "Print", "Editorial"],
    year: "2025",
    summary:
      "identity for a pilates studio: serif wordmark, one red accent, photography of bodies in motion.",
    images: [
      "avenue-01", "avenue-02", "avenue-03", "avenue-04", "avenue-05",
      "avenue-06", "avenue-07", "avenue-08", "avenue-09", "avenue-10",
      "avenue-11"
    ]
  },
  {
    id: "nancy-valdes-brand",
    title: "personal practice identity",
    client: "Dra. Nancy Valdés",
    category: "Branding",
    tags: ["Branding", "Logo", "Healthcare", "Beauty", "Spanish"],
    year: "2025",
    summary:
      "personal-practice identity for an aesthetic medicine doctor. the curve, one continuous line where two arcs meet, says what the practice does without showing a needle: what happens inside shows on the outside. a one-colour logo set for either ground, violet and terracotta carried by blush and lavender, then type, stationery and the prescription pad.",
    images: [
      "nancy-brand-02", "nancy-brand-mark", "nancy-brand-lockups", "nancy-brand-palette",
      "nancy-brand-07", "nancy-brand-01", "nancy-brand-04", "nancy-brand-05",
      "nancy-brand-08", "nancy-brand-09", "nancy-brand-10", "nancy-brand-11", "nancy-brand-16"
    ]
  },

  /* ---------------------------- PRESENTATIONS -------------------------- */
  {
    id: "deck-digital-transformation",
    title: "digital transformation pitch deck",
    client: "consulting",
    category: "Presentations",
    tags: ["Presentation", "Pitch Deck", "Data Visualisation", "Consulting", "B2B"],
    year: "2026",
    summary:
      "pitch deck on reinventing business through technology. orange on black, with before-and-after data slides.",
    images: ["213-31"]
  },
  {
    id: "deck-orbitoshift",
    title: "crypto investor deck",
    client: "Orbitoshift",
    category: "Presentations",
    tags: ["Presentation", "Pitch Deck", "Finance", "Crypto", "Data Visualisation"],
    year: "2026",
    summary:
      "investor deck for decentralised financial infrastructure, blue 3D motif and hard numbers.",
    images: ["213-32"]
  },
  {
    id: "deck-trace-ai",
    title: "company overview deck",
    client: "Trace AI",
    category: "Presentations",
    tags: ["Presentation", "Pitch Deck", "AI", "Tech", "B2B"],
    year: "2026",
    summary:
      "capabilities and company-overview deck for an ai business: market thesis, core capabilities, founding team.",
    images: ["213-33"]
  }
];

/* `hidden: true` keeps a project in the file but off the site (work index,
   counts, case links). Delete the flag to bring it back. */
const PROJECTS = PROJECTS_ALL.filter(function (p) { return !p.hidden; });
