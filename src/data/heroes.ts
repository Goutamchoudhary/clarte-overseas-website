// =============================================================================
// Hero products, the specialist shelf and the on-request list (Dec 2026 brief:
// "5 Hero Products"). Products keep their existing records and URLs in
// products.ts; this file only adds what the new /products page and the hero
// template need. Rows without a sourced value are left out, not shown as
// placeholders. Text is English; each label/value has an i18n key (hero.*).
//
// UNVERIFIED (from the brief, confirm before merge): every MARKETS text (duty
// rates, in-force dates, the US Section 301 line) and the ashwagandha
// "Not for EU" note.
// =============================================================================

export interface HeroRow { k: string; v: string; vk?: string }
export interface HeroGrade { id: string; label: string; lk: string; suffix?: string; rows: HeroRow[] }
export interface Hero {
  slug: string; // product slug in products.ts
  short: string;
  img: string; // vector-kit name
  tint: string;
  origin?: string; // only where the brief names a cluster
  big: string; bigK: string; bigLabel: string;
  ships: string[];
  markets: (keyof typeof MARKETS)[];
  route: { k: string; t: string; place?: string }[];
  grades: HeroGrade[];
  defaultGrade: number;
  apps: string[]; // English; keys hero.<pk>_a<n>
  packing: { k: string; t: string }[];
}

// Spec row labels (keys hero.k_<id>).
export const ROW_LABELS: Record<string, string> = {
  purity: "Purity", swelling: "Swelling index", treatment: "Treatment", eto: "ETO / 2-CE", mesh: "Mesh",
  moisture: "Moisture", micro: "Microbiology", ash: "Total ash", ain: "Acid-insoluble ash", cut: "Cut size",
  curcumin: "Curcumin", adulter: "Lead chromate / added colour", finish: "Finish", foreign: "Foreign matter",
  oil: "Volatile oil", colour: "Colour", additives: "Additives", viscosity: "Viscosity (2 h, 1%)",
  standard: "Specification", galacto: "Galactomannan", ph: "pH (1% solution)",
};
// Text values that need translating (keys hero.v_<id>).
export const ROW_VALUES: Record<string, string> = {
  steam: "Steam-sterilised", lowmicro: "Low micro", absent: "Absent (tested)", polished: "Polished",
  deepred: "Natural deep red", noadd: "No added colour or carrier", loq: "Below LOQ",
};
const r = (k: string, v: string, vk?: string): HeroRow => ({ k, v, vk });

// Market rows, word for word from the brief (keys hero.m_<id> / hero.mt_<id>).
export const MARKETS = {
  uae: { name: "UAE / Oman", text: "CEPA 0% duty · Arabic + English label for retail · importer handles registration · 4–6 days transit" },
  uk: { name: "UK", text: "CETA 0% duty (in force 15 Jul 2026) · English label · no product registration" },
  au: { name: "Australia", text: "ECTA · imported-food inspection (psyllium and guar are low-risk; chilli and sesame are not)" },
  nz: { name: "New Zealand", text: "FTA in force 20 Oct 2026, 0% duty on all Indian goods · buyer must be an MPI-registered food importer" },
  us: { name: "USA", text: "Supplier is FDA-registered; FSVP via your importer · currently +10% Section 301 duty on Indian goods" },
  pl: { name: "Poland / Czechia", text: "0% duty on psyllium and guar · lab report with each lot" },
};

// Tests on every lot (keys hero.t1–t5).
export const TESTS = ["Salmonella", "ETO / 2-CE", "Aflatoxin", "Pesticide multi-residue", "Lead"];

const ROUTE_GENERIC = [
  { k: "r_grown", t: "Grown in India" },
  { k: "r_processed", t: "Processed by vetted partners" },
  { k: "r_tested", t: "Tested, every lot" },
  { k: "r_shipped", t: "Shipped FOB Mundra" },
];

