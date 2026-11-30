# Blissta-inspired premium storefront (frontend)

A responsive React + Vite storefront concept inspired by the reference direction discussed in the brief. It uses an original warm ivory, dusty rose, sage and deep-burgundy visual system.

## Included pages
- Home
- Shop All (search, category filters, price sorting)
- Collections
- Product details (variants, quantity, add to bag)
- Flower Preservation
- Mystery Box (6-step preference flow)
- Workshops & Courses
- About
- Reviews
- Contact (frontend form state)
- Cart (quantity controls, remove item, subtotal)
- Checkout (demo-only)
- FAQ
- Account (demo-only)
- Shipping & Returns
- Privacy Policy
- Terms of Service
- 404 page

## Run locally
1. Install Node.js (18+ recommended).
2. Extract the ZIP.
3. Open a terminal in the project folder.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```

## Important before sharing with a client / launching
- This is a **frontend-only demo**. Cart state is held in React memory and resets on refresh.
- Checkout, account sign-in, contact/newsletter forms are UI demonstrations; no real order, email, payment or authentication is sent.
- Product names, descriptions, prices, contact details, testimonials, shipping terms and location are sample content. Replace them with client-approved information.
- Product images are remote Unsplash URLs and require internet access. Replace with licensed client-owned product photography for production.
- Connect a backend, database, payment gateway, email service, shipping provider and real policies before accepting orders.
- The brand name and visual treatment are a concept. Confirm the final brand name, logo and legal usage before launch.

## Tech
React 18, Vite, React Router, Lucide icons, custom responsive CSS.
