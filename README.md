# MAGIS USA — Hearts on Fire

A Catholic community for young Africans in the diaspora — gathered in prayer,
service, and joyful belonging. Rooted in Ignatian spirituality.

This repo is the static site for **MAGIS USA**.

## Stack

- Plain HTML, CSS, and a small vanilla JS file — no build step.
- Google Fonts: Playfair Display (display) + Inter (body).
- Cinematic CSS-art placeholders for hero, gallery, and portraits so the site
  ships before final photography is ready.

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000/>.

## Project structure

```
.
├── index.html      # all sections (hero, about, values, prayer, gallery,
│                   #   events, join CTA, leadership, connect, footer)
├── styles.css      # design system + section styles
├── script.js       # header scroll state, mobile nav, reveal animations,
│                   #   newsletter, "Watch Our Story" hook
└── README.md
```

## Brand tokens

| Token         | Value     | Usage                    |
| ------------- | --------- | ------------------------ |
| Warm Brown    | `#8B5E3C` | primary brand accent     |
| Cream         | `#F5F1EA` | page surface             |
| Charcoal      | `#1F1F1F` | text + sacred panel      |
| Soft Gold     | `#C8A96B` | accents, taglines, glow  |

## Replacing placeholders with real assets

- **Hero video**: swap the `.hero-stage` block in `index.html` for a
  `<video autoplay muted loop playsinline>` element. Keep `.hero-overlay`
  on top for the warm vignette.
- **Gallery photos**: in `styles.css`, the classes `art-prayer`,
  `art-service`, `art-fellowship`, `art-worship`, `art-culture`, and
  `art-retreat` set gradient backgrounds. Add `background-image: url(...)`
  to point to real photos.
- **About frame** (right side of "What is MAGIS"): edit `.about-stage`.
- **Leadership portraits**: `.leader-portrait` + `.portrait-alt`. Add a
  `background-image` and remove the initials in the markup.
- **Newsletter**: `script.js` has the form handler. Wire it to your email
  provider (Mailchimp, ConvertKit, Buttondown, etc.).

## Deploy

This site is hosted on **GitHub Pages** from the `main` branch.

## Contact

- Email: <info@magisusa.org>
- Backup: <magisusa@gmail.com>
- Instagram: [@magiscommunity](https://www.instagram.com/magiscommunity)

> "To love more. To serve more. To become more."
