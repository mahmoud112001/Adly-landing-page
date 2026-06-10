# Manual QA Checklist — عدلي جوس بار
> Run on Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
> Breakpoints: Desktop = 1440px · Tablet = 768px · Mobile = 375px

---

## Page: index.html

### Desktop (1440px)
- [ ] Navbar renders at 70px height with backdrop blur
- [ ] Logo icon (🥤) and "عدلي / JUICE BAR" text visible
- [ ] All 4 nav links render with hover background turn green
- [ ] `data-reveal` elements animate in on first scroll (opacity 0 → 1)
- [ ] Footer grid shows 3 columns without overflow
- [ ] Juice modal opens on card click (if best-sellers section exists)
- [ ] Modal closes on overlay click
- [ ] Modal closes on Escape key

### Mobile (375px)
- [ ] Hamburger `#menu-toggle` visible; desktop `#nav-links` hidden
- [ ] Hamburger tap opens `#nav-links.open` with slide-down animation
- [ ] Second tap closes nav
- [ ] X icon animation on toggle button (3 spans form ✕)
- [ ] No horizontal scroll on any section
- [ ] Footer collapses to single column

### RTL Checks
- [ ] All text reads right-to-left
- [ ] Nav links ordered right-to-left visually
- [ ] Footer columns flow right-to-left
- [ ] `dir="rtl"` on `<html>` tag confirmed in source

### Accessibility
- [ ] `#menu-toggle` has `aria-label="فتح القائمة"`
- [ ] All `<img>` tags (if any) have `alt` attributes
- [ ] Tab order follows visual reading order (RTL)
- [ ] Navbar links focusable via keyboard
- [ ] Color contrast: green `#1a7a3a` on white — verify ≥ 4.5:1

---

## Page: menu.html

### Desktop (1440px)
- [ ] Menu hero renders with gradient background and animated underline
- [ ] Breadcrumb `الرئيسية › المينيو` visible
- [ ] Filter bar sticky below navbar (top: 70px) on scroll
- [ ] All 5 filter tabs render: الكل, عصائر طازجة, سموذي, ميلك شيك, مزيج خاص
- [ ] Default load: "الكل" tab active, all 10 juice cards rendered
- [ ] Cards laid out in `auto-fill minmax(220px)` grid — at least 4 columns
- [ ] Each card shows: emoji, Arabic name, English name, tagline, price, "التفاصيل" button
- [ ] Card hover: `translateY(-6px)` lift with shadow increase

### Filter Tab Behavior
- [ ] Click "عصائر طازجة" → only 4 cards shown (برتقال, فراولة, قصب, ليمون نعناع)
- [ ] Click "سموذي" → 2 cards (مانجو, خوخ)
- [ ] Click "ميلك شيك" → 2 cards (أفوكادو, موز)
- [ ] Click "مزيج خاص" → 2 cards (كوكتيل, تفاح وجزر)
- [ ] Active tab has green background + shadow
- [ ] URL hash updates on filter (e.g. `#%D8%B3%D9%85%D9%88%D8%B0%D9%8A`)
- [ ] Direct URL with hash loads correct filter on page open
- [ ] No category matches → empty state shown with "عرض الكل" button
- [ ] "عرض الكل" resets to all 10 items

### Modal (Desktop)
- [ ] "التفاصيل" button opens modal overlay
- [ ] Card click also opens modal
- [ ] Modal shows: emoji area, Arabic name, English name, price badge, tagline, ingredients pills, description
- [ ] Ingredients pills styled with green background
- [ ] "اطلب على واتساب" link opens correct `wa.me/201001234567?text=...` URL in new tab
- [ ] "شوف على الخريطة" opens Google Maps in new tab
- [ ] Close button (✕) dismisses modal with slide-down animation
- [ ] Overlay click dismisses modal
- [ ] Escape key dismisses modal
- [ ] `body.style.overflow = "hidden"` while modal open
- [ ] Overflow restored after close
- [ ] Only one modal overlay in DOM at any time

### Mobile (375px)
- [ ] Cards grid: `minmax(160px)` — 2 columns
- [ ] Filter bar scrollable horizontally (no visible scrollbar)
- [ ] Modal renders as **bottom sheet** (full width, border-radius top only)
- [ ] Bottom sheet slides up on open, slides down on close
- [ ] Modal actions stack vertically on mobile

### RTL Checks
- [ ] Filter tabs flow right-to-left
- [ ] Modal close button positioned `inset-inline-start: 1rem` (left side in RTL)
- [ ] Ingredient pills wrap right-to-left
- [ ] Card text right-aligned

### Accessibility
- [ ] Filter bar has `role="tablist"` and `aria-label="تصنيف العصائر"`
- [ ] Each filter tab has `role="tab"` and `aria-selected` updated on click
- [ ] Modal overlay has `role="dialog"` and `aria-modal="true"`
- [ ] Modal overlay has `aria-labelledby="modal-name-ar"`
- [ ] Close button has `aria-label="إغلاق"`
- [ ] `aria-live="polite"` on `#juice-grid` for screen reader announcements
- [ ] Empty state button keyboard-accessible

---

## Page: about.html

