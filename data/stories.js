/* ---------------------------------------------------------------------------
   SELECTED STORIES
   ---------------------------------------------------------------------------
   The long-form case studies, in the order the site shows them. Everything here is written from what is
   actually visible in the work: no invented results, metrics or testimonials.

   Each story reuses assets that already exist in the portfolio. `projects`
   lists the project ids the story draws from, so the archive and the case
   study never drift apart.

   A section is one of:
     { kind: "text",     title, body }
     { kind: "full",     image | video, caption }
     { kind: "duo",      images: [a, b], caption }
     { kind: "trio",     images: [a, b, c], caption }
     { kind: "aside",    image, title, body }        small image, lots of air
     { kind: "quote",    text }                      large editorial line
     { kind: "reel",     videos: [...], caption }    motion strip
     { kind: "strip",    images: [...], caption }    pinned sideways gallery
     { kind: "wall",     images: [...], ig, caption } posts in drifting columns
     { kind: "before",   label, title, body, images } the source renders, on paper, on repeat
     { kind: "room",     images, ig, line }          the homepage room: walls, then a field of posts
     { kind: "carousel", images, ig, caption }       one post, its slides sliding through the frame
--------------------------------------------------------------------------- */

const STORIES_ALL = [
  {
    id: "nancy",
    number: "01",
    client: "Dra. Nancy Valdés",
    title: "beauty from the inside out",
    disciplines: ["branding", "art direction", "social"],
    year: "2021–2026",
    role: "designer and art director",
    deliverables: [
      "logotype and monogram",
      "colour and type system",
      "business card, letterhead and prescription pad",
      "Instagram system, 2025",
      "Idunna: shopfront, menu, values and wall lettering",
      "Instagram feed, 2026",
      "campaign and presentation templates"
    ],
    line: "an anti-ageing doctor who wanted to look like medicine and feel like beauty.",
    cover: { image: "nancy-brand-04" },
    next: "sky18",
    projects: ["nancy-valdes-brand", "nancy-valdes-social", "nancy-valdes-2026"],
    sections: [
      { kind: "cards", mark: "nancy-symbol.svg", items: [
        { bg: "linear-gradient(155deg, #9a78b0 0%, #7A5B8E 45%, #2E2236 100%)", ink: "#F3F1EC", title: "overview",
          body: "Dra. Nancy Valdés runs a personal practice in anti-ageing and aesthetic medicine in Mexico: biostimulators, fillers, Botox, hormonal optimisation, peptides. the work started with her identity and kept going: stationery, a prescription pad, and the Instagram feed that does most of her talking, in Spanish, year after year.",
          stat: ["in spanish", "identity, stationery and the feed"] },
        { bg: "linear-gradient(170deg, #f6e9e3, #E7BFC8)", ink: "#2E2236", title: "challenge",
          body: "the category pulls two ways. clinics borrow the hospital, white and teal and a stock stethoscope, and lose the beauty. salons borrow fashion and lose the medicine. her patients are trusting a doctor with their face, so the brand had to carry clinical authority without going cold, and warmth without looking like a spa.",
          stat: ["two pulls", "the hospital and the salon"] },
        { bg: "radial-gradient(120% 80% at 100% 100%, rgba(216, 101, 67, .62), transparent 60%), #1E1A22", ink: "#F3F1EC", title: "the mark",
          body: "the monogram is one continuous line that turns back on itself, two arcs meeting in the middle. it is there to say what the practice does without showing a needle: what happens inside shows on the outside. drawn as a single stroke, it holds at the size of an Instagram avatar and still reads as a signature on a prescription.",
          stat: ["one line", "drawn as a single stroke"] }
      ] },

      { kind: "quote", text: "what happens inside shows on the outside." },

      { kind: "full", image: "nancy-brand-02",
        caption: "the wordmark on violet: “Dra.” set small, the name in a high-contrast serif, the specialty underneath." },

      { kind: "duo", images: ["nancy-brand-03", "nancy-brand-05"],
        caption: "the monogram on blush, and the same curve drawn around a face in the campaign imagery." },

      { kind: "aside", image: "nancy-brand-06", title: "palette",
        body: "violet for the doctor: serious, a little regal, nothing like the teal every clinic in town uses. terracotta for the body and for anything that should be acted on. blush and lavender as grounds, so skin tones sit naturally on them. four colours, and every piece uses at most three." },

      { kind: "full", image: "nancy-brand-07",
        caption: "a sharp, high-contrast serif for the name and the headlines, a quiet sans for everything clinical." },

      { kind: "text", title: "paper",
        body: "a doctor's brand is handed over the desk before it is ever seen online. the business card puts the monogram alone on violet and the details on blush. the letterhead and the prescription pad carry the same corner curve and a soft violet gradient, so a prescription looks like it came from the same place as the feed." },

      { kind: "full", image: "nancy-brand-09",
        caption: "stationery set: letterhead, envelope, cards and the materials around them." },

      { kind: "duo", images: ["nancy-brand-08", "nancy-brand-11"],
        caption: "business card, and the prescription pad." },

      { kind: "aside", image: "nancy-bio", title: "the face of it",
        body: "patients book a doctor before they book a treatment, so her own portrait does real work: the bio, the anniversary posts, the moments where the feed speaks in the first person. the brand stays quiet around her, violet and the curve, and lets her be the one people recognise." },

      { kind: "text", title: "then, Idunna",
        body: "in 2022 Dra. Nancy opened Idunna, a wellness centre around her practice, and the brand work grew with her: a name, a wordmark, the line “improvement from the inside out”, and the harder question of how a place and a doctor can share one look without becoming the same thing. the answer was difference without distance. Idunna got its own name and voice; it kept her violet, her serif and her paper." },

      { kind: "brandfilm", label: "Dra. Nancy Valdés · Idunna · brand system",
        marks: {
          symbol: { file: "nancy-symbol.svg", ar: "94.32 / 254.87", label: "the curve, Dra. Nancy Valdés's symbol" },
          lockup: { file: "nancy-lockup.svg", ar: "1080 / 312.31", size: "1080 × 312", label: "Dra. Nancy Valdés logo with the curve" },
          wordmark: { file: "nancy-wordmark.svg", ar: "964.07 / 312.31", label: "Dra. Nancy Valdés wordmark" },
          second: { file: "idunna-lockup.svg", ar: "1592.7 / 585.9", size: "1593 × 586", label: "Idunna logo, improvement from the inside out" },
          pattern: { file: "idunna-wordmark.svg", ar: "1592.7 / 452", label: "Idunna wordmark" }
        },
        colors: { violet: "#7A5B8E", blush: "#EEDBD3", terracotta: "#D86543", sage: "#97A37D", lavender: "#CFC7DE", deep: "#2E2236", ink: "#1E1A22" },
        palette: [
          { name: "violet", hex: "#7A5B8E", ink: "#F3F1EC", use: "the doctor" },
          { name: "terracotta", hex: "#D86543", ink: "#F3F1EC", use: "the action" },
          { name: "blush", hex: "#EEDBD3", ink: "#2E2236", use: "ground" },
          { name: "rose", hex: "#E7BFC8", ink: "#2E2236", use: "ground" },
          { name: "lavender", hex: "#CFC7DE", ink: "#2E2236", use: "ground" },
          { name: "sage", hex: "#97A37D", ink: "#1E1A22", use: "Idunna" }
        ],
        caption: "the two marks as one system: the curve, her name, the place, the colours they share." },

      { kind: "duo", images: ["nancy-idunna-front", "nancy-idunna-front-video"],
        caption: "the shopfront: the render, and the front as it stands now." },

      { kind: "duo", images: ["nancy-idunna-card", "nancy-idunna-cover"],
        caption: "one card carries both names; on its own, Idunna turns sage." },

      { kind: "aside", image: "nancy-idunna-values", title: "inside the walls",
        body: "a wellness centre is mostly rooms and waiting, so the brand moved onto the walls: the values printed for the team, and short lines in the treatment rooms, like “make yourself a priority” beside a mirror, set in the same serif as the feed." },

      { kind: "duo", images: ["nancy-idunna-menu", "nancy-idunna-wall"],
        caption: "the menu of services with the mission inside, and wall lettering for a treatment room, measured to the mirror beside it." },

      { kind: "text", title: "two feeds, one hand",
        body: "Instagram is where most patients meet them first. her feed explains one procedure per post, PDRN, Botox, fibroblasts, menopause, with her face carrying the frame. Idunna's feed speaks for the place: the opening, the anniversary, the serums and the rooms. different jobs, same type, same curve, so a patient moving from one to the other never feels they have changed clinics." },

      { kind: "flight", words: ["Dra. Nancy", "Idunna"], tag: "Instagram · @dra.nancyvaldes · @idunna.mx",
        ig: [{ prefix: "nancy-ig-nancy", handle: "dra.nancyvaldes", avatar: "nancy-avatar" },
             { prefix: "nancy-ig-idunna", handle: "idunna.mx", avatar: "idunna-avatar" }],
        images: ["nancy-ig-nancy-01", "nancy-ig-idunna-01", "nancy-ig-nancy-02", "nancy-ig-idunna-02", "nancy-ig-nancy-03", "nancy-ig-idunna-03", "nancy-ig-nancy-04", "nancy-ig-idunna-04", "nancy-ig-nancy-05", "nancy-ig-idunna-05", "nancy-ig-nancy-06", "nancy-ig-idunna-06", "nancy-ig-nancy-07", "nancy-ig-idunna-07", "nancy-ig-nancy-08", "nancy-ig-idunna-08", "nancy-ig-nancy-09", "nancy-ig-idunna-09", "nancy-ig-nancy-10", "nancy-ig-idunna-10", "nancy-ig-nancy-11", "nancy-ig-idunna-11", "nancy-ig-nancy-12", "nancy-ig-idunna-12"],
        caption: "twenty-four posts from 2025, from both feeds." },

      { kind: "text", title: "social, 2026",
        body: "the phone's own interface became the hook. a system notification floats over a close crop and asks a yes or no question. it stops the thumb because it looks like something that happened on the screen, not like an ad, and it lets one question carry each topic: hair loss, biostimulators, Botox myths, laser in summer, peptides." },

      { kind: "strip", ig: { handle: "dra.nancyvaldes", avatar: "nancy-avatar" },
        images: ["nancy-2026-01", "nancy-2026-02", "nancy-2026-03", "nancy-2026-04", "nancy-2026-05"],
        caption: "the 2026 feed, built on the notification as a frame." },

      { kind: "text", title: "holding it together",
        body: "five years in, the identity has absorbed new treatments, a second name, two feed directions and a lot of paper, and it still looks like one doctor. the rule that makes that possible is simple: violet speaks for her, terracotta asks for something, and the curve signs everything." },

      { kind: "finale", image: "nancy-brand-01",
        caption: "campaign imagery: light split across the skin." }
    ]
  },

  {
    id: "sky18",
    number: "02",
    client: "Sky 18 Capital",
    title: "a lender rebuilt to look its size",
    disciplines: ["branding", "web & ui", "email"],
    year: "2026",
    role: "designer and art director",
    deliverables: [
      "symbol and logotype",
      "horizontal and stacked lockups for light and dark grounds",
      "five-colour palette",
      "website design",
      "email newsletter",
      "email signature",
      "LinkedIn banner, post format and profile frame"
    ],
    line: "a Florida private lender that was growing faster than the way it looked.",
    cover: { image: "sky18-cover" },
    next: "revive",
    projects: ["sky18-rebrand", "sky18-site", "sky18-film"],
    sections: [
      { kind: "cards", mark: "sky18-symbol.svg", items: [
        { tone: "blue", title: "overview",
          body: "Sky 18 Capital is a private lender in North Miami. it funds real estate investors when a bank would be too slow for the deal: fix and flip, bridge loans and ground-up construction.",
          stat: ["$75K–$10M", "loan range, three programs"] },
        { tone: "stone", title: "why a rebrand",
          body: "the firm was growing fast: more deals, more brokers referring clients, more borrowers meeting it for the first time on a phone. the identity had not kept up, and a broker decides in seconds whether a lender looks solid enough to send a client to.",
          stat: ["4", "audiences: investors, builders, brokers, loan officers"] },
        { tone: "ink", title: "the problem",
          body: "the category sells two things that pull apart. trust looks slow and heavy; speed looks light and cheap. the rebrand had to hold both: an institution a broker would trust, moving at the pace the firm really works.",
          stat: ["days", "to an approval, not weeks"] }
      ] },

      { kind: "quote", text: "capital that moves as fast as your next deal." },

      { kind: "mark", words: ["skyline", "chart"], viewBox: "0 0 120 120",
        label: "Sky 18 Capital symbol: five bars standing on a curved horizon",
        top: "M119.04 22.33C118.16 39.38 110.87 53.55 100.16 63.56V38.04C100.16 36.7 99.07 35.61 97.73 35.61H90.16C88.82 35.61 87.73 36.7 87.73 38.04V72.51C86.17 73.35 84.58 74.13 82.96 74.83V18.47C82.96 17.13 81.87 16.04 80.53 16.04H72.96C71.62 16.04 70.53 17.13 70.53 18.47V78.72C68.95 79.03 67.36 79.27 65.76 79.46V2.43C65.76 1.09 64.67 0 63.33 0H55.76C54.42 0 53.33 1.09 53.33 2.43V79.53C51.74 79.37 50.15 79.14 48.56 78.84V18.47C48.56 17.13 47.47 16.04 46.13 16.04H38.56C37.22 16.04 36.13 17.13 36.13 18.47V75C34.52 74.3 32.93 73.52 31.36 72.65V38.04C31.36 36.7 30.27 35.61 28.93 35.61H21.36C20.02 35.61 18.93 36.7 18.93 38.04V63.59C7.64003 52.96 0.890034 37.92 0.100034 22.33C-1.85997 55.63 26.43 84.09 59.57 83.8C92.71 84.07 120.98 55.64 119.04 22.33Z",
        feet: ["M36.16 85.02V105.85C36.16 107.19 37.25 108.28 38.59 108.28H46.16C47.5 108.28 48.59 107.19 48.59 105.85V88.78C44.27 87.97 40.11 86.71 36.17 85.02H36.16Z", "M18.9701 73.78V91.55C18.9701 92.89 20.0601 93.98 21.4001 93.98H28.9701C30.3101 93.98 31.4001 92.89 31.4001 91.55V82.72C26.8701 80.28 22.7001 77.26 18.9801 73.78H18.9701Z", "M59.5701 89.81C57.4701 89.81 55.4001 89.7 53.3601 89.49V117.58C53.3601 118.92 54.4501 120.01 55.7901 120.01H63.3601C64.7001 120.01 65.7901 118.92 65.7901 117.58V89.49C63.7501 89.7 61.6801 89.81 59.5801 89.81H59.5701Z", "M70.55 88.78V105.85C70.55 107.19 71.64 108.28 72.98 108.28H80.55C81.89 108.28 82.98 107.19 82.98 105.85V85.02C79.04 86.71 74.88 87.97 70.56 88.78H70.55Z", "M87.7401 82.72V91.55C87.7401 92.89 88.8301 93.98 90.1701 93.98H97.7401C99.0801 93.98 100.17 92.89 100.17 91.55V73.78C96.4401 77.26 92.2701 80.28 87.7501 82.72H87.7401Z"],
        notes: ["read one: a skyline", "read two: a chart"],
        title: "one shape, two readings",
        body: "five bars standing on a curved horizon. read one way it is a skyline, the thing Sky 18 lends against. read the other way it is a chart, the thing an investor wants to see rise. with no fine detail to lose, it holds at the size of a favicon or a LinkedIn avatar." },

      { kind: "lockups",
        alts: ["Sky 18 Capital horizontal logo", "Sky 18 Capital stacked logo", "Sky 18 Capital symbol"],
        sides: [
          { label: "on limestone", bg: "#F0EBE5", ink: "#2A2829", files: ["sky18-h-light.svg", "sky18-s-light.svg", "sky18-m-light.svg"] },
          { label: "on charcoal", bg: "#2A2829", ink: "#F0EBE5", files: ["sky18-h-dark.svg", "sky18-s-dark.svg", "sky18-m-dark.svg"] }
        ],
        caption: "horizontal, stacked and symbol alone, drawn once for a light ground and once for a dark one." },

      { kind: "palette", word: "colour", colors: [
        { name: "limestone white", hex: "#F0EBE5", ink: "#2A2829", h: 56, use: "the ground for long pages and loan tables" },
        { name: "skyline blue", hex: "#97B4DE", ink: "#2A2829", h: 76, use: "the second line of a headline" },
        { name: "capital blue", hex: "#12499E", ink: "#F0EBE5", h: 92, use: "the brand and every call to action" },
        { name: "charcoal trust", hex: "#2A2829", ink: "#F0EBE5", h: 76, use: "text and dark grounds, in place of black" },
        { name: "sandstone beige", hex: "#DCD1BF", ink: "#2A2829", h: 56, use: "the warm neutral for cards and rules" }
      ] },

      { kind: "text", title: "the site",
        body: "the website is where the rebrand has to earn its keep, so it follows the questions an investor arrives with. what do you lend on: three programs, side by side. who is behind it: the two managers, by name and face. how fast: one line in the hero and a quote form that is never more than a scroll away. blue sections carry the promises, limestone sections carry the detail." },

      { kind: "laptop", image: "sky18-web", url: "sky18capital.com", word: "website",
        caption: "the homepage, top to bottom." },

      { kind: "text", title: "email",
        body: "a lender's newsletter competes with every other sender in a broker's inbox. the template keeps the site's structure at letter width: a blue hero with one line, the brief in plain text on limestone, a card of numbers, one featured story and one button. every block is a module, so the next issue is built by swapping blocks, not by designing again." },

      { kind: "mail", images: ["sky18-mail-01", "sky18-mail-02", "sky18-mail-03"],
        word: "email", from: "Sky 18 Capital", subject: "Capital that moves as fast as your next deal.", avatar: "sky18-symbol.svg",
        labels: ["the opening", "the middle", "the close"],
        caption: "one newsletter at three points of the scroll: the opening, the middle and the close." },

      { kind: "text", title: "where deals start",
        body: "most first impressions of Sky 18 happen on LinkedIn and in email threads, not on the site. so the system was drawn there too: a profile banner with the logo and the line, a post format with one claim and one button, a profile frame that turns a loan officer's photo into a call for quotes, and an email signature that works as a business card." },

      { kind: "assemble", word: "Sky 18",
        pieces: [
          { image: "sky18-li-profile", alt: "Sky 18 Capital LinkedIn company page with the new banner and avatar", x: 2, y: 8, w: 56, mx: 0, my: 0, mw: 100, from: [-60, 20, -8] },
          { image: "sky18-li-banner", alt: "LinkedIn banner: the logo and the line over a building in Capital Blue", x: 6, y: 74, w: 44, mx: 0, my: 42, mw: 100, from: [-40, 80, -6] },
          { image: "sky18-li-post", alt: "LinkedIn post format: capital that keeps your next deal moving", x: 62, y: 4, w: 24, mx: 0, my: 61, mw: 46, from: [50, -60, 10] },
          { image: "sky18-signature", alt: "Email signature with photo, contact details and a schedule a call button", x: 70, y: 50, w: 27, mx: 54, my: 76, mw: 42, from: [70, 30, 12] },
          { image: "sky18-li-avatar", alt: "LinkedIn profile frame with a get a quote ring", round: true, x: 50, y: 52, w: 17, mx: 62, my: 58, mw: 26, from: [0, 90, 40], z: 9 }
        ],
        caption: "LinkedIn company page, banner, post format, profile frame and the email signature." },

      { kind: "text", title: "one firm, three times",
        body: "Sky 18 now shows up the same way everywhere a deal starts: the same blue, the same five bars, the same line. a broker who sees a post, opens an email and lands on the site meets one firm three times, not three different ones." },

      { kind: "finale", image: "sky18-logo-hero", caption: "we are private lenders." }
    ]
  },

  {
    id: "revive",
    number: "03",
    client: "Revive",
    title: "the shoot that never happened",
    disciplines: ["ai imagery", "social", "art direction"],
    year: "2026",
    role: "ai image designer",
    deliverables: [
      "ai lifestyle images",
      "instagram posts and carousels",
      "seasonal campaigns",
      "holiday gift guide",
      "product education graphics"
    ],
    line: "the brand had its jars rendered on white, and a feed asking for a new world every week. none of the worlds below exist: each one was made with ai, around the real label.",
    cover: { image: "revive-tennis-net", pos: "50% 92%" },
    next: "gut1",
    projects: ["revive-ai-campaign"],
    sections: [
      { kind: "text", title: "overview",
        body: "Revive makes supplements: tubs, packs and powders, all wearing the same white label and teal drop mark. when the work started there was no photo shoot behind the brand, no models, no locations. there were renders of the products on a white background, and a feed that needed a new picture every few days." },

      { kind: "before", label: "before", title: "this was everything",
        body: "3d renders of the products on white. not one lifestyle photo.",
        images: ["revive-render-01", "revive-render-02", "revive-render-03", "revive-render-04", "revive-render-05", "revive-render-06", "revive-render-07", "revive-render-08", "revive-render-09", "revive-render-10"] },

      { kind: "quote", text: "everything after this line was made with ai." },

      { kind: "trio", images: ["revive-tennis-net", "revive-tennis-flatlay", "revive-creatine-bag"],
        caption: "game day: Creatine + HMB courtside, Daily Greens after the match, a tub on its way to the gym." },

      { kind: "duo", images: ["revive-essentials-counter", "revive-cozy-calm"],
        caption: "the daily ritual: Essential Vitamins by a glass of water, K2 & D3 on a slow morning." },

      { kind: "text", title: "the label stays true",
        body: "every image starts from a render. the label, the drop mark and the type stay exactly as the brand made them; only the world around the jar is generated: the hands, the light, the snow, the clay of a tennis court. each picture went to the client for review, and only the approved ones were posted." },

      { kind: "trio", images: ["revive-christmas-tree", "revive-gift-stack", "revive-hot-cocoa"],
        caption: "the holidays: under the tree, a stack of gifts, a cocoa night in with Sleep." },

      { kind: "carousel", ig: { handle: "revivemd", avatar: "revive-avatar" },
        images: ["revive-gift-01", "revive-gift-02", "revive-gift-03", "revive-gift-04", "revive-gift-05"],
        caption: "the holiday gift guide, a five-slide carousel: for him, for her, essentials, longevity, sleep." },

      { kind: "trio", images: ["revive-snow-02", "revive-snow-03", "revive-snow-04"],
        caption: "winter, one jar at a time: Multi Vitamin, K2 & D3, OptiZinc." },

      { kind: "duo", images: ["revive-missed-text", "revive-coffee"],
        caption: "the line goes in the picture: a reply people send their friends, a tower of coffees." },

      { kind: "trio", images: ["revive-pantry", "revive-essentials-counter", "revive-longevity-cabinet"],
        caption: "at home: the pantry shelf, the morning counter, the bathroom cabinet." },

      { kind: "duo", images: ["revive-halloween", "revive-immune-winter"],
        caption: "two seasons: halloween bags with Fiber and Digest Aid, then three jars in fresh snow." },

      { kind: "text", title: "a season for every jar",
        body: "the calendar kept asking for new scenes: halloween candy bags, a gift guide, snow for the immune line, a sunny afternoon on the court. none of them needed a shoot, so the brand could say yes to all of them, and keep every label pixel-true." },

      { kind: "room", ig: { handle: "revivemd", avatar: "revive-avatar" },
        line: "none of these were photographed. every hand, room and shadow was generated around the real label.",
        images: ["revive-tennis-net", "revive-christmas-tree", "revive-hot-cocoa", "revive-missed-text", "revive-gift-01", "revive-creatine-bag", "revive-snow-02", "revive-pantry", "revive-halloween", "revive-longevity-cabinet", "revive-gift-02", "revive-cozy-calm", "revive-snow-03", "revive-coffee", "revive-gift-stack", "revive-tennis-flatlay", "revive-gift-03", "revive-essentials-counter", "revive-immune-winter", "revive-gift-04", "revive-snow-04", "revive-gift-05"] },

      { kind: "finale", image: "revive-hot-cocoa",
        caption: "a cocoa night in with Sleep. none of it was ever photographed." }
    ]
  },

  {
    id: "gut1",
    number: "04",
    client: "equilibri-o",
    title: "ai product universe",
    disciplines: ["advertising", "ai-assisted", "product imagery"],
    year: "2026",
    role: "designer",
    deliverables: [
      "studio product imagery",
      "texture and ingredient shots",
      "packaging-format concepts",
      "lifestyle scenes",
      "atmospheric brand imagery",
      "one-palette art direction"
    ],
    line: "a whole product world for one tub, generated rather than shot.",
    cover: { image: "equilibrio-gut1-01" },
    next: "gsc",
    projects: ["equilibrio-gut1"],
    sections: [
      { kind: "cards", items: [
        { bg: "linear-gradient(155deg, #c2d3c6 0%, #93ab9b 48%, #5d7566 100%)", ink: "#18201b", title: "overview",
          body: "Gut 1 is a single product: a 435 g tub of lemon-lychee powder, a fiber, prebiotic, enzyme, electrolyte and amino-acid blend. fifteen images build the entire visual world around it, all ai-assisted, all held to one palette.",
          stat: ["15", "images, one palette"] },
        { bg: "linear-gradient(170deg, #f3f1e4, #d3d7c4)", ink: "#18201b", title: "challenge",
          body: "a launch product has no photo library, and a campaign needs one before it can start. there is no budget logic in booking a studio, a stylist, a model and a location for a single sku with no history. the pack design is real and fixed. everything around it had to be made.",
          stat: ["1 sku", "no photo library to start from"] },
        { bg: "radial-gradient(120% 80% at 100% 100%, rgba(226, 208, 96, .42), transparent 60%), #18201b", ink: "#f3f1e4", title: "creative approach",
          body: "rather than generate fifteen unrelated images, i worked in four families: studio, texture, format and life. each answers a different question a buyer asks, and together they cover a launch. what is it, what is inside, how does it arrive, and who is it for.",
          stat: ["4", "families: studio, texture, format, life"] }
      ] },

      { kind: "trio", images: ["equilibrio-gut1-04", "equilibrio-gut1-05", "equilibrio-gut1-06"],
        caption: "studio: a reflective sweep, a plinth in hard light, and a block with the shadow thrown long." },

      { kind: "text", title: "one light, one palette",
        body: "what makes a generated set read as one shoot is discipline about light. every studio frame takes the same key from the upper left and the same sage-on-bone palette, so the shadows fall the same way from image to image and the label holds the same value. nothing here is warmer or cooler than anything else." },

      { kind: "quote", text: "the pack never changes. everything around it does." },

      { kind: "aside", image: "equilibrio-gut1-11", title: "what is inside",
        body: "three tubs stacked with the middle one tipped and the powder running out onto the surface. it is the only frame that opens the product, and it is the one that makes the other fourteen credible: without it the tub is a shape, and with it there is something to buy." },

      { kind: "trio", images: ["equilibrio-gut1-09", "equilibrio-gut1-10", "equilibrio-gut1-14"],
        caption: "format: a moulded pulp tray, a loose flat lay, and a clear carry bag." },

      { kind: "text", title: "how it arrives",
        body: "the format family does work beyond advertising. a pulp tray, a scattered set and a transparent multipack are three subscription and retail scenarios rendered before anyone commits to tooling. they are proposals as much as they are assets, and they cost nothing to revise." },

      { kind: "trio", images: ["equilibrio-gut1-03", "equilibrio-gut1-07", "equilibrio-gut1-08"],
        caption: "life: a hand reaching across a kitchen counter, the tub held at the waist in activewear, and a glass poured at home." },

      { kind: "text", title: "people, kept quiet",
        body: "the lifestyle frames stay deliberately low-key. no faces held to camera, no expression selling a feeling. a hand reaching, a torso, someone drinking while looking away. that keeps the product as the subject and stays out of the uncanny territory that generated faces walk into." },

      { kind: "duo", images: ["equilibrio-gut1-13", "equilibrio-gut1-15"],
        caption: "atmosphere: caustics through shallow water, and the tub held up against cloud." },

      { kind: "duo", images: ["equilibrio-gut1-01", "equilibrio-gut1-02"],
        caption: "carried: a string market bag with lemons, and the tub going into a gym bag." },

      { kind: "flight", words: ["fifteen", "frames"], tag: "studio, texture, format, life",
        images: ["equilibrio-gut1-04", "equilibrio-gut1-11", "equilibrio-gut1-09", "equilibrio-gut1-03", "equilibrio-gut1-13", "equilibrio-gut1-05", "equilibrio-gut1-10", "equilibrio-gut1-07", "equilibrio-gut1-01", "equilibrio-gut1-06", "equilibrio-gut1-14", "equilibrio-gut1-08", "equilibrio-gut1-15", "equilibrio-gut1-02", "equilibrio-gut1-12"],
        caption: "the whole set, one tub in every frame." },

      { kind: "text", title: "what the library was for",
        body: "the challenge was a launch with nothing to show, and the fifteen frames were never the end product. they were what let the campaign start. the same tub, the same light and the same sage carried straight into paid social: twenty-one ads, each a different way into one claim, five bottles or one scoop. a notes-app list, a text thread, a search bar, the co-founder holding the tub. because the product already existed as a rendered asset, a new angle cost a layout, not a shoot." },

      { kind: "wall", ig: { handle: "equilibri.o", avatar: "eq-avatar" },
        images: ["eq-ad-11", "eq-gut1-ads-01", "eq-ad-01", "eq-ad-05", "eq-ad-12", "eq-gut1-ads-02", "eq-ad-02", "eq-ad-08", "eq-ad-13", "eq-gut1-ads-03", "eq-ad-03", "eq-ad-06", "eq-ad-14", "eq-gut1-ads-04", "eq-ad-04", "eq-ad-07", "eq-ad-15", "eq-gut1-ads-05", "eq-ad-09", "eq-ad-10", "eq-ad-16"],
        caption: "twenty-one ads from the Gut 1 launch." },

      { kind: "text", title: "holding it together",
        body: "fifteen images, one sage green, one light direction, one pack rendered consistently enough that the label reads the same in every frame. the set is meant to be used together, and the rule that makes that possible is the one it never breaks." },

      { kind: "finale", image: "equilibrio-gut1-12",
        caption: "one tub, one pedestal, nothing else in the room." }
    ]
  },

  {
    id: "gsc",
    number: "05",
    client: "Generator Supercenter",
    title: "ai campaign series",
    disciplines: ["creative direction", "ai video", "storyboarding"],
    year: "2026",
    role: "creative director",
    deliverables: [
      "two recurring characters",
      "scripts and storyboards",
      "image prompts and approved stills",
      "image-to-video animation",
      "voice design and Spanish versions",
      "edits in 9:16 and 16:9, from 15 seconds to three minutes"
    ],
    line: "a whole ad campaign made with ai, starring a dealer and a talking outlet.",
    cover: { image: "gsc-hero" },
    next: "coastal",
    projects: ["generac-ai-film"],
    sections: [
      { kind: "cards", items: [
        { bg: "linear-gradient(155deg, #5a8fd6 0%, #2f5fa6 48%, #152f59 100%)", ink: "#F3F1EC", title: "overview",
          body: "Generator Supercenter sells and installs Generac home standby generators across Miami-Dade and Broward. they asked for a campaign made entirely with ai: ads that sell real products, answer real questions, and keep coming every few weeks. over 2026 that became a series of ten videos with two recurring characters, cut vertical and widescreen, in English and Spanish.",
          stat: ["10", "videos in 2026, English and Spanish"] },
        { bg: "linear-gradient(170deg, #f5f3ee, #dce1df)", ink: "#1a1a1a", title: "challenge",
          body: "a generator is a considered purchase, and buyers arrive with questions. will it run the air conditioning? how long does it last in a hurricane? is solar enough? a dealer can answer those on the phone, one call at a time. the campaign needed a format that could carry a real explanation for ninety seconds, hold attention in a feed, and be produced every few weeks without a crew.",
          stat: ["90 s", "to carry a real explanation"] },
        { bg: "radial-gradient(120% 80% at 100% 100%, rgba(217, 58, 43, .78), transparent 62%), #191513", ink: "#F3F1EC", title: "two characters",
          body: "so the campaign got a cast. the owner, drawn as a calm, fatherly expert in a blue company shirt, never joking and never worried. beside him, a red outlet with a white face: curious and playful, the one who asks what the viewer is thinking. every video is a conversation between the two, which turns a sales pitch into a scene.",
          stat: ["2", "recurring characters"] }
      ] },

      { kind: "full", video: "gsc-film-06",
        caption: "video 6, widescreen: why an install takes time, from permits in Dade and Broward to the final inspection." },

      { kind: "duo", images: ["gsc-ceo", "gsc-mascot"],
        caption: "the owner and the outlet: one look, fixed for every video." },

      { kind: "cast", rows: ["gsc-cast-ceo", "gsc-cast-mascot"] },

      { kind: "quote", text: "script locked, storyboard, approved stills. only then does anything move.",
        boards: ["gsc-sb-01", "gsc-sb-02", "gsc-sb-03", "gsc-sb-04", "gsc-sb-05", "gsc-sb-06", "gsc-sb-07", "gsc-sb-08", "gsc-sb-09", "gsc-sb-10", "gsc-sb-11", "gsc-sb-12", "gsc-sb-13", "gsc-sb-14", "gsc-sb-15", "gsc-sb-16", "gsc-sb-17", "gsc-sb-18"] },

      { kind: "text", title: "from script to screen",
        body: "the order never changes. the script is locked first and every line is checked for what the video model can say cleanly. each scene is boarded, generated as a still and approved before it is animated, so the characters, the weather and the logo on the shirt hold across a whole video. image-to-video then animates only the approved frame. voices are replaced in post with two fixed voices, and the Spanish versions get their own voice and lip sync." },

      { kind: "full", image: "gsc-board-04", size: "mid",
        caption: "storyboard for video 4, on generator maintenance: ten scenes, each with its line." },

      { kind: "aside", image: "gsc-board-09", title: "built on questions",
        body: "video 9 asks South Florida's question: solar, or a standby generator? the sky goes from sunny to dark and back, with one short line per scene." },

      { kind: "trio", images: ["gsc-warehouse", "gsc-storm", "gsc-office"],
        caption: "approved stills: the warehouse, a storm with a propane gauge, the office with the install plans." },

      { kind: "reel", phone: true, videos: ["gsc-vid-04", "gsc-vid-05", "gsc-vid-10"],
        caption: "vertical cuts: maintenance, running through a hurricane, protecting the panel from surges." },

      { kind: "flight", words: ["script", "screen"], tag: "two characters, ten videos",
        images: ["gsc-pointing", "gsc-warehouse", "gsc-ceo", "gsc-storm", "gsc-brick", "gsc-mascot-angry", "gsc-office", "gsc-home", "gsc-mascot", "gsc-hero", "gsc-board-09", "gsc-board-04"],
        caption: "frames from the series." },

      { kind: "text", title: "between episodes",
        body: "a video answers a question; it does not carry a deadline. a standby generator takes 90 to 120 days from first call to final inspection, so the offer has to reach people months before the storm does. the static ads do that job between episodes: storm season in spring, the fall offers, Black Friday, then Christmas, Hanukkah and holiday installs. they borrow the cast and the look of the series, so the dealer reads as one voice whether a post moves or not. each one ships in 4:5, 9:16 and 1:1, in English and Spanish." },

      { kind: "strip", ig: { handle: "generatorsupercentersfl", avatar: "gsc-avatar" },
        images: ["gsc-ad-06", "gsc-ad-07", "gsc-ad-08", "gsc-ad-09", "gsc-ad-10", "gsc-ad-11", "generac-dealer-01", "generac-dealer-02", "generac-dealer-03", "generac-dealer-04", "gsc-ad-01", "gsc-ad-02", "gsc-ad-03", "gsc-ad-04", "gsc-ad-05", "generac-dealer-05", "gsc-ad-12", "gsc-ad-13", "gsc-ad-14", "gsc-ad-15", "gsc-ad-16", "gsc-ad-17", "gsc-ad-18", "gsc-ad-19", "gsc-ad-20", "gsc-ad-21", "gsc-ad-22"],
        caption: "twenty-seven ads from one year of the calendar." },

      { kind: "text", title: "what it did",
        body: "the series gave the dealer a steady voice in the feed: one question per video, answered by the same two faces, in two languages. the client counts these ads among the reasons sales went up this year, and the production method means the next video starts from a locked script rather than a shoot." },

      { kind: "finale", image: "gsc-home",
        caption: "a standby generator, installed, and nobody worried." }
    ]
  },

  {
    id: "coastal",
    number: "06",
    client: "Coastal Synthetic Turf",
    title: "a site brought up to date",
    disciplines: ["web & ui", "advertising", "motion"],
    year: "2026",
    role: "designer",
    deliverables: [
      "homepage redesign",
      "putting-greens page",
      "Meta static ads",
      "city versions for six markets",
      "Google display for Top Turf",
      "before-and-after film"
    ],
    line: "a turf installer's website made modern, and everything that points to it.",
    cover: { image: "coastal-film-still" },
    next: "nancy",
    projects: ["coastal-turf"],
    sections: [
      { kind: "cards", items: [
        { bg: "linear-gradient(155deg, #86a934 0%, #4f7a22 48%, #1f3a18 100%)", ink: "#F3F1EC", title: "overview",
          body: "Coastal Synthetic Turf installs artificial grass across Florida, from Tampa and Orlando to Naples, Jupiter and Jacksonville. in 2026 i redesigned their website, a new homepage and a page of its own for putting greens, and made the ads and the short film that send people to it.",
          stat: ["6", "locations across Florida"] },
        { bg: "linear-gradient(170deg, #f5f7ee, #dde5cc)", ink: "#1a2214", title: "challenge",
          body: "a turf company sells a finished yard, and the website is where a homeowner decides whether to believe it. the brief was to bring the site up to date: a cleaner, modern layout, real installs up front instead of promises, surfaces sorted by what people actually use them for, and the free estimate never more than one tap away, from any of six locations.",
          stat: ["1 tap", "to the free estimate"] },
        { bg: "radial-gradient(120% 80% at 100% 100%, rgba(110, 138, 44, .72), transparent 62%), #11160e", ink: "#F3F1EC", title: "sorted by use",
          body: "nobody shops for turf in the abstract. they shop for a yard the dog can run on, a pool deck that stays cool, a front lawn that never needs mowing. the homepage leads with those uses, backs each one with a project photo, and lets the warranty and the six locations answer the last questions before the form.",
          stat: ["by use", "dogs, pool decks, front lawns"] }
      ] },

      { kind: "quote", text: "show the finished yard first." },

      { kind: "full", video: "coastal-film-01",
        caption: "from bare, to barefoot: a dry backyard turns green in sixteen seconds, then closes on a free estimate." },

      { kind: "full", image: "coastal-turf-01",
        caption: "the new homepage, top to bottom." },

      { kind: "full", image: "coastal-turf-02",
        caption: "putting greens, on a page of their own." },

      { kind: "text", title: "putting greens",
        body: "putting greens are a different buyer with a different budget, so they got their own page instead of a line on the homepage. it speaks to the golfer: short game, custom shapes, the green in the backyard at golden hour, and the same free estimate at the end." },

      { kind: "text", title: "what points to it",
        body: "every ad ends on a free estimate, so every ad is a door into the new site. the statics keep the same look: real yards, the green of the logo, a dog on the lawn, mud that dries in an hour, an evening on the patio, five reasons to switch. each one ships in 4:5 and 9:16." },

      { kind: "flight", words: ["feed", "yard"], tag: "Instagram · @coastalsyntheticturf",
        ig: [{ prefix: "coastal", handle: "coastalsyntheticturf", avatar: "coastal-avatar" }],
        images: ["coastal-r1-01", "coastal-ad-01", "coastal-ad-03", "coastal-ad-05", "coastal-r1-02", "coastal-ad-08", "coastal-ad-09", "coastal-ad-02", "coastal-r1-03", "coastal-ad-04", "coastal-ad-06", "coastal-ad-11", "coastal-ad-07", "coastal-ad-10"],
        caption: "paid social for the free estimate." },

      { kind: "text", title: "one ad, six cities",
        body: "Florida is not one market. the city static runs the same layout in Tampa, Orlando, Naples, Jacksonville, Jupiter and Fort Myers, each with its own phone number, so the ad reads as local and the call goes to the market it came from." },

      { kind: "strip", ig: { handle: "coastalsyntheticturf", avatar: "coastal-avatar" },
        images: ["coastal-city-01", "coastal-city-02", "coastal-city-03", "coastal-city-04", "coastal-city-05", "coastal-city-06"],
        caption: "one layout, six markets, six phone numbers." },

      { kind: "text", title: "Top Turf",
        body: "Top Turf is the factory side of the business, in Doral, and it runs on Google instead of the feed. same look, other placements: where the turf comes from, the rating, and a Spanish version for South Florida." },

      { kind: "trio", images: ["topturf-01", "topturf-02", "topturf-03"],
        caption: "Google display: straight from the source, 4.7 stars from 220 reviews, and the Spanish version." },

      { kind: "text", title: "holding it together",
        body: "the film, the ads in six cities, the Google placements and both pages share one green, one photo style and one ending: a free estimate. whatever a homeowner sees first, the site they land on looks like the company they were promised." },

      { kind: "finale", image: "coastal-film-end",
        caption: "golden hour on a backyard putting green, a frame from the film work." }
    ]
  }
];

/* What the site shows, in this order. A paused story stays above; case.js
   sends its old links to its first project in the work grid. */
const STORIES = STORIES_ALL.filter(function (s) { return !s.paused; });
