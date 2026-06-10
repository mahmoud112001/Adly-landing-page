# عدلي — Adly Juice Bar Website

Static Arabic-first website for Adly Juice Bar, Cairo. Four HTML pages, vanilla JavaScript, no build step.

---

## Project Overview

A fully RTL, Arabic-language website for a Cairo juice bar. The site presents 10 juice products with an interactive menu, a brand story page, and a contact page with a Leaflet map and WhatsApp-integrated contact form. All pages share a common navbar, footer, and CSS design system.

---

## File Structure

```
adly-juice-bar/
├── index.html              ← Homepage
├── menu.html               ← Full menu with category filter
├── about.html              ← Brand story, timeline, stats
├── contact.html            ← Map, info cards, contact form
│
├── css/
│   ├── style.css           ← Global design system (navbar, footer, modal base, utilities)
│   ├── menu.css            ← Menu hero, filter bar, juice grid, juice cards
│   ├── modal.css           ← Modal overlay, card, bottom-sheet mobile variant, dark mode
│   ├── about.css           ← Hero, founder section, values grid, timeline, stats
│   └── contact.css         ← Contact hero, info cards, map, form, success state
│
├── js/
│   ├── data.js             ← JUICES array: 10 juice objects (id, name_ar, name_en, price_egp, ingredients, category, color, tagline, description_ar, gif_placeholder)
│   ├── main.js             ← Shared utilities: buildWhatsAppLink, findJuiceById, buildIngredientPills, initScrollReveal, initNavbarScroll, initMobileMenu
│   ├── menu.js             ← Menu page: card building, grid rendering, category filtering, hash router, modal open/close (dismissModal)
│   └── contact.js          ← Contact page: Leaflet map init, phone validation (validatePhone), form handling, buildWhatsAppMessage, counter animation
│
├── assets/
│   └── README.md           ← GIF asset guide (assets not included; emoji fallbacks active)
│
└── tests/
    ├── test-suite.js       ← Browser-console test suite (vanilla JS, zero dependencies)
    └── checklist.md        ← Manual QA checklist
```

---

## Setup & Running

No build step required.

1. Clone or unzip the project folder.
2. Open `index.html` in a browser.

> **Note:** The Leaflet map on `contact.html` requires an internet connection to load OpenStreetMap tiles. All other features work offline.

---

## Technology Stack

| Technology | Usage |
|---|---|
| HTML5 | Markup for all 4 pages |
| CSS3 | Styling (no preprocessor) |
| Vanilla JavaScript ES2020 | All interactivity |
| Google Fonts (Cairo + Poppins) | Typography, loaded via CDN |
| Leaflet.js | Interactive map on contact page, loaded via CDN (`unpkg.com/leaflet`) |

No frameworks, no npm, no build tools.

---

## Pages

**index.html** — Homepage. Shared navbar and footer. Intended to receive a hero section and best-sellers grid (built by Account A's index work).

**menu.html** — Full juice menu. Sticky filter bar with 5 category tabs (الكل, عصائر طازجة, سموذي, ميلك شيك, مزيج خاص). Juice cards built from `<template>` elements. Category state reflected in URL hash. Modal opens on card click or "التفاصيل" button click. Mobile renders modal as bottom sheet.

**about.html** — Brand story. Hero with founder quote, 2-column founder story section, 6 value cards, animated vertical timeline (5 milestones: 2010–2024), stats row with CountUp animation (10,000+ cups, 14+ years, 100% natural, 4.9 rating).

**contact.html** — Contact page. 3 info cards (phone/social, hours, location). Leaflet map centered on `[30.0444, 31.2357]` (Talaat Harb area, Cairo) with custom emoji marker. Contact form with 4 fields; on valid submit, opens WhatsApp with a pre-filled message and shows a success state.

---

## Key Features

- **RTL-first**: `<html dir="rtl">` on all pages, Cairo font, RTL form inputs, RTL-aware modal close button (`inset-inline-start`)
- **Category filter with hash routing**: URL hash updates on filter change; direct URL loads correct filter
- **WhatsApp ordering**: every juice modal has a direct `wa.me` order link; contact form composes a structured WhatsApp message
- **Scroll reveal**: `IntersectionObserver` on `[data-reveal]` elements across all pages
- **Mobile bottom sheet**: modal switches from centered card to full-width bottom sheet at ≤600px
- **Dark mode**: modal components respond to `prefers-color-scheme: dark`
- **CountUp animation**: stats on about page count up from 0 on scroll-into-view

---

## Customization Guide

**Change juice data** — Edit the `JUICES` array in `js/data.js`. Each object requires: `id`, `name_ar`, `name_en`, `price_egp`, `ingredients` (array), `category`, `color` (hex), `tagline`, `description_ar`, `gif_placeholder` (emoji or `assets/filename.gif`).

**Change the WhatsApp phone number** — Two places use the number:
1. `js/main.js` — constant `WHATSAPP_NUMBER = "201001234567"`
2. `js/contact.js` — constant `WHATSAPP_BASE = "https://wa.me/201001234567"`

Search for `wa.me/201001234567` across all files to find all occurrences.

**Update the map pin location** — In `js/contact.js`, change `MAP_CENTER = [30.0444, 31.2357]` to new `[lat, lng]` coordinates. Also update the Google Maps fallback link `href` in `contact.html` (`maps.google.com/?q=LAT,LNG`).

**Add a juice category** — Add the new category string to:
1. The `category` field of relevant juice objects in `js/data.js`
2. A new `<button class="filter-tab" data-cat="...">` in `menu.html`
3. The `categories` array in `menu.js` `hashRouter()` function

**Add GIF assets** — Place `.gif` files in `assets/`, then update `gif_placeholder` in `js/data.js` from emoji to `"assets/filename.gif"`. The card and modal renderers already handle both formats.

---

## Browser Support

| Browser | Minimum Version |
|---|---|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |

Requires support for: CSS custom properties, `IntersectionObserver`, `<template>`, `history.replaceState`, `backdrop-filter` (visual degradation only if unsupported).

---

## Known Limitations

- **No backend**: the contact form does not send email. It opens WhatsApp with a pre-filled message. There is no server-side form submission.
- **No real-time ordering**: the WhatsApp order flow requires the customer to manually send the pre-filled message.
- **GIF assets not included**: `assets/` contains only a README. All juice images use emoji fallbacks (`gif_placeholder` fields). See `assets/README.md` for the expected file list.
- **Map requires internet**: Leaflet tile layer uses OpenStreetMap CDN. The map section is blank offline.
- **index.html content incomplete**: the homepage currently contains only the shared navbar and footer. The hero section and best-sellers grid were scoped to a separate development account and are not present in this deliverable.
- **Static phone number**: the WhatsApp number (`201001234567`) is hardcoded in two JS files and in HTML `href` attributes. A search-and-replace is required to change it.
- **No analytics**: no tracking scripts are included.
- **No HTTPS enforcement**: the site is static HTML and does not include server configuration for HTTPS redirects.
