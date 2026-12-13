# Project memory

## Product intent & audience

- Multi-page site (plain `.html` files served from `public/`) showcasing personal hardware/IoT projects:
  - **SameTyme** — Arduino/Nicla Vision-based token printer & doctor display project
  - **EasyMilk** — project page (currently text-only, no images)
  - **ZukZukOne** — project with a TV screen display and Nicla Vision device
- Audience: visitors viewing personal project demos/documentation.

## Brand personality & voice

- SameTyme and ZukZukOne pages use a green "Matrix"/terminal aesthetic; content and fallbacks match this theme.

## Visual design & UX direction

- Missing/broken images should degrade gracefully: styled placeholder box ("[ IMAGE OFFLINE ]" style) in the page's green terminal look, not native broken-image icons.

## Decisions, constraints & rationale

- Framework: Vite + React, but project includes standalone static HTML pages in `public/`.
- Expected image assets (not yet uploaded) referenced by pages: `sametyme-token.png`, `sametyme-token-print.png`, `sametyme-doctor-display.png`, `arduino-setup.png`, `zukzukone-tvscreen.png`, `zukzukone-niclavision.png`.
- One image path had a stray folder name baked in; corrected to `arduino-setup.png`.
- Rather than fabricating assets, code was changed to handle missing images gracefully; uploading correctly named files to `public/` will make them appear with no further code changes.

## Open questions & assumptions

- User still needs to upload the actual project photos to `public/`; placeholders remain until then.
- EasyMilk page may get imagery later; currently unaffected by missing assets.