### Desktop (1440px)
- [ ] Hero renders dark green gradient without overflow
- [ ] Eyebrow label "قصتنا" visible in yellow badge
- [ ] Hero quote block visible with glassmorphism background
- [ ] Hero quote triggers `.visible` class on scroll (IntersectionObserver)
- [ ] Founder section: 2-column grid (image left, text right in LTR; reversed in RTL)
- [ ] Founder badge (orange, "٢٠١٠ / بداية الرحلة") overlaps image frame bottom-left
- [ ] 6 value cards in 3-column grid
- [ ] Value card hover: gradient border appears (orange → yellow)
- [ ] Timeline vertical line visible centered between items
- [ ] Timeline line fill animates from 0% to 100% height on scroll
- [ ] 5 timeline items alternating left/right
- [ ] Stats section: 4 columns, yellow numbers on dark green
- [ ] CountUp animation fires when stats section enters viewport
- [ ] Rating displays as "4.9" not "49" (special case in counter logic)

### Mobile (375px)
- [ ] Hero text readable, no overflow
- [ ] Founder grid collapses to 1 column
- [ ] Timeline collapses to left-side layout (line at left: 22px)
- [ ] Values grid collapses to 1 column
- [ ] Stats grid 2×2

### RTL Checks
- [ ] Founder story text right-aligned
- [ ] Timeline content RTL — right-side items text aligns right
- [ ] Left-side timeline items text aligns right on mobile (overridden correctly)
- [ ] Value cards text right-aligned
- [ ] Stats labels right-aligned or centered

### Accessibility
- [ ] Timeline decorative line has `aria-hidden="true"`
- [ ] `<blockquote>` used correctly for founder quote
- [ ] Section headings use correct hierarchy (h1 → h2 → h3)
- [ ] CountUp numbers have text that makes sense before JS runs (fallback "0")

---

## Page: contact.html

### Desktop (1440px)
- [ ] Hero renders orange gradient without overflow
- [ ] 3 info cards visible in 1 row: اتصل بينا, مواعيد العمل, موقعنا
- [ ] WhatsApp link in info card: `href="https://wa.me/201001234567"`
- [ ] Phone `href="tel:+201001234567"` correct
- [ ] Instagram link: `href="https://instagram.com/adly.juice"`
- [ ] Hours table shows Saturday–Thursday and Friday rows
- [ ] "شوف على الخريطة" button scrolls to `#map-section` smoothly
- [ ] Leaflet map renders at height 400px with OpenStreetMap tiles
- [ ] Custom orange 🍊 marker visible at Cairo coordinates (30.0444, 31.2357)
- [ ] Marker popup: "محل عدلي للعصائر 🍊" visible on load
- [ ] "فتح في خرائط جوجل" link opens `maps.google.com/?q=30.0444,31.2357`
- [ ] Contact form visible with 4 fields: الاسم, رقم التليفون, نوع الطلب, رسالتك
- [ ] All 4 fields have asterisk required indicator

### Form Validation
- [ ] Submit with all empty → all 4 fields show error "هذا الحقل مطلوب"
- [ ] Invalid phone (e.g. `02012345678`) → "رقم تليفون مصري غير صحيح"
- [ ] Valid Vodafone `01001234567` → no phone error
- [ ] Valid Etisalat `01101234567` → no phone error
- [ ] Valid WE `01501234567` → no phone error
- [ ] Blur on field → validates immediately (live validation)
- [ ] Error message uses `role="alert"` for screen readers
- [ ] Invalid field gets red border + red shadow
- [ ] Valid submit → WhatsApp opens in new tab with encoded message containing all 4 fields
- [ ] After submit → form hidden, success state shown with checkmark animation
- [ ] Success state has `role="status"` and `aria-live="polite"`

### Mobile (375px)
- [ ] Info cards stack to single column (max-width: 480px centered)
- [ ] Map height reduced to 300px
- [ ] Form full-width, inputs comfortable tap size (≥44px height)
- [ ] Select dropdown arrow visible and tappable
- [ ] Submit button full-width

### RTL Checks
- [ ] Form labels right-aligned
- [ ] Input text direction RTL (`direction: rtl` on inputs)
- [ ] Select dropdown arrow positioned on LEFT side (RTL start)
- [ ] Error messages right-aligned below inputs
- [ ] Info card content reads right-to-left

### Accessibility
- [ ] Form has `aria-label="فورم التواصل"`
- [ ] Form uses `novalidate` (custom validation, not browser default)
- [ ] Each input has matching `<label for="...">` with correct `id`
- [ ] Error spans use `role="alert"` and `id` matching `${field-id}-error`
- [ ] Map section: Leaflet map container announced to screen readers
- [ ] All info-row links have `aria-label`

---

## Cross-Page Checks

### Navigation Consistency
- [ ] Active page link highlighted (`.nav-link.active`) on all 4 pages
- [ ] Logo links back to `index.html` on all pages
- [ ] All footer nav links resolve correctly

### Performance
- [ ] Google Fonts loaded (Cairo + Poppins visible)
- [ ] No 404 errors in Network tab for CSS/JS files
- [ ] Leaflet CSS + JS loaded only on `contact.html`
- [ ] No console errors on page load for any page

### Dark Mode (prefers-color-scheme: dark)
- [ ] Modal card background turns `#1e1e1e` (modal.css dark mode)
- [ ] Ingredient pills turn to dark green tint
- [ ] Nutrition row background turns `#2a2a2a`
- [ ] Close button adapts to `rgba(255,255,255,0.15)`
