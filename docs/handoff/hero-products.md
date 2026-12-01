# Hero products build (Dec 2026)

**Source:** the owner's "5 Hero Products" brief (1 Dec 2026). The design was chosen on the canvas in `docs/design/explorations/2026-12-hero-products/` (on the `explore/hero-products` branch): direction C (Origin Journey) with B's spec table and test panel and D's grade selector.

**Branch:** `feat/hero-products`, cut from `main`. Nothing is merged or pushed yet.

## What's built (phase 1)

All of this is v3 only. The v1 fallback keeps its old pages and still builds.

### `/products` (`src/components/HeroRange.astro`)

The page runs top to bottom:

1. Midnight hero.
2. Six hero cards (psyllium first and two columns wide), plus a private label & custom blends card. That card opens the enquiry dialog until a blends page exists.
3. Why-buy strip.
4. Specialist shelf: ten coded tiles.
5. "Also on request" summary.
6. CTA band.

Each shelf tile opens a drawer with HSN code, format, packing, the test panel and a "Request a sample" button. The drawers are rendered on the server and toggled with `hidden`, so the translator sees them.

### Hero product page (`src/components/HeroProduct.astro`)

`[product].astro` uses this template when the product's slug is in `HERO_SLUGS`. URLs are unchanged, for example `/products/hydrocolloids-food-additives/psyllium-husk-powder`. The page contains:

- **Header:** HSN code, origin (only where the brief names one), and a key number.
- **Grade selector:** every grade's spec table is rendered on the server; the chips toggle which one shows.
- **Your-spec panel:** shows the selected grade.
- **Micro and heavy-metal tables:** from `categoryDefaults` in `specs.ts`.
- **Lab tests run on every lot.**
- **Origin route.**
- **Applications.**
- **Markets.**
- **Packing and documents:** the gated spec sheet comes from `SpecSheetDialog`; everything else is "on request".
- **The other five heroes.**
- **Sticky enquiry bar.**

The enquiry buttons pass the product name and the English grade (`data-grade-en`) to `EnquiryDialog`.

### Shared pieces

- **Data:** `src/data/heroes.ts` holds the heroes, grades and spec rows, the market rows, the shelf, `DROPPED_PRODUCTS` and the also-on-request list. Products themselves stay in `products.ts`.
- **Copy:** `hero.*` keys in all 17 locales (186 keys). The components read English from `en.json` through `t()`, which throws if a key is missing.
- **Styles and script:** `.hp-*` rules at the end of `site-v3.css`; the grade selector and drawer script at the end of `site-v3.js`.
- **Vectors:** seven new kit vectors.
  - `psyllium-husk-and-powder`
  - `white-onion-forms`
  - `turmeric-fingers-and-powder`
  - `cumin-seed-scoop`
  - `beetroot-powder-colour`
  - `guar-gum-e412`
  - `blend-ratio` (from the first-pass set)
- **Spec sheets:** three values now match the brief:
  - beetroot mesh: 60–80;
  - guar viscosity: 3,500–5,500 cps (1%, 2 h);
  - turmeric curcumin: 3–5%.

  `ISSUE_DATE` is now 1 Dec 2026 and the footer says Rev 2, so all 45 PDFs were regenerated.

## Rules kept

- **No prices.** Buttons say "Request today's FOB price".
- **No unsourced placeholders on the live pages.** Unknown rows (moisture for some grades, FCL loads, four origin clusters) are left out. MOQ, sample time and dispatch reuse the site's existing statements: trial MOQs, about 7 days for samples, 15–21 days to dispatch.
- **Merchant-exporter wording.** "Vetted processors" and "audited partners"; supplier-facility certifications are labelled as the suppliers'.

## Not done yet (next phases)

- **Category pages** still list every product, including the dropped ones. They are due to become short summaries with "on request" badges. This is an SEO change, so check it first.
- **Dropped products:** giloy, tomato, apple and pineapple keep their old pages. The brief wants an "Available on request" form page. `DROPPED_PRODUCTS` exists but isn't wired in yet.
- **Not built:** the private label & custom blends page and the Build-your-blend enquiry.
- **Home page copy:** should name the six heroes (copy only).
- **Old hero product copy to review:** the v3 `ProductJourney` FAQ answer `prod.faq1` ("we ship to buyers across the US, UK…") and the "In stock · Ships within 14 days" stock line clash with the brief's claim rules. Hero pages no longer show either; the other product pages still do.

## Merge blockers

1. **Unverified market facts** in `heroes.ts` `MARKETS` (and the `hero.mt_*` keys), all taken from the brief: CETA in force 15 Jul 2026; India–NZ FTA in force 20 Oct 2026; UAE CEPA 0%; US "+10% Section 301"; 0% on psyllium and guar into Poland/Czechia; 4–6 days to the UAE. Ashwagandha's "Not for EU" note is in the same position. Check each one or get the owner's sign-off.
2. **Psyllium HSN code:** the site uses `1211 90 12`; the brief says `1211.90.32`. Confirm with the CHA.
