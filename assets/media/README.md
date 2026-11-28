# Task E media readiness

The current pages can accept original stills and optional video without changing the journey architecture. Prioritise one cleared lead photograph per destination, then fill the chapters and galleries below.

## Delivery formats

| Use | Recommended source and exports |
| --- | --- |
| Hero | Supply a 2400 × 1350 landscape master and a separately framed 1200 × 1600 portrait crop. Leave quiet space behind copy on the left of the Hokkaido openings. Export WebP at 768, 1280 and 1920 px wide, plus the portrait crop. Aim for 150–300 KB per served hero and check the crop at 390, 768 and 1440 px. |
| Chapter still | Supply a 1600 × 900 landscape image, with a 960 × 540 WebP preview and the larger version for enlargement. Keep both dimensions in the markup and lazy-load below the opening. |
| Sharing | Export a destination-specific 1200 × 630 JPEG from the cleared lead shot where available, with matching Open Graph and Twitter alt text. |
| Video | Supply a 1920 × 1080 H.264 MP4 with AAC audio at 24–30 fps. A 10–20 s chapter clip can target 3–6 MB. Provide a 16:9 WebP poster and WebVTT captions for speech and meaningful sound. Use native controls, `playsinline` and `preload="none"`. Playback starts on request. Add a short text description beside the player. |

Use `destination-cover` for the opening and `film-strip` for a series of figures. Each still links directly to the larger image with `data-enlarge`, a descriptive link label, image dimensions, alt text and a visible caption. The link works independently of the lightbox. Use native audio controls and `preload="none"` for optional environmental recordings. Keep the current chapter artwork where a cleared original is unavailable.

## Priority shot list

| Destination | Current media | First assets to request |
| --- | --- | --- |
| Hokkaido | Home, destination cover, Otaru chapter, gallery and featured SELECTS reuse one Wikimedia Commons photograph from February 2010. Sapporo and Kiroro use drawn treatments. | A verified early-winter lead for the homepage and Hokkaido cover. One still each for Sapporo’s street lights or morning market, Kiroro’s snow and mountain setting and Otaru’s canal or glass workshops. If captured, a short snow or waterfront clip can accompany its chapter. |
| Tokyo | Graphic masthead, empty legacy photo anchor and brand sharing cover. | A wide summer lead or cleared Nagaoka fireworks image. Gather separate stills for Nagaoka, Yokohama harbour and the Kamakura coast or Enoden. Keep the gallery hidden until real media is ready. |
| 峴港・會安 | The Hội An cover and gallery crop the existing itinerary artwork. The source artwork’s permission was not established in D3. | An original coast-to-town cover, plus separate stills of Mỹ Khê, the hillside or Sơn Trà if available, and lantern-lit streets or riverside in Hội An. Confirm permission before reusing the itinerary artwork in further public assets. |
| Jeju | Typographic spring cover and brand sharing cover. | A cleared spring shoreline lead, short coast-walk sequence or café exterior. Use creator imagery only if available. Label licensed reference material and keep private travel dates out of the captions and exports. |

## Filenames and credit

Use the existing destination directories for assets already filed against an edition. A neutral location directory works for Jeju. Use lower-case slugs, suffix width variants and keep source masters off the public site.

```text
assets/media/
  hokkaido-2026/
    hero/otaru-canal-dusk-1920.webp
    hero/otaru-canal-dusk-portrait-1200.webp
    sapporo/sapporo-street-lights-960.webp
    kiroro/kiroro-snowfall.mp4
    kiroro/kiroro-snowfall-poster.webp
    kiroro/kiroro-snowfall.zh-Hant-HK.vtt
    otaru/otaru-glass-workshop-1600.webp
  tokyo-2026/{hero,nagaoka,yokohama,kamakura}/
  vietnam-2026/{hero,da-nang,hoi-an}/
  jeju/{hero,coast}/
```

Maintain a media credit record with filename, author, source or release, licence and crop or edit notes. Show attribution by the image for third-party work, record consent or clearance for identifiable people and strip GPS and other private metadata before publishing. Keep the current Otaru reference available at its published URL with its [Komatta credit and CC BY-SA 3.0 source](https://commons.wikimedia.org/wiki/File:Otaru_Canal_Dusk.jpg).
