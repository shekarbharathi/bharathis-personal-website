# Project memory

## Product intent & audience

- Multi-page site (plain `.html` files served from `public/`) showcasing personal hardware/IoT projects:
  - **SameTyme** — Arduino/Nicla Vision-based token printer & doctor display (clinic token issuing)
  - **EasyMilk** — project page (currently text-only, no images)
  - **ZukZukOne** — TV screen display website plus Nicla Vision device with battery
- Audience: visitors viewing personal project demos/documentation.

## Brand personality & voice

- SameTyme and ZukZukOne pages use a green "Matrix"/terminal aesthetic; content and fallbacks match this theme.

## Visual design & UX direction

- Missing/broken images degrade gracefully: styled placeholder box ("[ IMAGE OFFLINE ]" style) in the page's green terminal look, not native broken-image icons.

## Decisions, constraints & rationale

- Framework: Vite + React, but project includes standalone static HTML pages in `public/`.
- Expected image assets in `public/`: `sametyme-token.jpg`, `sametyme-token-print.jpg`, `sametyme-doctor-display.jpg`, `arduino-setup.jpg`, `zukzukone-tvscreen.png`, `zukzukone-niclavision.jpg`. Extensions must match actual uploads — user's files aren't consistently named; `.png` files may arrive named `.jpeg`.
- ZukZukOne tv screen image: upload was actually a PNG despite the `.jpeg` name; renamed to `zukzukone-tvscreen.png` and the page reference updated to match. All six images now load.
- One earlier image path had a stray folder name baked in; corrected to `arduino-setup.jpg`.
- Rather than fabricating assets, code handles missing images gracefully; dropping correctly named files into `public/` makes them appear with no further code changes.

## Open questions & assumptions

- Five remaining images were expected as `.jpg` uploads; only tv-screen upload confirmed so far — placeholders may persist until the rest land.
- EasyMilk page may get imagery later; currently unaffected by missing assets.