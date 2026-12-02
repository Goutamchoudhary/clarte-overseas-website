// =============================================================================
// The eight anchor products (owner's brief, 2 Dec 2026), the on-request pantry
// and the destination tabs. Products keep their records and URLs in
// products.ts; this file only adds what /products and the anchor template need.
//
// Every visible string is an i18n key (hero.*); English lives in en.json. Rows
// without a sourced value are left out, never shown as a [placeholder] — the
// template throws if a value still contains "[".
//
// UNVERIFIED (from the brief; confirm before merge): the market notes (duty
// lines, NZ FTA date, US Section 301), every "ships to" country and reason,
// and "Not shipped to EU" for amla and ashwagandha. HS codes for amla,
// tamarind, amchur and kasuri methi stay as products.ts has them.
// =============================================================================

/** A spec row: label key (hero.k_*) plus a literal value or a value key (hero.v_*). */
export interface Row { k: string; v?: string; vk?: string }
export interface Grade {
  id: string;
  lk: string; // label key, hero.g_*
  suffix?: string; // literal after the label, e.g. "99%"
  key: Row[]; // 4–5 rows shown to everyone
  more?: Row[]; // grade-specific rows shown only after the spec-sheet form
}
export type GroupId = "core" | "botanicals" | "kitchen";
export interface Anchor {
  slug: string; // products.ts slug (URL unchanged)
  group: GroupId;
  img: string; // hero vector (vector kit)
  art: string; // purpose-made drawing for the unique section
  tint: string;
  origin?: string;
  big: string; bigK: string; // headline figure and its label key
  notEu?: boolean;
  defaultGrade: number;
  grades: Grade[];
  ships: [string, string][]; // [country id (hero.c_*), reason id (hero.sr_*)]
  apps: number; // keys hero.<pk>_a1…aN
  packing: string[]; // keys hero.p_*
  part: string; process: string; steril: string; forms: string; // value keys
  shelf: string; // value key, "" = not stated (row left out)
  unique: string; // which unique section the template renders
}

export const GROUPS: GroupId[] = ["core", "botanicals", "kitchen"];

const r = (k: string, v: string): Row => (v.startsWith("@") ? { k, vk: v.slice(1) } : { k, v });
const ETO: Row = { k: "eto", vk: "loq" };

