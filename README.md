# E-commerce Next.js (App Router) — Example Project

This is a ready-to-run example e-commerce site built with Next.js (App Router), Tailwind CSS, Stripe integration, and a simple Zustand cart store.

## Features
- Products & Prices loaded from Stripe (server-side API routes).
- Editable cart with Zustand + localStorage persistence.
- Stripe Checkout integration (creates Checkout Session on server).
- Minimal UI with Tailwind.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` at project root with your Stripe keys:
```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

3. Run development server:
```bash
npm run dev
```

4. Open `http://localhost:3000` and visit `/products`.

## Notes
- Create Products and Prices in your Stripe dashboard. Prices should be active and have `price_...` IDs.
- This project uses server-only Stripe secret key inside `app/api/*` routes.
- Optionally add a webhook endpoint to validate payment completions.

Enjoy! — If you want adjustments (webhooks, server-side product fetching, or demo Stripe data), tell me which one and I’ll update the zip.
