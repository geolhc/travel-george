# NEXT STOP. SELECTS collections

`hokkaido.json` contains the supplied 2026-11-28 winter research package, plus the presentation settings for the site. The destination page serves generated HTML on GitHub Pages. The filters work on those cards in the browser.

To update a collection, edit its JSON and regenerate the HTML from the repository root.

```sh
python3 scripts/render-selects.py hokkaido
python3 scripts/render-selects.py hokkaido --check
```

For Tokyo, Vietnam or Jeju, add a destination file with the same structure when verified research is available. Set `itinerarySource.file` to its page and add the `BEGIN SELECTS` and `END SELECTS` comments in Discover at the same indentation as in `hokkaido.html`. Reference the existing chapter IDs and Plan anchor. The order follows `priority` after the single featured card identified by `presentation.featuredId`.

Each entry carries its original source and review date, chapter, creator status, and booking verification. `filterTags` are editorial browsing categories and can overlap. Keep platform listing types and availability caveats, and set `isFirsthandVerified` only with confirmation from the creator. Use `media` for locally hosted, licensed or creator-owned images with attribution. Cards without media use a typographic panel.
