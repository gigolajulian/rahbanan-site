# Plan: Incoterms 2020 page and SEO pages

Written 2026-12-06. Nothing here is built yet.

## Where the site stands

- One page: `index.html`. The sitemap lists one URL.
- Farsi and Chinese are swapped in by JavaScript (`i18n.js`). Google indexes the English only, so a search in Farsi never finds the site.
- It lives on `gigolajulian.github.io/rahbanan-site`, not on `rahbanan.com`. All search authority goes to a GitHub subdomain.

## 1. Incoterms 2020 subpage

**URL:** `/incoterms-2020/` (a folder with `index.html`, so the address has no `.html`).

**Who it's for:** importers deciding terms before they ask for a quote. People search for "Incoterms 2020", "DAP vs DDP", "is DDU still valid", "FCA airport" and "CIF insurance".

**Content.** It comes from the explainer artifact, which is already written and checked.
1. Intro: what Incoterms are, that the current edition is 2020, and that Rahbanan quotes on them.
2. The 11 rules in one table: code, name, where risk passes, who pays the main carriage, which modes it covers.
3. The split: 7 rules for any mode, 4 for sea and inland waterway only.
4. Retired terms: DDU (gone in 2010, use DAP or DDP), DAT (renamed DPU in 2020), FOA and FOR/FOT (gone in 1990, use FCA).
5. Insurance: CIF needs ICC (C) cover, CIP needs ICC (A).
6. Which terms Rahbanan quotes for each mode (Land, Rail, Air, Sea). Armond must confirm this before launch.
7. One diagram of the risk transfer points, drawn in the same line style as the service icons.
8. A closing button: "Get a quote", linking to `/#quote` with the chosen term filled in.

**Build**
- Plain HTML that reuses `styles.css`. Header and footer are copied from `index.html`. No build tool.
- Its own `<title>`, meta description, canonical URL, `og:image`, and `BreadcrumbList` plus `Article` schema.
- Links into the page: the Incoterm label on the quote form, each service row's "Terms" line, and the footer.
- Add the page to `sitemap.xml`.
- Farsi and Chinese versions follow the language fix in section 2. Until then the page is English only.

**Size:** about half a day. It waits only on Armond confirming item 6.

## 2. Fixes that help every page (do these first)

| # | Fix | Why |
|---|---|---|
| A | Move the site to `rahbanan.com`, or a subdomain of it | The domain has years of history and is the name people search for. This is the biggest single gain. It needs Armond's DNS access. |
| B | Static `/fa/` and `/zh/` pages with `hreflang` tags | Farsi is the main market, and today Google can't see the Farsi text at all. Keep `i18n.js` as the source and render the copies from it with a small script. |
| C | Search Console and Bing Webmaster Tools on the live domain | Shows what people actually search for before more pages get written. |

## 3. Pages to add, in order

| Priority | Page | Searches it targets | Needs from Armond |
|---|---|---|---|
| 1 | `/incoterms-2020/` | Incoterms 2020, DAP vs DDP, FCA | which terms he quotes per mode |
| 2 | `/land/` `/rail/` `/air/` `/sea/` | "road freight to Iran", "rail freight China Iran", "air cargo Tehran", "FCL LCL Bandar Abbas" | transit times, equipment, a photo for each |
| 3 | Route pages: `/china-to-iran/`, `/turkey-to-iran/`, `/europe-to-iran/` | origin to destination searches, the highest-intent queries in freight | real transit days, border crossings (Khorgos, Sofia), departure frequency |
| 4 | `/about/`: 50 years, the team, licences, memberships | trust (E-E-A-T), and brand searches for "Rahbanan" | history, memberships (FIATA, IATA), real photos |
| 5 | `/guides/iran-import-documents/` | "documents for import to Iran", "customs clearance Iran" | the paperwork list he sends clients |
| 6 | `/glossary/`: FCL, LCL, FTL, LTL, reefer, DG, B/L, CMR | long-tail definitions that link into the service pages | none |

Each page follows the Incoterms page pattern: one URL, its own title and schema, a link back into the quote form, and a sitemap entry. Write it in English first, with FA and ZH once fix B exists.

## Skipped

- No blog. A few guides that stay current do better than a stream of posts nobody updates.
- No FAQ schema. Google shows FAQ rich results only for government and health sites since 2023.
- No static site generator. Plain HTML holds up to about 15 pages; reconsider past that.