export const anchors: Anchor[] = [
  {
    slug: "psyllium-husk-powder", group: "core", img: "psyllium-husk-and-powder", art: "psyllium-swell-glass", tint: "#f3ecda",
    origin: "Unjha / Sidhpur, Gujarat", big: "99%", bigK: "b_purity", defaultGrade: 2,
    grades: [95, 98, 99].map((n) => ({ id: `husk${n}`, lk: "g_husk", suffix: `${n}%`, key: [r("purity", `${n}%`), r("swelling", "≥ 40 ml/g"), r("lem", "≤ 1.0%"), r("treatment", "@steam"), ETO], more: [r("colour", "@psy_husk_col"), r("taste", "@bland")] }))
      .concat([98, 99].map((n) => ({ id: `powder${n}`, lk: "g_powder", suffix: `${n}%`, key: [r("purity", `${n}%`), r("mesh", "40–100 mesh"), r("swelling", "≥ 40 ml/g"), r("treatment", "@steam"), ETO], more: [r("colour", "@psy_pow_col"), r("taste", "@bland")] }))),
    ships: [["uk", "fibre"], ["au", "fibre"], ["nz", "fibre"], ["uae", "fibre"], ["pl", "origin"], ["cz", "origin"], ["us", "origin"]],
    apps: 4, packing: ["p_bags", "p_bigbags", "p_fcl_psyllium"],
    part: "part_husk", process: "proc_psy", steril: "steam_never_eto", forms: "forms_psy", shelf: "shelf24", unique: "psyllium",
  },
  {
    slug: "white-onion-powder", group: "core", img: "white-onion-forms", art: "onion-cut-ladder", tint: "#f7f0da",
    origin: "Mahuva, Gujarat", big: "80–100", bigK: "b_meshpow", defaultGrade: 0,
    grades: [
      { id: "powder", lk: "g_powder", key: [r("mesh", "80–100 mesh"), r("moisture", "≤ 6%"), r("ash", "≤ 5.0%"), r("ain", "≤ 0.5%"), r("so2", "@none_added")], more: [r("colour", "@creamy"), r("taste", "@onion_taste")] },
      { id: "minced", lk: "g_minced", key: [r("cut", "1–3 mm"), r("moisture", "≤ 6%"), r("ash", "≤ 5.0%"), r("so2", "@none_added")], more: [r("colour", "@creamy"), r("taste", "@onion_taste")] },
      { id: "kibbled", lk: "g_kibbled", key: [r("cut", "10–15 mm"), r("moisture", "≤ 6%"), r("ash", "≤ 5.0%"), r("so2", "@none_added")], more: [r("colour", "@creamy"), r("taste", "@onion_taste")] },
    ],
    ships: [["uae", "season"], ["uk", "season"], ["us", "season"], ["pl", "price"], ["ru", "price"]],
    apps: 3, packing: ["p_bags25", "p_fcl_onion"],
    part: "part_bulb", process: "proc_onion", steril: "steam_req", forms: "forms_onion", shelf: "shelf24", unique: "onion",
  },
  {
    slug: "ashwagandha-powder", group: "botanicals", img: "ashwagandha-root-only", art: "ashwagandha-root-leaf", tint: "#f1e6d3",
    origin: "Madhya Pradesh", big: "1.5–2.5%", bigK: "b_withan", notEu: true, defaultGrade: 0,
    grades: ["1.5%", "2.0%", "2.5%"].map((w) => ({ id: `w${w.replace(".", "")}`, lk: "g_withan", suffix: w, key: [r("withan", w), r("leaf", "@root_only"), r("mesh", "80 mesh"), r("treatment", "@steam_req_short"), ETO], more: [r("colour", "@ash_col"), r("taste", "@earthy_bitter")] })),
    ships: [["us", "supp"], ["uk", "supp"], ["au", "native"], ["ca", "native"]],
    apps: 3, packing: ["p_bags25"],
    part: "part_root", process: "proc_ash", steril: "steam_req", forms: "forms_ash", shelf: "shelf24", unique: "ashwagandha",
  },
  {
    slug: "beetroot-powder", group: "botanicals", img: "beetroot-powder-colour", art: "beet-colour-drops", tint: "#f6e3ea",
    big: "≤ 6%", bigK: "b_moisture", defaultGrade: 0,
    grades: [{ id: "powder", lk: "g_powder", key: [r("mesh", "60–80 mesh"), r("moisture", "≤ 6%"), r("colour", "@deepred"), r("carrier", "@no_carrier"), ETO], more: [r("taste", "@sweet_earthy")] }],
    ships: [["uae", "colour"], ["uk", "colour"], ["de", "consistent"], ["at", "consistent"]],
    apps: 3, packing: ["p_cartons"],
    part: "part_root", process: "proc_beet", steril: "steam_req", forms: "forms_powder", shelf: "shelf1824", unique: "beetroot",
  },
  {
    slug: "amla-powder", group: "botanicals", img: "amla-gooseberry-powder", art: "amla-drying-trays", tint: "#eef1dc",
    big: "60–80", bigK: "b_mesh", notEu: true, defaultGrade: 0,
    grades: [
      { id: "shade", lk: "g_shade", key: [r("mesh", "60–80 mesh"), r("drying", "@shade_dried"), r("colour", "@amla_light"), r("taste", "@sour_astr"), ETO] },
      { id: "hotair", lk: "g_hotair", key: [r("mesh", "60–80 mesh"), r("drying", "@hotair_dried"), r("colour", "@amla_dark"), r("taste", "@sour_astr"), ETO] },
    ],
    ships: [["us", "supphair"], ["uae", "supphair"], ["sa", "supphair"], ["my", "onlyorigin"], ["sg", "onlyorigin"]],
    apps: 3, packing: ["p_bags25"],
    part: "part_amla", process: "proc_amla", steril: "steam_req", forms: "forms_powder", shelf: "shelf1824", unique: "amla",
  },
  {
    slug: "tamarind-powder", group: "kitchen", img: "tamarind-pulp-block", art: "tamarind-format-trio", tint: "#f1e4da",
    big: "8–12%", bigK: "b_acid_tart", defaultGrade: 0,
    grades: [
      { id: "blocks", lk: "g_blocks", key: [r("format", "@pressed_blocks"), r("acid_tart", "8–12%"), r("colour", "@dark_brown"), r("taste", "@sour_sweet")] },
      { id: "paste", lk: "g_paste", key: [r("format", "@smooth_paste"), r("ph10", "2.5–3.5"), r("colour", "@dark_brown"), r("taste", "@sour_sweet")] },
      { id: "conc", lk: "g_conc", key: [r("format", "@conc_paste"), r("colour", "@vdark_brown"), r("taste", "@intense_sour"), r("steril", "@steril_tam")] },
    ],
    ships: [["uae", "diaspora"], ["om", "diaspora"], ["uk", "diaspora"], ["au", "sourtam"], ["ca", "sourtam"]],
    apps: 3, packing: ["p_tam_blocks", "p_tam_paste"],
    part: "part_tam", process: "proc_tam", steril: "steril_tam", forms: "forms_tam", shelf: "", unique: "tamarind",
  },
  {
    slug: "amchur-powder", group: "kitchen", img: "amchur-dry-mango", art: "amchur-sun-slices", tint: "#f6eed6",
    big: "80–100", bigK: "b_meshpow", defaultGrade: 0,
    grades: [
      { id: "powder", lk: "g_fine", key: [r("mesh", "80–100 mesh"), r("acidity", "@acid_high"), r("colour", "@amchur_col"), r("taste", "@green_mango"), ETO] },
      { id: "slices", lk: "g_slices", key: [r("format", "@sun_slices"), r("colour", "@pale_cream"), r("taste", "@green_mango"), r("steril", "@steam_req")] },
    ],
    ships: [["uk", "indfs"], ["uae", "indfs"], ["ca", "indfs"], ["au", "indonly"], ["nz", "indonly"], ["us", "indonly"]],
    apps: 3, packing: ["p_bags25"],
    part: "part_mango", process: "proc_amchur", steril: "steam_req", forms: "forms_amchur", shelf: "shelf1824", unique: "amchur",
  },
  {
    slug: "kasuri-methi", group: "kitchen", img: "kasuri-methi-leaf", art: "methi-leaf-grades", tint: "#eaf0dc",
    origin: "Nagaur, Rajasthan", big: "≤ 2%", bigK: "b_stems", defaultGrade: 0,
    grades: [
      { id: "premium", lk: "g_premium", key: [r("colour", "@bright_green"), r("stems", "≤ 2%"), r("ash", "≤ 12%"), r("taste", "@methi_strong")] },
      { id: "standard", lk: "g_standard", key: [r("colour", "@green"), r("ash", "≤ 12%"), r("taste", "@methi"), r("steril", "@steam_req")] },
      { id: "powder", lk: "g_powder", key: [r("colour", "@olive_green"), r("ash", "≤ 12%"), r("taste", "@methi"), r("steril", "@steam_req")] },
    ],
    ships: [["uk", "indfs"], ["uae", "indfs"], ["ca", "indfs"], ["au", "indonly"], ["nz", "indonly"], ["us", "indonly"]],
    apps: 3, packing: ["p_cartons_liner", "p_retail_req"],
    part: "part_leaf", process: "proc_methi", steril: "steam_req", forms: "forms_methi", shelf: "", unique: "methi",
  },
];

