# Dr. Mulch — Mulching Paper Catalogue

Bilingual (English / मराठी) product catalogue website. Pure HTML/CSS/JS — no build step.

## Run
Open `index.html` in a browser, or serve the folder (e.g. `npx serve .`).
Deploy by uploading the folder to any static host (Vercel, Netlify, GitHub Pages, cPanel).

## Edit content
| What | File |
|---|---|
| WhatsApp number, phone, email, address, hours | `js/data.js` → `BUSINESS` |
| Products, specs, crops, colours | `js/data.js` → `PRODUCTS` |
| Thickness guide table | `js/data.js` → `MICRON_GUIDE` |
| All UI text (EN + MR) | `js/i18n.js` |
| Colours / fonts | `css/style.css` → `:root` |
| Logo | `assets/logo-mark.svg`, `assets/logo-full.svg` (+ inline symbol in `index.html`) |

Link straight to Marathi with `index.html?lang=mr`. The visitor's language choice is remembered.
