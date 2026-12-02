// Custom blends (v3, Dec 2026). Copy lives in `blend.*` i18n keys; ingredient
// ids map to `blend.i_<id>`. Build-your-blend offers everyday food ingredients
// only: herbal / Ayurvedic botanicals are left out on purpose.

export interface Part { i: string; label?: string; c: string }
export interface ShowBlend { n: 1 | 2 | 3; img: string; tint: string; parts: Part[] }

export const SHOW_BLENDS: ShowBlend[] = [
  { n: 1, img: "amla-beet-jar", tint: "#f6e9ee", parts: [{ i: "beetroot", label: "60–70%", c: "#a8466a" }, { i: "amla", label: "30–40%", c: "#9bb26a" }] },
  { n: 2, img: "greens-blend", tint: "#e9f1e4", parts: [{ i: "moringa", label: "70%", c: "#6f9a5b" }, { i: "mint", label: "15%", c: "#9cc49a" }, { i: "lemon", label: "15%", c: "#e0a526" }] },
  { n: 3, img: "chaat-seasoning", tint: "#fbefd2", parts: ["amchur:#e0a526", "cumin:#8a5a0f", "coriander:#b99a5b", "red_chilli:#c2410c", "mint:#6f9a5b", "black_salt:#7d6f86"].map((s) => { const [i, c] = s.split(":"); return { i, c }; }) },
];

export const BLEND_ING: { g: string; items: string[] }[] = [
  { g: "fruit", items: ["beetroot", "amla", "pomegranate", "mango", "banana", "carrot", "lemon"] },
  { g: "spice", items: ["white_onion", "garlic", "ginger", "turmeric", "cumin", "coriander", "red_chilli"] },
  { g: "leaf", items: ["moringa", "mint", "curry_leaf", "kasuri_methi"] },
  { g: "tang", items: ["amchur", "tamarind"] },
  { g: "fibre", items: ["psyllium", "guar"] },
];
export const BLEND_USES = ["u1", "u2", "u3", "u4", "u5", "u6"];
export const BLEND_PACKS = ["pk1", "pk2", "pk3", "pk4"];
