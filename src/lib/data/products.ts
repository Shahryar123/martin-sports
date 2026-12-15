import type { Product } from "@/types";

/**
 * MARTIN SPORTS CATALOG
 *
 * Real Martin Sports Gear products, photographed in-house (source photos in
 * /public/products/<slug>/). Prices are intentionally NOT published on the
 * storefront: every product is "Price on WhatsApp", so `price` is 0 here
 * (an internal, admin-only field — see `Product.price`).
 *
 * Copy (descriptions, features, specs) is written from what is visible in
 * the product photography. Anything that can't be confirmed from a photo
 * (exact weights, sizes in stock) is phrased as "confirm on WhatsApp"
 * rather than stated as fact.
 */
const createdAt = "2026-12-13T00:00:00.000Z";
const updatedAt = "2026-12-16T00:00:00.000Z";

/** Photos live at /public/products/<slug>/<slug>-<view>.jpg — the first
 * view is the main image shown on cards and at the top of the gallery. */
function productImages(slug: string, views: string[]): string[] {
  return views.map((view) => `/products/${slug}/${slug}-${view}.jpg`);
}

const HANDEDNESS = [
  { id: "right-hand", label: "Right-Handed", inStock: true },
  { id: "left-hand", label: "Left-Handed", inStock: true },
];

const BATTING_GLOVE_CARE = [
  "Air-dry after every session — never leave gloves zipped in a kit bag while damp",
  "Wear cotton inner gloves to absorb sweat and extend the life of the palm",
  "Wipe the outer PU with a slightly damp cloth; avoid harsh detergents",
  "Store flat, away from direct sunlight and heat",
];

const PAD_CARE = [
  "Wipe clean with a damp cloth after play and let dry naturally",
  "Fasten the straps when storing so the pads keep their shape",
  "Keep away from direct heat sources, which can harden the outer PU",
];

const THIGH_GUARD_CARE = [
  "Air-dry after each innings to keep the padding fresh",
  "Spot-clean the outer surface with a damp cloth",
  "Avoid folding the guard — store flat to protect the foam's shape",
];

