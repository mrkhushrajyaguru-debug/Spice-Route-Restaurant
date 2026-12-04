# Spice Route – Restaurant Website with Menu and Booking

**Week 4 Project – Complete Web Development Project (Option 1: Restaurant Website with Menu and Booking)**
The Developers Arena · Web Developer Internship · Khush Rajyaguru (Intern ID: TDA20261110-8634)

> Spice Route is a **fictional** restaurant created for this assignment. The dishes and prices are based on a typical Vadodara dosa, pav bhaji and pulav menu card. The address, phone number and email shown on the site are placeholders.

---

## 1. Project Overview

Spice Route is a complete, multi-page, responsive website for a vegetarian restaurant that serves dosa, pav bhaji and pulav. It is built with **semantic HTML5, mobile-first CSS3 and Vanilla JavaScript (ES6+)**, with no frameworks or libraries.

### Goals & Objectives
- **Present the business clearly:** a home page with the restaurant's specialities, chef's picks and party-order offer.
- **Interactive menu:** 61 dishes in 11 categories that visitors can search, filter by category or tag (Jain, cheese, spicy, kids, chef's pick) and sort by price or name.
- **Online table booking:** a booking form with real-time validation, time slots generated from the opening hours, party orders (20–200 guests), and a "Your bookings" list saved in the browser.
- **Contact:** a validated contact form, contact details and an opening-hours table that highlights today and shows a live "Open now / Closed" status.
- **Quality:** fully responsive (mobile → desktop), accessible, optimised and ready to deploy on GitHub Pages or Netlify.

### Pages
| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero, open/closed status, why choose us, chef's picks (rendered from menu data), menu categories, party-order call to action |
| About | `about.html` | Restaurant story, stats, values, "how we cook" |
| Menu | `menu.html` | Interactive menu with search, category chips, tag filter and sorting |
| Booking | `booking.html` | Table booking / party order form, "Your bookings" list with cancel |
| Contact | `contact.html` | Contact form, address, phone, email, opening hours |
| 404 | `404.html` | Friendly "page not found" page (used automatically by GitHub Pages / Netlify) |

---

## 2. Setup Instructions

### Run locally
1. Download or clone this repository:
   ```bash
   git clone https://github.com/<your-username>/spice-route-restaurant.git
   cd spice-route-restaurant
   ```
2. **Option A – Direct:** double-click `index.html` to open it in any modern browser (Chrome, Edge, Firefox, Safari).
3. **Option B – VS Code Live Server (recommended):** open the folder in Visual Studio Code, right-click `index.html` → **Open with Live Server**.

No build step, package manager or server is needed. The site is plain HTML, CSS and JavaScript.

### Configuration
- **Menu items and prices:** edit `js/menu-data.js`. The menu page and the home page "Chef's picks" update automatically.
- **Opening hours:** edit the `HOURS` array at the top of `js/main.js`. The open/closed badge, the hours table and the booking time slots all use it.
- **Colours and fonts:** change the CSS custom properties in the `:root` block at the top of `css/style.css`.

---

## 3. Code Structure

```text
spice-route-restaurant/
├── index.html            # Home page
├── about.html            # About page
├── menu.html             # Interactive menu
├── booking.html          # Table booking & party orders
├── contact.html          # Contact form, address, hours
├── 404.html              # Not-found page
├── css/
│   └── style.css         # Mobile-first stylesheet (design tokens, components, breakpoints)
├── js/
│   ├── menu-data.js      # Menu data: CATEGORIES, MENU, TAG_LABELS, FEATURED_NOTES
│   ├── main.js           # Shared: nav toggle, opening hours, open/closed status,
│   │                     #         featured dishes, back-to-top, validation helpers (window.SR)
│   ├── menu.js           # Menu search / filter / sort / render
│   ├── booking.js        # Booking form, time slots, validation, localStorage CRUD
│   └── contact.js        # Contact form validation
├── images/               # Optimised SVG illustrations + logo + favicon
│   ├── logo.svg, favicon.svg
│   ├── hero-thali.svg, about-kitchen.svg
│   └── dosa.png, dosa (2).png, pav bhaji.png, pulav.png, pulav nor.png, mmix magic masala.png,indian dosa and pav bhaji feast.png, masala dosa.png, matka dosa.png, pav bhaji .png,signatur dosa.png
└── README.md
```

Each page loads only the scripts it needs, with `defer`:

| Page | Scripts |
|---|---|
| Home | `menu-data.js`, `main.js` |
| Menu | `menu-data.js`, `main.js`, `menu.js` |
| Booking | `main.js`, `booking.js` |
| Contact | `main.js`, `contact.js` |
| About / 404 | `main.js` |

---

## 4. Design Decisions

- **Theme:** colours taken from traditional Indian menu cards: chilli red `#b3261e`, saffron `#f2a33a`, cream `#fff8ec` and roasted brown `#2b1a12`. A dotted "pattern border" in CSS (no image) echoes the printed border of a menu card.
- **Typography:** *Playfair Display* for headings (traditional, elegant) and *Poppins* for body text (clean and readable), loaded from Google Fonts with `display=swap`, with system-font fallbacks.
- **Layout:** card-based sections, CSS Grid for page layouts and card grids, Flexbox for the navigation bar, buttons and menu rows (dish name · dotted leader · price, like a printed menu).
- **Sticky header** with a clear **"Book a Table"** call-to-action button on every page.
- **Single source of truth:** all menu data lives in one JavaScript file, so the menu page and the home page never disagree on dishes or prices.

---

## 5. Features Implemented

### Responsive design (mobile-first)
- Base styles target small phones. Layouts are enhanced at **640px** (2-column grids, 2-column forms) and **900px** (full navigation bar, 3- and 4-column grids, side-by-side layouts).
- Hamburger menu below 900px with an animated icon, `aria-expanded` and `aria-controls`; closes on link click and on the **Escape** key.
- Fluid headings with `clamp()`, and `minmax(0, 1fr)` grid columns so nothing overflows horizontally.

### Interactive menu (`menu.js`)
- **Search** by dish name (live, as you type).
- **Category chips:** All / Dosa / Pav Bhaji / Pulav (`aria-pressed` toggle buttons).
- **Tag filter:** Chef's picks, Jain options, With cheese, Spicy, Kids' favourites.
- **Sort:** menu order, price low→high, price high→low, name A→Z.
- **Live result count** (`aria-live`), an **empty state** with a "Clear filters" button, and **deep links** (`menu.html#pulav`, `menu.html#pav-bhaji`, `menu.html#masala-dosa`).

### Table booking (`booking.js`)
- **Booking type:** Table (1–20 guests) or Party order (20–200 guests). Guest limits and the seating field change automatically.
- **Date picker** limited to today through 60 days ahead.
- **Time slots generated from opening hours:** every 30 minutes, with the last slot one hour before closing. For today, only slots at least one hour from now are shown.
- **Validation:** name, 10-digit Indian mobile number, email, date, time, guests and request length, with inline messages and a red error banner.
- **On success:** a green confirmation with a generated **booking ID** (e.g. `SR-261207-3572`), date, time and guests.
- **"Your bookings":** saved in `localStorage`, listed after reload and **cancellable** (create / read / delete).

### Contact (`contact.js`, `main.js`)
- Contact form with name, email, optional phone (validated only if filled), subject and message (15–500 characters, with a live character counter).
- **Opening-hours table** generated from data, with today's row highlighted.
- **"Open now / Closed" badge** on the Home, Booking and Contact pages, calculated from the current day and time.

### Image & performance optimisation
- All images are **SVG illustrations (0.2–1.5 KB each, about 7 KB total)**. They scale sharply on every screen at a fraction of the size of photos.
- Every `<img>` has explicit `width` and `height` (prevents layout shift), `loading="lazy"` and `decoding="async"` below the fold. The hero image uses `fetchpriority="high"`.
- Scripts use `defer`, and each page loads only what it needs. There are no frameworks or external JavaScript libraries.
- `preconnect` to the Google Fonts servers, `font-display: swap`, and one external CSS file, so the browser can cache it.

### Accessibility (WCAG basics)
- Semantic landmarks (`header`, `nav`, `main`, `section`, `aside`, `footer`, `address`) and **one `<h1>` per page**.
- **"Skip to main content"** link, visible `:focus-visible` outlines, and keyboard-operable navigation, chips and radio pills.
- Every form field has a `<label>`. Errors are linked with `aria-describedby`, and fields get `aria-invalid`. Banners use `role="status"` / `aria-live` and receive focus.
- Meaningful `alt` text on content images; decorative images use `alt=""` and decorative elements use `aria-hidden="true"`.
- High-contrast colour pairs, minimum 44px touch targets, and `prefers-reduced-motion` support.

### Cross-browser compatibility
- Uses only widely supported standards: CSS Grid, Flexbox, custom properties, `clamp()`, ES6 (`const`, arrow functions, template literals), `localStorage`.
- `localStorage` access is wrapped in `try/catch`, so the site still works in private mode or when storage is blocked.
- Tested in Chromium (Chrome/Edge engine) at 375px, 768px and 1366px. Designed to work in the latest Chrome, Edge, Firefox and Safari.

---

## 6. Technical Details

### Architecture
- **Static multi-page site:** each page is its own HTML file, sharing one stylesheet and a shared `main.js`.
- **Data-driven rendering:** the menu and featured dishes are rendered from JavaScript data, not hard-coded HTML.
- **Shared helpers:** `main.js` exposes `window.SR` (validation rules, `setFieldState`, `showBanner`, `escapeHTML`, `HOURS`, `toTimeLabel`), which `booking.js` and `contact.js` reuse, so validation behaves the same on both forms.
- All page scripts run inside `DOMContentLoaded` listeners and exit early if their elements are not on the page.

### Data structures
| Structure | Where | Shape |
|---|---|---|
| `CATEGORIES` | `menu-data.js` | Array of `{ id, name, group, image }` (11 categories) |
| `MENU` | `menu-data.js` | Object keyed by category id → array of `{ name, price, tags[] }` (61 dishes) |
| `HOURS` | `main.js` | Array indexed by day (0 = Sunday) → `{ day, open, close }` in minutes after midnight |
| Menu `state` | `menu.js` | `{ group, tag, query, sort }`, the current filter settings |
| Bookings | `localStorage["spiceRoute_bookings"]` | JSON array of `{ id, type, name, phone, email, date, time, guests, seating, occasion, requests, createdAt }` |

### Algorithms
1. **Menu filtering pipeline:** on every input, `CATEGORIES` → filter by group → each category's items are filtered by tag and by case-insensitive search text → optional sort (`Array.sort` by price or `localeCompare` by name) → empty categories removed → render. A linear pass over 61 items is instant.
2. **Open/closed status:** converts the current time to minutes (`h × 60 + m`) and compares it with today's `open`/`close`. When closed, it shows today's opening time if it is before opening, or tomorrow's if it is after closing.
3. **Time-slot generation:** loops from `open` to `close − 60` in 30-minute steps. If the chosen date is today, it skips slots earlier than *now + 60 minutes*. If no slots are left, it tells the user to pick another date.
4. **Validation:** regular expressions for name `^[A-Za-z][A-Za-z .'-]{1,49}$`, Indian mobile number `^[6-9]\d{9}$` (after removing spaces, dashes and `+91`/`0`), and email `^[^\s@]+@[^\s@]+\.[a-z]{2,}$`. Ranges are checked for guests, date and message length. Each field is validated after first leaving it (blur), then live on every change, and all fields again on submit.
5. **Booking ID:** `SR-` + date `YYMMDD` + a random 4-digit number, e.g. `SR-261207-3572`.
6. **Security:** all user-entered text shown back on the page goes through `escapeHTML()` to prevent HTML/script injection.

---

## 7. Visual Documentation

| Home (desktop) | About (desktop) |
|---|---|
| ![Home page](screenshots/01-home-desktop.png) | ![About page](screenshots/02-about-desktop.png) |

| Menu (desktop) | Menu – Pav Bhaji filter, sorted by price |
|---|---|
| ![Menu page](screenshots/03-menu-desktop.png) | ![Menu filter and sort](screenshots/04-menu-filter-sort.png) |

| Booking form | Booking – validation errors |
|---|---|
| ![Booking page](screenshots/05-booking-desktop.png) | ![Booking validation](screenshots/06-booking-validation.png) |

| Booking – confirmation with booking ID | Contact page |
|---|---|
| ![Booking success](screenshots/07-booking-success.png) | ![Contact page](screenshots/08-contact-desktop.png) |

| Contact – success message | Home (mobile) | Mobile navigation | Menu (mobile) |
|---|---|---|---|
| ![Contact success](screenshots/09-contact-success.png) | ![Home mobile](screenshots/10-home-mobile.png) | ![Mobile nav](screenshots/11-mobile-nav-open.png) | ![Menu mobile](screenshots/12-menu-mobile.png) |

---

## 8. Testing Evidence

### Automated and functional test cases
All tests below were run in Chromium (headless) at viewport widths of 375px, 768px and 1366px. **Result: 21 / 21 passed.**

| Test ID | Feature | Test input / action | Expected result | Status |
|---|---|---|---|---|
| TC-01 | Page load & responsiveness | Open all 6 pages at 375px, 768px and 1366px | No JavaScript errors, no horizontal scrolling | Pass |
| TC-02 | Navigation | Check every internal link | All links point to existing pages | Pass |
| TC-03 | Home – featured dishes | Load home page | 6 chef's-pick cards rendered from `menu-data.js` | Pass |
| TC-04 | Menu render | Open menu page | "Showing 61 of 61 dishes" | Pass |
| TC-05 | Category filter | Click **Pulav** chip | Only 7 pulav dishes shown | Pass |
| TC-06 | Search | Type `paneer` | Only dishes containing "paneer" shown (7) | Pass |
| TC-07 | Empty state | Search `pizza burger xyz` | "No dishes found" message + Clear filters button | Pass |
| TC-08 | Tag filter & sort | Show only **Jain options**; sort **Price: low to high** | 3 Jain dishes; prices ascending (₹10 → ₹140) | Pass |
| TC-09 | Deep link | Open `menu.html#pav-bhaji` | Pav Bhaji chip pre-selected, 7 dishes | Pass |
| TC-10 | Booking – empty submit | Click **Confirm Booking** with empty form | Submission blocked, invalid fields highlighted, red banner | Pass |
| TC-11 | Booking – invalid data | Name `A1`, phone `12345`, email `userdomain` | Specific error message under each field | Pass |
| TC-12 | Booking – past date | Choose a date 3 days ago | "The date cannot be in the past." | Pass |
| TC-13 | Time slots | Choose a date 5 days ahead | Slots every 30 min from opening to 1 hour before closing | Pass |
| TC-14 | Guest limits | 35 guests as Table, then switch to Party order | Rejected for table (1–20), accepted for party (20–200) | Pass |
| TC-15 | Booking – valid | Rohan Shah, 9876543210, rohan@test.com, future date, 4 guests | Green confirmation with booking ID `SR-YYMMDD-####`, booking listed | Pass |
| TC-16 | localStorage CRUD | Reload page, then click **Cancel** | Booking still listed after reload; removed after cancel | Pass |
| TC-17 | Contact – invalid | Email `priya@mail`, phone `12`, no subject, message `Hi` | 4 fields highlighted with messages; not sent | Pass |
| TC-18 | Contact – valid | Valid name, email, subject, 15+ character message | "Thank you, Priya!" banner; form reset | Pass |
| TC-19 | Opening hours | Open contact page | Today's row highlighted; badge shows "Open now" or "Closed now" | Pass |
| TC-20 | Mobile navigation | 375px: tap hamburger, press Escape | Menu opens (`aria-expanded="true"`) and closes | Pass |
| TC-21 | Accessibility basics | Scan all pages | All images have `alt`, all fields have labels, one `<h1>`, `lang="en"`, skip link | Pass |

### Manual checks
- Keyboard-only navigation: Tab through the header, chips, form fields and buttons. Focus is always visible.
- Screen-reader announcements: result count and form banners are announced through `aria-live`.
- Layout checked in Chrome DevTools device mode (iPhone SE, iPhone 12 Pro, iPad, laptop).

---

## 9. Deployment Process

### Option A – GitHub Pages
1. Create a new public repository on GitHub named `spice-route-restaurant`.
2. Push the project:
   ```bash
   git init
   git add .
   git commit -m "Week 4: Spice Route restaurant website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/spice-route-restaurant.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then select branch **main** and folder **/ (root)**, and click **Save**.
4. After 1–2 minutes the site is live at `https://<your-username>.github.io/spice-route-restaurant/`.
5. `404.html` is used automatically for any page that is not found.

### Option B – Netlify
1. Sign in at netlify.com and choose **Add new site → Deploy manually**.
2. Drag and drop the `spice-route-restaurant` folder onto the page. Or choose **Import from Git** and select the GitHub repository (no build command, publish directory `/`).
3. Netlify gives you a live URL such as `https://spice-route-<name>.netlify.app`, which you can rename in **Site settings**.

**Live URL:** `<add your GitHub Pages / Netlify link here after deploying>`

---

## 10. Technologies Used
HTML5 · CSS3 (Grid, Flexbox, custom properties, media queries) · JavaScript ES6+ (DOM, events, localStorage, regular expressions) · SVG · Google Fonts · Visual Studio Code + Live Server · Chrome DevTools · Git & GitHub · GitHub Pages / Netlify
