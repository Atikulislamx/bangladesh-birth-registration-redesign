# Bangladesh Birth Registration Website — Redesign Prototype

Responsive UI/UX implementation of a redesigned Bangladesh Birth Registration
website, based on an independent Figma design prototype created for the
a2i UI Design Challenge.

> **Important:** This is an independent design prototype. It is **not** an
> official government website and does not collect, store, or submit any real
> citizen information. For actual services, use the official website:
> [bdris.gov.bd](https://bdris.gov.bd).

## Pages

| Route | Description |
| --- | --- |
| `index.html` | Homepage — hero, six service cards, process steps, fee table, anti-fraud warning, help cards |
| `verify.html` | Inner page — certificate verification and application-status tracking (tabs) |

Both pages are fully responsive: they reproduce the desktop Figma frames at
1440px and the mobile frames at 390px, with tested intermediate widths
(360 / 375 / 430 / 768 / 1024 / 1280px).

## Design

Implemented from the Figma file **“Birth Registration Redesign – Atikul”**
(frames: 01 — Homepage Desktop, 02 — Homepage Mobile, 03 — Inner Page
Desktop, 04 — Inner Page Mobile).

- Colors: dark green `#004D38`, primary green `#006A4E`, light green `#E8F3EE`
- Typography: [Hind Siliguri](https://fonts.google.com/specimen/Hind+Siliguri) (Bangla + Latin)
- Card/tile-based layout, 16px card radius, 48px+ touch targets
- Accessibility: semantic landmarks, skip link, visible focus, labelled
  required fields with inline errors, symbol + text status (never color
  alone), text-size toggle, `prefers-reduced-motion` support

## Interactions (demo only)

- Service search filters the homepage service cards
- “লেখা বড় করুন” text-size toggle
- Certificate verification form with Bangla-digit support and validation
  (demo number pre-filled; shows a masked demo result)
- Application-status form with a demo timeline
- Mobile sticky bottom navigation
- Prototype notice dialog for actions that have no real backend

No data leaves the browser. Do not enter real personal information.

## Run locally

No build step is required. Serve the folder with any static server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Or simply open `index.html` in a browser.

## Deployment (GitHub Pages)

This repository is a plain static site, so GitHub Pages can serve it
directly from the `main` branch root:

1. Repository **Settings → Pages**
2. **Source:** Deploy from a branch
3. **Branch:** `main` / `(root)`
4. Save — the site publishes at
   `https://<username>.github.io/bangladesh-birth-registration-redesign/`

## Screenshots

| Homepage (desktop) | Homepage (mobile) |
| --- | --- |
| ![Homepage desktop](screenshot-homepage-desktop.png) | ![Homepage mobile](screenshot-homepage-mobile.png) |

## Project structure

```
index.html      Homepage
verify.html     Inner page (verification + application status)
styles.css      Design system + responsive layout
app.js          Demo interactions and validation
favicon.svg
screenshot-*.png  Design screenshots
```

## License / attribution

Design prototype created for the a2i UI Design Challenge. Government service
names, fees, and contact details shown are illustrative design content and
should be verified against official sources before any real use.
