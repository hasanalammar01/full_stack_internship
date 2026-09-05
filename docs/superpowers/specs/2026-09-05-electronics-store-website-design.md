# Electronics Store Website — Design

## Context

Course assignment: build a complete, single-page "electronics store" website
using vanilla HTML5/CSS3/JS (no frameworks) in `projects/project_js/`. The
assignment brief is exhaustive (product catalog, search/filter/sort, cart,
auth, dark mode, deals countdown, contact/newsletter forms, full
responsiveness) and is treated as the acceptance checklist for this build.

Existing repo state before this work: `index.html` and `style.css` contain an
unfinished prototype (empty product-card markup, header/hero with real
photos, partial nav styling); `script.js` is empty; `login.html` is a
separate blank login page not wired to any logic.

## Decisions

- **Branding**: keep the existing "Tech Store" name/logo mark ("TS") and the
  existing dark-navy/gold theme variables already defined in `theme.css`.
  Build on top of the current header/hero rather than redesigning them.
- **Product imagery**: use emojis for product cards (per assignment default),
  not photos. The hero section keeps its existing three photos as-is.
- **Auth UI**: delete `login.html`. Login and Signup become a single modal
  component embedded in `index.html`, since "Add to Cart" and "Checkout" must
  be able to trigger it in place.
- **Single page**: everything lives in `index.html` — no other HTML pages.

## Data model

Products are a static array of objects in `script.js`:

```js
{ id, name, category, price, oldPrice, emoji, desc, rating }
```

12 products, 3 each across `laptops`, `phones`, `accessories`, `gaming`, so
category filtering, search, and sort all have real variety to operate on.

## State (localStorage)

| Key | Shape | Notes |
|---|---|---|
| `users` | `[{name, email, password}]` | seeded with demo `admin@gmail.com` / `123456` |
| `currentUser` | `{name, email}` or absent | drives navbar login/username swap |
| `cart` | `[{id, qty}]` | quantities only; product details looked up from `products` by id |
| `darkMode` | `"true"`/`"false"` | applied on load before paint-relevant logic runs |

## Page structure (`index.html`)

In order: Header/Navbar (logo, links, login button, cart button, dark-mode
button, mobile-menu button) → Hero (existing) → Services (4 cards) →
Categories (filter buttons: All/Laptops/Phones/Accessories/Gaming) →
Products (search input, sort select, dynamic grid) → Deals (offer copy +
countdown) → About (stats) → Reviews (3 cards) → Contact (form) → Newsletter
(form) → Footer.

Overlays: Cart sidebar (`<aside>`), Login/Signup modal, Product Details
modal.

## JavaScript (`script.js`)

`"use strict"`, organized as grouped functions operating on shared module
state (`products`, `cart`, `currentUser`, active filter/search/sort):

- **Render**: `renderProducts()` (applies category + search + sort together),
  `renderCart()`.
- **Filter/search/sort**: category buttons, search `keyup` (`filter`,
  `toLowerCase`, `trim`, `indexOf`), sort `change` (`sort`, `localeCompare`
  for name, numeric comparator for price).
- **Product details modal**: `find()` by id, `classList.add/remove` to
  show/hide.
- **Cart**: `addToCart` (blocked — opens login modal — if `currentUser` is
  unset), quantity +/-, remove (`filter`), total calculation, persisted via
  `JSON.stringify`/`localStorage.setItem` on every mutation, restored via
  `JSON.parse`/`localStorage.getItem` on load.
- **Checkout**: empty-cart vs success message, then clears cart.
- **Auth**: signup validation (`name` non-empty, email contains `@`,
  password length ≥ 6, `some()` for duplicate email), login (`find()` by
  email+password), logout (`localStorage.removeItem`), navbar swap between
  Login button and username/Logout.
- **Deals countdown**: `setInterval` + `Date` + `Math.floor`, days/hours/
  minutes/seconds to a fixed future target.
- **Dark mode**: `classList.toggle("dark", ...)` on `<body>`, icon swap,
  persisted and re-applied on load.
- **Contact / Newsletter forms**: `submit` event, `preventDefault()`,
  `trim()`-based required-field and `@`-contains validation, inline success
  message.
- **Mobile menu**: toggle button shows/hides the nav links on small screens.

## Styling (`style.css` / `theme.css`)

Extend the existing `:root` custom properties rather than introduce a new
palette. Add: CSS Grid for services/categories/products/reviews; flex layouts
for nav/cart rows; cart sidebar slide-in transition; modal overlay + centered
panel pattern; a `.dark` body-class theme override; hover/transition effects
consistent with the current button styles. Reuse and extend the existing
1024px/768px media-query breakpoints already started in the nav CSS for full
responsiveness (nav → mobile menu, product grid → single column, sections
stack).

## Out of scope

No backend/API — all persistence is `localStorage`. No build tooling,
frameworks, or external libraries. No real payment flow (checkout is a
simulated message).
