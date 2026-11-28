# V3.4 final polish and release review

Baseline `a52294d` includes D1 and D2. The review covers all five pages. The branch is ready for editorial and engineering review. Cleared destination photography is the main gap for Task E.

## Journey walkthrough

1. **Open the site and choose a destination.** The common masthead and editorial openings fit the tested widths. The keyboard skip link now moves focus to the main landmark on every page. The mobile menu opens, closes with Escape and clears after a selection. The travel comparison table now has its own landmark name.
2. **Open the three Hokkaido modes and read the chapters.** The same anchors still lead to 走進旅程, 探索地方 and 旅行指南. Kiroro previously announced Otaru as current at 1440 × 1200 because the reading line fell below the selected chapter. Reading position now follows the sticky masthead. Each chapter has a distinct navigation label, and the transfer note is part of the travel section.
3. **Filter 旅途精選 and open its sources.** Category and region filters, zero-result reset, source links and no-script rendering passed. All 10 records are independently researched and have no verified firsthand experience. The generator and JSON match, with the photo caption as the only data change.
4. **Follow a chapter into a day or gallery.** Day 6 opens from the Otaru chapter below the masthead. The photo dialog shows the credit and licence, and Escape returns focus to its link. The Tokyo and Vietnam accordions and the Hokkaido checklist remain usable. Tokyo’s map links now have a visible underline. Its wording distinguishes the Shinjuku hotel from the overnight bus without asserting the hotel-night count.

![390 px Chromium flow showing the open mobile menu, Kiroro chapter, Otaru-filtered SELECTS and expanded Day 6](../.github/review/d3/hokkaido-flow-390.webp)

Page openings, left to right, show the homepage, Hokkaido, Tokyo, 峴港・會安 and Jeju. The typography and common midnight masthead hold across the three sizes. Distinct palettes and opening treatments are in place. Tokyo and Jeju still rely on graphic covers, and the Hội An opening uses itinerary artwork.

![Five page openings at 390 px](../.github/review/d3/pages-390.webp)

[768 px screenshots](../.github/review/d3/pages-768.webp) · [1440 px screenshots](../.github/review/d3/pages-1440.webp)

## Editorial, sharing and rights

- Reviewed HK Traditional Chinese headings, CTA labels and route copy. English remains in the brand and subtitles. Japanese, Vietnamese and Korean labels use their existing language markup. The historical Tokyo and Vietnam routes retain their planning context.
- Verified the full-bleed app icons, Apple Touch Icon, midnight theme and standalone manifest scoped to `/travel-george/`. The homepage, Tokyo and Jeju use the brand social cover. Hokkaido and Vietnam retain their unique artwork and now supply native image dimensions and Twitter alt text.
- The source dates the Otaru photo to February 2010. The hero, gallery and SELECTS now identify its reference status or date, with Komatta, the source, CC BY-SA 3.0 and crop notes retained. The Vietnam crop and itinerary are identified as existing itinerary artwork. Publication rights for those assets remain unverified. [Otaru source](https://commons.wikimedia.org/wiki/File:Otaru_Canal_Dusk.jpg)
- Verified intrinsic dimensions and alt attributes on all HTML images. Added missing dimensions and async decoding to relevant below-fold stills. Existing WebPs are about 46 KB for the Hội An crop, 106 KB for Otaru and 249 KB for the itinerary. Hero priority and below-fold lazy loading remain in place.
- The static code uses browser-local checklist storage. Google Fonts and outbound maps and booking links are third-party services. The inspected hero, itinerary and social files contained no GPS metadata. No private upcoming schedule was surfaced in the published copy reviewed.

## Verification

- Playwright Chromium captured and exercised the local checkout at 390, 768 and 1440 px. Repository suites also covered 375 and 430 px navigation, three SELECTS widths, 1440 × 1200 chapter state and no-script SELECTS. No JavaScript page errors in the exercised journeys.
- Axe-core 4.11.1 scanned five pages at 390 and 1440 px. The three unique landmark findings were fixed and the repeat scan reported zero automated violations. Some contrast checks over imagery and gradients remain inconclusive.
- Verified 120 local fragment references, 29 public pages and linked resources, and 57 external URLs from page links and research references. All resolved or returned HTTP 200. HTTP status alone does not verify third-party availability or the contents of dynamic booking screens.
- `python3 scripts/render-selects.py hokkaido --check` and `git diff --check` passed. The published site was checked over HTTPS. The interactive evidence is from the local project-path build, as Chromium rejected the live connection's certificate in this environment.
- Physical devices, Safari, Firefox, screen-reader output, social crawler rendering and live performance metrics remain unverified.

[Task E shot list, video and export requirements](../assets/media/README.md)