export const PRODUCTS: Product[] = [
  // ─────────────────────────────── BAT ───────────────────────────────
  {
    id: "p-bat-player-edition",
    slug: "martin-player-edition-english-willow-bat",
    name: "Martin Player Edition English Willow Cricket Bat",
    sku: "MS-BAT-PE01",
    brand: "Martin Sports",
    category: "bats",
    colorway: "Natural willow · Black & Bronze",
    shortDescription:
      "Match-ready English willow bat with a full, powerful profile and a fully knocked-in face — built to score from ball one.",
    description:
      "The Player Edition is Martin Sports Gear's statement bat for serious hardball cricketers. Pressed from English willow and finished with our signature black-and-bronze Player graphics, it carries a full, confident profile with thick edges and a powerful middle that rewards clean, aggressive stroke play.\n\nEvery Player Edition leaves the workshop fully knocked-in, so the face is conditioned and ready for the nets. The handle is wrapped in a textured, shock-absorbing grip for a secure hold through long innings, while the toe is shaped to sit cleanly in the block-hole.",
    features: [
      "Premium English willow blade for a crisp, responsive ping off the middle",
      "Full profile with thick edges — more power on drives, pulls and lofted shots",
      "Fully knocked-in face, ready for net sessions out of the box",
      "Textured, shock-absorbing rubber grip for a secure, comfortable hold",
      "Signature Martin 'Player' black-and-bronze stickers on face and back",
      "Clean, rounded toe that sits naturally in your stance",
    ],
    highlights: [
      { icon: "award", title: "English Willow", description: "Premium-grade willow for real hardball performance." },
      { icon: "zap", title: "Big Sweet Spot", description: "Full profile and thick edges deliver serious power." },
      { icon: "target", title: "Knocked-In", description: "Face conditioned and ready to play straight away." },
    ],
    specifications: [
      { label: "Willow", value: "English Willow" },
      { label: "Edition", value: "Player Edition" },
      { label: "Preparation", value: "Fully knocked-in" },
      { label: "Ball Type", value: "Hardball (leather ball)" },
      { label: "Handle", value: "Round handle with textured rubber grip" },
      { label: "Weight", value: "Confirm on WhatsApp (varies per blade)" },
      { label: "Graphics", value: "Black, white & bronze Martin 'Player' design" },
    ],
    idealFor: [
      "Club, academy and tournament hardball cricket",
      "Top- and middle-order batters who like to play their shots",
      "Players stepping up from Kashmir willow to English willow",
    ],
    inTheBox: ["1 × Martin Player Edition English Willow Bat", "Fitted rubber grip"],
    careTips: [
      "Apply a light coat of raw linseed oil to the exposed willow before the season",
      "Use an anti-scuff sheet and toe guard for extra protection",
      "Avoid cheap, hard or wet balls — they can damage the willow",
      "Store at room temperature, away from damp and direct heat",
    ],
    price: 0,
    currency: "PKR",
    images: productImages("martin-player-edition-english-willow-bat", ["front", "back", "edge"]),
    sizes: [
      { id: "short-handle", label: "Short Handle (SH)", inStock: true },
      { id: "long-handle", label: "Long Handle (LH)", inStock: true },
    ],
    stockStatus: "in-stock",
    featured: true,
    isNew: true,
    bestSeller: true,
    published: true,
    tags: ["english willow", "player edition", "hardball", "cricket bat", "batting"],
    seo: {
      title: "Martin Player Edition English Willow Cricket Bat",
      description:
        "English willow, fully knocked-in hardball cricket bat from Martin Sports Gear. Price on WhatsApp · Cash on Delivery across Pakistan.",
    },
    isPlaceholder: false,
    createdAt,
    updatedAt,
  },

  // ─────────────────────────── BATTING GLOVES ───────────────────────────
  {
    id: "p-gloves-royal-blaze",
    slug: "martin-royal-blaze-batting-gloves",
    name: "Martin Royal Blaze Batting Gloves",
    sku: "MS-GLV-RB01",
    brand: "Martin Sports",
    category: "batting-gloves",
    colorway: "White · Royal Blue & Blaze Orange",
    shortDescription:
      "Classic sausage-finger batting gloves with bold royal-blue and blaze-orange Martin badging, a soft leather palm and a breathable mesh build.",
    description:
      "Royal Blaze pairs a proven, traditional protection layout with a colourway you won't miss at the crease. Plump, segmented finger rolls with grey flex-zone tips absorb impact while still letting your fingers wrap naturally around the handle.\n\nOn the inside, a soft, perforated leather palm gives a tacky, sensitive feel on the bat, and black mesh gussets between the fingers keep air moving through long spells. A white towelling cuff with a branded hook-and-loop strap locks the glove securely in place.",
    features: [
      "Segmented sausage-style finger rolls for proven impact protection",
      "Grey flex-zone tips allow fingers to bend naturally on the handle",
      "Soft, perforated leather palm for grip, feel and ventilation",
      "Breathable black mesh finger gussets keep hands cool",
      "Reinforced side bar and thumb guard on the bottom hand",
      "Towelling wrist cuff with adjustable hook-and-loop strap",
      "Raised royal-blue & blaze-orange Martin logo badges",
    ],
    highlights: [
      { icon: "shield", title: "Sausage Fingers", description: "Proven, high-density segmented finger protection." },
      { icon: "wind", title: "Mesh Ventilation", description: "Perforated palm and mesh gussets keep hands dry." },
      { icon: "grip", title: "Leather Palm", description: "Soft, tacky feel for confident grip on the handle." },
    ],
    specifications: [
      { label: "Style", value: "Sausage-finger (traditional)" },
      { label: "Palm", value: "Soft perforated leather" },
      { label: "Outer", value: "Premium white PU with grey flex tips" },
      { label: "Ventilation", value: "Mesh finger gussets + perforated palm" },
      { label: "Cuff", value: "Towelling cuff, hook-and-loop strap" },
      { label: "Colourway", value: "White / Royal Blue / Blaze Orange" },
      { label: "Sizes", value: "Men's & Youth — confirm on WhatsApp" },
    ],
    idealFor: [
      "Hardball net sessions and match play",
      "Batters who prefer a classic, cushioned sausage-finger feel",
      "Players who want standout colour in the middle",
    ],
    inTheBox: ["1 × Pair of Martin Royal Blaze Batting Gloves"],
    careTips: BATTING_GLOVE_CARE,
    price: 0,
    currency: "PKR",
    images: productImages("martin-royal-blaze-batting-gloves", ["palm-and-back", "back"]),
    sizes: HANDEDNESS,
    stockStatus: "in-stock",
    featured: false,
    isNew: true,
    bestSeller: false,
    published: true,
    tags: ["batting gloves", "sausage finger", "blue", "orange", "gloves"],
    seo: {
      title: "Martin Royal Blaze Batting Gloves",
      description:
        "Sausage-finger cricket batting gloves with leather palm and mesh ventilation. Price on WhatsApp · Cash on Delivery across Pakistan.",
    },
    isPlaceholder: false,
    createdAt,
    updatedAt,
  },
  {
    id: "p-gloves-hex-grip-pro",
    slug: "martin-hex-grip-pro-batting-gloves",
    name: "Martin Hex Grip Pro Batting Gloves",
    sku: "MS-GLV-HX01",
    brand: "Martin Sports",
    category: "batting-gloves",
    colorway: "White · Black Hex & Blaze Orange",
    shortDescription:
      "Pro-style multi-piece batting gloves with hexagon-textured side panels, a flexible split-finger design and a lightweight, ventilated build.",
    description:
      "The Hex Grip Pro is built for batters who want modern, match-day flexibility. Instead of solid rolls, each finger is protected by pre-curved, multi-piece blocks that move with your hand — giving you a lighter glove that breaks in fast and lets you work the ball around.\n\nHexagon-textured panels along the side bar and fingertips add a distinctive look and extra durability where the glove takes the most wear. Inside, a soft leather palm with breathable black mesh keeps the feel on the handle sharp, while the towelling cuff and Martin-branded strap lock everything in.",
    features: [
      "Pre-curved, multi-piece finger blocks for natural movement",
      "Hexagon-textured side bar and fingertip panels for durability",
      "Split-finger construction — light and quick to break in",
      "Soft leather palm with perforations for airflow",
      "Breathable black mesh across the palm and finger gussets",
      "Protective thumb guard with segmented flex zones",
      "Towelling wrist cuff with black & orange Martin strap badge",
    ],
    highlights: [
      { icon: "feather", title: "Lightweight", description: "Multi-piece blocks shave weight without losing protection." },
      { icon: "layers", title: "Hex Armour", description: "Hex-textured panels toughen high-wear zones." },
      { icon: "zap", title: "Pro Flex", description: "Pre-curved fingers move with your hands from day one." },
    ],
    specifications: [
      { label: "Style", value: "Multi-piece / split-finger (pro)" },
      { label: "Palm", value: "Soft perforated leather + mesh" },
      { label: "Outer", value: "White PU with black hexagon-texture panels" },
      { label: "Ventilation", value: "Mesh palm & gussets, perforated palm" },
      { label: "Cuff", value: "Towelling cuff, hook-and-loop strap" },
      { label: "Colourway", value: "White / Black / Blaze Orange" },
      { label: "Sizes", value: "Men's & Youth — confirm on WhatsApp" },
    ],
    idealFor: [
      "Competitive club and tournament batters",
      "Players who want a light, flexible pro-style glove",
      "Fast-scoring batters who rotate the strike and play late",
    ],
    inTheBox: ["1 × Pair of Martin Hex Grip Pro Batting Gloves"],
    careTips: BATTING_GLOVE_CARE,
    price: 0,
    currency: "PKR",
    images: productImages("martin-hex-grip-pro-batting-gloves", ["back", "palm-and-back"]),
    sizes: HANDEDNESS,
    stockStatus: "in-stock",
    featured: true,
    isNew: true,
    bestSeller: true,
    published: true,
    tags: ["batting gloves", "pro", "hexagon", "lightweight", "gloves"],
    seo: {
      title: "Martin Hex Grip Pro Batting Gloves",
      description:
        "Lightweight multi-piece cricket batting gloves with hex-textured panels and leather palm. Price on WhatsApp · Cash on Delivery.",
    },
    isPlaceholder: false,
    createdAt,
    updatedAt,
  },
  {
    id: "p-gloves-blue-gold",
    slug: "martin-blue-gold-edition-batting-gloves",
    name: "Martin Blue & Gold Edition Batting Gloves",
    sku: "MS-GLV-BG01",
    brand: "Martin Sports",
    category: "batting-gloves",
    colorway: "White · Royal Blue & Metallic Gold",
    shortDescription:
      "Eye-catching white and royal-blue batting gloves with metallic-gold finger tips and gold Martin badging — comfort and style in one pair.",
    description:
      "The Blue & Gold Edition brings team-colour flair to a comfortable, all-round batting glove. Thick, cushioned finger rolls in white and royal blue protect against short-pitched bowling, while metallic-gold tips on the bottom-hand fingers add a premium finish.\n\nA soft leather palm with ventilation holes and a mesh-backed gusset keeps the glove breathable, and the long towelling cuff with a Martin Sports Gear strap gives a secure, comfortable fit around the wrist.",
    features: [
      "Two-tone white & royal-blue finger rolls with metallic-gold tips",
      "Thick, cushioned padding for confident protection",
      "Soft leather palm with ventilation holes for feel and airflow",
      "Mesh-backed gussets for breathability between the fingers",
      "Protective thumb roll on the bottom hand",
      "Long towelling cuff with hook-and-loop strap for a secure fit",
      "Raised gold Martin logo badges on hand and cuff",
    ],
    highlights: [
      { icon: "award", title: "Premium Finish", description: "Metallic-gold tips and gold Martin badging." },
      { icon: "shield", title: "Cushioned Rolls", description: "Thick finger padding for all-round protection." },
      { icon: "wind", title: "Breathable", description: "Ventilated leather palm keeps hands fresh." },
    ],
    specifications: [
      { label: "Style", value: "Finger-roll (traditional)" },
      { label: "Palm", value: "Soft perforated leather" },
      { label: "Outer", value: "White & royal-blue PU, metallic-gold tips" },
      { label: "Ventilation", value: "Perforated palm & mesh gussets" },
      { label: "Cuff", value: "Towelling cuff, hook-and-loop strap" },
      { label: "Colourway", value: "White / Royal Blue / Gold" },
      { label: "Sizes", value: "Men's & Youth — confirm on WhatsApp" },
    ],
    idealFor: [
      "Club and school hardball cricket",
      "Teams playing in blue kits",
      "Batters who want comfort with standout looks",
    ],
    inTheBox: ["1 × Pair of Martin Blue & Gold Edition Batting Gloves"],
    careTips: BATTING_GLOVE_CARE,
    price: 0,
    currency: "PKR",
    images: productImages("martin-blue-gold-edition-batting-gloves", ["back", "palm-and-back", "palm-and-back-wide"]),
    sizes: HANDEDNESS,
    stockStatus: "in-stock",
    featured: false,
    isNew: true,
    bestSeller: false,
    published: true,
    tags: ["batting gloves", "blue", "gold", "gloves"],
    seo: {
      title: "Martin Blue & Gold Edition Batting Gloves",
      description:
        "White, royal-blue and gold cricket batting gloves with cushioned finger rolls and leather palm. Price on WhatsApp · Cash on Delivery.",
    },
    isPlaceholder: false,
    createdAt,
    updatedAt,
  },
  {
    id: "p-gloves-black-gold",
    slug: "martin-black-gold-edition-batting-gloves",
    name: "Martin Black & Gold Edition Batting Gloves",
    sku: "MS-GLV-BK01",
    brand: "Martin Sports",
    category: "batting-gloves",
    colorway: "White · Jet Black & Metallic Gold",
    shortDescription:
      "Bold black-and-white batting gloves with metallic-gold accents and glossy black Martin badges — a sharp, premium look with serious protection.",
    description:
      "Black & Gold is the Martin glove for batters who like to make a statement. The contrast black and white finger rolls, metallic-gold tips and glossy black-and-gold Martin badges give it a premium, pro-team look the moment you walk out.\n\nUnderneath the style is solid protection: dense, cushioned finger rolls, a reinforced thumb roll and a padded back-of-hand panel. The soft leather palm with ventilation holes delivers a sensitive feel on the handle, finished with a towelling cuff and secure hook-and-loop strap.",
    features: [
      "Contrast jet-black & white finger rolls with metallic-gold tips",
      "Dense, cushioned padding across fingers and back of hand",
      "Reinforced thumb roll for bottom-hand protection",
      "Soft leather palm with ventilation holes",
      "Glossy black & gold raised Martin badges",
      "Towelling wrist cuff with adjustable strap",
    ],
    highlights: [
      { icon: "award", title: "Statement Style", description: "Black, white and metallic gold — built to stand out." },
      { icon: "shield", title: "Dense Padding", description: "Cushioned rolls and padded back-of-hand panel." },
      { icon: "grip", title: "Leather Palm", description: "Sensitive, tacky feel on the bat handle." },
    ],
    specifications: [
      { label: "Style", value: "Finger-roll (traditional)" },
      { label: "Palm", value: "Soft perforated leather" },
      { label: "Outer", value: "Black & white PU, metallic-gold tips" },
      { label: "Ventilation", value: "Perforated palm" },
      { label: "Cuff", value: "Towelling cuff, hook-and-loop strap" },
      { label: "Colourway", value: "Black / White / Gold" },
      { label: "Sizes", value: "Men's & Youth — confirm on WhatsApp" },
    ],
    idealFor: [
      "Hardball match play and nets",
      "Batters who want a premium black-and-gold look",
      "Pairs perfectly with Martin Black & Gold thigh guards and pads",
    ],
    inTheBox: ["1 × Pair of Martin Black & Gold Edition Batting Gloves"],
    careTips: BATTING_GLOVE_CARE,
    price: 0,
    currency: "PKR",
    images: productImages("martin-black-gold-edition-batting-gloves", ["back", "palm-and-back", "back-wide"]),
    sizes: HANDEDNESS,
    stockStatus: "in-stock",
    featured: false,
    isNew: true,
    bestSeller: false,
    published: true,
    tags: ["batting gloves", "black", "gold", "gloves"],
    seo: {
      title: "Martin Black & Gold Edition Batting Gloves",
      description:
        "Black, white and gold cricket batting gloves with dense padding and leather palm. Price on WhatsApp · Cash on Delivery across Pakistan.",
    },
    isPlaceholder: false,
    createdAt,
    updatedAt,
  },

  // ─────────────────────────────── PADS ───────────────────────────────
  {
    id: "p-pads-wk-black-gold",
    slug: "martin-black-gold-wicket-keeping-pads",
    name: "Martin Black & Gold Wicket-Keeping Pads",
    sku: "MS-PAD-WK01",
    brand: "Martin Sports",
    category: "pads",
    colorway: "Jet Black · Metallic Gold trim",
    shortDescription:
      "Lightweight, low-profile wicket-keeping pads in jet black with metallic-gold piping — built for quick footwork behind the stumps.",
    description:
      "Wicket-keepers spend every ball on the move, so these pads are designed to stay out of the way. A compact, low-profile shape and lightweight build let you squat, spring and dive freely, while the contoured knee section with molded wings protects you when you go down to take the ball.\n\nThe jet-black PU shell features a chevron-stitched shin panel for strength and flexibility, finished with metallic-gold piping and gold Martin badges. Inside, breathable mesh lining and two wide hook-and-loop straps give a secure, comfortable fit through a full day in the field.",
    features: [
      "Compact, low-profile keeper shape for fast footwork",
      "Lightweight build — squat, move and dive without restriction",
      "Contoured knee flap with molded side wings for knee protection",
      "Chevron-stitched shin panel for flexibility and strength",
      "Breathable black mesh inner lining",
      "Two wide hook-and-loop straps for a secure fit",
      "Jet-black PU with metallic-gold piping and gold Martin badges",
    ],
    highlights: [
      { icon: "feather", title: "Keeper-Light", description: "Low-profile build made for constant movement." },
      { icon: "shield", title: "Molded Knee", description: "Contoured knee flap protects when you go down." },
      { icon: "wind", title: "Mesh Lined", description: "Breathable lining keeps you cool all day." },
    ],
    specifications: [
      { label: "Type", value: "Wicket-keeping pads" },
      { label: "Outer", value: "Jet-black PU with metallic-gold piping" },
      { label: "Shin Panel", value: "Chevron-stitched, flexible" },
      { label: "Knee", value: "Contoured knee flap with molded wings" },
      { label: "Lining", value: "Breathable mesh" },
      { label: "Straps", value: "2 × wide hook-and-loop" },
      { label: "Sizes", value: "Men's & Youth — confirm on WhatsApp" },
    ],
    idealFor: [
      "Wicket-keepers in club, school and tournament cricket",
      "Keepers who want light pads that don't slow them down",
      "Completing a black-and-gold Martin kit",
    ],
    inTheBox: ["1 × Pair of Martin Black & Gold Wicket-Keeping Pads"],
    careTips: PAD_CARE,
    price: 0,
    currency: "PKR",
    images: productImages("martin-black-gold-wicket-keeping-pads", ["front", "front-and-back"]),
    stockStatus: "in-stock",
    featured: false,
    isNew: true,
    bestSeller: false,
    published: true,
    tags: ["wicket keeping pads", "keeper", "pads", "black", "gold", "leg guards"],
    seo: {
      title: "Martin Black & Gold Wicket-Keeping Pads",
      description:
        "Lightweight low-profile wicket-keeping pads in black and gold with mesh lining. Price on WhatsApp · Cash on Delivery across Pakistan.",
    },
    isPlaceholder: false,
    createdAt,
    updatedAt,
  },
  {
    id: "p-pads-legend",
    slug: "martin-legend-batting-pads",
    name: "Martin Legend Batting Pads",
    sku: "MS-PAD-LG01",
    brand: "Martin Sports",
    category: "pads",
    colorway: "White · Yellow mesh lining",
    shortDescription:
      "Classic white batting pads with a triple knee roll, full-length vertical bolsters and a bright, breathable yellow mesh lining.",
    description:
      "The Legend is Martin's go-to batting pad for proper, all-day protection. A triple knee roll guards the most vulnerable area, while full-length vertical bolsters run from knee to ankle to spread the impact of short and full deliveries alike. A quilted, diamond-stitched upper knee flap adds extra coverage above the knee.\n\nOn the back, a vivid yellow mesh lining lets air circulate through long innings, and three wide, adjustable straps with buckles keep the pads firmly in place when you're running between the wickets. Clean white PU and a subtle Martin badge give a timeless look for every format.",
    features: [
      "Triple knee roll for maximum knee protection",
      "Full-length vertical bolsters absorb and spread impact",
      "Quilted, diamond-stitched upper knee flap for extra coverage",
      "Breathable yellow mesh lining keeps legs cool",
      "Three wide adjustable straps with buckles for a locked-in fit",
      "Contoured instep and ankle for comfortable running",
      "Classic white PU finish with Martin badge — suits every kit",
    ],
    highlights: [
      { icon: "shield", title: "Triple Knee Roll", description: "Layered protection where you need it most." },
      { icon: "layers", title: "Full Bolsters", description: "Vertical canes spread impact knee to ankle." },
      { icon: "wind", title: "Air Mesh", description: "Yellow mesh lining for all-day breathability." },
    ],
    specifications: [
      { label: "Type", value: "Batting pads" },
      { label: "Knee", value: "Triple knee roll + quilted upper flap" },
      { label: "Shin", value: "Full-length vertical bolsters" },
      { label: "Lining", value: "Breathable yellow mesh" },
      { label: "Straps", value: "3 × wide adjustable straps with buckles" },
      { label: "Outer", value: "White PU" },
      { label: "Sizes", value: "Men's & Youth — confirm on WhatsApp" },
    ],
    idealFor: [
      "Hardball batters at club, school and academy level",
      "Long innings where comfort and breathability matter",
      "Players who want classic, white-kit-friendly pads",
    ],
    inTheBox: ["1 × Pair of Martin Legend Batting Pads"],
    careTips: PAD_CARE,
    price: 0,
    currency: "PKR",
    images: productImages("martin-legend-batting-pads", ["front", "front-and-back", "back-straps"]),
    sizes: HANDEDNESS,
    stockStatus: "in-stock",
    featured: true,
    isNew: true,
    bestSeller: true,
    published: true,
    tags: ["batting pads", "legend", "leg guards", "pads", "white"],
    seo: {
      title: "Martin Legend Batting Pads",
      description:
        "White cricket batting pads with triple knee roll and breathable mesh lining. Price on WhatsApp · Cash on Delivery across Pakistan.",
    },
    isPlaceholder: false,
    createdAt,
    updatedAt,
  },

  // ─────────────────────────── THIGH GUARDS ───────────────────────────
  {
    id: "p-thigh-white-gold",
    slug: "martin-white-gold-combo-thigh-guard",
    name: "Martin White & Gold Combo Thigh Guard",
    sku: "MS-TG-WG01",
    brand: "Martin Sports",
    category: "thigh-guards",
    colorway: "White · Metallic Gold print",
    shortDescription:
      "Two-piece combo thigh guard — outer thigh plus inner thigh — in clean white with a metallic-gold Martin print and striped elastic straps.",
    description:
      "Protect both legs with one set. The White & Gold combo pairs a full-size, contoured outer thigh guard for your front leg with a matching inner thigh guard for the back leg, so you're covered against balls that sneak past the pads from either side.\n\nEach piece is shaped to follow the leg and is padded with dense, impact-absorbing foam. Wide striped elastic straps with hook-and-loop fastening hold the guards firmly without digging in, and the slim profile sits comfortably under whites. Finished in clean white with the metallic-gold Martin Sports Gear logo.",
    features: [
      "Two-piece set: outer thigh guard + inner thigh guard",
      "Contoured shape follows the leg for natural movement",
      "Dense, impact-absorbing foam padding",
      "Wide striped elastic straps with hook-and-loop fastening",
      "Slim profile fits comfortably under cricket whites",
      "Clean white finish with metallic-gold Martin print",
    ],
    highlights: [
      { icon: "layers", title: "2-in-1 Combo", description: "Outer and inner thigh protection in one set." },
      { icon: "shield", title: "Impact Foam", description: "Dense padding absorbs blows from quick bowling." },
      { icon: "target", title: "Secure Fit", description: "Wide elastic straps hold firm without digging in." },
    ],
    specifications: [
      { label: "Type", value: "Combo thigh guard (outer + inner)" },
      { label: "Padding", value: "Dense impact-absorbing foam" },
      { label: "Straps", value: "Striped elastic with hook-and-loop" },
      { label: "Outer", value: "White PU, metallic-gold print" },
      { label: "Handedness", value: "Right- & left-handed available" },
      { label: "Sizes", value: "Men's & Youth — confirm on WhatsApp" },
    ],
    idealFor: [
      "Hardball batters facing quick bowling",
      "Players who want full front- and back-leg thigh protection",
      "White-kit match days",
    ],
    inTheBox: ["1 × Outer thigh guard", "1 × Inner thigh guard"],
    careTips: THIGH_GUARD_CARE,
    price: 0,
    currency: "PKR",
    images: productImages("martin-white-gold-combo-thigh-guard", ["outer-and-inner-set", "outer-and-inner-close-up"]),
    sizes: HANDEDNESS,
    stockStatus: "in-stock",
    featured: false,
    isNew: true,
    bestSeller: false,
    published: true,
    tags: ["thigh guard", "inner thigh guard", "combo", "protection", "white", "gold"],
    seo: {
      title: "Martin White & Gold Combo Thigh Guard",
      description:
        "Two-piece outer + inner cricket thigh guard set in white and gold. Price on WhatsApp · Cash on Delivery across Pakistan.",
    },
    isPlaceholder: false,
    createdAt,
    updatedAt,
  },
  {
    id: "p-thigh-black-gold",
    slug: "martin-black-gold-combo-thigh-guard",
    name: "Martin Black & Gold Combo Thigh Guard",
    sku: "MS-TG-BG01",
    brand: "Martin Sports",
    category: "thigh-guards",
    colorway: "Jet Black · Metallic Gold print",
    shortDescription:
      "Two-piece combo thigh guard in jet black with a bold metallic-gold Martin logo — outer and inner thigh protection with striped elastic straps.",
    description:
      "Our Black & Gold combo gives you complete thigh protection with a look to match. The set includes a large, contoured outer thigh guard and a matching inner thigh guard, so both your front and back legs are covered against deliveries that beat the pad.\n\nDense foam padding absorbs impact, while wide white-and-grey striped elastic straps with hook-and-loop fastening keep each piece locked in place. Ideal under coloured kits and a perfect match for Martin's Black & Gold gloves and keeping pads.",
    features: [
      "Two-piece set: outer thigh guard + inner thigh guard",
      "Jet-black PU with bold metallic-gold Martin logo",
      "Contoured, leg-hugging shape for free movement",
      "Dense, impact-absorbing foam padding",
      "Wide striped elastic straps with hook-and-loop fastening",
      "Available for right- and left-handed batters",
    ],
    highlights: [
      { icon: "layers", title: "2-in-1 Combo", description: "Outer and inner thigh protection in one set." },
      { icon: "award", title: "Black & Gold", description: "Matches the Martin Black & Gold range." },
      { icon: "shield", title: "Impact Foam", description: "Dense padding absorbs blows from quick bowling." },
    ],
    specifications: [
      { label: "Type", value: "Combo thigh guard (outer + inner)" },
      { label: "Padding", value: "Dense impact-absorbing foam" },
      { label: "Straps", value: "Striped elastic with hook-and-loop" },
      { label: "Outer", value: "Jet-black PU, metallic-gold print" },
      { label: "Handedness", value: "Right- & left-handed available" },
      { label: "Sizes", value: "Men's & Youth — confirm on WhatsApp" },
    ],
    idealFor: [
      "Hardball batters facing quick bowling",
      "T20 and coloured-kit cricket",
      "Completing a black-and-gold Martin kit",
    ],
    inTheBox: ["1 × Outer thigh guard", "1 × Inner thigh guard"],
    careTips: THIGH_GUARD_CARE,
    price: 0,
    currency: "PKR",
    images: productImages("martin-black-gold-combo-thigh-guard", ["outer-and-inner-set", "outer-and-inner-wide"]),
    sizes: HANDEDNESS,
    stockStatus: "in-stock",
    featured: true,
    isNew: true,
    bestSeller: false,
    published: true,
    tags: ["thigh guard", "inner thigh guard", "combo", "protection", "black", "gold"],
    seo: {
      title: "Martin Black & Gold Combo Thigh Guard",
      description:
        "Two-piece outer + inner cricket thigh guard set in black and gold. Price on WhatsApp · Cash on Delivery across Pakistan.",
    },
    isPlaceholder: false,
    createdAt,
    updatedAt,
  },
];
