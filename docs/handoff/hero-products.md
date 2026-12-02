# Anchor products build (Dec 2026)

**Source:** the owner's "5 Hero Products" brief (1 Dec 2026), then the anchor brief (2 Dec 2026): eight anchors in three groups, the rest on request, and custom blends. The design comes from the canvas in `docs/design/explorations/2026-12-hero-products/` (on the `explore/hero-products` branch): C's journey layout, B's spec table and 32px mesh, and D's grade selector.

**Branch:** `feat/anchor-products`. Nothing is merged or pushed yet. The file and key names still say "hero" (`heroes.ts`, `HeroProduct.astro`, `hero.*`); in this doc an anchor and a hero mean the same thing.

## What's built

All of this is v3 only. The v1 fallback keeps its old pages and still builds (checked with `SITE_VERSION=v1`).

### The eight anchors (`src/data/heroes.ts` → `anchors`)

| Group | Anchors |
|---|---|
| Core ingredients | psyllium husk (big card), white onion |
| Botanicals & superfoods | ashwagandha (not for the EU), beetroot, amla (not for the EU) |
| Indian kitchen specialities | tamarind pulp (URL stays `tamarind-powder`), amchur, kasuri methi |

URLs are unchanged. `[product].astro` uses `HeroProduct.astro` when the slug is in `HERO_SLUGS`. Every other product keeps `ProductJourney`.

### Routing and redirects (round 2)

- **v3 builds only the eight anchor pages.** `[product].astro`'s `getStaticPaths` filters to `HERO_SLUGS`, and `[category]/index.astro` builds no category pages. The v1 fallback still builds everything.
- **`vercel.json`** sends the 7 category URLs and the 33 non-anchor product URLs to `/products` with a 301. Older chains now jump straight there; the old onion-flakes URL goes to white onion.
- **The sitemap follows the build**, so it lists only what exists.
- **Blog posts:** in-body links to non-anchor products now point to `/products#on-request` and read "browse our product range". Links to anchors still say "product page".

### Navigation and footer

- **Products menu (v3):** a three-column mega menu, one column per group, each anchor with its mascot. A dark tile links to custom blends, with links to Build your blend, On request and All products. Phones get the same groups in the collapsible list.
- **Footer Products column:** the three groups (`/products#grp-*`), custom blends, Build your blend, On request.

### `/products` (`src/components/HeroRange.astro`)

The page runs top to bottom:

1. The hero.
2. The three groups of anchor cards.
3. The custom blends card, which links to `/products/custom-blends`.
4. One "on request" panel (`onRequest`, `hero.or*`). It lists ingredient names only and has no pages behind it.
5. "Everything that comes with an order": the five export documents, each with its own vector (`products.docs_*` keys).

Anchor cards show the product photo (`listImage` or `image`). Tamarind has no photo yet, so it keeps its vector.

### Anchor product page (`src/components/HeroProduct.astro`)

- **Header:** HSN code, origin (only where the brief names one) and a headline figure.
- **Grade chips.**
- **Key spec:** five rows per grade (`grades[].key`).
- **Spec gate:** the full spec (identity, processing, the rest of the grade, safety, declarations, supply) is in the HTML but hidden until the spec-sheet form goes through.
  - `SpecSheetDialog` fires `co:spec-unlocked` on `document` after a successful download.
  - `site-v3.js` then sets `data-spec-open` on the page root.
  - A returning visitor with `co_spec_lead` in `localStorage` sees the spec open straight away.
  - Only anchor pages are gated. `ProductJourney` pages are unchanged.
- **Destination tabs** (EU, US, UK, GCC, ANZ, JP): the tests the importer there runs. "Not for EU" anchors show a notice on the EU tab instead.
- **A unique section per anchor:**
  - psyllium: grade guide table;
  - onion: particle-size scale;
  - ashwagandha: root-only promise;
  - beetroot: colour swatch;
  - amla: drying method;
  - tamarind: form picker;
  - amchur: green mango to powder;
  - kasuri methi: leaf grades.

  Each section has its own vector (`art`).