export const heroes: Hero[] = [
  {
    slug: "psyllium-husk-powder", short: "Psyllium", img: "psyllium-husk-and-powder", tint: "#f3ecda", origin: "Unjha / Sidhpur, Gujarat",
    big: "99%", bigK: "b_purity", bigLabel: "top husk purity", ships: ["UK", "AU", "UAE"], markets: ["uk", "au", "uae", "us", "pl", "nz"],
    route: [{ k: "r_grown", t: "Grown in India", place: "North Gujarat" }, { k: "r_traded", t: "Traded", place: "Unjha mandi" }, { k: "r_processed", t: "Processed by vetted partners", place: "Unjha / Sidhpur" }, { k: "r_tested", t: "Tested, every lot" }, { k: "r_shipped", t: "Shipped FOB Mundra" }],
    defaultGrade: 2,
    grades: [95, 98, 99].map((n) => ({ id: `husk${n}`, label: "Husk", lk: "g_husk", suffix: `${n}%`, rows: [r("purity", `${n}%`), r("swelling", "≥ 40–45 ml/g"), r("treatment", "", "steam"), r("eto", "", "loq")] }))
      .concat([98, 99].map((n) => ({ id: `powder${n}`, label: "Powder", lk: "g_powder", suffix: `${n}%`, rows: [r("purity", `${n}%`), r("mesh", "40–100 mesh"), r("swelling", "≥ 40–45 ml/g"), r("treatment", "", "steam"), r("eto", "", "loq")] }))),
    apps: ["Fibre supplements", "Gluten-free bakery", "Drink mixes", "Pet food"],
    packing: [{ k: "p_bags", t: "25 kg paper or HDPE bags" }, { k: "p_bigbags", t: "Big bags on request" }, { k: "p_fcl_psyllium", t: "20' FCL ≈ 16–20 t" }],
  },
  {
    slug: "white-onion-powder", short: "White onion", img: "white-onion-forms", tint: "#f7f0da", origin: "Mahuva, Gujarat",
    big: "80–100", bigK: "b_mesh", bigLabel: "mesh powder", ships: ["UAE", "UK"], markets: ["uae", "uk", "us"],
    route: [{ k: "r_grown", t: "Grown in India", place: "Mahuva belt, Gujarat" }, { k: "r_processed", t: "Processed by vetted partners", place: "Mahuva" }, { k: "r_tested", t: "Tested, every lot" }, { k: "r_shipped", t: "Shipped FOB Mundra" }],
    defaultGrade: 0,
    grades: [
      { id: "powder", label: "Powder", lk: "g_powder", rows: [r("mesh", "80–100 mesh"), r("moisture", "≤ 6%"), r("micro", "", "lowmicro"), r("ash", "≤ 5.0%"), r("ain", "≤ 0.5%")] },
      { id: "kibbled", label: "Kibbled", lk: "g_kibbled", rows: [r("cut", "10–15 mm"), r("moisture", "≤ 6%"), r("micro", "", "lowmicro")] },
      { id: "minced", label: "Minced", lk: "g_minced", rows: [r("cut", "1–3 mm"), r("moisture", "≤ 6%"), r("micro", "", "lowmicro")] },
    ],
    apps: ["Seasonings and snack coatings", "Soups and sauces", "Ready meals"],
    packing: [{ k: "p_bags25", t: "25 kg bags with food-grade liner" }, { k: "p_fcl_onion", t: "20' FCL ≈ 12–16 t" }],
  },
  {
    slug: "turmeric-powder", short: "Turmeric", img: "turmeric-fingers-and-powder", tint: "#fbefd2",
    big: "3–5%", bigK: "b_curcumin", bigLabel: "curcumin", ships: ["UAE", "UK"], markets: ["uae", "uk", "us"],
    route: ROUTE_GENERIC, defaultGrade: 0,
    grades: [
      { id: "powder", label: "Powder", lk: "g_powder", rows: [r("curcumin", "3–5%"), r("mesh", "60–80 mesh"), r("adulter", "", "absent"), r("ash", "≤ 7.0%"), r("ain", "≤ 1.5%")] },
      { id: "fingers", label: "Fingers", lk: "g_fingers", rows: [r("curcumin", "3–5%"), r("finish", "", "polished"), r("adulter", "", "absent")] },
    ],
    apps: ["Curry and spice blends", "Natural colour in sauces and snacks", "Whole fingers for grinders"],
    packing: [{ k: "p_bags25", t: "25 kg bags with food-grade liner" }],
  },
  {
    slug: "cumin-seeds", short: "Cumin", img: "cumin-seed-scoop", tint: "#efe3cf",
    big: "99%", bigK: "b_europe", bigLabel: "Europe quality", ships: ["UAE", "BD"], markets: ["uae", "us"],
    route: ROUTE_GENERIC, defaultGrade: 1,
    grades: [
      { id: "singapore", label: "Singapore quality", lk: "g_singapore", rows: [r("purity", "98%"), r("foreign", "≤ 1%"), r("oil", "≥ 2.5% v/w"), r("ash", "≤ 9.5%")] },
      { id: "europe", label: "Europe quality", lk: "g_europe", rows: [r("purity", "99%"), r("foreign", "≤ 0.5%"), r("oil", "≥ 2.5% v/w"), r("ash", "≤ 9.5%")] },
    ],
    apps: ["Spice grinders", "Curry and seasoning blends", "Ethnic grocers and food service"],
    packing: [{ k: "p_bags2550", t: "25–50 kg bags" }, { k: "p_fcl_cumin", t: "20' FCL ≈ 18–25 t" }],
  },
  {
    slug: "beetroot-powder", short: "Beetroot", img: "beetroot-powder-colour", tint: "#f6e3ea",
    big: "≤ 6%", bigK: "b_moisture", bigLabel: "moisture", ships: ["UAE", "UK"], markets: ["uae", "uk", "us"],
    route: ROUTE_GENERIC, defaultGrade: 0,
    grades: [{ id: "powder", label: "Powder", lk: "g_powder", rows: [r("colour", "", "deepred"), r("mesh", "60–80 mesh"), r("moisture", "≤ 6%"), r("micro", "", "lowmicro"), r("additives", "", "noadd")] }],
    apps: ["Natural red in bakery and confectionery", "Drink and smoothie mixes", "Coloured snack seasonings"],
    packing: [{ k: "p_cartons", t: "20–25 kg lined cartons or bags" }],
  },
  {
    slug: "guar-gum-powder", short: "Guar gum", img: "guar-gum-e412", tint: "#eef3e4",
    big: "200", bigK: "b_mesh", bigLabel: "mesh", ships: ["USA", "UAE", "OM"], markets: ["us", "uae", "pl"],
    route: ROUTE_GENERIC, defaultGrade: 0,
    grades: [{ id: "e412", label: "Food grade E412", lk: "g_e412", rows: [r("mesh", "200 mesh"), r("viscosity", "3,500–5,500 cps"), r("standard", "E412 / FCC"), r("galacto", "≥ 80%"), r("ph", "5.5–7.0")] }],
    apps: ["Dairy and ice cream", "Bakery and gluten-free", "Sauces and dressings", "Pet food"],
    packing: [{ k: "p_bags25", t: "25 kg bags with food-grade liner" }],
  },
];

