# Project memory

## Product intent & audience

- Multi-page site (plain `.html` files served from `public/`) showcasing personal hardware/IoT projects:
  - **SameTyme** — Arduino/Nicla Vision-based token printer & doctor display (clinic token issuing)
  - **EasyMilk** — project page (currently text-only, no images)
  - **ZukZukOne** — TV screen display website plus Nicla Vision device with battery
- Homepage has a "Side Hustles" section; project pages are linked from there.
- Audience: visitors viewing personal project demos/documentation.

## Brand personality & voice

- Original SameTyme and ZukZukOne pages use a green "Matrix"/terminal aesthetic.
- Homepage uses a clean, light design: white background, soft gray cards, Inter font, dark-gray buttons — this is now the site's primary theme.

## Visual design & UX direction

- Missing/broken images degrade gracefully: styled placeholder box ("[ IMAGE OFFLINE ]" style) matching the page's theme, not native broken-image icons.
- New SameTyme page follows the homepage's light theme (white bg, gray cards, clean typography) while keeping all five Q&A items and four project photos.
- New page includes a small footer link to the original Matrix-themed version (and back home), preserving both variants.

## Decisions, constraints & rationale

- Framework: Vite + React, but project includes standalone static HTML pages in `public/`.
- Two SameTyme variants exist: original green Matrix version (untouched) and a new light-themed version linked from homepage "Side Hustles" via the word "SameTyme".
- Expected image assets in `public/`: `sametyme-token.jpg`, `sametyme-token-print.jpg`, `sametyme-doctor-display.jpg`, `arduino-setup.jpg`, `zukzukone-tvscreen.png`, `zukzukone-niclavision.jpg`. Extensions must match actual uploads — user's files aren't consistently named; `.png` files may arrive named `.jpeg`.
- ZukZukOne tv screen upload was a PNG despite `.jpeg` name; renamed to `zukzukone-tvscreen.png`, page reference updated. All six images now load.
- An earlier image path had a stray folder name baked in; corrected to `arduino-setup.jpg`.
- Code handles missing images gracefully rather than fabricating assets; dropping correctly named files into `public/` works with no code changes.

## Open questions & assumptions

- Five image uploads were expected as `.jpg`; only tv-screen upload confirmed so far — placeholders may persist until the rest land.
- EasyMilk page may get imagery later; currently unaffected by missing assets.
- ZukZukOne pages remain Matrix-themed; whether they should also get light-themed variants (like SameTyme) is undecided.