# Inkspace Brand Kit

The brand for **Inkspace**, one place to find and edit documents, spreadsheets and presentations from all your homelab storage.

The logo is **Fanned Sheets**: three sheets spread like cards in a hand, a document in front with a coral sheet and a light blue sheet behind it. The main logo is the sheets alone. A square version on a cobalt tile is there for places that need a square.

## What's Inside

- `logo/svg` and `logo/png`: every form of the logo.
  - `inkspace-icon`: the main logo, the sheets alone, with a cobalt front sheet for light backgrounds. `-on-dark` has a white front sheet for dark backgrounds.
  - `inkspace-icon-square`: the sheets on the cobalt tile. `-square-light` is on a light tile and `-square-on-dark` on a brighter tile for very dark backgrounds.
  - `inkspace-lockup`: the sheets plus wordmark. Use this wherever there is room. `-white` is for dark backgrounds.
  - `inkspace-wordmark`: "Inkspace" alone, in Inter Display Bold converted to outlines (no font needed). `-white` is for dark backgrounds.
  - `inkspace-monochrome`: one colour on transparent, for themed icons, pinned tabs and print. `-white` is for dark backgrounds.
- `icons`: the sheets alone from 16 to 1024 px (`icon-*`), the square versions at the same sizes (`icon-square-*`, `icon-square-light-*`), `favicon.ico` (16, 32, 48), `favicon.svg` (follows light and dark) and `favicon-dark.svg`. `apple-touch-icon`, `android-chrome-*` and `maskable*` use the square, because phones need a filled one. Also `monochrome-432.png` and a `site.webmanifest`.
- `social`: `github-avatar-500` (square) and `banner-1280x640` (repo social preview, README header), plus a dark banner.
- `colors`: `palette.css` (CSS variables as light-dark() pairs), `tokens.json`, `palette.svg` and `palette.png`.

## Quick Use

Repo social preview: Settings, General, Social preview, upload `social/banner-1280x640.png`.

README header (paths assume the kit sits in `docs/brand/`):

```html
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/logo/svg/inkspace-icon-on-dark.svg">
    <img alt="" src="docs/brand/logo/svg/inkspace-icon.svg" width="88" height="88">
  </picture>
</p>
```

Website `<head>`:

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon-180.png">
<link rel="manifest" href="/site.webmanifest">
```

## Colours

Contrast is WCAG 2.x, against the canvas for text tokens and against accent-strong for on-accent.

| Token | Light | Dark | Use | Contrast |
| --- | --- | --- | --- | --- |
| canvas | #F5F7FC | #0F1320 | Page background | - |
| surface | #FFFFFF | #171C2B | File cards, panels | - |
| line | #DCE2F0 | #2A3247 | Dividers | - |
| fg | #16224A | #EDF0F8 | Body text, titles | 14.4 / 16.2 |
| muted | #56607A | #A7B0C6 | Secondary text | 5.8 / 8.5 |
| accent | #FF8A65 | #FF9B7A | Highlights, active file (shapes only) | - |
| accent-strong | #2443A6 | #7C97F0 | Primary button fill | - |
| on-accent | #FFFFFF | #0F1320 | Text on accent-strong | 8.6 / 6.6 |
| accent-text | #2443A6 | #9DB2F5 | Links, active tab | 8.1 / 8.9 |
| doc | #1A56DB | #5B8DEF | Document file type (shapes only) | - |
| sheet | #137333 | #4CB874 | Spreadsheet file type (shapes only) | - |
| slide | #C2410C | #F07A45 | Presentation file type (shapes only) | - |

## Fonts

IBM Plex Sans for the interface and Source Serif 4 inside documents. The wordmark is Inter Display Bold, already outlined. All are under the SIL Open Font License; ship them as local `woff2` files in the app rather than loading them from a font service.

## Rules

- Use the sheets alone by default. Use the square only where a place asks for a square, such as an avatar or a phone app icon.
- Clear space around the logo is at least a quarter of its width.
- Smallest sizes: logo 16 px (use the favicon files at 32 px and below), lockup 120 px wide.
- Keep the front sheet in front, the coral sheet on the left and the light blue sheet on the right.
- In text, write "Inkspace" with a capital I.
- Use the files as they are: no stretching, rotating, outlines, shadows or gradients.
- On dark backgrounds use `inkspace-icon-on-dark` and the `-white` lockup and wordmark.

## Branding Permissions

See [BRANDING.md](../../BRANDING.md) for logo and icon reuse, including in forks.