export const HERO_SLUGS = new Set(heroes.map((h) => h.slug));
export const heroFor = (slug: string) => heroes.find((h) => h.slug === slug);

// Specialist shelf: ten products with a clear buyer. `slug` links the existing
// product page; chaat seasoning has none yet. Colour dots follow each product.
export const shelf = [
  { code: "Aw", slug: "ashwagandha-powder", market: "USA", c: "#c8a97e", use: "Dietary-ingredient brands", notEu: true },
  { code: "Fo", slug: "fried-onion", market: "UAE · OM · QA", c: "#a0612b", use: "Gulf catering; shelf life 6–9 months" },
  { code: "Rc", slug: "red-chilli-powder", market: "LK · MY · UAE", c: "#b3261e", use: "Salmonella and aflatoxin tested" },
  { code: "Mo", slug: "moringa-powder", market: "USA · UK · AU", c: "#6f9a5b", use: "Organic on request" },
  { code: "Tp", slug: "tamarind-powder", market: "UAE · OM · UK", c: "#6b3e26", use: "Grocers and food service" },
  { code: "Km", slug: "kasuri-methi", market: "UK · UAE · CA · AU", c: "#7c8f3a", use: "Dried fenugreek leaf" },
  { code: "Am", slug: "amchur-powder", market: "UK · UAE · CA", c: "#d9b26a", use: "Tangy seasoning base" },
  { code: "Fe", slug: "fenugreek-seeds", market: "UAE · GCC", c: "#c99a2e", use: "Whole seed spice" },
  { code: "Cs", slug: "", name: "Tangy chaat seasoning", market: "UK · UAE · CA", c: "#c2410c", use: "Private-label blend" },
  { code: "Aj", slug: "ajwain-seeds", market: "UAE · UK", c: "#9a8a5a", use: "Whole seed spice" },
];

// Taken out of all listings; their pages stay up as "available on request".
export const DROPPED_PRODUCTS = new Set(["giloy-powder", "tomato-powder", "apple-powder", "pineapple-powder"]);

export const ALSO_ON_REQUEST = [
  { k: "or_herbal", t: "Herbal & superfood", items: "Amla, shatavari, triphala, tulsi" },
  { k: "or_fruit", t: "Fruit & vegetable powders", items: "Mango, pomegranate, banana, carrot" },
  { k: "or_spices", t: "More spices", items: "Coriander seed, garlic, ginger, red & pink onion powder" },
  { k: "or_blends", t: "Private label & custom blends", items: "Your recipe, packed under your brand" },
];
