# VenueVista

Live: https://venue-vista-lovat.vercel.app | Repo: https://github.com/Ameyakorba/VenueVista

## Stack
Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Zod, Neon PostgreSQL, Vercel.

## Features
- 10 sections: hero, categories, featured, explorer, venue details modal, pricing, how it works, stats/testimonials, enquiry form, CTA/footer
- Combinable filters (event type, city, guests, budget) plus sorting
- Venue comparison (up to 3) and detail modal with gallery
- Enquiry API with Zod validation on client and server, honeypot spam protection,
  server-side venue lookup and capacity check
- Loading, success and error states; accessible form and modals

## Setup
npm install
cp .env.example .env.local   # DATABASE_URL, ADMIN_KEY
# run the SQL in /schema.sql in your Postgres DB
npm run dev

## Schema
See schema.sql (enquiries table).

## Design decisions
Navy/gold/cream palette with Playfair + Inter for a premium feel; venue data is static for simplicity;
the venue name is resolved server-side to avoid trusting client input.

## With more time
Availability calendar, email notifications, authenticated admin, rate limiting, tests, map view.