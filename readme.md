# OM SAI SRINGAR — Retail Catalogue & WhatsApp Draft-Order Website

A mobile-first, static retail catalogue and draft-order web application built with **HTML5, CSS3, and Vanilla JavaScript** for:

- **Business Name:** OM SAI SRINGAR
- **Tagline:** RETAILER & WHOLESALER
- **Store Locations:**
  1. **OM SAI SRINGAR** — Danapur Bazar, Danapur, Bihar, India.
  2. **OM SAI SRINGAR** — Petia Bazar, Danapur Cantt, Patna, Bihar, India.

Both physical stores operate under the same unified business identity and offer retail and wholesale services.

## Key Features
- **Mobile-First Storefront:** Compact sticky top header, slim horizontally scrollable category ribbon (no permanent bottom nav bar), 2-column mobile product grid, 3-column tablet grid, and 4-column desktop grid.
- **Cosmetics-First Catalogue:** Instant search by product name and brand, four confirmed product categories (*Cosmetics & Makeup, Jewellery, Bridal Accessories, Personal Care*), and cosmetics brand filters (*Lakmé, Maybelline, Swiss Beauty, RENÉ, Hilary Rhoda, Huda Beauty*).
- **Persistent Shopping Cart:** Add, update quantities, and remove items; saved automatically in browser `localStorage`. Opens full-screen on mobile and as a slide-over drawer on tablet and desktop.
- **WhatsApp Draft-Order Workflow:** Validates customer name and Indian mobile number (10-digit or 12-digit starting with `91`), generates a draft reference number, shows a live readable message preview, and opens WhatsApp Click-to-Chat (`https://wa.me/...`). Includes a safety check that displays a clear warning instead of opening a broken link if `WHATSAPP_NUMBER` still holds its placeholder.
- **Individual & Custom Product Inquiries:** Quick WhatsApp inquiry options on every product plus a dedicated custom inquiry box. Messages do not hardcode a specific store address or automatically assign orders to either location.
- **No Online Payment Gateway:** Submitting a draft order sends a request via WhatsApp for review. Product availability and final pricing are confirmed by the shop before any order is prepared.

## How to Configure Before Publishing
1. Open `js/products.js`.
2. Replace `WHATSAPP_NUMBER = "REPLACE_WITH_BUSINESS_NUMBER"` with the real business WhatsApp number in international format without `+` or spaces (e.g., `"919876543210"`).
3. Replace sample demonstration products, representative stock photos (using real photos stored in `assets/images/`), and set real numeric `price` values when available (leave `null` to display *"Price on inquiry"*).

## Static Hosting Limitations (GitHub Pages)
- Because this site runs on free static hosting without a backend database, cart items are saved locally in each customer's browser (`localStorage`).
- Orders are not stored in a central web database; WhatsApp acts as the business's inquiry and order inbox once the customer sends the pre-filled message.
- Stock availability does not update automatically—all draft orders require confirmation by the shop before preparation.