- **Also on the page:** where we ship and why, packing, FAQ, the other anchors, and the sticky enquiry bar.
- **Hero:** property tickets (headline figure, HSN, origin, part used, forms, shelf life) sit above the fold. The art is the product photo with an optional inset (`gallery[0]`) and a bobbing mascot badge. Tamarind falls back to its vector.
- **More vectors:** tests panel (`doc-analysis`), ship-to heading (`cargo`), applications (the anchor's art, or `mortar` when that art is already in the hero) and the FAQ (`buyer-questions`, as on the live site).
- **Lists:** ticked badges for bullet lists, numbered rows for applications, and a country-code stub on each ship-to card.
- **Dock:** the sticky bar is `position: fixed`. When the `[data-dock]` card above the footer scrolls into view, the bar hides and the card grows from strip to box (CSS `--p`, set by a scroll handler in `site-v3.js`). Scrolling back up reverses it.
- **Spec form:** `SpecSheetDialog` posts to Web3Forms exactly as live does (unchanged).

### Custom blends

- **`/products/custom-blends`:**
  - hero with the recipe-to-pack route;
  - three showcase blends (`SHOW_BLENDS` in `src/data/blends.ts`);
  - three ways to buy;
  - a quality block that also serves as the page's last section.

  There is no closing CTA band above the footer, because it repeated the footer.
- **`/products/custom-blends/build-your-blend`:** three steps (ingredients, product, pack) and a summary card.
  - Food ingredients only (`BLEND_ING`). Herbs and Ayurvedic botanicals are left out, and a note on the page says so.
  - "Send blend brief" opens `EnquiryDialog` with the selections written into the message box.
- **Copy:** `blend.*` keys.

### Retired products

Giloy, tomato, apple and pineapple redirect (301) to `/products` in `vercel.json`. Static preview can't test that; check it on a Vercel preview. Blog links to them go through the redirect.

### Shared pieces

- **Copy:**
  - `hero.*`, `blend.*` and `home.j_range_*` keys in all 17 locales.
  - Components read English through `t()`, which throws on a missing key.
  - The home range copy names the eight anchors.
- **Styles and script:** `.hp-*` and `.bl-*` rules at the end of `site-v3.css`; the grade, tabs, gate and blend-builder scripts at the end of `site-v3.js`.
- **CTA gradient:** `--bloom` and `--aurora` now end in turmeric ink `#8a5a0f` (was `#c7861c`). White text keeps AA contrast across the whole button. This changes every CTA site-wide.
- **Spec sheets:** Rev 3. Psyllium HSN is `1211 90 32`.

### Home and How We Export

- **Home range pile:** the eight anchors as vector balls with labels (no category photos). The pills read "08 anchor ingredients" and "12+ more on request" (a link to `/products#on-request`).
- **Our process reel:** seven anchor photos in priority order, mixed with the anchors' vectors in a fixed shuffled order.
- **How We Export hero:** dark navy (`#0a1428`) with a grid and glows, so it runs into the dark second section instead of clashing with it.

### Backup

The live site before this work is on branch `backup/live-site-2026-12-02` and tag `live-site-2026-12-02` (both pushed). Restore any file with `git checkout live-site-2026-12-02 -- <path>`.

### Layout checks (2 Dec 2026)

All 17 pages that matter were swept in all 17 languages at 375px, and in English and Arabic at 768, 1024, 1280 and 1440px, checking for sideways scroll, raw i18n keys and script errors. Fixes from that sweep:

- 1024–1279px: the nav was too wide (Russian worst). Links are tighter and smaller there, the Home link hides (the logo links home), and the WhatsApp chip hides (the floating button stays).
- Long German, Dutch and Swedish words: headings use `overflow-wrap: anywhere` (words break only when they cannot fit), and grid items that held them got `min-width: 0`.
- The phone menu could slide sideways (its glow blob); it is `overflow: clip` now.
- Home pile pills sit side by side on phones.

## Rules kept

- **No prices.** Buttons say "Request today's FOB price".
- **No placeholders.** Unknown values are left out rather than shown as [X]: MOQ and lead time on the blends page, and shelf life where it isn't stated.
- **Merchant-exporter wording.** "Vetted processors" and "audited partners"; facility certifications are labelled as the suppliers'.
- **No health claims.** Amla's composition data is "on request with the COA", and blends carry a line that label claims are the brand owner's call.

## Known gaps

- **Category pages** are no longer built in v3 (they redirect to `/products`). Watch Search Console for lost category traffic after launch.
- **Photos missing:** tamarind (vector used instead) and kasuri methi.
- **Certifications translations** were matched to cards by position, so in other languages the APEDA card showed FSSAI's text. Each card now has an explicit `key` (`cert.cred<key>_*`), and Spices Board is `cred7` in all 17 locales.
- **v1 home page** (`src/pages/index.astro`, `home.card1_desc`) still names giloy and says the herbs are "dried gently and milled". It isn't live, but fix it before v1 is ever used again.
- **"Superfood"** in the name of blend 1 is the owner's wording. EU claims rules restrict "superfood" on retail packs, so the buyer's label may need a different name.

## Merge blockers

1. **Market facts in `heroes.ts`** (`ships`, `hero.cn_*`), all taken from the brief:
   - CETA 0%;
   - India–NZ FTA in force 20 Oct 2026;
   - UAE and Oman CEPA 0%;
   - US +10% Section 301.

   Check each one or get the owner's sign-off.
2. **"Not for EU"** on ashwagandha and amla: the owner's call, but confirm the wording.
3. **HSN codes** for amla and tamarind (both `0813 40 90`), amchur and kasuri methi: confirm with the CHA.
4. **Redirects** only work on Vercel. Open one retired URL on the preview deploy.