export const HERO_SLUGS = new Set(anchors.map((a) => a.slug));
export const heroFor = (slug: string) => anchors.find((a) => a.slug === slug);
/** Two-digit position among the eight, e.g. "03". */
export const ordinal = (a: Anchor) => String(anchors.indexOf(a) + 1).padStart(2, "0");

// Destination tabs for "What importers test this product for": framework names
// only; the numeric limits go on each lot's COA. Keys hero.dest_<id>,
// rows hero.dt_<id>_1…4 against the four test areas hero.ta1…4.
export const DESTS = ["eu", "us", "uk", "gcc", "anz", "jp"];

// Short market notes per country chip (keys hero.cn_<id>).
export const NOTED = new Set(["uk", "uae", "om", "au", "nz", "us", "pl", "cz"]);

// On request: summaries only, no pages. Lid colours follow each ingredient.
export const onRequest = [
  { k: "orq_fruit", items: [["mango", "#e9a93b"], ["pomegranate", "#a8303f"], ["banana", "#e8d27a"], ["carrot", "#e0782b"]] },
  { k: "orq_herbal", items: [["moringa", "#6f9a5b"], ["shatavari", "#d9c59a"], ["triphala", "#8a6a3a"], ["tulsi", "#4f7a46"]] },
  { k: "orq_spice", items: [["guar", "#e6ecd8"], ["turmeric", "#e0a526"], ["cumin", "#8a6a3a"], ["sesame", "#f1e6c8"]] },
] as const;

// Taken out of every listing (Dec 2026); their old URLs redirect to /products
// in vercel.json. Kept here only so the build can assert they are gone.
export const DROPPED_PRODUCTS = new Set(["giloy-powder", "tomato-powder", "apple-powder", "pineapple-powder"]);
