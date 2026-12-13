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
- Pages now reference `.jpg` filenames (switched from `.png`) to match the user's actual image files; six assets expected in `public/`: `sametyme-token.jpg`, `sametyme-token-print.jpg`, `sametyme-doctor-display.jpg`, `arduino-setup.jpg`, `zukzukone-tvscreen.jpg`, `zukzukone-niclavision.jpg`.
- One image path had a stray folder name baked in; corrected to `arduino-setup.jpg`.
- Rather than fabricating assets, code handles missing images gracefully; dropping correctly named files into `public/` makes them appear with no further code changes.

## Open questions & assumptions

- User has the JPEGs ready and was told to upload them to `public/` with the exact names above; placeholders remain until files land.
- EasyMilk page may get imagery later; currently unaffected by missing assets.