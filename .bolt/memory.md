# Project memory

## Product intent & audience

- Multi-page site (plain `.html` files served from `public/`) showcasing personal hardware/IoT projects:
  - **SameTyme** — Arduino/Nicla Vision-based token printer & doctor display (clinic token issuing)
  - **EasyMilk** — project page (text-only, no images)
  - **ZukZukOne** — TV screen display website plus Nicla Vision device with battery
- Homepage has a "Side Hustles" section; the words "SameTyme", "EasyMilk", and "ZukZukOne" there each link to light-themed project pages.
- Audience: visitors viewing personal project demos/documentation.

## Brand personality & voice

- Original project pages use a green "Matrix"/terminal aesthetic (kept untouched).
- Homepage light theme (white background, soft gray cards, Inter font, dark-gray buttons) is now the site's primary theme, adopted by the newer project pages.

## Visual design & UX direction

- Light-themed variants (`sametyme-light.html`, `easymilk-light.html`, `zukzukone-light.html`) follow the homepage theme: white bg, gray cards, clean typography, Inter loaded properly from Google Fonts (naming the font in CSS alone silently falls back to a system font).
- Variant pages preserve all Q&A content and photos from the originals; EasyMilk has five Q&A items and no pictures, ZukZukOne light page has three Q&A items and both photos.
- Missing/broken images degrade gracefully: styled placeholder box ("[ IMAGE OFFLINE ]" style) matching the page's theme, not native broken-image icons.

## Decisions, constraints & rationale

- Framework: Vite + React, but project includes standalone static HTML pages in `public/`.
- Each project now has two variants: original green Matrix version (untouched) and a light-themed version linked from the homepage "Side Hustles" section.
- Light SameTyme page ends with only a "Back to home" link; a former footer link to the Matrix version was removed at user request.
- Expected image assets in `public/`: `sametyme-token.jpg`, `sametyme-token-print.jpg`, `sametyme-doctor-display.jpg`, `arduino-setup.jpg`, `zukzukone-tvscreen.png`, `zukzukone-niclavision.jpg`. Extensions must match actual uploads — user's files aren't consistently named; `.png` files may arrive named `.jpeg` (ZukZukOne tv screen was a PNG despite `.jpeg` name; renamed and reference updated).
- Code handles missing images gracefully rather than fabricating assets; dropping correctly named files into `public/` works with no code changes.
- Fixed a formatting typo in the homepage's SameTyme link while adding the new links.

## Open questions & assumptions

- Matrix versions of all three pages remain; whether they should be removed or kept as alternates is undecided.