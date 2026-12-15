/* ---------------------------------------------------------------------------
   SELECTED STORIES
   ---------------------------------------------------------------------------
   Four long-form case studies. Everything here is written from what is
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
--------------------------------------------------------------------------- */

const STORIES = [
  {
    id: "coastal",
    number: "01",
    client: "Coastal Synthetic Turf",
    title: "A Site Brought Up to Date",
    disciplines: ["Web & UI", "Advertising", "Motion"],
    year: "2026",
    role: "Designer",
    deliverables: [
      "Homepage redesign",
      "Putting-greens page",
      "Meta static ads",
      "City versions for six markets",
      "Google display for Top Turf",
      "Before-and-after film"
    ],
    line: "A turf installer's website made modern, and everything that points to it.",
    cover: { image: "coastal-film-still" },
    next: "gut1",
    projects: ["coastal-turf"],
    sections: [
      { kind: "text", title: "Overview",
        body: "Coastal Synthetic Turf installs artificial grass across Florida, from Tampa and Orlando to Naples, Jupiter and Jacksonville. In 2026 I redesigned their website, a new homepage and a page of its own for putting greens, and made the ads and the short film that send people to it." },

      { kind: "full", video: "coastal-film-01",
        caption: "From bare, to barefoot: a dry backyard turns green in sixteen seconds, then closes on a free estimate." },

      { kind: "text", title: "Challenge",
        body: "A turf company sells a finished yard, and the website is where a homeowner decides whether to believe it. The brief was to bring the site up to date: a cleaner, modern layout, real installs up front instead of promises, surfaces sorted by what people actually use them for, and the free estimate never more than one tap away, from any of six locations." },

      { kind: "full", image: "coastal-turf-01",
        caption: "The new homepage, top to bottom." },

      { kind: "text", title: "Sorted by use",
        body: "Nobody shops for turf in the abstract. They shop for a yard the dog can run on, a pool deck that stays cool, a front lawn that never needs mowing. The homepage leads with those uses, backs each one with a project photo, and lets the warranty and the six locations answer the last questions before the form." },

      { kind: "full", image: "coastal-turf-02",
        caption: "Putting greens, on a page of their own." },

      { kind: "quote", text: "Show the finished yard first." },

      { kind: "text", title: "Putting greens",
        body: "Putting greens are a different buyer with a different budget, so they got their own page instead of a line on the homepage. It speaks to the golfer: short game, custom shapes, the green in the backyard at golden hour, and the same free estimate at the end." },

      { kind: "text", title: "What points to it",
        body: "Every ad ends on a free estimate, so every ad is a door into the new site. The statics keep the same look: real yards, the green of the logo, a dog on the lawn, mud that dries in an hour, an evening on the patio, five reasons to switch. Each one ships in 4:5 and 9:16." },

      { kind: "flight", words: ["Feed", "Yard"], tag: "Instagram · @coastalsyntheticturf",
        ig: [{ prefix: "coastal", handle: "coastalsyntheticturf", avatar: "coastal-avatar" }],
        images: ["coastal-r1-01", "coastal-ad-01", "coastal-ad-03", "coastal-ad-05", "coastal-r1-02", "coastal-ad-08", "coastal-ad-09", "coastal-ad-02", "coastal-r1-03", "coastal-ad-04", "coastal-ad-06", "coastal-ad-11", "coastal-ad-07", "coastal-ad-10"],
        caption: "Paid social for the free estimate." },

      { kind: "text", title: "One ad, six cities",
        body: "Florida is not one market. The city static runs the same layout in Tampa, Orlando, Naples, Jacksonville, Jupiter and Fort Myers, each with its own phone number, so the ad reads as local and the call goes to the market it came from." },

      { kind: "strip", ig: { handle: "coastalsyntheticturf", avatar: "coastal-avatar" },
        images: ["coastal-city-01", "coastal-city-02", "coastal-city-03", "coastal-city-04", "coastal-city-05", "coastal-city-06"],
        caption: "One layout, six markets, six phone numbers." },

      { kind: "text", title: "Top Turf",
        body: "Top Turf is the factory side of the business, in Doral, and it runs on Google instead of the feed. Same look, other placements: where the turf comes from, the rating, and a Spanish version for South Florida." },

      { kind: "trio", images: ["topturf-01", "topturf-02", "topturf-03"],
        caption: "Google display: straight from the source, 4.7 stars from 220 reviews, and the Spanish version." },

      { kind: "text", title: "Holding it together",
        body: "The film, the ads in six cities, the Google placements and both pages share one green, one photo style and one ending: a free estimate. Whatever a homeowner sees first, the site they land on looks like the company they were promised." },

      { kind: "finale", image: "coastal-film-end",
        caption: "Golden hour on a backyard putting green, a frame from the film work." }
    ]
  },

  {
    id: "gut1",
    number: "02",
    client: "equilibri-o",
    title: "AI Product Universe",
    disciplines: ["Advertising", "AI-Assisted", "Product Imagery"],
    year: "2026",
    role: "Designer",
    deliverables: [
      "Studio product imagery",
      "Texture and ingredient shots",
      "Packaging-format concepts",
      "Lifestyle scenes",
      "Atmospheric brand imagery",
      "One-palette art direction"
    ],
    line: "A whole product world for one tub, generated rather than shot.",
    cover: { image: "equilibrio-gut1-01" },
    next: "sky18",
    projects: ["equilibrio-gut1"],
    sections: [
      { kind: "text", title: "Overview",
        body: "Gut 1 is a single product: a 435 g tub of lemon-lychee powder, a fiber, prebiotic, enzyme, electrolyte and amino-acid blend. Fifteen images build the entire visual world around it, all AI-assisted, all held to one palette." },

      { kind: "text", title: "Challenge",
        body: "A launch product has no photo library, and a campaign needs one before it can start. There is no budget logic in booking a studio, a stylist, a model and a location for a single SKU with no history. The pack design is real and fixed. Everything around it had to be made." },

      { kind: "text", title: "Creative approach",
        body: "Rather than generate fifteen unrelated images, I worked in four families: studio, texture, format and life. Each answers a different question a buyer asks, and together they cover a launch. What is it, what is inside, how does it arrive, and who is it for." },

      { kind: "trio", images: ["equilibrio-gut1-04", "equilibrio-gut1-05", "equilibrio-gut1-06"],
        caption: "Studio: a reflective sweep, a plinth in hard light, and a block with the shadow thrown long." },

      { kind: "text", title: "One light, one palette",
        body: "What makes a generated set read as one shoot is discipline about light. Every studio frame takes the same key from the upper left and the same sage-on-bone palette, so the shadows fall the same way from image to image and the label holds the same value. Nothing here is warmer or cooler than anything else." },

      { kind: "quote", text: "The pack never changes. Everything around it does." },

      { kind: "aside", image: "equilibrio-gut1-11", title: "What is inside",
        body: "Three tubs stacked with the middle one tipped and the powder running out onto the surface. It is the only frame that opens the product, and it is the one that makes the other fourteen credible: without it the tub is a shape, and with it there is something to buy." },

      { kind: "trio", images: ["equilibrio-gut1-09", "equilibrio-gut1-10", "equilibrio-gut1-14"],
        caption: "Format: a moulded pulp tray, a loose flat lay, and a clear carry bag." },

      { kind: "text", title: "How it arrives",
        body: "The format family does work beyond advertising. A pulp tray, a scattered set and a transparent multipack are three subscription and retail scenarios rendered before anyone commits to tooling. They are proposals as much as they are assets, and they cost nothing to revise." },

      { kind: "trio", images: ["equilibrio-gut1-03", "equilibrio-gut1-07", "equilibrio-gut1-08"],
        caption: "Life: a hand reaching across a kitchen counter, the tub held at the waist in activewear, and a glass poured at home." },

      { kind: "text", title: "People, kept quiet",
        body: "The lifestyle frames stay deliberately low-key. No faces held to camera, no expression selling a feeling. A hand reaching, a torso, someone drinking while looking away. That keeps the product as the subject and stays out of the uncanny territory that generated faces walk into." },

      { kind: "duo", images: ["equilibrio-gut1-13", "equilibrio-gut1-15"],
        caption: "Atmosphere: caustics through shallow water, and the tub held up against cloud." },

      { kind: "duo", images: ["equilibrio-gut1-01", "equilibrio-gut1-02"],
        caption: "Carried: a string market bag with lemons, and the tub going into a gym bag." },

      { kind: "flight", words: ["Fifteen", "frames"], tag: "Studio, texture, format, life",
        images: ["equilibrio-gut1-04", "equilibrio-gut1-11", "equilibrio-gut1-09", "equilibrio-gut1-03", "equilibrio-gut1-13", "equilibrio-gut1-05", "equilibrio-gut1-10", "equilibrio-gut1-07", "equilibrio-gut1-01", "equilibrio-gut1-06", "equilibrio-gut1-14", "equilibrio-gut1-08", "equilibrio-gut1-15", "equilibrio-gut1-02", "equilibrio-gut1-12"],
        caption: "The whole set, one tub in every frame." },

      { kind: "text", title: "What the library was for",
        body: "The challenge was a launch with nothing to show, and the fifteen frames were never the end product. They were what let the campaign start. The same tub, the same light and the same sage carried straight into paid social: twenty-one ads, each a different way into one claim, five bottles or one scoop. A notes-app list, a text thread, a search bar, the co-founder holding the tub. Because the product already existed as a rendered asset, a new angle cost a layout, not a shoot." },

      { kind: "wall", ig: { handle: "equilibri.o", avatar: "eq-avatar" },
        images: ["eq-ad-11", "eq-gut1-ads-01", "eq-ad-01", "eq-ad-05", "eq-ad-12", "eq-gut1-ads-02", "eq-ad-02", "eq-ad-08", "eq-ad-13", "eq-gut1-ads-03", "eq-ad-03", "eq-ad-06", "eq-ad-14", "eq-gut1-ads-04", "eq-ad-04", "eq-ad-07", "eq-ad-15", "eq-gut1-ads-05", "eq-ad-09", "eq-ad-10", "eq-ad-16"],
        caption: "Twenty-one ads from the Gut 1 launch." },

      { kind: "text", title: "Holding it together",
        body: "Fifteen images, one sage green, one light direction, one pack rendered consistently enough that the label reads the same in every frame. The set is meant to be used together, and the rule that makes that possible is the one it never breaks." },

      { kind: "finale", image: "equilibrio-gut1-12",
        caption: "One tub, one pedestal, nothing else in the room." }
    ]
  },

  {
    id: "sky18",
    number: "03",
    client: "Sky 18 Capital",
    title: "Rebrand and Rollout",
    disciplines: ["Branding", "Web & UI", "Motion"],
    year: "2026",
    role: "Designer",
    deliverables: [
      "Logotype and mark",
      "Colour and type system",
      "Website design",
      "Email newsletter and signature",
      "LinkedIn graphics",
      "Brand film"
    ],
    line: "A private lender rebuilt from the mark out to the live site.",
    cover: { image: "sky18-rebrand-01" },
    next: "nancy",
    projects: ["sky18-rebrand", "sky18-site", "sky18-film"],
    sections: [
      { kind: "text", title: "Overview",
        body: "Sky 18 Capital is a private lending firm in North Miami that funds real estate investors. The rebrand covers the mark, the palette, the website, the email system and the social graphics, and ends with the live site at sky18capital.com and a brand film." },

      { kind: "text", title: "Challenge",
        body: "Private lending sells on trust and speed at the same time. The identity had to look like an institution a broker would send a deal to, and still move at the pace the category promises. Nothing in the category's usual toolkit — stock skylines, gold gradients — does both." },

      { kind: "duo", images: ["sky18-rebrand-01", "sky18-rebrand-03"],
        caption: "The lockup set on charcoal and on white: horizontal, stacked and the mark on its own." },

      { kind: "text", title: "The mark",
        body: "The symbol reads two ways at once: a skyline of vertical bars and a bar chart. It carries the property side and the capital side in one shape, and it survives being shrunk to a favicon or a LinkedIn avatar because it has no detail to lose." },

      { kind: "quote", text: "Capital that moves as fast as your next deal." },

      { kind: "aside", image: "sky18-rebrand-05", title: "Palette",
        body: "Five named colours: Charcoal Trust, Skyline Blue, Capital Blue, Limestone White and Sandstone Beige. The blues carry the finance signal, and the two warm neutrals keep the documents and long-form pages from reading as cold." },

      { kind: "text", title: "The site",
        body: "The website was designed around the questions an investor actually arrives with. Three loan programs — fix and flip, bridge loans and ground-up construction — then a five-step funding review, a checklist of the documents to prepare before requesting terms, a map of the Florida markets served, a comparison table across programs, and a form to submit a deal." },

      { kind: "full", image: "sky18-site-01",
        caption: "The live site at sky18capital.com, top to bottom." },

      { kind: "text", title: "The system in use",
        body: "Beyond the site, the identity had to hold in the places a lender actually appears: a campaign newsletter, an email signature that doubles as a business card, and a LinkedIn set covering the profile banner, the post format and the profile frame." },

      { kind: "trio", images: ["sky18-rebrand-06", "sky18-rebrand-07", "sky18-rebrand-08"],
        caption: "Email newsletter, email signature and the LinkedIn graphics." },

      { kind: "text", title: "Motion",
        body: "A 78-second brand film closes the rollout, introducing the firm and the three programs in the same palette and type the rest of the system uses." },

      { kind: "reel", videos: ["sky18-film-01"],
        caption: "The brand film." },

      { kind: "full", image: "sky18-rebrand-02",
        caption: "We are private lenders." }
    ]
  },

  {
    id: "nancy",
    number: "04",
    client: "Dra. Nancy Valdés",
    title: "Beauty from the Inside Out",
    disciplines: ["Branding", "Art Direction", "Social"],
    year: "2021–2026",
    role: "Designer and art director",
    deliverables: [
      "Logotype and monogram",
      "Colour and type system",
      "Business card, letterhead and prescription pad",
      "Instagram system, 2025",
      "Idunna: shopfront, menu, values and wall lettering",
      "Instagram feed, 2026",
      "Campaign and presentation templates"
    ],
    line: "An anti-ageing doctor who wanted to look like medicine and feel like beauty.",
    cover: { image: "nancy-brand-04" },
    next: "gsc",
    projects: ["nancy-valdes-brand", "nancy-valdes-social", "nancy-valdes-2026"],
    sections: [
      { kind: "text", title: "Overview",
        body: "Dra. Nancy Valdés runs a personal practice in anti-ageing and aesthetic medicine in Mexico: biostimulators, fillers, Botox, hormonal optimisation, peptides. The work started with her identity and kept going: stationery, a prescription pad, and the Instagram feed that does most of her talking, in Spanish, year after year." },

      { kind: "full", image: "nancy-brand-02",
        caption: "The wordmark on violet: “Dra.” set small, the name in a high-contrast serif, the specialty underneath." },

      { kind: "text", title: "Challenge",
        body: "The category pulls two ways. Clinics borrow the hospital, white and teal and a stock stethoscope, and lose the beauty. Salons borrow fashion and lose the medicine. Her patients are trusting a doctor with their face, so the brand had to carry clinical authority without going cold, and warmth without looking like a spa." },

      { kind: "duo", images: ["nancy-brand-03", "nancy-brand-05"],
        caption: "The monogram on blush, and the same curve drawn around a face in the campaign imagery." },

      { kind: "text", title: "The mark",
        body: "The monogram is one continuous line that turns back on itself, two arcs meeting in the middle. It is there to say what the practice does without showing a needle: what happens inside shows on the outside. Drawn as a single stroke, it holds at the size of an Instagram avatar and still reads as a signature on a prescription." },

      { kind: "quote", text: "What happens inside shows on the outside." },

      { kind: "aside", image: "nancy-brand-06", title: "Palette",
        body: "Violet for the doctor: serious, a little regal, nothing like the teal every clinic in town uses. Terracotta for the body and for anything that should be acted on. Blush and lavender as grounds, so skin tones sit naturally on them. Four colours, and every piece uses at most three." },

      { kind: "full", image: "nancy-brand-07",
        caption: "A sharp, high-contrast serif for the name and the headlines, a quiet sans for everything clinical." },

      { kind: "text", title: "Paper",
        body: "A doctor's brand is handed over the desk before it is ever seen online. The business card puts the monogram alone on violet and the details on blush. The letterhead and the prescription pad carry the same corner curve and a soft violet gradient, so a prescription looks like it came from the same place as the feed." },

      { kind: "full", image: "nancy-brand-09",
        caption: "Stationery set: letterhead, envelope, cards and the materials around them." },

      { kind: "duo", images: ["nancy-brand-08", "nancy-brand-11"],
        caption: "Business card, and the prescription pad." },

      { kind: "aside", image: "nancy-bio", title: "The face of it",
        body: "Patients book a doctor before they book a treatment, so her own portrait does real work: the bio, the anniversary posts, the moments where the feed speaks in the first person. The brand stays quiet around her, violet and the curve, and lets her be the one people recognise." },

      { kind: "text", title: "Then, Idunna",
        body: "In 2022 Dra. Nancy opened Idunna, a wellness centre around her practice, and the brand work grew with her: a name, a wordmark, the line “Improvement from the inside out”, and the harder question of how a place and a doctor can share one look without becoming the same thing. The answer was difference without distance. Idunna got its own name and voice; it kept her violet, her serif and her paper." },

      { kind: "brandfilm", label: "Dra. Nancy Valdés · Idunna · brand system",
        marks: {
          symbol: { file: "nancy-symbol.svg", ar: "94.32 / 254.87", label: "The curve, Dra. Nancy Valdés's symbol" },
          lockup: { file: "nancy-lockup.svg", ar: "1080 / 312.31", size: "1080 × 312", label: "Dra. Nancy Valdés logo with the curve" },
          wordmark: { file: "nancy-wordmark.svg", ar: "964.07 / 312.31", label: "Dra. Nancy Valdés wordmark" },
          second: { file: "idunna-lockup.svg", ar: "1592.7 / 585.9", size: "1593 × 586", label: "Idunna logo, Improvement from the inside out" },
          pattern: { file: "idunna-wordmark.svg", ar: "1592.7 / 452", label: "Idunna wordmark" }
        },
        colors: { violet: "#7A5B8E", blush: "#EEDBD3", terracotta: "#D86543", sage: "#97A37D", lavender: "#CFC7DE", deep: "#2E2236", ink: "#1E1A22" },
        palette: [
          { name: "Violet", hex: "#7A5B8E", ink: "#F3F1EC", use: "the doctor" },
          { name: "Terracotta", hex: "#D86543", ink: "#F3F1EC", use: "the action" },
          { name: "Blush", hex: "#EEDBD3", ink: "#2E2236", use: "ground" },
          { name: "Rose", hex: "#E7BFC8", ink: "#2E2236", use: "ground" },
          { name: "Lavender", hex: "#CFC7DE", ink: "#2E2236", use: "ground" },
          { name: "Sage", hex: "#97A37D", ink: "#1E1A22", use: "Idunna" }
        ],
        caption: "The two marks as one system: the curve, her name, the place, the colours they share." },

      { kind: "duo", images: ["nancy-idunna-front", "nancy-idunna-front-video"],
        caption: "The shopfront: the render, and the front as it stands now." },

      { kind: "duo", images: ["nancy-idunna-card", "nancy-idunna-cover"],
        caption: "One card carries both names; on its own, Idunna turns sage." },

      { kind: "aside", image: "nancy-idunna-values", title: "Inside the walls",
        body: "A wellness centre is mostly rooms and waiting, so the brand moved onto the walls: the values printed for the team, and short lines in the treatment rooms, like “Make yourself a priority” beside a mirror, set in the same serif as the feed." },

      { kind: "duo", images: ["nancy-idunna-menu", "nancy-idunna-wall"],
        caption: "The menu of services with the mission inside, and wall lettering for a treatment room, measured to the mirror beside it." },

      { kind: "text", title: "Two feeds, one hand",
        body: "Instagram is where most patients meet them first. Her feed explains one procedure per post, PDRN, Botox, fibroblasts, menopause, with her face carrying the frame. Idunna's feed speaks for the place: the opening, the anniversary, the serums and the rooms. Different jobs, same type, same curve, so a patient moving from one to the other never feels they have changed clinics." },

      { kind: "flight", words: ["Dra. Nancy", "Idunna"], tag: "Instagram · @dra.nancyvaldes · @idunna.mx",
        ig: [{ prefix: "nancy-ig-nancy", handle: "dra.nancyvaldes", avatar: "nancy-avatar" },
             { prefix: "nancy-ig-idunna", handle: "idunna.mx", avatar: "idunna-avatar" }],
        images: ["nancy-ig-nancy-01", "nancy-ig-idunna-01", "nancy-ig-nancy-02", "nancy-ig-idunna-02", "nancy-ig-nancy-03", "nancy-ig-idunna-03", "nancy-ig-nancy-04", "nancy-ig-idunna-04", "nancy-ig-nancy-05", "nancy-ig-idunna-05", "nancy-ig-nancy-06", "nancy-ig-idunna-06", "nancy-ig-nancy-07", "nancy-ig-idunna-07", "nancy-ig-nancy-08", "nancy-ig-idunna-08", "nancy-ig-nancy-09", "nancy-ig-idunna-09", "nancy-ig-nancy-10", "nancy-ig-idunna-10", "nancy-ig-nancy-11", "nancy-ig-idunna-11", "nancy-ig-nancy-12", "nancy-ig-idunna-12"],
        caption: "Twenty-four posts from 2025, from both feeds." },

      { kind: "text", title: "Social, 2026",
        body: "The phone's own interface became the hook. A system notification floats over a close crop and asks a yes or no question. It stops the thumb because it looks like something that happened on the screen, not like an ad, and it lets one question carry each topic: hair loss, biostimulators, Botox myths, laser in summer, peptides." },

      { kind: "strip", ig: { handle: "dra.nancyvaldes", avatar: "nancy-avatar" },
        images: ["nancy-2026-01", "nancy-2026-02", "nancy-2026-03", "nancy-2026-04", "nancy-2026-05"],
        caption: "The 2026 feed, built on the notification as a frame." },

      { kind: "text", title: "Holding it together",
        body: "Five years in, the identity has absorbed new treatments, a second name, two feed directions and a lot of paper, and it still looks like one doctor. The rule that makes that possible is simple: violet speaks for her, terracotta asks for something, and the curve signs everything." },

      { kind: "finale", image: "nancy-brand-01",
        caption: "Campaign imagery: light split across the skin." }
    ]
  },
  {
    id: "gsc",
    number: "05",
    client: "Generator Supercenter",
    title: "AI Campaign Series",
    disciplines: ["Creative Direction", "AI Video", "Storyboarding"],
    year: "2026",
    role: "Creative director",
    deliverables: [
      "Two recurring characters",
      "Scripts and storyboards",
      "Image prompts and approved stills",
      "Image-to-video animation",
      "Voice design and Spanish versions",
      "Edits in 9:16 and 16:9, from 15 seconds to three minutes"
    ],
    line: "A whole ad campaign made with AI, starring a dealer and a talking outlet.",
    cover: { image: "gsc-hero" },
    next: "coastal",
    projects: ["generac-ai-film"],
    sections: [
      { kind: "text", title: "Overview",
        body: "Generator Supercenter sells and installs Generac home standby generators across Miami-Dade and Broward. They asked for a campaign made entirely with AI: ads that sell real products, answer real questions, and keep coming every few weeks. Over 2026 that became a series of ten videos with two recurring characters, cut vertical and widescreen, in English and Spanish." },

      { kind: "full", video: "gsc-film-06",
        caption: "Video 6, widescreen: why an install takes time, from permits in Dade and Broward to the final inspection." },

      { kind: "text", title: "Challenge",
        body: "A generator is a considered purchase, and buyers arrive with questions. Will it run the air conditioning? How long does it last in a hurricane? Is solar enough? A dealer can answer those on the phone, one call at a time. The campaign needed a format that could carry a real explanation for ninety seconds, hold attention in a feed, and be produced every few weeks without a crew." },

      { kind: "text", title: "Two characters",
        body: "So the campaign got a cast. The owner, drawn as a calm, fatherly expert in a blue company shirt, never joking and never worried. Beside him, a red outlet with a white face: curious and playful, the one who asks what the viewer is thinking. Every video is a conversation between the two, which turns a sales pitch into a scene." },

      { kind: "duo", images: ["gsc-ceo", "gsc-mascot"],
        caption: "The owner and the outlet: one look, fixed for every video." },

      { kind: "cast", rows: ["gsc-cast-ceo", "gsc-cast-mascot"] },

      { kind: "quote", text: "Script locked, storyboard, approved stills. Only then does anything move.",
        boards: ["gsc-sb-01", "gsc-sb-02", "gsc-sb-03", "gsc-sb-04", "gsc-sb-05", "gsc-sb-06", "gsc-sb-07", "gsc-sb-08", "gsc-sb-09", "gsc-sb-10", "gsc-sb-11", "gsc-sb-12", "gsc-sb-13", "gsc-sb-14", "gsc-sb-15", "gsc-sb-16", "gsc-sb-17", "gsc-sb-18"] },

      { kind: "text", title: "From script to screen",
        body: "The order never changes. The script is locked first and every line is checked for what the video model can say cleanly. Each scene is boarded, generated as a still and approved before it is animated, so the characters, the weather and the logo on the shirt hold across a whole video. Image-to-video then animates only the approved frame. Voices are replaced in post with two fixed voices, and the Spanish versions get their own voice and lip sync." },

      { kind: "full", image: "gsc-board-04", size: "mid",
        caption: "Storyboard for Video 4, on generator maintenance: ten scenes, each with its line." },

      { kind: "aside", image: "gsc-board-09", title: "Built on questions",
        body: "Video 9 asks South Florida's question: solar, or a standby generator? The sky goes from sunny to dark and back, with one short line per scene." },

      { kind: "trio", images: ["gsc-warehouse", "gsc-storm", "gsc-office"],
        caption: "Approved stills: the warehouse, a storm with a propane gauge, the office with the install plans." },

      { kind: "reel", phone: true, videos: ["gsc-vid-04", "gsc-vid-05", "gsc-vid-10"],
        caption: "Vertical cuts: maintenance, running through a hurricane, protecting the panel from surges." },

      { kind: "flight", words: ["Script", "Screen"], tag: "Two characters, ten videos",
        images: ["gsc-pointing", "gsc-warehouse", "gsc-ceo", "gsc-storm", "gsc-brick", "gsc-mascot-angry", "gsc-office", "gsc-home", "gsc-mascot", "gsc-hero", "gsc-board-09", "gsc-board-04"],
        caption: "Frames from the series." },

      { kind: "text", title: "Between episodes",
        body: "A video answers a question; it does not carry a deadline. A standby generator takes 90 to 120 days from first call to final inspection, so the offer has to reach people months before the storm does. The static ads do that job between episodes: storm season in spring, the fall offers, Black Friday, then Christmas, Hanukkah and holiday installs. They borrow the cast and the look of the series, so the dealer reads as one voice whether a post moves or not. Each one ships in 4:5, 9:16 and 1:1, in English and Spanish." },

      { kind: "strip", ig: { handle: "generatorsupercentersfl", avatar: "gsc-avatar" },
        images: ["gsc-ad-06", "gsc-ad-07", "gsc-ad-08", "gsc-ad-09", "gsc-ad-10", "gsc-ad-11", "generac-dealer-01", "generac-dealer-02", "generac-dealer-03", "generac-dealer-04", "gsc-ad-01", "gsc-ad-02", "gsc-ad-03", "gsc-ad-04", "gsc-ad-05", "generac-dealer-05", "gsc-ad-12", "gsc-ad-13", "gsc-ad-14", "gsc-ad-15", "gsc-ad-16", "gsc-ad-17", "gsc-ad-18", "gsc-ad-19", "gsc-ad-20", "gsc-ad-21", "gsc-ad-22"],
        caption: "Twenty-seven ads from one year of the calendar." },

      { kind: "text", title: "What it did",
        body: "The series gave the dealer a steady voice in the feed: one question per video, answered by the same two faces, in two languages. The client counts these ads among the reasons sales went up this year, and the production method means the next video starts from a locked script rather than a shoot." },

      { kind: "finale", image: "gsc-home",
        caption: "A standby generator, installed, and nobody worried." }
    ]
  }
];
