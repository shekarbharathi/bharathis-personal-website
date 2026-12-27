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
- New SameTyme page (`sametyme-light.html`) follows the homepage's light theme (white bg, gray cards, clean typography), keeping all five Q&A items and four project photos.
- Font loading matters: pages must actually load Inter from Google Fonts (as the homepage does), not just name it in CSS — naming alone silently falls back to a system font.

## Decisions, constraints & rationale

- Framework: Vite + React, but project includes standalone static HTML pages in `public/`.
- Two SameTyme variants exist: original green Matrix version (untouched) and a new light-themed version linked from homepage "Side Hustles" via the word "SameTyme".
- The light-themed page previously had a footer link to the Matrix version; user asked to remove it — the page now ends with only a "Back to home" link.
- `sametyme-light.html` was updated to load Inter the same way as the homepage; nothing else about its theme was changed.
- Expected image assets in `public/`: `sametyme-token.jpg`, `sametyme-token-print.jpg`, `sametyme-doctor-display.jpg`, `arduino-setup.jpg`, `zukzukone-tvscreen.png`, `zukzukone-niclavision.jpg`. Extensions must match actual uploads — user's files aren't consistently named; `.png` files may arrive named `.jpeg`.
- ZukZukOne tv screen upload was a PNG despite `.jpeg` name; renamed to `zukzukone-tvscreen.png`, page reference updated. All six images now load.
- Code handles missing images gracefully rather than fabricating assets; dropping correctly named files into `public/` works with no code changes.

## Open questions & assumptions

- EasyMilk page may get imagery later; currently unaffected by missing assets.
- ZukZukOne pages remain Matrix-themed; whether they should also get light-themed variants (like SameTyme) is undecided.